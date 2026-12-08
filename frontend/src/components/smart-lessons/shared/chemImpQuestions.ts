import { ImpQuestionItem } from './ImpQuestionsBank';

export type ChemImpChapterKey =
  | 'chem-basic-concepts'
  | 'chem-atom-structure'
  | 'chem-periodic'
  | 'chem-bonding'
  | 'chem-df-block'
  | 'chem-coord'
  | 'chem-thermo'
  | 'chem-eq'
  | 'chem-redox'
  | 'chem-solutions'
  | 'chem-electrochemistry'
  | 'chem-kinetics'
  | 'chem-org-basics'
  | 'chem-hydrocarbons'
  | 'chem-haloalkanes'
  | 'chem-alcohols'
  | 'chem-aldehydes'
  | 'chem-amines'
  | 'chem-biomolecules';

export interface ChemImpChapterBank {
  chapterLabel: string;
  title: string;
  subtitle: string;
  storageKey: string;
  questions: ImpQuestionItem[];
}

export const CHEM_IMP_QUESTIONS: Record<ChemImpChapterKey, ChemImpChapterBank> = {
  'chem-basic-concepts': {
    chapterLabel: 'Chapter 01',
    title: 'Some Basic Concepts of Chemistry — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (14 Conceptual, 14 Numerical, 2 Official IAT PYQs, 10 Challengers) covering matter and its nature, Dalton’s atomic theory, atoms/molecules/elements/compounds, laws of chemical combination, atomic and molecular masses, mole concept, percentage composition, empirical/molecular formulae, balancing equations, and stoichiometry.',
    storageKey: 'imp_q_chem_basic_concepts_v1',
    questions: [
      {
        id: 'cc-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Matter & Its Nature — States of Matter',
        statement:
          'Why is it harder to compress liquids and solids relative to gases?',
        options: [
          'Molecules are much closer to each other in solids and liquids than in gases',
          'Due to the presence of electron-nuclear attraction in solids and liquids',
          'Due to the absence of electron-nuclear attraction in solids and liquids',
          'Solids and liquids possess a definite shape',
        ],
        correctIndex: 0,
        explanation:
          'In solids and liquids, constituent particles are closely packed with very little empty intermolecular space between them, making them nearly incompressible compared to gases where intermolecular separations are large.',
      },
      {
        id: 'cc-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Molarity, Density & Mass-Volume Stoichiometry',
        statement:
          'The density of a $3\\text{ M}$ aqueous solution of $\\text{NaCl}$ ($M = 58.5\\text{ g mol}^{-1}$) is $1.25\\text{ g mL}^{-1}$. Calculate the volume of water required to prepare $1000\\text{ mL}$ of this $\\text{NaCl}$ solution (take density of water $= 1\\text{ g mL}^{-1}$).',
        options: [
          '$1074.5\\text{ mL}$',
          '$824.5\\text{ mL}$',
          '$1250\\text{ mL}$',
          '$1000\\text{ mL}$',
        ],
        correctIndex: 0,
        keyFormula: '$m_{\\text{solution}} = \\rho V = m_{\\text{solute}} + m_{\\text{solvent}}$',
        explanation:
          'For $1000\\text{ mL}$ ($1\\text{ L}$) of solution, total mass $= 1000\\text{ mL} \\times 1.25\\text{ g mL}^{-1} = 1250\\text{ g}$. Moles of $\\text{NaCl} = 3\\text{ mol}$, so $m_{\\text{NaCl}} = 3 \\times 58.5 = 175.5\\text{ g}$. By conservation of mass, mass of water $= 1250 - 175.5 = 1074.5\\text{ g}$, corresponding to $1074.5\\text{ mL}$ at density $1\\text{ g mL}^{-1}$.',
      },
      {
        id: 'cc-3',
        category: 'conceptual',
        topic: 'Classification of Matter',
        statement:
          'Which of the following is a pure substance (and NOT a mixture)?',
        options: [
          'Brass (copper-zinc alloy)',
          'Dry air at $1\\text{ atm}$',
          'Distilled liquid $\\text{H}_2\\text{O}$',
          'Aqueous $\\text{NaCl}$ solution',
        ],
        correctIndex: 2,
        explanation:
          'A pure substance has a fixed composition and uniform chemical identity throughout. Distilled water ($\\text{H}_2\\text{O}$) is a compound (pure substance), whereas brass, dry air, and aqueous brine are homogeneous mixtures whose compositions can vary.',
      },
      {
        id: 'cc-4',
        category: 'conceptual',
        topic: 'Elements, Compounds & Molecular Identity',
        statement:
          'Compare $\\text{P}_4$, $\\text{O}_3$, $\\text{CO}$, and $\\text{Co}$. Which statement is completely accurate?',
        options: [
          '$\\text{P}_4$ and $\\text{O}_3$ are compounds, while $\\text{CO}$ and $\\text{Co}$ represent the same element',
          '$\\text{P}_4$, $\\text{O}_3$, and $\\text{Co}$ represent elements, whereas $\\text{CO}$ is a compound',
          '$\\text{O}_3$ and $\\text{CO}$ are molecules of compounds, while $\\text{P}_4$ is a monoatomic element',
          'All four species have atomicity greater than $1$ in their standard formula representation',
        ],
        correctIndex: 1,
        explanation:
          'White phosphorus ($\\text{P}_4$) and ozone ($\\text{O}_3$) consist of only one kind of atom and are polyatomic molecular elements, and $\\text{Co}$ is the chemical symbol for the element cobalt. Carbon monoxide ($\\text{CO}$) contains carbon and oxygen atoms in a fixed $1:1$ ratio and is a compound.',
      },
      {
        id: 'cc-5',
        category: 'conceptual',
        topic: 'Dalton\'s Atomic Theory & Mass Conservation',
        statement:
          'Which postulate of Dalton\'s atomic theory directly explains the Law of Conservation of Mass in chemical reactions?',
        options: [
          'Atoms of different elements differ in mass and size',
          'Chemical reactions involve only the reorganization of indivisible atoms without creating or destroying them',
          'Gases combine in simple whole-number ratios by volume at constant $T$ and $P$',
          'Equal volumes of all gases contain equal numbers of molecules under identical conditions',
        ],
        correctIndex: 1,
        explanation:
          'Because atoms are neither created nor destroyed and merely rearrange into new combinations during a chemical reaction, the total mass of reactants must equal the total mass of products.',
      },
      {
        id: 'cc-6',
        category: 'conceptual',
        topic: 'Limitations of Dalton\'s Atomic Theory',
        statement:
          'Which experimental discovery directly disproved Dalton\'s original postulate that all atoms of a given element have identical mass?',
        options: [
          'The Law of Constant Composition',
          'Discovery of isotopes such as $^{12}\\text{C}$, $^{13}\\text{C}$, and $^{14}\\text{C}$',
          'Gay-Lussac\'s law of combining volumes',
          'Existence of allotropes such as graphite and diamond',
        ],
        correctIndex: 1,
        explanation:
          'Isotopes are atoms of the same element (same atomic number $Z$) having different mass numbers ($A$) due to different neutron counts, showing that atoms of the same element need not have identical mass.',
      },
      {
        id: 'cc-7',
        category: 'conceptual',
        topic: 'Atoms, Molecules & Ionic Formula Units',
        statement:
          'Why is it chemically more accurate to refer to the “formula mass” rather than the “molecular mass” of solid sodium chloride ($\\text{NaCl}$)?',
        options: [
          'Solid $\\text{NaCl}$ contains no discrete neutral $\\text{NaCl}$ molecules; it forms a continuous $3\\text{D}$ ionic lattice of $\\text{Na}^+$ and $\\text{Cl}^-$ ions',
          '$\\text{NaCl}$ is a homogeneous mixture whose composition varies with temperature',
          'Sodium chloride decomposes into atoms before dissolving in water',
          'The mass of $\\text{Na}^+$ ions cannot be expressed in unified atomic mass units ($\\text{u}$)',
        ],
        correctIndex: 0,
        explanation:
          'In crystalline $\\text{NaCl}$, each $\\text{Na}^+$ is surrounded by six $\\text{Cl}^-$ ions and vice versa in an extended lattice with no isolated $\\text{NaCl}$ molecules, so $\\text{NaCl}$ represents the simplest repeating formula unit ($23 + 35.5 = 58.5\\text{ u}$).',
      },
      {
        id: 'cc-8',
        category: 'conceptual',
        topic: 'Law of Definite Proportions',
        statement:
          'Two samples of pure $\\text{CO}_2$—one prepared by heating limestone ($\\text{CaCO}_3$) and the other by burning graphite in excess oxygen—are analyzed. Both are found to contain $27.27\\%$ carbon and $72.73\\%$ oxygen by mass. This illustrates:',
        options: [
          'Law of Multiple Proportions',
          'Law of Definite (Constant) Proportions',
          'Gay-Lussac\'s Law of Gaseous Volumes',
          'Avogadro\'s Law',
        ],
        correctIndex: 1,
        explanation:
          'Proust’s Law of Definite Proportions states that a given chemical compound always contains exactly the same elements in the same fixed proportion by mass, regardless of its source or method of preparation.',
      },
      {
        id: 'cc-9',
        category: 'conceptual',
        topic: 'Law of Multiple Proportions',
        statement:
          'Which pair of substances correctly illustrates the Law of Multiple Proportions?',
        options: [
          '$\\text{H}_2\\text{O}$ and $\\text{D}_2\\text{O}$ (ordinary and heavy water)',
          '$\\text{CO}$ and $\\text{CO}_2$',
          '$\\text{NaCl}$ and $\\text{KCl}$',
          '$\\text{H}_2\\text{SO}_4$ and $\\text{H}_2\\text{SO}_3$',
        ],
        correctIndex: 1,
        explanation:
          'The Law of Multiple Proportions applies when two elements form more than one compound ($\\text{C}$ and $\\text{O}$ in $\\text{CO}$ and $\\text{CO}_2$, where masses of $\\text{O}$ combining with $12\\text{ g}$ of $\\text{C}$ are $16\\text{ g}$ and $32\\text{ g}$, i.e., $1:2$). $\\text{H}_2\\text{O}/\\text{D}_2\\text{O}$ uses isotopes, $\\text{NaCl}/\\text{KCl}$ uses three elements, and $\\text{H}_2\\text{SO}_4/\\text{H}_2\\text{SO}_3$ are ternary compounds.',
      },
      {
        id: 'cc-10',
        category: 'conceptual',
        topic: 'Gay-Lussac\'s & Avogadro\'s Laws',
        statement:
          'At constant temperature and pressure, $1\\text{ volume}$ of $\\text{H}_2(g)$ combines with $1\\text{ volume}$ of $\\text{Cl}_2(g)$ to give $2\\text{ volumes}$ of $\\text{HCl}(g)$. How did Avogadro resolve the apparent contradiction with Dalton’s indivisibility of atoms?',
        options: [
          'By proposing that atoms split in half during gas-phase reactions',
          'By distinguishing between atoms and polyatomic (diatomic) molecules of elements such as $\\text{H}_2$ and $\\text{Cl}_2$',
          'By proving that gases violate the Law of Conservation of Mass',
          'By assuming $\\text{HCl}$ is a monoatomic gas',
        ],
        correctIndex: 1,
        explanation:
          'Under Avogadro’s law (equal volumes at the same $T, P$ contain equal numbers of molecules), $n$ molecules of $\\text{H}_2$ plus $n$ molecules of $\\text{Cl}_2$ give $2n$ molecules of $\\text{HCl}$ without splitting any individual atom.',
      },
      {
        id: 'cc-11',
        category: 'conceptual',
        topic: 'Unified Atomic Mass Unit & Carbon-12 Scale',
        statement:
          'One unified atomic mass unit ($1\\text{ u}$) is defined as:',
        options: [
          'Mass of one proton in the ground state',
          'One-twelfth the mass of one isolated $^{12}\\text{C}$ atom',
          'Mass of $1\\text{ mole}$ of $^{12}\\text{C}$ atoms divided by $12$',
          'One-sixteenth the average atomic mass of naturally occurring oxygen',
        ],
        correctIndex: 1,
        explanation:
          'By IUPAC convention, $1\\text{ u} = \\frac{1}{12} m(^{12}\\text{C atom}) \\approx 1.6605 \\times 10^{-24}\\text{ g} = \\frac{1}{N_A}\\text{ g}$. Notice $12\\text{ g}$ divided by $12$ would be $1\\text{ g}$ (molar scale), not $1\\text{ u}$.',
      },
      {
        id: 'cc-12',
        category: 'conceptual',
        topic: 'Mole Concept & Elementary Entities',
        statement:
          'In the modern SI definition, what does $1\\text{ mol}$ of a substance represent?',
        options: [
          'Exactly $22.4\\text{ L}$ of any solid, liquid, or gas',
          'Exactly $6.02214076 \\times 10^{23}$ specified elementary entities',
          'The mass in grams numerically equal to the atomic number $Z$',
          'Always $6.022 \\times 10^{23}$ individual atoms regardless of chemical formula',
        ],
        correctIndex: 1,
        explanation:
          'Since the 2019 SI redefinition, $1\\text{ mol}$ contains exactly $6.02214076 \\times 10^{23}$ elementary entities, which must be specified (atoms, molecules, ions, electrons, or formula units).',
      },
      {
        id: 'cc-13',
        category: 'conceptual',
        topic: 'Mass Percentage vs Mole Percentage',
        statement:
          'In pure methane ($\\text{CH}_4$, $M = 16\\text{ g mol}^{-1}$), compare the percentage of hydrogen by atom count to its percentage by mass:',
        options: [
          'Both are $80\\%$',
          '$80\\%$ by atom count and $25\\%$ by mass',
          '$20\\%$ by atom count and $75\\%$ by mass',
          '$75\\%$ by atom count and $25\\%$ by mass',
        ],
        correctIndex: 1,
        explanation:
          'One $\\text{CH}_4$ molecule has $4$ H atoms out of $5$ total atoms, so hydrogen is $\\frac{4}{5}\\times 100 = 80\\%$ by atom count, whereas by mass it is $\\frac{4\\times 1}{16}\\times 100 = 25\\%$.',
      },
      {
        id: 'cc-14',
        category: 'conceptual',
        topic: 'Empirical vs Molecular Formula Identity',
        statement:
          'Which statement is ALWAYS true for two distinct organic compounds that share the exact same empirical formula (such as acetic acid $\\text{C}_2\\text{H}_4\\text{O}_2$ and glucose $\\text{C}_6\\text{H}_{12}\\text{O}_6$)?',
        options: [
          'They have the same molar mass',
          'They have identical percentage composition of each element by mass',
          'They have the same number of atoms per molecule',
          'Equal masses of both compounds contain the same number of molecules',
        ],
        correctIndex: 1,
        explanation:
          'Any molecular formula $(\\text{EF})_k$ scales all atomic counts by the same integer $k$, leaving the mass fractions of every element identical while multiplying the molar mass by $k$.',
      },
      {
        id: 'cc-15',
        category: 'conceptual',
        topic: 'Balancing Chemical Equations',
        statement:
          'Why is it invalid to balance the reaction $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$ by rewriting the product as $\\text{H}_2\\text{O}_2$?',
        options: [
          'Because $\\text{H}_2\\text{O}_2$ still violates atom conservation of oxygen',
          'Changing a subscript changes the chemical identity of the substance itself (from water to hydrogen peroxide)',
          'Coefficients must always be fractions while subscripts must be even integers',
          'Oxygen cannot have a subscript of $2$ in any compound',
        ],
        correctIndex: 1,
        explanation:
          'Subscripts define the fixed atomic composition of a compound; changing $\\text{H}_2\\text{O}$ to $\\text{H}_2\\text{O}_2$ describes a completely different chemical reaction. Only stoichiometric coefficients may be adjusted ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$).',
      },
      {
        id: 'cc-16',
        category: 'conceptual',
        topic: 'Limiting Reagent Criterion',
        statement:
          'Consider $2\\text{Al}(s) + 3\\text{Cl}_2(g) \\to 2\\text{AlCl}_3(s)$. If $4.0\\text{ mol}$ of $\\text{Al}$ is mixed with $4.5\\text{ mol}$ of $\\text{Cl}_2$, which statement is correct?',
        options: [
          '$\\text{Al}$ is the limiting reagent because $4.0 < 4.5$',
          '$\\text{Cl}_2$ is the limiting reagent because $\\dfrac{4.5}{3} = 1.5 < \\dfrac{4.0}{2} = 2.0$',
          'Neither is limiting because both have more than $3\\text{ mol}$',
          '$4.5\\text{ mol}$ of $\\text{AlCl}_3$ is formed',
        ],
        correctIndex: 1,
        keyFormula: 'Limiting reagent minimizes $\\xi = \\dfrac{n_i}{\\nu_i}$',
        explanation:
          'Comparing mole-to-coefficient ratios: $\\frac{n_{\\text{Al}}}{2} = \\frac{4.0}{2} = 2.0$, whereas $\\frac{n_{\\text{Cl}_2}}{3} = \\frac{4.5}{3} = 1.5$. Hence $\\text{Cl}_2$ runs out first and yields $2(1.5) = 3.0\\text{ mol}$ of $\\text{AlCl}_3$.',
      },
      {
        id: 'cc-17',
        category: 'numerical',
        topic: 'Law of Multiple Proportions — Oxide Formulae',
        statement:
          'A metal $M$ forms two oxides. The first oxide has formula $MO$ and contains $50\\%$ metal by mass. The second oxide contains $60\\%$ metal by mass. What is the empirical formula of the second oxide?',
        options: [
          '$MO_2$',
          '$M_2O_3$',
          '$MO_3$',
          '$M_2O_5$',
        ],
        correctIndex: 1,
        explanation:
          'In $MO$, $50\\%\\ M$ and $50\\%\\ O$ in $1:1$ atomic ratio implies $M$ has atomic mass $16\\text{ u}$. In the second oxide ($60\\text{ g }M$, $40\\text{ g }O$), the mole ratio is $M:O = \\frac{60}{16} : \\frac{40}{16} = 3:2$, giving formula $M_2O_3$.',
      },
      {
        id: 'cc-18',
        category: 'numerical',
        topic: 'Average Isotopic Atomic Mass',
        statement:
          'Naturally occurring boron consists of two isotopes $^{10}\\text{B}$ (atomic mass $10.00\\text{ u}$) and $^{11}\\text{B}$ (atomic mass $11.00\\text{ u}$). If the average atomic mass of natural boron is $10.80\\text{ u}$, what is the percentage natural abundance of $^{10}\\text{B}$?',
        options: [
          '$10\\%$',
          '$20\\%$',
          '$25\\%$',
          '$80\\%$',
        ],
        correctIndex: 1,
        keyFormula: '$A_{\\text{avg}} = \\sum f_i A_i$',
        explanation:
          'Let the fractional abundance of $^{10}\\text{B}$ be $x$, so $^{11}\\text{B}$ is $1 - x$. Then $10.00x + 11.00(1 - x) = 10.80 \\implies 11.00 - x = 10.80 \\implies x = 0.20 = 20\\%$.',
      },
      {
        id: 'cc-19',
        category: 'numerical',
        topic: 'Mole Concept — Comparing Total Atom Counts',
        statement:
          'Which of the following samples contains the largest total number of atoms?',
        options: [
          '$2.0\\text{ g}$ of $\\text{H}_2$ gas ($M = 2\\text{ g mol}^{-1}$)',
          '$16.0\\text{ g}$ of $\\text{O}_2$ gas ($M = 32\\text{ g mol}^{-1}$)',
          '$22.0\\text{ g}$ of $\\text{CO}_2$ gas ($M = 44\\text{ g mol}^{-1}$)',
          '$8.0\\text{ g}$ of $\\text{CH}_4$ gas ($M = 16\\text{ g mol}^{-1}$)',
        ],
        correctIndex: 3,
        explanation:
          'Total moles of atoms $=$ (moles of molecules) $\\times$ atomicity: $2.0\\text{ g }\\text{H}_2 = 1.0 \\times 2 = 2.0\\text{ mol}$ atoms; $16.0\\text{ g }\\text{O}_2 = 0.5 \\times 2 = 1.0\\text{ mol}$; $22.0\\text{ g }\\text{CO}_2 = 0.5 \\times 3 = 1.5\\text{ mol}$; $8.0\\text{ g }\\text{CH}_4 = 0.5 \\times 5 = 2.5\\text{ mol}$ atoms (largest).',
      },
      {
        id: 'cc-20',
        category: 'numerical',
        topic: 'Subatomic Particle Counting via Moles',
        statement:
          'How many total electrons are present in $3.6\\text{ g}$ of pure water ($\\text{H}_2\\text{O}$, $M = 18\\text{ g mol}^{-1}$, take $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$)?',
        options: [
          '$1.2044 \\times 10^{23}$',
          '$1.2044 \\times 10^{24}$',
          '$6.022 \\times 10^{23}$',
          '$2.4088 \\times 10^{24}$',
        ],
        correctIndex: 1,
        explanation:
          'Moles of $\\text{H}_2\\text{O} = \\frac{3.6}{18} = 0.2\\text{ mol}$. Each $\\text{H}_2\\text{O}$ molecule has $2(1) + 8 = 10$ electrons, so total electrons $= 0.2 \\times 10 \\times N_A = 2 \\times 6.022 \\times 10^{23} = 1.2044 \\times 10^{24}$.',
      },
      {
        id: 'cc-21',
        category: 'numerical',
        topic: 'Single-Atom Mass & Gram-Atoms',
        statement:
          'The mass of a single atom of an element $X$ is $6.642 \\times 10^{-23}\\text{ g}$. How many moles of atoms (gram-atoms) of $X$ are present in a $20\\text{ kg}$ block of $X$? ($N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$)',
        options: [
          '$250$',
          '$400$',
          '$500$',
          '$800$',
        ],
        correctIndex: 2,
        explanation:
          'Molar mass of $X = (6.642 \\times 10^{-23}\\text{ g}) \\times (6.022 \\times 10^{23}\\text{ mol}^{-1}) = 40.0\\text{ g mol}^{-1}$. Therefore, moles in $20\\text{ kg} = 20000\\text{ g}$ equals $\\frac{20000}{40.0} = 500\\text{ mol}$.',
      },
      {
        id: 'cc-22',
        category: 'numerical',
        topic: 'STP Molar Volume & Combustion Stoichiometry',
        statement:
          'What volume of $\\text{O}_2$ gas at STP (taking $V_m = 22.4\\text{ L mol}^{-1}$) is required for the complete combustion of $6.0\\text{ g}$ of ethane ($\\text{C}_2\\text{H}_6$, $M = 30\\text{ g mol}^{-1}$)?',
        options: [
          '$7.84\\text{ L}$',
          '$11.20\\text{ L}$',
          '$15.68\\text{ L}$',
          '$22.40\\text{ L}$',
        ],
        correctIndex: 2,
        explanation:
          'Balanced reaction: $2\\text{C}_2\\text{H}_6 + 7\\text{O}_2 \\to 4\\text{CO}_2 + 6\\text{H}_2\\text{O}$. Moles of $\\text{C}_2\\text{H}_6 = \\frac{6.0}{30} = 0.20\\text{ mol}$, requiring $\\frac{7}{2}(0.20) = 0.70\\text{ mol}$ of $\\text{O}_2$. At STP, $V = 0.70 \\times 22.4 = 15.68\\text{ L}$.',
      },
      {
        id: 'cc-23',
        category: 'numerical',
        topic: 'Water of Crystallization in Hydrated Salts',
        statement:
          'When $14.3\\text{ g}$ of washing soda ($\\text{Na}_2\\text{CO}_3 \\cdot x\\text{H}_2\\text{O}$) is heated strongly until all water of crystallization escapes, $5.3\\text{ g}$ of anhydrous $\\text{Na}_2\\text{CO}_3$ ($M = 106\\text{ g mol}^{-1}$) remains. Find $x$.',
        options: [
          '$5$',
          '$7$',
          '$8$',
          '$10$',
        ],
        correctIndex: 3,
        explanation:
          'Moles of anhydrous $\\text{Na}_2\\text{CO}_3 = \\frac{5.3}{106} = 0.05\\text{ mol}$. Mass of $\\text{H}_2\\text{O}$ lost $= 14.3 - 5.3 = 9.0\\text{ g}$, so moles of $\\text{H}_2\\text{O} = \\frac{9.0}{18} = 0.50\\text{ mol}$. Thus $x = \\frac{0.50}{0.05} = 10$.',
      },
      {
        id: 'cc-24',
        category: 'numerical',
        topic: 'Percentage Composition & Biomolecular Molar Mass',
        statement:
          'A sample of hemoglobin contains $0.25\\%$ iron ($\\text{Fe}$, $M = 56\\text{ g mol}^{-1}$) by mass. If each hemoglobin molecule contains $4$ $\\text{Fe}$ atoms, calculate the molar mass of hemoglobin.',
        options: [
          '$22400\\text{ g mol}^{-1}$',
          '$44800\\text{ g mol}^{-1}$',
          '$67200\\text{ g mol}^{-1}$',
          '$89600\\text{ g mol}^{-1}$',
        ],
        correctIndex: 3,
        explanation:
          'Mass of Fe per mole of hemoglobin $= 4 \\times 56 = 224\\text{ g}$. Since Fe accounts for $0.25\\%$ of the molar mass $M$, $0.0025 M = 224 \\implies M = \\frac{224}{0.0025} = 89600\\text{ g mol}^{-1}$.',
      },
      {
        id: 'cc-25',
        category: 'numerical',
        topic: 'Empirical Formula, Vapor Density & Molecular Formula',
        statement:
          'An oxide of nitrogen contains $30.43\\%$ nitrogen and $69.57\\%$ oxygen by mass ($\\text{N}=14,\\ \\text{O}=16$). If its vapor density is $46$, what is its molecular formula?',
        options: [
          '$\\text{NO}$',
          '$\\text{NO}_2$',
          '$\\text{N}_2\\text{O}_3$',
          '$\\text{N}_2\\text{O}_4$',
        ],
        correctIndex: 3,
        keyFormula: 'Molar mass $= 2 \\times \\text{Vapour Density}$',
        explanation:
          'Mole ratio $\\text{N}:\\text{O} = \\frac{30.43}{14} : \\frac{69.57}{16} = 2.174 : 4.348 = 1:2$, so the empirical formula is $\\text{NO}_2$ ($M_E = 46\\text{ g mol}^{-1}$). Since $M = 2 \\times \\text{VD} = 2 \\times 46 = 92\\text{ g mol}^{-1}$, $k = \\frac{92}{46} = 2$, giving $\\text{N}_2\\text{O}_4$.',
      },
      {
        id: 'cc-26',
        category: 'numerical',
        topic: 'Combustion Analysis — Empirical & Molecular Formula',
        statement:
          'Complete combustion of $0.30\\text{ g}$ of an organic compound containing only $\\text{C}$, $\\text{H}$, and $\\text{O}$ produces $0.44\\text{ g}$ of $\\text{CO}_2$ and $0.18\\text{ g}$ of $\\text{H}_2\\text{O}$. If its molar mass is $60\\text{ g mol}^{-1}$, find its molecular formula.',
        options: [
          '$\\text{CH}_2\\text{O}$',
          '$\\text{C}_2\\text{H}_4\\text{O}_2$',
          '$\\text{C}_2\\text{H}_6\\text{O}$',
          '$\\text{C}_3\\text{H}_6\\text{O}$',
        ],
        correctIndex: 1,
        explanation:
          'Mass of $\\text{C} = \\frac{12}{44}(0.44) = 0.12\\text{ g}$ ($0.01\\text{ mol}$); mass of $\\text{H} = \\frac{2}{18}(0.18) = 0.02\\text{ g}$ ($0.02\\text{ mol}$); mass of $\\text{O} = 0.30 - 0.12 - 0.02 = 0.16\\text{ g}$ ($0.01\\text{ mol}$). Thus the empirical formula is $\\text{CH}_2\\text{O}$ ($M_E = 30$). With $M = 60$, $k = 2 \\implies \\text{C}_2\\text{H}_4\\text{O}_2$.',
      },
      {
        id: 'cc-27',
        category: 'numerical',
        topic: 'Balancing Redox/Combustion Chemical Equations',
        statement:
          'When the chemical equation $\\text{FeS}_2 + \\text{O}_2 \\to \\text{Fe}_2\\text{O}_3 + \\text{SO}_2$ is balanced using the smallest positive integers, what is the sum of all stoichiometric coefficients (reactants and products)?',
        options: [
          '$15$',
          '$21$',
          '$25$',
          '$29$',
        ],
        correctIndex: 2,
        explanation:
          'Balancing $\\text{Fe}$, $\\text{S}$, and $\\text{O}$ gives $4\\text{FeS}_2 + 11\\text{O}_2 \\to 2\\text{Fe}_2\\text{O}_3 + 8\\text{SO}_2$. Check: Fe ($4=4$), S ($8=8$), O ($22 = 6 + 16$). Sum of coefficients $= 4 + 11 + 2 + 8 = 25$.',
      },
      {
        id: 'cc-28',
        category: 'numerical',
        topic: 'Mass–Volume Stoichiometry',
        statement:
          'What mass of pure potassium chlorate ($\\text{KClO}_3$, $M = 122.5\\text{ g mol}^{-1}$) must be completely decomposed via $2\\text{KClO}_3(s) \\to 2\\text{KCl}(s) + 3\\text{O}_2(g)$ to liberate $6.72\\text{ L}$ of $\\text{O}_2$ at STP ($22.4\\text{ L mol}^{-1}$)?',
        options: [
          '$12.25\\text{ g}$',
          '$24.5\\text{ g}$',
          '$36.75\\text{ g}$',
          '$49.0\\text{ g}$',
        ],
        correctIndex: 1,
        explanation:
          'Moles of $\\text{O}_2 = \\frac{6.72}{22.4} = 0.30\\text{ mol}$. Since $2\\text{ mol }\\text{KClO}_3$ produces $3\\text{ mol }\\text{O}_2$, $n_{\\text{KClO}_3} = \\frac{2}{3}(0.30) = 0.20\\text{ mol}$, whose mass is $0.20 \\times 122.5 = 24.5\\text{ g}$.',
      },
      {
        id: 'cc-29',
        category: 'numerical',
        topic: 'Limiting Reagent & Excess Reactant Leftover',
        statement:
          'In the synthesis $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$, $28.0\\text{ g}$ of $\\text{N}_2$ ($M = 28$) is reacted with $8.0\\text{ g}$ of $\\text{H}_2$ ($M = 2$) assuming complete conversion of the limiting reagent. What mass of $\\text{NH}_3$ is formed, and what mass of which reactant remains unreacted?',
        options: [
          '$34.0\\text{ g }\\text{NH}_3$ formed; $2.0\\text{ g }\\text{H}_2$ remaining',
          '$45.3\\text{ g }\\text{NH}_3$ formed; no reactant remaining',
          '$34.0\\text{ g }\\text{NH}_3$ formed; $4.0\\text{ g }\\text{H}_2$ remaining',
          '$22.7\\text{ g }\\text{NH}_3$ formed; $9.3\\text{ g }\\text{N}_2$ remaining',
        ],
        correctIndex: 0,
        explanation:
          'Initial moles: $n_{\\text{N}_2} = 1.0\\text{ mol}$ and $n_{\\text{H}_2} = 4.0\\text{ mol}$. Since $1.0 < \\frac{4.0}{3}$, $\\text{N}_2$ is limiting, consuming $3.0\\text{ mol}$ ($6.0\\text{ g}$) of $\\text{H}_2$ and leaving $8.0 - 6.0 = 2.0\\text{ g}$ of $\\text{H}_2$. Ammonia formed $= 2.0\\text{ mol} \\times 17\\text{ g mol}^{-1} = 34.0\\text{ g}$.',
      },
      {
        id: 'cc-30',
        category: 'numerical',
        topic: 'Percentage Purity of a Mineral Sample',
        statement:
          'Heating $25.0\\text{ g}$ of an impure limestone sample ($\\text{CaCO}_3$, $M = 100\\text{ g mol}^{-1}$, impurities non-volatile) liberates $4.48\\text{ L}$ of $\\text{CO}_2$ gas at STP ($22.4\\text{ L mol}^{-1}$). What is the percentage purity of $\\text{CaCO}_3$ in the sample?',
        options: [
          '$60\\%$',
          '$75\\%$',
          '$80\\%$',
          '$90\\%$',
        ],
        correctIndex: 2,
        explanation:
          'From $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$, $n_{\\text{CaCO}_3} = n_{\\text{CO}_2} = \\frac{4.48}{22.4} = 0.20\\text{ mol}$, so pure $\\text{CaCO}_3 = 0.20 \\times 100 = 20.0\\text{ g}$. Percentage purity $= \\frac{20.0}{25.0} \\times 100 = 80\\%$.',
      },
      {
        id: 'cc-31',
        category: 'challenger',
        topic: 'Simultaneous Binary Halide Mixture Stoichiometry',
        statement:
          'A solid mixture of $\\text{NaCl}$ ($M = 58.5\\text{ g mol}^{-1}$) and $\\text{KCl}$ ($M = 74.5\\text{ g mol}^{-1}$) weighing $1.330\\text{ g}$ is dissolved in water and treated with excess $\\text{AgNO}_3$, yielding $2.870\\text{ g}$ of dry $\\text{AgCl}$ precipitate ($M = 143.5\\text{ g mol}^{-1}$). Find the exact mass of $\\text{NaCl}$ in the mixture.',
        options: [
          '$0.585\\text{ g}$',
          '$0.745\\text{ g}$',
          '$0.665\\text{ g}$',
          '$0.468\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          'Total moles of $\\text{Cl}^- = n_{\\text{AgCl}} = \\frac{2.870}{143.5} = 0.020\\text{ mol}$. Let $x$ be moles of $\\text{NaCl}$, so moles of $\\text{KCl} = 0.020 - x$. Mass balance gives $58.5x + 74.5(0.020 - x) = 1.330 \\implies 1.490 - 16x = 1.330 \\implies x = 0.010\\text{ mol}$, hence $m_{\\text{NaCl}} = 0.010 \\times 58.5 = 0.585\\text{ g}$.',
      },
      {
        id: 'cc-32',
        category: 'challenger',
        topic: 'Binary Carbonate Thermal Residue Analysis',
        statement:
          'A $1.84\\text{ g}$ mixture of anhydrous $\\text{CaCO}_3$ ($M = 100$) and $\\text{MgCO}_3$ ($M = 84$) is heated to constant mass until complete decomposition into their respective metal oxides, leaving a solid residue of $0.96\\text{ g}$. What is the mass of $\\text{CaCO}_3$ in the initial mixture?',
        options: [
          '$0.84\\text{ g}$',
          '$0.92\\text{ g}$',
          '$1.00\\text{ g}$',
          '$1.20\\text{ g}$',
        ],
        correctIndex: 2,
        explanation:
          'Mass of $\\text{CO}_2$ lost $= 1.84 - 0.96 = 0.88\\text{ g}$, i.e., $0.020\\text{ mol}$ total carbonates. Let $n_{\\text{CaCO}_3} = x$, $n_{\\text{MgCO}_3} = 0.020 - x$. Then $100x + 84(0.020 - x) = 1.84 \\implies 16x = 0.16 \\implies x = 0.010\\text{ mol}$, so $m_{\\text{CaCO}_3} = 1.00\\text{ g}$.',
      },
      {
        id: 'cc-33',
        category: 'challenger',
        topic: 'Sequential Reactions with Compounded Yields',
        statement:
          'Consider the two-step conversion: $4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{80\\%\\text{ yield}} 4\\text{NO} + 6\\text{H}_2\\text{O}$ followed by $2\\text{NO} + \\text{O}_2 \\xrightarrow{75\\%\\text{ yield}} 2\\text{NO}_2$. Starting with $170\\text{ g}$ of $\\text{NH}_3$ ($M = 17$) and excess $\\text{O}_2$, what mass of $\\text{NO}_2$ ($M = 46$) is obtained?',
        options: [
          '$276\\text{ g}$',
          '$345\\text{ g}$',
          '$368\\text{ g}$',
          '$460\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$n_{\\text{NH}_3} = \\frac{170}{17} = 10\\text{ mol}$. Step 1 gives $10 \\times 0.80 = 8.0\\text{ mol}$ of $\\text{NO}$; Step 2 converts this to $8.0 \\times 0.75 = 6.0\\text{ mol}$ of $\\text{NO}_2$. Mass $= 6.0 \\times 46 = 276\\text{ g}$.',
      },
      {
        id: 'cc-34',
        category: 'challenger',
        topic: 'Parallel Reaction Stoichiometry & POAC',
        statement:
          'When $24.5\\text{ g}$ of pure $\\text{KClO}_3$ ($M = 122.5\\text{ g mol}^{-1}$) is heated, it completely decomposes via two simultaneous reactions: $2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$ and $4\\text{KClO}_3 \\to 3\\text{KClO}_4 + \\text{KCl}$. If $0.06\\text{ mol}$ of $\\text{O}_2$ gas is evolved and no $\\text{KClO}_3$ remains, how many moles of $\\text{KClO}_4$ are formed?',
        options: [
          '$0.06\\text{ mol}$',
          '$0.12\\text{ mol}$',
          '$0.15\\text{ mol}$',
          '$0.18\\text{ mol}$',
        ],
        correctIndex: 1,
        keyFormula: 'POAC on O atoms: $3\\,n_{\\text{KClO}_3} = 2\\,n_{\\text{O}_2} + 4\\,n_{\\text{KClO}_4}$',
        explanation:
          'Initial $n_{\\text{KClO}_3} = \\frac{24.5}{122.5} = 0.20\\text{ mol}$ ($0.60\\text{ mol}$ O atoms). Since $\\text{KCl}$ contains no oxygen, conserving O atoms gives $0.60 = 2(0.06) + 4 n_{\\text{KClO}_4} \\implies 4 n_{\\text{KClO}_4} = 0.48 \\implies n_{\\text{KClO}_4} = 0.12\\text{ mol}$.',
      },
      {
        id: 'cc-35',
        category: 'challenger',
        topic: 'Gaseous Eudiometry — Hydrocarbon Formula',
        statement:
          'In an eudiometer at constant temperature and pressure, $20\\text{ mL}$ of a gaseous hydrocarbon $\\text{C}_x\\text{H}_y$ is exploded with $150\\text{ mL}$ of $\\text{O}_2$. After cooling to room temperature (condensing water to liquid), the residual gas volume is $110\\text{ mL}$, which drops further to $50\\text{ mL}$ upon shaking with aqueous $\\text{KOH}$. Identify the hydrocarbon.',
        options: [
          '$\\text{C}_2\\text{H}_4$',
          '$\\text{C}_3\\text{H}_6$',
          '$\\text{C}_3\\text{H}_8$',
          '$\\text{C}_4\\text{H}_{10}$',
        ],
        correctIndex: 2,
        explanation:
          'The $\\text{KOH}$ absorbs $\\text{CO}_2$, leaving $50\\text{ mL}$ unreacted $\\text{O}_2$, so $V_{\\text{CO}_2} = 110 - 50 = 60\\text{ mL}$ and $V_{\\text{O}_2,\\text{used}} = 150 - 50 = 100\\text{ mL}$. By Gay-Lussac’s law on $\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\to x\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}(l)$, $x = \\frac{60}{20} = 3$ and $x + \\frac{y}{4} = \\frac{100}{20} = 5 \\implies y = 8$, hence $\\text{C}_3\\text{H}_8$.',
      },
      {
        id: 'cc-36',
        category: 'challenger',
        topic: 'Incomplete Combustion Product Partitioning',
        statement:
          '$30.0\\text{ g}$ of carbon ($M = 12$) is burned in a closed vessel containing $64.0\\text{ g}$ of $\\text{O}_2$ ($M = 32$) until both reactants are completely consumed, forming a mixture of $\\text{CO}$ ($M = 28$) and $\\text{CO}_2$ ($M = 44$). What mass of $\\text{CO}_2$ is produced?',
        options: [
          '$28.0\\text{ g}$',
          '$44.0\\text{ g}$',
          '$66.0\\text{ g}$',
          '$88.0\\text{ g}$',
        ],
        correctIndex: 2,
        explanation:
          'Available atoms: $n_{\\text{C}} = \\frac{30.0}{12} = 2.5\\text{ mol}$ and $n_{\\text{O}} = 2 \\times \\frac{64.0}{32} = 4.0\\text{ mol}$. Let $a = n_{\\text{CO}}$ and $b = n_{\\text{CO}_2}$. Then $a + b = 2.5$ and $a + 2b = 4.0$, giving $b = 1.5\\text{ mol}$ of $\\text{CO}_2$, or $1.5 \\times 44 = 66.0\\text{ g}$.',
      },
      {
        id: 'cc-37',
        category: 'challenger',
        topic: 'Redefining the Atomic Mass & Mole Reference Scale',
        statement:
          'Suppose the unified atomic mass unit is redefined as $\\text{u}_{\\text{new}} = \\dfrac{1}{6}$ of the mass of one $^{12}\\text{C}$ atom (instead of $\\frac{1}{12}$), and $1\\text{ mol}_{\\text{new}}$ is defined as the number of atoms in $6\\text{ g}$ of $^{12}\\text{C}$. For molecular oxygen ($\\text{O}_2$, standard molar mass $32\\text{ g mol}^{-1}$), what would be the new mass of one mole ($\\text{g mol}_{\\text{new}}^{-1}$) and the mass of a single $\\text{O}_2$ molecule in grams?',
        options: [
          '$16\\text{ g mol}_{\\text{new}}^{-1}$; single-molecule mass in grams unchanged',
          '$64\\text{ g mol}_{\\text{new}}^{-1}$; single-molecule mass in grams doubles',
          '$16\\text{ g mol}_{\\text{new}}^{-1}$; single-molecule mass in grams halves',
          '$32\\text{ g mol}_{\\text{new}}^{-1}$; single-molecule mass in grams unchanged',
        ],
        correctIndex: 0,
        explanation:
          'The physical mass of one $\\text{O}_2$ molecule in grams does not depend on human units. However, $6\\text{ g}$ of $^{12}\\text{C}$ contains $\\frac{1}{2}N_A$ atoms, so $1\\text{ mol}_{\\text{new}}$ contains half as many molecules as a standard mole, halving the molar mass of $\\text{O}_2$ to $16\\text{ g mol}_{\\text{new}}^{-1}$.',
      },
      {
        id: 'cc-38',
        category: 'challenger',
        topic: 'Law of Reciprocal Proportions',
        statement:
          'Methane ($\\text{CH}_4$) contains $75\\%$ carbon and $25\\%$ hydrogen by mass, while carbon dioxide ($\\text{CO}_2$) contains $27.27\\%$ carbon and $72.73\\%$ oxygen by mass. Using $1\\text{ g}$ of carbon as the fixed reference, let $r$ be the ratio of the mass of oxygen in $\\text{CO}_2$ to the mass of hydrogen in $\\text{CH}_4$. What is $r$, and how does it relate to water ($\\text{H}_2\\text{O}$)?',
        options: [
          '$r = 8:1$, equal to the $\\text{O}:\\text{H}$ mass ratio in $\\text{H}_2\\text{O}$ (illustrating reciprocal proportions)',
          '$r = 1:8$, equal to the $\\text{O}:\\text{H}$ mass ratio in $\\text{H}_2\\text{O}$',
          '$r = 4:1$, double the $\\text{O}:\\text{H}$ mass ratio in $\\text{H}_2\\text{O}$',
          '$r = 16:1$, equal to the $\\text{O}:\\text{H}$ mass ratio in $\\text{H}_2\\text{O}_2$',
        ],
        correctIndex: 0,
        explanation:
          'Per $1\\text{ g}$ of $\\text{C}$, $\\text{CH}_4$ contains $\\frac{25}{75} = \\frac{1}{3}\\text{ g}$ of $\\text{H}$ and $\\text{CO}_2$ contains $\\frac{72.73}{27.27} = \\frac{8}{3}\\text{ g}$ of $\\text{O}$. Their ratio is $r = \\frac{8/3}{1/3} = 8:1$, matching the $\\text{O}:\\text{H} = 16:2 = 8:1$ mass ratio in $\\text{H}_2\\text{O}$ (Richter’s Law of Reciprocal Proportions).',
      },
      {
        id: 'cc-39',
        category: 'challenger',
        topic: 'Equimolar Iron Oxide Reduction Stoichiometry',
        statement:
          'An equimolar mixture of $\\text{FeO}$ ($M = 72$) and $\\text{Fe}_2\\text{O}_3$ ($M = 160$) having total mass $23.2\\text{ g}$ is completely reduced to metallic $\\text{Fe}$ ($M = 56$) by passing excess $\\text{CO}(g)$, and all resulting $\\text{CO}_2$ is absorbed in excess $\\text{Ca(OH)}_2$ to precipitate $\\text{CaCO}_3$ ($M = 100$). Calculate the mass of $\\text{CaCO}_3$ formed.',
        options: [
          '$20.0\\text{ g}$',
          '$30.0\\text{ g}$',
          '$40.0\\text{ g}$',
          '$56.0\\text{ g}$',
        ],
        correctIndex: 2,
        explanation:
          'One mole each of $\\text{FeO}$ and $\\text{Fe}_2\\text{O}_3$ has mass $72 + 160 = 232\\text{ g}$ and represents $\\text{Fe}_3\\text{O}_4$, so $23.2\\text{ g}$ corresponds to $0.10\\text{ mol }\\text{FeO} + 0.10\\text{ mol }\\text{Fe}_2\\text{O}_3$, containing $0.10(1 + 3) = 0.40\\text{ mol}$ of removable oxygen atoms. Each $\\text{CO} + [\\text{O}] \\to \\text{CO}_2 \\to \\text{CaCO}_3$ gives $0.40\\text{ mol }\\text{CaCO}_3 = 0.40 \\times 100 = 40.0\\text{ g}$.',
      },
      {
        id: 'cc-40',
        category: 'challenger',
        topic: 'Metal Alloy Gas-Evolution Stoichiometry',
        statement:
          'A $5.40\\text{ g}$ sample of an $\\text{Al}\\text{–}\\text{Mg}$ alloy ($\\text{Al} = 27$, $\\text{Mg} = 24$) reacts completely with excess dilute $\\text{HCl}$ according to $2\\text{Al} + 6\\text{HCl} \\to 2\\text{AlCl}_3 + 3\\text{H}_2$ and $\\text{Mg} + 2\\text{HCl} \\to \\text{MgCl}_2 + \\text{H}_2$, liberating $6.048\\text{ L}$ of $\\text{H}_2$ at STP ($22.4\\text{ L mol}^{-1}$). What is the mass percentage of $\\text{Al}$ in the alloy?',
        options: [
          '$40\\%$',
          '$50\\%$',
          '$60\\%$',
          '$75\\%$',
        ],
        correctIndex: 2,
        explanation:
          'Moles of $\\text{H}_2 = \\frac{6.048}{22.4} = 0.27\\text{ mol}$. Letting $m_{\\text{Al}} = x\\text{ g}$, $m_{\\text{Mg}} = 5.40 - x$, hydrogen stoichiometry gives $\\frac{3}{2}\\frac{x}{27} + \\frac{5.40 - x}{24} = 0.27 \\implies \\frac{x}{18} + \\frac{5.40 - x}{24} = 0.27$. Multiplying by $72$: $4x + 16.20 - 3x = 19.44 \\implies x = 3.24\\text{ g}$, so $\\%\\text{Al} = \\frac{3.24}{5.40} \\times 100 = 60\\%$.',
      },
    ],
  },

  'chem-atom-structure': {
    chapterLabel: 'Chapter 02',
    title: 'Structure of the Atom — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (13 Conceptual, 12 Numerical, 5 Official IAT PYQs, 10 Challengers) covering sub-atomic particles, atomic models, Bohr’s model of hydrogen atom, de Broglie and Heisenberg principles, quantum numbers, orbital shapes and nodes, and quantum mechanical configurations.',
    storageKey: 'imp_q_chem_atom_structure_v1',
    questions: [
      {
        id: 'ca-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Sub-atomic Particle Counting & Charge Neutrality',
        statement:
          'Consider a hypothetical case in which the charge of a proton is twice that of an electron in magnitude ($+2e$ vs $-e$). Using this hypothetical rule, how many protons ($P$), neutrons ($N$), and electrons ($E$) would a neutral $^{23}\\text{Na}$ ($Z = 11$) atom contain?',
        options: [
          '$P = 12,\\\\ N = 11,\\\\ E = 23$',
          '$P = 11,\\\\ N = 12,\\\\ E = 23$',
          '$P = 11,\\\\ N = 12,\\\\ E = 11$',
          '$P = 11,\\\\ N = 12,\\\\ E = 22$',
        ],
        correctIndex: 3,
        explanation:
          'Atomic identity ($Z = 11$) fixes $P = 11$ and mass number $A = 23$ fixes $N = 23 - 11 = 12$. For electrical neutrality when each proton carries $+2e$ and each electron carries $-e$, $2P = E \\implies E = 22$.',
      },
      {
        id: 'ca-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Photoelectric Effect & Threshold Frequency',
        statement:
          'The maximum kinetic energy of photoelectrons ejected from a metal on irradiation with light of frequency $3.8 \\times 10^{16}\\text{ Hz}$ is $K$. When irradiated with light of frequency $2.4 \\times 10^{16}\\text{ Hz}$, the kinetic energy becomes $\\dfrac{K}{2}$. What is the threshold frequency $\\nu_0$ of the metal?',
        options: [
          '$1.5 \\times 10^{16}\\text{ Hz}$',
          '$1.2 \\times 10^{16}\\text{ Hz}$',
          '$2.0 \\times 10^{16}\\text{ Hz}$',
          '$1.0 \\times 10^{16}\\text{ Hz}$',
        ],
        correctIndex: 3,
        keyFormula: '$K_{\\max} = h(\\nu - \\nu_0)$',
        explanation:
          'Using Einstein’s photoelectric equation, $K = h(3.8 \\times 10^{16} - \\nu_0)$ and $\\frac{K}{2} = h(2.4 \\times 10^{16} - \\nu_0)$. Dividing gives $3.8 \\times 10^{16} - \\nu_0 = 2(2.4 \\times 10^{16} - \\nu_0) \\implies \\nu_0 = (4.8 - 3.8) \\times 10^{16} = 1.0 \\times 10^{16}\\text{ Hz}$.',
      },
      {
        id: 'ca-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Probability Density of 1s Orbital',
        statement:
          'For a hydrogen atom in its $1s$ orbital, where is the electron probability density $|\\psi_{1s}(r)|^2$ maximum?',
        options: [
          'At the nucleus ($r = 0$)',
          'At the Bohr radius ($r = a_0$)',
          'At twice the Bohr radius ($r = 2a_0$)',
          'At infinite distance ($r \\to \\infty$)',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\psi_{1s}(r) \\propto e^{-r/a_0}$, $|\\psi_{1s}(r)|^2 \\propto e^{-2r/a_0}$ decreases monotonically with $r$ and attains its maximum at the nucleus $r = 0$ (whereas the radial probability distribution $4\\pi r^2 |\\psi_{1s}|^2$ peaks at $r = a_0$).',
      },
      {
        id: 'ca-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Radial Nodes in Hydrogenic / Multi-electron Orbitals',
        statement:
          'How many radial nodes does a $\\text{Ca}^+$ ion ($Z = 20$) possess in its $4s$ orbital?',
        options: [
          '$3$',
          '$0$',
          '$1$',
          '$2$',
        ],
        correctIndex: 0,
        keyFormula: 'Radial nodes $= n - l - 1$',
        explanation:
          'For any $4s$ orbital, $n = 4$ and $l = 0$, so the number of radial (spherical) nodes is $n - l - 1 = 4 - 0 - 1 = 3$.',
      },
      {
        id: 'ca-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Photoelectric Effect & Radiation Power',
        statement:
          'The threshold wavelength to eject an electron from a metal is $500\\text{ nm}$. What is the total kinetic energy of all photoelectrons ejected per second when the entire monochromatic output of a $100\\text{ W}$ bulb at wavelength $300\\text{ nm}$ strikes the metal surface?',
        options: [
          '$40\\text{ J}$',
          '$2.6 \\times 10^{-19}\\text{ J}$',
          '$1.6 \\times 10^{-19}\\text{ J}$',
          '$80\\text{ J}$',
        ],
        correctIndex: 0,
        explanation:
          'Per photon, $\\frac{K_{\\max}}{E} = \\frac{hc/\\lambda - hc/\\lambda_0}{hc/\\lambda} = 1 - \\frac{\\lambda}{\\lambda_0} = 1 - \\frac{300}{500} = 0.40$. With $100\\text{ J s}^{-1}$ of incident photons all ejecting electrons, total photoelectron kinetic energy per second $= 0.40 \\times 100 = 40\\text{ J}$.',
      },
      {
        id: 'ca-6',
        category: 'conceptual',
        topic: 'Discovery of Sub-atomic Particles',
        statement:
          'Which statement correctly contrasts cathode rays (electrons) and anode / canal rays (gaseous cations)?',
        options: [
          'Both have identical specific charge ($e/m$) independent of the gas inside the discharge tube',
          'The $e/m$ ratio of cathode rays is independent of the residual gas, whereas that of anode rays depends on the nature of the gas',
          'Anode rays originate directly from the metallic anode material rather than ionized gas atoms',
          'The $e/m$ ratio of canal rays is much larger than that of cathode rays',
        ],
        correctIndex: 1,
        explanation:
          'Electrons are fundamental constituents common to all matter so their $e/m$ is universal ($\\approx 1.7588 \\times 10^{11}\\text{ C kg}^{-1}$), whereas positive canal rays consist of ionized gas molecules whose mass $m$ varies with the gas filled in the tube.',
      },
      {
        id: 'ca-7',
        category: 'conceptual',
        topic: 'Rutherford Nuclear Model',
        statement:
          'In Rutherford’s $\\alpha$-particle scattering experiment, why did nearly all $\\alpha$-particles pass straight through the thin gold foil while about $1$ in $20000$ bounced back by nearly $180^\\circ$?',
        options: [
          'Positive charge and mass are distributed uniformly across the atom',
          'Most of the atom is empty space, while virtually all mass and positive charge are concentrated in an extremely small, dense nucleus',
          'Electrons attract $\\alpha$-particles strongly enough to reflect them back',
          'Gold atoms have no electrons in their ground state',
        ],
        correctIndex: 1,
        explanation:
          'Negligible deflection of most $\\alpha$-particles proves the atom is largely empty space, whereas rare large-angle back-scattering implies head-on repulsion from a tiny, massive, positively charged core ($r_{\\text{nuc}} \\sim 10^{-15}\\text{ m}$ vs $r_{\\text{atom}} \\sim 10^{-10}\\text{ m}$).',
      },
      {
        id: 'ca-8',
        category: 'conceptual',
        topic: 'Isobars, Isotones & Isoelectronic Species',
        statement:
          'Which pair correctly represents isotones?',
        options: [
          '$^{14}_{6}\\text{C}$ and $^{14}_{7}\\text{N}$',
          '$^{14}_{6}\\text{C}$ and $^{16}_{8}\\text{O}$',
          '$^{12}_{6}\\text{C}$ and $^{14}_{6}\\text{C}$',
          '$\\text{Na}^+$ and $\\text{F}^-$',
        ],
        correctIndex: 1,
        explanation:
          'Isotones have the same number of neutrons ($N = A - Z$): for $^{14}_{6}\\text{C}$, $N = 14 - 6 = 8$; for $^{16}_{8}\\text{O}$, $N = 16 - 8 = 8$. $^{14}\\text{C}/^{14}\\text{N}$ are isobars, $^{12}\\text{C}/^{14}\\text{C}$ are isotopes, and $\\text{Na}^+/\\text{F}^-$ are isoelectronic.',
      },
      {
        id: 'ca-9',
        category: 'conceptual',
        topic: 'Bohr Model Postulates & Limitations',
        statement:
          'Which feature is a genuine limitation of Bohr’s atomic model?',
        options: [
          'It fails to explain the line spectrum of the neutral hydrogen atom',
          'It violates Heisenberg’s uncertainty principle by assigning simultaneously fixed radius and momentum, and cannot explain Zeeman/Stark splitting or multi-electron spectra',
          'It predicts negative total energy for bound stationary states',
          'It ignores electrostatic attraction between proton and electron',
        ],
        correctIndex: 1,
        explanation:
          'Bohr’s model accurately predicts the gross spectrum of one-electron species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}$) but fails for multi-electron atoms, Zeeman/Stark fine splittings, and molecular bonding, and conflicts with Heisenberg’s uncertainty principle.',
      },
      {
        id: 'ca-10',
        category: 'conceptual',
        topic: 'Dual Nature of Matter — de Broglie Hypothesis',
        statement:
          'How does de Broglie’s matter-wave hypothesis justify Bohr’s angular momentum quantization $mvr = n\\dfrac{h}{2\\pi}$?',
        options: [
          'An electron must form a standing wave around a circular orbit, requiring circumference $2\\pi r = n\\lambda$',
          'The electron emits continuous radiation equal to $nh\\nu$',
          'Photons travel inside the nucleus along elliptical orbits',
          'Kinetic energy is always independent of principal quantum number $n$',
        ],
        correctIndex: 0,
        explanation:
          'Constructive interference of an electron wave around a circular orbit requires an integral number of wavelengths: $2\\pi r = n\\lambda = n\\frac{h}{mv} \\implies mvr = n\\frac{h}{2\\pi}$.',
      },
      {
        id: 'ca-11',
        category: 'conceptual',
        topic: 'Quantum Numbers & Orbital Properties',
        statement:
          'Which quantum number primarily determines the three-dimensional shape of an atomic orbital and the number of angular (planar/conical) nodes?',
        options: [
          'Principal quantum number ($n$)',
          'Azimuthal (orbital angular momentum) quantum number ($l$)',
          'Magnetic quantum number ($m_l$)',
          'Electron spin quantum number ($m_s$)',
        ],
        correctIndex: 1,
        explanation:
          'The azimuthal quantum number $l \\in \\{0, 1, \\dots, n-1\\}$ determines orbital shape ($s, p, d, f$), orbital angular momentum $\\sqrt{l(l+1)}\\hbar$, and the number of angular nodes (exactly $l$).',
      },
      {
        id: 'ca-12',
        category: 'conceptual',
        topic: 'Shapes & Nodal Surfaces of d-Orbitals',
        statement:
          'Which statement correctly compares the five $3d$ orbitals ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}$)?',
        options: [
          'All five $3d$ orbitals possess two planar nodal surfaces intersecting at the nucleus',
          '$d_{xy}$ has zero electron density along the $z$-axis and has the $xz$ and $yz$ planes as nodal planes, whereas $d_{z^2}$ has two conical nodal surfaces instead of planar nodes',
          '$d_{z^2}$ has its main lobes along the $x$- and $y$-axes with zero density on the $z$-axis',
          '$d_{x^2-y^2}$ has its lobes directed bisecting the $x$- and $y$-axes at $45^\\circ$',
        ],
        correctIndex: 1,
        explanation:
          'While $d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}$ each have two perpendicular nodal planes, $d_{z^2} \\propto (3\\cos^2\\theta - 1)$ vanishes when $\\cos\\theta = \\pm\\frac{1}{\\sqrt{3}}$, forming two conical nodal surfaces centered on the $z$-axis.',
      },
      {
        id: 'ca-13',
        category: 'conceptual',
        topic: 'Subshell Energy Ordering: H vs Multi-Electron Atoms',
        statement:
          'Compare the energy ordering of the $3s$, $3p$, and $3d$ orbitals in a neutral hydrogen atom ($\\text{H}$) versus a neutral potassium atom ($Z = 19$):',
        options: [
          'In both atoms, $E_{3s} < E_{3p} < E_{3d}$',
          'In both atoms, $E_{3s} = E_{3p} = E_{3d}$',
          'In $\\text{H}$, $E_{3s} = E_{3p} = E_{3d}$ (degenerate), whereas in $\\text{K}$, $E_{3s} < E_{3p} < E_{3d}$ due to penetration and shielding',
          'In $\\text{H}$, $E_{3d} < E_{3p} < E_{3s}$',
        ],
        correctIndex: 2,
        explanation:
          'In one-electron hydrogenic species, orbital energy depends solely on $n$ ($3s=3p=3d$). In multi-electron atoms, inner-shell shielding lowers the effective nuclear charge differently by $l$, splitting energies according to $(n + l)$ ($s$ penetrates closest to the nucleus, so $E_{3s} < E_{3p} < E_{3d}$).',
      },
      {
        id: 'ca-14',
        category: 'conceptual',
        topic: 'Allowed Quantum Number Combinations',
        statement:
          'Which of the following sets of quantum numbers $(n, l, m_l, m_s)$ is NOT permitted for an electron in an atom?',
        options: [
          '$n = 3,\\ l = 2,\\ m_l = 0,\\ m_s = +\\frac{1}{2}$',
          '$n = 4,\\ l = 3,\\ m_l = -2,\\ m_s = -\\frac{1}{2}$',
          '$n = 2,\\ l = 2,\\ m_l = 0,\\ m_s = +\\frac{1}{2}$',
          '$n = 2,\\ l = 1,\\ m_l = -1,\\ m_s = -\\frac{1}{2}$',
        ],
        correctIndex: 2,
        explanation:
          'The azimuthal quantum number must obey $0 \\le l \\le n - 1$. For $n = 2$, only $l = 0$ ($2s$) and $l = 1$ ($2p$) are valid; $l = 2$ is forbidden.',
      },
      {
        id: 'ca-15',
        category: 'conceptual',
        topic: 'Pauli Exclusion & Hund’s Rule',
        statement:
          'In the ground state of a nitrogen atom ($1s^2 2s^2 2p^3$), the three $2p$ electrons occupy $2p_x^1, 2p_y^1, 2p_z^1$ with parallel spins rather than pairing in one $2p$ orbital. Which two reasons explain this?',
        options: [
          'Lower electron–electron repulsion in separate orbitals and maximum exchange energy stabilization for parallel spins (Hund’s rule)',
          'Aufbau rule forces $2p_x$ to lie lower in energy than $2p_y$ in a free atom',
          'Pauli exclusion forbids any two electrons from sharing a $2p$ orbital',
          'Nuclear spin forces parallel alignment of all $7$ electrons',
        ],
        correctIndex: 0,
        explanation:
          'Occupying degenerate orbitals singly minimizes inter-electronic Coulombic repulsion, while parallel spins maximize the quantum-mechanical exchange energy (pairs of parallel-spin electrons per subshell $= \\binom{3}{2} = 3$), lowering total energy.',
      },
      {
        id: 'ca-16',
        category: 'conceptual',
        topic: 'Anomalous Ground-State Configurations',
        statement:
          'What are the true ground-state valence configurations of Chromium ($Z = 24$) and Copper ($Z = 29$)?',
        options: [
          '$\\text{Cr}: [\\text{Ar}]3d^4 4s^2$, $\\text{Cu}: [\\text{Ar}]3d^9 4s^2$',
          '$\\text{Cr}: [\\text{Ar}]3d^5 4s^1$, $\\text{Cu}: [\\text{Ar}]3d^{10} 4s^1$',
          '$\\text{Cr}: [\\text{Ar}]3d^5 4s^2$, $\\text{Cu}: [\\text{Ar}]3d^{10} 4s^2$',
          '$\\text{Cr}: [\\text{Ar}]3d^6 4s^0$, $\\text{Cu}: [\\text{Ar}]3d^{10} 4s^1$',
        ],
        correctIndex: 1,
        explanation:
          'Half-filled ($3d^5$) and completely filled ($3d^{10}$) subshells gain extra stability from symmetrical electron distribution and maximized exchange energy, so one $4s$ electron shifts into $3d$.',
      },
      {
        id: 'ca-17',
        category: 'conceptual',
        topic: 'Bohr Energy Relations & Virial Theorem',
        statement:
          'For an electron in any Bohr stationary orbit of a hydrogen-like species, what is the ratio $\\text{Kinetic Energy} : \\text{Potential Energy} : \\text{Total Energy}$ ($\\text{KE} : \\text{PE} : E$)?',
        options: [
          '$1 : -2 : -1$',
          '$-1 : 2 : 1$',
          '$2 : -1 : 1$',
          '$1 : -1 : 0$',
        ],
        correctIndex: 0,
        explanation:
          'By the Coulombic virial theorem, $\\text{KE} = +\\frac{Ze^2}{8\\pi\\varepsilon_0 r}$, $\\text{PE} = -\\frac{Ze^2}{4\\pi\\varepsilon_0 r} = -2\\,\\text{KE}$, and $E = \\text{KE} + \\text{PE} = -\\text{KE}$, giving $\\text{KE}:\\text{PE}:E = 1 : -2 : -1$.',
      },
      {
        id: 'ca-18',
        category: 'conceptual',
        topic: 'Schrödinger Wavefunction vs Radial Distribution',
        statement:
          'Which statement correctly distinguishes the wavefunction $\\psi(r,\\theta,\\phi)$ from the radial probability density function $4\\pi r^2 R_{nl}^2(r)$?',
        options: [
          '$\\psi$ itself is always positive and directly equals the probability of finding an electron',
          '$\\psi$ is a probability amplitude (can be positive or negative and has no direct physical meaning alone), whereas $4\\pi r^2 R_{nl}^2(r)\\,dr$ gives the probability of finding the electron in a spherical shell between $r$ and $r + dr$',
          'Both $\\psi_{1s}$ and $4\\pi r^2 R_{1s}^2$ are zero at the nucleus $r = 0$',
          '$4\\pi r^2 R_{2s}^2(r)$ has two spherical nodes because $n = 2$',
        ],
        correctIndex: 1,
        explanation:
          'Born’s interpretation states that $|\\psi|^2\\,dV$ is probability density while $\\psi$ can change sign across nodes. Integrating over angles yields $4\\pi r^2 R_{nl}^2(r)\\,dr$, which vanishes at $r = 0$ and has $n - l - 1$ finite radial nodes.',
      },
      {
        id: 'ca-19',
        category: 'numerical',
        topic: 'Bohr Radius & Velocity Scaling',
        statement:
          'Taking the first Bohr radius of hydrogen as $a_0 = 0.529\\text{ Å}$ ($52.9\\text{ pm}$), what is the radius of the third stationary orbit ($n = 3$) of a doubly ionized lithium ion ($\\text{Li}^{2+}$, $Z = 3$)?',
        options: [
          '$0.529\\text{ Å}$',
          '$1.587\\text{ Å}$',
          '$4.761\\text{ Å}$',
          '$0.176\\text{ Å}$',
        ],
        correctIndex: 1,
        keyFormula: '$r_n = a_0 \\dfrac{n^2}{Z}$',
        explanation:
          'Since $r_n = a_0 \\frac{n^2}{Z}$, substituting $n = 3$ and $Z = 3$ gives $r_3(\\text{Li}^{2+}) = 0.529 \\times \\frac{3^2}{3} = 3 \\times 0.529 = 1.587\\text{ Å}$.',
      },
      {
        id: 'ca-20',
        category: 'numerical',
        topic: 'Ionization Energy of Hydrogen-Like Ions',
        statement:
          'Given that the ground-state energy of the hydrogen atom is $-13.6\\text{ eV}$, calculate the second ionization energy of helium ($\\text{He}^+ \\to \\text{He}^{2+} + e^-$) from its ground state.',
        options: [
          '$13.6\\text{ eV}$',
          '$27.2\\text{ eV}$',
          '$54.4\\text{ eV}$',
          '$108.8\\text{ eV}$',
        ],
        correctIndex: 2,
        explanation:
          '$\\text{He}^+$ is a hydrogen-like one-electron ion with $Z = 2$. Its ionization energy from $n = 1$ is $\\text{IE} = 13.6 Z^2 = 13.6 \\times 2^2 = 54.4\\text{ eV}$.',
      },
      {
        id: 'ca-21',
        category: 'numerical',
        topic: 'Spectral Transition Wavelength Ratios',
        statement:
          'What is the ratio of the shortest wavelength of the Lyman series ($\\infty \\to 1$) to the shortest wavelength of the Balmer series ($\\infty \\to 2$) in the atomic hydrogen emission spectrum?',
        options: [
          '$1 : 4$',
          '$4 : 1$',
          '$3 : 4$',
          '$1 : 2$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{\\infty}\\right) = \\frac{R_H}{n_1^2} \\implies \\lambda_{\\min} = \\frac{n_1^2}{R_H}$. Thus $\\frac{\\lambda_{\\min,\\text{Lyman}}}{\\lambda_{\\min,\\text{Balmer}}} = \\frac{1^2}{2^2} = \\frac{1}{4}$.',
      },
      {
        id: 'ca-22',
        category: 'numerical',
        topic: 'Maximum Number of Emission Lines',
        statement:
          'An electron in a sample of hydrogen atoms is excited to the $n = 5$ shell. Assuming transitions occur down to the ground state ($n = 1$), what is the maximum number of distinct emission spectral lines that can be observed?',
        options: [
          '$6$',
          '$8$',
          '$10$',
          '$15$',
        ],
        correctIndex: 2,
        keyFormula: 'Max lines from $n \\to 1$: $\\dfrac{n(n-1)}{2}$',
        explanation:
          'Every pair of energy levels between $n = 5$ and $n = 1$ gives a distinct line: $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$ lines ($4$ Lyman, $3$ Balmer, $2$ Paschen, $1$ Brackett).',
      },
      {
        id: 'ca-23',
        category: 'numerical',
        topic: 'Photon Number & Bulb Output',
        statement:
          'A monochromatic light source of wavelength $400\\text{ nm}$ emits $3.0 \\times 10^{-18}\\text{ J}$ of energy in a single pulse. Approximately how many photons are contained in this pulse? (Take $h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$)',
        options: [
          '$3$',
          '$6$',
          '$9$',
          '$12$',
        ],
        correctIndex: 1,
        explanation:
          'Energy of one $400\\text{ nm}$ photon is $E_1 = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{400 \\times 10^{-9}} \\approx 4.97 \\times 10^{-19}\\text{ J}$. Number of photons $N = \\frac{3.0 \\times 10^{-18}}{4.97 \\times 10^{-19}} \\approx 6$.',
      },
      {
        id: 'ca-24',
        category: 'numerical',
        topic: 'de Broglie Wavelength of Accelerated Electron',
        statement:
          'An electron (mass $m \\approx 9.1 \\times 10^{-31}\\text{ kg}$, charge $e = 1.6 \\times 10^{-19}\\text{ C}$) is accelerated from rest through a potential difference of $100\\text{ V}$. Estimate its de Broglie wavelength.',
        options: [
          '$0.123\\text{ Å}$',
          '$1.23\\text{ Å}$',
          '$12.3\\text{ Å}$',
          '$0.615\\text{ Å}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\lambda_{\\text{electron}} \\approx \\dfrac{12.27}{\\sqrt{V}}\\text{ Å}$',
        explanation:
          'Using $\\lambda = \\frac{h}{\\sqrt{2meV}} \\approx \\frac{12.27}{\\sqrt{V}}\\text{ Å}$, at $V = 100\\text{ V}$ we obtain $\\lambda = \\frac{12.27}{10} \\approx 1.23\\text{ Å}$.',
      },
      {
        id: 'ca-25',
        category: 'numerical',
        topic: 'Heisenberg Uncertainty Principle Calculation',
        statement:
          'If the position of an electron ($m = 9.1 \\times 10^{-31}\\text{ kg}$) is measured with an uncertainty of $\\Delta x = 1.0 \\times 10^{-10}\\text{ m}$, what is the minimum possible uncertainty in its velocity $\\Delta v$? (Take $\\frac{h}{4\\pi} \\approx 5.28 \\times 10^{-35}\\text{ J s}$)',
        options: [
          '$5.8 \\times 10^4\\text{ m s}^{-1}$',
          '$5.8 \\times 10^5\\text{ m s}^{-1}$',
          '$5.8 \\times 10^6\\text{ m s}^{-1}$',
          '$1.2 \\times 10^7\\text{ m s}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'From $\\Delta x\\,(m\\Delta v) \\ge \\frac{h}{4\\pi}$, $\\Delta v_{\\min} = \\frac{5.28 \\times 10^{-35}}{9.1 \\times 10^{-31} \\times 1.0 \\times 10^{-10}} \\approx 5.8 \\times 10^5\\text{ m s}^{-1}$.',
      },
      {
        id: 'ca-26',
        category: 'numerical',
        topic: 'Orbital Angular Momentum & Quantum Counting',
        statement:
          'How many orbitals in the $n = 4$ shell have magnetic quantum number $m_l = +2$, and what is the orbital angular momentum of a $4d$ electron?',
        options: [
          '$1$ orbital; $\\sqrt{2}\\hbar$',
          '$2$ orbitals; $\\sqrt{6}\\hbar$',
          '$2$ orbitals; $2\\hbar$',
          '$4$ orbitals; $\\sqrt{12}\\hbar$',
        ],
        correctIndex: 1,
        explanation:
          'For $n = 4$, $l \\in \\{0, 1, 2, 3\\}$. Magnetic quantum number $m_l = +2$ requires $l \\ge 2$, occurring once in $4d$ ($l=2$) and once in $4f$ ($l=3$) — $2$ orbitals total. For $4d$ ($l = 2$), $L = \\sqrt{l(l+1)}\\hbar = \\sqrt{6}\\hbar$.',
      },
      {
        id: 'ca-27',
        category: 'numerical',
        topic: 'Maximum Electrons Matching Combined Quantum Numbers',
        statement:
          'What is the maximum number of electrons in an atom that can simultaneously have $n = 4$, $m_l = 0$, and $m_s = +\\dfrac{1}{2}$?',
        options: [
          '$1$',
          '$2$',
          '$4$',
          '$8$',
        ],
        correctIndex: 2,
        explanation:
          'For $n = 4$, there are four subshells ($4s, 4p, 4d, 4f$, corresponding to $l = 0, 1, 2, 3$), each containing exactly one orbital with $m_l = 0$. Since each orbital holds one electron with $m_s = +\\frac{1}{2}$, the maximum is $4$.',
      },
      {
        id: 'ca-28',
        category: 'numerical',
        topic: 'Total Number of Nodes in Orbitals',
        statement:
          'For a $4p$ orbital versus a $3d$ orbital, what are the numbers of (radial nodes, angular nodes, total nodes), respectively?',
        options: [
          '$(2, 1, 3)$ and $(0, 2, 2)$',
          '$(3, 1, 4)$ and $(1, 2, 3)$',
          '$(1, 2, 3)$ and $(0, 2, 2)$',
          '$(2, 1, 3)$ and $(1, 1, 2)$',
        ],
        correctIndex: 0,
        explanation:
          'Radial nodes $= n - l - 1$, angular nodes $= l$, and total nodes $= n - 1$. For $4p$ ($n=4, l=1$): radial $= 2$, angular $= 1$, total $= 3$. For $3d$ ($n=3, l=2$): radial $= 0$, angular $= 2$, total $= 2$.',
      },
      {
        id: 'ca-29',
        category: 'numerical',
        topic: 'Spin-Only Magnetic Moment of Ion',
        statement:
          'How many unpaired electrons and what spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ are present in a ground-state $\\text{Fe}^{3+}$ ion ($Z = 26$)?',
        options: [
          '$4$ unpaired electrons; $4.90\\text{ BM}$',
          '$5$ unpaired electrons; $5.92\\text{ BM}$',
          '$3$ unpaired electrons; $3.87\\text{ BM}$',
          '$6$ unpaired electrons; $6.93\\text{ BM}$',
        ],
        correctIndex: 1,
        explanation:
          'Neutral Fe is $[\\text{Ar}]3d^6 4s^2$. Removing three electrons ($4s^2$ then one $3d$) gives $\\text{Fe}^{3+}: [\\text{Ar}]3d^5$ with $n = 5$ unpaired electrons, so $\\mu = \\sqrt{5(7)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.',
      },
      {
        id: 'ca-30',
        category: 'numerical',
        topic: 'de Broglie Ratio of Bohr Orbit Electrons',
        statement:
          'In a hydrogen atom, what is the ratio of the de Broglie wavelength $\\lambda_4$ of an electron in the $4$th Bohr orbit to $\\lambda_2$ in the $2$nd Bohr orbit?',
        options: [
          '$1 : 2$',
          '$2 : 1$',
          '$4 : 1$',
          '$1 : 4$',
        ],
        correctIndex: 1,
        explanation:
          'In the $n$-th Bohr orbit, $v_n \\propto \\frac{1}{n}$, so $\\lambda_n = \\frac{h}{m v_n} \\propto n$ (also directly from $2\\pi r_n = n\\lambda_n$ with $r_n \\propto n^2 \\implies \\lambda_n \\propto n$). Thus $\\frac{\\lambda_4}{\\lambda_2} = \\frac{4}{2} = 2 : 1$.',
      },
      {
        id: 'ca-31',
        category: 'challenger',
        topic: 'Expectation Value of Radius in 1s Hydrogen',
        statement:
          'Using the normalized ground-state hydrogen wavefunction $\\psi_{1s}(r) = \\dfrac{1}{\\sqrt{\\pi a_0^3}}e^{-r/a_0}$, compute the quantum-mechanical expectation value $\\langle r \\rangle = \\displaystyle\\int_0^\\infty r \\left(4\\pi r^2 |\\psi_{1s}(r)|^2\\right)dr$ (given $\\int_0^\\infty x^n e^{-\\alpha x}\\,dx = \\frac{n!}{\\alpha^{n+1}}$).',
        options: [
          '$0.5\\,a_0$',
          '$1.0\\,a_0$',
          '$1.5\\,a_0$',
          '$2.0\\,a_0$',
        ],
        correctIndex: 2,
        explanation:
          '$\\langle r \\rangle = \\frac{4}{a_0^3}\\int_0^\\infty r^3 e^{-2r/a_0}\\,dr = \\frac{4}{a_0^3}\\cdot\\frac{3!}{(2/a_0)^4} = \\frac{4 \\times 6}{16}a_0 = 1.5\\,a_0$ (greater than the most probable radius $a_0$ because of the long exponential tail).',
      },
      {
        id: 'ca-32',
        category: 'challenger',
        topic: 'Radial Maxima & Node of Hydrogen 2s Orbital',
        statement:
          'The radial wavefunction of the hydrogen $2s$ orbital is $R_{2s}(r) = \\dfrac{1}{2\\sqrt{2}\\,a_0^{3/2}}\\left(2 - \\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}$. At what radial distances $r$ do the inner and outer maxima of the radial probability distribution $P(r) = r^2 |R_{2s}(r)|^2$ occur?',
        options: [
          '$r = (3 - \\sqrt{5})a_0$ and $r = (3 + \\sqrt{5})a_0$',
          '$r = 2a_0$ and $r = 4a_0$',
          '$r = (2 - \\sqrt{2})a_0$ and $r = (2 + \\sqrt{2})a_0$',
          '$r = a_0$ and $r = 4a_0$',
        ],
        correctIndex: 0,
        explanation:
          'Setting $u = r/a_0$, $P(u) \\propto u^2(2-u)^2 e^{-u}$, so extrema satisfy $\\frac{d}{du}\\left[u(2-u)e^{-u/2}\\right] = 0$, giving $2 - 2u - \\frac{1}{2}(2u - u^2) = 0 \\implies u^2 - 6u + 4 = 0 \\implies u = 3 \\pm \\sqrt{5}$ ($r \\approx 0.76\\,a_0$ and $5.24\\,a_0$, flanking the node at $u = 2$).',
      },
      {
        id: 'ca-33',
        category: 'challenger',
        topic: 'Spectral Transition Matching Across Hydrogenic Ions',
        statement:
          'A photon emitted during the transition $n = 4 \\to n = 2$ in a $\\text{He}^+$ ion ($Z = 2$) strikes a hydrogen atom in its ground state ($n = 1$). To which excited state $n_f$ is the hydrogen atom promoted?',
        options: [
          '$n_f = 2$',
          '$n_f = 3$',
          '$n_f = 4$',
          'The electron is ionized',
        ],
        correctIndex: 0,
        explanation:
          'For $\\text{He}^+$ ($Z = 2$): $\\Delta E = 13.6(2)^2\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = 13.6\\left(1 - \\frac{1}{4}\\right) = 10.2\\text{ eV}$, which equals the $n = 1 \\to n = 2$ excitation energy $13.6\\left(1 - \\frac{1}{2^2}\\right)$ of hydrogen, promoting $\\text{H}$ to $n_f = 2$.',
      },
      {
        id: 'ca-34',
        category: 'challenger',
        topic: 'Isoenergetic Line Overlap Between H and He+',
        statement:
          'In an emission spectrum of a mixture of $\\text{H}$ and $\\text{He}^+$ gases, which $\\text{He}^+$ transition has the exact same wavelength (neglecting reduced-mass correction) as the first line ($\\text{H}_\\alpha$: $n = 3 \\to n = 2$) of the Balmer series of hydrogen?',
        options: [
          '$n = 6 \\to n = 4$',
          '$n = 5 \\to n = 3$',
          '$n = 4 \\to n = 2$',
          '$n = 6 \\to n = 3$',
        ],
        correctIndex: 0,
        explanation:
          'Wavelength matches when $Z_{\\text{H}}^2\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = Z_{\\text{He}^+}^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$. With $Z_{\\text{He}^+} = 2$, $4\\left(\\frac{1}{4^2} - \\frac{1}{6^2}\\right) = \\frac{1}{2^2} - \\frac{1}{3^2}$, matching $n = 6 \\to n = 4$ (Pickering series).',
      },
      {
        id: 'ca-35',
        category: 'challenger',
        topic: 'Hypothetical Spin Quantum Rule & Periodic Structure',
        statement:
          'Suppose in an alternate universe the spin quantum number could take three values $m_s \\in \\{-1, 0, +1\\}$ while all $(n, l, m_l)$ rules and the $(n + l)$ filling order remained unchanged. What would be the atomic number of the third noble gas (after filling $1s$, $2s\\,2p$, and $3s\\,3p$)?',
        options: [
          '$18$',
          '$24$',
          '$27$',
          '$30$',
        ],
        correctIndex: 2,
        explanation:
          'If each orbital holds $3$ electrons instead of $2$, closed shells through $3p$ hold $3 \\times (1 + 1 + 3 + 1 + 3) = 3 \\times 9 = 27$ electrons (compared to $\\text{Ar}$ at $Z = 18 = 2 \\times 9$).',
      },
      {
        id: 'ca-36',
        category: 'challenger',
        topic: 'Atomic Recoil Kinetic Energy During Emission',
        statement:
          'A stationary free hydrogen atom of mass $M$ undergoes the transition $n = 2 \\to n = 1$, emitting a photon of energy $\\Delta E = 10.2\\text{ eV}$ ($\\ll Mc^2$). What is the approximate recoil kinetic energy of the hydrogen atom in terms of $\\Delta E$ and $Mc^2$?',
        options: [
          '$\\dfrac{(\\Delta E)^2}{2Mc^2}$',
          '$\\dfrac{\\Delta E}{2Mc^2}$',
          '$\\dfrac{(\\Delta E)^2}{Mc^2}$',
          '$\\dfrac{Mc^2}{2\\Delta E}$',
        ],
        correctIndex: 0,
        explanation:
          'By momentum conservation, $p_{\\text{atom}} = p_{\\text{photon}} \\approx \\frac{\\Delta E}{c}$. Hence the non-relativistic recoil kinetic energy is $K_{\\text{atom}} = \\frac{p_{\\text{atom}}^2}{2M} \\approx \\frac{(\\Delta E)^2}{2Mc^2}$.',
      },
      {
        id: 'ca-37',
        category: 'challenger',
        topic: 'Bohr Velocity Ratio & Fine-Structure Constant',
        statement:
          'Using Bohr’s model for hydrogen ($Z = 1$), the speed of the electron in the first orbit is $v_1 \\approx 2.18 \\times 10^6\\text{ m s}^{-1}$. How many revolutions per second does the electron complete in the $n = 2$ orbit of hydrogen (given $r_1 = 0.529\\text{ Å}$)?',
        options: [
          '$6.56 \\times 10^{15}\\text{ s}^{-1}$',
          '$8.20 \\times 10^{14}\\text{ s}^{-1}$',
          '$1.64 \\times 10^{15}\\text{ s}^{-1}$',
          '$3.28 \\times 10^{15}\\text{ s}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'Frequency $f_n = \\frac{v_n}{2\\pi r_n} \\propto \\frac{1/n}{n^2} = \\frac{1}{n^3}$. At $n = 1$, $f_1 = \\frac{2.18 \\times 10^6}{2\\pi \\times 0.529 \\times 10^{-10}} \\approx 6.56 \\times 10^{15}\\text{ s}^{-1}$. Thus $f_2 = \\frac{f_1}{8} \\approx 8.20 \\times 10^{14}\\text{ s}^{-1}$.',
      },
      {
        id: 'ca-38',
        category: 'challenger',
        topic: 'Variational Energy Bound for 1D Box',
        statement:
          'For a particle of mass $m$ in a $1\\text{D}$ infinite potential well of width $L = 1$ ($0 < x < 1$), consider the trial wavefunction $\\psi(x) = x(1 - x)$. Evaluate the variational energy $\\langle E \\rangle = \\dfrac{\\int_0^1 \\psi(x)\\left(-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2}\\right)dx}{\\int_0^1 \\psi^2(x)\\,dx}$ in units of $\\dfrac{\\hbar^2}{2m}$.',
        options: [
          '$5$',
          '$\\pi^2$',
          '$10$',
          '$12$',
        ],
        correctIndex: 2,
        explanation:
          '$\\int_0^1 (x - x^2)^2\\,dx = \\frac{1}{3} - \\frac{1}{2} + \\frac{1}{5} = \\frac{1}{30}$. With $-\\psi^{\\prime\\prime}(x) = +2$, the numerator is $2\\int_0^1 (x - x^2)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{1}{3}$. Thus $\\langle E \\rangle = \\frac{1/3}{1/30} = 10$ (just above the exact ground-state value $\\pi^2 \\approx 9.87$).',
      },
      {
        id: 'ca-39',
        category: 'challenger',
        topic: 'Photoelectric Stopping Potential Slope',
        statement:
          'Photoelectric stopping potentials $V_s$ are plotted against incident frequency $\\nu$ for two metals $\\text{A}$ (work function $2.0\\text{ eV}$) and $\\text{B}$ (work function $4.2\\text{ eV}$). How do the slopes and $\\nu$-intercepts of the two linear plots compare?',
        options: [
          'Same slope $h/e$; $\\text{B}$ has a larger $\\nu$-intercept',
          'Larger slope for $\\text{B}$; same $\\nu$-intercept',
          'Same slope $h/e$; $\\text{A}$ has a larger $\\nu$-intercept',
          'Smaller slope for $\\text{B}$; larger $V_s$-intercept for $\\text{B}$',
        ],
        correctIndex: 0,
        explanation:
          'From $e V_s = h\\nu - \\phi$, $V_s = \\frac{h}{e}\\nu - \\frac{\\phi}{e}$. Every metal shares the identical universal slope $\\frac{h}{e}$, while the threshold frequency intercept $\\nu_0 = \\frac{\\phi}{h}$ is higher for $\\text{B}$.',
      },
      {
        id: 'ca-40',
        category: 'challenger',
        topic: 'Cascade Statistics in Excited Atomic Ensemble',
        statement:
          'A single isolated $\\text{He}^+$ ion initially in $n = 4$ cascades down to $n = 1$. Suppose we want to produce at least one photon capable of ionizing a ground-state $\\text{H}$ atom ($\\Delta E \\ge 13.6\\text{ eV}$). Which transition path guarantees success?',
        options: [
          'Only $4 \\to 1$',
          '$4 \\to 2$ followed by $2 \\to 1$, or $4 \\to 3 \\to 1$, or $4 \\to 1$ (any step reaching $n = 1$)',
          'Only $4 \\to 2$ and $4 \\to 1$',
          'No transition in $\\text{He}^+$ emits $\\ge 13.6\\text{ eV}$',
        ],
        correctIndex: 1,
        explanation:
          'In $\\text{He}^+$ ($Z = 2$), level energies are $-54.4/n^2\\text{ eV}$ ($E_1 = -54.4$, $E_2 = -13.6$, $E_3 = -6.04\\text{ eV}$). Every transition ending at $n = 1$ ($2 \\to 1 = 40.8\\text{ eV}$, $3 \\to 1 = 48.36\\text{ eV}$, $4 \\to 1 = 51.0\\text{ eV}$) far exceeds $13.6\\text{ eV}$.',
      },
    ],
  },

  'chem-periodic': {
    chapterLabel: 'Chapter 03',
    title: 'Classification of Elements & Periodicity — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (20 Conceptual, 8 Numerical, 2 Official IAT PYQs, 10 Challengers) covering genesis of periodic classification, Modern Periodic Law, IUPAC naming, s/p/d/f block classification, atomic and ionic radii, ionization enthalpy, electron gain enthalpy, electronegativity, and oxide trends.',
    storageKey: 'imp_q_chem_periodic_v1',
    questions: [
      {
        id: 'cp-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Successive Ionization Energies & Valence Electrons',
        statement:
          'The first five ionization energies ($\\text{IE}_1$ to $\\text{IE}_5$, in $\\text{eV}$) of two $p$-block elements $\\text{X}$ and $\\text{Y}$ are: for $\\text{X}$: $6.0, 18.8, 28.4, 120.0, 153.7$; and for $\\text{Y}$: $8.2, 16.3, 33.5, 45.1, 166.7$. How many valence electrons do $\\text{X}$ and $\\text{Y}$ have, respectively?',
        options: [
          '$3, 4$',
          '$4, 5$',
          '$3, 5$',
          '$1, 4$',
        ],
        correctIndex: 0,
        explanation:
          'For $\\text{X}$, the abrupt jump occurs between $\\text{IE}_3$ ($28.4\\text{ eV}$) and $\\text{IE}_4$ ($120.0\\text{ eV}$), showing that removing the $4$th electron breaks into an inner noble-gas core, so $\\text{X}$ has $3$ valence electrons (e.g., $\\text{Al}$). For $\\text{Y}$, the jump occurs between $\\text{IE}_4$ ($45.1$) and $\\text{IE}_5$ ($166.7$), giving $4$ valence electrons (e.g., $\\text{Si}$).',
      },
      {
        id: 'cp-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Superheavy Element Block & Group Prediction',
        statement:
          'If a new element with atomic number $Z = 120$ is discovered and synthesized, to which family of elements will it belong?',
        options: [
          'Alkaline earth metals (Group $2$)',
          'Alkali metals (Group $1$)',
          'Halogens (Group $17$)',
          'Noble gases (Group $18$)',
        ],
        correctIndex: 0,
        explanation:
          'Oganesson ($Z = 118$) closes Period $7$ ($7p^6$, Group $18$). Element $119$ fills $8s^1$ (alkali metal, Group $1$) and $Z = 120$ has configuration $[\\text{Og}]8s^2$, placing it in Group $2$ (alkaline earth metals).',
      },
      {
        id: 'cp-3',
        category: 'conceptual',
        topic: 'Genesis of Periodic Classification',
        statement:
          'Which of the following triads does NOT follow Dobereiner’s law of triads (approximately equal arithmetic mean of atomic masses and similar group chemistry)?',
        options: [
          '$\\text{Li},\\ \\text{Na},\\ \\text{K}$ ($7, 23, 39$)',
          '$\\text{Ca},\\ \\text{Sr},\\ \\text{Ba}$ ($40, 88, 137$)',
          '$\\text{Cl},\\ \\text{Br},\\ \\text{I}$ ($35.5, 80, 127$)',
          '$\\text{F},\\ \\text{Cl},\\ \\text{Br}$ ($19, 35.5, 80$)',
        ],
        correctIndex: 3,
        explanation:
          'In $\\text{F, Cl, Br}$, the mean of $19$ and $80$ is $49.5$, far from $35.5$ ($\\text{Cl}$). Dobereiner’s halogen triad is $\\text{Cl, Br, I}$ (mean $\\approx 81.2 \\approx 80$).',
      },
      {
        id: 'cp-4',
        category: 'conceptual',
        topic: 'Mendeleev’s Predictions & Anomalies',
        statement:
          'In Mendeleev’s periodic table, the predicted “Eka-aluminium” and “Eka-silicon” were later discovered as:',
        options: [
          'Scandium and Germanium',
          'Gallium and Germanium',
          'Gallium and Indium',
          'Technetium and Rhenium',
        ],
        correctIndex: 1,
        explanation:
          'Mendeleev left gaps below boron (Eka-boron $\\to$ Scandium), aluminium (Eka-aluminium $\\to$ Gallium), and silicon (Eka-silicon $\\to$ Germanium), accurately predicting their atomic weights, densities, and oxide formulae.',
      },
      {
        id: 'cp-5',
        category: 'conceptual',
        topic: 'Modern Periodic Law & Moseley’s Experiment',
        statement:
          'What experimental observation led Henry Moseley to formulate the Modern Periodic Law (periodicity as a function of atomic number $Z$ rather than atomic mass)?',
        options: [
          'A linear correlation between the square root of characteristic X-ray frequency $\\sqrt{\\nu}$ and atomic number $Z$',
          'A linear correlation between density and atomic mass',
          'Equal atomic volumes of all alkali metals',
          'Constant first ionization energy across every transition series',
        ],
        correctIndex: 0,
        keyFormula: '$\\sqrt{\\nu} = a(Z - b)$',
        explanation:
          'Moseley observed that $\\sqrt{\\nu}$ of characteristic X-rays plotted linearly against $Z$ rather than atomic weight, establishing $Z$ as the fundamental organizing property and resolving mass inversions such as $\\text{Ar–K}$ and $\\text{Co–Ni}$.',
      },
      {
        id: 'cp-6',
        category: 'conceptual',
        topic: 'IUPAC Nomenclature for Z > 100',
        statement:
          'What is the systematic IUPAC temporary name and symbol for the element with atomic number $Z = 117$?',
        options: [
          'Ununseptium ($\\text{Uus}$)',
          'Unnilseptium ($\\text{Uns}$)',
          'Unhexseptium ($\\text{Uhs}$)',
          'Ununennium ($\\text{Uue}$)',
        ],
        correctIndex: 0,
        explanation:
          'IUPAC roots are $1 = \\text{un}$, $1 = \\text{un}$, $7 = \\text{sept}$ + `-ium` $\\implies$ Ununseptium ($\\text{Uus}$), subsequently given the permanent name Tennessine ($\\text{Ts}$).',
      },
      {
        id: 'cp-7',
        category: 'conceptual',
        topic: 'Block Classification & Exceptions',
        statement:
          'Which pair of elements has outer electronic configurations that classify them as anomalies relative to naive block/diagonal expectation, yet correctly assigns Helium and Palladium to Group $18$ and Group $10$?',
        options: [
          '$\\text{He}\\ (1s^2)$ placed in $p$-block Group $18$, and $\\text{Pd}\\ ([\\text{Kr}]4d^{10}5s^0)$ in $d$-block Group $10$',
          '$\\text{H}\\ (1s^1)$ placed in Group $17$, and $\\text{Cr}$ in $p$-block',
          '$\\text{La}\\ (Z=57)$ is a $p$-block element, and $\\text{He}$ is in Group $2$',
          '$\\text{Pd}\\ ([\\text{Kr}]4d^8 5s^2)$ and $\\text{He}\\ (1s^2 2s^0)$ in $s$-block',
        ],
        correctIndex: 0,
        explanation:
          'Helium ($1s^2$) has a filled valence shell matching noble-gas chemistry so it sits in Group $18$, while Palladium ($[\\text{Kr}]4d^{10}5s^0$) has an empty $5s$ subshell yet belongs to $d$-block Group $10$.',
      },
      {
        id: 'cp-8',
        category: 'conceptual',
        topic: 'Inner-Transition ($f$-Block) Series Boundaries',
        statement:
          'Which atomic-number ranges strictly constitute the $4f$ Lanthanoid series and $5f$ Actinoid series?',
        options: [
          '$\\text{Ce}\\ (58)\\text{–}\\text{Lu}\\ (71)$ and $\\text{Th}\\ (90)\\text{–}\\text{Lr}\\ (103)$',
          '$\\text{La}\\ (57)\\text{–}\\text{Yb}\\ (70)$ and $\\text{Ac}\\ (89)\\text{–}\\text{No}\\ (102)$',
          '$\\text{La}\\ (57)\\text{–}\\text{Hf}\\ (72)$ and $\\text{Ac}\\ (89)\\text{–}\\text{Rf}\\ (104)$',
          '$\\text{Ba}\\ (56)\\text{–}\\text{Lu}\\ (71)$ and $\\text{Ra}\\ (88)\\text{–}\\text{Lr}\\ (103)$',
        ],
        correctIndex: 0,
        explanation:
          'Both series follow $\\text{La}\\ (57, 5d^1 6s^2)$ and $\\text{Ac}\\ (89, 6d^1 7s^2)$: the $14$ lanthanoids span $Z = 58\\text{–}71$ ($\\text{Ce–Lu}$) and the $14$ actinoids span $Z = 90\\text{–}103$ ($\\text{Th–Lr}$).',
      },
      {
        id: 'cp-9',
        category: 'conceptual',
        topic: 'Atomic Radius Trends Across Period 2',
        statement:
          'Why is the reported atomic radius of Neon ($Z = 10$) substantially larger than that of Fluorine ($Z = 9$) even though atomic size decreases across Period $2$?',
        options: [
          'Neon has a lower effective nuclear charge than fluorine',
          'Noble gas radii are measured as non-bonded van der Waals radii, whereas halogen radii are half the shorter covalent bond distance',
          'Neon possesses an additional $3s$ shell',
          'Fluorine has stronger electron–electron repulsions expanding its valence shell beyond Neon',
        ],
        correctIndex: 1,
        explanation:
          'Van der Waals radii include the full non-bonded contact distance and are systematically larger than covalent radii measured within shared-electron bonds.',
      },
      {
        id: 'cp-10',
        category: 'conceptual',
        topic: 'Group 13 Atomic Radius Anomaly (Al vs Ga)',
        statement:
          'Which order correctly ranks the atomic radii of Group $13$ elements?',
        options: [
          '$\\text{B} < \\text{Al} < \\text{Ga} < \\text{In} < \\text{Tl}$',
          '$\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$',
          '$\\text{Tl} < \\text{In} < \\text{Ga} < \\text{Al} < \\text{B}$',
          '$\\text{B} < \\text{Al} < \\text{In} < \\text{Ga} < \\text{Tl}$',
        ],
        correctIndex: 1,
        explanation:
          'Gallium ($Z=31$) follows the first $3d^{10}$ transition series; the $10$ poorly shielding $3d$ electrons pull Gallium’s $4p$ shell closer, making $r_{\\text{Ga}} (135\\text{ pm}) < r_{\\text{Al}} (143\\text{ pm})$.',
      },
      {
        id: 'cp-11',
        category: 'conceptual',
        topic: 'Isoelectronic Ionic Radii',
        statement:
          'Arrange the isoelectronic ions $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$ in strictly decreasing order of ionic radius:',
        options: [
          '$\\text{Al}^{3+} > \\text{Mg}^{2+} > \\text{Na}^+ > \\text{F}^- > \\text{O}^{2-} > \\text{N}^{3-}$',
          '$\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$',
          '$\\text{N}^{3-} > \\text{F}^- > \\text{O}^{2-} > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$',
          '$\\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+} > \\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^-$',
        ],
        correctIndex: 1,
        explanation:
          'All six species have $10$ electrons. As nuclear charge $Z$ increases from $7$ ($\\text{N}^{3-}$) to $13$ ($\\text{Al}^{3+}$), stronger nuclear pull contracts the electron cloud monotonically.',
      },
      {
        id: 'cp-12',
        category: 'conceptual',
        topic: 'First Ionization Enthalpy Anomalies in Period 2',
        statement:
          'Which sequence accurately gives the increasing order of first ionization enthalpy ($\\Delta_i H_1$) for $\\text{Li}, \\text{Be}, \\text{B}, \\text{C}, \\text{N}, \\text{O}, \\text{F}, \\text{Ne}$?',
        options: [
          '$\\text{Li} < \\text{Be} < \\text{B} < \\text{C} < \\text{N} < \\text{O} < \\text{F} < \\text{Ne}$',
          '$\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}$',
          '$\\text{Li} < \\text{B} < \\text{Be} < \\text{O} < \\text{C} < \\text{N} < \\text{F} < \\text{Ne}$',
          '$\\text{Ne} < \\text{F} < \\text{O} < \\text{N} < \\text{C} < \\text{B} < \\text{Be} < \\text{Li}$',
        ],
        correctIndex: 1,
        explanation:
          'Be ($2s^2$, better $2s$ penetration and filled subshell) exceeds B ($2s^2 2p^1$), and N ($2p^3$, symmetrical half-filled stability with zero pairing repulsion) exceeds O ($2p^4$, paired $2p$ repulsion).',
      },
      {
        id: 'cp-13',
        category: 'conceptual',
        topic: 'Second Ionization Enthalpy ($\\text{IE}_2$) Comparison',
        statement:
          'Among Carbon, Nitrogen, Oxygen, and Fluorine, which element has the HIGHEST second ionization enthalpy ($\\text{IE}_2$)?',
        options: [
          'Carbon',
          'Nitrogen',
          'Oxygen',
          'Fluorine',
        ],
        correctIndex: 2,
        explanation:
          'Removing a second electron means ionizing the $+1$ cations: $\\text{C}^+ (2p^1)$, $\\text{N}^+ (2p^2)$, $\\text{O}^+ (2p^3)$, $\\text{F}^+ (2p^4)$. Because $\\text{O}^+$ has an exact half-filled $2p^3$ configuration, $\\text{IE}_2(\\text{O}) > \\text{IE}_2(\\text{F}) > \\text{IE}_2(\\text{N}) > \\text{IE}_2(\\text{C})$.',
      },
      {
        id: 'cp-14',
        category: 'conceptual',
        topic: 'Electron Gain Enthalpy Trend in Halogens & Chalcogens',
        statement:
          'Why does Chlorine ($\\Delta_{eg}H = -349\\text{ kJ mol}^{-1}$) have a more negative (more exothermic) electron gain enthalpy than Fluorine ($-328\\text{ kJ mol}^{-1}$)?',
        options: [
          'Chlorine is more electronegative than Fluorine',
          'Fluorine’s $2p$ orbital is very compact, creating strong inter-electronic repulsion toward an incoming electron compared to Chlorine’s larger $3p$ subshell',
          'Chlorine has a filled $3d$ subshell',
          'Fluorine’s first electron gain enthalpy is endothermic',
        ],
        correctIndex: 1,
        explanation:
          'Adding an electron to the tiny $n = 2$ shell of $\\text{F}$ (or $\\text{O}$) suffers greater electron-electron repulsion than adding to the more spacious $n = 3$ shell of $\\text{Cl}$ (or $\\text{S}$), so $|\\Delta_{eg}H(\\text{Cl})| > |\\Delta_{eg}H(\\text{F})|$ and $|\\Delta_{eg}H(\\text{S})| > |\\Delta_{eg}H(\\text{O})|$.',
      },
      {
        id: 'cp-15',
        category: 'conceptual',
        topic: 'Endothermic Second Electron Gain Enthalpy',
        statement:
          'For Oxygen forming an oxide ion ($\\text{O}(g) \\xrightarrow{e^-} \\text{O}^-(g) \\xrightarrow{e^-} \\text{O}^{2-}(g)$), which signs apply to $\\Delta_{eg}H_1$ and $\\Delta_{eg}H_2$?',
        options: [
          'Both $\\Delta_{eg}H_1 < 0$ and $\\Delta_{eg}H_2 < 0$',
          '$\\Delta_{eg}H_1 < 0$ (exothermic) and $\\Delta_{eg}H_2 > 0$ (strongly endothermic)',
          '$\\Delta_{eg}H_1 > 0$ and $\\Delta_{eg}H_2 < 0$',
          'Both $\\Delta_{eg}H_1 > 0$ and $\\Delta_{eg}H_2 > 0$',
        ],
        correctIndex: 1,
        explanation:
          'Capturing the first electron by neutral $\\text{O}(g)$ releases energy ($\\Delta_{eg}H_1 = -141\\text{ kJ mol}^{-1}$), whereas forcing a second electron onto negatively charged $\\text{O}^-(g)$ requires overcoming electrostatic repulsion ($\\Delta_{eg}H_2 = +780\\text{ kJ mol}^{-1} > 0$).',
      },
      {
        id: 'cp-16',
        category: 'conceptual',
        topic: 'Noble Gas Electron Gain Enthalpies',
        statement:
          'What is the sign of the first electron gain enthalpy ($\\Delta_{eg}H_1$) for Neon ($\\text{Ne}$) and Argon ($\\text{Ar}$)?',
        options: [
          'Slightly negative, since all atoms attract electrons',
          'Large positive (endothermic), because an added electron must enter the next higher principal energy shell',
          'Exactly zero by definition',
          'Negative for $\\text{Ar}$ and positive for $\\text{Ne}$',
        ],
        correctIndex: 1,
        explanation:
          'Closed $ns^2 np^6$ shells force an extra electron into the high-energy $(n+1)s$ orbital, making $\\Delta_{eg}H_1$ strongly positive ($+116\\text{ kJ mol}^{-1}$ for $\\text{Ne}$, $+96\\text{ kJ mol}^{-1}$ for $\\text{Ar}$).',
      },
      {
        id: 'cp-17',
        category: 'conceptual',
        topic: 'Electronegativity Scales & Trends',
        statement:
          'Which statement correctly distinguishes Electronegativity ($\\chi$) from Electron Gain Enthalpy ($\\Delta_{eg}H$)?',
        options: [
          'Both are measured exclusively in $\\text{kJ mol}^{-1}$ for isolated gaseous atoms',
          '$\\chi$ measures the relative tendency of a bonded atom in a molecule to attract shared electrons and increases $\\text{F} > \\text{O} > \\text{N} \\approx \\text{Cl}$, whereas $\\Delta_{eg}H$ applies to an isolated gaseous atom',
          'Chlorine has a higher Pauling electronegativity than Fluorine',
          'Electronegativity is completely independent of the oxidation state or hybridization of an atom',
        ],
        correctIndex: 1,
        explanation:
          'Unlike isolated-atom $\\Delta_{eg}H$, Pauling electronegativity applies inside chemical bonds ($\\chi_{\\text{F}} = 4.0 > \\chi_{\\text{O}} = 3.5 > \\chi_{\\text{N}} \\approx \\chi_{\\text{Cl}} \\approx 3.0$) and increases with higher oxidation state and greater $s$-character ($sp > sp^2 > sp^3$).',
      },
      {
        id: 'cp-18',
        category: 'conceptual',
        topic: 'Acid-Base Nature of Period 3 Oxides',
        statement:
          'Which list classifies the Period $3$ oxides $\\text{Na}_2\\text{O},\\ \\text{Al}_2\\text{O}_3,\\ \\text{P}_4\\text{O}_{10},\\ \\text{Cl}_2\\text{O}_7$ in order of acid–base character?',
        options: [
          'Strongly basic, amphoteric, acidic, strongly acidic',
          'Amphoteric, basic, neutral, acidic',
          'Strongly acidic, neutral, basic, strongly basic',
          'Basic, strongly basic, amphoteric, strongly acidic',
        ],
        correctIndex: 0,
        explanation:
          'Across a period, metallic character falls and non-metallic character rises, shifting oxides from strongly basic ($\\text{Na}_2\\text{O}$) through amphoteric ($\\text{Al}_2\\text{O}_3$) to acidic ($\\text{SiO}_2, \\text{P}_4\\text{O}_{10}, \\text{SO}_3$) and strongly acidic ($\\text{Cl}_2\\text{O}_7$).',
      },
      {
        id: 'cp-19',
        category: 'conceptual',
        topic: 'Amphoteric & Neutral Oxides',
        statement:
          'Which set consists ONLY of neutral oxides ($\\text{neither acidic nor basic}$ in water)?',
        options: [
          '$\\text{CO},\\ \\text{NO},\\ \\text{N}_2\\text{O}$',
          '$\\text{CO}_2,\\ \\text{NO}_2,\\ \\text{N}_2\\text{O}_5$',
          '$\\text{ZnO},\\ \\text{Al}_2\\text{O}_3,\\ \\text{SnO}_2$',
          '$\\text{SO}_2,\\ \\text{CO},\\ \\text{BeO}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{CO}, \\text{NO}$, and $\\text{N}_2\\text{O}$ are neutral oxides; $\\text{ZnO}, \\text{Al}_2\\text{O}_3, \\text{SnO}_2, \\text{BeO}$ are amphoteric; and $\\text{CO}_2, \\text{NO}_2, \\text{N}_2\\text{O}_5, \\text{SO}_2$ are acidic.',
      },
      {
        id: 'cp-20',
        category: 'conceptual',
        topic: 'Diagonal Relationship',
        statement:
          'Lithium resembles Magnesium and Beryllium resembles Aluminium primarily because these diagonally adjacent pairs share nearly identical:',
        options: [
          'Valence electron counts',
          'Charge-to-radius ratios (ionic polarizing power) and electronegativities',
          'Numbers of electron shells',
          'Nuclear neutron-to-proton ratios',
        ],
        correctIndex: 1,
        explanation:
          'Moving left-to-right increases polarizing power while moving down decreases it, so diagonal pairs ($\\text{Li–Mg}, \\text{Be–Al}, \\text{B–Si}$) retain very similar ionic potential ($q/r^2$) and electronegativity, yielding covalent character and analogous carbonate/nitride behavior.',
      },
      {
        id: 'cp-21',
        category: 'conceptual',
        topic: 'Inert Pair Effect in Heavy p-Block Elements',
        statement:
          'Why is $\\text{TlCl}$ more stable than $\\text{TlCl}_3$, and $\\text{Pb(II)}$ more stable than $\\text{Pb(IV)}$?',
        options: [
          'Poor shielding by intervening $d$ and $f$ electrons makes the heavy $6s^2$ electron pair strongly bound to the nucleus (inert pair effect)',
          'Thallium and Lead belong to Period $4$ and have no $p$ orbitals',
          'The $6p$ electrons are lower in energy than $6s$ electrons',
          'Chlorine cannot oxidize elements beyond $+1$',
        ],
        correctIndex: 0,
        explanation:
          'In Group $13$–$15$ Period $6$ elements ($\\text{Tl, Pb, Bi}$), poor shielding by filled $4f^{14} 5d^{10}$ subshells contracts and stabilizes the $6s^2$ electrons, favoring the oxidation state two units lower than the group valency.',
      },
      {
        id: 'cp-22',
        category: 'conceptual',
        topic: 'Valency & Covalency Limits of Period 2 vs Period 3',
        statement:
          'Why can Phosphorus form $\\text{PF}_6^-$ and Aluminium form $[\\text{AlF}_6]^{3-}$, whereas Nitrogen and Boron stop at $4$-coordinate $\\text{NF}_4^+$ and $\\text{BF}_4^-$?',
        options: [
          'Period $2$ elements possess only $2s$ and $2p$ valence orbitals ($4$ orbitals $\\implies$ maximum covalency $4$), lacking energetically accessible $d$ orbitals',
          'Nitrogen and Boron are too electropositive to bond with six fluorines',
          'Period $3$ atoms have smaller atomic radii than Period $2$ atoms',
          'Fluorine can form only $4$ bonds in total',
        ],
        correctIndex: 0,
        explanation:
          'Period $2$ elements have only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$), limiting maximum covalency to $4$, whereas Period $3$ elements ($\\text{Al, Si, P, S}$) can expand coordination using $3d$ orbitals / larger central radii.',
      },
      {
        id: 'cp-23',
        category: 'numerical',
        topic: 'Locating Period, Group & Block from Atomic Number',
        statement:
          'An element has atomic number $Z = 114$ (Flerovium). Identify its period, group number, and block in the Modern Periodic Table.',
        options: [
          'Period $7$, Group $14$, $p$-block',
          'Period $7$, Group $16$, $p$-block',
          'Period $6$, Group $14$, $d$-block',
          'Period $7$, Group $4$, $f$-block',
        ],
        correctIndex: 0,
        explanation:
          'Radon is $Z = 86$ (Period $6$, Group $18$). Period $7$ begins at $Z = 87$ ($7s$), traverses $14$ actinoids ($89\\text{–}102$ / $90\\text{–}103$), $d$-block ($104\\text{–}112$), and enters $7p$: $Z = 114$ is $[\\text{Rn}]5f^{14}6d^{10}7s^2 7p^2$, i.e., Period $7$, Group $14$ ($p$-block).',
      },
      {
        id: 'cp-24',
        category: 'numerical',
        topic: 'Locating Elements Following Lanthanoids',
        statement:
          'Identify the period, group, and block of the element with atomic number $Z = 74$ (Tungsten, $\\text{W}$).',
        options: [
          'Period $6$, Group $6$, $d$-block',
          'Period $6$, Group $4$, $f$-block',
          'Period $5$, Group $6$, $d$-block',
          'Period $6$, Group $8$, $d$-block',
        ],
        correctIndex: 0,
        explanation:
          'Xenon is $Z = 54$. Adding $6s^2$ ($56$), $5d^1$ ($\\text{La}=57$), $4f^{14}$ ($58\\text{–}71$), and $3$ more $5d$ electrons reaches $Z = 74$: $[\\text{Xe}]4f^{14}5d^4 6s^2$, Group $2 + 4 = 6$, Period $6$, $d$-block.',
      },
      {
        id: 'cp-25',
        category: 'numerical',
        topic: 'Mulliken Electronegativity Conversion',
        statement:
          'Using Mulliken’s relation $\\chi_P \\approx \\dfrac{\\text{IE}_1 + \\text{EA}_1}{5.6}$ (when $\\text{IE}_1$ and $\\text{EA}_1$ are in $\\text{eV/atom}$), estimate the Pauling electronegativity of an element whose first ionization energy is $13.0\\text{ eV}$ and electron affinity is $3.8\\text{ eV}$.',
        options: [
          '$2.5$',
          '$3.0$',
          '$3.5$',
          '$4.0$',
        ],
        correctIndex: 1,
        explanation:
          'Using the standard empirical Pauling–Mulliken conversion $\\chi_P = \\frac{13.0 + 3.8}{5.6} = \\frac{16.8}{5.6} = 3.0$.',
      },
      {
        id: 'cp-26',
        category: 'numerical',
        topic: 'Energy Required for Successive Gaseous Ionization',
        statement:
          'The $\\text{IE}_1$ and $\\text{IE}_2$ of Magnesium ($\\text{Mg}$) are $738\\text{ kJ mol}^{-1}$ and $1451\\text{ kJ mol}^{-1}$, respectively. How much energy is required to convert $0.24\\text{ g}$ of gaseous $\\text{Mg}$ atoms completely into $\\text{Mg}^{2+}(g)$ ions? ($M_{\\text{Mg}} = 24\\text{ g mol}^{-1}$)',
        options: [
          '$21.89\\text{ kJ}$',
          '$218.9\\text{ kJ}$',
          '$14.51\\text{ kJ}$',
          '$7.38\\text{ kJ}$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{Mg} = \\frac{0.24}{24} = 0.010\\text{ mol}$. Total energy per mole $= \\text{IE}_1 + \\text{IE}_2 = 738 + 1451 = 2189\\text{ kJ mol}^{-1}$, so $0.010\\text{ mol}$ requires $21.89\\text{ kJ}$.',
      },
      {
        id: 'cp-27',
        category: 'numerical',
        topic: 'Partial Ionization Mixture via Total Energy',
        statement:
          '$1.0\\text{ mol}$ of gaseous $\\text{X}(g)$ absorbs $1500\\text{ kJ}$ of energy, forming a mixture of $\\text{X}^+(g)$ and $\\text{X}^{2+}(g)$ with no neutral $\\text{X}$ left. If $\\text{IE}_1(\\text{X}) = 700\\text{ kJ mol}^{-1}$ and $\\text{IE}_2(\\text{X}) = 1600\\text{ kJ mol}^{-1}$, what percentage of $\\text{X}$ ends up as $\\text{X}^{2+}$?',
        options: [
          '$25\\\\%$',
          '$50\\\\%$',
          '$60\\\\%$',
          '$75\\\\%$',
        ],
        correctIndex: 1,
        explanation:
          'All $1.0\\text{ mol}$ first loses $1$ electron, consuming $700\\text{ kJ}$. The remaining $1500 - 700 = 800\\text{ kJ}$ removes a second electron from $\\frac{800}{1600} = 0.50\\text{ mol}$ ($50\\%$), yielding $50\\%\\ \\text{X}^{2+}$.',
      },
      {
        id: 'cp-28',
        category: 'numerical',
        topic: 'Pauling Percentage Ionic Character',
        statement:
          'Given Pauling electronegativities $\\chi_{\\text{H}} = 2.1$ and $\\chi_{\\text{Cl}} = 3.0$, estimate the percentage ionic character of an $\\text{H–Cl}$ bond using Hannay–Smyth’s equation $\\%\\text{ ionic} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2$.',
        options: [
          '$14.4\\\\%$',
          '$17.2\\\\%$',
          '$22.8\\\\%$',
          '$31.5\\\\%$',
        ],
        correctIndex: 1,
        explanation:
          'With $\\Delta\\chi = 3.0 - 2.1 = 0.9$, $\\%\\text{ ionic} = 16(0.9) + 3.5(0.81) = 14.4 + 2.835 \\approx 17.2\\%$.',
      },
      {
        id: 'cp-29',
        category: 'numerical',
        topic: 'Alkali Metal Melting Point & Periodicity',
        statement:
          'Among the alkali metals $\\text{Li}, \\text{Na}, \\text{K}, \\text{Cs}$, why does $\\text{Cs}$ have the lowest melting point ($28.5^\\circ\\text{C}$)?',
        options: [
          'Largest atomic size and weakest metallic bonding',
          'Highest ionization energy in Group $1$',
          'Presence of covalent $\\text{Cs–Cs}$ triple bonds',
          'Smallest density in Group $1$',
        ],
        correctIndex: 0,
        explanation:
          'Down Group $1$, increasing atomic radius and constant $+1$ metallic valence yield weaker electrostatic attraction between $\\text{M}^+$ cores and delocalized valence electrons, lowering the melting point ($\\text{Li} > \\text{Na} > \\text{K} > \\text{Rb} > \\text{Cs}$).',
      },
      {
        id: 'cp-30',
        category: 'numerical',
        topic: 'Successive IE Jump & Chloride Stoichiometry',
        statement:
          'An element $\\text{E}$ of Period $3$ has successive ionization energies ($\\text{kJ mol}^{-1}$): $\\text{IE}_1 = 577$, $\\text{IE}_2 = 1816$, $\\text{IE}_3 = 2745$, $\\text{IE}_4 = 11577$. What is the formula of its chloride and the nature of its oxide?',
        options: [
          '$\\text{ECl}_2$ and basic oxide',
          '$\\text{ECl}_3$ and amphoteric oxide ($\\text{Al}_2\\text{O}_3$)',
          '$\\text{ECl}_4$ and acidic oxide',
          '$\\text{ECl}$ and strongly basic oxide',
        ],
        correctIndex: 1,
        explanation:
          'The $4$-fold jump between $\\text{IE}_3$ ($2745$) and $\\text{IE}_4$ ($11577$) identifies a Group $13$ element ($\\text{Al}$ in Period $3$), forming $\\text{AlCl}_3$ and the amphoteric oxide $\\text{Al}_2\\text{O}_3$.',
      },
      {
        id: 'cp-31',
        category: 'challenger',
        topic: 'Slater’s Rules for Effective Nuclear Charge',
        statement:
          'Using Slater’s rules for $Z_{\\text{eff}} = Z - \\sigma$, compute the shielding constant $\\sigma$ experienced by a $3d$ electron versus a $4s$ electron in neutral Zinc ($Z = 30$, $[\\text{Ar}]3d^{10}4s^2$).',
        options: [
          '$\\sigma_{3d} = 21.15$, $\\sigma_{4s} = 25.65$',
          '$\\sigma_{3d} = 25.65$, $\\sigma_{4s} = 21.15$',
          '$\\sigma_{3d} = 18.00$, $\\sigma_{4s} = 28.00$',
          '$\\sigma_{3d} = 23.15$, $\\sigma_{4s} = 23.15$',
        ],
        correctIndex: 0,
        explanation:
          'For a $3d$ electron: $9$ other $3d$ electrons contribute $0.35$ each ($3.15$), and all $18$ inner $1s\\text{–}3p$ electrons contribute $1.00$ each ($4s$ contributes $0$), giving $\\sigma_{3d} = 21.15$ ($Z_{\\text{eff}} = 8.85$). For a $4s$ electron: $1$ other $4s$ ($0.35$) + $18$ $(n-1)$ electrons ($3s,3p,3d \\times 0.85 = 15.30$) + $10$ inner $(n-2)$ electrons ($\\times 1.00 = 10.00$) gives $\\sigma_{4s} = 25.65$ ($Z_{\\text{eff}} = 4.35$).',
      },
      {
        id: 'cp-32',
        category: 'challenger',
        topic: 'Lanthanoid Contraction & 4d/5d Pair Chemistry',
        statement:
          'Why do Zirconium ($\\text{Zr}, Z = 40$) and Hafnium ($\\text{Hf}, Z = 72$) have virtually identical atomic radii ($160\\text{ pm}$ vs $159\\text{ pm}$) and occur together in nature?',
        options: [
          'They belong to the same period and differ by only $1$ proton',
          'Poor shielding by the $14$ intervening $4f$ electrons causes the lanthanoid contraction, cancelling the expected Period $5 \\to 6$ shell expansion',
          'Hafnium loses its $6s$ electrons in the metallic state',
          'Both elements form identical $f$-block cations',
        ],
        correctIndex: 1,
        explanation:
          'The diffuse $4f$ orbitals shield nuclear charge very poorly across $Z = 58\\text{–}71$, contracting $5d$ orbitals so closely to $4d$ sizes that $\\text{Zr/Hf}$, $\\text{Nb/Ta}$, and $\\text{Mo/W}$ become nearly identical twins.',
      },
      {
        id: 'cp-33',
        category: 'challenger',
        topic: 'Relativistic & Screening Anomalies in Au vs Ag',
        statement:
          'Usually first ionization enthalpy decreases down a group. Why does Gold ($\\text{Au}$, $\\text{IE}_1 = 890\\text{ kJ mol}^{-1}$) have a noticeably HIGHER $\\text{IE}_1$ than Silver ($\\text{Ag}$, $731\\text{ kJ mol}^{-1}$) and Copper ($745\\text{ kJ mol}^{-1}$)?',
        options: [
          'Poor shielding of filled $4f^{14}$ electrons plus relativistic $6s$-orbital contraction sharply increases the binding of Au’s $6s^1$ electron',
          'Gold has a completely filled $6p^6$ subshell',
          'Silver has a smaller atomic radius than Gold',
          'Gold’s $5d$ subshell is half-filled',
        ],
        correctIndex: 0,
        explanation:
          'Both the poor screening by $4f^{14}$ (lanthanoid contraction) and relativistic mass increase/stabilization of the $6s$ orbital make $Z_{\\text{eff}}$ on $\\text{Au}(6s^1)$ substantially larger than on $\\text{Ag}(5s^1)$.',
      },
      {
        id: 'cp-34',
        category: 'challenger',
        topic: 'Thermodynamic vs Isolated Stability of Ionic Solids',
        statement:
          'Forming gaseous $\\text{Mg}^{2+}(g)$ from $\\text{Mg}(g)$ costs $+2189\\text{ kJ mol}^{-1}$, nearly triple the cost of forming $\\text{Mg}^+(g)$ ($+738\\text{ kJ mol}^{-1}$), and forming $\\text{O}^{2-}(g)$ is overall endothermic ($+639\\text{ kJ mol}^{-1}$). Yet $\\text{MgO}(s)$ forms spontaneously rather than $\\text{Mg}_2\\text{O}(s)$. Why?',
        options: [
          'The much larger lattice enthalpy of doubly charged $\\text{Mg}^{2+}\\text{O}^{2-}$ ($U \\propto \\frac{q_+ q_-}{r_0}$) more than compensates the second ionization and second electron-gain costs',
          '$\\text{Mg}^{2+}$ has lower ionization energy than $\\text{Mg}^+$',
          '$\\text{O}^{2-}(g)$ is thermodynamically stable on its own in vacuum',
          '$\\text{Mg}_2\\text{O}(s)$ has higher lattice energy than $\\text{MgO}(s)$',
        ],
        correctIndex: 0,
        explanation:
          'Quadrupling $q_+ q_-$ ($1\\times 1 \\to 2\\times 2$) plus smaller $r_+ + r_-$ gives $\\text{MgO}$ a massive lattice energy ($\\approx -3800\\text{ kJ mol}^{-1}$), easily overwhelming $\\text{IE}_2(\\text{Mg})$ and $\\Delta_{eg}H_2(\\text{O})$.',
      },
      {
        id: 'cp-35',
        category: 'challenger',
        topic: 'Hybridization Dependence of Orbital Electronegativity',
        statement:
          'Arrange the carbon atoms in methane ($\\text{CH}_4$), ethene ($\\text{C}_2\\text{H}_4$), and ethyne ($\\text{C}_2\\text{H}_2$) in decreasing order of carbon electronegativity, and identify its chemical consequence:',
        options: [
          '$\\text{C}(sp) > \\text{C}(sp^2) > \\text{C}(sp^3)$, explaining why terminal alkynes ($\\text{RC}\\equiv\\text{CH}$) are acidic enough to react with $\\text{NaNH}_2$',
          '$\\text{C}(sp^3) > \\text{C}(sp^2) > \\text{C}(sp)$, making alkanes strongest acids',
          '$\\text{C}(sp^2) > \\text{C}(sp) > \\text{C}(sp^3)$, making ethene most acidic',
          'All three carbon atoms have identical Pauling electronegativity $2.5$',
        ],
        correctIndex: 0,
        explanation:
          'Greater $s$-character ($50\\%$ in $sp > 33.3\\%$ in $sp^2 > 25\\%$ in $sp^3$) pulls bonding electrons closer to the carbon nucleus ($\\chi_{sp} \\approx 3.29 > \\chi_{sp^2} \\approx 2.75 > \\chi_{sp^3} \\approx 2.48$), stabilizing the acetylide carbanion ($\\text{p}K_a \\approx 25$).',
      },
      {
        id: 'cp-36',
        category: 'challenger',
        topic: 'Anomalous Electron Gain Enthalpies Across Period 2 & 3',
        statement:
          'Compare the magnitudes of exothermic first electron gain enthalpy $|\\Delta_{eg}H_1|$ across pairs $(\\text{O}, \\text{S})$, $(\\text{F}, \\text{Cl})$, $(\\text{C}, \\text{Si})$, and $(\\text{N}, \\text{P})$:',
        options: [
          'For every $p$-block pair ($\\text{O}/\\text{S}, \\text{F}/\\text{Cl}, \\text{C}/\\text{Si}, \\text{N}/\\text{P}$), the Period $3$ element releases more energy than Period $2$',
          'Period $3$ exceeds Period $2$ for $\\text{S} > \\text{O}$ and $\\text{Cl} > \\text{F}$ (and $\\text{P} > \\text{N}$, where $\\text{N}$ is near zero/endothermic), whereas $\\text{C} (-122) \\approx \\text{Si} (-134)$ also shows Period $3$ slightly more exothermic!',
          'Period $2$ is always more exothermic than Period $3$',
          'Nitrogen releases the greatest energy because of its $2p^3$ configuration',
        ],
        correctIndex: 1,
        explanation:
          'Because Period $2$ $2p$ subshells are exceptionally compact, Period $3$ $p$-block nonmetals ($\\text{Si} = -134, \\text{P} = -72, \\text{S} = -200, \\text{Cl} = -349\\text{ kJ mol}^{-1}$) universally exhibit more negative $\\Delta_{eg}H_1$ than their Period $2$ congeners ($\\text{C} = -122, \\text{N} \\approx +7, \\text{O} = -141, \\text{F} = -328\\text{ kJ mol}^{-1}$).',
      },
      {
        id: 'cp-37',
        category: 'challenger',
        topic: 'Periodic Oxide–Hydride Redox & Acid-Base Classification',
        statement:
          'Which of the following sets contains ONLY amphoteric oxides/hydroxides (dissolving in both aqueous $\\text{HCl}$ and concentrated $\\text{NaOH}$)?',
        options: [
          '$\\text{BeO},\\ \\text{Al}_2\\text{O}_3,\\ \\text{ZnO},\\ \\text{PbO},\\ \\text{SnO}_2$',
          '$\\text{MgO},\\ \\text{CaO},\\ \\text{BaO},\\ \\text{FeO}$',
          '$\\text{B}_2\\text{O}_3,\\ \\text{CO}_2,\\ \\text{SiO}_2,\\ \\text{SO}_3$',
          '$\\text{BeO},\\ \\text{MgO},\\ \\text{Al}_2\\text{O}_3,\\ \\text{P}_4\\text{O}_{10}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{Ga}_2\\text{O}_3, \\text{SnO}, \\text{SnO}_2, \\text{PbO}, \\text{PbO}_2$, and $\\text{Cr}_2\\text{O}_3$ are classic amphoteric oxides, whereas $\\text{MgO}$ is basic and $\\text{B}_2\\text{O}_3/\\text{SiO}_2$ are acidic.',
      },
      {
        id: 'cp-38',
        category: 'challenger',
        topic: 'Periodicity of Aqueous Ion Hydration Enthalpy',
        statement:
          'Although $\\text{Li}$ has the HIGHEST first ionization enthalpy among the alkali metals, why is $\\text{Li}(s)$ the STRONGEST reducing agent in aqueous solution (most negative $E^\\circ(\\text{Li}^+/\\text{Li}) = -3.04\\text{ V}$)?',
        options: [
          'Tiny $\\text{Li}^+$ possesses an extraordinarily large exothermic hydration enthalpy ($\\Delta_{\\text{hyd}}H^\\circ \\approx -520\\text{ kJ mol}^{-1}$) that overcomes its higher sublimation and ionization enthalpies',
          '$\\text{Li}(s)$ has the lowest sublimation enthalpy in Group $1$',
          '$\\text{Li}^+$ has a lower reduction potential because it is radioactive',
          '$\\text{Li}$ reacts explosively with $\\text{H}_2\\text{O}$ faster than $\\text{Cs}$',
        ],
        correctIndex: 0,
        explanation:
          'Converting $\\text{M}(s) \\to \\text{M}^+(aq)$ depends on $\\Delta_{\\text{sub}}H + \\text{IE}_1 + \\Delta_{\\text{hyd}}H$. The tiny $\\text{Li}^+$ ion coordinates water so strongly that its huge negative $\\Delta_{\\text{hyd}}H$ makes overall oxidation most favorable (even though $\\text{Li}$ reacts *kinetically* more gently than $\\text{K}$ or $\\text{Cs}$).',
      },
      {
        id: 'cp-39',
        category: 'challenger',
        topic: 'Aqueous vs Gaseous Order of Ionization / Basicity',
        statement:
          'Which order correctly arranges the Period $3$ and Period $2$ hydrides/oxoacids by decreasing acidic strength in water: $\\text{HClO}_4,\\ \\text{H}_2\\text{SO}_4,\\ \\text{H}_3\\text{PO}_4,\\ \\text{H}_2\\text{SiO}_3$?',
        options: [
          '$\\text{HClO}_4 > \\text{H}_2\\text{SO}_4 > \\text{H}_3\\text{PO}_4 > \\text{H}_2\\text{SiO}_3$',
          '$\\text{H}_2\\text{SO}_4 > \\text{HClO}_4 > \\text{H}_3\\text{PO}_4 > \\text{H}_2\\text{SiO}_3$',
          '$\\text{H}_2\\text{SiO}_3 > \\text{H}_3\\text{PO}_4 > \\text{H}_2\\text{SO}_4 > \\text{HClO}_4$',
          '$\\text{HClO}_4 > \\text{H}_3\\text{PO}_4 > \\text{H}_2\\text{SO}_4 > \\text{H}_2\\text{SiO}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Higher central oxidation state ($+7 > +6 > +5 > +4$) and electronegativity ($\\text{Cl} > \\text{S} > \\text{P} > \\text{Si}$) increase terminal $\\text{M=O}$ resonance delocalization of the conjugate base and $\\text{O–H}$ polarity.',
      },
      {
        id: 'cp-40',
        category: 'challenger',
        topic: 'Isoelectronic Energy Comparison Beyond Neutral Atoms',
        statement:
          'Consider the four $10$-electron isoelectronic species $\\text{F}^-,\\ \\text{Ne},\\ \\text{Na}^+,\\ \\text{Mg}^{2+}$. Order them from LOWEST to HIGHEST ionization energy (energy required to remove one electron from each given species):',
        options: [
          '$\\text{F}^- < \\text{Ne} < \\text{Na}^+ < \\text{Mg}^{2+}$',
          '$\\text{Ne} < \\text{F}^- < \\text{Na}^+ < \\text{Mg}^{2+}$',
          '$\\text{Mg}^{2+} < \\text{Na}^+ < \\text{Ne} < \\text{F}^-$',
          '$\\text{F}^- < \\text{Na}^+ < \\text{Ne} < \\text{Mg}^{2+}$',
        ],
        correctIndex: 0,
        explanation:
          'Notice this compares $\\text{IE}_1(\\text{F}^-) = -\\Delta_{eg}H_1(\\text{F}) = 328\\text{ kJ mol}^{-1} < \\text{IE}_1(\\text{Ne}) = 2081\\text{ kJ mol}^{-1} < \\text{IE}_2(\\text{Na}) = 4562\\text{ kJ mol}^{-1} < \\text{IE}_3(\\text{Mg}) = 7733\\text{ kJ mol}^{-1}$, strictly increasing with $Z$ ($9 < 10 < 11 < 12$).',
      },
    ],
  },

  'chem-bonding': {
    chapterLabel: 'Chapter 04',
    title: 'Chemical Bonding & Molecular Structure — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (14 Conceptual, 7 Numerical, 9 Official IAT PYQs, 10 Challengers) covering Kössel-Lewis approach, ionic bonding and Fajan’s rules, bond parameters and dipole moments, VSEPR geometries, VBT and hybridization, Molecular Orbital Theory, and hydrogen bonding.',
    storageKey: 'imp_q_chem_bonding_v1',
    questions: [
      {
        id: 'cb-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'VSEPR Geometry of SnCl3-',
        statement:
          '$\\text{SnCl}_2$ dissolves in a solution containing $\\text{Cl}^-$ ions to form $[\\text{SnCl}_3]^-$. What is the molecular geometry of $[\\text{SnCl}_3]^-$?',
        options: [
          'Trigonal planar',
          'T-shaped',
          'Trigonal pyramidal',
          'Tetrahedral',
        ],
        correctIndex: 2,
        explanation:
          'In $[\\text{SnCl}_3]^-$, tin ($Z = 50$, Group $14$) has $4 + 1 = 5$ valence electrons of its own and forms $3$ single bonds with $\\text{Cl}$ (steric number $= 3\\text{ BP} + 1\\text{ LP} = 4$), giving a trigonal pyramidal shape (isostructural with $\\text{NH}_3$).',
      },
      {
        id: 'cb-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Molecular Orbital Nodal Planes',
        statement:
          'How many nodal planes lie between the nuclei (excluding spherical radial nodes) in the antibonding molecular orbital $\\sigma^*_{2s}$ formed by out-of-phase overlap of two $2s$ atomic orbitals?',
        options: [
          '$1$',
          '$2$',
          '$0$',
          '$3$',
        ],
        correctIndex: 0,
        explanation:
          'Out-of-phase combination $\\psi_{\\sigma^*_{2s}} = c(\\psi_{2s,A} - \\psi_{2s,B})$ vanishes identically on the perpendicular bisector plane midway between nuclei $A$ and $B$, producing $1$ internuclear nodal plane.',
      },
      {
        id: 'cb-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Dipole Moment of Geometric Isomers (N2F2)',
        statement:
          'Which statement is valid for the dipole moment ($\\mu$) of *cis*- and *trans*-$\\text{N}_2\\text{F}_2$?',
        options: [
          '$\\mu(\\textit{cis}\\text{-N}_2\\text{F}_2) > \\mu(\\textit{trans}\\text{-N}_2\\text{F}_2)$',
          'Both *cis*- and *trans*-$\\text{N}_2\\text{F}_2$ have equal non-zero $\\mu$',
          '$\\mu(\\textit{trans}\\text{-N}_2\\text{F}_2) > \\mu(\\textit{cis}\\text{-N}_2\\text{F}_2)$',
          'Both *cis*- and *trans*-$\\text{N}_2\\text{F}_2$ have zero $\\mu$',
        ],
        correctIndex: 0,
        explanation:
          'In *trans*-$\\text{F–N=N–F}$, equal and opposite $\\text{N–F}$ bond dipoles cancel by inversion symmetry ($\\mu = 0$), whereas in *cis*-$\\text{N}_2\\text{F}_2$ both $\\text{N–F}$ vectors add on the same side ($\\mu > 0$).',
      },
      {
        id: 'cb-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Bond Length vs Bond Dissociation Enthalpy (F2 vs Cl2)',
        statement:
          'What are the correct orders of bond lengths $d(\\text{X–X})$ and bond dissociation enthalpies $\\text{BDE}(\\text{X–X})$ for $\\text{F}_2$ and $\\text{Cl}_2$?',
        options: [
          '$d(\\text{F–F}) < d(\\text{Cl–Cl})$ and $\\text{BDE}(\\text{F–F}) < \\text{BDE}(\\text{Cl–Cl})$',
          '$d(\\text{F–F}) > d(\\text{Cl–Cl})$ and $\\text{BDE}(\\text{F–F}) > \\text{BDE}(\\text{Cl–Cl})$',
          '$d(\\text{F–F}) < d(\\text{Cl–Cl})$ and $\\text{BDE}(\\text{F–F}) > \\text{BDE}(\\text{Cl–Cl})$',
          '$d(\\text{F–F}) > d(\\text{Cl–Cl})$ and $\\text{BDE}(\\text{F–F}) < \\text{BDE}(\\text{Cl–Cl})$',
        ],
        correctIndex: 0,
        explanation:
          'Fluorine’s smaller $n=2$ atomic radius gives a shorter bond ($142\\text{ pm}$ vs $199\\text{ pm}$ in $\\text{Cl}_2$), yet strong repulsion between non-bonding lone pairs on the two adjacent tiny $\\text{F}$ atoms lowers $\\text{BDE}(\\text{F}_2) \\approx 159\\text{ kJ mol}^{-1}$ below $\\text{BDE}(\\text{Cl}_2) \\approx 243\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cb-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Bent’s Rule & Bond Angles in PF3Cl2',
        statement:
          'What are the $\\text{F–P–Cl}$ bond angles in the most stable trigonal bipyramidal structure of $\\text{PF}_3\\text{Cl}_2$?',
        options: [
          '$90^\\circ$ and $120^\\circ$',
          '$90^\\circ, 120^\\circ$, and $180^\\circ$',
          '$90^\\circ$ only',
          '$90^\\circ$ and $180^\\circ$',
        ],
        correctIndex: 0,
        explanation:
          'By Bent’s rule, two more-electronegative $\\text{F}$ atoms occupy the two axial positions ($\\text{F}_{\\text{ax}}\\text{–P–F}_{\\text{ax}} = 180^\\circ$), while the third $\\text{F}$ and both $\\text{Cl}$ atoms share the equatorial plane. Thus $\\angle\\text{F}_{\\text{ax}}\\text{–P–Cl}_{\\text{eq}} \\approx 90^\\circ$ and $\\angle\\text{F}_{\\text{eq}}\\text{–P–Cl}_{\\text{eq}} \\approx 120^\\circ$ (no $\\text{F}$ and $\\text{Cl}$ are $180^\\circ$ apart).',
      },
      {
        id: 'cb-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Bridging vs Terminal Bonds in Al2Cl6',
        statement:
          'Which statement is correct regarding the bond angles and bond lengths in dimeric $\\text{Al}_2\\text{Cl}_6$ ($\\text{Cl}_t =$ terminal $\\text{Cl}$, $\\text{Cl}_b =$ bridging $\\text{Cl}$)?',
        options: [
          '$\\angle\\text{Cl}_t\\text{–Al–Cl}_t > \\angle\\text{Cl}_b\\text{–Al–Cl}_b$ and $\\text{Al–Cl}_b > \\text{Al–Cl}_t$',
          '$\\angle\\text{Cl}_t\\text{–Al–Cl}_t > \\angle\\text{Cl}_b\\text{–Al–Cl}_b$ and $\\text{Al–Cl}_t > \\text{Al–Cl}_b$',
          '$\\angle\\text{Cl}_t\\text{–Al–Cl}_t = \\angle\\text{Cl}_b\\text{–Al–Cl}_b$ and $\\text{Al–Cl}_t > \\text{Al–Cl}_b$',
          '$\\angle\\text{Cl}_b\\text{–Al–Cl}_b > \\angle\\text{Cl}_t\\text{–Al–Cl}_t$ and $\\text{Al–Cl}_b > \\text{Al–Cl}_t$',
        ],
        correctIndex: 0,
        explanation:
          'The $4$-membered $\\text{Al}_2\\text{Cl}_2$ ring compresses the internal bridging angle ($\\angle\\text{Cl}_b\\text{–Al–Cl}_b \\approx 79^\\circ$) well below the external terminal angle ($\\angle\\text{Cl}_t\\text{–Al–Cl}_t \\approx 118^\\circ$). Also, $3c\\text{–}4e$ coordinate bridging bonds ($\\text{Al–Cl}_b \\approx 221\\text{ pm}$) are longer than terminal covalent bonds ($\\text{Al–Cl}_t \\approx 206\\text{ pm}$).',
      },
      {
        id: 'cb-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'MO Paramagnetism in Diatomics',
        statement:
          'Among $\\text{O}_2,\\ \\text{N}_2,\\ \\text{F}_2$, and $\\text{B}_2$, which molecules are paramagnetic (attracted into an external magnetic field)?',
        options: [
          '$\\text{O}_2$ and $\\text{B}_2$',
          '$\\text{F}_2,\\ \\text{N}_2$, and $\\text{B}_2$',
          '$\\text{O}_2,\\ \\text{B}_2$, and $\\text{N}_2$',
          '$\\text{O}_2$ and $\\text{F}_2$',
        ],
        correctIndex: 0,
        explanation:
          'Because of $2s\\text{–}2p$ mixing in $\\text{B}_2$ ($10\\,e^-$), $\\pi_{2p_x} = \\pi_{2p_y}$ lie below $\\sigma_{2p_z}$, giving $2$ unpaired electrons. In $\\text{O}_2$ ($16\\,e^-$), $\\pi^*_{2p_x} = \\pi^*_{2p_y}$ also hold $2$ unpaired electrons. $\\text{N}_2$ ($14\\,e^-$) and $\\text{F}_2$ ($18\\,e^-$) have all electrons paired.',
      },
      {
        id: 'cb-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Isoelectronic MO Comparison: N2, CO, NO+',
        statement:
          'Which statement is correct regarding $\\text{N}_2$, $\\text{CO}$, and $\\text{NO}^+$?',
        options: [
          'They are isoelectronic ($14\\,e^-$) and have identical bond order ($3$)',
          'They are isoelectronic and have different bond orders',
          'They are not isoelectronic but have identical bond order',
          'They are neither isoelectronic nor equal in bond order',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{N}_2$ ($7+7$), $\\text{CO}$ ($6+8$), and $\\text{NO}^+$ ($7+8-1$) each have $14$ electrons ($10$ valence), giving identical MO valence configuration $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4(\\sigma_{2p})^2$ and bond order $\\frac{8 - 2}{2} = 3$.',
      },
      {
        id: 'cb-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'VSEPR Shapes of XeF4 and SF4',
        statement:
          'According to VSEPR theory, what are the molecular shapes of $\\text{XeF}_4$ and $\\text{SF}_4$, respectively?',
        options: [
          'Square planar and see-saw',
          'Both see-saw',
          'See-saw and square planar',
          'Both square planar',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{XeF}_4$ has $4\\text{ BP} + 2\\text{ LP}$ (steric number $6$, octahedral electron geometry, lone pairs trans) $\\implies$ square planar. $\\text{SF}_4$ has $4\\text{ BP} + 1\\text{ LP}$ (steric number $5$, trigonal bipyramidal, equatorial LP) $\\implies$ see-saw.',
      },
      {
        id: 'cb-10',
        category: 'conceptual',
        topic: 'Kössel–Lewis Octet Exceptions',
        statement:
          'Which group of molecules consists EXCLUSIVELY of exceptions to the Lewis octet rule (electron-deficient, odd-electron, or expanded-octet)?',
        options: [
          '$\\text{BF}_3,\\ \\text{NO},\\ \\text{SF}_6,\\ \\text{PF}_5$',
          '$\\text{CO}_2,\\ \\text{CH}_4,\\ \\text{NH}_3,\\ \\text{H}_2\\text{O}$',
          '$\\text{CCl}_4,\\ \\text{NF}_3,\\ \\text{PCl}_3,\\ \\text{SO}_4^{2-}$',
          '$\\text{BF}_3,\\ \\text{CH}_4,\\ \\text{NO},\\ \\text{NH}_4^+$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{BF}_3$ has an incomplete octet ($6\\,e^-$ around B), $\\text{NO}$ has an odd electron ($11$ valence $e^-$), and $\\text{PF}_5$ ($10\\,e^-$) and $\\text{SF}_6$ ($12\\,e^-$) are hypervalent expanded-octet species.',
      },
      {
        id: 'cb-11',
        category: 'conceptual',
        topic: 'Fajan’s Rules & Covalent Character in Ionic Halides',
        statement:
          'Using Fajan’s rules, arrange $\\text{LiCl},\\ \\text{NaCl},\\ \\text{KCl},\\ \\text{RbCl}$ in increasing order of covalent character, and identify which chloride has the lowest melting point among $\\text{LiF},\\ \\text{LiCl},\\ \\text{LiBr},\\ \\text{LiI}$:',
        options: [
          '$\\text{RbCl} < \\text{KCl} < \\text{NaCl} < \\text{LiCl}$; lowest melting point is $\\text{LiI}$',
          '$\\text{LiCl} < \\text{NaCl} < \\text{KCl} < \\text{RbCl}$; lowest melting point is $\\text{LiF}$',
          '$\\text{RbCl} < \\text{KCl} < \\text{NaCl} < \\text{LiCl}$; lowest melting point is $\\text{LiF}$',
          '$\\text{NaCl} < \\text{LiCl} < \\text{KCl} < \\text{RbCl}$; lowest melting point is $\\text{LiBr}$',
        ],
        correctIndex: 0,
        explanation:
          'Small cation size ($\\text{Li}^+$) maximizes polarizing power, while large anion size ($\\text{I}^-$) maximizes polarizability; hence $\\text{LiI}$ has the highest covalent character and lowest melting point ($469^\\circ\\text{C}$ vs $\\text{LiF}$ $845^\\circ\\text{C}$).',
      },
      {
        id: 'cb-12',
        category: 'conceptual',
        topic: 'Resonance Hybrid & Bond Equivalence',
        statement:
          'What happens to the $\\text{C–O}$ bond lengths in the carbonate ion ($\\text{CO}_3^{2-}$) compared to a typical neutral $\\text{C–O}$ single bond ($143\\text{ pm}$) and $\\text{C=O}$ double bond ($121\\text{ pm}$)?',
        options: [
          'One bond is $121\\text{ pm}$ and two bonds are $143\\text{ pm}$',
          'All three $\\text{C–O}$ bonds are equal ($\\approx 129\\text{ pm}$), intermediate between single and double bonds with bond order $\\frac{4}{3}$',
          'The ion flips rapidly between single and double bonds via tautomerism',
          'All three $\\text{C–O}$ bonds are longer than $143\\text{ pm}$',
        ],
        correctIndex: 1,
        explanation:
          'Resonance delocalizes the $\\pi$ bond and $-2$ charge symmetrically over three equivalent oxygen atoms; the true electronic structure is a single quantum-mechanical hybrid with three identical $\\text{C–O}$ bonds of bond order $1.\\overline{33}$.',
      },
      {
        id: 'cb-13',
        category: 'conceptual',
        topic: 'Bond Angle Trends & Lone-Pair Repulsion',
        statement:
          'Arrange $\\text{CH}_4$, $\\text{NH}_3$, and $\\text{H}_2\\text{O}$ in decreasing order of bond angle, and explain why $\\text{NH}_3$ ($107^\\circ$) $>$ $\\text{PH}_3$ ($93.6^\\circ$):',
        options: [
          '$\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$; higher electronegativity of $\\text{N}$ draws bonding pairs closer, increasing $\\text{BP–BP}$ repulsion',
          '$\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{CH}_4$; lone pairs attract bond pairs closer together',
          '$\\text{CH}_4 > \\text{H}_2\\text{O} > \\text{NH}_3$; oxygen is $sp$ hybridized',
          '$\\text{NH}_3 > \\text{CH}_4 > \\text{H}_2\\text{O}$; $\\text{PH}_3$ has larger $s$-character than $\\text{NH}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Repulsion follows $\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}$, compressing tetrahedral $109.5^\\circ$ to $107^\\circ$ ($1\\text{ LP}$) and $104.5^\\circ$ ($2\\text{ LP}$). Down Group $15$, $\\chi$ decreases, pulling bonding pairs toward $\\text{H}$ and reducing $\\text{BP–BP}$ repulsion.',
      },
      {
        id: 'cb-14',
        category: 'conceptual',
        topic: 'Dipole Moment Anomaly: NH3 vs NF3',
        statement:
          'Both $\\text{NH}_3$ and $\\text{NF}_3$ are trigonal pyramidal ($sp^3$, $1\\text{ LP}$), yet $\\mu(\\text{NH}_3) = 1.47\\text{ D}$ while $\\mu(\\text{NF}_3) = 0.24\\text{ D}$. Why?',
        options: [
          'In $\\text{NH}_3$, the orbital lone-pair dipole and $\\text{H}\\to\\text{N}$ bond dipoles point in the same direction (reinforce), whereas in $\\text{NF}_3$ the $\\text{N}\\to\\text{F}$ bond dipoles oppose the lone-pair dipole',
          '$\\text{NF}_3$ is trigonal planar ($sp^2$)',
          '$\\text{N–H}$ bonds are much more polar than $\\text{N–F}$ bonds',
          'Fluorine has a smaller atomic radius than hydrogen',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\chi_{\\text{N}} > \\chi_{\\text{H}}$, all three $\\text{N–H}$ dipoles point toward $\\text{N}$ and add to the upward lone-pair dipole. Because $\\chi_{\\text{F}} > \\chi_{\\text{N}}$, the $\\text{N–F}$ dipoles point downward toward $\\text{F}$, largely cancelling the lone-pair dipole.',
      },
      {
        id: 'cb-15',
        category: 'conceptual',
        topic: 'VSEPR Geometry of Interhalogens & Xenon Compounds',
        statement:
          'Identify the correct molecular shapes of $\\text{ClF}_3$, $\\text{XeOF}_4$, and $\\text{I}_3^-$, respectively:',
        options: [
          'Trigonal planar, tetrahedral, bent',
          'T-shaped, square pyramidal, linear',
          'Trigonal pyramidal, square planar, linear',
          'T-shaped, octahedral, trigonal bipyramidal',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{ClF}_3$ ($3\\text{ BP}+2\\text{ eq LP}$) is bent T-shaped; $\\text{XeOF}_4$ ($5\\text{ BP}+1\\text{ LP}$, SN $=6$) is square pyramidal; $\\text{I}_3^-$ ($2\\text{ BP}+3\\text{ eq LP}$, SN $=5$) is linear.',
      },
      {
        id: 'cb-16',
        category: 'conceptual',
        topic: 'Directional Orbital Overlap in VBT',
        statement:
          'Taking the $z$-axis as the internuclear axis, which pair of valence orbitals on two bonding atoms yields ZERO net overlap (neither $\\sigma$ nor $\\pi$ bond)?',
        options: [
          '$s + p_z$',
          '$p_x + p_x$',
          '$p_z + s$',
          '$s + p_x$',
        ],
        correctIndex: 3,
        explanation:
          'Approaching along the $z$-axis, the $+$-lobe and $-$-lobe of $p_x$ overlap symmetrically and oppositely with the spherical $s$ orbital, making $\\int \\psi_s \\psi_{p_x}\\,dV = 0$ identically.',
      },
      {
        id: 'cb-17',
        category: 'conceptual',
        topic: 'Hybridization Changes Upon Solid-State Ionization (PCl5)',
        statement:
          'Gaseous $\\text{PCl}_5$ is trigonal bipyramidal ($sp^3d$), whereas solid $\\text{PCl}_5$ exists as the ionic lattice $[\\text{PCl}_4]^+[\\text{PCl}_6]^-$. What are the hybridizations of phosphorus in $[\\text{PCl}_4]^+$ and $[\\text{PCl}_6]^-$, respectively?',
        options: [
          '$sp^3$ (tetrahedral) and $sp^3d^2$ (octahedral)',
          '$sp^2$ and $sp^3d$',
          '$sp^3$ and $sp^3d$',
          '$dsp^2$ and $sp^3d^2$',
        ],
        correctIndex: 0,
        explanation:
          'In $[\\text{PCl}_4]^+$ (SN $=4$), phosphorus is $sp^3$ tetrahedral; in $[\\text{PCl}_6]^-$ (SN $=6$), phosphorus is $sp^3d^2$ octahedral.',
      },
      {
        id: 'cb-18',
        category: 'conceptual',
        topic: 'Hybridization of Nitrogen in Pyridine vs Pyrrole',
        statement:
          'Compare the nitrogen hybridization in Pyridine ($\\text{C}_5\\text{H}_5\\text{N}$) and Pyrrole ($\\text{C}_4\\text{H}_5\\text{N}$):',
        options: [
          'Both are $sp^3$',
          'Both are $sp^2$ (in pyridine the lone pair resides in an in-plane $sp^2$ orbital; in pyrrole it occupies an unhybridized $2p$ orbital delocalized in the aromatic $6\\pi$ sextet)',
          'Pyridine is $sp^2$ and pyrrole is $sp^3$',
          'Pyridine is $sp$ and pyrrole is $sp^2$',
        ],
        correctIndex: 1,
        explanation:
          'Both nitrogens are $sp^2$-hybridized and planar, explaining pyrrole’s resonance aromaticity (non-basic lone pair in $2p$) versus pyridine’s basic localized $sp^2$ lone pair.',
      },
      {
        id: 'cb-19',
        category: 'conceptual',
        topic: 'Molecular Orbital Ordering with 2s–2p Mixing',
        statement:
          'Which MO feature uniquely distinguishes $\\text{C}_2$ ($12$ electrons) in the vapor phase according to Molecular Orbital Theory?',
        options: [
          'Its double bond consists of one $\\sigma$ and one $\\pi$ bond, and it is paramagnetic',
          'Its double bond consists entirely of TWO $\\pi$ bonds ($\\pi_{2p_x}^2 \\pi_{2p_y}^2$) with zero net $\\sigma_{2p}$ occupancy, and it is diamagnetic',
          'It has bond order $3$ and is paramagnetic',
          'It cannot exist even in the gas phase',
        ],
        correctIndex: 1,
        explanation:
          'Due to $2s\\text{–}2p$ mixing in $\\text{B}_2, \\text{C}_2, \\text{N}_2$, $\\pi_{2p_x} = \\pi_{2p_y}$ lie lower than $\\sigma_{2p_z}$. The $12$ electrons of $\\text{C}_2$ fill $(\\sigma_{1s})^2(\\sigma^*_{1s})^2(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p_x})^2(\\pi_{2p_y})^2$, giving bond order $2$ purely from two $\\pi$ bonds.',
      },
      {
        id: 'cb-20',
        category: 'conceptual',
        topic: 'Intramolecular vs Intermolecular Hydrogen Bonding',
        statement:
          '*o*-Nitrophenol is steam volatile and has a much lower boiling point ($214^\\circ\\text{C}$) than *p*-nitrophenol ($279^\\circ\\text{C}$). Why?',
        options: [
          '*o*-Nitrophenol forms intramolecular chelated H-bonding within a single molecule, whereas *p*-nitrophenol forms extensive intermolecular H-bonded networks between molecules',
          '*o*-Nitrophenol has a lower molecular mass than *p*-nitrophenol',
          '*p*-Nitrophenol cannot form hydrogen bonds because of symmetry',
          '*o*-Nitrophenol is ionic while *p*-nitrophenol is covalent',
        ],
        correctIndex: 0,
        explanation:
          'Internal chelation in *o*-nitrophenol leaves fewer external H-bonding sites, minimizing intermolecular attraction and allowing easy vaporization in steam.',
      },
      {
        id: 'cb-21',
        category: 'conceptual',
        topic: 'Hydrogen Bonding in Water, Ice & HF',
        statement:
          'Why does solid ice at $0^\\circ\\text{C}$ float on liquid water, and why does $\\text{H}_2\\text{O}$ boil at $100^\\circ\\text{C}$ whereas $\\text{HF}$ boils at only $19.5^\\circ\\text{C}$ despite $\\text{F}$ being more electronegative than $\\text{O}$?',
        options: [
          'Ice forms an open tetrahedral cage with $4$ H-bonds per $\\text{H}_2\\text{O}$ molecule creating empty space (lower density), and $\\text{H}_2\\text{O}$ forms twice as many H-bonds per molecule in the liquid/vaporization transition as $\\text{HF}$ (which vaporizes largely as H-bonded oligomers)',
          'Ice has covalent $\\text{O–O}$ bonds that expand on freezing',
          'Liquid water has no hydrogen bonds at $25^\\circ\\text{C}$',
          '$\\text{HF}$ has stronger van der Waals forces than $\\text{H}_2\\text{O}$',
        ],
        correctIndex: 0,
        explanation:
          'Each $\\text{H}_2\\text{O}$ ($2$ H donors + $2$ O lone pairs) creates a $3\\text{D}$ network of up to $4$ H-bonds per molecule (open cage in ice $\\implies$ lower density than liquid $\\text{H}_2\\text{O}$), whereas $\\text{HF}$ forms $1\\text{D}$ zig-zag chains ($2$ H-bonds per molecule) and retains H-bonded $(\\text{HF})_n$ clusters even in the gas phase.',
      },
      {
        id: 'cb-22',
        category: 'conceptual',
        topic: 'Existence of KHF2 vs Non-existence of KHCl2',
        statement:
          'Why does the crystalline salt $\\text{KHF}_2$ exist stably while $\\text{KHCl}_2$ and $\\text{KHBr}_2$ do not?',
        options: [
          '$\\text{F}^-$ forms a very strong symmetrical hydrogen bond $[\\text{F–H–F}]^-$ with $\\text{HF}$, whereas $\\text{Cl}^-$ and $\\text{Br}^-$ are too large/weakly basic to stabilize $[\\text{X–H–X}]^-$',
          'Fluorine expands its octet in $\\text{KHF}_2$ using $2d$ orbitals',
          '$\\text{HCl}$ does not react with $\\text{K}$ metal',
          '$\\text{KHF}_2$ is held together by covalent $\\text{K–F}$ bonds',
        ],
        correctIndex: 0,
        explanation:
          'The tiny, strongly electronegative $\\text{F}^-$ creates an exceptionally strong symmetric hydrogen bond in the bifluoride ion $[\\text{F}\\cdots\\text{H}\\cdots\\text{F}]^-$ ($\\approx 160\\text{ kJ mol}^{-1}$), which chlorine and bromine cannot match.',
      },
      {
        id: 'cb-23',
        category: 'conceptual',
        topic: 'Bond Angle & Lone-Pair Geometry in XeF2 / ICl2-',
        statement:
          'What is the hybridization of the central atom and molecular shape of $\\text{ICl}_2^-$ and $\\text{ICl}_4^-$, respectively?',
        options: [
          '$sp^3$ (bent) and $sp^3d^2$ (tetrahedral)',
          '$sp^3d$ (linear) and $sp^3d^2$ (square planar)',
          '$sp^3d$ (bent) and $sp^3d^2$ (see-saw)',
          '$sp$ (linear) and $sp^3$ (square planar)',
        ],
        correctIndex: 1,
        explanation:
          'In $\\text{ICl}_2^-$, I ($7+1=8$ valence $e^-$) has $2\\text{ BP}+3\\text{ LP}$ ($sp^3d$, linear). In $\\text{ICl}_4^-$, I has $4\\text{ BP}+2\\text{ LP}$ ($sp^3d^2$, square planar).',
      },
      {
        id: 'cb-24',
        category: 'numerical',
        topic: 'Formal Charge Determination',
        statement:
          'In the standard octet-obeying Lewis structure of ozone ($\\text{O}_A=\\text{O}_B\\rightarrow\\text{O}_C$, where $\\text{O}_B$ is central), what are the formal charges on $(\\text{O}_A, \\text{O}_B, \\text{O}_C)$, respectively?',
        options: [
          '$(0,\\ +1,\\ -1)$',
          '$(-1,\\ +2,\\ -1)$',
          '$(0,\\ 0,\\ 0)$',
          '$(+1,\\ -1,\\ 0)$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{FC} = V - N_{\\text{nonbonding}} - \\frac{1}{2}N_{\\text{bonding}}$',
        explanation:
          'Terminal doubly bonded $\\text{O}_A$: $6 - 4 - 2 = 0$; central $\\text{O}_B$ ($1$ lone pair, $3$ bonds): $6 - 2 - 3 = +1$; singly bonded $\\text{O}_C$ ($3$ lone pairs, $1$ bond): $6 - 6 - 1 = -1$.',
      },
      {
        id: 'cb-25',
        category: 'numerical',
        topic: 'Sigma and Pi Bond Counting',
        statement:
          'How many $\\sigma$ bonds and $\\pi$ bonds are present in one molecule of tetracyanoethylene, $(\\text{NC})_2\\text{C=C}(\\text{CN})_2$?',
        options: [
          '$9\\\\ \\\\sigma$ and $9\\\\ \\\\pi$',
          '$9\\\\ \\\\sigma$ and $7\\\\ \\\\pi$',
          '$5\\\\ \\\\sigma$ and $9\\\\ \\\\pi$',
          '$11\\\\ \\\\sigma$ and $8\\\\ \\\\pi$',
        ],
        correctIndex: 0,
        explanation:
          'Single/double framework: $1$ central $\\text{C=C}$ ($1\\sigma, 1\\pi$), $4$ $\\text{C–C}$ bonds ($4\\sigma$), and $4$ $\\text{C}\\equiv\\text{N}$ triple bonds ($4\\sigma, 8\\pi$). Total $= (1 + 4 + 4) = 9\\sigma$ and $(1 + 8) = 9\\pi$ bonds.',
      },
      {
        id: 'cb-26',
        category: 'numerical',
        topic: 'Percentage Ionic Character from Dipole Moment',
        statement:
          'The observed dipole moment of a diatomic molecule $\\text{AB}$ with bond length $d = 1.50\\text{ Å}$ is $\\mu_{\\text{obs}} = 1.80\\text{ D}$. Taking $1\\text{ D} = 3.336 \\times 10^{-30}\\text{ C m}$ and $e = 1.602 \\times 10^{-19}\\text{ C}$ (so $e \\cdot 1\\text{ Å} = 4.80\\text{ D}$), calculate its percentage ionic character.',
        options: [
          '$20\\\\%$',
          '$25\\\\%$',
          '$30\\\\%$',
          '$40\\\\%$',
        ],
        correctIndex: 1,
        explanation:
          'For $100\\%$ ionic $\\text{A}^+\\text{B}^-$ at $d = 1.50\\text{ Å}$, $\\mu_{100\\%} = 1.50 \\times 4.80 = 7.20\\text{ D}$. Thus $\\%\\text{ ionic} = \\frac{1.80}{7.20} \\times 100 = 25\\%$.',
      },
      {
        id: 'cb-27',
        category: 'numerical',
        topic: 'Average Bond Order in Oxyanions',
        statement:
          'Using the formal-charge-minimized resonance structures of $\\text{SO}_4^{2-}$ (expanded octet) and $\\text{ClO}_4^-$, what are the average $\\text{S–O}$ and $\\text{Cl–O}$ bond orders, respectively?',
        options: [
          '$1.50$ and $1.75$',
          '$1.25$ and $1.50$',
          '$1.50$ and $1.50$',
          '$2.00$ and $1.75$',
        ],
        correctIndex: 0,
        explanation:
          'For $\\text{SO}_4^{2-}$ (two $\\text{S=O}$ + two $\\text{S–O}^-$ over $4$ oxygens), average bond order $= \\frac{2(2) + 2(1)}{4} = 1.50$. For $\\text{ClO}_4^-$ (three $\\text{Cl=O}$ + one $\\text{Cl–O}^-$ over $4$ oxygens), average bond order $= \\frac{3(2) + 1}{4} = 1.75$.',
      },
      {
        id: 'cb-28',
        category: 'numerical',
        topic: 'MO Bond Order & Bond Length Sequence',
        statement:
          'Using Molecular Orbital Theory, arrange $\\text{O}_2^+,\\ \\text{O}_2,\\ \\text{O}_2^-$, and $\\text{O}_2^{2-}$ in INCREASING order of $\\text{O–O}$ bond length:',
        options: [
          '$\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$',
          '$\\text{O}_2^{2-} < \\text{O}_2^- < \\text{O}_2 < \\text{O}_2^+$',
          '$\\text{O}_2 < \\text{O}_2^+ < \\text{O}_2^- < \\text{O}_2^{2-}$',
          '$\\text{O}_2^+ < \\text{O}_2^- < \\text{O}_2 < \\text{O}_2^{2-}$',
        ],
        correctIndex: 0,
        explanation:
          'Each added electron enters an antibonding $\\pi^*_{2p}$ orbital, lowering bond order: $\\text{O}_2^+$ ($2.5$), $\\text{O}_2$ ($2.0$), $\\text{O}_2^-$ ($1.5$), $\\text{O}_2^{2-}$ ($1.0$). Shorter bond corresponds to higher bond order.',
      },
      {
        id: 'cb-29',
        category: 'numerical',
        topic: 'Counting Paramagnetic Species via MO Theory',
        statement:
          'How many of the following diatomic species are PARAMAGNETIC: $\\text{He}_2^+,\\ \\text{Li}_2,\\ \\text{Be}_2^+,\\ \\text{B}_2,\\ \\text{C}_2,\\ \\text{N}_2^+,\\ \\text{O}_2^-,\\ \\text{NO}$?',
        options: [
          '$4$',
          '$5$',
          '$6$',
          '$7$',
        ],
        correctIndex: 2,
        explanation:
          'Species with odd electron counts ($\\text{He}_2^+\\ [3], \\text{Be}_2^+\\ [7], \\text{N}_2^+\\ [13], \\text{O}_2^-\\ [17], \\text{NO}\\ [15]$) are automatically paramagnetic ($5$), and $\\text{B}_2$ ($10\\,e^-$, $\\pi_{2p_x}^1 \\pi_{2p_y}^1$) is also paramagnetic. $\\text{Li}_2$ ($6$) and $\\text{C}_2$ ($12$) are diamagnetic. Total paramagnetic $= 6$.',
      },
      {
        id: 'cb-30',
        category: 'numerical',
        topic: 'Counting Bond Angles of 90 Degrees',
        statement:
          'How many ideal $90^\\circ$ $\\text{F–M–F}$ bond angles exist in a neutral $\\text{SF}_6$ (octahedral) molecule versus a neutral $\\text{PF}_5$ (trigonal bipyramidal) molecule, respectively?',
        options: [
          '$12$ and $6$',
          '$8$ and $6$',
          '$12$ and $9$',
          '$6$ and $3$',
        ],
        correctIndex: 0,
        explanation:
          'In octahedral $\\text{SF}_6$, all $\\binom{6}{2} = 15$ $\\text{F–S–F}$ pairs include $3$ trans ($180^\\circ$) pairs and $12$ cis ($90^\\circ$) pairs. In TBP $\\text{PF}_5$, each of the $2$ axial fluorines forms $90^\\circ$ angles with all $3$ equatorial fluorines ($2 \\times 3 = 6$ angles).',
      },
      {
        id: 'cb-31',
        category: 'challenger',
        topic: 'Drago’s Rule & Absence of Hybridization',
        statement:
          'Why are the $\\text{H–E–H}$ bond angles in $\\text{PH}_3$ ($93.6^\\circ$), $\\text{AsH}_3$ ($91.8^\\circ$), $\\text{H}_2\\text{S}$ ($92.1^\\circ$), and $\\text{H}_2\\text{Se}$ ($91.0^\\circ$) all close to $90^\\circ$, whereas $\\text{NH}_3$ ($107^\\circ$) and $\\text{H}_2\\text{O}$ ($104.5^\\circ$) are near the tetrahedral angle?',
        options: [
          'By Drago’s rule, Period $\\ge 3$ central atoms bonded to low-electronegativity $\\text{H}$ show negligible $s\\text{–}p$ hybridization, bonding via nearly pure $p$ orbitals ($\\approx 90^\\circ$) while the lone pair stays in an essentially spherical $s$ orbital',
          'Period $3$ hydrides utilize $sp^3d^2$ hybridization',
          'Hydrogen atoms repel each other more strongly when bonded to larger central atoms',
          'Sulfur and phosphorus have empty $2p$ orbitals',
        ],
        correctIndex: 0,
        explanation:
          'When the central atom belongs to Period $\\ge 3$ (large $ns\\text{–}np$ promotion gap) and ligands have electronegativity $\\le 2.5$ (insufficient $p$-character extraction), mixing $s$ and $p$ is energetically unfavorable (Drago’s rule), leaving $\\sim 90^\\circ$ orthogonal $p$-orbital bonds.',
      },
      {
        id: 'cb-32',
        category: 'challenger',
        topic: 'pπ–dπ Backbonding in Trisilylamine vs Trimethylamine',
        statement:
          'Trimethylamine, $\\text{N}(\\text{CH}_3)_3$, is trigonal pyramidal ($sp^3$, strongly basic), whereas trisilylamine, $\\text{N}(\\text{SiH}_3)_3$, is strictly trigonal planar ($sp^2$, almost non-basic). What accounts for this structural switch?',
        options: [
          'Bulky methyl groups repel less than silyl groups',
          'Silicon provides empty low-lying $3d$ orbitals that accept the nitrogen lone pair via $p\\pi\\text{–}d\\pi$ backbonding, stabilizing $sp^2$ planarity around $\\text{N}$',
          'Carbon has empty $3d$ orbitals that lock $\\text{N}(\\text{CH}_3)_3$ into a pyramid',
          'Silicon is more electronegative than carbon',
        ],
        correctIndex: 1,
        explanation:
          'In $\\text{N}(\\text{SiH}_3)_3$, delocalization of nitrogen’s $2p$ lone pair into vacant $3d$ orbitals of the three $\\text{Si}$ atoms stabilizes a planar $sp^2$ geometry and drastically reduces Lewis basicity at $\\text{N}$.',
      },
      {
        id: 'cb-33',
        category: 'challenger',
        topic: 'Diborane (3c–2e) vs Aluminium Chloride Dimer (3c–4e)',
        statement:
          'Compare the bridging bonds in diborane ($\\text{B}_2\\text{H}_6$) and dimeric aluminium chloride ($\\text{Al}_2\\text{Cl}_6$):',
        options: [
          'Both contain $3\\text{c–}2\\text{e}$ banana bonds',
          '$\\text{B}_2\\text{H}_6$ has two $3\\text{c–}2\\text{e}$ electron-deficient banana bonds (non-planar bridges), whereas $\\text{Al}_2\\text{Cl}_6$ has two $3\\text{c–}4\\text{e}$ coordinate covalent halogen bridges using Cl lone pairs',
          '$\\text{B}_2\\text{H}_6$ has $3\\text{c–}4\\text{e}$ bridges, while $\\text{Al}_2\\text{Cl}_6$ has $3\\text{c–}2\\text{e}$ bridges',
          'Both molecules have planar $D_{2h}$ symmetry with all $6$ peripheral atoms coplanar',
        ],
        correctIndex: 1,
        explanation:
          'Each bridging $\\text{B–H–B}$ bond in $\\text{B}_2\\text{H}_6$ shares only $2$ electrons across $3$ centers ($3\\text{c–}2\\text{e}$), whereas in $\\text{Al}_2\\text{Cl}_6$ each $\\text{Cl}$ donates a full lone pair into an empty $\\text{Al}$ $sp^3$ orbital ($2\\text{c–}2\\text{e}$ dative + $2\\text{c–}2\\text{e}$ covalent $= 3\\text{c–}4\\text{e}$).',
      },
      {
        id: 'cb-34',
        category: 'challenger',
        topic: 'Opposite Bond-Length Changes on Ionization: N2 vs O2',
        statement:
          'When $\\text{N}_2$ is ionized to $\\text{N}_2^+$, the $\\text{N–N}$ bond LENGTHENS ($109.8 \\to 111.6\\text{ pm}$), whereas when $\\text{O}_2$ is ionized to $\\text{O}_2^+$, the $\\text{O–O}$ bond SHORTENS ($121 \\to 112\\text{ pm}$). Explain both observations using MO Theory:',
        options: [
          '$\\text{N}_2 \\to \\text{N}_2^+$ removes an electron from a bonding $\\sigma_{2p}$ orbital (bond order $3 \\to 2.5$), whereas $\\text{O}_2 \\to \\text{O}_2^+$ removes an electron from an antibonding $\\pi^*_{2p}$ orbital (bond order $2 \\to 2.5$)',
          'Both ionizations remove antibonding electrons, but nuclear charge differs',
          '$\\text{N}_2^+$ has higher bond order than $\\text{N}_2$',
          '$\\text{O}_2 \\to \\text{O}_2^+$ adds an electron to $\\pi_{2p}$',
        ],
        correctIndex: 0,
        explanation:
          'Removing a bonding electron weakens/lengthens the bond ($\\text{N}_2 \\to \\text{N}_2^+$); removing an antibonding electron strengthens/shortens the bond ($\\text{O}_2 \\to \\text{O}_2^+$ and $\\text{NO} \\to \\text{NO}^+$).',
      },
      {
        id: 'cb-35',
        category: 'challenger',
        topic: 'Bent’s Rule in Disubstituted Methanes & Ethylene',
        statement:
          'According to Bent’s rule ($s$-character concentrates in orbitals directed toward more electropositive groups), compare the $\\text{H–C–H}$ bond angles in $\\text{CH}_4$, $\\text{CH}_3\\text{F}$, and $\\text{CH}_2\\text{F}_2$:',
        options: [
          '$\\angle\\text{H–C–H}(\\text{CH}_2\\text{F}_2) > \\angle\\text{H–C–H}(\\text{CH}_3\\text{F}) > \\angle\\text{H–C–H}(\\text{CH}_4)$ (while $\\angle\\text{F–C–F} < 109.5^\\circ$)',
          '$\\angle\\text{F–C–F}(\\text{CH}_2\\text{F}_2) > \\angle\\text{H–C–H}(\\text{CH}_2\\text{F}_2)$',
          'All angles remain exactly $109.5^\\circ$',
          '$\\angle\\text{H–C–H}(\\text{CH}_4) > \\angle\\text{H–C–H}(\\text{CH}_3\\text{F}) > \\angle\\text{H–C–H}(\\text{CH}_2\\text{F}_2)$',
        ],
        correctIndex: 0,
        explanation:
          'Electronegative $\\text{F}$ draws greater $p$-character into $\\text{C–F}$ bonds ($\\angle\\text{F–C–F} \\approx 108.3^\\circ$), concentrating extra $s$-character into the $\\text{C–H}$ bonds and widening $\\angle\\text{H–C–H}$ ($\\approx 111.9^\\circ$ in $\\text{CH}_2\\text{F}_2 > 110.2^\\circ$ in $\\text{CH}_3\\text{F} > 109.5^\\circ$ in $\\text{CH}_4$).',
      },
      {
        id: 'cb-36',
        category: 'challenger',
        topic: 'Solid-State Self-Ionization of Halides & Oxides',
        statement:
          'Liquid $\\text{BrF}_3$ conducts electricity via auto-ionization $2\\text{BrF}_3 \\rightleftharpoons [\\text{BrF}_2]^+ + [\\text{BrF}_4]^-$, and solid $\\text{N}_2\\text{O}_5$ exists as $[\\text{NO}_2]^+[\\text{NO}_3]^-$. What are the respective molecular shapes of $[\\text{BrF}_2]^+$, $[\\text{BrF}_4]^-$, $[\\text{NO}_2]^+$, and $[\\text{NO}_3]^-$?',
        options: [
          'Bent ($sp^3$), square planar ($sp^3d^2$), linear ($sp$), trigonal planar ($sp^2$)',
          'Linear, tetrahedral, bent, trigonal pyramidal',
          'Bent, tetrahedral, linear, trigonal planar',
          'Linear, square planar, linear, trigonal pyramidal',
        ],
        correctIndex: 0,
        explanation:
          '$[\\text{BrF}_2]^+$ ($2\\text{ BP}+2\\text{ LP}$, $sp^3$) is bent; $[\\text{BrF}_4]^-$ ($4\\text{ BP}+2\\text{ LP}$, $sp^3d^2$) is square planar; $[\\text{NO}_2]^+$ ($16\\,e^-$, $sp$) is linear; $[\\text{NO}_3]^-$ ($3\\sigma$, $sp^2$) is trigonal planar.',
      },
      {
        id: 'cb-37',
        category: 'challenger',
        topic: 'Dipole Moment Vector Cancellation in Isomers',
        statement:
          'Between *o*-dichlorobenzene ($\\mu_1$), *m*-dichlorobenzene ($\\mu_2$), *p*-dichlorobenzene ($\\mu_3$), and $1,3,5$-trichlorobenzene ($\\mu_4$), which order of net dipole moment is strictly correct?',
        options: [
          '$\\mu_1 > \\mu_2 > \\mu_3 = \\mu_4 = 0$',
          '$\\mu_2 > \\mu_1 > \\mu_3 > \\mu_4$',
          '$\\mu_1 > \\mu_3 > \\mu_2 > \\mu_4$',
          '$\\mu_4 > \\mu_1 > \\mu_2 > \\mu_3$',
        ],
        correctIndex: 0,
        explanation:
          'Resultant of two equal $\\text{C–Cl}$ dipoles at angle $\\theta$ is $2\\mu_0\\cos(\\theta/2)$: ortho ($\\theta = 60^\\circ \\implies \\sqrt{3}\\mu_0$) $>$ meta ($\\theta = 120^\\circ \\implies \\mu_0$) $>$ para ($\\theta = 180^\\circ \\implies 0$), and $1,3,5$-trichloro also cancels symmetrically ($0$).',
      },
      {
        id: 'cb-38',
        category: 'challenger',
        topic: 'MO Symmetry of d–p and d–d Overlap',
        statement:
          'If the $z$-axis is chosen as the internuclear axis between two atoms, which orbital pairs produce a $\\pi$ bond and a $\\delta$ bond, respectively?',
        options: [
          '$\\pi$: $(p_x + d_{xz})$; $\\delta$: $(d_{x^2-y^2} + d_{x^2-y^2})$',
          '$\\pi$: $(p_z + d_{z^2})$; $\\delta$: $(d_{xz} + d_{xz})$',
          '$\\pi$: $(s + d_{xy})$; $\\delta$: $(p_x + d_{xy})$',
          '$\\pi$: $(d_{z^2} + d_{z^2})$; $\\delta$: $(p_y + p_y)$',
        ],
        correctIndex: 0,
        explanation:
          'Along the $z$-axis, $p_x$ and $d_{xz}$ both change sign across the $yz$ nodal plane ($1$ nodal plane containing $z \\implies \\pi$ overlap), whereas two $d_{x^2-y^2}$ (or $d_{xy}$) orbitals meet face-to-face with $2$ nodal planes containing the $z$-axis ($\\delta$ bond).',
      },
      {
        id: 'cb-39',
        category: 'challenger',
        topic: 'Banana Bonds & Strained Cyclic Hydrocarbons',
        statement:
          'According to Coulson–Moffitt bent-bond VBT for cyclopropane ($\\text{C}_3\\text{H}_6$, internuclear angle $60^\\circ$), why is cyclopropane far more reactive toward ring opening than cyclohexane?',
        options: [
          'The $\\text{C–C}$ hybrid orbitals point outside the triangle edges at an inter-orbital angle of $\\approx 104^\\circ$ (not collinear), giving weak bent overlap and $\\text{C–H}$ bonds with elevated $s$-character ($\\approx sp^{2.3}$)',
          'Cyclopropane carbon atoms are $sp$ hybridized with $180^\\circ$ angles',
          'Cyclopropane has two triple bonds',
          'Hydrogens in cyclopropane prevent $p$-orbital formation',
        ],
        correctIndex: 0,
        explanation:
          'To reduce angle strain below $90^\\circ$ (minimum possible pure-$p$ angle), the $\\text{C–C}$ hybrids acquire extra $p$-character ($\\sim sp^{4.1}$, inter-orbital angle $\\approx 104^\\circ$), creating weak off-axis bent (“banana”) bonds with high ring strain ($\\sim 115\\text{ kJ mol}^{-1}$).',
      },
      {
        id: 'cb-40',
        category: 'challenger',
        topic: 'Liquid HF vs Liquid H2O Viscosity & Acid-Base Strength',
        statement:
          'Which statement correctly explains why anhydrous $\\text{B}_2\\text{H}_6$ does NOT dimerize $\\text{BF}_3$ into $\\text{B}_2\\text{F}_6$ ($3\\text{c–}2\\text{e}$ dimer), even though both $\\text{BH}_3$ and $\\text{BF}_3$ are formally $6$-electron electron-deficient monomers?',
        options: [
          'Strong intramolecular $p\\pi\\text{–}p\\pi$ back-donation from $\\text{F}(2p)$ lone pairs into Boron’s vacant $2p$ orbital satisfies $\\text{BF}_3$ electronically and breaks dimerization',
          '$\\text{F}$ has no lone pairs to share in bridging bonds',
          '$\\text{BF}_3$ is ionic with $[\\text{BF}_2]^+[\\text{BF}_4]^-$',
          'Boron in $\\text{BF}_3$ has a complete $10$-electron shell from $d$-orbitals',
        ],
        correctIndex: 0,
        explanation:
          'Strong $2p\\pi\\text{–}2p\\pi$ backbonding from three $\\text{F}$ lone pairs into empty $\\text{B}(2p)$ stabilizes monomeric $\\text{BF}_3$, reducing Boron’s Lewis acidity ($\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$) and preventing $\\text{B}_2\\text{F}_6$ formation.',
      },
    ],
  },

  'chem-df-block': {
    chapterLabel: 'Chapter 05',
    title: 'The d- & f-Block Elements — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (18 Conceptual, 8 Numerical, 4 Official IAT PYQs, 10 Challengers) covering transition-series positions and configurations, general trends in properties, oxidation states, standard electrode potentials, K2Cr2O7 and KMnO4 chemistry, lanthanoids, actinoids, and applications.',
    storageKey: 'imp_q_chem_df_block_v1',
    questions: [
      {
        id: 'cdf-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Manganate vs Permanganate Magnetism & Colour',
        statement:
          'Which statement is correct regarding the tetrahedral manganate ($\\text{MnO}_4^{2-}$) and permanganate ($\\text{MnO}_4^-$) ions?',
        options: [
          'Permanganate is purple and paramagnetic',
          'Permanganate is green and diamagnetic',
          'Manganate is green and paramagnetic',
          'Manganate is purple and paramagnetic',
        ],
        correctIndex: 2,
        explanation:
          'In $\\text{MnO}_4^{2-}$, manganese is $+6$ ($3d^1$, one unpaired electron), making it paramagnetic and green. In $\\text{MnO}_4^-$, manganese is $+7$ ($3d^0$, zero unpaired electrons), making it diamagnetic and intense purple (via $\\text{O}\\to\\text{Mn}$ ligand-to-metal charge transfer).',
      },
      {
        id: 'cdf-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Stable Divalent Lanthanoid Ions',
        statement:
          'Among the lanthanoids $\\text{Eu}$, $\\text{Tb}$, $\\text{Er}$, and $\\text{Dy}$, which element readily forms a stable divalent ion ($\\text{Ln}^{2+}$)?',
        options: [
          '$\\text{Tb}$',
          '$\\text{Dy}$',
          '$\\text{Er}$',
          '$\\text{Eu}$',
        ],
        correctIndex: 3,
        explanation:
          'Europium ($[\\text{Xe}]4f^7 6s^2$) loses its two $6s$ electrons to form $\\text{Eu}^{2+}$ ($[\\text{Xe}]4f^7$), stabilized by the exact half-filled $4f^7$ subshell (similarly $\\text{Yb}^{2+}$ has $4f^{14}$).',
      },
      {
        id: 'cdf-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Redox Chemistry of Transition Metal Complexes',
        statement:
          'What are the products formed when aqueous potassium ferrocyanide ($\\text{K}_4[\\text{Fe(CN)}_6]$) reacts with hydrogen peroxide ($\\text{H}_2\\text{O}_2$) in neutral/alkaline aqueous solution?',
        options: [
          '$\\text{K}_3[\\text{Fe(CN)}_6]$ and $\\text{KOH}$',
          '$\\text{K}_3[\\text{Fe(CN)}_6]$ and $\\text{H}_2$',
          '$\\text{Fe(OH)}_3$ and $\\text{CN}^-$',
          '$\\text{K}_4[\\text{Fe(CN)}_5(\\text{OH})]$ and $\\text{HCN}$',
        ],
        correctIndex: 0,
        explanation:
          'Hydrogen peroxide oxidizes $\\text{Fe(II)}$ to $\\text{Fe(III)}$ via $2\\text{K}_4[\\text{Fe(CN)}_6] + \\text{H}_2\\text{O}_2 \\to 2\\text{K}_3[\\text{Fe(CN)}_6] + 2\\text{KOH}$.',
      },
      {
        id: 'cdf-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Absence of d–d Transitions in Colourless Complexes',
        statement:
          'For a colourless aqueous complex $[\\text{M}(\\text{H}_2\\text{O})_6]^{n+}$, where $\\text{M}$ is a $3d$-series transition metal ion, which octahedral $d$-electron configuration accounts for the lack of colour?',
        options: [
          '$(t_{2g})^6 (e_g)^4$',
          '$(t_{2g})^3 (e_g)^0$',
          '$(t_{2g})^6 (e_g)^2$',
          '$(t_{2g})^4 (e_g)^2$',
        ],
        correctIndex: 0,
        explanation:
          'A completely filled $d^{10}$ configuration—$(t_{2g})^6(e_g)^4$, as in $[\\text{Zn(H}_2\\text{O)}_6]^{2+}$—has no vacant $d$ orbital available for visible $d\\text{–}d$ electronic transitions, rendering the complex colourless (whereas $d^3, d^8, d^6$ high-spin all show $d\\text{–}d$ absorptions).',
      },
      {
        id: 'cdf-5',
        category: 'conceptual',
        topic: 'Definition of Transition Elements (IUPAC)',
        statement:
          'Why are Zinc ($Z = 30$), Cadmium ($Z = 48$), and Mercury ($Z = 80$) classified in the $d$-block yet NOT strictly considered transition elements?',
        options: [
          'They have incompletely filled $d$ orbitals in their ground state',
          'They possess completely filled $d^{10}$ configurations both in their elemental ground state and in their common $+2$ oxidation state',
          'They do not conduct electricity',
          'Their $4s/5s/6s$ orbitals are empty in the neutral metal',
        ],
        correctIndex: 1,
        explanation:
          'By IUPAC definition, a transition element must have an incompletely filled $d$ subshell either in its neutral atom or in at least one common oxidation state; Group $12$ metals ($\\text{Zn, Cd, Hg}$) are $d^{10}$ in both.',
      },
      {
        id: 'cdf-6',
        category: 'conceptual',
        topic: 'Enthalpy of Atomization & Metallic Strength in 3d Series',
        statement:
          'Along the $3d$ transition series ($\\text{Sc} \\to \\text{Zn}$), why does Zinc have the lowest enthalpy of atomization ($\\Delta_a H^\\circ = 126\\text{ kJ mol}^{-1}$) and Manganese show an anomalous dip relative to Chromium and Iron?',
        options: [
          'No unpaired $3d$ electrons participate in metallic bonding in $\\text{Zn}$ ($3d^{10}4s^2$), while $\\text{Mn}$ ($3d^5 4s^2$) holds its half-filled $3d^5$ shell tightly with reduced $d$-electron delocalization',
          'Zinc has the highest number of unpaired $d$ electrons',
          'Manganese is a non-metal at room temperature',
          'Vanadium and Chromium have no metallic bonding',
        ],
        correctIndex: 0,
        explanation:
          'Strong interatomic metallic bonding peaks near the middle where unpaired $d$ electrons are numerous ($\\text{V, Cr}$), dips at $\\text{Mn}$ (extra exchange stability of $3d^5$ resists delocalization), and drops sharply at $\\text{Zn}$ ($3d^{10}$ closed core).',
      },
      {
        id: 'cdf-7',
        category: 'conceptual',
        topic: 'Maximum Oxidation States in 3d Halides & Oxides',
        statement:
          'In the $3d$ series, Manganese exhibits $+7$ in $\\text{Mn}_2\\text{O}_7$ and $\\text{MnO}_4^-$, whereas the highest fluoride of Manganese is only $\\text{MnF}_4$. Why can oxygen stabilize higher oxidation states than fluorine?',
        options: [
          'Oxygen forms strong multiple bonds ($p\\pi\\text{–}d\\pi$) with metals whereas fluorine forms only single bonds',
          'Oxygen is more electronegative than fluorine',
          'Fluorine cannot oxidize metals above $+2$',
          '$\\text{Mn}_2\\text{O}_7$ is ionic while $\\text{MnF}_4$ is gaseous covalent',
        ],
        correctIndex: 0,
        explanation:
          'In $\\text{Mn}_2\\text{O}_7$ and $\\text{MnO}_4^-$, terminal $\\text{O}$ stabilizes $+7$ through $M=O$ multiple bonding ($\\text{MnO}_3\\text{F}$ also reaches $+7$), whereas packing seven singly bonded $\\text{F}$ atoms around $\\text{Mn}$ is sterically and electronically unfavorable.',
      },
      {
        id: 'cdf-8',
        category: 'conceptual',
        topic: 'Standard Reduction Potential E°(Cu2+/Cu)',
        statement:
          'Copper is the ONLY $3d$ metal with a positive standard reduction potential $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ (making it unreactive toward dilute $\\text{HCl}$). Why?',
        options: [
          'Copper’s high enthalpy of atomization and high sum of $(\\text{IE}_1 + \\text{IE}_2)$ are NOT compensated by the hydration enthalpy of $\\text{Cu}^{2+}$',
          'Copper has a lower first ionization energy than Zinc',
          '$\\text{Cu}^+$ has a higher hydration enthalpy than $\\text{Cu}^{2+}$',
          'Copper does not form metallic bonds',
        ],
        correctIndex: 0,
        explanation:
          'High $\\Delta_a H^\\circ$ ($339\\text{ kJ mol}^{-1}$) and $\\text{IE}_1 + \\text{IE}_2$ ($2703\\text{ kJ mol}^{-1}$) keep the oxidation $\\text{Cu}(s) \\to \\text{Cu}^{2+}(aq)$ thermodynamically uphill, leaving $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) > 0$.',
      },
      {
        id: 'cdf-9',
        category: 'conceptual',
        topic: 'Cr2+ (Reducing) vs Mn3+ (Oxidizing) in Water',
        statement:
          'Both $\\text{Cr}^{2+}$ and $\\text{Mn}^{3+}$ possess a $3d^4$ valence configuration, yet $\\text{Cr}^{2+}$ is strongly reducing ($E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}^{2+}} = -0.41\\text{ V}$) while $\\text{Mn}^{3+}$ is strongly oxidizing ($E^\\circ_{\\text{Mn}^{3+}/\\text{Mn}^{2+}} = +1.57\\text{ V}$). Why?',
        options: [
          'Oxidation $\\text{Cr}^{2+} \\to \\text{Cr}^{3+}$ yields a stable half-filled $t_{2g}^3$ octahedral configuration, whereas reduction $\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$ yields a very stable half-filled $3d^5$ configuration',
          '$\\text{Cr}^{3+}$ has an empty $d^0$ configuration',
          '$\\text{Mn}^{2+}$ is diamagnetic in water',
          '$\\text{Cr}^{2+}$ has a positive reduction potential in water',
        ],
        correctIndex: 0,
        explanation:
          'In aqueous octahedral $[\\text{Cr(H}_2\\text{O)}_6]^{3+}$, the $d^3$ ion achieves half-filled $t_{2g}^3$ CFSE stability; meanwhile $\\text{Mn}^{2+}$ ($3d^5$) attains maximum exchange stability, driving $\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$.',
      },
      {
        id: 'cdf-10',
        category: 'conceptual',
        topic: 'Catalytic Properties of Transition Elements',
        statement:
          'Which dual property explains why transition metals and their compounds ($\\text{V}_2\\text{O}_5$ in Contact process, finely divided $\\text{Fe}$ in Haber process) act as effective catalysts?',
        options: [
          'Completely filled $s$-shells and high thermal conductivity only',
          'Ability to adopt multiple oxidation states (forming unstable reaction intermediates) and to provide large surface areas with vacant $d$-orbitals for reactant adsorption',
          'Strictly $+1$ oxidation state stability across all groups',
          'Complete chemical inertness toward all gases',
        ],
        correctIndex: 1,
        explanation:
          'Transition metals switch oxidation states readily (e.g., $\\text{V}^{5+}/\\text{V}^{4+}$ in $\\text{SO}_2 \\to \\text{SO}_3$) and chemisorb reactants on partially filled $d$-orbital surfaces, lowering activation energy.',
      },
      {
        id: 'cdf-11',
        category: 'conceptual',
        topic: 'Interstitial Compounds Characteristics',
        statement:
          'Which statement is INCORRECT regarding interstitial compounds such as $\\text{TiC}$, $\\text{Mn}_4\\text{N}$, and $\\text{VH}_{0.56}$?',
        options: [
          'They usually have higher melting points than the pure parent metals',
          'They retain metallic electrical conductivity',
          'They are chemically very reactive toward dilute acids and bases compared to pure metals',
          'They are much harder than pure metals and are typically non-stoichiometric',
        ],
        correctIndex: 2,
        explanation:
          'Small $\\text{H, B, C, N}$ atoms trap inside octahedral/tetrahedral voids of the transition metal lattice, stiffening it (high melting point, extreme hardness, chemical inertness) while preserving metallic conductivity.',
      },
      {
        id: 'cdf-12',
        category: 'conceptual',
        topic: 'Chromate–Dichromate pH Interconversion',
        statement:
          'In aqueous solution, adding acid ($\\text{H}^+$) to yellow $\\text{K}_2\\text{CrO}_4$ turns it orange, and adding base ($\\text{OH}^-$) restores yellow. What equilibrium governs this colour shift?',
        options: [
          '$2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$ (both $\\text{Cr}$ in $+6$ oxidation state)',
          '$\\text{CrO}_4^{2-} \\to \\text{Cr}^{3+}$ oxidation–reduction',
          '$2\\text{CrO}_4^{2-} + 2\\text{OH}^- \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$',
          'Hydrolysis changing $\\text{Cr}(VI)$ to $\\text{Cr}(IV)$',
        ],
        correctIndex: 0,
        explanation:
          'Chromate ($\\text{CrO}_4^{2-}$, tetrahedral, yellow) dimerizes in acid to dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$, two corner-sharing tetrahedra with $\\angle\\text{Cr–O–Cr} \\approx 126^\\circ$, orange) without any change in the $+6$ oxidation state.',
      },
      {
        id: 'cdf-13',
        category: 'conceptual',
        topic: 'Thermal Decomposition of KMnO4',
        statement:
          'What are the products obtained on heating solid potassium permanganate ($\\text{KMnO}_4$) strongly at $513\\text{ K}$?',
        options: [
          '$\\text{K}_2\\text{MnO}_4,\\ \\text{MnO}_2$, and $\\text{O}_2(g)$',
          '$\\text{Mn}_2\\text{O}_7,\\ \\text{KOH}$, and $\\text{H}_2$',
          '$\\text{K}_2\\text{O},\\ \\text{Mn}_2\\text{O}_3$, and $\\text{O}_3$',
          '$\\text{MnO}$ and $\\text{KO}_2$ only',
        ],
        correctIndex: 0,
        explanation:
          'On heating, dark purple $\\text{KMnO}_4$ decomposes via $2\\text{KMnO}_4 \\xrightarrow{\\Delta} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2(g)$.',
      },
      {
        id: 'cdf-14',
        category: 'conceptual',
        topic: 'Why HCl Cannot Acidify KMnO4 Titrations',
        statement:
          'In quantitative permanganometry, dilute $\\text{H}_2\\text{SO}_4$ is used to acidify $\\text{KMnO}_4$ solutions instead of $\\text{HCl}$ or $\\text{HNO}_3$. Why?',
        options: [
          '$\\text{KMnO}_4$ oxidizes $\\text{Cl}^-$ to $\\text{Cl}_2(g)$ consuming extra titrant, while $\\text{HNO}_3$ is itself an oxidizing agent',
          '$\\text{HCl}$ precipitates insoluble $\\text{MnCl}_2$',
          '$\\text{H}_2\\text{SO}_4$ reduces $\\text{MnO}_4^-$ to $\\text{MnO}_2$',
          '$\\text{HCl}$ is a weak acid that cannot protonate $\\text{MnO}_4^-$',
        ],
        correctIndex: 0,
        explanation:
          'Because $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = +1.51\\text{ V} > E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = +1.36\\text{ V}$, $\\text{MnO}_4^-$ oxidizes $\\text{Cl}^-$ to $\\text{Cl}_2$, spoiling endpoint accuracy.',
      },
      {
        id: 'cdf-15',
        category: 'conceptual',
        topic: 'Electronic Configurations of Lanthanoids',
        statement:
          'Which three lanthanoids have a $5d^1$ electron in their neutral gas-phase ground-state configuration (alongside $4f^n 6s^2$)?',
        options: [
          '$\\text{Ce}\\ (Z=58),\\ \\text{Gd}\\ (Z=64),\\ \\text{Lu}\\ (Z=71)$',
          '$\\text{La}\\ (57),\\ \\text{Eu}\\ (63),\\ \\text{Yb}\\ (70)$',
          '$\\text{Nd}\\ (60),\\ \\text{Pm}\\ (61),\\ \\text{Sm}\\ (62)$',
          '$\\text{Pr}\\ (59),\\ \\text{Tb}\\ (65),\\ \\text{Tm}\\ (69)$',
        ],
        correctIndex: 0,
        explanation:
          'Within the lanthanoids ($58\\text{–}71$), $\\text{Ce}\\ (4f^1 5d^1 6s^2)$, $\\text{Gd}\\ (4f^7 5d^1 6s^2$, preserving half-filled $4f^7$), and $\\text{Lu}\\ (4f^{14} 5d^1 6s^2$, closed $4f^{14}$) carry a $5d^1$ electron.',
      },
      {
        id: 'cdf-16',
        category: 'conceptual',
        topic: 'Lanthanoid Hydroxides Basicity Trend',
        statement:
          'Compare the basic strength of $\\text{La(OH)}_3$ and $\\text{Lu(OH)}_3$ across the lanthanoid series:',
        options: [
          '$\\text{La(OH)}_3$ is stronger (more basic) than $\\text{Lu(OH)}_3$ because lanthanoid contraction shrinks $\\text{Ln}^{3+}$ size, increasing covalent character of $\\text{Ln–OH}$ toward $\\text{Lu}^{3+}$',
          '$\\text{Lu(OH)}_3$ is stronger than $\\text{La(OH)}_3$',
          'Both are equally strong bases',
          '$\\text{La(OH)}_3$ is acidic while $\\text{Lu(OH)}_3$ is strongly basic',
        ],
        correctIndex: 0,
        explanation:
          'As $\\text{Ln}^{3+}$ radius shrinks monotonically from $\\text{La}^{3+}$ ($106\\text{ pm}$) to $\\text{Lu}^{3+}$ ($85\\text{ pm}$), polarizing power rises (Fajan’s rule), making $\\text{Lu(OH)}_3$ more covalent and less basic than $\\text{La(OH)}_3$.',
      },
      {
        id: 'cdf-17',
        category: 'conceptual',
        topic: 'Oxidation States of Ce4+ and Actinoids vs Lanthanoids',
        statement:
          'Why do Actinoids display a much wider range of oxidation states (up to $+7$ in $\\text{Np}$ and $\\text{Pu}$) than Lanthanoids (predominantly $+3$)?',
        options: [
          'The $5f, 6d$, and $7s$ orbital energies in early actinoids are very close, allowing all three subshells to participate in bonding',
          'Actinoids have smaller atomic radii than lanthanoids',
          'Lanthanoids have $5d$ electrons lower in energy than $4f$',
          'Actinoids are non-radioactive and form only covalent hydrides',
        ],
        correctIndex: 0,
        explanation:
          'Comparable energies of $5f$, $6d$, and $7s$ levels permit actinoids to access $+3, +4, +5, +6, +7$ oxidation states, whereas deeply buried $4f$ orbitals in lanthanoids restrict common bonding to $+3$.',
      },
      {
        id: 'cdf-18',
        category: 'conceptual',
        topic: 'Mischmetall & Industrial Alloys',
        statement:
          'What is the approximate composition and primary use of Mischmetall?',
        options: [
          'An alloy of $\\approx 95\\%$ lanthanoid metal and $\\approx 5\\%$ iron (plus traces of $\\text{S, C, Ca, Al}$), used in Mg-based alloys to make bullets, shells, and lighter flints',
          'An alloy of $80\\%$ Copper and $20\\%$ Zinc used for musical instruments',
          'A $50:50$ mixture of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and $\\text{KMnO}_4$',
          'Pure metallic Europium doped with Thorium for catalysts',
        ],
        correctIndex: 0,
        explanation:
          'Mischmetall ($\\sim 95\\%$ lanthanoid mix + $5\\%$ Fe) alloys with magnesium to produce pyrophoric lighter flints and high-strength shells/bullets.',
      },
      {
        id: 'cdf-19',
        category: 'conceptual',
        topic: 'Comparison of 3d vs 4d/5d Stability',
        statement:
          'Compare the relative stability of higher oxidation states in $3d$ versus heavier $4d$ and $5d$ transition metals (for instance $\\text{Cr(VI)}$ vs $\\text{Mo(VI)}/\\text{W(VI)}$):',
        options: [
          '$\\text{Cr(VI)}$ in dichromate is a strong oxidizing agent in acid, whereas $\\text{MoO}_3$ and $\\text{WO}_3$ are stable and scarcely oxidizing because $4d/5d$ favor higher oxidation states',
          '$\\text{WO}_3$ is a much stronger oxidant than $\\text{CrO}_3$',
          'Higher oxidation states are strictly less stable in $5d$ than in $3d$',
          '$\\text{Mn(VII)}$ is weaker as an oxidant than $\\text{Re(VII)}$',
        ],
        correctIndex: 0,
        explanation:
          'Unlike the $p$-block (where inert-pair favors lower states), in $d$-block metals heavier $4d/5d$ congeners stabilize higher oxidation states ($\\text{Mo(VI)}, \\text{W(VI)}, \\text{Re(VII)}, \\text{Os(VIII)}$), making $\\text{Cr(VI)}$ strongly oxidizing while $\\text{MoO}_3$/$\\text{WO}_3$ are stable.',
      },
      {
        id: 'cdf-20',
        category: 'conceptual',
        topic: '3d Series Density & Hardness Trends',
        statement:
          'Along the $3d$ metals from $\\text{Sc}$ ($Z = 21$) to $\\text{Cu}$ ($Z = 29$), density generally increases across the period. Why?',
        options: [
          'Atomic mass increases steadily while metallic radius decreases up to the middle and stays nearly constant thereafter',
          'Both atomic radius and volume expand sharply from $\\text{Sc}$ to $\\text{Cu}$',
          'Transition metals have body-centered cubic lattices with decreasing mass',
          'Nuclear density doubles at Cobalt',
        ],
        correctIndex: 0,
        explanation:
          'Because atomic radius decreases from $\\text{Sc}$ to $\\text{Ni}/\\text{Cu}$ while molar mass increases from $45$ to $63.5\\text{ g mol}^{-1}$, mass per unit cell volume ($\\rho = Z M / N_A a^3$) rises continuously up to $\\text{Cu}$.',
      },
      {
        id: 'cdf-21',
        category: 'conceptual',
        topic: 'Lanthanoid +4 Oxidant & +2 Reductant Pairs',
        statement:
          'Which statement correctly describes the redox behavior of $\\text{Ce}^{4+}$ ($Z = 58$) and $\\text{Eu}^{2+}$ ($Z = 63$) in aqueous solution?',
        options: [
          '$\\text{Ce}^{4+}$ ($4f^0$) is a strong analytical oxidizing agent ($E^\\circ \\approx +1.74\\text{ V}$), whereas $\\text{Eu}^{2+}$ ($4f^7$) acts as a strong reducing agent returning to the common $+3$ state',
          'Both $\\text{Ce}^{4+}$ and $\\text{Eu}^{2+}$ are weak oxidizing agents',
          '$\\text{Ce}^{4+}$ is a strong reducing agent because it wants $4f^1$',
          '$\\text{Yb}^{2+}$ ($4f^{14}$) is strongly oxidizing',
        ],
        correctIndex: 0,
        explanation:
          'Although $\\text{Ce}^{4+}$ attains $4f^0$ and $\\text{Eu}^{2+}$ attains $4f^7$, both readily revert to the most stable lanthanoid oxidation state $+3$, making $\\text{Ce}^{4+}$ an excellent oxidant and $\\text{Eu}^{2+}$ a strong reductant.',
      },
      {
        id: 'cdf-22',
        category: 'conceptual',
        topic: 'Amphoteric Nature of V2O5 & Cr2O3',
        statement:
          'Which series lists transition-metal oxides in order of Basic $\\to$ Amphoteric $\\to$ Acidic character?',
        options: [
          '$\\text{CrO}\\ (\\text{basic}) \\to \\text{Cr}_2\\text{O}_3\\ (\\text{amphoteric}) \\to \\text{CrO}_3\\ (\\text{acidic})$',
          '$\\text{CrO}_3\\ (\\text{basic}) \\to \\text{Cr}_2\\text{O}_3\\ (\\text{amphoteric}) \\to \\text{CrO}\\ (\\text{acidic})$',
          '$\\text{Mn}_2\\text{O}_7\\ (\\text{basic}) \\to \\text{MnO}\\ (\\text{acidic})$',
          '$\\text{CrO},\\ \\text{Cr}_2\\text{O}_3,\\ \\text{CrO}_3$ are all strongly basic',
        ],
        correctIndex: 0,
        explanation:
          'As metal oxidation state rises ($\\text{Cr}^{2+} \\to \\text{Cr}^{3+} \\to \\text{Cr}^{6+}$), covalent character and acidity increase monotonically: $\\text{CrO}$ (basic), $\\text{Cr}_2\\text{O}_3$ (amphoteric), $\\text{CrO}_3$ (acidic, yielding $\\text{H}_2\\text{CrO}_4$).',
      },
      {
        id: 'cdf-23',
        category: 'numerical',
        topic: 'Maximum Unpaired Electrons in 3d Ions',
        statement:
          'Among $\\text{Cr}^{3+}$ ($Z = 24$), $\\text{Mn}^{2+}$ ($Z = 25$), $\\text{Fe}^{2+}$ ($Z = 26$), and $\\text{Co}^{2+}$ ($Z = 27$), which ion has the highest spin-only magnetic moment, and what is its value?',
        options: [
          '$\\text{Fe}^{2+}$ ($4.90\\text{ BM}$)',
          '$\\text{Mn}^{2+}$ ($5.92\\text{ BM}$)',
          '$\\text{Co}^{2+}$ ($3.87\\text{ BM}$)',
          '$\\text{Cr}^{3+}$ ($3.87\\text{ BM}$)',
        ],
        correctIndex: 1,
        keyFormula: '$\\mu = \\sqrt{n(n + 2)}\\text{ BM}$',
        explanation:
          'Unpaired electrons: $\\text{Cr}^{3+}\\ (d^3 \\implies 3)$, $\\text{Mn}^{2+}\\ (d^5 \\implies 5)$, $\\text{Fe}^{2+}\\ (d^6 \\implies 4)$, $\\text{Co}^{2+}\\ (d^7 \\implies 3)$. $\\text{Mn}^{2+}$ has $\\mu = \\sqrt{5(7)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.',
      },
      {
        id: 'cdf-24',
        category: 'numerical',
        topic: 'Stoichiometry of Acidic KMnO4 with Ferrous Oxalate',
        statement:
          'How many moles of $\\text{KMnO}_4$ are required to completely oxidize $1.0\\text{ mol}$ of ferrous oxalate ($\\text{FeC}_2\\text{O}_4$) in acidic medium ($\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ and $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$)?',
        options: [
          '$0.20\\text{ mol}$',
          '$0.40\\text{ mol}$',
          '$0.60\\text{ mol}$',
          '$1.00\\text{ mol}$',
        ],
        correctIndex: 2,
        explanation:
          'Per mole of $\\text{FeC}_2\\text{O}_4$, $\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-$ ($1\\,e^-$) and $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2 + 2e^-$ ($2\\,e^-$), giving $n$-factor $= 3$. In acid, $\\text{MnO}_4^-$ gains $5e^-$. Thus equivalents match: $5 \\times n_{\\text{KMnO}_4} = 3 \\times 1.0 \\implies n_{\\text{KMnO}_4} = 0.60\\text{ mol}$.',
      },
      {
        id: 'cdf-25',
        category: 'numerical',
        topic: 'Stoichiometry of Acidic K2Cr2O7 Oxidation',
        statement:
          'How many moles of $\\text{Sn}^{2+}$ are oxidized to $\\text{Sn}^{4+}$ by $1.0\\text{ mol}$ of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ in acidic medium ($\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$)?',
        options: [
          '$1.5\\text{ mol}$',
          '$2.0\\text{ mol}$',
          '$3.0\\text{ mol}$',
          '$6.0\\text{ mol}$',
        ],
        correctIndex: 2,
        explanation:
          '$\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$ ($n$-factor $= 6$), while $\\text{Sn}^{2+} \\to \\text{Sn}^{4+} + 2e^-$ ($n$-factor $= 2$). Thus $1\\text{ mol}$ of dichromate oxidizes $\\frac{6}{2} = 3.0\\text{ mol}$ of $\\text{Sn}^{2+}$.',
      },
      {
        id: 'cdf-26',
        category: 'numerical',
        topic: 'Magnetic Moment of Trivalent Lanthanoid Ions',
        statement:
          'Using spin-only approximation $\\mu = \\sqrt{n(n+2)}\\text{ BM}$, which trivalent lanthanoid ion has $7$ unpaired $4f$ electrons, and what is its spin-only magnetic moment (remembering orbital motion actually raises $\\mu_{\\text{obs}}$ for most $\\text{Ln}^{3+}$ except $f^7$)?',
        options: [
          '$\\text{Gd}^{3+}$; $7.94\\text{ BM}$',
          '$\\text{Eu}^{3+}$; $6.93\\text{ BM}$',
          '$\\text{Lu}^{3+}$; $0\\text{ BM}$',
          '$\\text{Ce}^{3+}$; $2.83\\text{ BM}$',
        ],
        correctIndex: 0,
        explanation:
          'Gadolinium ($Z = 64$, $4f^7 5d^1 6s^2$) forms $\\text{Gd}^{3+}$ ($[\\text{Xe}]4f^7$, $L = 0$, $n = 7$), giving $\\mu = \\sqrt{7(9)} = \\sqrt{63} \\approx 7.94\\text{ BM}$.',
      },
      {
        id: 'cdf-27',
        category: 'numerical',
        topic: 'Identifying Transition Ion from Magnetic Moment',
        statement:
          'An aqueous transition metal salt exhibits a spin-only magnetic moment of $2.83\\text{ BM}$ and absorbs light in the visible region. Which cation matches this observation?',
        options: [
          '$\\text{V}^{3+}$ ($Z=23$) or $\\text{Ni}^{2+}$ ($Z=28$)',
          '$\\text{Cr}^{3+}$ ($Z=24$)',
          '$\\text{Mn}^{2+}$ ($Z=25$)',
          '$\\text{Cu}^{+}$ ($Z=29$)',
        ],
        correctIndex: 0,
        explanation:
          '$\\sqrt{n(n+2)} = 2.83 \\approx \\sqrt{8} \\implies n = 2$ unpaired electrons. Both $\\text{V}^{3+}$ ($3d^2$) and $\\text{Ni}^{2+}$ ($3d^8$ in octahedral water) have $n = 2$ unpaired electrons.',
      },
      {
        id: 'cdf-28',
        category: 'numerical',
        topic: 'Equivalent Volume of KMnO4 in Iodide Oxidation (Neutral vs Acidic)',
        statement:
          'In acidic medium, $\\text{MnO}_4^-$ oxidizes $\\text{I}^-$ to $\\text{I}_2$, whereas in neutral or faintly alkaline medium, $\\text{MnO}_4^-$ oxidizes $\\text{I}^-$ to $\\text{IO}_3^-$ (being reduced to $\\text{MnO}_2$). How many moles of $\\text{I}^-$ are oxidized by $1\\text{ mol}$ of $\\text{KMnO}_4$ in acidic vs faintly alkaline medium, respectively?',
        options: [
          '$5\\text{ mol}$ and $0.5\\text{ mol}$',
          '$5\\text{ mol}$ and $2\\text{ mol}$',
          '$2.5\\text{ mol}$ and $0.5\\text{ mol}$',
          '$5\\text{ mol}$ and $1\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'Acidic: $2\\text{MnO}_4^- + 16\\text{H}^+ + 10\\text{I}^- \\to 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}$ ($5\\text{ mol }\\text{I}^-$ per mol $\\text{MnO}_4^-$). Neutral/alkaline: $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\to 2\\text{MnO}_2 + \\text{IO}_3^- + 2\\text{OH}^-$ ($0.5\\text{ mol }\\text{I}^-$ per mol $\\text{MnO}_4^-$).',
      },
      {
        id: 'cdf-29',
        category: 'numerical',
        topic: 'Number of Equal Cr–O Bonds in Dichromate',
        statement:
          'In the dichromate ion ($\\text{Cr}_2\\text{O}_7^{2-}$), how many $\\text{Cr–O}$ bonds have identical shorter terminal bond length ($163\\text{ pm}$), and how many bridging $\\text{Cr–O}$ bonds are longer ($179\\text{ pm}$)?',
        options: [
          '$6$ equal terminal bonds and $2$ equal bridging bonds',
          '$4$ equal terminal bonds and $4$ equal bridging bonds',
          '$7$ equal $\\text{Cr–O}$ bonds overall',
          '$2$ equal terminal bonds and $6$ equal bridging bonds',
        ],
        correctIndex: 0,
        explanation:
          'Dichromate consists of two $\\text{CrO}_4$ tetrahedra sharing one bridging oxygen vertex, giving $6$ resonance-equivalent terminal $\\text{Cr–O}$ bonds ($3$ per $\\text{Cr}$, $163\\text{ pm}$) and $2$ longer $\\text{Cr–O–Cr}$ bridge bonds ($179\\text{ pm}$).',
      },
      {
        id: 'cdf-30',
        category: 'numerical',
        topic: 'K2Cr2O7 Reaction with Acidified H2O2',
        statement:
          'When cold acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ reacts with $\\text{H}_2\\text{O}_2$ in the presence of diethyl ether, a deep blue etheric layer of chromium pentoxide ($\\text{CrO}_5$) forms. What is the oxidation state of $\\text{Cr}$ in $\\text{CrO}_5$, and how many peroxo ($-\\text{O–O}-$) linkages does it possess?',
        options: [
          '$+10$ and $0$ peroxo linkages',
          '$+6$ and $2$ peroxo linkages',
          '$+5$ and $1$ peroxo linkage',
          '$+6$ and $1$ peroxo linkage',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{CrO}_5$ has a “butterfly” structure with one oxo ligand ($=\\text{O}$, $-2$) and two cyclic peroxo groups ($-\\text{O–O}-$, $4$ atoms at $-1$ each). Thus $\\text{Cr}$ has oxidation state $+6$ ($+6 - 2 + 4(-1) = 0$).',
      },
      {
        id: 'cdf-31',
        category: 'challenger',
        topic: 'Disproportionation of Cu+(aq) vs MnO4^2-(aq)',
        statement:
          'Given $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = +0.15\\text{ V}$ and $E^\\circ(\\text{Cu}^+/\\text{Cu}) = +0.52\\text{ V}$, why is $\\text{Cu}^+(aq)$ unstable toward disproportionation while $\\text{MnO}_4^{2-}$ ALSO disproportionates in acidic solution ($E^\\circ_{\\text{MnO}_4^-/\\text{MnO}_4^{2-}} = +0.56\\text{ V}$, $E^\\circ_{\\text{MnO}_4^{2-}/\\text{MnO}_2} = +2.26\\text{ V}$)?',
        options: [
          'For both $\\text{Cu}^+$ and $\\text{MnO}_4^{2-}$, the reduction potential of the couple forming the lower oxidation state exceeds that forming the higher oxidation state, making $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} < 0$ for $2\\text{M}^{k+} \\to \\text{M}^{(k+1)+} + \\text{M}^{(k-1)+}$',
          '$\\text{Cu}^+$ is stabilized in water by a large hydration enthalpy',
          '$\\text{MnO}_4^{2-}$ disproportionates only in strongly basic $10\\text{ M KOH}$',
          'Disproportionation occurs whenever $\\text{M}^+$ has $d^{10}$ configuration in vacuum',
        ],
        correctIndex: 0,
        explanation:
          'On a Latimer diagram, a middle species disproportionates whenever $E^\\circ_{\\text{right}} > E^\\circ_{\\text{left}}$: for $\\text{Cu}^+$, $E^\\circ_{\\text{cell}} = 0.52 - 0.15 = +0.37\\text{ V} > 0$; for $\\text{MnO}_4^{2-}$ in acid, $E^\\circ_{\\text{cell}} = 2.26 - 0.56 = +1.70\\text{ V} > 0$.',
      },
      {
        id: 'cdf-32',
        category: 'challenger',
        topic: 'Chromyl Chloride Confirmatory Test Nuance',
        statement:
          'Heating an ionic chloride salt with solid $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and concentrated $\\text{H}_2\\text{SO}_4$ evolves deep red vapours of $\\text{CrO}_2\\text{Cl}_2$. Why do chlorides of $\\text{Hg}^{2+}$, $\\text{Ag}^+$, $\\text{Pb}^{2+}$, and $\\text{Sn}^{2+}$ FAIL or resist this chromyl chloride test?',
        options: [
          'These heavy-metal/high-polarizing chlorides are predominantly covalent ($\\text{HgCl}_2, \\text{SnCl}_2$) or extremely insoluble ($\\text{AgCl}, \\text{PbCl}_2$), yielding negligible free $\\text{Cl}^-$ ions in $\\text{H}_2\\text{SO}_4$',
          'They react to form green $\\text{CrCl}_3$ gas instead',
          'Chromate reacts faster with $\\text{Hg}^{2+}$ to make $\\text{HgCrO}_4$ precipitate exclusively',
          'Their melting points are too low',
        ],
        correctIndex: 0,
        explanation:
          'Covaleancy ($\\text{HgCl}_2, \\text{SbCl}_3, \\text{SnCl}_2$) or very low $K_{sp}$ ($\\text{AgCl}, \\text{PbCl}_2, \\text{Hg}_2\\text{Cl}_2$) prevents generation of free $\\text{HCl}$ gas needed to convert $\\text{CrO}_3$ into volatile $\\text{CrO}_2\\text{Cl}_2$.',
      },
      {
        id: 'cdf-33',
        category: 'challenger',
        topic: 'Reaction of CuSO4 with KI & Quantitative Analysis',
        statement:
          'When excess aqueous $\\text{KI}$ is added to aqueous $\\text{CuSO}_4$, $2\\text{Cu}^{2+} + 4\\text{I}^- \\to \\text{Cu}_2\\text{I}_2(s) + \\text{I}_2$ occurs even though $E^\\circ(\\text{I}_2/\\text{I}^-) = +0.54\\text{ V} > E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = +0.15\\text{ V}$. What drives this reaction forward?',
        options: [
          'Precipitation of extremely insoluble white $\\text{Cu}_2\\text{I}_2(s)$ ($K_{sp} \\approx 10^{-12}$) lowers $[\\text{Cu}^+]$ drastically, raising the actual $\\text{Cu}^{2+}/\\text{Cu}^+$ reduction potential above $+0.54\\text{ V}$',
          '$\\text{Cu}^{2+}$ oxidizes $\\text{SO}_4^{2-}$ to peroxodisulfate first',
          '$\\text{KI}$ is a strong alkali that precipitates $\\text{Cu(OH)}_2$',
          '$\\text{I}_2$ reduces $\\text{Cu}^+$ to metallic copper',
        ],
        correctIndex: 0,
        explanation:
          'By Le Chatelier / Nernst, removing $\\text{Cu}^+$ into insoluble $\\text{Cu}_2\\text{I}_2(s)$ shifts $\\text{Cu}^{2+} \\to \\text{Cu}^+$ strongly to the right, making iodometric copper titration possible.',
      },
      {
        id: 'cdf-34',
        category: 'challenger',
        topic: 'Mixed-Valence Spinel Oxides: Fe3O4 & Mn3O4',
        statement:
          'What are the oxidation states of the transition metal cations inside normal/inverse spinels $\\text{Fe}_3\\text{O}_4$ and $\\text{Mn}_3\\text{O}_4$, and how many total unpaired electrons exist per formula unit of $\\text{Fe}_3\\text{O}_4$ (high-spin $\\text{O}^{2-}$ lattice)?',
        options: [
          'One $\\text{M}^{2+}$ and two $\\text{M}^{3+}$; $14$ unpaired $3d$ electrons ($4 + 5 + 5$) in the sub-lattices (ferrimagnetic overall)',
          'Three $\\text{M}^{+8/3}$ fractional ions; $8$ unpaired electrons',
          'Two $\\text{M}^{2+}$ and one $\\text{M}^{4+}$; $11$ unpaired electrons',
          'One $\\text{M}^{2+}$ and two $\\text{M}^{3+}$; $10$ unpaired electrons',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{Fe}_3\\text{O}_4 = \\text{FeO}\\cdot\\text{Fe}_2\\text{O}_3$ contains one $\\text{Fe}^{2+}$ ($d^6 \\implies 4$) and two $\\text{Fe}^{3+}$ ($d^5 \\implies 5$ each) ions ($14$ individual unpaired spins across the ions; experimentally net ferrimagnetic moment $\\approx 4\\text{ BM}$ due to antiferromagnetic coupling between tetrahedral $\\text{Fe}^{3+}$ and octahedral $\\text{Fe}^{3+}$!).',
      },
      {
        id: 'cdf-35',
        category: 'challenger',
        topic: '5f Actinoid Contraction vs 4f Lanthanoid Contraction',
        statement:
          'Why is the actinoid contraction from element to element slightly GREATER than the lanthanoid contraction across the $4f$ series?',
        options: [
          '$5f$ orbitals have an even more diffuse radial distribution with an extra radial node, giving poorer shielding of nuclear charge than $4f$ orbitals',
          '$5f$ electrons repel outer $7s$ electrons more strongly than $4f$ electrons repel $6s$',
          'Actinoids are non-metallic across the entire series',
          'Thorium has no $6d$ electrons',
        ],
        correctIndex: 0,
        explanation:
          'Shielding effectiveness falls in the order $s > p > d > 4f > 5f$, so each proton added across $\\text{Th} \\to \\text{Lr}$ produces a steeper increase in $Z_{\\text{eff}}$ and stronger contraction.',
      },
      {
        id: 'cdf-36',
        category: 'challenger',
        topic: 'KMnO4 Industrial Synthesis (Pyrolusite Fusion)',
        statement:
          'In the commercial preparation of $\\text{KMnO}_4$ from pyrolusite ore ($\\text{MnO}_2$), the ore is fused with $\\text{KOH}$ and $\\text{O}_2$ (or $\\text{KNO}_3$) to form dark green $\\text{K}_2\\text{MnO}_4$, which is then acidified or electrolytically oxidized. What happens if $\\text{CO}_2$ is bubbled through neutral/acidic $\\text{K}_2\\text{MnO}_4$ solution?',
        options: [
          '$3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\to 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$ ($\\frac{2}{3}$ converted to permanganate by disproportionation)',
          '$\\text{K}_2\\text{MnO}_4$ reduces completely to $\\text{Mn}^{2+}$',
          'Carbonate precipitates $\\text{K}_2\\text{CO}_3$ without any Mn oxidation-state change',
          '$\\text{Mn}_2\\text{O}_7$ precipitates directly',
        ],
        correctIndex: 0,
        explanation:
          'Lowering pH with $\\text{CO}_2$ triggers disproportionation of $\\text{Mn(VI)}$ into $\\text{Mn(VII)}$ ($\\text{MnO}_4^-$) and $\\text{Mn(IV)}$ ($\\text{MnO}_2$) in a $2:1$ molar ratio.',
      },
      {
        id: 'cdf-37',
        category: 'challenger',
        topic: 'Highest Spin-Only vs Total Magnetic Moment in 4f Ions',
        statement:
          'Unlike $3d$ ions where orbital angular momentum is largely quenched by the ligand field ($\\mu_{\\text{eff}} \\approx \\sqrt{n(n+2)}$), trivalent lanthanoids ($\\text{Ln}^{3+}$) follow $\\mu = g_J\\sqrt{J(J+1)}\\text{ BM}$. Which lanthanoid ion has the LARGEST experimental magnetic moment ($\\approx 10.6\\text{ BM}$, well above $\\text{Gd}^{3+}$’s $7.94\\text{ BM}$)?',
        options: [
          '$\\text{Dy}^{3+}$ ($4f^9$) / $\\text{Ho}^{3+}$ ($4f^{10}$), because deeply buried $4f$ orbitals retain unquenched orbital angular momentum $L$',
          '$\\text{La}^{3+}$ ($4f^0$), due to empty $f$-shells',
          '$\\text{Lu}^{3+}$ ($4f^{14}$), due to $14$ paired electrons',
          '$\\text{Eu}^{3+}$ ($4f^6$), which obeys spin-only formula exactly ($6.93\\text{ BM}$)',
        ],
        correctIndex: 0,
        explanation:
          'For $\\text{Gd}^{3+}$ ($4f^7$), $L = 0$ so $\\mu \\approx 7.94\\text{ BM}$. In the second half ($4f^{8\\text{–}13}$), $J = L + S$ couples spin and unquenched orbital moments constructively, peaking at $\\text{Dy}^{3+}$ and $\\text{Ho}^{3+}$ ($\\sim 10.6\\text{ BM}$).',
      },
      {
        id: 'cdf-38',
        category: 'challenger',
        topic: 'Manganese Oxide Thermal & Acid-Base Series',
        statement:
          'Contrast the structures and properties of $\\text{MnO}$ and $\\text{Mn}_2\\text{O}_7$:',
        options: [
          '$\\text{MnO}$ is an ionic, basic solid ($\\text{NaCl}$ lattice), whereas $\\text{Mn}_2\\text{O}_7$ is a volatile, strongly acidic covalent green oil composed of two corner-sharing $\\text{MnO}_4$ tetrahedra',
          '$\\text{Mn}_2\\text{O}_7$ is strongly basic and melts above $2000^\\circ\\text{C}$',
          'Both $\\text{MnO}$ and $\\text{Mn}_2\\text{O}_7$ are polymeric covalent networks',
          '$\\text{MnO}$ dissolves in water to form permanganic acid $\\text{HMnO}_4$',
        ],
        correctIndex: 0,
        explanation:
          'High polarizing power of $\\text{Mn}^{7+}$ makes $\\text{Mn}_2\\text{O}_7$ covalent ($\\text{O}_3\\text{Mn–O–MnO}_3$), dissolving in water to give strong acid $\\text{HMnO}_4$ (and exploding easily upon warming).',
      },
      {
        id: 'cdf-39',
        category: 'challenger',
        topic: 'Uranyl Ion [UO2]2+ Geometry & Actinoid Bonding',
        statement:
          'What is the oxidation state of Uranium and geometry of the uranyl cation $[\\text{UO}_2]^{2+}$ commonly encountered in aqueous actinoid chemistry?',
        options: [
          'Uranium $+6$; linear ($\\angle\\text{O–U–O} = 180^\\circ$) stabilized by $5f/6d\\text{–}2p$ multiple bonding',
          'Uranium $+4$; bent ($\\angle\\text{O–U–O} = 104^\\circ$)',
          'Uranium $+2$; bent',
          'Uranium $+5$; trigonal planar',
        ],
        correctIndex: 0,
        explanation:
          'Taking each oxo as $-2$, $\\text{U} = +2 - 2(-2) = +6$ ($[\\text{Rn}]5f^0$). Like $\\text{CO}_2$, $\\text{UO}_2^{2+}$ is strictly linear with short strong $\\text{U}\\equiv\\text{O}$ multiple bonds involving $\\text{U}\\ 5f$ and $6d$ orbitals.',
      },
      {
        id: 'cdf-40',
        category: 'challenger',
        topic: 'Stoichiometry of Acidic Dichromate with Sulfide & Sulfite',
        statement:
          'A solution contains $0.20\\text{ mol}$ of $\\text{Na}_2\\text{SO}_3$ and $0.10\\text{ mol}$ of $\\text{Na}_2\\text{S}$. How many moles of acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ are required to completely oxidize $\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}$ and $\\text{S}^{2-} \\to \\text{S}(s)$?',
        options: [
          '$0.05\\text{ mol}$',
          '$0.10\\text{ mol}$',
          '$0.15\\text{ mol}$',
          '$0.30\\text{ mol}$',
        ],
        correctIndex: 1,
        explanation:
          'Both $\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}$ ($+4 \\to +6$) and $\\text{S}^{2-} \\to \\text{S}$ ($-2 \\to 0$) lose $2$ electrons per mole: total equivalents $= 2(0.20) + 2(0.10) = 0.60\\text{ eq}$. Since $\\text{Cr}_2\\text{O}_7^{2-}$ has $n$-factor $= 6$, moles needed $= \\frac{0.60}{6} = 0.10\\text{ mol}$.',
      },
    ],
  },

  'chem-coord': {
    chapterLabel: 'Chapter 06',
    title: 'Coordination Compounds — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (16 Conceptual, 8 Numerical, 6 Official IAT PYQs, 10 Challengers) covering Werner’s theory, ligand denticity, IUPAC nomenclature, structural and stereoisomerism, VBT and CFT splitting/CFSE, magnetism, spectrochemical series, metal carbonyls, and applications.',
    storageKey: 'imp_q_chem_coord_v1',
    questions: [
      {
        id: 'cco-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'd–d Transitions & Coloured Complexes',
        statement:
          'Which of the following octahedral aqua complexes is expected to be coloured?',
        options: [
          '$[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+}$',
          '$[\\text{Zn}(\\text{H}_2\\text{O})_6]^{2+}$',
          '$[\\text{Ni}(\\text{H}_2\\text{O})_6]^{2+}$',
          '$[\\text{Mg}(\\text{H}_2\\text{O})_6]^{2+}$',
        ],
        correctIndex: 2,
        explanation:
          '$\\text{Ni}^{2+}$ ($3d^8$) has incompletely filled $d$ orbitals ($t_{2g}^6 e_g^2$) allowing $d\\text{–}d$ electronic transitions, imparting green colour. $\\text{Al}^{3+}, \\text{Mg}^{2+}$ ($p^6$) and $\\text{Zn}^{2+}$ ($d^{10}$) lack partially filled $d$ subshells and are colourless.',
      },
      {
        id: 'cco-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Geometrical Isomerism in [Mabcd] Square Planar Complexes',
        statement:
          'How many geometrical isomers are possible for the square planar complex $[\\text{Pd}(\\text{py})(\\text{Cl})(\\text{Br})(\\text{NH}_3)]$?',
        options: [
          '$2$',
          '$4$',
          '$5$',
          '$3$',
        ],
        correctIndex: 3,
        explanation:
          'For an $[\\text{Mabcd}]$ square planar complex, fix one ligand (e.g., $\\text{py}$) and choose which of the remaining three ligands ($\\text{Cl}, \\text{Br}, \\text{NH}_3$) sits *trans* to it, yielding exactly $3$ distinct geometrical isomers.',
      },
      {
        id: 'cco-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Crystal Field Splitting & Magnetism of Mn2+ Complexes',
        statement:
          'Which statement is INCORRECT regarding complexes of a divalent first-row transition metal ion with atomic number $Z = 25$ ($\\text{Mn}^{2+}$)?',
        options: [
          'A tetrahedral complex with weak-field ligands has spin-only magnetic moment $1.73\\text{ BM}$',
          'A tetrahedral complex with weak-field ligands has spin-only magnetic moment $5.92\\text{ BM}$',
          'An octahedral complex with strong-field ligands has spin-only magnetic moment $1.73\\text{ BM}$',
          'An octahedral complex with weak-field ligands has spin-only magnetic moment $5.92\\text{ BM}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{Mn}^{2+}$ ($3d^5$) in a weak-field tetrahedral complex ($e^2 t_2^3$) has $n = 5$ unpaired electrons ($\\mu = \\sqrt{35} \\approx 5.92\\text{ BM}$), NOT $1.73\\text{ BM}$. Only strong-field octahedral $\\text{Mn}^{2+}$ ($t_{2g}^5 e_g^0$) has $n = 1$ ($\\mu = 1.73\\text{ BM}$).',
      },
      {
        id: 'cco-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Diamagnetism of Tetracarbonylnickel(0)',
        statement:
          'The tetrahedral complex $\\text{Ni(CO)}_4$ is diamagnetic primarily because:',
        options: [
          'Free neutral $\\text{Ni}$ atoms already have completely filled $3d^{10}$ orbitals',
          'It has a square planar geometry',
          '$\\text{CO}$ is a strong-field ligand that forces pairing of the $4s^2$ electrons into the $3d$ subshell ($3d^{10}$)',
          'Nickel has oxidation state $+4$ in $\\text{Ni(CO)}_4$',
        ],
        correctIndex: 2,
        explanation:
          'Free $\\text{Ni}(0)$ is $[\\text{Ar}]3d^8 4s^2$ (paramagnetic). Under the strong-field $\\text{CO}$ ligands, the valence electrons pair completely into $[\\text{Ar}]3d^{10}$, freeing the empty $4s$ and $4p$ orbitals for $sp^3$ coordination and leaving $0$ unpaired electrons.',
      },
      {
        id: 'cco-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Low-Spin Magnetic Moment Near 2 BM',
        statement:
          'Which of the following coordination compounds exhibits a spin-only magnetic moment closest to $2\\text{ BM}$: $[\\text{Fe(H}_2\\text{O)}_6](\\text{NO}_3)_2$, $\\text{K}_2[\\text{MnCl}_4]$, $\\text{K}_4[\\text{Mn(CN)}_6]$, and $[\\text{Ni(CO)}_4]$?',
        options: [
          'Only $\\text{K}_4[\\text{Mn(CN)}_6]$',
          '$\\text{K}_2[\\text{MnCl}_4]$ and $\\text{K}_4[\\text{Mn(CN)}_6]$',
          '$[\\text{Fe(H}_2\\text{O)}_6](\\text{NO}_3)_2$ and $\\text{K}_2[\\text{MnCl}_4]$',
          '$\\text{K}_4[\\text{Mn(CN)}_6]$ and $[\\text{Ni(CO)}_4]$',
        ],
        correctIndex: 0,
        explanation:
          'In $\\text{K}_4[\\text{Mn(CN)}_6]$, low-spin $\\text{Mn}^{2+}$ ($t_{2g}^5 e_g^0$) has $n = 1$ unpaired electron ($\\mu = \\sqrt{3} = 1.73\\text{ BM} \\approx 2\\text{ BM}$). The others have $n = 4$ ($4.90\\text{ BM}$), $n = 5$ ($5.92\\text{ BM}$), and $n = 0$ ($0\\text{ BM}$).',
      },
      {
        id: 'cco-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Spectrochemical Series & Complementary Colours of Co(III) Complexes',
        statement:
          'The following $\\text{Co(III)}$ octahedral complexes absorb in the visible/UV region: $[\\text{CoCl(NH}_3)_5]^{2+}$, $[\\text{Co(H}_2\\text{O)(NH}_3)_5]^{3+}$, $[\\text{Co(NH}_3)_6]^{3+}$, and $[\\text{Co(CN)}_6]^{3-}$. Which one appears VIOLET in colour?',
        options: [
          '$[\\text{CoCl(NH}_3)_5]^{2+}$',
          '$[\\text{Co(H}_2\\text{O)(NH}_3)_5]^{3+}$',
          '$[\\text{Co(NH}_3)_6]^{3+}$',
          '$[\\text{Co(CN)}_6]^{3-}$',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$ in the spectrochemical series, $[\\text{CoCl(NH}_3)_5]^{2+}$ has the smallest $\\Delta_o$ and absorbs the longest-wavelength light (yellow, $\\approx 535\\text{ nm}$), transmitting its complementary colour **violet** ($[\\text{Co(H}_2\\text{O)(NH}_3)_5]^{3+}$ absorbs green $\\to$ red; $[\\text{Co(NH}_3)_6]^{3+}$ absorbs blue $\\to$ yellow-orange; $[\\text{Co(CN)}_6]^{3-}$ absorbs UV $\\to$ pale yellow).',
      },
      {
        id: 'cco-7',
        category: 'conceptual',
        topic: 'Double Salts vs Coordination Complexes',
        statement:
          'How does Mohr’s salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$) differ chemically from potassium ferrocyanide ($\\text{K}_4[\\text{Fe(CN)}_6]$) when dissolved in water?',
        options: [
          'Mohr’s salt dissociates completely into simple $\\text{Fe}^{2+}, \\text{NH}_4^+, \\text{SO}_4^{2-}$ ions, whereas $\\text{K}_4[\\text{Fe(CN)}_6]$ retains the intact complex ion $[\\text{Fe(CN)}_6]^{4-}$ (giving negative tests for free $\\text{Fe}^{2+}$ and $\\text{CN}^-$)',
          'Both dissociate completely into individual simple ions in dilute solution',
          'Mohr’s salt retains $[\\text{Fe(SO}_4)_2]^{2-}$ intact while ferrocyanide liberates free $\\text{CN}^-$',
          'Neither conducts electricity in aqueous solution',
        ],
        correctIndex: 0,
        explanation:
          'Double salts exist only in the solid lattice and ionize completely in water, whereas coordination complexes preserve their covalent/coordinate inner sphere ($[\\text{M}L_n]$) in solution.',
      },
      {
        id: 'cco-8',
        category: 'conceptual',
        topic: 'Werner’s Primary and Secondary Valencies',
        statement:
          'According to Werner’s coordination theory, which statement accurately describes primary versus secondary valencies?',
        options: [
          'Primary valencies are ionizable (satisfied by anions, equal to oxidation state) and non-directional; secondary valencies are non-ionizable (equal to coordination number) and directional (fixing geometry)',
          'Primary valencies fix the coordination number and geometry',
          'Secondary valencies are ionizable in aqueous solution',
          'Both primary and secondary valencies are strictly non-directional',
        ],
        correctIndex: 0,
        explanation:
          'Werner showed that ionizable counter-ions satisfy the primary valency (oxidation state), whereas ligands directly inside the coordination sphere satisfy the directional secondary valency (CN and polyhedral geometry).',
      },
      {
        id: 'cco-9',
        category: 'conceptual',
        topic: 'Ligand Classification & Chelate Effect',
        statement:
          'Identify the denticity of $\\text{EDTA}^{4-}$ and explain why $[\\text{Ni(en)}_3]^{2+}$ is thermodynamically far more stable than $[\\text{Ni(NH}_3)_6]^{2+}$:',
        options: [
          'Hexadentate; replacing $6$ monodentate $\\text{NH}_3$ ligands by $3$ bidentate $\\text{en}$ ligands increases the number of independent solute particles ($\\Delta S^\\circ > 0$, chelate effect)',
          'Tetradentate; $\\text{en}$ is a much weaker base than $\\text{NH}_3$',
          'Hexadentate; chelation makes $\\Delta S^\\circ$ strongly negative',
          'Bidentate; $\\text{en}$ cannot form $5$-membered rings',
        ],
        correctIndex: 0,
        explanation:
          'Replacing $6$ $\\text{NH}_3$ molecules with $3$ $\\text{en}$ molecules ($[\\text{Ni(NH}_3)_6]^{2+} + 3\\text{en} \\rightleftharpoons [\\text{Ni(en)}_3]^{2+} + 6\\text{NH}_3$) releases $3$ net molecules ($\\Delta S^\\circ \\gg 0$), strongly driving $\\Delta G^\\circ < 0$ (chelate effect). $\\text{EDTA}^{4-}$ uses $2\\text{ N} + 4\\text{ O} = 6$ donor atoms.',
      },
      {
        id: 'cco-10',
        category: 'conceptual',
        topic: 'Ambidentate Ligands & Linkage Isomerism',
        statement:
          'Which pair consists of two ambidentate ligands capable of causing linkage isomerism?',
        options: [
          '$\\text{NO}_2^-$ ($\\text{–NO}_2$ vs $\\text{–ONO}$) and $\\text{SCN}^-$ ($\\text{–SCN}$ vs $\\text{–NCS}$)',
          '$\\text{NH}_3$ and $\\text{H}_2\\text{O}$',
          '$\\text{C}_2\\text{O}_4^{2-}$ and $\\text{en}$',
          '$\\text{Cl}^-$ and $\\text{F}^-$',
        ],
        correctIndex: 0,
        explanation:
          'Ambidentate ligands are unidentate ligands containing two alternative donor atoms ($\\text{NO}_2^-/\\text{ONO}^-$, $\\text{SCN}^-/\\text{NCS}^-$, $\\text{CN}^-/\\text{NC}^-$), binding through only one atom at a time.',
      },
      {
        id: 'cco-11',
        category: 'conceptual',
        topic: 'IUPAC Nomenclature of Coordination Compounds',
        statement:
          'What is the correct IUPAC name of $\\text{K}_3[\\text{Al}(\\text{C}_2\\text{O}_4)_3]$ and $[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}(\\text{NO}_2)]$, respectively?',
        options: [
          'Potassium trioxalatoaluminate(III) and diamminedichloridoplatinum(II)',
          'Potassium trioxalatoaluminate(III) and diamminechloridonitrito-N-platinum(II)',
          'Tripotassium trioxalatoaluminium(III) and chloridodiamminenitroplatinum(IV)',
          'Potassium tris(oxalato)aluminate(II) and diamminechloridonitrito-N-platinate(II)',
        ],
        correctIndex: 1,
        explanation:
          'For anionic $[\\text{Al}(\\text{C}_2\\text{O}_4)_3]^{3-}$, the metal takes `-ate` without a prefix on potassium: potassium trioxalatoaluminate(III). For neutral $[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}(\\text{NO}_2)]$, ligands are alphabetized (`ammine`, `chlorido`, `nitrito-N`) and $\\text{Pt}$ is $+2$: diamminechloridonitrito-N-platinum(II).',
      },
      {
        id: 'cco-12',
        category: 'conceptual',
        topic: 'Hydrate (Solvate) & Ionization Isomerism',
        statement:
          'The three crystalline hydrates of formula $\\text{CrCl}_3 \\cdot 6\\text{H}_2\\text{O}$ are violet $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$, pale green $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$, and dark green $[\\text{Cr(H}_2\\text{O)}_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}$. This relationship exemplifies:',
        options: [
          'Coordination isomerism',
          'Solvate (hydrate) isomerism',
          'Linkage isomerism',
          'Optical isomerism',
        ],
        correctIndex: 1,
        explanation:
          'Solvate (hydrate) isomers differ in how many solvent ($\\text{H}_2\\text{O}$) molecules sit coordinated inside the inner sphere versus free as lattice water of crystallization outside.',
      },
      {
        id: 'cco-13',
        category: 'conceptual',
        topic: 'Facial (fac) and Meridional (mer) Isomerism',
        statement:
          'Which coordination formula exhibits *fac*–*mer* (facial–meridional) geometrical isomerism?',
        options: [
          '$[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$ ($[\\text{MA}_3\\text{B}_3]$)',
          '$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ ($[\\text{MA}_4\\text{B}_2]$)',
          '$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ ($[\\text{MA}_2\\text{B}_2]$)',
          '$[\\text{Co(en)}_3]^{3+}$ ($[\\text{M(AA)}_3]$)',
        ],
        correctIndex: 0,
        explanation:
          'Octahedral $[\\text{MA}_3\\text{B}_3]$ exists as a facial (*fac*) isomer (three A ligands on one triangular octahedron face) and a meridional (*mer*) isomer (three A ligands spanning a meridian plane through the metal).',
      },
      {
        id: 'cco-14',
        category: 'conceptual',
        topic: 'Optical Isomerism & Chirality in Octahedral Complexes',
        statement:
          'Which of the following octahedral complexes is OPTICALLY ACTIVE (chiral, non-superimposable on its mirror image)?',
        options: [
          '*trans*-$[\\text{Co(en)}_2\\text{Cl}_2]^+$',
          '*cis*-$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$',
          '*cis*-$[\\text{Co(en)}_2\\text{Cl}_2]^+$',
          '*mer*-$[\\text{Co(NH}_3)_3\\text{Cl}_3]$',
        ],
        correctIndex: 2,
        explanation:
          '*cis*-$[\\text{M(AA)}_2\\text{X}_2]$ lacks any mirror plane or inversion center and exists as a pair of $d/l$ enantiomers, whereas *trans*-$[\\text{Co(en)}_2\\text{Cl}_2]^+$, both $[\\text{MA}_4\\text{B}_2]$ isomers, and *fac*/*mer* $[\\text{MA}_3\\text{B}_3]$ possess internal planes of symmetry.',
      },
      {
        id: 'cco-15',
        category: 'conceptual',
        topic: 'Inner-Orbital vs Outer-Orbital VBT Complexes',
        statement:
          'Both $[\\text{Co(NH}_3)_6]^{3+}$ and $[\\text{CoF}_6]^{3-}$ contain $\\text{Co}^{3+}$ ($d^6$). Compare their hybridization and magnetism:',
        options: [
          '$[\\text{Co(NH}_3)_6]^{3+}$ is $d^2sp^3$ (inner-orbital, diamagnetic); $[\\text{CoF}_6]^{3-}$ is $sp^3d^2$ (outer-orbital, paramagnetic with $4$ unpaired $e^-$)',
          'Both are $d^2sp^3$ and diamagnetic',
          '$[\\text{Co(NH}_3)_6]^{3+}$ is $sp^3d^2$ (paramagnetic); $[\\text{CoF}_6]^{3-}$ is $d^2sp^3$ (diamagnetic)',
          'Both are $sp^3d^2$ and paramagnetic with $4$ unpaired $e^-$',
        ],
        correctIndex: 0,
        explanation:
          'Strong-field $\\text{NH}_3$ pairs $\\text{Co}^{3+}$ $d^6$ into $t_{2g}^6 e_g^0$ ($0$ unpaired $e^-$, using inner $3d^2 4s 4p^3$), whereas weak-field $\\text{F}^-$ keeps $t_{2g}^4 e_g^2$ ($4$ unpaired $e^-$, using outer $4s 4p^3 4d^2$).',
      },
      {
        id: 'cco-16',
        category: 'conceptual',
        topic: 'Tetrahedral vs Octahedral Splitting Ratio (Δt vs Δo)',
        statement:
          'Why are tetrahedral transition-metal complexes (like $[\\text{CoCl}_4]^{2-}$) almost always high-spin rather than low-spin?',
        options: [
          'Because $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$ is much smaller than the pairing energy $P$ ($\\Delta_t < P$)',
          'Because $\\Delta_t = \\frac{9}{4}\\Delta_o$ always exceeds $P$',
          'Because $e$ orbitals point directly at the ligands in a tetrahedron',
          'Because tetrahedral complexes always have $d^{10}$ metal centers',
        ],
        correctIndex: 0,
        explanation:
          'With only $4$ ligands (ratio $2/3$) oriented between the $d$ orbitals ($2/3$), $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$, rarely exceeding pairing energy $P$.',
      },
      {
        id: 'cco-17',
        category: 'conceptual',
        topic: 'CFT Splitting in Octahedral Field ($t_{2g}$ vs $e_g$)',
        statement:
          'In an octahedral crystal field (ligands along $\\pm x, \\pm y, \\pm z$), why do the $d_{x^2-y^2}$ and $d_{z^2}$ ($e_g$) orbitals rise in energy ($+0.6\\Delta_o$) while $d_{xy}, d_{yz}, d_{xz}$ ($t_{2g}$) drop ($-0.4\\Delta_o$)?',
        options: [
          'The $e_g$ lobes point directly along the coordinate axes toward the negatively charged ligands, experiencing greater electrostatic repulsion than the $t_{2g}$ lobes lying between the axes',
          'The $t_{2g}$ orbitals form $\\sigma$ bonds along the axes',
          '$e_g$ orbitals hold $6$ electrons whereas $t_{2g}$ holds $4$',
          'Barycenter conservation forbids any energy lowering',
        ],
        correctIndex: 0,
        explanation:
          'Direct head-on repulsion raises the two $e_g$ orbitals by $+\\frac{3}{5}\\Delta_o$ ($+0.6\\Delta_o$), while preserving the energy barycenter drops the three $t_{2g}$ orbitals by $-\\frac{2}{5}\\Delta_o$ ($-0.4\\Delta_o$): $2(+0.6) + 3(-0.4) = 0$.',
      },
      {
        id: 'cco-18',
        category: 'conceptual',
        topic: 'Synergic Bonding in Metal Carbonyls',
        statement:
          'Describe the two-way synergic bonding in metal carbonyls such as $\\text{Fe(CO)}_5$ and $\\text{Cr(CO)}_6$:',
        options: [
          'Ligand $\\to$ metal $\\sigma$-donation from carbon’s lone pair into vacant metal $d/sp$ hybrid orbitals, reinforced by metal $\\to$ ligand $\\pi$-backbonding from filled metal $d$ orbitals into vacant $\\pi^*_{\\text{CO}}$ antibonding orbitals',
          'Metal $\\to$ ligand $\\sigma$-donation from metal into carbon’s $1s$ core orbital',
          'Purely ionic attraction between $\\text{M}^{6+}$ and $\\text{CO}^-$',
          'Donation from oxygen’s lone pair without any $\\pi$ component',
        ],
        correctIndex: 0,
        explanation:
          'Synergic $\\sigma$-donation ($\\text{C}\\to\\text{M}$) and $\\pi$-backbonding ($d_\\pi\\to\\pi^*_{\\text{CO}}$) simultaneously strengthens the $\\text{M–C}$ bond while slightly weakening the $\\text{C–O}$ bond (lowering $\\nu_{\\text{CO}}$).',
      },
      {
        id: 'cco-19',
        category: 'conceptual',
        topic: 'Spectrochemical Series Ordering',
        statement:
          'Which sequence places ligands in strictly INCREASING order of crystal-field splitting strength $\\Delta_o$?',
        options: [
          '$\\text{I}^- < \\text{Br}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$',
          '$\\text{CO} < \\text{CN}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{F}^- < \\text{I}^-$',
          '$\\text{F}^- < \\text{Cl}^- < \\text{Br}^- < \\text{I}^- < \\text{NH}_3 < \\text{CN}^-$',
          '$\\text{H}_2\\text{O} < \\text{F}^- < \\text{NH}_3 < \\text{Cl}^- < \\text{CO}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\pi$-donor halides lie at the weak-field end ($\\text{I}^- < \\text{Br}^- < \\text{Cl}^- < \\text{F}^-$), $\\sigma$-only $\\text{H}_2\\text{O}, \\text{NH}_3, \\text{en}$ are intermediate-to-strong, and $\\pi$-acceptor ligands ($\\text{CN}^-, \\text{CO}$) produce the largest $\\Delta_o$.',
      },
      {
        id: 'cco-20',
        category: 'conceptual',
        topic: 'Limitations of Valence Bond Theory in Coordination Chemistry',
        statement:
          'Which phenomenon CANNOT be explained satisfactorily by Pauling’s Valence Bond Theory of coordination complexes?',
        options: [
          'Quantitative interpretation of visible absorption spectra (colours), temperature dependence of magnetic moments, and why inner- vs outer-orbital behavior switches with ligand strength',
          'Rough octahedral vs tetrahedral shapes of $6$- and $4$-coordinate complexes',
          'Zero unpaired electrons in $[\\text{Fe(CN)}_6]^{4-}$',
          'Four-coordinate square planar geometry in $[\\text{Ni(CN)}_4]^{2-}$',
        ],
        correctIndex: 0,
        explanation:
          'VBT uses ad-hoc assumptions for weak vs strong ligands and offers no energy-level splitting ($\\Delta_o$) to explain electronic $d\\text{–}d$ spectra, colour shifts, or distortion thermodynamics.',
      },
      {
        id: 'cco-21',
        category: 'conceptual',
        topic: 'Biological & Medicinal Coordination Complexes',
        statement:
          'Match the coordination/chelate metal ions to Chlorophyll, Haemoglobin, Vitamin $\\text{B}_{12}$ (cyanocobalamin), and the anticancer drug Cisplatin:',
        options: [
          '$\\text{Mg}^{2+}$, $\\text{Fe}^{2+}$, $\\text{Co}$ ($\\text{Co}^+/\\text{Co}^{3+}$), and *cis*-$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$',
          '$\\text{Fe}^{2+}$, $\\text{Mg}^{2+}$, $\\text{Ni}^{2+}$, and *trans*-$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$',
          '$\\text{Cu}^{2+}$, $\\text{Fe}^{3+}$, $\\text{Zn}^{2+}$, and $\\text{K}_4[\\text{Fe(CN)}_6]$',
          '$\\text{Mg}^{2+}$, $\\text{Co}^{2+}$, $\\text{Fe}^{2+}$, and $[\\text{Rh(PPh}_3)_3\\text{Cl}]$',
        ],
        correctIndex: 0,
        explanation:
          'Chlorophyll coordinates $\\text{Mg}$ in a chlorin ring; haemoglobin binds $\\text{Fe(II)}$ in heme; vitamin $\\text{B}_{12}$ contains Cobalt in a corrin ring; and the *cis* isomer of $[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ (unlike inactive *trans*) crosslinks DNA.',
      },
      {
        id: 'cco-22',
        category: 'conceptual',
        topic: 'Ionization vs Coordination Isomerism',
        statement:
          'Identify the respective types of structural isomerism shown by Pair I: $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ vs $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$, and Pair II: $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ vs $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$:',
        options: [
          'Pair I: Coordination isomerism; Pair II: Ionization isomerism',
          'Pair I: Ionization isomerism; Pair II: Coordination isomerism',
          'Pair I: Linkage isomerism; Pair II: Hydrate isomerism',
          'Both pairs exhibit geometrical isomerism',
        ],
        correctIndex: 1,
        explanation:
          'Pair I exchanges a counter-ion ($\\text{SO}_4^{2-}$ vs $\\text{Br}^-$) with a coordinated ligand, yielding different ions in solution (ionization isomerism). Pair II swaps ligands between cationic and anionic complex spheres (coordination isomerism).',
      },
      {
        id: 'cco-23',
        category: 'numerical',
        topic: 'Werner Conductance & AgCl Precipitation Stoichiometry',
        statement:
          'Treating $0.10\\text{ mol}$ of an octahedral cobalt complex of empirical formula $\\text{CoCl}_3 \\cdot 5\\text{NH}_3$ with excess aqueous $\\text{AgNO}_3$ precipitates $0.20\\text{ mol}$ of $\\text{AgCl}(s)$. What is the IUPAC formula of the complex, its number of ions per formula unit, and its secondary valency?',
        options: [
          '$[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$; $3$ ions; secondary valency $6$',
          '$[\\text{Co(NH}_3)_6]\\text{Cl}_3$; $4$ ions; secondary valency $6$',
          '$[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$; $2$ ions; secondary valency $5$',
          '$[\\text{Co(NH}_3)_5]\\text{Cl}_3$; $4$ ions; secondary valency $5$',
        ],
        correctIndex: 0,
        explanation:
          '$0.20\\text{ mol AgCl}$ per $0.10\\text{ mol}$ complex indicates $2$ ionizable $\\text{Cl}^-$ counter-ions outside the sphere, leaving $1\\text{ Cl}^-$ + $5\\text{ NH}_3$ inside ($[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$, $3$ ions total, $\\text{CN} = 6$).',
      },
      {
        id: 'cco-24',
        category: 'numerical',
        topic: 'Oxidation State & Coordination Number with Polydentate Ligands',
        statement:
          'Determine the oxidation state ($x$) and coordination number ($\\text{CN}$) of cobalt in $\\text{K}[\\text{Co(C}_2\\text{O}_4)_2(\\text{NH}_3)_2]$, respectively:',
        options: [
          '$x = +3,\\\\ \\\\text{CN} = 6$',
          '$x = +2,\\\\ \\\\text{CN} = 4$',
          '$x = +3,\\\\ \\\\text{CN} = 4$',
          '$x = +1,\\\\ \\\\text{CN} = 6$',
        ],
        correctIndex: 0,
        explanation:
          'Charge balance: $+1 + x + 2(-2) + 2(0) = 0 \\implies x = +3$. Since each oxalate ($\\text{C}_2\\text{O}_4^{2-}$) is bidentate and each $\\text{NH}_3$ is monodentate, $\\text{CN} = 2(2) + 2(1) = 6$.',
      },
      {
        id: 'cco-25',
        category: 'numerical',
        topic: 'Crystal Field Stabilization Energy (CFSE) Calculation',
        statement:
          'What is the Crystal Field Stabilization Energy (CFSE) of the low-spin octahedral ion $[\\text{Fe(CN)}_6]^{4-}$ ($d^6$) in terms of $\\Delta_o$ and pairing energy $P$ (measured relative to the $d^6$ free-ion spherical high-spin pairing count)?',
        options: [
          '$-0.4\\Delta_o$',
          '$-1.6\\Delta_o + P$',
          '$-2.4\\Delta_o + 2P$',
          '$-2.4\\Delta_o$',
        ],
        correctIndex: 2,
        keyFormula: '$\\text{CFSE} = (-0.4 n_{t_{2g}} + 0.6 n_{e_g})\\Delta_o + \\Delta n_{\\text{pairs}} P$',
        explanation:
          'Low-spin $d^6$ is $t_{2g}^6 e_g^0$, giving orbital energy $6(-0.4\\Delta_o) = -2.4\\Delta_o$. Free-ion high-spin $d^6$ has $1$ electron pair ($4$ unpaired), whereas $t_{2g}^6$ has $3$ pairs — an extra $2$ pairs, so $\\text{CFSE} = -2.4\\Delta_o + 2P$.',
      },
      {
        id: 'cco-26',
        category: 'numerical',
        topic: 'CFSE of High-Spin Octahedral d4 Ion',
        statement:
          'Calculate the CFSE (in units of $\\Delta_o$) of a high-spin octahedral $d^4$ complex such as $[\\text{Cr(H}_2\\text{O)}_6]^{2+}$ ($t_{2g}^3 e_g^1$):',
        options: [
          '$-0.4\\Delta_o$',
          '$-0.6\\Delta_o$',
          '$-1.2\\Delta_o$',
          '$0\\Delta_o$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{CFSE} = 3(-0.4\\Delta_o) + 1(+0.6\\Delta_o) = -1.2\\Delta_o + 0.6\\Delta_o = -0.6\\Delta_o$ (no extra pairing penalty vs free $d^4$).',
      },
      {
        id: 'cco-27',
        category: 'numerical',
        topic: 'Magnetic Moment Contrast: [FeF6]3- vs [Fe(CN)6]3-',
        statement:
          'Compare the spin-only magnetic moments of $[\\text{FeF}_6]^{3-}$ and $[\\text{Fe(CN)}_6]^{3-}$:',
        options: [
          '$5.92\\text{ BM}$ and $1.73\\text{ BM}$',
          '$4.90\\text{ BM}$ and $0\\text{ BM}$',
          '$5.92\\text{ BM}$ and $0\\text{ BM}$',
          '$1.73\\text{ BM}$ and $5.92\\text{ BM}$',
        ],
        correctIndex: 0,
        explanation:
          'Both contain $\\text{Fe}^{3+}$ ($3d^5$). Weak-field $\\text{F}^-$ leaves high-spin $t_{2g}^3 e_g^2$ ($n = 5 \\implies \\sqrt{35} = 5.92\\text{ BM}$), while strong-field $\\text{CN}^-$ pairs into $t_{2g}^5 e_g^0$ ($n = 1 \\implies \\sqrt{3} = 1.73\\text{ BM}$).',
      },
      {
        id: 'cco-28',
        category: 'numerical',
        topic: 'Crystal Field Splitting Energy Δo from Absorption Wavelength',
        statement:
          '$[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ absorbs visible light maximally at $\\lambda = 500\\text{ nm}$. Calculate $\\Delta_o$ in $\\text{kJ mol}^{-1}$ (take $h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$, $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$).',
        options: [
          '$119.7\\text{ kJ mol}^{-1}$',
          '$239.4\\text{ kJ mol}^{-1}$',
          '$398.0\\text{ kJ mol}^{-1}$',
          '$478.8\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\Delta_o = N_A \\frac{hc}{\\lambda} = \\frac{6.022 \\times 10^{23} \\times 6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{500 \\times 10^{-9} \\times 1000} \\approx 239.4\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cco-29',
        category: 'numerical',
        topic: 'Effective Atomic Number (EAN) of Metal Carbonyls',
        statement:
          'Compute the Effective Atomic Number (EAN) of $\\text{Cr}$ ($Z = 24$) in $\\text{Cr(CO)}_6$ and $\\text{Mn}$ ($Z = 25$) in dimeric $\\text{Mn}_2\\text{(CO)}_{10}$ (which has one $\\text{Mn–Mn}$ single bond):',
        options: [
          'Both have $\\text{EAN} = 36$ (Krypton configuration)',
          '$36$ and $35$, respectively',
          '$30$ and $36$, respectively',
          '$36$ and $38$, respectively',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{EAN} = Z - \\text{OS} + 2(\\text{CN}) + n_{\\text{M–M}}$',
        explanation:
          'In $\\text{Cr(CO)}_6$: $\\text{EAN} = 24 - 0 + 6(2) = 36$. In $\\text{Mn}_2\\text{(CO)}_{10}$, each $\\text{Mn}$ coordinates $5$ $\\text{CO}$s ($10\\,e^-$) plus $1\\,e^-$ from the $\\text{Mn–Mn}$ bond: $25 + 10 + 1 = 36$.',
      },
      {
        id: 'cco-30',
        category: 'numerical',
        topic: 'Total Stereoisomers of [Co(en)2Cl2]+',
        statement:
          'Taking BOTH geometrical and optical isomerism into account, how many total stereoisomers exist for the octahedral complex ion $[\\text{Co(en)}_2\\text{Cl}_2]^+$?',
        options: [
          '$2$',
          '$3$',
          '$4$',
          '$6$',
        ],
        correctIndex: 1,
        explanation:
          'Geometrically there are $2$ forms (*cis* and *trans*). *trans* has a plane/center of symmetry (achiral, $1$ isomer), while *cis* is chiral and resolves into $2$ enantiomers ($d$ and $l$). Total $= 1 + 2 = 3$ stereoisomers.',
      },
      {
        id: 'cco-31',
        category: 'challenger',
        topic: 'Complete Stereoisomer Enumeration for [MA2B2C2]',
        statement:
          'Consider the octahedral complex $[\\text{Pt}(\\text{NH}_3)_2(\\text{py})_2\\text{Cl}_2]^{2+}$ ($[\\text{MA}_2\\text{B}_2\\text{C}_2]$). How many geometrical isomers exist, and how many total stereoisomers (including optical enantiomers) exist?',
        options: [
          '$4$ geometrical; $5$ total stereoisomers',
          '$5$ geometrical; $6$ total stereoisomers',
          '$3$ geometrical; $4$ total stereoisomers',
          '$6$ geometrical; $8$ total stereoisomers',
        ],
        correctIndex: 1,
        explanation:
          'Listing the three *trans* ligand pairs gives $5$ distinct geometrical isomers: (1) $(\\text{AA})(\\text{BB})(\\text{CC})$, (2) $(\\text{AA})(\\text{BC})(\\text{BC})$, (3) $(\\text{BB})(\\text{AC})(\\text{AC})$, (4) $(\\text{CC})(\\text{AB})(\\text{AB})$, and (5) $(\\text{AB})(\\text{AC})(\\text{BC})$ (all-cis). Only the all-cis isomer (5) is chiral ($2$ enantiomers), giving $5 + 1 = 6$ total stereoisomers.',
      },
      {
        id: 'cco-32',
        category: 'challenger',
        topic: 'High-Spin vs Low-Spin Energetic Threshold (Δo vs P)',
        statement:
          'Using octahedral CFSE without neglecting pairing energies, what inequality between $\\Delta_o$ and pairing energy $P$ makes low-spin ($t_{2g}^6 e_g^0$) more stable than high-spin ($t_{2g}^4 e_g^2$) for an octahedral $d^6$ ion?',
        options: [
          '$\\Delta_o > P$',
          '$\\Delta_o > 2P$',
          '$\\Delta_o > \\frac{2}{3}P$',
          '$\\Delta_o > \\frac{1}{2}P$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{CFSE}_{\\text{HS}}(d^6) = -0.4\\Delta_o$ ($0$ extra pairs relative to free $d^6$) and $\\text{CFSE}_{\\text{LS}}(d^6) = -2.4\\Delta_o + 2P$. Requiring $\\text{CFSE}_{\\text{LS}} < \\text{CFSE}_{\\text{HS}}$ gives $-2.4\\Delta_o + 2P < -0.4\\Delta_o \\implies 2\\Delta_o > 2P \\implies \\Delta_o > P$ (compare $d^5$: $-2.0\\Delta_o + 2P < 0 \\implies \\Delta_o > P$, vs $d^4$: $\\Delta_o > P$!).',
      },
      {
        id: 'cco-33',
        category: 'challenger',
        topic: 'Infrared C–O Stretching Frequency in Isoelectronic Carbonyls',
        statement:
          'Arrange the three isoelectronic hexacarbonyl species $[\\text{V(CO)}_6]^-$, $\\text{Cr(CO)}_6$, and $[\\text{Mn(CO)}_6]^+$ in INCREASING order of $\\text{C–O}$ stretching frequency ($\\nu_{\\text{CO}}$) and DECREASING order of $\\text{C–O}$ bond length:',
        options: [
          '$[\\text{V(CO)}_6]^- < \\text{Cr(CO)}_6 < [\\text{Mn(CO)}_6]^+$ for $\\nu_{\\text{CO}}$ (and opposite for $\\text{C–O}$ bond length)',
          '$[\\text{Mn(CO)}_6]^+ < \\text{Cr(CO)}_6 < [\\text{V(CO)}_6]^-$ for $\\nu_{\\text{CO}}$',
          '$\\text{Cr(CO)}_6 < [\\text{V(CO)}_6]^- < [\\text{Mn(CO)}_6]^+$ for $\\nu_{\\text{CO}}$',
          'All three have identical $\\nu_{\\text{CO}}$ because all are $18$-electron $d^6$ species',
        ],
        correctIndex: 0,
        explanation:
          'Negative charge on $[\\text{V(CO)}_6]^-$ maximizes metal-to-$\\pi^*_{\\text{CO}}$ back-donation, weakening and lengthening $\\text{C–O}$ (lowest $\\nu_{\\text{CO}} \\approx 1860\\text{ cm}^{-1}$ vs $2000$ in $\\text{Cr(CO)}_6$ and $2090\\text{ cm}^{-1}$ in $[\\text{Mn(CO)}_6]^+$).',
      },
      {
        id: 'cco-34',
        category: 'challenger',
        topic: 'Geometry & Magnetism of Ni2+ Triad: [NiCl4]2-, [Ni(CN)4]2-, Ni(CO)4',
        statement:
          'Identify the respective geometries and unpaired electron counts ($n$) of $[\\text{NiCl}_4]^{2-}$, $[\\text{Ni(CN)}_4]^{2-}$, and $\\text{Ni(CO)}_4$:',
        options: [
          'Tetrahedral ($n=2$), square planar ($n=0$), tetrahedral ($n=0$)',
          'Square planar ($n=2$), tetrahedral ($n=0$), square planar ($n=0$)',
          'Both $[\\text{NiCl}_4]^{2-}$ and $\\text{Ni(CO)}_4$ are square planar ($n=0$)',
          'All three are tetrahedral with $n=2$',
        ],
        correctIndex: 0,
        explanation:
          'In $[\\text{NiCl}_4]^{2-}$, weak-field $\\text{Cl}^-$ leaves $\\text{Ni}^{2+}$ ($d^8$) high-spin $e^4 t_2^4$ tetrahedral ($n=2$). Strong-field $\\text{CN}^-$ pairs $\\text{Ni}^{2+}$ into $dsp^2$ square planar ($n=0$). $\\text{Ni(CO)}_4$ is $\\text{Ni}(0)\\ (3d^{10})$ $sp^3$ tetrahedral ($n=0$).',
      },
      {
        id: 'cco-35',
        category: 'challenger',
        topic: 'Chelate Stepwise Colour Shift in [Ni(H2O)6]2+ + en',
        statement:
          'When aqueous ethylenediamine ($\\text{en}$) is added stepwise to green $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$ ($1:1 \\to 2:1 \\to 3:1$ mole ratio), the solution turns pale blue $\\to$ blue/purple $\\to$ deep violet ($[\\text{Ni(en)}_3]^{2+}$). Why does the colour shift from green toward violet?',
        options: [
          'Because $\\text{en}$ is a stronger-field ligand than $\\text{H}_2\\text{O}$, $\\Delta_o$ increases stepwise, shifting the absorbed wavelength toward higher energy (shorter $\\lambda$, from red toward yellow-green), shifting the transmitted complementary colour from green to violet',
          '$\\text{en}$ reduces $\\text{Ni}^{2+}$ to $\\text{Ni}(0)$',
          'The coordination number drops from $6$ to $4$ upon adding $\\text{en}$',
          'Chelation decreases $\\Delta_o$, shifting absorption to infrared',
        ],
        correctIndex: 0,
        explanation:
          'Substituting stronger-field nitrogen donors increases $\\Delta_o$ smoothly across $[\\text{Ni(H}_2\\text{O)}_6]^{2+} < [\\text{Ni(H}_2\\text{O)}_4(\\text{en})]^{2+} < [\\text{Ni(H}_2\\text{O)}_2(\\text{en})_2]^{2+} < [\\text{Ni(en)}_3]^{2+}$, shifting absorbed $\\lambda$ downward and complementary colour green $\\to$ pale blue $\\to$ violet.',
      },
      {
        id: 'cco-36',
        category: 'challenger',
        topic: 'Jahn–Teller Distortion in Octahedral Cu(II) & Cr(II)',
        statement:
          'In $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$ ($d^9$, $t_{2g}^6 e_g^3$), two *trans* axial $\\text{Cu–O}$ bonds are noticeably longer than the four equatorial $\\text{Cu–O}$ bonds. Which mechanism causes this $z$-out elongation?',
        options: [
          'Jahn–Teller distortion: asymmetrically occupied degenerate $e_g$ orbitals ($\\text{d}_{z^2}^2 \\text{d}_{x^2-y^2}^1$) lift degeneracy by elongating along $z$, lowering total electronic energy',
          'Copper is $sp^3$-hybridized with two non-bonded waters',
          'Steric crowding between water hydrogens along the $x$-axis only',
          'Antiferromagnetic coupling between water protons',
        ],
        correctIndex: 0,
        explanation:
          'Any non-linear complex with an electronically degenerate ground state (especially strong in $e_g^1$ high-spin $d^4$ $\\text{Cr}^{2+}/\\text{Mn}^{3+}$ and $e_g^3$ $d^9$ $\\text{Cu}^{2+}$) distorts spontaneously to break degeneracy ($z$-out puts $2\\,e^-$ in stabilized $d_{z^2}$ and $1\\,e^-$ in raised $d_{x^2-y^2}$).',
      },
      {
        id: 'cco-37',
        category: 'challenger',
        topic: 'Optical Activity vs Meso Achirality in [M(AA)2B2] & [MA4B2]',
        statement:
          'Which statement correctly determines the chirality of $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ versus $[\\text{Co(ox)}_3]^{3-}$?',
        options: [
          'Both *cis*- and *trans*-$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ are achiral (neither shows optical isomerism), whereas $[\\text{Co(ox)}_3]^{3-}$ resolves into $d/l$ enantiomers',
          '*cis*-$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ is chiral and shows $d/l$ enantiomers',
          '$[\\text{Co(ox)}_3]^{3-}$ has a plane of symmetry and is achiral',
          'Only *trans*-$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ is chiral',
        ],
        correctIndex: 0,
        explanation:
          'In *cis*-$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$, the plane bisecting the $\\angle\\text{Cl–Co–Cl}$ angle (containing two $\\text{NH}_3$ ligands) is a mirror plane, making *cis*-$[\\text{MA}_4\\text{B}_2]$ strictly achiral (unlike chiral *cis*-$[\\text{M(AA)}_2\\text{B}_2]$ and $[\\text{M(AA)}_3]$).',
      },
      {
        id: 'cco-38',
        category: 'challenger',
        topic: 'Co2(CO)8 & Fe2(CO)9 Carbonyl Structures',
        statement:
          'Using the $18$-electron (EAN) rule for solid-state dinuclear carbonyls $\\text{Co}_2\\text{(CO)}_8$ ($\\text{Co}, Z = 27$) and $\\text{Fe}_2\\text{(CO)}_9$ ($\\text{Fe}, Z = 26$), how many metal–metal bonds and bridging $\\mu$-CO ligands exist in solid $\\text{Co}_2\\text{(CO)}_8$ and $\\text{Fe}_2\\text{(CO)}_9$, respectively?',
        options: [
          'One $\\text{M–M}$ bond in both; $2$ bridging $\\text{CO}$ in $\\text{Co}_2\\text{(CO)}_8$ and $3$ bridging $\\text{CO}$ in $\\text{Fe}_2\\text{(CO)}_9$',
          'Zero $\\text{M–M}$ bonds in $\\text{Co}_2\\text{(CO)}_8$; two $\\text{Fe–Fe}$ bonds in $\\text{Fe}_2\\text{(CO)}_9$',
          'Two $\\text{M–M}$ bonds in $\\text{Co}_2\\text{(CO)}_8$; zero bridging $\\text{CO}$ in $\\text{Fe}_2\\text{(CO)}_9$',
          'One $\\text{M–M}$ bond in both; zero bridging $\\text{CO}$ in both',
        ],
        correctIndex: 0,
        explanation:
          'Solid $\\text{Co}_2\\text{(CO)}_8$ has $6$ terminal $\\text{CO}$, $2$ $\\mu$-CO bridges (each donating $1\\,e^-$ per metal), and $1$ $\\text{Co–Co}$ bond: $27 + 6 + 2 + 1 = 36$. Solid $\\text{Fe}_2\\text{(CO)}_9$ has $6$ terminal $\\text{CO}$, $3$ $\\mu$-CO bridges, and $1$ $\\text{Fe–Fe}$ bond: $26 + 6 + 3 + 1 = 36$.',
      },
      {
        id: 'cco-39',
        category: 'challenger',
        topic: 'Isomerism & Chiral Unsymmetrical Bidentate Chelate [Pt(gly)2]',
        statement:
          'The glycinate ion ($\\text{gly}^- = \\text{H}_2\\text{N–CH}_2\\text{–COO}^-$) is an unsymmetrical bidentate ligand ($AB^-$). What stereoisomerism does neutral square-planar $[\\text{Pt(gly)}_2]$ exhibit?',
        options: [
          'Geometrical isomerism (*cis* and *trans* with respect to $\\text{N}$ and $\\text{O}$ donors), $2$ isomers total (both achiral because planar)',
          'Optical isomerism only ($d$ and $l$ pairs)',
          'Both geometrical and optical ($3$ isomers total)',
          'No stereoisomerism ($1$ isomer)',
        ],
        correctIndex: 0,
        explanation:
          'Square-planar $[\\text{M(AB)}_2]$ is flat (the molecular plane itself is a $\\sigma_h$ mirror plane $\\implies$ zero optical activity) and gives *cis* (both $\\text{N}$s adjacent) and *trans* (both $\\text{N}$s opposite) geometrical isomers.',
      },
      {
        id: 'cco-40',
        category: 'challenger',
        topic: 'Comparison of Magnetic Moments in Free vs Chelated 3d Ions',
        statement:
          'Among $[\\text{Cr(NH}_3)_6]^{3+}$, $[\\text{MnCl}_6]^{4-}$, $[\\text{CoF}_6]^{3-}$, and $[\\text{Fe(CN)}_6]^{4-}$, rank them in DECREASING order of spin-only magnetic moment $\\mu$:',
        options: [
          '$[\\text{MnCl}_6]^{4-} > [\\text{CoF}_6]^{3-} > [\\text{Cr(NH}_3)_6]^{3+} > [\\text{Fe(CN)}_6]^{4-}$ ($5 > 4 > 3 > 0$ unpaired $e^-$)',
          '$[\\text{CoF}_6]^{3-} > [\\text{MnCl}_6]^{4-} > [\\text{Fe(CN)}_6]^{4-} > [\\text{Cr(NH}_3)_6]^{3+}$',
          '$[\\text{MnCl}_6]^{4-} > [\\text{Fe(CN)}_6]^{4-} > [\\text{Cr(NH}_3)_6]^{3+} > [\\text{CoF}_6]^{3-}$',
          '$[\\text{Cr(NH}_3)_6]^{3+} > [\\text{MnCl}_6]^{4-} > [\\text{CoF}_6]^{3-} > [\\text{Fe(CN)}_6]^{4-}$',
        ],
        correctIndex: 0,
        explanation:
          '$[\\text{MnCl}_6]^{4-}$ ($\\text{Mn}^{2+}, d^5$ high-spin $\\implies n=5$), $[\\text{CoF}_6]^{3-}$ ($\\text{Co}^{3+}, d^6$ high-spin $\\implies n=4$), $[\\text{Cr(NH}_3)_6]^{3+}$ ($\\text{Cr}^{3+}, d^3 \\implies n=3$), and $[\\text{Fe(CN)}_6]^{4-}$ ($\\text{Fe}^{2+}, d^6$ low-spin $\\implies n=0$).',
      },
    ],
  },

  'chem-thermo': {
    chapterLabel: 'Chapter 07',
    title: 'Thermodynamics — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (15 Conceptual, 11 Numerical, 4 Official IAT PYQs, 10 Challengers) covering thermodynamic terms and First Law work/heat, calorimetry (ΔU vs ΔH), Hess’s law and bond/reaction enthalpies, entropy and spontaneity, and Gibbs free energy with equilibrium.',
    storageKey: 'imp_q_chem_thermo_v1',
    questions: [
      {
        id: 'cth-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Magnitude of Work Across Ideal Gas Processes',
        statement:
          'An ideal gas undergoes four processes from the same initial state $(P_1, V_1)$ to the same final volume $V_2 > V_1$: reversible isothermal expansion ($W_i$), reversible adiabatic expansion ($W_a$), constant-pressure expansion ($W_p$), and free expansion ($W_f$). Which order correctly ranks the magnitudes of work done?',
        options: [
          '$W_i > W_p > W_a > W_f$',
          '$W_p > W_i > W_a > W_f$',
          '$W_i > W_p > W_f > W_a$',
          '$W_p > W_a > W_i > W_f$',
        ],
        correctIndex: 1,
        explanation:
          'Magnitude of expansion work equals the area under the $P\\text{–}V$ curve from $V_1$ to $V_2$: constant $P_1$ sits highest ($W_p = P_1\\Delta V$), followed by $P \\propto V^{-1}$ (isothermal $W_i$), then steeper cooling $P \\propto V^{-\\gamma}$ (adiabatic $W_a$), and finally $W_f = 0$ against vacuum.',
      },
      {
        id: 'cth-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Enthalpy of Neutralization of Strong Acid & Base',
        statement:
          'The enthalpy of neutralization for $\\text{NaOH}(aq) + \\text{HCl}(aq) \\to \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)$ is $-57.1\\text{ kJ mol}^{-1}$. Which process is primarily responsible for the heat released?',
        options: [
          '$\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$',
          '$\\text{NaCl}(aq) \\to \\text{Na}^+(aq) + \\text{Cl}^-(aq)$',
          '$\\text{Na}^+(aq) + \\text{Cl}^-(aq) \\to \\text{NaCl}(aq)$',
          '$\\text{NaOH}(aq) \\to \\text{Na}^+(aq) + \\text{OH}^-(aq)$',
        ],
        correctIndex: 0,
        explanation:
          'Strong acids and strong bases are already completely dissociated in dilute aqueous solution, so every strong-acid/strong-base neutralization shares the identical net ionic step $\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$.',
      },
      {
        id: 'cth-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Enthalpy of Atomization vs Mean Bond Enthalpy',
        statement:
          'Consider the reaction $\\text{CH}_4(g) \\to \\text{C}(g) + 4\\text{H}(g)$ with $\\Delta_a H^\\circ = 1665\\text{ kJ mol}^{-1}$. Which statement is FALSE?',
        options: [
          '$\\Delta_a H^\\circ$ equals the mean bond enthalpy of a $\\text{C–H}$ bond',
          'All four $\\text{C–H}$ bonds in $\\text{CH}_4$ are identical in bond length and symmetry',
          'The energies required to break individual $\\text{C–H}$ bonds sequentially ($\\text{CH}_4 \\to \\text{CH}_3 \\to \\text{CH}_2 \\to \\text{CH} \\to \\text{C}$) differ from one another',
          'Mean $\\text{C–H}$ bond enthalpies vary slightly from one compound to another',
        ],
        correctIndex: 0,
        explanation:
          '$1665\\text{ kJ mol}^{-1}$ is the total enthalpy of atomization breaking ALL four $\\text{C–H}$ bonds; the mean $\\text{C–H}$ bond enthalpy is $\\frac{1665}{4} = 416.25\\text{ kJ mol}^{-1}$, not $\\Delta_a H^\\circ$ itself.',
      },
      {
        id: 'cth-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Gibbs Free Energy Criterion Across All Temperatures',
        statement:
          'Consider an exothermic reaction: $2\\text{A}(s) \\rightleftharpoons \\text{B}(s) + \\text{C}(g) + \\text{D}(g)$. Which statement correctly describes its spontaneity (forward direction at standard state)?',
        options: [
          'Spontaneous at all temperatures',
          'Spontaneous only at very high temperatures',
          'Spontaneous only at very low temperatures',
          'Non-spontaneous at all temperatures',
        ],
        correctIndex: 0,
        explanation:
          'Exothermic means $\\Delta H < 0$, and producing $2\\text{ mol}$ of gas from solids means $\\Delta S > 0$. Therefore $\\Delta G = \\Delta H - T\\Delta S < 0$ at every temperature $T > 0\\text{ K}$.',
      },
      {
        id: 'cth-5',
        category: 'conceptual',
        topic: 'Intensive vs Extensive Thermodynamic Properties',
        statement:
          'Which group consists EXCLUSIVELY of intensive properties (independent of system mass/size)?',
        options: [
          'Temperature, pressure, density, molar heat capacity ($C_{P,m}$), and standard electrode potential ($E^\\circ$)',
          'Internal energy ($U$), enthalpy ($H$), entropy ($S$), and Gibbs energy ($G$)',
          'Molarity, volume, mass, and heat capacity ($C_P$)',
          'Density, molar volume ($V_m$), enthalpy ($H$), and refractive index',
        ],
        correctIndex: 0,
        explanation:
          'Ratio of two extensive quantities is intensive ($\\rho = m/V$, $C_{P,m} = C_P/n$, $M$), and $T, P, E^\\circ, \\text{pH}$ do not scale when a system is subdivided.',
      },
      {
        id: 'cth-6',
        category: 'conceptual',
        topic: 'State Functions vs Path Functions',
        statement:
          'When an ideal gas is taken from state $(P_1, V_1, T_1)$ to $(P_2, V_2, T_2)$ first reversibly and second irreversibly along a different path, which quantities MUST be identical for both paths?',
        options: [
          '$q$ and $w$',
          '$\\Delta U,\\ \\Delta H,\\ \\Delta S_{\\text{sys}}$, and $\\Delta G$',
          '$\\Delta S_{\\text{surr}}$ and $\\Delta S_{\\text{univ}}$',
          'Heat $q$ and entropy of surroundings $\\Delta S_{\\text{surr}}$',
        ],
        correctIndex: 1,
        explanation:
          '$U, H, S_{\\text{sys}}, G$ are state functions depending solely on initial and final states of the system, whereas $q, w$, and $\\Delta S_{\\text{surr}} = -q/T_{\\text{surr}}$ depend on the path.',
      },
      {
        id: 'cth-7',
        category: 'conceptual',
        topic: 'Calorimetry: Bomb Calorimeter ($q_V$) vs Coffee-Cup ($q_P$)',
        statement:
          'In a rigid steel bomb calorimeter, why does the measured heat equal $\\Delta U$ rather than $\\Delta H$, and how is $\\Delta H$ then obtained for a reaction at temperature $T$?',
        options: [
          'Constant volume keeps $w = -P\\Delta V = 0$, so $q_V = \\Delta U$; then $\\Delta H = \\Delta U + \\Delta n_g RT$',
          'Constant volume ensures $q_V = \\Delta H$; then $\\Delta U = \\Delta H + \\Delta n_g RT$',
          'A bomb calorimeter operates at constant $P$, measuring $\\Delta H$ directly',
          'For all combustion reactions, $\\Delta H = \\Delta U$ identically',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta H = \\Delta U + \\Delta n_g R T$',
        explanation:
          'By the First Law at constant volume ($dV = 0 \\implies w = 0$), $\\Delta U = q_V$. Using $H = U + PV$ for gaseous stoichiometry gives $\\Delta H = \\Delta U + \\Delta n_g RT$ (where $\\Delta n_g = n_{\\text{gas, prod}} - n_{\\text{gas, react}}$).',
      },
      {
        id: 'cth-8',
        category: 'conceptual',
        topic: 'Standard Enthalpy of Formation Reference States',
        statement:
          'By IUPAC convention, which species has standard enthalpy of formation $\\Delta_f H^\\circ = 0$ at $298\\text{ K}$ and $1\\text{ bar}$?',
        options: [
          '$\\text{C}(\\text{diamond}),\\ \\text{S}_8(\\text{monoclinic}),\\ \\text{Br}_2(g),\\ \\text{P}_4(\\text{red})$',
          '$\\text{C}(\\text{graphite}),\\ \\text{S}_8(\\text{rhombic}),\\ \\text{Br}_2(l),\\ \\text{P}_4(\\text{white})$',
          '$\\text{O}_3(g),\\ \\text{H}_2\\text{O}(l),\\ \\text{I}_2(g),\\ \\text{C}(\\text{graphite})$',
          '$\\text{CO}_2(g),\\ \\text{N}_2(g),\\ \\text{Br}_2(l),\\ \\text{Hg}(s)$',
        ],
        correctIndex: 1,
        explanation:
          '$\\Delta_f H^\\circ = 0$ only for elements in their standard reference states at $298\\text{ K}, 1\\text{ bar}$: C(graphite), $\\text{S}_8$(rhombic), $\\text{Br}_2(l)$, $\\text{I}_2(s)$, $\\text{Hg}(l)$, $\\text{H}_2(g)$, $\\text{O}_2(g)$, and white phosphorus ($\\text{P}_4(\\text{white})$ by traditional NIST/NCERT convention).',
      },
      {
        id: 'cth-9',
        category: 'conceptual',
        topic: 'Spontaneity Signs: All Four ($\\Delta H, \\Delta S$) Quadrants',
        statement:
          'Under which sign combination of $(\\Delta H, \\Delta S)$ is a chemical reaction non-spontaneous at low temperatures and becomes spontaneous ONLY above a crossover temperature $T > \\dfrac{\\Delta H}{\\Delta S}$?',
        options: [
          '$\\Delta H < 0$ and $\\Delta S > 0$',
          '$\\Delta H > 0$ and $\\Delta S < 0$',
          '$\\Delta H > 0$ and $\\Delta S > 0$ (endothermic, entropy-driven)',
          '$\\Delta H < 0$ and $\\Delta S < 0$ (exothermic, enthalpy-driven)',
        ],
        correctIndex: 2,
        explanation:
          'When both $\\Delta H > 0$ and $\\Delta S > 0$ (e.g., $\\text{CaCO}_3$ decomposition or melting/vaporization), $\\Delta G = \\Delta H - T\\Delta S$ turns negative only when $T > \\Delta H/\\Delta S$.',
      },
      {
        id: 'cth-10',
        category: 'conceptual',
        topic: 'Third Law of Thermodynamics',
        statement:
          'What does the Third Law of Thermodynamics assert?',
        options: [
          'Total energy of the universe is conserved in all processes',
          'The entropy of any pure, perfectly crystalline substance approaches zero as temperature approaches absolute zero ($0\\text{ K}$)',
          'The enthalpy of every element is zero at $298\\text{ K}$',
          'Every spontaneous process decreases system entropy',
        ],
        correctIndex: 1,
        explanation:
          'With only one accessible microstate ($W = 1$) in a perfect defect-free crystal at $0\\text{ K}$, $S = k_B \\ln W = 0$, permitting measurement of absolute molar entropies ($S^\\circ$). (Defects/disorder like $\\text{CO}$ or glassy ice retain residual entropy.)',
      },
      {
        id: 'cth-11',
        category: 'conceptual',
        topic: 'Isothermal Free Expansion of an Ideal Gas',
        statement:
          'Two moles of an ideal gas expand isothermally into vacuum (free expansion, $P_{\\text{ext}} = 0$) from $5\\text{ L}$ to $20\\text{ L}$. What are the signs/values of $w$, $q$, $\\Delta U$, $\\Delta H$, and $\\Delta S_{\\text{sys}}$?',
        options: [
          '$w = 0,\\ q = 0,\\ \\Delta U = 0,\\ \\Delta H = 0$, and $\\Delta S_{\\text{sys}} = +nR\\ln 4 > 0$',
          '$w = -nRT\\ln 4,\\ q = +nRT\\ln 4,\\ \\Delta S_{\\text{sys}} = 0$',
          '$w = 0,\\ q > 0,\\ \\Delta U < 0,\\ \\Delta S_{\\text{sys}} = 0$',
          '$w = 0,\\ q = 0,\\ \\Delta S_{\\text{univ}} = 0$ (reversible)',
        ],
        correctIndex: 0,
        explanation:
          '$P_{\\text{ext}} = 0 \\implies w = 0$. Since $T$ is constant for an ideal gas, $\\Delta U = 0$ and $\\Delta H = 0$, so $q = \\Delta U - w = 0$. Yet $S_{\\text{sys}}$ is a state function: $\\Delta S_{\\text{sys}} = nR\\ln(V_2/V_1) > 0$ ($\\Delta S_{\\text{surr}} = 0 \\implies \\Delta S_{\\text{univ}} > 0$, irreversible).',
      },
      {
        id: 'cth-12',
        category: 'conceptual',
        topic: 'Maximum Non-Expansion Work from Gibbs Energy',
        statement:
          'At constant temperature and pressure, what is the physical significance of $-\\Delta G$ for a chemical reaction (such as in a galvanic fuel cell)?',
        options: [
          'Total heat evolved in a bomb calorimeter',
          'The maximum useful (non-expansion / electrical) work extractable from the system ($-\\Delta G = w_{\\text{non-PV,max}}$)',
          'Total pressure-volume work done against the atmosphere',
          'Change in entropy of the surroundings alone',
        ],
        correctIndex: 1,
        explanation:
          'Reversible constant-$T, P$ thermodynamics yields $\\Delta G = -w_{\\text{useful, rev}}$, so $-\\Delta G$ measures the upper bound on electrical/chemical work (e.g., $\\Delta G^\\circ = -nFE^\\circ$).',
      },
      {
        id: 'cth-13',
        category: 'conceptual',
        topic: 'Enthalpy of Solution vs Lattice & Hydration Enthalpies',
        statement:
          'How is the enthalpy of solution ($\\Delta_{\\text{sol}}H^\\circ$) of an ionic crystal like $\\text{NaCl}(s)$ related to its lattice enthalpy ($\\Delta_{\\text{lattice}}H^\\circ > 0$, dissociation) and hydration enthalpy ($\\Delta_{\\text{hyd}}H^\\circ < 0$)?',
        options: [
          '$\\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ + \\Delta_{\\text{hyd}}H^\\circ$',
          '$\\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ - \\Delta_{\\text{hyd}}H^\\circ$',
          '$\\Delta_{\\text{sol}}H^\\circ = \\frac{1}{2}\\Delta_{\\text{hyd}}H^\\circ$',
          'Dissolution of $\\text{NH}_4\\text{NO}_3$ is non-spontaneous whenever $\\Delta_{\\text{sol}}H^\\circ > 0$',
        ],
        correctIndex: 0,
        explanation:
          'By Hess’s law, breaking the lattice absorbs $\\Delta_{\\text{lattice}}H^\\circ$ ($+788\\text{ kJ mol}^{-1}$ for $\\text{NaCl}$) and hydrating gaseous ions releases $\\Delta_{\\text{hyd}}H^\\circ$ ($-784\\text{ kJ mol}^{-1}$), giving $\\Delta_{\\text{sol}}H^\\circ = +4\\text{ kJ mol}^{-1}$ (driven by $+T\\Delta S_{\\text{sol}}$).',
      },
      {
        id: 'cth-14',
        category: 'conceptual',
        topic: 'Coupled Reactions in Bioenergetics & Metallurgy',
        statement:
          'How can a reaction with positive standard Gibbs energy ($\\Delta_r G_1^\\circ > 0$, such as reducing metal oxide $\\text{Fe}_2\\text{O}_3$ or synthesizing biological macromolecules) be made to proceed in practice?',
        options: [
          'By coupling it with a strongly exergonic reaction ($\\Delta_r G_2^\\circ < 0$, e.g., oxidation of $\\text{C} \\to \\text{CO}$ or ATP hydrolysis) so that net $\\Delta G^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ < 0$',
          'By adding an enzyme or catalyst alone, which makes $\\Delta G^\\circ$ negative',
          'By carrying it out inside a thermally insulated adiabatic bomb without a coupled process',
          'Coupling is thermodynamically forbidden by Hess’s law',
        ],
        correctIndex: 0,
        explanation:
          'Gibbs free energy is additive along coupled pathways; catalysts speed up kinetics but never alter $\\Delta G^\\circ$ or $K$, whereas coupling with a negative-$\\Delta G^\\circ$ reaction drives the combined process.',
      },
      {
        id: 'cth-15',
        category: 'conceptual',
        topic: 'IUPAC Sign Convention for Heat and Work',
        statement:
          'According to IUPAC convention, a gas absorbs $300\\text{ J}$ of heat from the surroundings and performs $120\\text{ J}$ of expansion work ON the surroundings. What are $q$, $w$, and $\\Delta U$?',
        options: [
          '$q = +300\\text{ J}$, $w = -120\\text{ J}$, $\\Delta U = +180\\text{ J}$',
          '$q = +300\\text{ J}$, $w = +120\\text{ J}$, $\\Delta U = +420\\text{ J}$',
          '$q = -300\\text{ J}$, $w = +120\\text{ J}$, $\\Delta U = -180\\text{ J}$',
          '$q = +300\\text{ J}$, $w = -120\\text{ J}$, $\\Delta U = +420\\text{ J}$',
        ],
        correctIndex: 0,
        explanation:
          'Under IUPAC ($\\Delta U = q + w$), heat absorbed by the system is positive ($+300\\text{ J}$) and work done *by* the system (expansion) is negative ($-120\\text{ J}$), giving $\\Delta U = +180\\text{ J}$.',
      },
      {
        id: 'cth-16',
        category: 'conceptual',
        topic: 'Comparison of Molar Heat Capacities ($C_P - C_V = R$)',
        statement:
          'For $1\\text{ mol}$ of an ideal gas, why is $C_{P,m}$ strictly greater than $C_{V,m}$ by $R \\approx 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$?',
        options: [
          'At constant pressure, supplied heat must both raise internal energy ($C_{V,m}\\Delta T$) and supply the $P\\Delta V = R\\Delta T$ expansion work done against the surroundings',
          'At constant volume, the gas does extra expansion work',
          'Internal energy of an ideal gas depends strongly on pressure',
          '$C_P - C_V = R$ applies identically to incompressible solids and liquids as well',
        ],
        correctIndex: 0,
        explanation:
          'From $H = U + PV = U + nRT$, differentiating w.r.t. $T$ at constant $P$ gives $C_{P,m} = \\left(\\frac{\\partial H_m}{\\partial T}\\right)_P = C_{V,m} + R$.',
      },
      {
        id: 'cth-17',
        category: 'conceptual',
        topic: 'Entropy Sign Prediction Without Calculation',
        statement:
          'For which process is the system entropy change $\\Delta S_{\\text{sys}}$ NEGATIVE?',
        options: [
          '$\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$',
          '$2\\text{NH}_3(g) \\to \\text{N}_2(g) + 3\\text{H}_2(g)$',
          '$\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$',
          'Dissolving crystalline sucrose in water',
        ],
        correctIndex: 2,
        explanation:
          'In ammonia synthesis, $4\\text{ mol}$ of gas condense into $2\\text{ mol}$ of gas ($\\Delta n_g = -2 < 0$), decreasing translational disorder ($\\Delta S_{\\text{sys}} < 0$).',
      },
      {
        id: 'cth-18',
        category: 'conceptual',
        topic: 'Enthalpy of Combustion vs Enthalpy of Formation',
        statement:
          'Which thermochemical reaction’s $\\Delta_r H^\\circ$ represents BOTH a standard enthalpy of formation ($\\Delta_f H^\\circ$) AND a standard enthalpy of combustion ($\\Delta_c H^\\circ$)?',
        options: [
          '$\\text{C}(\\text{graphite}) + \\text{O}_2(g) \\to \\text{CO}_2(g)$',
          '$2\\text{H}_2(g) + \\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l)$',
          '$\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{CO}_2(g)$',
          '$\\text{C}(\\text{graphite}) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{CO}(g)$',
        ],
        correctIndex: 0,
        explanation:
          'Burning $1\\text{ mol}$ of $\\text{C}$(graphite) completely in excess $\\text{O}_2$ produces $1\\text{ mol}$ of $\\text{CO}_2(g)$ directly from elements in their reference states. ($2\\text{H}_2 + \\text{O}_2$ forms $2\\text{ mol}$ not $1\\text{ mol}$, $\\text{CO}$ isn’t an element, and forming $\\text{CO}$ is incomplete combustion.)',
      },
      {
        id: 'cth-19',
        category: 'conceptual',
        topic: 'Clausius Inequality & Irreversible Entropy Production',
        statement:
          'A galvanic cell operates irreversibly at constant temperature $T$, exchanging heat $q_{\\text{irr}}$ with the surroundings while undergoing entropy change $\\Delta S$. Which relation strictly holds?',
        options: [
          '$q_{\\text{irr}} = T\\Delta S$',
          '$q_{\\text{irr}} < T\\Delta S$',
          '$q_{\\text{irr}} > T\\Delta S$',
          '$q_{\\text{irr}} = \\Delta U$',
        ],
        correctIndex: 1,
        explanation:
          'By the Clausius inequality, $dS \\ge \\frac{\\delta q}{T}$ with strict inequality $>$ for any irreversible process, giving $T\\Delta S > q_{\\text{irr}}$, i.e., $q_{\\text{irr}} < T\\Delta S$.',
      },
      {
        id: 'cth-20',
        category: 'numerical',
        topic: 'Reversible Isothermal Work Calculation',
        statement:
          '$2.0\\text{ mol}$ of an ideal gas expands isothermally and reversibly from $10\\text{ L}$ to $100\\text{ L}$ at $300\\text{ K}$. Calculate the work done ($w$) by/on the gas (take $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\ln 10 \\approx 2.303$).',
        options: [
          '$-5.74\\text{ kJ}$',
          '$-11.49\\text{ kJ}$',
          '$+11.49\\text{ kJ}$',
          '$-4.99\\text{ kJ}$',
        ],
        correctIndex: 1,
        keyFormula: '$w_{\\text{rev}} = -2.303\\,nRT\\log_{10}\\!\\left(\\dfrac{V_2}{V_1}\\right)$',
        explanation:
          '$w = -2.303(2.0)(8.314)(300)\\log_{10}\\left(\\frac{100}{10}\\right) = -11488\\text{ J} \\approx -11.49\\text{ kJ}$.',
      },
      {
        id: 'cth-21',
        category: 'numerical',
        topic: 'Relation Between ΔH and ΔU (Combustion)',
        statement:
          'For the complete combustion of $1\\text{ mol}$ of liquid benzene at $300\\text{ K}$: $\\text{C}_6\\text{H}_6(l) + \\frac{15}{2}\\text{O}_2(g) \\to 6\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$, how much does $\\Delta H - \\Delta U$ equal? (Take $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)',
        options: [
          '$-3.74\\text{ kJ mol}^{-1}$',
          '$+3.74\\text{ kJ mol}^{-1}$',
          '$+1.25\\text{ kJ mol}^{-1}$',
          '$-7.48\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Counting only gases: $\\Delta n_g = 6 - \\frac{15}{2} = -\\frac{3}{2} = -1.5$. Therefore $\\Delta H - \\Delta U = \\Delta n_g RT = -1.5 \\times 8.314 \\times 300\\text{ J} = -3741\\text{ J} \\approx -3.74\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-22',
        category: 'numerical',
        topic: 'Bomb Calorimetry Molar Internal Energy Change',
        statement:
          'When $1.00\\text{ g}$ of graphite ($\\text{C}, M = 12\\text{ g mol}^{-1}$) is burned in excess oxygen inside a bomb calorimeter (heat capacity $C_{\\text{cal}} = 20.7\\text{ kJ K}^{-1}$), the temperature rises from $298.0\\text{ K}$ to $299.58\\text{ K}$. Find $\\Delta_c U$ per mole of graphite.',
        options: [
          '$-32.7\\text{ kJ mol}^{-1}$',
          '$-392.5\\text{ kJ mol}^{-1}$',
          '$+392.5\\text{ kJ mol}^{-1}$',
          '$-196.2\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'Heat released by $1.00\\text{ g}$ ($\\frac{1}{12}\\text{ mol}$) is $20.7 \\times 1.58 = 32.706\\text{ kJ}$. Per mole of graphite, $\\Delta_c U = -32.706 \\times 12 = -392.5\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-23',
        category: 'numerical',
        topic: 'Hess’s Law via Combustion Enthalpies',
        statement:
          'Given $\\Delta_c H^\\circ(\\text{C, graphite}) = -393.5\\text{ kJ mol}^{-1}$ and $\\Delta_c H^\\circ(\\text{CO}(g)) = -283.0\\text{ kJ mol}^{-1}$, calculate the standard enthalpy of formation $\\Delta_f H^\\circ$ of $\\text{CO}(g)$.',
        options: [
          '$-110.5\\text{ kJ mol}^{-1}$',
          '$+110.5\\text{ kJ mol}^{-1}$',
          '$-676.5\\text{ kJ mol}^{-1}$',
          '$-221.0\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Subtracting $\\text{CO} + \\frac{1}{2}\\text{O}_2 \\to \\text{CO}_2$ from $\\text{C} + \\text{O}_2 \\to \\text{CO}_2$ yields $\\text{C} + \\frac{1}{2}\\text{O}_2 \\to \\text{CO}$, with $\\Delta_f H^\\circ(\\text{CO}) = -393.5 - (-283.0) = -110.5\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-24',
        category: 'numerical',
        topic: 'Reaction Enthalpy from Enthalpies of Formation',
        statement:
          'Using $\\Delta_f H^\\circ(\\text{CH}_4(g)) = -74.8$, $\\Delta_f H^\\circ(\\text{CO}_2(g)) = -393.5$, and $\\Delta_f H^\\circ(\\text{H}_2\\text{O}(l)) = -285.8\\text{ kJ mol}^{-1}$, calculate $\\Delta_c H^\\circ$ of $\\text{CH}_4(g)$ (forming liquid water).',
        options: [
          '$-890.3\\text{ kJ mol}^{-1}$',
          '$-740.7\\text{ kJ mol}^{-1}$',
          '$-802.3\\text{ kJ mol}^{-1}$',
          '$-1039.9\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'For $\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$: $\\Delta_c H^\\circ = [(-393.5) + 2(-285.8)] - [(-74.8) + 0] = -965.1 + 74.8 = -890.3\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-25',
        category: 'numerical',
        topic: 'Mean Bond Enthalpy Calculation',
        statement:
          'For $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$, $\\Delta_r H^\\circ = -92\\text{ kJ mol}^{-1}$. Given $\\text{BE}(\\text{N}\\equiv\\text{N}) = 946\\text{ kJ mol}^{-1}$ and $\\text{BE}(\\text{H–H}) = 436\\text{ kJ mol}^{-1}$, calculate the average $\\text{N–H}$ bond enthalpy.',
        options: [
          '$376\\text{ kJ mol}^{-1}$',
          '$391\\text{ kJ mol}^{-1}$',
          '$412\\text{ kJ mol}^{-1}$',
          '$436\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\Delta_r H^\\circ = \\sum \\text{BE}(\\text{reactants}) - \\sum \\text{BE}(\\text{products})$',
        explanation:
          '$-92 = [946 + 3(436)] - 6\\,\\text{BE}(\\text{N–H}) = 2254 - 6x \\implies 6x = 2346 \\implies x = 391\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-26',
        category: 'numerical',
        topic: 'Entropy Change of Vaporization at Normal Boiling Point',
        statement:
          'Water boils at $373\\text{ K}$ with molar enthalpy of vaporization $\\Delta_{\\text{vap}}H^\\circ = 40.66\\text{ kJ mol}^{-1}$. Calculate the molar entropy of vaporization $\\Delta_{\\text{vap}}S^\\circ$.',
        options: [
          '$+109.0\\text{ J K}^{-1}\\text{ mol}^{-1}$',
          '$-109.0\\text{ J K}^{-1}\\text{ mol}^{-1}$',
          '$+54.5\\text{ J K}^{-1}\\text{ mol}^{-1}$',
          '$+88.0\\text{ J K}^{-1}\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'At phase equilibrium ($1\\text{ atm}, T_b$), $\\Delta G_{\\text{vap}} = 0 \\implies \\Delta_{\\text{vap}}S^\\circ = \\frac{\\Delta_{\\text{vap}}H^\\circ}{T_b} = \\frac{40660}{373} \\approx +109.0\\text{ J K}^{-1}\\text{ mol}^{-1}$.',
      },
      {
        id: 'cth-27',
        category: 'numerical',
        topic: 'Equilibrium Crossover Temperature ($T = \\Delta H / \\Delta S$)',
        statement:
          'For $\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$, $\\Delta_r H^\\circ = +178.3\\text{ kJ mol}^{-1}$ and $\\Delta_r S^\\circ = +160.4\\text{ J K}^{-1}\\text{ mol}^{-1}$ (assumed constant with $T$). Above what minimum temperature does thermal decomposition become spontaneous under $1\\text{ bar}$ $\\text{CO}_2$?',
        options: [
          '$839\\text{ K}$',
          '$1112\\text{ K}$',
          '$900\\text{ K}$',
          '$1420\\text{ K}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\Delta G^\\circ = 0$ when $T = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\frac{178300\\text{ J}}{160.4\\text{ J K}^{-1}} \\approx 1111.6\\text{ K} \\approx 1112\\text{ K}$.',
      },
      {
        id: 'cth-28',
        category: 'numerical',
        topic: 'Standard Gibbs Energy & Equilibrium Constant',
        statement:
          'At $300\\text{ K}$, a chemical reaction has equilibrium constant $K = 10^5$. Estimate $\\Delta_r G^\\circ$ (take $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\ln 10 \\approx 2.303$).',
        options: [
          '$-28.72\\text{ kJ mol}^{-1}$',
          '$-57.44\\text{ kJ mol}^{-1}$',
          '$+28.72\\text{ kJ mol}^{-1}$',
          '$-5.74\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r G^\\circ = -2.303\\,RT\\log_{10} K$',
        explanation:
          '$\\Delta_r G^\\circ = -2.303(8.314)(300)\\log_{10}(10^5) = -5744 \\times 5\\text{ J} \\approx -28.72\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-29',
        category: 'numerical',
        topic: 'Irreversible Constant-Pressure Work Against External Pressure',
        statement:
          '$1.0\\text{ mol}$ of an ideal gas initially at $4.0\\text{ L}$ expands isothermally against a constant external opposing pressure of $2.0\\text{ atm}$ until its final volume reaches $12.0\\text{ L}$ (take $1\\text{ L}\\cdot\\text{atm} = 101.3\\text{ J}$). What is the work done ($w$)?',
        options: [
          '$-1621\\text{ J}$',
          '$-810\\text{ J}$',
          '$+1621\\text{ J}$',
          '$-2431\\text{ J}$',
        ],
        correctIndex: 0,
        explanation:
          'At constant $P_{\\text{ext}} = 2.0\\text{ atm}$, $w = -P_{\\text{ext}}(V_2 - V_1) = -2.0(12.0 - 4.0) = -16.0\\text{ L}\\cdot\\text{atm} = -16.0 \\times 101.3 = -1620.8\\text{ J} \\approx -1621\\text{ J}$. Since $\\Delta U = 0$ isothermally, $q = +1621\\text{ J}$.',
      },
      {
        id: 'cth-30',
        category: 'numerical',
        topic: 'Finding Equilibrium Constant from ΔH° & ΔS°',
        statement:
          'At $300\\text{ K}$, a reaction has $\\Delta_r H^\\circ = -40.0\\text{ kJ mol}^{-1}$ and $\\Delta_r S^\\circ = -100\\text{ J K}^{-1}\\text{ mol}^{-1}$. What is $\\ln K$ (using $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)?',
        options: [
          '$-4.01$',
          '$+4.01$',
          '$+16.04$',
          '$+1.74$',
        ],
        correctIndex: 1,
        explanation:
          '$\\Delta_r G^\\circ = -40000 - 300(-100) = -10000\\text{ J mol}^{-1}$. Hence $\\ln K = -\\frac{\\Delta G^\\circ}{RT} = \\frac{10000}{8.314 \\times 300} = +4.01$ ($K \\approx e^{4.01} \\approx 55$).',
      },
      {
        id: 'cth-31',
        category: 'challenger',
        topic: 'Resonance Energy of Benzene from Hydrogenation Data',
        statement:
          'The standard enthalpy of hydrogenation of cyclohexene ($\\text{C}_6\\text{H}_{10} + \\text{H}_2 \\to \\text{C}_6\\text{H}_{12}$) is $-119.5\\text{ kJ mol}^{-1}$, whereas the experimental enthalpy of hydrogenation of benzene ($\\text{C}_6\\text{H}_6 + 3\\text{H}_2 \\to \\text{C}_6\\text{H}_{12}$) is $-208.5\\text{ kJ mol}^{-1}$. Calculate the resonance stabilization energy of benzene.',
        options: [
          '$89.0\\text{ kJ mol}^{-1}$',
          '$150.0\\text{ kJ mol}^{-1}$',
          '$269.0\\text{ kJ mol}^{-1}$',
          '$358.5\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'Hypothetical Kekulé $1,3,5$-cyclohexatriene with $3$ localized $\\text{C=C}$ bonds would release $3(-119.5) = -358.5\\text{ kJ mol}^{-1}$. Benzene releases $150.0\\text{ kJ mol}^{-1}$ less heat ($358.5 - 208.5 = 150.0\\text{ kJ mol}^{-1}$), proving its aromatic resonance stabilization.',
      },
      {
        id: 'cth-32',
        category: 'challenger',
        topic: 'Reversible vs Irreversible Adiabatic Expansion',
        statement:
          'Two identical samples of an ideal monatomic gas start at $(P_1, V_1, T_1)$ and expand adiabatically to the SAME final volume $V_2 = 2V_1$: Sample A expands reversibly, while Sample B expands irreversibly against a constant external pressure $P_2$ equal to Sample A’s final pressure. How do their final temperatures $T_{f,A}$ and $T_{f,B}$ compare?',
        options: [
          '$T_{f,A} = T_{f,B}$ and $\\Delta S_{\\text{sys},A} = \\Delta S_{\\text{sys},B}$',
          '$T_{f,B} > T_{f,A}$ and $\\Delta S_{\\text{sys},B} > \\Delta S_{\\text{sys},A} = 0$',
          '$T_{f,A} > T_{f,B}$ and $\\Delta S_{\\text{sys},A} > 0$',
          'Both final temperatures equal $T_1$',
        ],
        correctIndex: 1,
        explanation:
          'Reversible adiabatic expansion extracts more work ($|w_A| > |w_B|$), cooling the gas more ($\\Delta U = w < 0$), so $T_{f,A} < T_{f,B}$. Also $\\Delta S_{\\text{sys},A} = 0$ (isentropic) whereas irreversible expansion creates entropy ($\\Delta S_{\\text{sys},B} > 0$).',
      },
      {
        id: 'cth-33',
        category: 'challenger',
        topic: 'Weak Acid Ionization Enthalpy & HF Anomalous Neutralization',
        statement:
          'Neutralization of $1\\text{ mol}$ of $\\text{CH}_3\\text{COOH}(aq)$ with $\\text{NaOH}(aq)$ releases only $55.4\\text{ kJ}$ (less than $57.1\\text{ kJ}$), whereas $\\text{HF}(aq)$ with $\\text{NaOH}(aq)$ releases $68.6\\text{ kJ}$ (MORE than $57.1\\text{ kJ}$). What do these values imply for $\\Delta_{\\text{ion}}H^\\circ$ of $\\text{CH}_3\\text{COOH}$ and $\\text{HF}$?',
        options: [
          '$\\Delta_{\\text{ion}}H^\\circ(\\text{CH}_3\\text{COOH}) = +1.7\\text{ kJ mol}^{-1}$ (endothermic), while $\\Delta_{\\text{ion}}H^\\circ(\\text{HF}) = -11.5\\text{ kJ mol}^{-1}$ (exothermic due to huge hydration of tiny $\\text{F}^-$)',
          'Both weak acids have positive enthalpies of ionization',
          '$\\text{HF}$ is a stronger acid than $\\text{HCl}$ in water',
          '$\\Delta_{\\text{ion}}H^\\circ(\\text{CH}_3\\text{COOH}) = -1.7\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\Delta_{\\text{neut}}H = -57.1 + \\Delta_{\\text{ion}}H$: for $\\text{CH}_3\\text{COOH}$, $-55.4 = -57.1 + \\Delta_{\\text{ion}}H \\implies +1.7\\text{ kJ mol}^{-1}$; for $\\text{HF}$, strong hydration of $\\text{F}^-$ makes dissociation exothermic ($-68.6 + 57.1 = -11.5\\text{ kJ mol}^{-1}$, even though $\\text{HF}$ remains weak due to very negative $\\Delta S_{\\text{ion}}$!).',
      },
      {
        id: 'cth-34',
        category: 'challenger',
        topic: 'Entropy of Mixing Ideal Gases',
        statement:
          'At $300\\text{ K}$, a $1\\text{ L}$ bulb containing $1\\text{ mol}$ of $\\text{He}(g)$ and a $1\\text{ L}$ bulb containing $1\\text{ mol}$ of $\\text{Ne}(g)$ at the same pressure are connected and allowed to mix adiabatically. Compute the entropy change $\\Delta S_{\\text{mix}}$ in terms of $R$.',
        options: [
          '$0$',
          '$R\\ln 2$',
          '$2R\\ln 2$',
          '$R\\ln 4$',
        ],
        correctIndex: 2,
        explanation:
          'Using $\\Delta S_{\\text{mix}} = -R(n_1\\ln x_1 + n_2\\ln x_2)$ with $n_1 = n_2 = 1$ and $x_1 = x_2 = \\frac{1}{2}$ gives $\\Delta S_{\\text{mix}} = -R(\\ln\\frac{1}{2} + \\ln\\frac{1}{2}) = 2R\\ln 2$.',
      },
      {
        id: 'cth-35',
        category: 'challenger',
        topic: 'Kirchhoff’s Equation — Temperature Dependence of ΔH°',
        statement:
          'For $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$, $\\Delta_r H^\\circ(300\\text{ K}) = -92.0\\text{ kJ mol}^{-1}$. Given molar heat capacities $C_{P,m}(\\text{N}_2) = 29$, $C_{P,m}(\\text{H}_2) = 29$, and $C_{P,m}(\\text{NH}_3) = 36\\text{ J K}^{-1}\\text{ mol}^{-1}$, estimate $\\Delta_r H^\\circ$ at $500\\text{ K}$.',
        options: [
          '$-100.8\\text{ kJ mol}^{-1}$',
          '$-83.2\\text{ kJ mol}^{-1}$',
          '$-92.0\\text{ kJ mol}^{-1}$',
          '$-136.0\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r H^\\circ(T_2) = \\Delta_r H^\\circ(T_1) + \\Delta C_P (T_2 - T_1)$',
        explanation:
          '$\\Delta C_P = 2(36) - [29 + 3(29)] = 72 - 116 = -44\\text{ J K}^{-1}\\text{ mol}^{-1}$. Over $\\Delta T = 200\\text{ K}$, $\\Delta H^\\circ(500\\text{ K}) = -92.0 + (-0.044)(200) = -92.0 - 8.8 = -100.8\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-36',
        category: 'challenger',
        topic: 'Born–Haber Cycle for Lattice Enthalpy of NaCl',
        statement:
          'Calculate the lattice dissociation enthalpy ($\\text{NaCl}(s) \\to \\text{Na}^+(g) + \\text{Cl}^-(g)$) from: $\\Delta_f H^\\circ(\\text{NaCl}) = -411\\text{ kJ mol}^{-1}$, $\\Delta_{\\text{sub}}H^\\circ(\\text{Na}) = +108$, $\\text{IE}_1(\\text{Na}) = +496$, $\\text{BDE}(\\text{Cl}_2) = +242$, and $\\Delta_{eg}H(\\text{Cl}) = -349\\text{ kJ mol}^{-1}$.',
        options: [
          '$+787\\text{ kJ mol}^{-1}$',
          '$+908\\text{ kJ mol}^{-1}$',
          '$+666\\text{ kJ mol}^{-1}$',
          '$-787\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Forming $\\text{Na}^+(g) + \\text{Cl}^-(g)$ from $\\text{Na}(s) + \\frac{1}{2}\\text{Cl}_2(g)$ costs $108 + 496 + \\frac{242}{2} - 349 = +376\\text{ kJ mol}^{-1}$. Therefore $\\Delta_{\\text{lattice}}H^\\circ = +376 - (-411) = +787\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cth-37',
        category: 'challenger',
        topic: 'Cyclic Graph & Closed-Loop State Function Conservation',
        statement:
          'In a $3$-step cyclic process $A \\to B \\to C \\to A$ on $1\\text{ mol}$ of ideal gas: $q_{AB} = +600\\text{ J},\\ w_{AB} = -200\\text{ J}$; step $BC$ is adiabatic with $w_{BC} = -150\\text{ J}$; and in step $CA$ the system absorbs $w_{CA} = +100\\text{ J}$ of work. Find $q_{CA}$.',
        options: [
          '$-350\\text{ J}$',
          '$+350\\text{ J}$',
          '$-150\\text{ J}$',
          '$-250\\text{ J}$',
        ],
        correctIndex: 0,
        explanation:
          'Over the full closed cycle, $\\Delta U_{\\text{cycle}} = 0 \\implies q_{\\text{net}} + w_{\\text{net}} = 0$. Here $q_{\\text{net}} = 600 + 0 + q_{CA}$ and $w_{\\text{net}} = -200 - 150 + 100 = -250\\text{ J}$, so $600 + q_{CA} - 250 = 0 \\implies q_{CA} = -350\\text{ J}$.',
      },
      {
        id: 'cth-38',
        category: 'challenger',
        topic: 'Statistical Configurational Entropy $S = k \\ln W$',
        statement:
          'A crystalline solid of $N$ diatomic molecules $\\text{AB}$ cools toward $0\\text{ K}$ with equal $50:50$ random head-to-tail orientations ($\\text{AB}$ vs $\\text{BA}$). Using Boltzmann’s formula $S = k_B \\ln W$, what is the residual molar entropy ($S_{\\text{res}}$) at $0\\text{ K}$?',
        options: [
          '$0$',
          '$R \\ln 2 \\approx 5.76\\text{ J K}^{-1}\\text{ mol}^{-1}$',
          '$2R \\ln 2$',
          '$\\frac{1}{2} R \\ln 2$',
        ],
        correctIndex: 1,
        explanation:
          'For $1\\text{ mol}$ ($N = N_A$) with $2$ equally likely frozen orientations per site, $W = 2^{N_A}$, so $S_{\\text{res}} = k_B \\ln(2^{N_A}) = N_A k_B \\ln 2 = R\\ln 2 \\approx 5.76\\text{ J K}^{-1}\\text{ mol}^{-1}$.',
      },
      {
        id: 'cth-39',
        category: 'challenger',
        topic: 'Subtle Difference Between Bond Energy Phase & Vaporization',
        statement:
          'In $\\text{H}_2\\text{O}(l) \\to 2\\text{H}(g) + \\text{O}(g)$, why must $\\Delta_{\\text{vap}}H^\\circ(\\text{H}_2\\text{O}, l \\to g) = +41\\text{ kJ mol}^{-1}$ be subtracted from the atomization enthalpy of liquid water before dividing by $2$ to obtain the mean $\\text{O–H}$ covalent bond enthalpy?',
        options: [
          'Because atomization from liquid water also breaks intermolecular hydrogen bonds between $\\text{H}_2\\text{O}$ molecules, whereas bond enthalpy is defined strictly in the gas phase',
          'Because liquid water has covalent $\\text{H–H}$ bonds',
          'Because gaseous water has only one $\\text{O–H}$ bond per molecule',
          'Because $\\Delta_{\\text{vap}}H^\\circ$ equals the $\\text{O–H}$ bond energy itself',
        ],
        correctIndex: 0,
        explanation:
          'Covalent bond enthalpies are strictly gas-phase quantities ($\\text{H}_2\\text{O}(g) \\to 2\\text{H}(g) + \\text{O}(g)$); starting from $\\text{H}_2\\text{O}(l)$ includes the $41\\text{ kJ mol}^{-1}$ heat of breaking liquid-phase H-bonds.',
      },
      {
        id: 'cth-40',
        category: 'challenger',
        topic: 'Total Entropy Check & Gibbs–Free-Energy Equivalence',
        statement:
          'Show why $\\Delta G_{\\text{sys}} = -T\\Delta S_{\\text{univ}}$ holds for ANY chemical process conducted at constant temperature $T$ and pressure $P$:',
        options: [
          'At constant $T, P$, $q_{\\text{surr}} = -\\Delta H_{\\text{sys}}$, so $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} - \\frac{\\Delta H_{\\text{sys}}}{T} = -\\frac{\\Delta H_{\\text{sys}} - T\\Delta S_{\\text{sys}}}{T} = -\\frac{\\Delta G_{\\text{sys}}}{T}$',
          'Because $\\Delta S_{\\text{surr}}$ is always zero at constant $P$',
          'Because $\\Delta U_{\\text{sys}} = -T\\Delta S_{\\text{univ}}$ at constant $V$',
          'Because $\\Delta G_{\\text{sys}} = +T\\Delta S_{\\text{univ}}$ when $P$ is constant',
        ],
        correctIndex: 0,
        explanation:
          'Since the surroundings absorb $-q_P = -\\Delta H_{\\text{sys}}$ reversibly at bath temperature $T$, $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} = -\\frac{\\Delta G_{\\text{sys}}}{T}$, linking $\\Delta S_{\\text{univ}} > 0$ directly to $\\Delta G_{\\text{sys}} < 0$.',
      },
    ],
  },

  'chem-eq': {
    chapterLabel: 'Chapter 08',
    title: 'Equilibrium — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (14 Conceptual, 12 Numerical, 4 Official IAT PYQs, 10 Challengers) covering physical and chemical equilibria, Kp/Kc relations, homogeneous and heterogeneous equilibria, reaction quotient Q and ΔG, Le Chatelier’s principle, acid-base ionization, pH, buffers, and Ksp.',
    storageKey: 'imp_q_chem_eq_v1',
    questions: [
      {
        id: 'ceq-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Homogeneous vs Heterogeneous Equilibrium',
        statement:
          'Which one of the following is NOT an example of heterogeneous equilibrium?',
        options: [
          'Equilibrium between water vapour and liquid water in a closed container',
          'Equilibrium attained during acid-catalysed hydrolysis of ethyl acetate in aqueous solution',
          'Equilibrium between solid $\\text{Ca(OH)}_2$ and its saturated aqueous solution',
          'Equilibrium attained on heating solid $\\text{CaCO}_3$ in a closed container',
        ],
        correctIndex: 1,
        explanation:
          'Acid-catalysed hydrolysis of ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) takes place in a single aqueous phase, so it is a homogeneous equilibrium. The other three involve two distinct phases.',
      },
      {
        id: 'ceq-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Degree of Dissociation, Kp & Standard Gibbs Energy',
        statement:
          'At $60^\\circ\\text{C}$ ($333\\text{ K}$) and $1\\text{ atm}$ total pressure, $50\\%$ of $\\text{N}_2\\text{O}_4(g)$ is dissociated into $\\text{NO}_2(g)$. What is $\\Delta_r G^\\circ$ for $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)',
        options: [
          '$+763\\text{ J mol}^{-1}$',
          '$-797\\text{ J mol}^{-1}$',
          '$-863\\text{ J mol}^{-1}$',
          '$+500\\text{ J mol}^{-1}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\Delta_r G^\\circ = -RT\\ln K_p$',
        explanation:
          'Starting with $1\\text{ mol}$ $\\text{N}_2\\text{O}_4$ at $\\alpha = 0.5$, equilibrium moles are $0.5\\text{ N}_2\\text{O}_4 + 1.0\\text{ NO}_2 = 1.5\\text{ total}$, giving $p_{\\text{N}_2\\text{O}_4} = \\frac{1}{3}\\text{ atm}$ and $p_{\\text{NO}_2} = \\frac{2}{3}\\text{ atm}$. Thus $K_p = \\frac{(2/3)^2}{1/3} = \\frac{4}{3}$, and $\\Delta_r G^\\circ = -8.314(333)\\ln\\left(\\frac{4}{3}\\right) \\approx -796.5\\text{ J mol}^{-1} \\approx -797\\text{ J mol}^{-1}$.',
      },
      {
        id: 'ceq-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Relating Kp, Kc, ΔH and ΔU',
        statement:
          'For a homogeneous gas-phase reaction at $27^\\circ\\text{C}$ ($300\\text{ K}$), $K_p = 9.98 \\times 10^{27}$ and $K_c = 4.0 \\times 10^{24}$ (expressed in consistent SI concentration/pressure units so $K_p / K_c = (RT)^{\\Delta n_g}$ with $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$). If $\\Delta H^\\circ = -18.4\\text{ kJ mol}^{-1}$, find $\\Delta U^\\circ$.',
        options: [
          '$-20.89\\text{ kJ mol}^{-1}$',
          '$-15.91\\text{ kJ mol}^{-1}$',
          '$-13.41\\text{ kJ mol}^{-1}$',
          '$-23.39\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\frac{K_p}{K_c} = \\frac{9.98 \\times 10^{27}}{4.0 \\times 10^{24}} = 2495 \\approx RT = 8.314 \\times 300 = 2494.2$, we obtain $\\Delta n_g = +1$. Hence $\\Delta U^\\circ = \\Delta H^\\circ - \\Delta n_g RT = -18.40 - 2.494 = -20.89\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'ceq-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Hydration of Hydronium Ion in Aqueous Acid',
        statement:
          'In dilute aqueous acidic solution, the hydronium ion ($\\text{H}_3\\text{O}^+$) undergoes further primary hydrogen-bonded hydration to form which predominant Eigen cation species?',
        options: [
          '$\\text{H}_9\\text{O}_4^+$',
          '$\\text{H}_7\\text{O}_4^+$',
          '$\\text{H}_3\\text{O}_2^+$',
          '$\\text{H}_5\\text{O}_3^+$',
        ],
        correctIndex: 0,
        explanation:
          'A central pyramidal $\\text{H}_3\\text{O}^+$ donates three strong hydrogen bonds to three surrounding water molecules to form $[\\text{H}_3\\text{O}(\\text{H}_2\\text{O})_3]^+ \\equiv \\text{H}_9\\text{O}_4^+$.',
      },
      {
        id: 'ceq-5',
        category: 'conceptual',
        topic: 'Equilibrium in Physical Processes & Henry’s Law',
        statement:
          'Which statement is TRUE for a dynamic physical equilibrium in a closed system at constant temperature?',
        options: [
          'Forward and reverse phase-transfer rates stop completely once equilibrium is reached',
          'All macroscopic properties (pressure, concentration, density, colour) become constant because opposing microscopic transfer rates are equal',
          'Mass of each phase must be identical at equilibrium',
          'Equilibrium can only be established in an open vessel',
        ],
        correctIndex: 1,
        explanation:
          'Dynamic equilibrium is active microscopically ($r_f = r_b > 0$) while net macroscopic properties remain stationary; phase amounts need not be equal.',
      },
      {
        id: 'ceq-6',
        category: 'conceptual',
        topic: 'Properties of Equilibrium Constant K',
        statement:
          'If the reversible reaction $2\\text{A}(g) + \\text{B}(g) \\rightleftharpoons 2\\text{C}(g)$ has equilibrium constant $K$, what is the equilibrium constant for $\\text{C}(g) \\rightleftharpoons \\text{A}(g) + \\frac{1}{2}\\text{B}(g)$ at the same temperature?',
        options: [
          '$\\dfrac{1}{K}$',
          '$\\dfrac{1}{\\sqrt{K}}$',
          '$-\\dfrac{K}{2}$',
          '$K^{-2}$',
        ],
        correctIndex: 1,
        explanation:
          'Reversing the equation inverts $K \\to K^{-1}$, and multiplying stoichiometric coefficients by $\\frac{1}{2}$ raises it to power $\\frac{1}{2}$, giving $K^\\prime = K^{-1/2} = \\frac{1}{\\sqrt{K}}$.',
      },
      {
        id: 'ceq-7',
        category: 'conceptual',
        topic: 'Reaction Quotient Q vs Equilibrium Constant K',
        statement:
          'At a given instant, a reaction mixture has reaction quotient $Q_c > K_c$. What is the sign of $\\Delta_r G$ and in which direction will the reaction proceed spontaneously?',
        options: [
          '$\\Delta_r G > 0$; proceeds spontaneously in the reverse (reactants) direction',
          '$\\Delta_r G < 0$; proceeds spontaneously in the forward (products) direction',
          '$\\Delta_r G = 0$; system is already at equilibrium',
          '$\\Delta_r G > 0$; proceeds spontaneously in the forward direction',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r G = RT \\ln\\!\\left(\\dfrac{Q}{K}\\right)$',
        explanation:
          'Since $\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q = RT\\ln(Q/K)$, whenever $Q > K$, $\\Delta_r G > 0$ for the forward arrow, meaning the reverse reaction ($\\text{products} \\to \\text{reactants}$) is spontaneous until $Q$ drops to $K$.',
      },
      {
        id: 'ceq-8',
        category: 'conceptual',
        topic: 'Catalyst & Inert Gas Effects on Equilibrium',
        statement:
          'For the equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$, how does adding an inert gas (Argon) at CONSTANT VOLUME compare with adding an inert gas at CONSTANT TOTAL PRESSURE?',
        options: [
          'At constant volume there is no shift; at constant pressure the volume expands, shifting equilibrium toward more gas moles (reactants, $\\text{N}_2 + 3\\text{H}_2$)',
          'Both shift equilibrium toward ammonia ($\\text{NH}_3$)',
          'Constant volume shifts toward reactants; constant pressure causes no shift',
          'Neither has any effect on equilibrium composition under any constraint',
        ],
        correctIndex: 0,
        explanation:
          'At constant $V$, partial pressures and molar concentrations of all reacting gases remain unchanged (no shift). At constant total $P$, adding Argon dilutes partial pressures (like lowering pressure), shifting toward the side with greater $\\sum n_{\\text{gas}}$ ($4$ mol vs $2$ mol).',
      },
      {
        id: 'ceq-9',
        category: 'conceptual',
        topic: 'Le Chatelier’s Principle — Haber Synthesis Optimization',
        statement:
          'For $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H = -92.4\\text{ kJ mol}^{-1}$), which changes increase the equilibrium yield AND the equilibrium constant $K_p$ respectively?',
        options: [
          'Both yield and $K_p$ increase upon lowering temperature; higher pressure increases yield without changing $K_p$',
          'Higher pressure increases both yield and $K_p$',
          'Adding an iron catalyst increases both yield and $K_p$',
          'Raising temperature increases both yield and $K_p$',
        ],
        correctIndex: 0,
        explanation:
          '$K_p$ depends ONLY on temperature: cooling an exothermic reaction raises $K_p$ and yield. Higher pressure increases yield (fewer moles of gas) at constant $T$ while $K_p$ stays constant.',
      },
      {
        id: 'ceq-10',
        category: 'conceptual',
        topic: 'Brønsted–Lowry Conjugate Pairs & Amphoteric Behavior',
        statement:
          'Identify the conjugate base of $\\text{H}_2\\text{PO}_4^-$ and the conjugate acid of $\\text{NH}_3$, respectively:',
        options: [
          '$\\text{HPO}_4^{2-}$ and $\\text{NH}_4^+$',
          '$\\text{H}_3\\text{PO}_4$ and $\\text{NH}_2^-$',
          '$\\text{PO}_4^{3-}$ and $\\text{NH}_4^+$',
          '$\\text{HPO}_4^{2-}$ and $\\text{NH}_2^-$',
        ],
        correctIndex: 0,
        explanation:
          'Removing one $\\text{H}^+$ from $\\text{H}_2\\text{PO}_4^-$ yields its conjugate base $\\text{HPO}_4^{2-}$; adding one $\\text{H}^+$ to $\\text{NH}_3$ yields its conjugate acid $\\text{NH}_4^+$.',
      },
      {
        id: 'ceq-11',
        category: 'conceptual',
        topic: 'Lewis Acids & Bases Identification',
        statement:
          'Which species set acts EXCLUSIVELY as Lewis acids (electron-pair acceptors)?',
        options: [
          '$\\text{BF}_3,\\ \\text{AlCl}_3,\\ \\text{H}^+,\\ \\text{Ag}^+$',
          '$\\text{NH}_3,\\ \\text{H}_2\\text{O},\\ \\text{F}^-,\\ \\text{OH}^-$',
          '$\\text{CO},\\ \\text{BF}_3,\\ \\text{NH}_3,\\ \\text{Cl}^-$',
          '$\\text{CH}_4,\\ \\text{H}_2\\text{O},\\ \\text{Fe}^{3+},\\ \\text{CN}^-$',
        ],
        correctIndex: 0,
        explanation:
          'Electron-deficient molecules ($\\text{BF}_3, \\text{AlCl}_3$) and cations with vacant valence orbitals ($\\text{H}^+, \\text{Ag}^+, \\text{Fe}^{3+}$) accept lone pairs as Lewis acids, whereas lone-pair donors ($\\text{NH}_3, \\text{H}_2\\text{O}, \\text{F}^-$) are Lewis bases.',
      },
      {
        id: 'ceq-12',
        category: 'conceptual',
        topic: 'Temperature Dependence of Ionic Product of Water Kw',
        statement:
          'At $60^\\circ\\text{C}$, the ionic product of pure water increases to $K_w \\approx 1.0 \\times 10^{-13}$. Which statement correctly describes pure water at $60^\\circ\\text{C}$?',
        options: [
          'Neutral with $\\text{pH} = 6.5$ ($[\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = 10^{-6.5}\\text{ M}$)',
          'Acidic because $\\text{pH} < 7$',
          'Basic with $\\text{pH} = 7.5$',
          'Neutral with $\\text{pH} = 7.0$ because neutral water is always $\\text{pH } 7$',
        ],
        correctIndex: 0,
        explanation:
          'Self-ionization of water ($2\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{OH}^-$) is endothermic, so $K_w$ rises with $T$. Pure water stays strictly neutral ($[\\text{H}^+] = [\\text{OH}^-]$), giving $\\text{pH} = \\frac{1}{2}\\text{p}K_w = 6.5$.',
      },
      {
        id: 'ceq-13',
        category: 'conceptual',
        topic: 'Ostwald’s Dilution Law for Weak Electrolytes',
        statement:
          'For a weak monoprotic acid $\\text{HA}$ with small degree of ionization $\\alpha \\ll 1$, how does $\\alpha$ vary upon diluting the initial molarity $C$ by a factor of $100$ at constant temperature?',
        options: [
          'Increases by a factor of $10$',
          'Decreases by a factor of $10$',
          'Increases by a factor of $100$',
          'Remains unchanged because $K_a$ is constant',
        ],
        correctIndex: 0,
        explanation:
          'From $K_a = \\frac{C\\alpha^2}{1 - \\alpha} \\approx C\\alpha^2$, $\\alpha \\approx \\sqrt{\\frac{K_a}{C}}$. Lowering $C \\to C/100$ multiplies $\\alpha$ by $\\sqrt{100} = 10$.',
      },
      {
        id: 'ceq-14',
        category: 'conceptual',
        topic: 'Salt Hydrolysis & Aqueous pH Prediction',
        statement:
          'Which of the following $0.1\\text{ M}$ aqueous salt solutions will have $\\text{pH} < 7$ (acidic) at $298\\text{ K}$?',
        options: [
          '$\\text{CH}_3\\text{COONa}$',
          '$\\text{NH}_4\\text{Cl}$ (and $\\text{FeCl}_3$)',
          '$\\text{K}_2\\text{CO}_3$',
          '$\\text{NaCl}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{NH}_4\\text{Cl}$ is a salt of a weak base ($\\text{NH}_4\\text{OH}$) and strong acid ($\\text{HCl}$): cationic hydrolysis $\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3 + \\text{H}_3\\text{O}^+$ yields $\\text{pH} < 7$. ($\\text{CH}_3\\text{COONa}$ and $\\text{K}_2\\text{CO}_3$ give $\\text{pH} > 7$; $\\text{NaCl}$ gives $7$.)',
      },
      {
        id: 'ceq-15',
        category: 'conceptual',
        topic: 'Buffer Solution Mechanism & Range',
        statement:
          'Which pair forms an effective acidic buffer around $\\text{pH} \\approx 4.7$ when mixed in comparable molar amounts in water?',
        options: [
          '$\\text{HCl} + \\text{NaCl}$',
          '$\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$',
          '$\\text{NH}_4\\text{OH} + \\text{NaOH}$',
          '$\\text{HNO}_3 + \\text{KNO}_3$',
        ],
        correctIndex: 1,
        explanation:
          'A buffer requires a weak acid and its conjugate base ($\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COO}^-$) or weak base and its conjugate acid ($\\text{NH}_4\\text{OH}/\\text{NH}_4^+$) so added $\\text{H}^+$ or $\\text{OH}^-$ is absorbed without swinging $\\text{pH}$.',
      },
      {
        id: 'ceq-16',
        category: 'conceptual',
        topic: 'Titration Equivalence Point & Indicator Choice',
        statement:
          'In a titration of weak acid $\\text{CH}_3\\text{COOH}$ with strong base $\\text{NaOH}$, the equivalence point lies around $\\text{pH} \\approx 8.7$. Which indicator is suitable, and why does methyl orange ($\\text{pH } 3.1\\text{–}4.4$) fail?',
        options: [
          'Phenolphthalein ($\\text{pH } 8.2\\text{–}10.0$) works cleanly, whereas methyl orange changes colour prematurely inside the buffer region long before equivalence',
          'Methyl orange works cleanly while phenolphthalein fails',
          'Both indicators work identically because both titrations end at $\\text{pH} = 7$',
          'At half-equivalence, $\\text{pH}$ equals $14 - \\text{p}K_a$',
        ],
        correctIndex: 0,
        explanation:
          'At equivalence of $\\text{CH}_3\\text{COOH} + \\text{NaOH}$, acetate hydrolysis shifts $\\text{pH} \\approx 8.7 > 7$, matching phenolphthalein’s transition interval ($8.2\\text{–}10.0$).',
      },
      {
        id: 'ceq-17',
        category: 'conceptual',
        topic: 'Common Ion Effect on Solubility & Weak Ionization',
        statement:
          'Why does passing $\\text{H}_2\\text{S}$ gas through an acidic ($\\text{HCl}$) solution precipitate Group II sulphides ($\\text{CuS}, \\text{PbS}$, low $K_{sp}$) while keeping Group IV sulphides ($\\text{ZnS}, \\text{MnS}$, higher $K_{sp}$) dissolved?',
        options: [
          'High $[\\text{H}^+]$ suppresses $\\text{H}_2\\text{S} \\rightleftharpoons 2\\text{H}^+ + \\text{S}^{2-}$ by the common ion effect, keeping $[\\text{S}^{2-}]$ high enough only for $Q_{sp} > K_{sp}(\\text{CuS})$ while $Q_{sp} < K_{sp}(\\text{ZnS})$',
          '$\\text{HCl}$ oxidizes $\\text{ZnS}$ to $\\text{ZnSO}_4$',
          '$\\text{HCl}$ increases the ionization of $\\text{H}_2\\text{S}$ to raise $[\\text{S}^{2-}]$',
          '$\\text{Zn}^{2+}$ does not react with $\\text{S}^{2-}$ even in alkaline $\\text{NH}_4\\text{OH}$',
        ],
        correctIndex: 0,
        explanation:
          'By $[\\text{S}^{2-}] = \\frac{K_{a1}K_{a2}[\\text{H}_2\\text{S}]}{[\\text{H}^+]^2}$, excess $\\text{H}^+$ suppresses $[\\text{S}^{2-}]$ steeply so only ultra-insoluble sulphides ($K_{sp} \\sim 10^{-36}$) exceed $K_{sp}$.',
      },
      {
        id: 'ceq-18',
        category: 'conceptual',
        topic: 'Order of Acid Strength Among Hydrides & Oxyacids',
        statement:
          'Arrange $\\text{HF}, \\text{HCl}, \\text{HBr}, \\text{HI}$ in increasing order of acid strength in water and identify the dominant reason:',
        options: [
          '$\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$, because $\\text{H–X}$ bond dissociation enthalpy drops sharply as halogen size increases',
          '$\\text{HI} < \\text{HBr} < \\text{HCl} < \\text{HF}$, matching halogen electronegativity',
          '$\\text{HCl} < \\text{HBr} < \\text{HI} < \\text{HF}$',
          'All four are equally strong $100\\%$ ionized acids in water',
        ],
        correctIndex: 0,
        explanation:
          'Down Group $17$, $\\text{H–X}$ bond strength weakens rapidly ($\\text{HF}: 570 \\to \\text{HI}: 299\\text{ kJ mol}^{-1}$), making $\\text{HI}$ the strongest acid ($\\text{p}K_a \\approx -10$) and $\\text{HF}$ a weak acid ($\\text{p}K_a \\approx 3.2$).',
      },
      {
        id: 'ceq-19',
        category: 'numerical',
        topic: 'Heterogeneous Kp from Total Dissociation Pressure',
        statement:
          'Solid ammonium hydrosulphide dissociates upon heating inside an evacuated flask: $\\text{NH}_4\\text{HS}(s) \\rightleftharpoons \\text{NH}_3(g) + \\text{H}_2\\text{S}(g)$. If the total equilibrium pressure is $P = 1.20\\text{ atm}$, find $K_p$.',
        options: [
          '$0.36$',
          '$0.60$',
          '$1.44$',
          '$0.72$',
        ],
        correctIndex: 0,
        explanation:
          'Stoichiometry produces equal partial pressures: $p_{\\text{NH}_3} = p_{\\text{H}_2\\text{S}} = \\frac{P}{2} = 0.60\\text{ atm}$. Omitting the solid, $K_p = p_{\\text{NH}_3} p_{\\text{H}_2\\text{S}} = (0.60)(0.60) = 0.36$.',
      },
      {
        id: 'ceq-20',
        category: 'numerical',
        topic: 'PCl5 Dissociation Equilibrium Constant & Pressure',
        statement:
          'For $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$, $K_p = 4.0\\text{ atm}$ at $500\\text{ K}$. If the degree of dissociation $\\alpha = 0.50$ starting from pure $\\text{PCl}_5$, what is the total equilibrium pressure $P$?',
        options: [
          '$2.0\\text{ atm}$',
          '$4.0\\text{ atm}$',
          '$8.0\\text{ atm}$',
          '$12.0\\text{ atm}$',
        ],
        correctIndex: 3,
        explanation:
          'At $\\alpha = 0.5$, equilibrium moles are $0.5\\text{ PCl}_5 + 0.5\\text{ PCl}_3 + 0.5\\text{ Cl}_2 = 1.5\\text{ mol}$, so each gas has mole fraction $\\frac{1}{3}$ and partial pressure $\\frac{P}{3}$. Hence $K_p = \\frac{(P/3)(P/3)}{P/3} = \\frac{P}{3} = 4.0 \\implies P = 12.0\\text{ atm}$.',
      },
      {
        id: 'ceq-21',
        category: 'numerical',
        topic: 'Multiple Equilibrium Combining Constants',
        statement:
          'Given $\\text{N}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{NO}$ ($K_1 = 4.0 \\times 10^{-4}$) and $2\\text{NO} + \\text{O}_2 \\rightleftharpoons 2\\text{NO}_2$ ($K_2 = 2.0 \\times 10^2$) at a fixed $T$, find $K$ for $\\frac{1}{2}\\text{N}_2 + \\text{O}_2 \\rightleftharpoons \\text{NO}_2$.',
        options: [
          '$0.080$',
          '$0.283$',
          '$8.0 \\times 10^{-2}$',
          '$0.200$',
        ],
        correctIndex: 1,
        explanation:
          'Adding the two reactions gives $\\text{N}_2 + 2\\text{O}_2 \\rightleftharpoons 2\\text{NO}_2$ with $K_{12} = K_1 K_2 = 4.0 \\times 10^{-4} \\times 200 = 0.080$. Halving all coefficients gives $K = \\sqrt{0.080} \\approx 0.283$.',
      },
      {
        id: 'ceq-22',
        category: 'numerical',
        topic: 'ICE Table Quadratic Concentration Calculation',
        statement:
          'For $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$, $K_c = 49$ at $700\\text{ K}$. If $1.0\\text{ mol}$ of $\\text{H}_2$ and $1.0\\text{ mol}$ of $\\text{I}_2$ are mixed in a $1.0\\text{ L}$ vessel, find the equilibrium concentration $[\\text{HI}]$.',
        options: [
          '$0.78\\text{ M}$',
          '$1.56\\text{ M}$',
          '$1.40\\text{ M}$',
          '$1.75\\text{ M}$',
        ],
        correctIndex: 1,
        explanation:
          'With reacted amount $x$: $[\\text{H}_2]=[\\text{I}_2]=1-x$, $[\\text{HI}]=2x$. Taking square roots of $\\frac{(2x)^2}{(1-x)^2} = 49$ gives $\\frac{2x}{1-x} = 7 \\implies 2x = 7 - 7x \\implies 9x = 7 \\implies [\\text{HI}] = 2x = \\frac{14}{9} \\approx 1.56\\text{ M}$.',
      },
      {
        id: 'ceq-23',
        category: 'numerical',
        topic: 'pH of Very Dilute Strong Acid ($10^{-8}$ M HCl)',
        statement:
          'What is the pH of an aqueous $1.0 \\times 10^{-8}\\text{ M}$ $\\text{HCl}$ solution at $25^\\circ\\text{C}$ ($K_w = 1.0 \\times 10^{-14}$)? (Note: $\\sqrt{1.01} \\approx 1.005$, $\\log_{10} 1.051 \\approx 0.022$)',
        options: [
          '$8.00$',
          '$7.00$',
          '$6.98$',
          '$6.00$',
        ],
        correctIndex: 2,
        explanation:
          'Because $[\\text{H}^+]_{\\text{acid}}$ is smaller than $10^{-7}\\text{ M}$, charge balance gives $[\\text{H}^+]([\\text{H}^+] - 10^{-8}) = 10^{-14} \\implies [\\text{H}^+] = \\frac{10^{-8} + \\sqrt{10^{-16} + 4\\times 10^{-14}}}{2} \\approx 1.05 \\times 10^{-7}\\text{ M} \\implies \\text{pH} \\approx 6.98$ (slightly acidic, strictly $< 7$).',
      },
      {
        id: 'ceq-24',
        category: 'numerical',
        topic: 'pH of Weak Acid Solution',
        statement:
          'Calculate the pH of a $0.10\\text{ M}$ solution of a weak monoprotic acid $\\text{HA}$ with $K_a = 1.0 \\times 10^{-5}$ at $298\\text{ K}$.',
        options: [
          '$3.0$',
          '$3.5$',
          '$4.0$',
          '$5.0$',
        ],
        correctIndex: 0,
        keyFormula: '$[\\text{H}^+] \\approx \\sqrt{K_a C}$ (when $\\alpha < 0.05$)',
        explanation:
          '$[\\text{H}^+] = \\sqrt{1.0 \\times 10^{-5} \\times 0.10} = \\sqrt{10^{-6}} = 10^{-3}\\text{ M}$, giving $\\text{pH} = 3.0$.',
      },
      {
        id: 'ceq-25',
        category: 'numerical',
        topic: 'pH of Hydrolyzing Weak-Acid / Strong-Base Salt',
        statement:
          'What is the pH of a $0.10\\text{ M}$ aqueous sodium acetate ($\\text{CH}_3\\text{COONa}$) solution at $298\\text{ K}$, given $\\text{p}K_a(\\text{CH}_3\\text{COOH}) = 4.74$ and $\\text{p}K_w = 14.00$?',
        options: [
          '$9.37$',
          '$8.87$',
          '$8.37$',
          '$5.13$',
        ],
        correctIndex: 1,
        keyFormula: '$\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log_{10} C)$',
        explanation:
          'Anionic hydrolysis gives $\\text{pH} = 7 + \\frac{1}{2}(4.74 + \\log_{10}(0.10)) = 7 + \\frac{1}{2}(4.74 - 1) = 7 + 1.87 = 8.87$.',
      },
      {
        id: 'ceq-26',
        category: 'numerical',
        topic: 'Henderson–Hasselbalch Buffer pH',
        statement:
          'A buffer is prepared by mixing $0.10\\text{ M}$ acetic acid ($\\text{p}K_a = 4.74$) and $0.20\\text{ M}$ sodium acetate in the same flask. What is its pH? ($\\log_{10} 2 \\approx 0.30$)',
        options: [
          '$4.44$',
          '$4.74$',
          '$5.04$',
          '$5.34$',
        ],
        correctIndex: 2,
        keyFormula: '$\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\dfrac{[\\text{A}^-]}{[\\text{HA}]}\\right)$',
        explanation:
          '$\\text{pH} = 4.74 + \\log_{10}\\left(\\frac{0.20}{0.10}\\right) = 4.74 + 0.30 = 5.04$.',
      },
      {
        id: 'ceq-27',
        category: 'numerical',
        topic: 'Conjugate Acid–Base Relation ($K_a \\cdot K_b = K_w$)',
        statement:
          'If $K_b$ for aqueous ammonia ($\\text{NH}_3$) at $25^\\circ\\text{C}$ is $1.8 \\times 10^{-5}$, what is $K_a$ for its conjugate acid $\\text{NH}_4^+$?',
        options: [
          '$5.56 \\times 10^{-10}$',
          '$1.8 \\times 10^{-9}$',
          '$5.56 \\times 10^{-9}$',
          '$1.0 \\times 10^{-7}$',
        ],
        correctIndex: 0,
        explanation:
          '$K_a(\\text{NH}_4^+) = \\frac{K_w}{K_b(\\text{NH}_3)} = \\frac{1.0 \\times 10^{-14}}{1.8 \\times 10^{-5}} = 5.56 \\times 10^{-10}$.',
      },
      {
        id: 'ceq-28',
        category: 'numerical',
        topic: 'Molar Solubility from Ksp ($1:2$ Salt)',
        statement:
          'The solubility product of silver chromate ($\\text{Ag}_2\\text{CrO}_4$) at $298\\text{ K}$ is $K_{sp} = 4.0 \\times 10^{-12}$. Calculate its molar solubility $s$ in pure water.',
        options: [
          '$1.0 \\times 10^{-4}\\text{ mol L}^{-1}$',
          '$2.0 \\times 10^{-4}\\text{ mol L}^{-1}$',
          '$2.0 \\times 10^{-6}\\text{ mol L}^{-1}$',
          '$4.0 \\times 10^{-4}\\text{ mol L}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'From $\\text{Ag}_2\\text{CrO}_4(s) \\rightleftharpoons 2\\text{Ag}^+ + \\text{CrO}_4^{2-}$, $K_{sp} = (2s)^2(s) = 4s^3 = 4.0 \\times 10^{-12} \\implies s^3 = 10^{-12} \\implies s = 1.0 \\times 10^{-4}\\text{ mol L}^{-1}$.',
      },
      {
        id: 'ceq-29',
        category: 'numerical',
        topic: 'Common Ion Solubility Suppression',
        statement:
          'Given $K_{sp}(\\text{AgCl}) = 1.8 \\times 10^{-10}$ at $298\\text{ K}$, calculate the molar solubility of $\\text{AgCl}(s)$ in a $0.10\\text{ M}$ aqueous $\\text{NaCl}$ solution.',
        options: [
          '$1.34 \\times 10^{-5}\\text{ M}$',
          '$1.8 \\times 10^{-9}\\text{ M}$',
          '$1.8 \\times 10^{-11}\\text{ M}$',
          '$1.8 \\times 10^{-8}\\text{ M}$',
        ],
        correctIndex: 1,
        explanation:
          'In $0.10\\text{ M NaCl}$, $[\\text{Cl}^-] = 0.10 + s \\approx 0.10\\text{ M}$, so $s = [\\text{Ag}^+] = \\frac{K_{sp}}{0.10} = \\frac{1.8 \\times 10^{-10}}{0.10} = 1.8 \\times 10^{-9}\\text{ M}$.',
      },
      {
        id: 'ceq-30',
        category: 'numerical',
        topic: 'pH on Mixing Equal Volumes of Buffer Components',
        statement:
          '$100\\text{ mL}$ of $0.20\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.74$) is mixed with $100\\text{ mL}$ of $0.10\\text{ M}$ $\\text{NaOH}$. What is the resulting pH?',
        options: [
          '$4.44$',
          '$4.74$',
          '$5.04$',
          '$7.00$',
        ],
        correctIndex: 1,
        explanation:
          'Initial millimoles: $20\\text{ mmol}$ $\\text{CH}_3\\text{COOH}$ and $10\\text{ mmol}$ $\\text{OH}^-$. Neutralization produces $10\\text{ mmol}$ $\\text{CH}_3\\text{COO}^-$ with $10\\text{ mmol}$ $\\text{CH}_3\\text{COOH}$ left (half-equivalence!), giving $\\text{pH} = \\text{p}K_a = 4.74$.',
      },
      {
        id: 'ceq-31',
        category: 'challenger',
        topic: 'Buffer Capacity Perturbation by Strong Acid',
        statement:
          'To $90\\text{ mL}$ of a buffer containing $0.10\\text{ M}$ $\\text{CH}_3\\text{COOH}$ and $0.10\\text{ M}$ $\\text{CH}_3\\text{COONa}$ ($\\text{p}K_a = 4.74$), $10\\text{ mL}$ of $0.10\\text{ M}$ $\\text{HCl}$ is added. Compute the new pH ($\\log_{10} 2 \\approx 0.301$).',
        options: [
          '$4.64$',
          '$4.84$',
          '$4.44$',
          '$3.74$',
        ],
        correctIndex: 0,
        explanation:
          'Initial moles: $9\\text{ mmol}$ $\\text{HA}$ and $9\\text{ mmol}$ $\\text{A}^-$. Adding $1\\text{ mmol}$ $\\text{H}^+$ converts $1\\text{ mmol}$ $\\text{A}^- \\to \\text{HA}$, leaving $10\\text{ mmol}$ $\\text{HA}$ and $8\\text{ mmol}$ $\\text{A}^-$. Thus $\\text{pH} = 4.74 + \\log_{10}(8/10) = 4.74 + (3\\times 0.301 - 1) = 4.74 - 0.097 \\approx 4.64$.',
      },
      {
        id: 'ceq-32',
        category: 'challenger',
        topic: 'Degree of Dissociation from Vapour Density ($D$ vs $d$)',
        statement:
          'Pure $\\text{PCl}_5(g)$ ($M = 208.5\\text{ g mol}^{-1}$, theoretical vapour density $D = 104.25$) is heated in a vessel until at equilibrium $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ the observed vapour density of the equilibrium mixture drops to $d = 69.5$. Calculate its degree of dissociation $\\alpha$.',
        options: [
          '$0.25$',
          '$0.33$',
          '$0.50$',
          '$0.67$',
        ],
        correctIndex: 2,
        keyFormula: '$\\alpha = \\dfrac{D - d}{(n - 1)d}$ (where $1\\text{ mol} \\to n\\text{ mol}$)',
        explanation:
          'Here $n = 2$, so $\\alpha = \\frac{D - d}{d} = \\frac{104.25 - 69.5}{69.5} = \\frac{34.75}{69.5} = 0.50$ ($50\\%$ dissociated).',
      },
      {
        id: 'ceq-33',
        category: 'challenger',
        topic: 'Salt of Weak Acid & Weak Base pH ($NH4CH3COO / NH4CN$)',
        statement:
          'For $\\text{NH}_4\\text{CN}$ in water at $298\\text{ K}$, given $\\text{p}K_a(\\text{HCN}) = 9.20$ and $\\text{p}K_b(\\text{NH}_4\\text{OH}) = 4.76$, calculate the pH of a $0.10\\text{ M}$ $\\text{NH}_4\\text{CN}$ solution (ignoring tiny $C$ dependence when $K_h < 1$):',
        options: [
          '$9.22$',
          '$7.00$',
          '$4.78$',
          '$8.22$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$',
        explanation:
          'For a salt of weak acid and weak base, $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b) = 7 + \\frac{1}{2}(9.20 - 4.76) = 7 + 2.22 = 9.22$ (concentration-independent in the standard regime).',
      },
      {
        id: 'ceq-34',
        category: 'challenger',
        topic: 'Selective Fractional Precipitation of Mixed Halides',
        statement:
          'An aqueous solution is $0.10\\text{ M}$ in $\\text{Cl}^-$ and $0.10\\text{ M}$ in $\\text{I}^-$. Aqueous $\\text{AgNO}_3$ is added slowly. Given $K_{sp}(\\text{AgCl}) = 1.8 \\times 10^{-10}$ and $K_{sp}(\\text{AgI}) = 8.1 \\times 10^{-17}$, what is $[\\text{I}^-]$ remaining in solution just when $\\text{AgCl}(s)$ begins to precipitate?',
        options: [
          '$4.5 \\times 10^{-8}\\text{ M}$',
          '$1.8 \\times 10^{-9}\\text{ M}$',
          '$8.1 \\times 10^{-16}\\text{ M}$',
          '$4.5 \\times 10^{-10}\\text{ M}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{AgI}$ precipitates first. $\\text{AgCl}$ starts precipitating when $[\\text{Ag}^+] = \\frac{K_{sp}(\\text{AgCl})}{[\\text{Cl}^-]} = \\frac{1.8 \\times 10^{-10}}{0.10} = 1.8 \\times 10^{-9}\\text{ M}$. At that instant, $[\\text{I}^-] = \\frac{K_{sp}(\\text{AgI})}{[\\text{Ag}^+]} = \\frac{8.1 \\times 10^{-17}}{1.8 \\times 10^{-9}} = 4.5 \\times 10^{-8}\\text{ M}$.',
      },
      {
        id: 'ceq-35',
        category: 'challenger',
        topic: 'van ’t Hoff Equation — Temperature Scaling of Equilibrium Constant',
        statement:
          'An endothermic reaction has $\\Delta_r H^\\circ = +57.44\\text{ kJ mol}^{-1}$ and $K_1 = 10^{-2}$ at $T_1 = 300\\text{ K}$. Assuming constant $\\Delta_r H^\\circ$, estimate $K_2$ at $T_2 = 600\\text{ K}$ ($2.303 R \\approx 19.147\\text{ J K}^{-1}\\text{ mol}^{-1}$).',
        options: [
          '$1.0$',
          '$10^2$',
          '$10^3$',
          '$10^{-1}$',
        ],
        correctIndex: 2,
        keyFormula: '$\\log_{10}\\!\\left(\\dfrac{K_2}{K_1}\\right) = \\dfrac{\\Delta_r H^\\circ}{2.303\\,R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$',
        explanation:
          '$\\frac{\\Delta H^\\circ}{2.303 R} = \\frac{57440}{19.147} = 3000\\text{ K}$. Then $\\log_{10}(K_2/K_1) = 3000\\left(\\frac{1}{300} - \\frac{1}{600}\\right) = 3000 \\times \\frac{1}{600} = 5 \\implies K_2 = 10^{-2} \\times 10^5 = 10^3$.',
      },
      {
        id: 'ceq-36',
        category: 'challenger',
        topic: 'pH on Mixing Strong Acid and Strong Base Beyond Neutrality',
        statement:
          '$200\\text{ mL}$ of an aqueous $\\text{HCl}$ solution at $\\text{pH} = 2.0$ is mixed with $300\\text{ mL}$ of an aqueous $\\text{NaOH}$ solution at $\\text{pH} = 12.0$ at $298\\text{ K}$. Find the pH of the resulting $500\\text{ mL}$ solution ($\\log_{10} 2 \\approx 0.301$).',
        options: [
          '$11.30$',
          '$11.70$',
          '$12.00$',
          '$2.70$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{H}^+$ moles $= 0.200\\text{ L} \\times 10^{-2}\\text{ M} = 2.0\\text{ mmol}$; $\\text{OH}^-$ moles $= 0.300\\text{ L} \\times 10^{-2}\\text{ M} = 3.0\\text{ mmol}$. Excess $\\text{OH}^- = 1.0\\text{ mmol}$ in $500\\text{ mL}$, so $[\\text{OH}^-] = \\frac{1.0}{500} = 2.0 \\times 10^{-3}\\text{ M}$. Thus $\\text{pOH} = 3 - \\log 2 = 2.70$, and $\\text{pH} = 14 - 2.70 = 11.30$.',
      },
      {
        id: 'ceq-37',
        category: 'challenger',
        topic: 'Stepwise Diprotic Equilibrium: Sulfide Concentration in Saturated H2S',
        statement:
          'A saturated aqueous solution is $0.10\\text{ M}$ in $\\text{H}_2\\text{S}$ ($K_{a1} = 1.0 \\times 10^{-7}$, $K_{a2} = 1.0 \\times 10^{-14}$). What is the equilibrium sulfide ion concentration $[\\text{S}^{2-}]$ in (i) pure water, and (ii) a solution buffered at $\\text{pH} = 1.0$, respectively?',
        options: [
          '$1.0 \\times 10^{-14}\\text{ M}$ and $1.0 \\times 10^{-20}\\text{ M}$',
          '$1.0 \\times 10^{-7}\\text{ M}$ and $1.0 \\times 10^{-14}\\text{ M}$',
          '$1.0 \\times 10^{-21}\\text{ M}$ and $1.0 \\times 10^{-14}\\text{ M}$',
          '$1.0 \\times 10^{-11}\\text{ M}$ and $1.0 \\times 10^{-20}\\text{ M}$',
        ],
        correctIndex: 0,
        explanation:
          'In pure $\\text{H}_2\\text{S}$, $K_{a1} \\gg K_{a2} \\implies [\\text{H}^+] \\approx [\\text{HS}^-]$, so $[\\text{S}^{2-}] = K_{a2}\\frac{[\\text{HS}^-]}{[\\text{H}^+]} \\approx K_{a2} = 1.0 \\times 10^{-14}\\text{ M}$. At $\\text{pH} = 1.0$ ($[\\text{H}^+] = 0.1\\text{ M}$), $[\\text{S}^{2-}] = \\frac{K_{a1}K_{a2}[\\text{H}_2\\text{S}]}{[\\text{H}^+]^2} = \\frac{10^{-21}(0.1)}{0.01} = 1.0 \\times 10^{-20}\\text{ M}$.',
      },
      {
        id: 'ceq-38',
        category: 'challenger',
        topic: 'pH-Dependent Solubility of Sparingly Soluble Weak-Acid Salt',
        statement:
          'A saturated solution of $\\text{CaF}_2$ ($K_{sp} = 4.0 \\times 10^{-11}$) is buffered at $\\text{pH} = 2.00$ ($[\\text{H}^+] = 1.0 \\times 10^{-2}\\text{ M}$). Given $K_a(\\text{HF}) = 1.0 \\times 10^{-3}$, compute the molar solubility $s = [\\text{Ca}^{2+}]$ in this buffered solution.',
        options: [
          '$2.0 \\times 10^{-4}\\text{ M}$',
          '$1.07 \\times 10^{-3}\\text{ M}$',
          '$4.0 \\times 10^{-3}\\text{ M}$',
          '$2.2 \\times 10^{-4}\\text{ M}$',
        ],
        correctIndex: 1,
        explanation:
          'Mass balance gives $[\\text{F}^-] + [\\text{HF}] = 2s \\implies [\\text{F}^-]\\left(1 + \\frac{[\\text{H}^+]}{K_a}\\right) = 2s$. With $\\frac{[\\text{H}^+]}{K_a} = \\frac{10^{-2}}{10^{-3}} = 10$, $[\\text{F}^-] = \\frac{2s}{11}$. Substituting into $K_{sp}$ yields $s\\left(\\frac{2s}{11}\\right)^2 = 4.0 \\times 10^{-11} \\implies s^3 = 1.21 \\times 10^{-9} \\implies s \\approx 1.07 \\times 10^{-3}\\text{ M}$.',
      },
      {
        id: 'ceq-39',
        category: 'challenger',
        topic: 'Non-Standard Free Energy & Reaction Direction Calculation',
        statement:
          'For $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ at $500\\text{ K}$, $K_p = 1.0 \\times 10^{-4}$ ($\\text{bar}^{-2}$). If partial pressures are $p_{\\text{N}_2} = 1.0\\text{ bar}$, $p_{\\text{H}_2} = 2.0\\text{ bar}$, and $p_{\\text{NH}_3} = 0.020\\text{ bar}$, evaluate $Q_p$ and determine the spontaneous reaction direction.',
        options: [
          '$Q_p = 5.0 \\times 10^{-5} < K_p$; forward ($\\text{NH}_3$ forms)',
          '$Q_p = 2.0 \\times 10^{-4} > K_p$; reverse ($\\text{NH}_3$ decomposes)',
          '$Q_p = 1.0 \\times 10^{-4} = K_p$; at equilibrium',
          '$Q_p = 4.0 \\times 10^{-4} > K_p$; reverse',
        ],
        correctIndex: 0,
        explanation:
          '$Q_p = \\frac{p_{\\text{NH}_3}^2}{p_{\\text{N}_2} p_{\\text{H}_2}^3} = \\frac{(0.020)^2}{(1.0)(2.0)^3} = \\frac{4.0 \\times 10^{-4}}{8.0} = 5.0 \\times 10^{-5}$. Since $Q_p < K_p$, $\\Delta_r G < 0$ and the reaction proceeds forward to produce more $\\text{NH}_3$.',
      },
      {
        id: 'ceq-40',
        category: 'challenger',
        topic: 'Exact Weak Acid pH Without Neglecting α (Quadratic Criterion)',
        statement:
          'Why does the simplified formula $[\\text{H}^+] \\approx \\sqrt{K_a C}$ fail for $0.010\\text{ M}$ chloroacetic acid ($K_a = 1.4 \\times 10^{-3}$), and what is its true degree of ionization $\\alpha$?',
        options: [
          'Because $\\frac{K_a}{C} = 0.14 > 0.05$ violates $\\alpha \\ll 1$; solving $\\frac{0.01\\alpha^2}{1-\\alpha} = 0.0014$ gives $\\alpha \\approx 0.31$ (whereas $\\sqrt{K_a/C} = 0.374$ overestimates)',
          'Because chloroacetic acid is a strong acid with $\\alpha = 1.00$',
          'Because $\\sqrt{K_a C}$ always underestimates $[\\text{H}^+]$',
          'Because $K_a$ changes with concentration $C$',
        ],
        correctIndex: 0,
        explanation:
          'Solving $\\alpha^2 + 0.14\\alpha - 0.14 = 0$ gives $\\alpha = \\frac{-0.14 + \\sqrt{0.0196 + 0.56}}{2} = \\frac{-0.14 + 0.761}{2} \\approx 0.31$, significantly below the naive approximation $\\sqrt{0.14} = 0.374$.',
      },
    ],
  },

  'chem-redox': {
    chapterLabel: 'Chapter 09',
    title: 'Redox Reactions — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (16 Conceptual, 14 Numerical, 10 Challengers) covering classical and electronic redox concepts, oxidation number rules and paradoxes, disproportionation, balancing half-reactions in acidic/basic media, equivalents/titrations, and electrode processes.',
    storageKey: 'imp_q_chem_redox_v1',
    questions: [
      {
        id: 'crd-1',
        category: 'conceptual',
        topic: 'Classical & Electronic Definitions of Redox',
        statement:
          'Identify the reaction among the following that is NOT a redox process:',
        options: [
          '$2\\text{KClO}_3(s) \\to 2\\text{KCl}(s) + 3\\text{O}_2(g)$',
          '$\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$',
          '$\\text{Zn}(s) + \\text{CuSO}_4(aq) \\to \\text{ZnSO}_4(aq) + \\text{Cu}(s)$',
          '$2\\text{H}_2\\text{O}_2(aq) \\to 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g)$',
        ],
        correctIndex: 1,
        explanation:
          'In $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$, oxidation states remain unchanged throughout ($\\text{Ca}: +2$, $\\text{C}: +4$, $\\text{O}: -2$). All other three involve electron transfer and oxidation-number shifts.',
      },
      {
        id: 'crd-2',
        category: 'conceptual',
        topic: 'Electronic Concept: Oxidizing vs Reducing Agent',
        statement:
          'In the reaction $\\text{Fe}_2\\text{O}_3(s) + 3\\text{CO}(g) \\to 2\\text{Fe}(l) + 3\\text{CO}_2(g)$, identify the species undergoing reduction and the reducing agent (reductant), respectively:',
        options: [
          '$\\text{Fe}_2\\text{O}_3$ ($\\text{Fe}^{3+} \\to \\text{Fe}^0$) is reduced, and $\\text{CO}$ is the reducing agent',
          '$\\text{CO}$ is reduced, and $\\text{Fe}_2\\text{O}_3$ is the reducing agent',
          'Both $\\text{Fe}_2\\text{O}_3$ and $\\text{CO}$ are oxidized',
          '$\\text{O}^{2-}$ is oxidized to $\\text{CO}_2$',
        ],
        correctIndex: 0,
        explanation:
          'Iron’s oxidation state drops from $+3$ to $0$ (gain of $e^-$ = reduction), whereas Carbon’s oxidation state rises from $+2$ in $\\text{CO}$ to $+4$ in $\\text{CO}_2$ (loss of $e^-$ = oxidation), making $\\text{CO}$ the reducing agent.',
      },
      {
        id: 'crd-3',
        category: 'conceptual',
        topic: 'Disproportionation Criterion',
        statement:
          'Which of the following oxoanions CANNOT undergo disproportionation in aqueous solution?',
        options: [
          '$\\text{ClO}^-$ ($\\text{Cl} = +1$)',
          '$\\text{ClO}_2^-$ ($\\text{Cl} = +3$)',
          '$\\text{ClO}_3^-$ ($\\text{Cl} = +5$)',
          '$\\text{ClO}_4^-$ ($\\text{Cl} = +7$)',
        ],
        correctIndex: 3,
        explanation:
          'To disproportionate, an element must be able to move both UP and DOWN in oxidation state. In perchlorate ($\\text{ClO}_4^-$), Chlorine is already at its maximum $+7$ oxidation state and can only be reduced.',
      },
      {
        id: 'crd-4',
        category: 'conceptual',
        topic: 'Special Oxidation States: Oxygen & Hydrogen Compounds',
        statement:
          'What are the oxidation numbers of Oxygen in $\\text{OF}_2$, $\\text{O}_2\\text{F}_2$, $\\text{KO}_2$ (potassium superoxide), and $\\text{H}_2\\text{O}_2$, respectively?',
        options: [
          '$+2,\\ +1,\\ -\\frac{1}{2},\\ -1$',
          '$-2,\\ -1,\\ -\\frac{1}{2},\\ -1$',
          '$+2,\\ +2,\\ -1,\\ -2$',
          '$-2,\\ +1,\\ -1,\\ -1$',
        ],
        correctIndex: 0,
        explanation:
          'Fluorine is always $-1$ in compounds, giving $\\text{O} = +2$ in $\\text{OF}_2$ and $+1$ in $\\text{O}_2\\text{F}_2$. Potassium is $+1$ in $\\text{KO}_2$, giving $\\text{O} = -\\frac{1}{2}$ (superoxide), and peroxide $\\text{H}_2\\text{O}_2$ has $\\text{O} = -1$.',
      },
      {
        id: 'crd-5',
        category: 'conceptual',
        topic: 'Oxidation Number vs Valency / Covalency',
        statement:
          'In Hydrazoic acid ($\\text{HN}_3$), Carbon suboxide ($\\text{C}_3\\text{O}_2$), and Sodium tetrathionate ($\\text{Na}_2\\text{S}_4\\text{O}_6$), why do the calculated average oxidation numbers of $\\text{N}, \\text{C}$, and $\\text{S}$ come out fractional ($-\\frac{1}{3}, +\\frac{4}{3}, +2.5$)?',
        options: [
          'Atoms actually transfer fractional electrons across bonds',
          'Average oxidation number averages non-equivalent atoms of the same element in the molecule (e.g., $\\text{S}_4\\text{O}_6^{2-}$ has two terminal $+5$ sulfurs and two central $0$ sulfurs)',
          'Hydrogens in hydrazoic acid have fractional $+1/3$ charge',
          'Fractional oxidation numbers occur only in ionic crystals',
        ],
        correctIndex: 1,
        explanation:
          'Chemically distinct atoms of the same element carry integer oxidation numbers ($+5, 0, 0, +5$ in $\\text{O}_3\\text{S–S–S–SO}_3^{2-}$, average $+2.5$; and $+2, 0, +2$ in $\\text{O=C=C=C=O}$, average $+\\frac{4}{3}$).',
      },
      {
        id: 'crd-6',
        category: 'conceptual',
        topic: 'Stock Notation for Transition Metal Compounds',
        statement:
          'Express the Stock notation names of $\\text{Fe}_2(\\text{SO}_4)_3$, $\\text{MnO}_2$, and $\\text{K}_2\\text{Cr}_2\\text{O}_7$:',
        options: [
          'Iron(III) sulfate, Manganese(IV) oxide, Potassium dichromate(VI)',
          'Iron(II) sulfate, Manganese(II) oxide, Potassium dichromate(VII)',
          'Iron(III) sulfite, Manganese(IV) oxide, Potassium chromate(III)',
          'Iron(VI) sulfate, Manganese(IV) oxide, Potassium dichromate(VI)',
        ],
        correctIndex: 0,
        explanation:
          'Stock notation places the oxidation number of the central/metallic element as a Roman numeral in parentheses: $\\text{Fe}(+3)$, $\\text{Mn}(+4)$, $\\text{Cr}(+6)$.',
      },
      {
        id: 'crd-7',
        category: 'conceptual',
        topic: 'Types of Redox Reactions: Combination, Decomposition, Displacement',
        statement:
          'Classify the reaction $\\text{P}_4(s) + 3\\text{OH}^-(aq) + 3\\text{H}_2\\text{O}(l) \\to \\text{PH}_3(g) + 3\\text{H}_2\\text{PO}_2^-(aq)$:',
        options: [
          'Comproportionation',
          'Disproportionation',
          'Metal displacement',
          'Acid–base neutralization (non-redox)',
        ],
        correctIndex: 1,
        explanation:
          'Elemental white phosphorus ($\\text{P} = 0$) is simultaneously reduced to phosphine ($\\text{P} = -3$ in $\\text{PH}_3$) and oxidized to hypophosphite ($\\text{P} = +1$ in $\\text{H}_2\\text{PO}_2^-$).',
      },
      {
        id: 'crd-8',
        category: 'conceptual',
        topic: 'Fluorine Disproportionation vs Oxidation of Water',
        statement:
          'Whereas $\\text{Cl}_2, \\text{Br}_2$, and $\\text{I}_2$ disproportionate in cold dilute $\\text{NaOH}$ to halide ($\\text{X}^-$) and hypohalite ($\\text{XO}^-$), why does $\\text{F}_2$ NOT show this disproportionation?',
        options: [
          'Fluorine is the most electronegative element and CANNOT exhibit any positive oxidation state ($\\text{FO}^-$ does not form analogously; instead $\\text{F}_2$ oxidizes $\\text{H}_2\\text{O}/\\text{OH}^-$ to $\\text{O}_2/\\text{OF}_2$)',
          'Fluorine cannot oxidize $\\text{OH}^-$',
          'Fluorine has a lower reduction potential than $\\text{I}_2$',
          '$\\text{NaF}$ is insoluble in water',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{F}$ never adopts $+1$ in $\\text{FO}^-$ inside aqueous base ($2\\text{F}_2 + 2\\text{OH}^- \\to 2\\text{F}^- + \\text{OF}_2 + \\text{H}_2\\text{O}$ in dilute cold base, or $\\text{O}_2$ in excess/concentrated base), $\\text{F}_2$ cannot disproportionate.',
      },
      {
        id: 'crd-9',
        category: 'conceptual',
        topic: 'Paradoxical Non-Redox Decomposition? (NH4NO3 vs CaCO3)',
        statement:
          'Why is the thermal decomposition of ammonium nitrate ($\\text{NH}_4\\text{NO}_3 \\to \\text{N}_2\\text{O} + 2\\text{H}_2\\text{O}$) classified as a comproportionation redox reaction even though only one compound appears on the reactant side?',
        options: [
          'The two nitrogen atoms start in distinct oxidation states ($-3$ in $\\text{NH}_4^+$ and $+5$ in $\\text{NO}_3^-$) and converge to $+1$ in $\\text{N}_2\\text{O}$',
          'Hydrogen changes oxidation state from $+1$ to $0$',
          'Oxygen changes from $-2$ to $0$',
          'Both nitrogens start at $+1$ and split to $-3$ and $+5$',
        ],
        correctIndex: 0,
        explanation:
          'Intramolecular redox / comproportionation: $\\text{N}(-3)$ oxidizes and $\\text{N}(+5)$ reduces, converging to the intermediate $+1$ oxidation state in $\\text{N}_2\\text{O}$.',
      },
      {
        id: 'crd-10',
        category: 'conceptual',
        topic: 'Galvanic Cell & Activity Series Single Displacement',
        statement:
          'Given standard reduction potentials $E^\\circ(\\text{Ag}^+/\\text{Ag}) = +0.80\\text{ V}$, $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$, $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V}$, which spontaneous reaction will NOT occur when the indicated reactants are mixed at standard conditions?',
        options: [
          '$\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$',
          '$\\text{Cu}(s) + 2\\text{Ag}^+(aq) \\to \\text{Cu}^{2+}(aq) + 2\\text{Ag}(s)$',
          '$\\text{Cu}(s) + \\text{Zn}^{2+}(aq) \\to \\text{Cu}^{2+}(aq) + \\text{Zn}(s)$',
          '$\\text{Zn}(s) + 2\\text{Ag}^+(aq) \\to \\text{Zn}^{2+}(aq) + 2\\text{Ag}(s)$',
        ],
        correctIndex: 2,
        explanation:
          'For $\\text{Cu}(s) + \\text{Zn}^{2+} \\to \\text{Cu}^{2+} + \\text{Zn}(s)$, $E^\\circ_{\\text{cell}} = -0.76 - (+0.34) = -1.10\\text{ V} < 0$, so copper cannot reduce $\\text{Zn}^{2+}$.',
      },
      {
        id: 'crd-11',
        category: 'conceptual',
        topic: 'Electrochemical Cell Notation & Salt Bridge Function',
        statement:
          'In the Daniell cell $\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Cu}^{2+}(aq) \\mid \\text{Cu}(s)$, which pair correctly identifies the anode, electron flow direction in the external wire, and anion migration inside the salt bridge?',
        options: [
          'Anode: $\\text{Zn}$; electrons flow $\\text{Zn} \\to \\text{Cu}$; salt-bridge anions ($\\text{NO}_3^-/\\text{Cl}^-$) migrate into the $\\text{Zn}^{2+}$ anode compartment',
          'Anode: $\\text{Cu}$; electrons flow $\\text{Cu} \\to \\text{Zn}$; salt-bridge anions migrate to cathode',
          'Anode: $\\text{Zn}$; electrons flow $\\text{Zn} \\to \\text{Cu}$; salt-bridge anions migrate into the $\\text{Cu}^{2+}$ cathode compartment',
          'Cathode: $\\text{Zn}$; protons carry current through the metallic wire',
        ],
        correctIndex: 0,
        explanation:
          'Oxidation occurs at the $\\text{Zn}$ anode releasing electrons through the wire to the $\\text{Cu}$ cathode; to preserve electrical neutrality as $\\text{Zn}^{2+}$ builds up in the left half-cell, salt-bridge anions migrate toward the anode compartment.',
      },
      {
        id: 'crd-12',
        category: 'conceptual',
        topic: 'Competitive Electron Transfer in Metals vs Non-Metals',
        statement:
          'Which halogen is the strongest oxidizing agent in aqueous solution, and can $\\text{Br}_2(aq)$ oxidize $\\text{Cl}^-(aq)$ to $\\text{Cl}_2$?',
        options: [
          '$\\text{F}_2$ is the strongest oxidant; No, because $E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = +1.36\\text{ V} > E^\\circ(\\text{Br}_2/\\text{Br}^-) = +1.09\\text{ V}$ (instead $\\text{Cl}_2$ oxidizes $\\text{Br}^-$ and $\\text{I}^-$)',
          '$\\text{Cl}_2$ is strongest; Yes, $\\text{Br}_2$ oxidizes $\\text{Cl}^-$',
          '$\\text{I}_2$ is strongest; No',
          '$\\text{F}_2$ is strongest; Yes, $\\text{Br}_2$ oxidizes $\\text{Cl}^-$',
        ],
        correctIndex: 0,
        explanation:
          'Halogen oxidizing power follows $E^\\circ$: $\\text{F}_2 (+2.87\\text{ V}) > \\text{Cl}_2 (+1.36\\text{ V}) > \\text{Br}_2 (+1.09\\text{ V}) > \\text{I}_2 (+0.54\\text{ V})$, so only a higher-potential halogen displaces lower halide ions.',
      },
      {
        id: 'crd-13',
        category: 'conceptual',
        topic: 'Dual Role of H2O2 & SO2 as Oxidant and Reductant',
        statement:
          'Why can $\\text{H}_2\\text{O}_2$, $\\text{SO}_2$, and $\\text{HNO}_2$ act as BOTH oxidizing and reducing agents, whereas $\\text{KMnO}_4$ and $\\text{HNO}_3$ act ONLY as oxidizing agents?',
        options: [
          'The central atom in $\\text{H}_2\\text{O}_2$ ($\\text{O} = -1$), $\\text{SO}_2$ ($\\text{S} = +4$), and $\\text{HNO}_2$ ($\\text{N} = +3$) sits in an intermediate oxidation state, whereas $\\text{Mn}(+7)$ and $\\text{N}(+5)$ sit at their maximum possible oxidation states',
          '$\\text{KMnO}_4$ and $\\text{HNO}_3$ are at their minimum oxidation states',
          '$\\text{H}_2\\text{O}_2$ can only gain electrons',
          'Intermediate oxidation states cannot participate in redox reactions',
        ],
        correctIndex: 0,
        explanation:
          'Species in maximum oxidation states can only accept electrons (oxidants), minimum states ($\\text{H}_2\\text{S}, \\text{HI}, \\text{NH}_3$) only lose electrons (reductants), and intermediate states can move in either direction.',
      },
      {
        id: 'crd-14',
        category: 'conceptual',
        topic: 'Standard Hydrogen Electrode (SHE) Convention',
        statement:
          'What are the standard operating conditions and assigned electrode potential of the Standard Hydrogen Electrode (SHE)?',
        options: [
          '$p_{\\text{H}_2} = 1\\text{ bar}$, $[\\text{H}^+] = 1.0\\text{ M}$ at $298\\text{ K}$ on platinized $\\text{Pt}$; $E^\\circ(\\text{H}^+/\\text{H}_2) \\equiv 0.00\\text{ V}$ by definition at all temperatures',
          '$p_{\\text{H}_2} = 10\\text{ bar}$, $[\\text{H}^+] = 0.1\\text{ M}$; $E^\\circ = +1.00\\text{ V}$',
          '$[\\text{OH}^-] = 1.0\\text{ M}$ on pure gold electrode; $E^\\circ = -0.83\\text{ V}$',
          'Pure $\\text{H}_2\\text{O}$ at $\\text{pH} = 7$; $E^\\circ = 0.00\\text{ V}$',
        ],
        correctIndex: 0,
        explanation:
          'SHE uses $\\text{H}_2(g)$ at $1\\text{ bar}$ bubbling over platinized $\\text{Pt}$ dipped in $1\\text{ M}$ $\\text{H}^+(aq)$ and serves as the universal zero reference ($0.00\\text{ V}$).',
      },
      {
        id: 'crd-15',
        category: 'conceptual',
        topic: 'Reagent Indicator Self-Detection in Redox Titration',
        statement:
          'In $\\text{MnO}_4^-$ vs $\\text{C}_2\\text{O}_4^{2-}$ titrations, $\\text{KMnO}_4$ acts as a self-indicator, whereas $\\text{K}_2\\text{Cr}_2\\text{O}_7$ titrations require an external indicator (like diphenylamine). Why?',
        options: [
          'Purple $\\text{MnO}_4^-$ turns colourless $\\text{Mn}^{2+}$ so one excess drop turns the flask faint pink, whereas orange $\\text{Cr}_2\\text{O}_7^{2-}$ turns deep green $\\text{Cr}^{3+}$, masking the tiny excess orange colour',
          '$\\text{K}_2\\text{Cr}_2\\text{O}_7$ is completely colourless in water',
          '$\\text{Mn}^{2+}$ is deep blue in acidic solution',
          '$\\text{Cr}_2\\text{O}_7^{2-}$ does not oxidize $\\text{Fe}^{2+}$',
        ],
        correctIndex: 0,
        explanation:
          'Very low $[\\text{MnO}_4^-]$ gives intense pink against virtually colourless dilute $\\text{Mn}^{2+}$, whereas $\\text{Cr}^{3+}$ is strongly green so a tiny excess of orange $\\text{Cr}_2\\text{O}_7^{2-}$ is obscured.',
      },
      {
        id: 'crd-16',
        category: 'conceptual',
        topic: 'Iodimetry vs Iodometry Distinction',
        statement:
          'How does iodimetric titration differ from iodometric titration?',
        options: [
          'Iodimetry directly titrates reductants using a standard $\\text{I}_2$ solution; iodometry uses an oxidant (like $\\text{Cu}^{2+}$ or $\\text{Cr}_2\\text{O}_7^{2-}$) to liberate $\\text{I}_2$ from excess $\\text{I}^-$ and then titrates the liberated $\\text{I}_2$ with standard $\\text{Na}_2\\text{S}_2\\text{O}_3$',
          'Both are identical direct titrations using $\\text{KI}$ as primary standard',
          'Iodometry never uses thiosulfate or starch',
          'Starch indicator turns yellow in the presence of $\\text{I}_3^-$',
        ],
        correctIndex: 0,
        explanation:
          'Iodimetry directly delivers standard $\\text{I}_2$ (as $\\text{I}_3^-$); iodometry is an indirect back-titration of $\\text{I}_2$ generated in situ from excess $\\text{KI}$ against $\\text{S}_2\\text{O}_3^{2-} \\to \\text{S}_4\\text{O}_6^{2-}$.',
      },
      {
        id: 'crd-17',
        category: 'numerical',
        topic: 'Determining Oxidation Numbers in Oxyanions & Peroxides',
        statement:
          'Find the oxidation states of the underlined atoms in $\\underline{\\text{Cr}}_2\\text{O}_7^{2-}$, $\\text{H}_2\\underline{\\text{S}}\\text{O}_5$ (Caro’s acid, having one $-\\text{O–O}-$ bond), and $\\underline{\\text{Fe}}\\text{S}_2$ (iron pyrites):',
        options: [
          '$+6,\\ +6,\\ +2$',
          '$+6,\\ +8,\\ +4$',
          '$+7,\\ +6,\\ +2$',
          '$+6,\\ +4,\\ +3$',
        ],
        correctIndex: 0,
        explanation:
          'In $\\text{Cr}_2\\text{O}_7^{2-}$: $2x - 14 = -2 \\implies +6$. In $\\text{H}_2\\text{SO}_5$ (two $-\\text{O}-$ at $-1$ and three $\\text{O}$ at $-2$): $+2 + x + 2(-1) + 3(-2) = 0 \\implies +6$. In pyrites $\\text{Fe}^{2+}(\\text{S}_2^{2-})$, $\\text{Fe}$ is $+2$ (disulfide anion).',
      },
      {
        id: 'crd-18',
        category: 'numerical',
        topic: 'Oxidation State of Nitrogen in Bleaching Powder & Mixed Salt',
        statement:
          'Calculate the oxidation states of the two non-equivalent chlorine atoms in bleaching powder, $\\text{Ca(OCl)Cl}$:',
        options: [
          '$0$ and $0$',
          '$+1$ and $-1$',
          '$+3$ and $-1$',
          '$+2$ and $-2$',
        ],
        correctIndex: 1,
        explanation:
          'Writing $\\text{Ca(OCl)Cl}$ ionically as $\\text{Ca}^{2+}(\\text{OCl}^-)(\\text{Cl}^-)$: in hypochlorite $\\text{OCl}^-$, $\\text{O} = -2 \\implies \\text{Cl} = +1$; in chloride $\\text{Cl}^-$, $\\text{Cl} = -1$. (Their average is $0$.)',
      },
      {
        id: 'crd-19',
        category: 'numerical',
        topic: 'Balancing Redox Equation in Acidic Medium',
        statement:
          'When the ionic equation $a\\,\\text{Cr}_2\\text{O}_7^{2-} + b\\,\\text{Fe}^{2+} + c\\,\\text{H}^+ \\to d\\,\\text{Cr}^{3+} + e\\,\\text{Fe}^{3+} + f\\,\\text{H}_2\\text{O}$ is balanced with smallest positive integers, find $(a, b, c)$:',
        options: [
          '$(1, 6, 14)$',
          '$(1, 3, 14)$',
          '$(2, 6, 14)$',
          '$(1, 6, 7)$',
        ],
        correctIndex: 0,
        explanation:
          'Half-reactions: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$ and $6(\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-)$, giving $a = 1, b = 6, c = 14$.',
      },
      {
        id: 'crd-20',
        category: 'numerical',
        topic: 'Balancing Disproportionation in Basic Medium',
        statement:
          'Balance the alkaline disproportionation $x\\,\\text{Cl}_2 + y\\,\\text{OH}^- \\to z\\,\\text{Cl}^- + w\\,\\text{ClO}_3^- + u\\,\\text{H}_2\\text{O}$ in smallest integers. What is the ratio $x : y : w$?',
        options: [
          '$3 : 6 : 1$',
          '$1 : 2 : 1$',
          '$3 : 3 : 1$',
          '$6 : 6 : 2$',
        ],
        correctIndex: 0,
        explanation:
          'Reduction ($0 \\to -1$, $1\\,e^-$) and oxidation ($0 \\to +5$, $5\\,e^-$) require $5\\text{ Cl}^-$ per $1\\text{ ClO}_3^-$: $3\\text{Cl}_2 + 6\\text{OH}^- \\to 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$, so $x:y:w = 3:6:1$.',
      },
      {
        id: 'crd-21',
        category: 'numerical',
        topic: 'Equivalent Weight in Acidic vs Alkaline Permanganate',
        statement:
          'If $M = 158\\text{ g mol}^{-1}$ is the molar mass of $\\text{KMnO}_4$, what are its equivalent weights in (i) strongly acidic medium ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$), (ii) neutral/faintly alkaline medium ($\\text{MnO}_4^- \\to \\text{MnO}_2$), and (iii) strongly alkaline medium ($\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$)?',
        options: [
          '$\\dfrac{M}{5},\\ \\dfrac{M}{3},\\ \\dfrac{M}{1}$ ($31.6,\\ 52.7,\\ 158$)',
          '$\\dfrac{M}{7},\\ \\dfrac{M}{4},\\ \\dfrac{M}{2}$',
          '$\\dfrac{M}{5},\\ \\dfrac{M}{5},\\ \\dfrac{M}{3}$',
          '$\\dfrac{M}{3},\\ \\dfrac{M}{5},\\ \\dfrac{M}{1}$',
        ],
        correctIndex: 0,
        explanation:
          'Change in $\\text{Mn}$ oxidation state from $+7$: to $+2$ gives $n = 5$ ($E = M/5 = 31.6$); to $+4$ gives $n = 3$ ($E = M/3 = 52.7$); to $+6$ gives $n = 1$ ($E = M/1 = 158$).',
      },
      {
        id: 'crd-22',
        category: 'numerical',
        topic: 'Redox Balancing of Permanganate + Oxalate Ion',
        statement:
          'How many moles of $\\text{CO}_2(g)$ are produced when $2.0\\text{ mol}$ of $\\text{KMnO}_4$ reacts completely with excess sodium oxalate ($\\text{Na}_2\\text{C}_2\\text{O}_4$) in warm dilute $\\text{H}_2\\text{SO}_4$?',
        options: [
          '$5.0\\text{ mol}$',
          '$10.0\\text{ mol}$',
          '$2.0\\text{ mol}$',
          '$4.0\\text{ mol}$',
        ],
        correctIndex: 1,
        explanation:
          'Balanced equation: $2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\to 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$. Therefore $2.0\\text{ mol}$ $\\text{MnO}_4^-$ yields $10.0\\text{ mol}$ $\\text{CO}_2$.',
      },
      {
        id: 'crd-23',
        category: 'numerical',
        topic: 'Normality & Molarity of Redox Titrants',
        statement:
          'Calculate the normality of a $0.20\\text{ M}$ aqueous solution of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ when used as an oxidizing agent in acidic medium ($\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$), and what volume of it is required to oxidize $25.0\\text{ mL}$ of $0.60\\text{ M}$ $\\text{FeSO}_4$?',
        options: [
          '$1.20\\text{ N}$; $12.5\\text{ mL}$',
          '$0.60\\text{ N}$; $25.0\\text{ mL}$',
          '$1.20\\text{ N}$; $25.0\\text{ mL}$',
          '$0.40\\text{ N}$; $37.5\\text{ mL}$',
        ],
        correctIndex: 0,
        explanation:
          'In acid, $\\text{K}_2\\text{Cr}_2\\text{O}_7$ has $n$-factor $= 6$, so $N = 6 \\times 0.20 = 1.20\\text{ N}$. For $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$, $n$-factor $= 1 \\implies N_{\\text{Fe}} = 0.60\\text{ N}$. By $N_1 V_1 = N_2 V_2$, $1.20 V_1 = 0.60 \\times 25.0 \\implies V_1 = 12.5\\text{ mL}$.',
      },
      {
        id: 'crd-24',
        category: 'numerical',
        topic: 'Iodometric Thiosulfate Titration',
        statement:
          'A $25.0\\text{ mL}$ aliquot of iodine solution requires $20.0\\text{ mL}$ of $0.10\\text{ M}$ sodium thiosulfate ($\\text{Na}_2\\text{S}_2\\text{O}_3$) for complete decolorization ($\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$). What is the molarity of $\\text{I}_2$?',
        options: [
          '$0.020\\text{ M}$',
          '$0.040\\text{ M}$',
          '$0.080\\text{ M}$',
          '$0.160\\text{ M}$',
        ],
        correctIndex: 1,
        explanation:
          '$n_{\\text{S}_2\\text{O}_3^{2-}} = 0.020 \\times 0.10 = 2.0\\text{ mmol}$. By $1:2$ stoichiometry, $n_{\\text{I}_2} = 1.0\\text{ mmol}$, so $[\\text{I}_2] = \\frac{1.0\\text{ mmol}}{25.0\\text{ mL}} = 0.040\\text{ M}$.',
      },
      {
        id: 'crd-25',
        category: 'numerical',
        topic: 'Volume Strength of Hydrogen Peroxide',
        statement:
          'What is the molarity and normality (as a $2\\,e^-$ redox reagent) of a “$22.4\\text{ volume}$” $\\text{H}_2\\text{O}_2$ solution ($1\\text{ L}$ evolves $22.4\\text{ L}$ $\\text{O}_2$ at STP, $V_m = 22.4\\text{ L mol}^{-1}$)?',
        options: [
          '$1.0\\text{ M}$ and $2.0\\text{ N}$',
          '$2.0\\text{ M}$ and $4.0\\text{ N}$',
          '$0.5\\text{ M}$ and $1.0\\text{ N}$',
          '$2.0\\text{ M}$ and $2.0\\text{ N}$',
        ],
        correctIndex: 1,
        keyFormula: 'Volume strength $= 11.2 \\times M = 5.6 \\times N$',
        explanation:
          'From $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$, liberating $22.4\\text{ L}$ ($1.0\\text{ mol}$) $\\text{O}_2$ per litre requires $2.0\\text{ mol L}^{-1}$ of $\\text{H}_2\\text{O}_2$. Since $n$-factor of $\\text{H}_2\\text{O}_2$ is $2$, $N = 2M = 4.0\\text{ N}$.',
      },
      {
        id: 'crd-26',
        category: 'numerical',
        topic: 'Redox Stoichiometry with As2S3 Oxidation',
        statement:
          'What is the $n$-factor (total electrons lost per mole) of $\\text{As}_2\\text{S}_3$ when completely oxidized by $\\text{NO}_3^-$ in acid to $\\text{H}_3\\text{AsO}_4$ and $\\text{SO}_4^{2-}$?',
        options: [
          '$10$',
          '$24$',
          '$28$',
          '$30$',
        ],
        correctIndex: 2,
        explanation:
          'In $\\text{As}_2\\text{S}_3$, $\\text{As}$ goes $+3 \\to +5$ ($2 \\times 2 = 4\\,e^-$) and $\\text{S}$ goes $-2 \\to +6$ ($3 \\times 8 = 24\\,e^-$). Total electrons lost per mole of $\\text{As}_2\\text{S}_3$ $= 4 + 24 = 28$.',
      },
      {
        id: 'crd-27',
        category: 'numerical',
        topic: 'Determining Cell EMF from Standard Potentials',
        statement:
          'Given $E^\\circ(\\text{Al}^{3+}/\\text{Al}) = -1.66\\text{ V}$ and $E^\\circ(\\text{Ni}^{2+}/\\text{Ni}) = -0.25\\text{ V}$, calculate the standard cell EMF ($E^\\circ_{\\text{cell}}$) for the spontaneous cell $2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\to 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s)$.',
        options: [
          '$+1.41\\text{ V}$',
          '$-1.41\\text{ V}$',
          '$+1.91\\text{ V}$',
          '$+2.57\\text{ V}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{Ni}^{2+}$ (higher $E^\\circ = -0.25\\text{ V}$) reduces at the cathode while $\\text{Al}$ ($-1.66\\text{ V}$) oxidizes at the anode. Note $E^\\circ$ is intensive (not multiplied by $2$ or $3$): $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = -0.25 - (-1.66) = +1.41\\text{ V}$.',
      },
      {
        id: 'crd-28',
        category: 'numerical',
        topic: 'Sum of Balancing Coefficients in Acidic Permanganate + Sulfite',
        statement:
          'In the balanced equation $a\\,\\text{MnO}_4^- + b\\,\\text{SO}_3^{2-} + c\\,\\text{H}^+ \\to d\\,\\text{Mn}^{2+} + e\\,\\text{SO}_4^{2-} + f\\,\\text{H}_2\\text{O}$ (smallest integers), what is the ratio $a : b$?',
        options: [
          '$1 : 5$',
          '$2 : 5$',
          '$2 : 3$',
          '$5 : 2$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{Mn}(+7 \\to +2,\\ 5e^-)$ and $\\text{S}(+4 \\to +6,\\ 2e^-)$ balance as $2\\text{MnO}_4^- + 5\\text{SO}_3^{2-} + 6\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{SO}_4^{2-} + 3\\text{H}_2\\text{O}$, giving $a:b = 2:5$.',
      },
      {
        id: 'crd-29',
        category: 'numerical',
        topic: 'Back Titration & Redox Mixtures',
        statement:
          '$1.0\\text{ mol}$ of an equimolar mixture of $\\text{Fe}_2\\text{O}_3$ and $\\text{FeO}$ ($0.5\\text{ mol}$ each) is dissolved in dilute $\\text{H}_2\\text{SO}_4$ (giving $\\text{Fe}^{3+}$ and $\\text{Fe}^{2+}$) and titrated with $0.50\\text{ M}$ $\\text{KMnO}_4$. How many millilitres of $\\text{KMnO}_4$ are consumed?',
        options: [
          '$100\\text{ mL}$',
          '$200\\text{ mL}$',
          '$400\\text{ mL}$',
          '$600\\text{ mL}$',
        ],
        correctIndex: 1,
        explanation:
          'Only $\\text{Fe}^{2+}$ ($0.50\\text{ mol}$ from $\\text{FeO}$, $n$-factor $= 1$) is oxidized by $\\text{MnO}_4^-$ ($n$-factor $= 5$). Moles of $\\text{KMnO}_4 = \\frac{0.50}{5} = 0.10\\text{ mol}$, so $V = \\frac{0.10}{0.50} = 0.200\\text{ L} = 200\\text{ mL}$.',
      },
      {
        id: 'crd-30',
        category: 'numerical',
        topic: 'Oxidation States of Carbon in Organic Molecules',
        statement:
          'Calculate the oxidation states of the two carbon atoms in acetic acid ($\\text{CH}_3\\text{COOH}$), or their average carbon oxidation state:',
        options: [
          'Methyl carbon $-3$, carboxyl carbon $+3$; average $0$',
          'Both carbons $+2$; average $+2$',
          'Methyl carbon $-4$, carboxyl carbon $+4$; average $0$',
          'Methyl carbon $-2$, carboxyl carbon $+2$; average $0$',
        ],
        correctIndex: 0,
        explanation:
          'At $\\text{C}_2$ ($\\text{–CH}_3$), three $\\text{H}$ ($+1$ each) and one $\\text{C–C}$ ($0$) give $\\text{C}_2 = -3$. At $\\text{C}_1$ ($\\text{–COOH}$), one $=\\text{O}$ ($-2$), one $\\text{–OH}$ ($-1$), and $\\text{C–C}$ ($0$) give $\\text{C}_1 = +3$. Their average in $\\text{C}_2\\text{H}_4\\text{O}_2$ is $\\frac{-3 + 3}{2} = 0$.',
      },
      {
        id: 'crd-31',
        category: 'challenger',
        topic: 'Equivalents in Disproportionation Reactions',
        statement:
          'What is the equivalent weight of white phosphorus ($\\text{P}_4$, molar mass $M = 124\\text{ g mol}^{-1}$) in the alkaline disproportionation $\\text{P}_4 + 3\\text{OH}^- + 3\\text{H}_2\\text{O} \\to \\text{PH}_3 + 3\\text{H}_2\\text{PO}_2^-$?',
        options: [
          '$\\dfrac{M}{3}$ ($\\approx 41.3\\text{ g eq}^{-1}$)',
          '$\\dfrac{M}{4}$ ($31.0\\text{ g eq}^{-1}$)',
          '$\\dfrac{M}{12}$ ($\\approx 10.3\\text{ g eq}^{-1}$)',
          '$\\dfrac{3M}{4}$ ($93.0\\text{ g eq}^{-1}$)',
        ],
        correctIndex: 0,
        keyFormula: 'For disproportionation, $\\dfrac{1}{n_{\\text{eq}}} = \\dfrac{1}{n_{\\text{ox}}} + \\dfrac{1}{n_{\\text{red}}}$',
        explanation:
          'Per mole of $\\text{P}_4$ ($4$ P atoms), $1\\text{ P}$ is reduced $0 \\to -3$ ($3\\,e^-$ gained) while $3\\text{ P}$ are oxidized $0 \\to +1$ ($3 \\times 1 = 3\\,e^-$ lost). Exactly $3\\text{ mol}$ of electrons are transferred per mole of $\\text{P}_4$, so $n$-factor $= 3$ and $E = \\frac{M}{3} = \\frac{124}{3} \\approx 41.3\\text{ g eq}^{-1}$.',
      },
      {
        id: 'crd-32',
        category: 'challenger',
        topic: 'Latimer Diagram Frost-Stability & Comproportionation',
        statement:
          'In acidic solution, nitrogen exhibits the reduction potentials $\\text{NO}_3^- \\xrightarrow{+0.80\\text{ V}} \\text{N}_2\\text{O}_4 \\xrightarrow{+1.07\\text{ V}} \\text{HNO}_2 \\xrightarrow{+1.00\\text{ V}} \\text{NO} \\xrightarrow{+1.59\\text{ V}} \\text{N}_2\\text{O}$. Which intermediate nitrogen species spontaneously DISPROPORTIONATES in acid?',
        options: [
          'Only $\\text{HNO}_2$ and $\\text{NO}$ disproportionate spontaneously',
          'Both $\\text{N}_2\\text{O}_4$ ($1.07 > 0.80$) and $\\text{NO}$ ($1.59 > 1.00$) disproportionate spontaneously, whereas $\\text{HNO}_2$ ($1.00 < 1.07$) is stable toward disproportionation',
          'Only $\\text{HNO}_2$ disproportionates',
          'None of them disproportionate',
        ],
        correctIndex: 1,
        explanation:
          'A species disproportionates when $E^\\circ_{\\text{right}} > E^\\circ_{\\text{left}}$: for $\\text{N}_2\\text{O}_4$, $1.07 > 0.80$ (yes, into $\\text{NO}_3^- + \\text{HNO}_2$); for $\\text{HNO}_2$, $1.00 < 1.07$ (no); for $\\text{NO}$, $1.59 > 1.00$ (yes, thermodynamically into $\\text{HNO}_2 + \\text{N}_2\\text{O}$).',
      },
      {
        id: 'crd-33',
        category: 'challenger',
        topic: 'Average Oxidation State in Fe0.93O Non-Stoichiometric Wüstite',
        statement:
          'A non-stoichiometric iron(II) oxide crystal has formula $\\text{Fe}_{0.93}\\text{O}$. Assuming iron exists strictly as $\\text{Fe}^{2+}$ and $\\text{Fe}^{3+}$ ions with $\\text{O}^{2-}$ anions, what percentage of total iron ions is in the $\\text{Fe}^{3+}$ state?',
        options: [
          '$7.0\\\\%$',
          '$15.05\\\\%$',
          '$21.5\\\\%$',
          '$10.75\\\\%$',
        ],
        correctIndex: 1,
        explanation:
          'Let there be $x$ moles of $\\text{Fe}^{3+}$ and $(0.93 - x)$ moles of $\\text{Fe}^{2+}$ per mole of $\\text{O}^{2-}$. Charge neutrality gives $3x + 2(0.93 - x) = 2 \\implies x + 1.86 = 2 \\implies x = 0.14$. Fraction of $\\text{Fe}$ as $\\text{Fe}^{3+} = \\frac{0.14}{0.93} \\times 100 \\approx 15.05\\%$.',
      },
      {
        id: 'crd-34',
        category: 'challenger',
        topic: 'Sequential Redox Balance of FeS2 + KMnO4 in Acid',
        statement:
          'How many moles of acidified $\\text{KMnO}_4$ are required to completely oxidize $1.0\\text{ mol}$ of pyrite ($\\text{FeS}_2$) to $\\text{Fe}^{3+}$ and $\\text{SO}_4^{2-}$ ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$)?',
        options: [
          '$1.8\\text{ mol}$',
          '$2.2\\text{ mol}$',
          '$3.0\\text{ mol}$',
          '$11.0\\text{ mol}$',
        ],
        correctIndex: 2,
        explanation:
          'In pyrite ($\\text{Fe}^{2+}\\text{S}_2^{2-}$), $\\text{Fe}$ oxidizes $+2 \\to +3$ ($1\\,e^-$) and the two $\\text{S}$ atoms oxidize $-1 \\to +6$ ($2 \\times 7 = 14\\,e^-$), giving $n$-factor $= 1 + 14 = 15$ per mole of $\\text{FeS}_2$. Since $\\text{MnO}_4^-$ gains $5\\,e^-$, $n_{\\text{KMnO}_4} = \\frac{15}{5} = 3.0\\text{ mol}$.',
      },
      {
        id: 'crd-35',
        category: 'challenger',
        topic: 'Permanganate–Chromate Dual-Titrant Mixture Analysis',
        statement:
          'A mixture containing $a\\text{ mol}$ of $\\text{FeC}_2\\text{O}_4$ and $b\\text{ mol}$ of $\\text{Fe}_2(\\text{C}_2\\text{O}_4)_3$ requires $0.40\\text{ mol}$ of $\\text{KMnO}_4$ in acidic medium for complete oxidation to $\\text{Fe}^{3+}$ and $\\text{CO}_2$. If total moles $a + b = 0.50\\text{ mol}$, find $a$ and $b$.',
        options: [
          '$a = 0.25,\\ b = 0.25$',
          '$a = \\dfrac{1}{3},\\ b = \\dfrac{1}{6}$',
          '$a = 0.40,\\ b = 0.10$',
          '$a = 0.10,\\ b = 0.40$',
        ],
        correctIndex: 1,
        explanation:
          'Equivalents: $\\text{FeC}_2\\text{O}_4$ has $n = 3$ ($\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ gives $1$, $\\text{C}_2\\text{O}_4^{2-}$ gives $2$), while $\\text{Fe}_2(\\text{C}_2\\text{O}_4)_3$ has $n = 6$ ($3$ oxalates $\\times 2$, $\\text{Fe}^{3+}$ unchanged). Thus $3a + 6b = 5(0.40) = 2.0$. With $a + b = 0.50$, $3a + 6(0.50 - a) = 2.0 \\implies a = \\frac{1}{3}\\text{ mol}$, $b = \\frac{1}{6}\\text{ mol}$.',
      },
      {
        id: 'crd-36',
        category: 'challenger',
        topic: 'Peroxodisulfate & Oxone Structure-Based Oxidation Number',
        statement:
          'Determine the oxidation state of Sulfur in Marshall’s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$) and the oxidation state of Boron in $\\text{NaBH}_4$, respectively:',
        options: [
          '$+6$ and $+3$',
          '$+7$ and $-5$',
          '$+6$ and $-3$',
          '$+7$ and $+3$',
        ],
        correctIndex: 0,
        explanation:
          'Marshall’s acid contains one peroxide bridge ($\\text{HO}_3\\text{S–O–O–SO}_3\\text{H}$: two $\\text{O}$ at $-1$ and six $\\text{O}$ at $-2$), giving $2(+1) + 2x + 2(-1) + 6(-2) = 0 \\implies x = +6$. In $\\text{NaBH}_4$, Hydrogen ($\\chi = 2.20$) is more electronegative than Boron ($\\chi = 2.04$), so each $\\text{H}$ is hydride $-1$: $+1 + x + 4(-1) = 0 \\implies x = +3$.',
      },
      {
        id: 'crd-37',
        category: 'challenger',
        topic: 'Balancing Cu + Dilute vs Concentrated HNO3',
        statement:
          'Copper dissolves in dilute $\\text{HNO}_3$ evolving $\\text{NO}(g)$, and in concentrated $\\text{HNO}_3$ evolving $\\text{NO}_2(g)$. Find the stoichiometric mole ratio of $\\text{HNO}_3$ consumed per mole of $\\text{Cu}$ in the two balanced reactions (dilute vs concentrated):',
        options: [
          '$\\dfrac{8}{3}$ ($\\text{dilute}$) vs $4$ ($\\text{concentrated}$)',
          '$4$ ($\\text{dilute}$) vs $\\dfrac{8}{3}$ ($\\text{concentrated}$)',
          '$2$ ($\\text{dilute}$) vs $4$ ($\\text{concentrated}$)',
          '$\\dfrac{8}{3}$ ($\\text{dilute}$) vs $\\dfrac{10}{3}$ ($\\text{concentrated}$)',
        ],
        correctIndex: 0,
        explanation:
          'Dilute: $3\\text{Cu} + 8\\text{HNO}_3 \\to 3\\text{Cu(NO}_3)_2 + 2\\text{NO} + 4\\text{H}_2\\text{O}$ ($\\frac{8}{3}\\text{ HNO}_3$ per $\\text{Cu}$). Concentrated: $\\text{Cu} + 4\\text{HNO}_3 \\to \\text{Cu(NO}_3)_2 + 2\\text{NO}_2 + 2\\text{H}_2\\text{O}$ ($4\\text{ HNO}_3$ per $\\text{Cu}$).',
      },
      {
        id: 'crd-38',
        category: 'challenger',
        topic: 'Thermodynamic Coupling of Electrode Half-Reactions (Latimer Addition)',
        statement:
          'Given $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\text{ V}$ and $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0.44\\text{ V}$, calculate $E^\\circ(\\text{Fe}^{3+}/\\text{Fe})$. (Hint: $\\Delta G^\\circ$, NOT $E^\\circ$, is additive!)',
        options: [
          '$+0.33\\text{ V}$',
          '$-0.04\\text{ V}$',
          '$+0.11\\text{ V}$',
          '$-0.11\\text{ V}$',
        ],
        correctIndex: 1,
        keyFormula: '$n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$',
        explanation:
          'Using $\\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ$: $3 E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = 1(+0.77) + 2(-0.44) = 0.77 - 0.88 = -0.11\\text{ V} \\implies E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = -\\frac{0.11}{3} \\approx -0.037\\text{ V} \\approx -0.04\\text{ V}$.',
      },
      {
        id: 'crd-39',
        category: 'challenger',
        topic: 'Bleaching Powder Available Chlorine Percentage',
        statement:
          'When bleaching powder reacts with excess dilute acid, $\\text{OCl}^- + \\text{Cl}^- + 2\\text{H}^+ \\to \\text{Cl}_2 + \\text{H}_2\\text{O}$ releases “available chlorine”. If a $3.55\\text{ g}$ sample of commercial bleaching powder liberates enough $\\text{I}_2$ from acidified $\\text{KI}$ to consume $40.0\\text{ mL}$ of $1.00\\text{ M}$ $\\text{Na}_2\\text{S}_2\\text{O}_3$, find the mass percentage of available $\\text{Cl}_2$ ($M_{\\text{Cl}_2} = 71\\text{ g mol}^{-1}$).',
        options: [
          '$20\\\\%$',
          '$35\\\\%$',
          '$40\\\\%$',
          '$50\\\\%$',
        ],
        correctIndex: 2,
        explanation:
          '$1\\text{ mol Cl}_2 \\to 1\\text{ mol I}_2 \\to 2\\text{ mol S}_2\\text{O}_3^{2-}$. Here $n_{\\text{S}_2\\text{O}_3^{2-}} = 0.040\\text{ mol} \\implies n_{\\text{Cl}_2} = 0.020\\text{ mol} \\implies m_{\\text{Cl}_2} = 0.020 \\times 71 = 1.42\\text{ g}$. Percentage $= \\frac{1.42}{3.55} \\times 100 = 40\\%$.',
      },
      {
        id: 'crd-40',
        category: 'challenger',
        topic: 'Brown Ring Complex Iron Oxidation State',
        statement:
          'In the nitrate confirmatory “brown ring” complex $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]^{2+}$, magnetic measurements show $\\mu \\approx 3.87\\text{ BM}$ ($3$ unpaired electrons) because $\\text{NO}$ acts as a $\\text{NO}^+$ nitrosonium ligand donating an electron to iron. What is the oxidation state of Iron in this brown ring complex?',
        options: [
          '$+1$',
          '$+2$',
          '$+3$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'With neutral $\\text{H}_2\\text{O}$ and $\\text{NO}^+$ ($+1$), $x + 5(0) + (+1) = +2 \\implies x = +1$. Thus $\\text{Fe}^+$ ($[\\text{Ar}]3d^7$, or $3d^6 4s^1$ paired-down/high-spin coupling giving $S = 3/2$ with $n = 3$ unpaired electrons and $\\mu = \\sqrt{15} = 3.87\\text{ BM}$) has oxidation state $+1$.',
      },
    ],
  },

  'chem-solutions': {
    chapterLabel: 'Chapter 10',
    title: 'Solutions — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (14 Conceptual, 13 Numerical, 3 Official IAT PYQs, 10 Challengers) covering solution types, temperature-independent vs dependent concentration units, Henry’s law, Raoult’s law for ideal and non-ideal mixtures, azeotropes, colligative properties, and van ’t Hoff factor.',
    storageKey: 'imp_q_chem_solutions_v1',
    questions: [
      {
        id: 'cso-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Raoult’s Law for Binary Ideal Mixture',
        statement:
          'At $298\\text{ K}$, the vapour pressure of an ideal solution containing $1\\text{ mol}$ of liquid $\\text{L}_1$ and $2\\text{ mol}$ of liquid $\\text{L}_2$ is $500\\text{ mm Hg}$. When $2\\text{ mol}$ of $\\text{L}_1$ is added to this solution, the vapour pressure increases by $5\\%$. What are the pure vapour pressures $P_1^\\circ$ and $P_2^\\circ$ of $\\text{L}_1$ and $\\text{L}_2$, respectively?',
        options: [
          '$562.5\\text{ mm Hg}$ and $468.75\\text{ mm Hg}$',
          '$513\\text{ mm Hg}$ and $494\\text{ mm Hg}$',
          '$500\\text{ mm Hg}$ and $1250\\text{ mm Hg}$',
          '$500\\text{ mm Hg}$ and $500\\text{ mm Hg}$',
        ],
        correctIndex: 0,
        keyFormula: '$P_{\\text{total}} = x_1 P_1^\\circ + x_2 P_2^\\circ$',
        explanation:
          'Initially: $\\frac{1}{3}P_1^\\circ + \\frac{2}{3}P_2^\\circ = 500 \\implies P_1^\\circ + 2P_2^\\circ = 1500$. After adding $2\\text{ mol L}_1$ ($3\\text{ mol L}_1, 2\\text{ mol L}_2$, $P = 525\\text{ mm Hg}$): $\\frac{3}{5}P_1^\\circ + \\frac{2}{5}P_2^\\circ = 525 \\implies 3P_1^\\circ + 2P_2^\\circ = 2625$. Subtracting gives $2P_1^\\circ = 1125 \\implies P_1^\\circ = 562.5\\text{ mm Hg}$ and $P_2^\\circ = 468.75\\text{ mm Hg}$.',
      },
      {
        id: 'cso-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Freezing-Point Depression & van ’t Hoff Factor Association',
        statement:
          '$2.0\\text{ g}$ of naphthoic acid ($M = 172\\text{ g mol}^{-1}$) dissolved in $20\\text{ mL}$ of benzene ($\\rho = 0.88\\text{ g mL}^{-1}$, $K_f = 5.0\\text{ K kg mol}^{-1}$) produces a freezing-point depression of $2.0\\text{ K}$. Find the van ’t Hoff factor $i$.',
        options: [
          '$0.605$',
          '$605.0$',
          '$0.688$',
          '$1.65$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta T_f = i\\,K_f\\,m$',
        explanation:
          'Mass of benzene $= 20 \\times 0.88 = 17.6\\text{ g} = 0.0176\\text{ kg}$. Molality $m = \\frac{2.0/172}{0.0176} = 0.6607\\text{ mol kg}^{-1}$. Thus $i = \\frac{\\Delta T_f}{K_f m} = \\frac{2.0}{5.0 \\times 0.6607} = 0.605$ ($< 1$ due to carboxylic acid dimerization in benzene).',
      },
      {
        id: 'cso-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Ideal vs Non-Ideal Deviations from Raoult’s Law',
        statement:
          'In two binary liquid mixtures $\\text{X}$ ($n$-hexane + benzene) and $\\text{Y}$ ($\\text{H}_2\\text{O}$ + $\\text{HCl}$), what types of deviation from Raoult’s law are observed?',
        options: [
          'Nearly ideal (no deviation) and negative deviation, respectively',
          'Negative deviation and positive deviation, respectively',
          'Positive deviation and negative deviation, respectively',
          'Positive deviation and nearly ideal, respectively',
        ],
        correctIndex: 0,
        explanation:
          'Non-polar $n$-hexane and benzene exhibit weak, comparable dispersion forces ($\\Delta H_{\\text{mix}} \\approx 0$, nearly ideal), whereas $\\text{HCl}$ ionizes and forms strong ion–dipole/H-bonds with $\\text{H}_2\\text{O}$, lowering escaping tendency (negative deviation, maximum-boiling azeotrope).',
      },
      {
        id: 'cso-4',
        category: 'conceptual',
        topic: 'Types of Solutions & Everyday Examples',
        statement:
          'Classify the physical states (solute in solvent) of Brass, Amalgam (dental $\\text{Hg}$ in $\\text{Ag}$), and Camphor in Nitrogen gas, respectively:',
        options: [
          'Solid in solid; liquid in solid; solid in gas',
          'Solid in liquid; solid in liquid; gas in solid',
          'Liquid in solid; solid in liquid; gas in gas',
          'Solid in solid; solid in solid; liquid in gas',
        ],
        correctIndex: 0,
        explanation:
          'Brass is $\\text{Zn}(s)$ in $\\text{Cu}(s)$ (solid in solid); amalgam is liquid $\\text{Hg}(l)$ alloyed into solid $\\text{Ag/Na}(s)$ (liquid in solid); camphor sublimes into $\\text{N}_2(g)$ (solid in gas).',
      },
      {
        id: 'cso-5',
        category: 'conceptual',
        topic: 'Temperature Independence of Concentration Units',
        statement:
          'Which set consists ONLY of concentration terms that are completely INDEPENDENT of temperature?',
        options: [
          'Molality ($m$), mole fraction ($x$), and mass percentage ($\\\\%\\\\ w/w$)',
          'Molarity ($M$), normality ($N$), and $\\\\%\\\\ w/v$',
          'Molality ($m$), molarity ($M$), and parts per million by volume',
          'Molarity ($M$), mole fraction ($x$), and formality',
        ],
        correctIndex: 0,
        explanation:
          'Mass and mole counts do not expand or contract with temperature, keeping $m$, $x$, and $\\%w/w$ invariant with $T$, whereas $M$ and $N$ depend on solution volume $V(T)$.',
      },
      {
        id: 'cso-6',
        category: 'conceptual',
        topic: 'Henry’s Law & Temperature Effect on Gas Solubility',
        statement:
          'How does the Henry’s law constant $K_H$ ($p = K_H x$) vary when temperature rises, and why are aquatic species more comfortable in cold water than warm water?',
        options: [
          '$K_H$ increases with $T$, decreasing equilibrium solubility $x = p/K_H$ of dissolved $\\text{O}_2$ in warm water',
          '$K_H$ decreases with $T$, increasing dissolved $\\text{O}_2$ in warm water',
          '$K_H$ is independent of both temperature and gas identity',
          'Dissolution of $\\text{O}_2(g)$ in water is strongly endothermic',
        ],
        correctIndex: 0,
        explanation:
          'Gas dissolution in liquids is exothermic ($\\Delta H < 0$); by Le Chatelier’s principle, raising $T$ drives dissolved gas out (raising $K_H$ and lowering $x$), starving warm water of $\\text{O}_2$.',
      },
      {
        id: 'cso-7',
        category: 'conceptual',
        topic: 'Scuba Diver “Bends” & High-Altitude Anoxia',
        statement:
          'Which physiological phenomenon is directly explained by Henry’s law?',
        options: [
          'Deep-sea decompression sickness (“bends”, where dissolved $\\text{N}_2$ bubbles out on rapid ascent) and high-altitude hypoxia (low $p_{\\text{O}_2}$ lowers blood $\\text{O}_2$)',
          'Plasmolysis of red blood cells in hypertonic saline',
          'Elevation of boiling point in salted pasta water',
          'Decreased vapour pressure over salt lakes',
        ],
        correctIndex: 0,
        explanation:
          'Both bends (excess dissolved $\\text{N}_2$ at high underwater $p$ bubbling out upon surfacing; mitigated by $\\text{He}$-diluted tanks) and altitude anoxia directly follow $x_{\\text{gas}} \\propto p_{\\text{gas}}$.',
      },
      {
        id: 'cso-8',
        category: 'conceptual',
        topic: 'Thermodynamics of Ideal Solutions',
        statement:
          'Which combination of mixing properties strictly defines an IDEAL binary liquid solution ($\\text{A} + \\text{B}$)?',
        options: [
          '$\\Delta_{\\text{mix}}H = 0$, $\\Delta_{\\text{mix}}V = 0$, $\\Delta_{\\text{mix}}S > 0$, $\\Delta_{\\text{mix}}G < 0$',
          '$\\Delta_{\\text{mix}}H = 0$, $\\Delta_{\\text{mix}}V = 0$, $\\Delta_{\\text{mix}}S = 0$, $\\Delta_{\\text{mix}}G = 0$',
          '$\\Delta_{\\text{mix}}H < 0$, $\\Delta_{\\text{mix}}V < 0$, $\\Delta_{\\text{mix}}S > 0$, $\\Delta_{\\text{mix}}G < 0$',
          '$\\Delta_{\\text{mix}}H > 0$, $\\Delta_{\\text{mix}}V > 0$, $\\Delta_{\\text{mix}}S = 0$, $\\Delta_{\\text{mix}}G > 0$',
        ],
        correctIndex: 0,
        explanation:
          'Equal $\\text{A–A}, \\text{B–B}, \\text{A–B}$ interactions make enthalpy and volume of mixing zero, while spontaneous mixing always increases configurational entropy ($\\Delta_{\\text{mix}}S > 0 \\implies \\Delta_{\\text{mix}}G = -T\\Delta_{\\text{mix}}S < 0$).',
      },
      {
        id: 'cso-9',
        category: 'conceptual',
        topic: 'Positive vs Negative Deviations & Azeotrope Pairs',
        statement:
          'Identify the mixture that exhibits NEGATIVE deviation from Raoult’s law and forms a MAXIMUM-boiling azeotrope:',
        options: [
          'Ethanol + water ($95.6\\\\%$ ethanol)',
          'Acetone + carbon disulfide',
          'Chloroform + acetone (intermolecular $\\text{Cl}_3\\text{C–H}\\cdots\\text{O=CMe}_2$ hydrogen bonding)',
          'Benzene + toluene',
        ],
        correctIndex: 2,
        explanation:
          'New $\\text{C–H}\\cdots\\text{O}$ H-bonds between $\\text{CHCl}_3$ and $(\\text{CH}_3)_2\\text{CO}$ make $\\text{A–B}$ attractions stronger than $\\text{A–A}/\\text{B–B}$ ($\\Delta H_{\\text{mix}} < 0$), lowering total vapour pressure (negative deviation) and raising the azeotropic boiling point above both pure components.',
      },
      {
        id: 'cso-10',
        category: 'conceptual',
        topic: 'Limitation of Fractional Distillation at Azeotropic Composition',
        statement:
          'Why cannot pure anhydrous ($100\\%$) ethanol be separated from a $95.6\\%$ ethanol–water mixture by ordinary fractional distillation?',
        options: [
          'At $95.6\\%$ ethanol, liquid and vapour phases share the exact same composition ($x_{\\text{EtOH}} = y_{\\text{EtOH}}$), so boiling produces zero further enrichment',
          'Ethanol and water form an ideal solution with identical boiling points',
          'Water decomposes into $\\text{H}_2$ and $\\text{O}_2$ at $78^\\circ\\text{C}$',
          'Ethanol freezes before water boils',
        ],
        correctIndex: 0,
        explanation:
          'Large positive deviation creates a minimum-boiling azeotrope ($78.15^\\circ\\text{C}$) where liquid and vapour compositions match, halting separation by distillation.',
      },
      {
        id: 'cso-11',
        category: 'conceptual',
        topic: 'Core Definition of Colligative Properties',
        statement:
          'What determines the magnitude of all four colligative properties (relative lowering of vapour pressure, boiling-point elevation, freezing-point depression, and osmotic pressure) in dilute solutions?',
        options: [
          'Only the ratio/concentration of solute particles relative to solvent particles, regardless of the solute’s chemical identity or molar mass',
          'The chemical reactivity and colour of the solute',
          'Only the mass of solute dissolved, independent of its molar mass',
          'The density of the pure solute in the solid state',
        ],
        correctIndex: 0,
        explanation:
          'Colligative properties depend solely on the total number (moles) of dissolved solute species (atoms, molecules, or dissociated ions) per unit solvent/solution.',
      },
      {
        id: 'cso-12',
        category: 'conceptual',
        topic: 'Why Osmotic Pressure Excels for Macromolecules',
        statement:
          'Why is osmotic pressure ($\\Pi$) strongly preferred over freezing-point depression ($\\Delta T_f$) or boiling-point elevation ($\\Delta T_b$) when measuring molar masses of proteins and polymers ($M \\sim 10^4\\text{–}10^5\\text{ g mol}^{-1}$)?',
        options: [
          'Even at very low molarity ($10^{-4}\\text{ M}$), $\\Pi$ is accurately measurable in $\\text{mm}$ of solution at mild room temperature without denaturing biomolecules, whereas $\\Delta T_f / \\Delta T_b$ are vanishingly tiny ($\\sim 10^{-4}\\text{ K}$)',
          'Polymers have van ’t Hoff factor $i = 100$',
          'Boiling-point elevation requires zero temperature change',
          'Osmotic pressure depends on solute density rather than molarity',
        ],
        correctIndex: 0,
        explanation:
          'At $298\\text{ K}$, $1\\text{ mM}$ protein yields $\\Pi \\approx 0.025\\text{ bar} \\approx 19\\text{ mm Hg}$ (easily read to high precision near physiological $T$), while $\\Delta T_f \\approx 0.0019\\text{ K}$ is below ordinary thermometer resolution.',
      },
      {
        id: 'cso-13',
        category: 'conceptual',
        topic: 'Tonicity of Solutions & Biological Cells (Isotonic/Hypertonic)',
        statement:
          'If human red blood cells (osmotic pressure $\\approx 0.9\\%\\ \\text{w/v NaCl}$ saline) are placed in a $2.0\\%\\ \\text{w/v NaCl}$ solution, what happens to the cells?',
        options: [
          'Water flows out of the cells by osmosis into the hypertonic saline, causing the cells to shrink (crenation/plasmolysis)',
          'Water flows into the cells, causing them to swell and burst (hemolysis)',
          'Nothing happens because the two solutions are isotonic',
          '$\\text{NaCl}$ crystals precipitate instantly inside the membrane',
        ],
        correctIndex: 0,
        explanation:
          '$2.0\\%\\ \\text{NaCl}$ has higher osmotic pressure (hypertonic) than intracellular fluid ($0.9\\%$), so solvent water migrates from lower solute concentration (cell interior) to higher concentration (exterior), shrinking the cells.',
      },
      {
        id: 'cso-14',
        category: 'conceptual',
        topic: 'Reverse Osmosis & Water Desalination',
        statement:
          'What pressure condition is required to desalinate seawater across a semipermeable membrane (cellulose acetate) by reverse osmosis?',
        options: [
          'Applying external hydrostatic pressure $P > \\Pi$ on the seawater side, reversing net solvent flow from salty solution to pure water',
          'Applying vacuum on the seawater side',
          'Heating pure water above its boiling point',
          'Making external pressure less than the osmotic pressure $\\Pi$',
        ],
        correctIndex: 0,
        explanation:
          'When applied pressure on the solution compartment exceeds $\\Pi$, chemical potential of solvent rises above pure water, forcing fresh water through the semipermeable membrane.',
      },
      {
        id: 'cso-15',
        category: 'conceptual',
        topic: 'Abnormal Molar Mass from Association vs Dissociation',
        statement:
          'Acetic acid ($\\text{CH}_3\\text{COOH}$, $M_{\\text{true}} = 60\\text{ g mol}^{-1}$) dissolved in benzene yields an apparent molar mass $M_{\\text{obs}} \\approx 120\\text{ g mol}^{-1}$ from cryoscopy, whereas $\\text{KCl}$ ($M_{\\text{true}} = 74.5$) in water yields $M_{\\text{obs}} \\approx 37.3$. Why?',
        options: [
          'Acetic acid dimerizes via H-bonding in benzene ($i \\approx 0.5 \\implies M_{\\text{obs}} = M/i \\approx 120$), whereas $\\text{KCl}$ dissociates into $\\text{K}^+ + \\text{Cl}^-$ in water ($i \\approx 2 \\implies M_{\\text{obs}} \\approx 37.3$)',
          'Benzene reacts covalently with acetic acid',
          'Both solutes dissociate completely in both solvents',
          'Colligative molar mass is directly proportional to $i$ ($M_{\\text{obs}} = i \\cdot M_{\\text{true}}$)',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\text{colligative property} \\propto \\frac{i}{M_{\\text{true}}} = \\frac{1}{M_{\\text{obs}}}$, we have $i = \\frac{M_{\\text{true}}}{M_{\\text{obs}}}$: association decreases particle number ($i < 1$, doubling $M_{\\text{obs}}$), while dissociation increases it ($i > 1$, halving $M_{\\text{obs}}$).',
      },
      {
        id: 'cso-16',
        category: 'conceptual',
        topic: 'Boiling Point Comparison of Equimolar Aqueous Electrolytes',
        statement:
          'Arrange $0.1\\text{ M}$ aqueous solutions of urea ($\\text{CO(NH}_2)_2$), $\\text{NaCl}$, $\\text{MgCl}_2$, and $\\text{K}_4[\\text{Fe(CN)}_6]$ (assuming full dissociation) in INCREASING order of boiling point:',
        options: [
          'Urea ($i=1$) $<$ $\\text{NaCl}$ ($i=2$) $<$ $\\text{MgCl}_2$ ($i=3$) $<$ $\\text{K}_4[\\text{Fe(CN)}_6]$ ($i=5$)',
          '$\\text{K}_4[\\text{Fe(CN)}_6]$ $<$ $\\text{MgCl}_2$ $<$ $\\text{NaCl}$ $<$ Urea',
          'Urea $<$ $\\text{NaCl}$ $<$ $\\text{K}_4[\\text{Fe(CN)}_6]$ $<$ $\\text{MgCl}_2$',
          'All four have the exact same boiling point',
        ],
        correctIndex: 0,
        explanation:
          'Higher $i$ gives greater $\\Delta T_b = i K_b m$, so boiling point $T_b = 100^\\circ\\text{C} + \\Delta T_b$ rises in the particle-count order $1 < 2 < 3 < 5$ (and freezing point falls in the exact opposite order!).',
      },
      {
        id: 'cso-17',
        category: 'conceptual',
        topic: 'Relative Humidity & Vapour Pressure Lowering Over Aqueous Droplets',
        statement:
          'Two open beakers—Beaker A containing $100\\text{ mL}$ of $0.1\\text{ M}$ aqueous sucrose and Beaker B containing $100\\text{ mL}$ of $1.0\\text{ M}$ aqueous sucrose—are sealed together inside a bell jar at constant temperature. After long equilibration, what happens?',
        options: [
          'Water evaporates from Beaker A (higher vapour pressure) and condenses into Beaker B (lower vapour pressure) until both solutions reach equal concentration',
          'Water transfers from Beaker B to Beaker A until B turns pure water',
          'Nothing changes because both beakers have the same initial volume',
          'Sucrose evaporates from Beaker B into Beaker A',
        ],
        correctIndex: 0,
        explanation:
          'The more dilute solution A has higher $x_{\\text{water}}$ and hence higher equilibrium $\\text{H}_2\\text{O}$ vapour pressure than B. Net vapour transfer proceeds A $\\to$ B until $x_{\\text{water}}$ equalizes across both beakers.',
      },
      {
        id: 'cso-18',
        category: 'numerical',
        topic: 'Molality & Mole Fraction from Mass Percentage',
        statement:
          'Calculate the molality ($m$) and mole fraction of $\\text{KI}$ ($x_{\\text{KI}}$) in a $20\\%\\ \\text{w/w}$ aqueous solution of potassium iodide ($M_{\\text{KI}} = 166\\text{ g mol}^{-1}$, $M_{\\text{H}_2\\text{O}} = 18\\text{ g mol}^{-1}$):',
        options: [
          '$1.51\\text{ mol kg}^{-1}$ and $0.0264$',
          '$1.20\\text{ mol kg}^{-1}$ and $0.0210$',
          '$2.41\\text{ mol kg}^{-1}$ and $0.0528$',
          '$1.51\\text{ mol kg}^{-1}$ and $0.200$',
        ],
        correctIndex: 0,
        explanation:
          'In $100\\text{ g}$ solution: $20\\text{ g KI}$ ($n_{\\text{KI}} = \\frac{20}{166} = 0.1205\\text{ mol}$) and $80\\text{ g H}_2\\text{O}$ ($n_w = \\frac{80}{18} = 4.444\\text{ mol}$). Molality $m = \\frac{0.1205}{0.080} = 1.506 \\approx 1.51\\text{ mol kg}^{-1}$, and $x_{\\text{KI}} = \\frac{0.1205}{0.1205 + 4.444} = 0.0264$.',
      },
      {
        id: 'cso-19',
        category: 'numerical',
        topic: 'Henry’s Law Gas Solubility Calculation',
        statement:
          'If $\\text{N}_2$ gas is bubbled through water at $293\\text{ K}$ ($K_H = 76.48\\text{ kbar} = 7.648 \\times 10^4\\text{ bar}$) at partial pressure $p_{\\text{N}_2} = 0.7648\\text{ bar}$, how many millimoles of $\\text{N}_2$ dissolve in $1.0\\text{ L}$ of water ($55.5\\text{ mol H}_2\\text{O}$)?',
        options: [
          '$0.555\\text{ mmol}$',
          '$0.010\\text{ mmol}$',
          '$1.11\\text{ mmol}$',
          '$5.55\\text{ mmol}$',
        ],
        correctIndex: 0,
        explanation:
          'By Henry’s law, $x_{\\text{N}_2} = \\frac{p_{\\text{N}_2}}{K_H} = \\frac{0.7648}{7.648 \\times 10^4} = 1.0 \\times 10^{-5}$. Since $x_{\\text{N}_2} \\approx \\frac{n_{\\text{N}_2}}{55.5}$, $n_{\\text{N}_2} = 55.5 \\times 10^{-5}\\text{ mol} = 0.555\\text{ mmol}$.',
      },
      {
        id: 'cso-20',
        category: 'numerical',
        topic: 'Raoult + Dalton Vapour-Phase Mole Fraction',
        statement:
          'An ideal liquid mixture contains $2\\text{ mol}$ of A ($P_A^\\circ = 100\\text{ mm Hg}$) and $3\\text{ mol}$ of B ($P_B^\\circ = 200\\text{ mm Hg}$). Find the total vapour pressure $P_{\\text{total}}$ and the mole fraction of A in the VAPOUR phase ($y_A$):',
        options: [
          '$160\\text{ mm Hg}$ and $0.25$',
          '$150\\text{ mm Hg}$ and $0.40$',
          '$160\\text{ mm Hg}$ and $0.40$',
          '$140\\text{ mm Hg}$ and $0.25$',
        ],
        correctIndex: 0,
        explanation:
          '$x_A = \\frac{2}{5} = 0.4$, $x_B = 0.6$. Partial pressures: $p_A = 0.4(100) = 40\\text{ mm Hg}$ and $p_B = 0.6(200) = 120\\text{ mm Hg}$, so $P_{\\text{total}} = 160\\text{ mm Hg}$ and $y_A = \\frac{40}{160} = 0.25$.',
      },
      {
        id: 'cso-21',
        category: 'numerical',
        topic: 'Relative Lowering of Vapour Pressure & Solute Molar Mass',
        statement:
          'The vapour pressure of pure benzene at a given temperature is $0.850\\text{ bar}$. A non-volatile non-electrolyte solid weighing $0.50\\text{ g}$ added to $39.0\\text{ g}$ of benzene ($M = 78\\text{ g mol}^{-1}$) lowers the vapour pressure to $0.845\\text{ bar}$. Calculate the molar mass of the solid using the exact Raoult relation $\\frac{P^\\circ - P}{P^\\circ} = x_2$.',
        options: [
          '$169\\text{ g mol}^{-1}$',
          '$170\\text{ g mol}^{-1}$',
          '$85\\text{ g mol}^{-1}$',
          '$340\\text{ g mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Exact Raoult relation gives $\\frac{0.850 - 0.845}{0.850} = \\frac{1}{170} = \\frac{n_2}{n_2 + 0.50} \\implies 169\\,n_2 = 0.50 \\implies M_2 = \\frac{0.50}{0.50/169} = 169\\text{ g mol}^{-1}$.',
      },
      {
        id: 'cso-22',
        category: 'numerical',
        topic: 'Boiling Point Elevation Calculation',
        statement:
          '$18.0\\text{ g}$ of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180\\text{ g mol}^{-1}$) is dissolved in $1.00\\text{ kg}$ of water inside a saucepan ($K_b(\\text{H}_2\\text{O}) = 0.52\\text{ K kg mol}^{-1}$). At what temperature will this water boil at $1.013\\text{ bar}$ ($T_b^\\circ = 373.15\\text{ K}$)?',
        options: [
          '$373.202\\text{ K}$',
          '$373.670\\text{ K}$',
          '$373.098\\text{ K}$',
          '$374.190\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'Molality $m = \\frac{18/180}{1.00} = 0.10\\text{ mol kg}^{-1}$ ($i = 1$). Thus $\\Delta T_b = 0.52 \\times 0.10 = 0.052\\text{ K}$, giving $T_b = 373.15 + 0.052 = 373.202\\text{ K}$.',
      },
      {
        id: 'cso-23',
        category: 'numerical',
        topic: 'Antifreeze Freezing-Point Depression',
        statement:
          'What mass of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, $M = 62\\text{ g mol}^{-1}$) must be added to $1.00\\text{ kg}$ of water ($K_f = 1.86\\text{ K kg mol}^{-1}$) to lower the freezing point to $-9.30^\\circ\\text{C}$?',
        options: [
          '$155\\text{ g}$',
          '$310\\text{ g}$',
          '$620\\text{ g}$',
          '$93\\text{ g}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\Delta T_f = 9.30 = 1.86 \\times m \\implies m = 5.0\\text{ mol kg}^{-1}$. For $1.00\\text{ kg}$ water, mass $= 5.0 \\times 62 = 310\\text{ g}$.',
      },
      {
        id: 'cso-24',
        category: 'numerical',
        topic: 'Osmotic Pressure of Ionic Electrolyte Solution',
        statement:
          'Calculate the osmotic pressure ($\\Pi$) of a $0.10\\text{ M}$ aqueous solution of $\\text{Na}_3\\text{PO}_4$ (assuming complete dissociation, $i = 4$) at $300\\text{ K}$ ($R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$).',
        options: [
          '$2.46\\text{ atm}$',
          '$4.93\\text{ atm}$',
          '$7.39\\text{ atm}$',
          '$9.85\\text{ atm}$',
        ],
        correctIndex: 3,
        keyFormula: '$\\Pi = i\\,C\\,R\\,T$',
        explanation:
          '$\\text{Na}_3\\text{PO}_4 \\to 3\\text{Na}^+ + \\text{PO}_4^{3-}$ gives $i = 4$, so $\\Pi = 4 \\times 0.10 \\times 0.0821 \\times 300 = 9.852\\text{ atm} \\approx 9.85\\text{ atm}$.',
      },
      {
        id: 'cso-25',
        category: 'numerical',
        topic: 'Macromolecule Molar Mass from Osmotic Pressure',
        statement:
          '$200\\text{ cm}^3$ ($0.200\\text{ L}$) of an aqueous solution containing $1.26\\text{ g}$ of a polymer has an osmotic pressure of $2.57 \\times 10^{-3}\\text{ bar}$ at $300\\text{ K}$ ($R = 0.083\\text{ L bar K}^{-1}\\text{ mol}^{-1}$). Calculate the molar mass of the polymer.',
        options: [
          '$30500\\text{ g mol}^{-1}$',
          '$61000\\text{ g mol}^{-1}$',
          '$15250\\text{ g mol}^{-1}$',
          '$122000\\text{ g mol}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'From $\\Pi = \\frac{w_2 R T}{M_2 V}$, $M_2 = \\frac{1.26 \\times 0.083 \\times 300}{2.57 \\times 10^{-3} \\times 0.200} = \\frac{31.374}{5.14 \\times 10^{-4}} \\approx 61039\\text{ g mol}^{-1} \\approx 61000\\text{ g mol}^{-1}$.',
      },
      {
        id: 'cso-26',
        category: 'numerical',
        topic: 'Isotonic Solutions Concentration Calculation',
        statement:
          'A $5.0\\%\\ \\text{w/v}$ aqueous solution of cane sugar ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M = 342\\text{ g mol}^{-1}$) is isotonic with a $0.877\\%\\ \\text{w/v}$ aqueous solution of a non-electrolyte unknown substance $\\text{X}$ at the same temperature. Find the molar mass of $\\text{X}$.',
        options: [
          '$30\\text{ g mol}^{-1}$',
          '$60\\text{ g mol}^{-1}$',
          '$90\\text{ g mol}^{-1}$',
          '$120\\text{ g mol}^{-1}$',
        ],
        correctIndex: 1,
        explanation:
          'Isotonic non-electrolytes have equal molarities: $\\frac{5.0}{342} = \\frac{0.877}{M_X} \\implies M_X = \\frac{0.877 \\times 342}{5.0} \\approx 60.0\\text{ g mol}^{-1}$ (urea).',
      },
      {
        id: 'cso-27',
        category: 'numerical',
        topic: 'Degree of Dissociation from van ’t Hoff Factor',
        statement:
          'A $0.050\\text{ m}$ aqueous solution of $\\text{CaCl}_2$ ($M = 111$) exhibits $\\Delta T_f = 0.251^\\circ\\text{C}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$). What is the apparent percentage dissociation $\\alpha$ of $\\text{CaCl}_2$?',
        options: [
          '$70\\\\%$',
          '$85\\\\%$',
          '$90\\\\%$',
          '$100\\\\%$',
        ],
        correctIndex: 1,
        keyFormula: '$i = 1 + (n - 1)\\alpha$',
        explanation:
          '$i = \\frac{\\Delta T_f}{K_f m} = \\frac{0.251}{1.86 \\times 0.050} = \\frac{0.251}{0.093} \\approx 2.70$. For $\\text{CaCl}_2 \\to \\text{Ca}^{2+} + 2\\text{Cl}^-$ ($n = 3$), $\\alpha = \\frac{i - 1}{3 - 1} = \\frac{1.70}{2} = 0.85 = 85\\%$.',
      },
      {
        id: 'cso-28',
        category: 'numerical',
        topic: 'Degree of Dimerization of Benzoic Acid in Benzene',
        statement:
          '$2.0\\text{ g}$ of benzoic acid ($M = 122\\text{ g mol}^{-1}$) dissolved in $25\\text{ g}$ of benzene ($K_f = 4.9\\text{ K kg mol}^{-1}$) shows a freezing-point depression of $1.62\\text{ K}$. Assuming dimerization ($2\\text{HA} \\rightleftharpoons (\\text{HA})_2$), calculate the percentage association $\\alpha$.',
        options: [
          '$50.4\\\\%$',
          '$75.0\\\\%$',
          '$84.2\\\\%$',
          '$99.2\\\\%$',
        ],
        correctIndex: 3,
        keyFormula: 'For dimerization, $i = 1 - \\dfrac{\\alpha}{2}$',
        explanation:
          'Molality $m = \\frac{2.0/122}{0.025} = 0.6557\\text{ mol kg}^{-1}$, giving $i = \\frac{1.62}{4.9 \\times 0.6557} = 0.5042$. Thus $\\alpha = 2(1 - i) = 2(0.4958) \\approx 0.992 = 99.2\\%$.',
      },
      {
        id: 'cso-29',
        category: 'numerical',
        topic: 'Mixed Electrolytes & Effective van ’t Hoff Factor',
        statement:
          'Equal volumes of $0.10\\text{ M}$ aqueous $\\text{NaCl}$ ($i = 2$) and $0.10\\text{ M}$ aqueous $\\text{BaCl}_2$ ($i = 3$) are mixed at $300\\text{ K}$ ($R = 0.082\\text{ L atm K}^{-1}\\text{ mol}^{-1}$). What is the osmotic pressure of the resulting mixture?',
        options: [
          '$6.15\\text{ atm}$',
          '$12.30\\text{ atm}$',
          '$4.92\\text{ atm}$',
          '$8.61\\text{ atm}$',
        ],
        correctIndex: 0,
        explanation:
          'Halving concentrations upon mixing equal volumes gives $0.050\\text{ M NaCl}$ ($0.10\\text{ M ions}$) + $0.050\\text{ M BaCl}_2$ ($0.15\\text{ M ions}$) $= 0.25\\text{ M}$ total particles. Thus $\\Pi = 0.25 \\times 0.082 \\times 300 = 6.15\\text{ atm}$.',
      },
      {
        id: 'cso-30',
        category: 'numerical',
        topic: 'Weak Acid Dissociation Constant from Cryoscopy',
        statement:
          'A $0.20\\text{ m}$ aqueous solution of a weak monobasic acid $\\text{HA}$ freezes at $-0.4464^\\circ\\text{C}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$). Estimate its acid dissociation constant $K_a$ (treating $m \\approx C$).',
        options: [
          '$4.0 \\times 10^{-3}$',
          '$1.0 \\times 10^{-2}$',
          '$2.0 \\times 10^{-3}$',
          '$8.0 \\times 10^{-3}$',
        ],
        correctIndex: 1,
        explanation:
          '$i = \\frac{0.4464}{1.86 \\times 0.20} = \\frac{0.4464}{0.372} = 1.20$, so $\\alpha = i - 1 = 0.20$. Therefore $K_a = \\frac{C\\alpha^2}{1 - \\alpha} = \\frac{0.20 \\times 0.04}{0.80} = 0.010 = 1.0 \\times 10^{-2}$.',
      },
      {
        id: 'cso-31',
        category: 'challenger',
        topic: 'Exact Conversion Between Molarity, Density & Molality',
        statement:
          'A $3.0\\text{ M}$ aqueous solution of $\\text{Na}_2\\text{S}_2\\text{O}_3$ ($M_{\\text{solute}} = 158\\text{ g mol}^{-1}$) has density $\\rho = 1.25\\text{ g mL}^{-1}$. Calculate the exact molality ($m$) of $\\text{Na}_2\\text{S}_2\\text{O}_3$ in the solution.',
        options: [
          '$2.40\\text{ mol kg}^{-1}$',
          '$3.87\\text{ mol kg}^{-1}$',
          '$3.12\\text{ mol kg}^{-1}$',
          '$4.25\\text{ mol kg}^{-1}$',
        ],
        correctIndex: 1,
        keyFormula: '$m = \\dfrac{1000 M}{1000\\rho - M M_{\\text{solute}}}$',
        explanation:
          'In $1\\text{ L}$ solution ($1250\\text{ g}$), solute mass $= 3.0 \\times 158 = 474\\text{ g}$, leaving solvent water $= 1250 - 474 = 776\\text{ g} = 0.776\\text{ kg}$. Hence $m = \\frac{3.0}{0.776} \\approx 3.866 \\approx 3.87\\text{ mol kg}^{-1}$.',
      },
      {
        id: 'cso-32',
        category: 'challenger',
        topic: 'Separated Ice Mass Upon Cooling Below Freezing Point',
        statement:
          'A $1.00\\text{ kg}$ aqueous solution containing $62\\text{ g}$ of ethylene glycol ($M = 62$, so $938\\text{ g H}_2\\text{O}$) is cooled to $-4.0^\\circ\\text{C}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$). What mass of pure ice crystallizes out by the time equilibrium is reached at $-4.0^\\circ\\text{C}$?',
        options: [
          '$465\\text{ g}$',
          '$473\\text{ g}$',
          '$535\\text{ g}$',
          '$0\\text{ g}$ (solution does not freeze at $-4.0^\\circ\\text{C}$)',
        ],
        correctIndex: 1,
        explanation:
          'There is $1.0\\text{ mol}$ of ethylene glycol. At $-4.0^\\circ\\text{C}$, the remaining liquid water $w_1\\text{ (kg)}$ satisfies $4.0 = 1.86 \\times \\frac{1.0}{w_1} \\implies w_1 = \\frac{1.86}{4.0} = 0.465\\text{ kg} = 465\\text{ g}$ (liquid). Thus mass of separated ice $= 938 - 465 = 473\\text{ g}$.',
      },
      {
        id: 'cso-33',
        category: 'challenger',
        topic: 'Linear Plot of $1/y_A$ vs $1/x_A$ for Ideal Vapour Equilibrium',
        statement:
          'For a binary ideal liquid mixture of A and B ($P_A^\\circ = 100\\text{ mm Hg}$, $P_B^\\circ = 300\\text{ mm Hg}$), let $x_A$ and $y_A$ be the mole fractions of A in the liquid and vapour phases, respectively. What are the slope and $y$-intercept of a straight-line plot of $\\dfrac{1}{y_A}$ against $\\dfrac{1}{x_A}$?',
        options: [
          'Slope $= 3$, intercept $= -2$',
          'Slope $= \\frac{1}{3}$, intercept $= \\frac{2}{3}$',
          'Slope $= 3$, intercept $= 1$',
          'Slope $= 2$, intercept $= -1$',
        ],
        correctIndex: 0,
        explanation:
          '$y_A = \\frac{x_A P_A^\\circ}{x_A P_A^\\circ + (1 - x_A)P_B^\\circ} \\implies \\frac{1}{y_A} = \\frac{x_A P_A^\\circ + (1-x_A)P_B^\\circ}{x_A P_A^\\circ} = 1 - \\frac{P_B^\\circ}{P_A^\\circ} + \\frac{P_B^\\circ}{P_A^\\circ}\\frac{1}{x_A} = \\left(\\frac{300}{100}\\right)\\frac{1}{x_A} + \\left(1 - 3\\right) = \\frac{3}{x_A} - 2$.',
      },
      {
        id: 'cso-34',
        category: 'challenger',
        topic: 'Isotonic Equilibrium Between Urea & Partially Dissociating Salt',
        statement:
          'A $0.10\\text{ M}$ aqueous solution of $\\text{Na}_2\\text{SO}_4$ is found to be strictly isotonic with a $0.25\\text{ M}$ aqueous solution of urea at $298\\text{ K}$. Find the apparent percentage dissociation $\\alpha$ of $\\text{Na}_2\\text{SO}_4$ at this concentration.',
        options: [
          '$50\\\\%$',
          '$75\\\\%$',
          '$85\\\\%$',
          '$90\\\\%$',
        ],
        correctIndex: 1,
        explanation:
          'Isotonicity requires $i(0.10) = 1(0.25) \\implies i = 2.50$. For $\\text{Na}_2\\text{SO}_4 \\to 2\\text{Na}^+ + \\text{SO}_4^{2-}$ ($n = 3$), $\\alpha = \\frac{2.50 - 1}{3 - 1} = 0.75 = 75\\%$.',
      },
      {
        id: 'cso-35',
        category: 'challenger',
        topic: 'Two-Stage Fractional Vaporization Enrichment',
        statement:
          'Equimolar volatile liquids A ($P_A^\\circ = 400\\text{ mm Hg}$) and B ($P_B^\\circ = 100\\text{ mm Hg}$) form an ideal solution ($x_A = x_B = 0.5$). The first tiny droplet of vapour condensed from this mixture is then re-vaporized at the same temperature. What is the mole fraction of A in the SECOND vapour?',
        options: [
          '$0.800$',
          '$0.941$',
          '$0.667$',
          '$0.889$',
        ],
        correctIndex: 1,
        explanation:
          'At each stage, $\\frac{y_A}{y_B} = \\frac{P_A^\\circ}{P_B^\\circ}\\frac{x_A}{x_B} = 4\\frac{x_A}{x_B}$. Stage 1: $\\frac{y_A}{y_B} = 4(1) = 4 \\implies y_{A,1} = 0.80$. Re-vaporizing Stage 1 condensate: $\\frac{y_{A,2}}{y_{B,2}} = 4 \\times 4 = 16 \\implies y_{A,2} = \\frac{16}{17} \\approx 0.941$.',
      },
      {
        id: 'cso-36',
        category: 'challenger',
        topic: 'Osmotic Water Transfer Across Semipermeable Membrane',
        statement:
          'Two equal compartments ($1.0\\text{ L}$ each) separated by a fixed semipermeable membrane initially contain $0.10\\text{ M}$ glucose (left) and $0.30\\text{ M}$ glucose (right) at $298\\text{ K}$. Water passes through the membrane until osmotic pressures equalize (assuming negligible density/hydrostatic head difference). What volume of water transfers from left to right?',
        options: [
          '$0.25\\text{ L}$',
          '$0.50\\text{ L}$',
          '$0.33\\text{ L}$',
          '$0.67\\text{ L}$',
        ],
        correctIndex: 1,
        explanation:
          'Total glucose $= 0.10 + 0.30 = 0.40\\text{ mol}$ in total $2.0\\text{ L}$ water, so final equal molarity is $\\frac{0.40}{2.0} = 0.20\\text{ M}$. Left volume drops from $1.0\\text{ L}$ to $\\frac{0.10}{0.20} = 0.50\\text{ L}$, meaning $0.50\\text{ L}$ of water migrates left $\\to$ right.',
      },
      {
        id: 'cso-37',
        category: 'challenger',
        topic: 'Comparing $K_f$ and $K_b$ Using Enthalpy of Phase Transition',
        statement:
          'The thermodynamic expression for molal freezing-point depression constant of a solvent (molar mass $M_1$, normal freezing point $T_f^\\circ$, molar enthalpy of fusion $\\Delta_{\\text{fus}}H$) is $K_f = \\dfrac{M_1 R (T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}}H}$ (with $M_1$ in $\\text{g mol}^{-1}$). Why is $K_f$ almost always larger than $K_b$ for the same solvent (e.g., water: $K_f = 1.86$ vs $K_b = 0.52$)?',
        options: [
          '$\\Delta_{\\text{vap}}H$ ($40.7\\text{ kJ mol}^{-1}$ for water) is much larger than $\\Delta_{\\text{fus}}H$ ($6.01\\text{ kJ mol}^{-1}$), far outweighing the smaller $(T_f^\\circ / T_b^\\circ)^2$ ratio',
          '$T_f^\\circ > T_b^\\circ$ for water',
          'Solutes dissociate more completely near boiling than near freezing',
          'Water has higher molar mass at $0^\\circ\\text{C}$ than at $100^\\circ\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\frac{\\Delta_{\\text{vap}}H}{\\Delta_{\\text{fus}}H} \\approx \\frac{40.7}{6.01} \\approx 6.8$ dominates $\\left(\\frac{373}{273}\\right)^2 \\approx 1.87$, $K_f$ exceeds $K_b$ by roughly $3.6\\times$.',
      },
      {
        id: 'cso-38',
        category: 'challenger',
        topic: 'Ostwald–Walker Dynamic Vapour Pressure Measurement',
        statement:
          'Dry air is bubbled slowly in series through bulbs containing an aqueous solution of a non-volatile solute, then pure water, and finally a U-tube of anhydrous $\\text{CaCl}_2$. If the solution bulbs lose $2.45\\text{ g}$ and the pure water bulbs lose $0.050\\text{ g}$, find the relative lowering of vapour pressure $\\dfrac{P^\\circ - P}{P^\\circ}$.',
        options: [
          '$0.020$',
          '$0.0204$',
          '$0.980$',
          '$0.050$',
        ],
        correctIndex: 0,
        explanation:
          'Dry air first saturates at solution pressure $P$ (loss $\\Delta w_1 \\propto P$) and then picks up additional moisture up to $P^\\circ$ in the pure water bulbs (loss $\\Delta w_2 \\propto P^\\circ - P$). Thus $\\frac{P^\\circ - P}{P^\\circ} = \\frac{\\Delta w_2}{\\Delta w_1 + \\Delta w_2} = \\frac{0.050}{2.45 + 0.050} = \\frac{0.050}{2.50} = 0.020$.',
      },
      {
        id: 'cso-39',
        category: 'challenger',
        topic: 'Complex Formation Impact on van ’t Hoff Factor (HgI2 + KI)',
        statement:
          'What happens to the freezing point of a $0.10\\text{ M}$ aqueous $\\text{KI}$ solution ($0.20\\text{ M}$ particles) when $0.050\\text{ mol}$ of solid $\\text{HgI}_2$ is added per litre and dissolves completely via $\\text{HgI}_2(s) + 2\\text{I}^-(aq) \\to [\\text{HgI}_4]^{2-}(aq)$?',
        options: [
          'The freezing point RISES (depression shrinks by $25\\%$) because two $\\text{I}^-$ ions are consumed per one $[\\text{HgI}_4]^{2-}$ complex ion formed, reducing total solute particles',
          'The freezing point drops sharply because total solute mass increased',
          'The freezing point stays strictly unchanged because $\\text{K}^+$ is unchanged',
          'The solution boils immediately at $0^\\circ\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          'Consuming $0.10\\text{ mol}$ $\\text{I}^-$ yields only $0.050\\text{ mol}$ $[\\text{HgI}_4]^{2-}$, cutting total ion concentration from $0.20\\text{ M}$ ($0.10\\text{ K}^+ + 0.10\\text{ I}^-$) down to $0.15\\text{ M}$ ($0.10\\text{ K}^+ + 0.050\\text{ HgI}_4^{2-}$), shrinking $\\Delta T_f$ and raising $T_f$.',
      },
      {
        id: 'cso-40',
        category: 'challenger',
        topic: 'Non-Ideal Azeotrope Composition vs Pressure Shift (Konowaloff)',
        statement:
          'Ethanol ($T_b^\\circ = 78.3^\\circ\\text{C}$) and water ($T_b^\\circ = 100^\\circ\\text{C}$) form a minimum-boiling azeotrope at $78.15^\\circ\\text{C}$ containing $95.6\\%$ ethanol by mass. Suppose a mixture containing $50\\%$ ethanol by mass is distilled in an ideal column. What are the initial distillate (overhead) and pot residue compositions, respectively?',
        options: [
          'Distillate approaches the $95.6\\%$ azeotrope ($78.15^\\circ\\text{C}$), leaving pure water ($100^\\circ\\text{C}$) as the pot residue',
          'Distillate is pure ethanol ($100\\%$) and residue is pure water',
          'Distillate is pure water ($100^\\circ\\text{C}$) and residue is $95.6\\%$ azeotrope',
          'Distillate is $50\\%$ ethanol and residue is $95.6\\%$ ethanol',
        ],
        correctIndex: 0,
        explanation:
          'The lowest-boiling species/mixture exits overhead first: here the minimum-boiling azeotrope ($95.6\\%$ EtOH, $78.15^\\circ\\text{C}$) distills over first, enriching the remaining pot liquid toward pure water ($100^\\circ\\text{C}$).',
      },
    ],
  },

  'chem-electrochemistry': {
    chapterLabel: 'Chapter 11',
    title: 'Electrochemistry — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (12 Conceptual, 12 Numerical, 6 Official IAT PYQs, 10 Challengers) covering electrochemical and galvanic cells, Nernst equation, conductance and Kohlrausch law, electrolysis and Faraday laws, batteries, fuel cells, and corrosion.',
    storageKey: 'imp_q_chem_electrochemistry_v1',
    questions: [
      {
        id: 'cel-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Electrolysis of Aqueous CuSO4 with Inert Electrodes',
        statement:
          'An aqueous solution of $\\text{CuSO}_4$ is electrolyzed using inert platinum electrodes until the blue colour of the solution completely disappears. Which ionic concentration relation holds in the resulting solution?',
        options: [
          '$[\\text{H}^+] > [\\text{SO}_4^{2-}]$',
          '$[\\text{H}^+] = [\\text{SO}_4^{2-}]$',
          '$[\\text{H}^+] < [\\text{SO}_4^{2-}]$',
          '$[\\text{Cu}^{2+}] > [\\text{SO}_4^{2-}]$',
        ],
        correctIndex: 0,
        keyFormula: '$2\\text{Cu}^{2+} + 2\\text{H}_2\\text{O} \\to 2\\text{Cu}(s) + \\text{O}_2(g) + 4\\text{H}^+$',
        explanation:
          'At the cathode, $\\text{Cu}^{2+}$ is reduced to $\\text{Cu}(s)$; at the Pt anode, water is oxidized to $\\text{O}_2$ and $\\text{H}^+$ ($2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$), while $\\text{SO}_4^{2-}$ acts as a spectator ion. Once all $\\text{Cu}^{2+}$ has deposited, electroneutrality of the remaining $\\text{H}_2\\text{SO}_4$ solution requires $[\\text{H}^+] = 2[\\text{SO}_4^{2-}] > [\\text{SO}_4^{2-}]$.',
      },
      {
        id: 'cel-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Nernst Equation Calculation for Half-Cell / Cell Potential',
        statement:
          'For the cell reaction $\\text{Zn}(s) + 2\\text{H}^+(aq) \\to \\text{Zn}^{2+}(aq) + \\text{H}_2(g)$ at $298\\text{ K}$, suppose $E^\\circ_{\\text{cell}} = 0.28\\text{ V}$, $[\\text{Zn}^{2+}] = 1.0\\text{ M}$, $p(\\text{H}_2) = 1\\text{ bar}$, and $[\\text{H}^+] = 10\\text{ M}$. What is $E_{\\text{cell}}$? (Take $\\frac{2.303RT}{F} = 0.059\\text{ V}$.)',
        options: [
          '$0.339\\text{ V}$',
          '$0.221\\text{ V}$',
          '$0.310\\text{ V}$',
          '$0.398\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log_{10} Q$',
        explanation:
          'Here $n = 2$ and $Q = \\frac{[\\text{Zn}^{2+}]\\,p(\\text{H}_2)}{[\\text{H}^+]^2} = \\frac{1.0 \\times 1}{10^2} = 10^{-2}$. Therefore, $E_{\\text{cell}} = 0.28 - \\frac{0.059}{2}\\log_{10}(10^{-2}) = 0.28 + 0.059 = 0.339\\text{ V}$.',
      },
      {
        id: 'cel-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Solubility Product from Standard Electrode Potentials',
        statement:
          'Consider the galvanic cell $\\text{Ag}(s) \\mid \\text{Ag}^+(aq),\\ \\text{Cl}^-(aq) \\mid \\text{AgCl}(s) \\mid \\text{Ag}(s)$ at $298\\text{ K}$. Given $E^\\circ(\\text{Ag}^+/\\text{Ag}) = 0.79\\text{ V}$ and $E^\\circ(\\text{Cl}^-/\\text{AgCl}/\\text{Ag}) = 0.22\\text{ V}$, what is $\\ln K_{\\text{sp}}$ for $\\text{AgCl}$? (Use $RT/F = 0.0257\\text{ V}$.)',
        options: [
          '$-22.2$',
          '$+22.2$',
          '$-9.6$',
          '$-39.3$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta G^\\circ = -RT\\ln K_{\\text{sp}} = -nFE^\\circ_{\\text{cell}}$',
        explanation:
          'Anode: $\\text{Ag}(s) \\to \\text{Ag}^+ + e^-$; Cathode: $\\text{AgCl}(s) + e^- \\to \\text{Ag}(s) + \\text{Cl}^-$. Adding gives $\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(aq) + \\text{Cl}^-(aq)$ with $n = 1$ and $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.22 - 0.79 = -0.57\\text{ V}$. Hence $\\ln K_{\\text{sp}} = \\frac{E^\\circ_{\\text{cell}}}{RT/F} = \\frac{-0.57}{0.0257} \\approx -22.2$.',
      },
      {
        id: 'cel-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Faraday’s First Law of Electrolysis',
        statement:
          'How long does it take to reduce $1.0\\text{ mol}$ of $\\text{MnO}_4^-$ ions completely to $\\text{Mn}^{2+}$ ions in acidic medium using a steady current of $2.5\\text{ A}$? ($1\\text{ F} = 96485\\text{ C mol}^{-1}$.)',
        options: [
          '$53.6\\text{ hours}$',
          '$10.7\\text{ hours}$',
          '$21.4\\text{ hours}$',
          '$42.9\\text{ hours}$',
        ],
        correctIndex: 0,
        keyFormula: '$Q = It = nF$',
        explanation:
          'The half-reaction $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ requires $n = 5\\text{ mol}$ of electrons per mole of $\\text{MnO}_4^-$. Thus $Q = 5 \\times 96485 = 482425\\text{ C}$, giving $t = \\frac{482425}{2.5\\text{ A}} = 192970\\text{ s} \\approx 53.6\\text{ hours}$.',
      },
      {
        id: 'cel-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Selective Cathodic Deposition via Nernst Potential',
        statement:
          'An aqueous solution contains $1.0\\text{ M}\\ \\text{X}^{2+}$ ($E^\\circ_{\\text{X}^{2+}/\\text{X}} = +0.35\\text{ V}$) and $0.001\\text{ M}\\ \\text{Y}^{2+}$ ($E^\\circ_{\\text{Y}^{2+}/\\text{Y}} = +0.40\\text{ V}$) at $298\\text{ K}$. When a reducing potential just negative enough to initiate metal deposition is applied to the cathode, which metal deposits first?',
        options: [
          'Only $\\text{X}$',
          'Only $\\text{Y}$',
          'Both $\\text{X}$ and $\\text{Y}$ simultaneously in a $1:1$ mole ratio',
          'Neither $\\text{X}$ nor $\\text{Y}$ can deposit from aqueous medium',
        ],
        correctIndex: 0,
        keyFormula: '$E_{\\text{M}^{2+}/\\text{M}} = E^\\circ - \\dfrac{0.059}{2}\\log_{10}\\dfrac{1}{[\\text{M}^{2+}]}$',
        explanation:
          'At $1.0\\text{ M}$, $E(\\text{X}^{2+}/\\text{X}) = +0.350\\text{ V}$. At $0.001\\text{ M}$, $E(\\text{Y}^{2+}/\\text{Y}) = 0.40 + \\frac{0.059}{2}\\log_{10}(10^{-3}) = 0.40 - 0.0885 = +0.3115\\text{ V}$. Because $+0.350\\text{ V} > +0.3115\\text{ V}$, $\\text{X}^{2+}$ has the higher actual reduction potential and only $\\text{X}$ deposits initially.',
      },
      {
        id: 'cel-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Kohlrausch Law & Limiting Molar Conductivity Extrapolation',
        statement:
          'The molar conductivity $\\Lambda_m$ of aqueous $\\text{KCl}$ at $298\\text{ K}$ is $149.1\\text{ S cm}^2\\text{ mol}^{-1}$ at $c = 1.0 \\times 10^{-4}\\text{ mol L}^{-1}$ and $147.1\\text{ S cm}^2\\text{ mol}^{-1}$ at $c = 9.0 \\times 10^{-4}\\text{ mol L}^{-1}$. Assuming the Debye-Hückel-Onsager relation $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$, what is $\\Lambda_m^\\circ$ for $\\text{KCl}$?',
        options: [
          '$150.1\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$151.1\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$148.1\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$152.1\\text{ S cm}^2\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Lambda_m = \\Lambda_m^\\circ - A c^{1/2}$',
        explanation:
          'Taking $\\sqrt{c_1} = 0.01$ and $\\sqrt{c_2} = 0.03$, the slope is $A = \\frac{149.1 - 147.1}{0.03 - 0.01} = 100\\text{ S cm}^2\\text{ mol}^{-1}(\\text{mol L}^{-1})^{-1/2}$. Therefore $\\Lambda_m^\\circ = 149.1 + 100(0.01) = 150.1\\text{ S cm}^2\\text{ mol}^{-1}$.',
      },
      {
        id: 'cel-7',
        category: 'conceptual',
        topic: 'Role of Salt Bridge & Liquid Junction Potential',
        statement:
          'Which statement correctly describes why inert $\\text{KCl}$ or $\\text{NH}_4\\text{NO}_3$ is preferred in an agar-agar salt bridge of a Daniell cell?',
        options: [
          'The cation and anion have nearly equal ionic mobilities, minimizing liquid junction potential while maintaining electrical neutrality',
          'They react directly with $\\text{Cu}^{2+}$ and $\\text{Zn}^{2+}$ to increase the standard EMF of the cell',
          'They convert the galvanic cell into an electrolytic cell under open-circuit conditions',
          'They stop electron flow in the external wire so internal ion migration dominates',
        ],
        correctIndex: 0,
        explanation:
          'In $\\text{KCl}$ and $\\text{NH}_4\\text{NO}_3$, the transport numbers of cation and anion are close to $0.5$ (nearly equal mobilities), which prevents charge separation across the junction (minimizing liquid junction potential) without reacting with $\\text{Zn}^{2+}$ or $\\text{Cu}^{2+}$ (note: $\\text{KCl}$ is avoided if $\\text{Ag}^+$ or $\\text{Pb}^{2+}$ is present due to halide precipitation).',
      },
      {
        id: 'cel-8',
        category: 'conceptual',
        topic: 'Intensive Nature of Electrode Potential',
        statement:
          'If the stoichiometric equation of a galvanic cell reaction is multiplied by $2$, how do $E^\\circ_{\\text{cell}}$, $\\Delta_r G^\\circ$, and equilibrium constant $K$ change?',
        options: [
          '$E^\\circ_{\\text{cell}}$ remains unchanged, $\\Delta_r G^\\circ$ doubles, and $K$ is squared',
          '$E^\\circ_{\\text{cell}}$, $\\Delta_r G^\\circ$, and $K$ all double',
          '$E^\\circ_{\\text{cell}}$ halves, $\\Delta_r G^\\circ$ stays constant, and $K$ stays constant',
          '$E^\\circ_{\\text{cell}}$ doubles, $\\Delta_r G^\\circ$ doubles, and $K$ stays constant',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -RT\\ln K$',
        explanation:
          'Electrode/cell potential $E^\\circ$ is an intensive property (energy per unit charge), so multiplying an equation by $2$ doubles $n$ and doubles the extensive $\\Delta_r G^\\circ$ while leaving $E^\\circ = -\\Delta_r G^\\circ/(nF)$ unchanged; correspondingly $K_{\\text{new}} = K^2$.',
      },
      {
        id: 'cel-9',
        category: 'conceptual',
        topic: 'Concentration Dependence of Conductance vs Molar Conductivity',
        statement:
          'Upon diluting an aqueous solution of either a strong electrolyte ($\\text{KCl}$) or a weak electrolyte ($\\text{CH}_3\\text{COOH}$) with pure water at constant temperature, how do specific conductivity ($\\kappa$) and molar conductivity ($\\Lambda_m$) change?',
        options: [
          '$\\kappa$ decreases for both, whereas $\\Lambda_m$ increases for both',
          'Both $\\kappa$ and $\\Lambda_m$ increase for both electrolytes',
          '$\\kappa$ increases for $\\text{CH}_3\\text{COOH}$ and decreases for $\\text{KCl}$',
          '$\\Lambda_m$ decreases for $\\text{KCl}$ because interionic attraction increases on dilution',
        ],
        correctIndex: 0,
        keyFormula: '$\\Lambda_m = \\dfrac{1000\\kappa}{c}$',
        explanation:
          'Conductivity $\\kappa$ is the conductance of $1\\text{ cm}^3$ of solution; dilution reduces the number of current-carrying ions per $\\text{cm}^3$, so $\\kappa$ always decreases. Molar conductivity $\\Lambda_m = \\kappa V$ (conductance of a solution containing $1\\text{ mol}$ electrolyte) increases on dilution—gradually for strong electrolytes (reduced interionic drag) and steeply at low $c$ for weak electrolytes (increased degree of ionization $\\alpha$).',
      },
      {
        id: 'cel-10',
        category: 'conceptual',
        topic: 'Standard Hydrogen Electrode (SHE)',
        statement:
          'Which set of conditions defines the Standard Hydrogen Electrode (SHE) assigned $E^\\circ = 0.00\\text{ V}$ at all temperatures?',
        options: [
          '$\\text{Pt}$ coated with platinum black dipping in $a_{\\text{H}^+} = 1$ ($\\approx 1\\text{ M HCl}$) with $\\text{H}_2(g)$ bubbled at $1\\text{ bar}$',
          'Polished copper wire dipping in $1\\text{ M NaOH}$ with $\\text{H}_2(g)$ at $10\\text{ bar}$',
          'Pure $\\text{H}_2\\text{O}$ at $\\text{pH } 7$ with $\\text{H}_2(g)$ at $1\\text{ bar}$',
          '$\\text{Pt}$ wire dipping in $1\\text{ M H}_2\\text{SO}_4$ with $\\text{O}_2(g)$ at $1\\text{ bar}$',
        ],
        correctIndex: 0,
        explanation:
          'By IUPAC convention, the SHE consists of platinized platinum foil in a solution of unit hydrogen ion activity ($[\\text{H}^+] \\approx 1\\text{ M}$) with pure $\\text{H}_2(g)$ bubbled continuously at $1\\text{ bar}$ pressure.',
      },
      {
        id: 'cel-11',
        category: 'conceptual',
        topic: 'Aqueous NaCl Electrolysis & Overpotential',
        statement:
          'During the electrolysis of concentrated aqueous $\\text{NaCl}$ (brine) between inert graphite/Pt electrodes, $\\text{Cl}_2(g)$ is evolved at the anode instead of $\\text{O}_2(g)$ despite $E^\\circ(\\text{O}_2/\\text{H}_2\\text{O}) = +1.23\\text{ V} < E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = +1.36\\text{ V}$. Why does this happen?',
        options: [
          'Oxidation of water to $\\text{O}_2$ is kinetically slow and requires a large activation overpotential, making $\\text{Cl}^-$ oxidation favourable',
          'Sodium metal forms first and reduces $\\text{O}_2$ immediately back to water',
          'Water cannot undergo oxidation at any anode material',
          '$\\text{Cl}^-$ ions have a lower standard reduction potential than $\\text{H}_2\\text{O}$',
        ],
        correctIndex: 0,
        explanation:
          'Although thermodynamics alone slightly favours $\\text{O}_2$ evolution at $1\\text{ M}$, the four-electron oxidation of water has a high kinetic barrier (overpotential / bubble overvoltage) at common electrodes, whereas $\\text{Cl}^-$ oxidation to $\\text{Cl}_2$ proceeds rapidly and is further favoured in concentrated brine.',
      },
      {
        id: 'cel-12',
        category: 'conceptual',
        topic: 'Secondary Battery Chemistry: Lead-Acid Cell',
        statement:
          'During the discharging of a lead storage battery ($38\\%\\ \\text{H}_2\\text{SO}_4$ electrolyte), what happens at the anode, cathode, and in the electrolyte?',
        options: [
          '$\\text{Pb}$ is oxidized to $\\text{PbSO}_4$ at the anode, $\\text{PbO}_2$ is reduced to $\\text{PbSO}_4$ at the cathode, and $\\text{H}_2\\text{SO}_4$ concentration decreases',
          '$\\text{PbO}_2$ forms at the anode while $\\text{H}_2\\text{SO}_4$ concentration increases',
          'Pure $\\text{Pb}$ deposits at both electrodes and $\\text{SO}_2$ gas escapes',
          'Only $\\text{PbSO}_4$ is converted back to $\\text{Pb}$ and $\\text{PbO}_2$ during discharge',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\rightleftharpoons 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$',
        explanation:
          'During discharge, $\\text{Pb}$ anode and $\\text{PbO}_2$ cathode both form insoluble $\\text{PbSO}_4(s)$ while consuming $\\text{H}_2\\text{SO}_4$ and producing $\\text{H}_2\\text{O}$, lowering electrolyte density. Recharging reverses the reaction.',
      },
      {
        id: 'cel-13',
        category: 'conceptual',
        topic: 'Mercury Cell & Constant Cell Potential',
        statement:
          'Why does a dry mercury cell ($\\text{Zn(Hg)} \\mid \\text{KOH-ZnO paste} \\mid \\text{HgO(s)}, \\text{C}$) maintain an almost constant voltage ($\\approx 1.35\\text{ V}$) throughout its useful life?',
        options: [
          'The overall reaction $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$ involves no dissolved ions whose concentrations change during discharge',
          'It continuously absorbs $\\text{O}_2$ from the air to keep $p(\\text{O}_2)$ constant',
          'The $\\text{KOH}$ electrolyte is oxidized cleanly into $\\text{K}_2\\text{O}$',
          'Its temperature coefficient is zero and $Q$ doubles every hour',
        ],
        correctIndex: 0,
        explanation:
          'All reactants and products in the overall cell reaction $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$ are pure solids or liquids of unit activity, so the reaction quotient $Q = 1$ stays constant and the cell potential remains steady at $\\approx 1.35\\text{ V}$.',
      },
      {
        id: 'cel-14',
        category: 'conceptual',
        topic: 'Hydrogen-Oxygen Fuel Cell Characteristics',
        statement:
          'Which statement about the alkaline $\\text{H}_2$–$\\text{O}_2$ fuel cell used in space missions is INCORRECT?',
        options: [
          'Its theoretical efficiency is capped below $40\\%$ by the Carnot thermal limit',
          'Hydroxide ions ($\\text{OH}^-$) migrate in the aqueous $\\text{KOH}$ electrolyte while electrons flow through the external circuit',
          'Finely divided $\\text{Pt}$ or $\\text{Pd}$ catalysts incorporated into porous carbon electrodes speed up electrode reactions',
          'Its overall reaction $\\text{2H}_2(g) + \\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l)$ produces water and avoids combustion pollutants',
        ],
        correctIndex: 0,
        explanation:
          'Unlike heat engines, fuel cells convert chemical free energy directly into electrical energy and are NOT limited by the Carnot heat-engine cycle ($\\eta_{\\text{ideal}} = \\Delta G / \\Delta H \\approx 83\\%$ for $\\text{H}_2$–$\\text{O}_2$, achieving $\\sim 60$–$70\\%$ in practice vs $\\sim 40\\%$ in thermal power plants).',
      },
      {
        id: 'cel-15',
        category: 'conceptual',
        topic: 'Electrochemical Mechanism of Iron Rusting',
        statement:
          'In the electrochemical rusting of iron exposed to moist air containing dissolved $\\text{CO}_2$, which reaction occurs at the cathodic spots on the iron surface?',
        options: [
          '$\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\to 2\\text{H}_2\\text{O}(l)$',
          '$\\text{Fe}(s) \\to \\text{Fe}^{2+}(aq) + 2e^-$',
          '$\\text{Fe}^{3+}(aq) + 3e^- \\to \\text{Fe}(s)$',
          '$2\\text{Cl}^-(aq) \\to \\text{Cl}_2(g) + 2e^-$',
        ],
        correctIndex: 0,
        explanation:
          'At anodic regions, $\\text{Fe}$ oxidizes to $\\text{Fe}^{2+} + 2e^-$ ($E^\\circ = -0.44\\text{ V}$). Electrons flow through the metal to cathodic regions where dissolved $\\text{O}_2$ is reduced in the presence of $\\text{H}^+$ (from dissolved $\\text{CO}_2$/moisture): $\\text{O}_2 + 4\\text{H}^+ + 4e^- \\to 2\\text{H}_2\\text{O}$ ($E^\\circ = +1.23\\text{ V}$).',
      },
      {
        id: 'cel-16',
        category: 'conceptual',
        topic: 'Sacrificial Cathodic Protection',
        statement:
          'Why does a zinc coating (galvanization) still protect an underlying steel pipe from rusting even after the zinc layer is scratched to expose iron?',
        options: [
          'Because $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V} < E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0.44\\text{ V}$, $\\text{Zn}$ acts as the sacrificial anode and forces $\\text{Fe}$ to remain cathodic',
          'Because zinc has a higher reduction potential than iron and plates out onto iron',
          'Because $\\text{ZnO}$ forms an impenetrable liquid seal over every scratch',
          'Because zinc is non-conducting and breaks the local cell circuit',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\text{Zn}$ is more easily oxidized ($E^\\circ = -0.76\\text{ V}$) than $\\text{Fe}$ ($-0.44\\text{ V}$), exposed $\\text{Zn}$ and $\\text{Fe}$ in moisture form a galvanic couple where $\\text{Zn}$ oxidizes sacrificially while keeping $\\text{Fe}$ protected against oxidation (unlike tin plating, where scratching accelerates iron corrosion).',
      },
      {
        id: 'cel-17',
        category: 'conceptual',
        topic: 'Reducing Strength from Standard Electrode Potentials',
        statement:
          'Given standard reduction potentials: $E^\\circ(\\text{K}^+/\\text{K}) = -2.93\\text{ V}$, $E^\\circ(\\text{Ag}^+/\\text{Ag}) = +0.80\\text{ V}$, $E^\\circ(\\text{Hg}^{2+}/\\text{Hg}) = +0.79\\text{ V}$, $E^\\circ(\\text{Mg}^{2+}/\\text{Mg}) = -2.37\\text{ V}$, and $E^\\circ(\\text{Cr}^{3+}/\\text{Cr}) = -0.74\\text{ V}$. What is the correct order of INCREASING reducing power of these metals in aqueous solution?',
        options: [
          '$\\text{Ag} < \\text{Hg} < \\text{Cr} < \\text{Mg} < \\text{K}$',
          '$\\text{K} < \\text{Mg} < \\text{Cr} < \\text{Hg} < \\text{Ag}$',
          '$\\text{Hg} < \\text{Ag} < \\text{Cr} < \\text{K} < \\text{Mg}$',
          '$\\text{Cr} < \\text{Mg} < \\text{K} < \\text{Ag} < \\text{Hg}$',
        ],
        correctIndex: 0,
        explanation:
          'A lower (more negative) standard reduction potential corresponds to a stronger tendency of the metal to be oxidized and hence stronger reducing power: $+0.80\\text{ V}$ ($\\text{Ag}$, weakest) $< +0.79\\text{ V}$ ($\\text{Hg}$) $< -0.74\\text{ V}$ ($\\text{Cr}$) $< -2.37\\text{ V}$ ($\\text{Mg}$) $< -2.93\\text{ V}$ ($\\text{K}$, strongest).',
      },
      {
        id: 'cel-18',
        category: 'conceptual',
        topic: 'AC Frequency in Conductivity Cell Measurement',
        statement:
          'Why is an alternating current (AC) source rather than a direct current (DC) source used with a Wheatstone bridge to measure the ionic resistance of an electrolytic solution?',
        options: [
          'DC would cause electrolysis at the electrodes, changing solution concentration and introducing polarization EMF',
          'DC cannot pass through ionic solutions at all',
          'AC eliminates ionic motion and measures only electronic conduction',
          'AC raises the temperature so $\\Lambda_m$ equals $\\Lambda_m^\\circ$',
        ],
        correctIndex: 0,
        explanation:
          'Using DC alters the composition of the solution near the electrodes via electrolysis and sets up back-EMF (polarization), whereas high-frequency AC prevents net electrolysis and keeps the concentration undisturbed.',
      },
      {
        id: 'cel-19',
        category: 'numerical',
        topic: 'Conductivity and Molar Conductivity from Resistance',
        statement:
          'A conductivity cell with cell constant $G^* = 1.29\\text{ cm}^{-1}$ shows a resistance of $100\\ \\Omega$ when filled with $0.10\\text{ mol L}^{-1}\\ \\text{KCl}$ solution at $298\\text{ K}$. What is the molar conductivity $\\Lambda_m$ of this $\\text{KCl}$ solution?',
        options: [
          '$129\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$12.9\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$0.129\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$1290\\text{ S cm}^2\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\kappa = \\dfrac{G^*}{R},\\quad \\Lambda_m = \\dfrac{1000\\kappa}{M}$',
        explanation:
          '$\\kappa = \\frac{1.29\\text{ cm}^{-1}}{100\\ \\Omega} = 0.0129\\text{ S cm}^{-1}$. Then $\\Lambda_m = \\frac{1000 \\times 0.0129}{0.10} = 129\\text{ S cm}^2\\text{ mol}^{-1}$.',
      },
      {
        id: 'cel-20',
        category: 'numerical',
        topic: 'Kohlrausch Law of Independent Migration of Ions',
        statement:
          'At $298\\text{ K}$, the limiting molar conductivities $\\Lambda_m^\\circ$ of $\\text{HCl}$, $\\text{NaCl}$, and $\\text{CH}_3\\text{COONa}$ are $426.1$, $126.5$, and $91.0\\text{ S cm}^2\\text{ mol}^{-1}$, respectively. What is $\\Lambda_m^\\circ$ for acetic acid ($\\text{CH}_3\\text{COOH}$)?',
        options: [
          '$390.6\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$208.6\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$643.6\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$461.6\\text{ S cm}^2\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) - \\Lambda_m^\\circ(\\text{NaCl})$',
        explanation:
          'By Kohlrausch’s law, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\lambda^\\circ_{\\text{H}^+} + \\lambda^\\circ_{\\text{CH}_3\\text{COO}^-} = 426.1 + 91.0 - 126.5 = 390.6\\text{ S cm}^2\\text{ mol}^{-1}$.',
      },
      {
        id: 'cel-21',
        category: 'numerical',
        topic: 'Dissociation Constant of Weak Electrolyte via Conductance',
        statement:
          'A $0.05\\text{ mol L}^{-1}$ solution of a weak monobasic acid $\\text{HA}$ has $\\Lambda_m = 7.8\\text{ S cm}^2\\text{ mol}^{-1}$ at $298\\text{ K}$. Given $\\Lambda_m^\\circ(\\text{HA}) = 390\\text{ S cm}^2\\text{ mol}^{-1}$, what is the acid dissociation constant $K_a$?',
        options: [
          '$2.04 \\times 10^{-5}$',
          '$1.02 \\times 10^{-3}$',
          '$4.00 \\times 10^{-4}$',
          '$2.00 \\times 10^{-6}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ},\\quad K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}$',
        explanation:
          'The degree of dissociation is $\\alpha = \\frac{7.8}{390} = 0.02$. Hence $K_a = \\frac{0.05 \\times (0.02)^2}{1 - 0.02} = \\frac{2.0 \\times 10^{-5}}{0.98} \\approx 2.04 \\times 10^{-5}$.',
      },
      {
        id: 'cel-22',
        category: 'numerical',
        topic: 'Standard Gibbs Free Energy and Equilibrium Constant of Daniell Cell',
        statement:
          'For the Daniell cell $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ at $298\\text{ K}$. Taking $F = 96500\\text{ C mol}^{-1}$ and $2.303RT/F = 0.059\\text{ V}$, what are $\\Delta_r G^\\circ$ and $\\log_{10} K_c$?',
        options: [
          '$\\Delta_r G^\\circ = -212.3\\text{ kJ mol}^{-1},\\ \\log_{10} K_c = 37.3$',
          '$\\Delta_r G^\\circ = -106.15\\text{ kJ mol}^{-1},\\ \\log_{10} K_c = 18.6$',
          '$\\Delta_r G^\\circ = +212.3\\text{ kJ mol}^{-1},\\ \\log_{10} K_c = -37.3$',
          '$\\Delta_r G^\\circ = -424.6\\text{ kJ mol}^{-1},\\ \\log_{10} K_c = 74.6$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}},\\quad \\log_{10} K_c = \\dfrac{nE^\\circ_{\\text{cell}}}{0.059}$',
        explanation:
          'With $n = 2$, $\\Delta_r G^\\circ = -2 \\times 96500 \\times 1.10 = -212300\\text{ J mol}^{-1} = -212.3\\text{ kJ mol}^{-1}$, and $\\log_{10} K_c = \\frac{2 \\times 1.10}{0.059} \\approx 37.29 \\approx 37.3$.',
      },
      {
        id: 'cel-23',
        category: 'numerical',
        topic: 'Hydrogen Concentration Cell EMF',
        statement:
          'Calculate the EMF at $298\\text{ K}$ of the concentration cell $\\text{Pt} \\mid \\text{H}_2(1\\text{ bar}) \\mid \\text{H}^+(10^{-6}\\text{ M}) \\parallel \\text{H}^+(10^{-3}\\text{ M}) \\mid \\text{H}_2(1\\text{ bar}) \\mid \\text{Pt}$.',
        options: [
          '$+0.177\\text{ V}$',
          '$+0.0885\\text{ V}$',
          '$-0.177\\text{ V}$',
          '$+0.354\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$E_{\\text{cell}} = 0.059\\,(\\text{pH}_{\\text{anode}} - \\text{pH}_{\\text{cathode}})$',
        explanation:
          'The overall cell transfer is $2\\text{H}^+(10^{-3}\\text{ M}) \\to 2\\text{H}^+(10^{-6}\\text{ M})$ ($n = 2$, $E^\\circ_{\\text{cell}} = 0$). By Nernst, $E_{\\text{cell}} = -\\frac{0.059}{2}\\log_{10}\\left(\\frac{10^{-6}}{10^{-3}}\\right)^2 = 0.059 \\times 3 = +0.177\\text{ V}$.',
      },
      {
        id: 'cel-24',
        category: 'numerical',
        topic: 'Faraday’s First Law: Mass of Aluminium Deposited',
        statement:
          'What mass of aluminium ($M = 27\\text{ g mol}^{-1}$) is deposited at the cathode from molten $\\text{Al}_2\\text{O}_3$ by passing a current of $1.93\\text{ A}$ for $1000\\text{ s}$? ($1\\text{ F} = 96500\\text{ C mol}^{-1}$.)',
        options: [
          '$0.18\\text{ g}$',
          '$0.54\\text{ g}$',
          '$0.27\\text{ g}$',
          '$0.09\\text{ g}$',
        ],
        correctIndex: 0,
        keyFormula: '$m = \\dfrac{M}{n} \\cdot \\dfrac{It}{F}$',
        explanation:
          'Total charge $Q = It = 1.93 \\times 1000 = 1930\\text{ C} = \\frac{1930}{96500} = 0.02\\text{ F}$. Since $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ ($n = 3$), mass $= \\frac{27}{3} \\times 0.02 = 0.18\\text{ g}$.',
      },
      {
        id: 'cel-25',
        category: 'numerical',
        topic: 'Faraday’s Second Law: Electrolytic Cells in Series',
        statement:
          'Two electrolytic cells containing aqueous $\\text{AgNO}_3$ and aqueous $\\text{CuSO}_4$ are connected in series. If $1.08\\text{ g}$ of silver ($M_{\\text{Ag}} = 108\\text{ g mol}^{-1}$) deposits in the first cell, what mass of copper ($M_{\\text{Cu}} = 63.5\\text{ g mol}^{-1}$) deposits in the second cell?',
        options: [
          '$0.3175\\text{ g}$',
          '$0.635\\text{ g}$',
          '$1.27\\text{ g}$',
          '$0.1588\\text{ g}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\dfrac{m_1}{E_1} = \\dfrac{m_2}{E_2}$',
        explanation:
          'Moles of $\\text{Ag}$ deposited $= 1.08 / 108 = 0.01\\text{ mol}$, corresponding to $0.01\\text{ F}$ of charge ($n=1$). In the $\\text{CuSO}_4$ cell ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, $n=2$), mass of $\\text{Cu} = 0.01 \\times \\frac{63.5}{2} = 0.3175\\text{ g}$.',
      },
      {
        id: 'cel-26',
        category: 'numerical',
        topic: 'Conductivity and Molar Conductivity from Cylindrical Column',
        statement:
          'A cylindrical column of $0.05\\text{ M}\\ \\text{NaOH}$ solution of length $50\\text{ cm}$ and cross-sectional area $2.0\\text{ cm}^2$ has a measured electrical resistance of $5000\\ \\Omega$. What is its molar conductivity $\\Lambda_m$?',
        options: [
          '$100\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$10\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$250\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$50\\text{ S cm}^2\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\kappa = \\dfrac{l}{RA},\\quad \\Lambda_m = \\dfrac{1000\\kappa}{c}$',
        explanation:
          '$\\kappa = \\frac{50}{5000 \\times 2.0} = 0.005\\text{ S cm}^{-1}$. Then $\\Lambda_m = \\frac{1000 \\times 0.005}{0.05} = 100\\text{ S cm}^2\\text{ mol}^{-1}$.',
      },
      {
        id: 'cel-27',
        category: 'numerical',
        topic: 'pH Measurement Using Hydrogen Electrode Half-Cell',
        statement:
          'The reduction potential of a hydrogen electrode $\\text{Pt} \\mid \\text{H}_2(1\\text{ bar}) \\mid \\text{H}^+(aq)$ in an aqueous buffer at $298\\text{ K}$ is measured to be $-0.295\\text{ V}$. What is the $\\text{pH}$ of the buffer? (Take $2.303RT/F = 0.059\\text{ V}$.)',
        options: [
          '$5.0$',
          '$3.5$',
          '$7.0$',
          '$9.0$',
        ],
        correctIndex: 0,
        keyFormula: '$E(\\text{H}^+/\\text{H}_2) = -0.059\\,\\text{pH}$ at $p_{\\text{H}_2} = 1\\text{ bar}$',
        explanation:
          'For $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$, $E = 0 - 0.059\\log_{10}\\frac{1}{[\\text{H}^+]} = -0.059\\,\\text{pH}$. Setting $-0.295 = -0.059\\,\\text{pH}$ gives $\\text{pH} = 5.0$.',
      },
      {
        id: 'cel-28',
        category: 'numerical',
        topic: 'Minimum Decomposition Potential for Alumina Electrolysis',
        statement:
          'At $1273\\text{ K}$, the Gibbs energy change for the reduction $\\frac{2}{3}\\text{Al}_2\\text{O}_3 \\to \\frac{4}{3}\\text{Al} + \\text{O}_2$ is $\\Delta_r G = +965\\text{ kJ mol}^{-1}$. What minimum potential difference must be applied for the electrolytic reduction of $\\text{Al}_2\\text{O}_3$?',
        options: [
          '$2.50\\text{ V}$',
          '$5.00\\text{ V}$',
          '$1.25\\text{ V}$',
          '$3.33\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta_r G = -nFE_{\\text{cell}}$',
        explanation:
          'Formation of $1\\text{ mol}$ of $\\text{O}_2$ from $\\text{O}^{2-}$ transfers $n = 4\\text{ mol}$ of electrons ($\\frac{4}{3}\\text{Al}^{3+} + 4e^- \\to \\frac{4}{3}\\text{Al}$). Thus $|E_{\\text{min}}| = \\frac{965000\\text{ J mol}^{-1}}{4 \\times 96500\\text{ C mol}^{-1}} = 2.50\\text{ V}$.',
      },
      {
        id: 'cel-29',
        category: 'numerical',
        topic: 'Charge Required to Reduce Dichromate in Acidic Medium',
        statement:
          'How much charge (in Faradays) is required to reduce $0.5\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ completely to $\\text{Cr}^{3+}$ in acidic solution?',
        options: [
          '$3\\text{ F}$',
          '$6\\text{ F}$',
          '$1.5\\text{ F}$',
          '$2\\text{ F}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$',
        explanation:
          'Each $\\text{Cr}_2\\text{O}_7^{2-}$ ion accepts $6$ electrons ($+6 \\to +3$ for two $\\text{Cr}$ atoms), so $1\\text{ mol}$ requires $6\\text{ F}$, and $0.5\\text{ mol}$ requires $3\\text{ F}$.',
      },
      {
        id: 'cel-30',
        category: 'numerical',
        topic: 'Ionic Mobility Ratio & Limiting Molar Conductivity of Weak Base',
        statement:
          'At infinite dilution ($298\\text{ K}$), $\\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) = 129.8$, $\\Lambda_m^\\circ(\\text{NaOH}) = 248.1$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 126.5\\text{ S cm}^2\\text{ mol}^{-1}$. What is $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$?',
        options: [
          '$251.4\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$244.8\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$504.4\\text{ S cm}^2\\text{ mol}^{-1}$',
          '$123.2\\text{ S cm}^2\\text{ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'By Kohlrausch’s law, $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) + \\Lambda_m^\\circ(\\text{NaOH}) - \\Lambda_m^\\circ(\\text{NaCl}) = 129.8 + 248.1 - 126.5 = 251.4\\text{ S cm}^2\\text{ mol}^{-1}$.',
      },
      {
        id: 'cel-31',
        category: 'challenger',
        topic: 'Latimer Diagram / Non-Additive Half-Cell Reduction Potential',
        statement:
          'Given $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\text{ V}$ and $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0.44\\text{ V}$ at $298\\text{ K}$, what is the standard reduction potential $E^\\circ(\\text{Fe}^{3+}/\\text{Fe})$?',
        options: [
          '$-0.037\\text{ V}$',
          '$+0.33\\text{ V}$',
          '$+0.11\\text{ V}$',
          '$-1.21\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$',
        explanation:
          'Electrode potentials are not directly additive; $\\Delta G^\\circ = -nFE^\\circ$ is additive. Thus $3E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = 1(+0.77) + 2(-0.44) = -0.11\\text{ V}$, giving $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = -0.0367 \\approx -0.037\\text{ V}$.',
      },
      {
        id: 'cel-32',
        category: 'challenger',
        topic: 'Gibbs-Helmholtz Relations from Cell Temperature Coefficient',
        statement:
          'A reversible cell with $n = 2$ has $E^\\circ_{\\text{cell}} = 1.00\\text{ V}$ at $300\\text{ K}$ and temperature coefficient $\\left(\\frac{\\partial E^\\circ}{\\partial T}\\right)_P = -5.0 \\times 10^{-4}\\text{ V K}^{-1}$. Taking $F = 96500\\text{ C mol}^{-1}$, what are $\\Delta S^\\circ$ and $\\Delta H^\\circ$ of the cell reaction?',
        options: [
          '$\\Delta S^\\circ = -96.5\\text{ J K}^{-1}\\text{ mol}^{-1},\\ \\Delta H^\\circ = -221.95\\text{ kJ mol}^{-1}$',
          '$\\Delta S^\\circ = +96.5\\text{ J K}^{-1}\\text{ mol}^{-1},\\ \\Delta H^\\circ = -164.05\\text{ kJ mol}^{-1}$',
          '$\\Delta S^\\circ = -48.25\\text{ J K}^{-1}\\text{ mol}^{-1},\\ \\Delta H^\\circ = -193.0\\text{ kJ mol}^{-1}$',
          '$\\Delta S^\\circ = -96.5\\text{ J K}^{-1}\\text{ mol}^{-1},\\ \\Delta H^\\circ = -164.05\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta S^\\circ = nF\\left(\\dfrac{\\partial E^\\circ}{\\partial T}\\right)_P,\\quad \\Delta H^\\circ = -nF\\left[E^\\circ - T\\left(\\dfrac{\\partial E^\\circ}{\\partial T}\\right)_P\\right]$',
        explanation:
          '$\\Delta S^\\circ = 2(96500)(-5.0 \\times 10^{-4}) = -96.5\\text{ J K}^{-1}\\text{ mol}^{-1}$. Then $\\Delta H^\\circ = \\Delta G^\\circ + T\\Delta S^\\circ = -193000 + 300(-96.5) = -193000 - 28950 = -221.95\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'cel-33',
        category: 'challenger',
        topic: 'Concentration Cell Coupled with Sparingly Soluble Salt (AgI)',
        statement:
          'What is the EMF at $298\\text{ K}$ of the cell $\\text{Ag}(s) \\mid \\text{AgI(sat. aq)} \\parallel \\text{Ag}^+(0.10\\text{ M}) \\mid \\text{Ag}(s)$, given $K_{\\text{sp}}(\\text{AgI}) = 1.0 \\times 10^{-16}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$?',
        options: [
          '$0.413\\text{ V}$',
          '$0.472\\text{ V}$',
          '$0.885\\text{ V}$',
          '$0.207\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$[\\text{Ag}^+]_{\\text{sat}} = \\sqrt{K_{\\text{sp}}},\\quad E_{\\text{cell}} = 0.059\\log_{10}\\dfrac{[\\text{Ag}^+]_c}{[\\text{Ag}^+]_a}$',
        explanation:
          'In saturated $\\text{AgI}(aq)$, $[\\text{Ag}^+]_{\\text{anode}} = \\sqrt{10^{-16}} = 10^{-8}\\text{ M}$. Therefore $E_{\\text{cell}} = 0.059\\log_{10}\\frac{10^{-1}}{10^{-8}} = 0.059 \\times 7 = 0.413\\text{ V}$.',
      },
      {
        id: 'cel-34',
        category: 'challenger',
        topic: 'Disproportionation Check via Standard Reduction Potentials',
        statement:
          'Given $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = +0.15\\text{ V}$ and $E^\\circ(\\text{Cu}^+/\\text{Cu}) = +0.52\\text{ V}$, determine the standard EMF for the disproportionation $2\\text{Cu}^+(aq) \\to \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$ and whether $\\text{Cu}^+$ is thermodynamically stable in aqueous solution.',
        options: [
          '$E^\\circ_{\\text{cell}} = +0.37\\text{ V}$; $\\text{Cu}^+$ spontaneously disproportionates',
          '$E^\\circ_{\\text{cell}} = -0.37\\text{ V}$; $\\text{Cu}^+$ is completely stable against disproportionation',
          '$E^\\circ_{\\text{cell}} = +0.67\\text{ V}$; $\\text{Cu}^+$ is stable in concentrated acid',
          '$E^\\circ_{\\text{cell}} = +0.185\\text{ V}$; $\\text{Cu}^+$ oxidizes water immediately',
        ],
        correctIndex: 0,
        explanation:
          'Pair oxidation $\\text{Cu}^+ \\to \\text{Cu}^{2+} + e^-$ ($E^\\circ_{\\text{ox}} = -0.15\\text{ V}$) with reduction $\\text{Cu}^+ + e^- \\to \\text{Cu}$ ($E^\\circ_{\\text{red}} = +0.52\\text{ V}$). Then $E^\\circ_{\\text{cell}} = 0.52 - 0.15 = +0.37\\text{ V} > 0$ ($\\Delta G^\\circ < 0$), so $\\text{Cu}^+(aq)$ spontaneously disproportionates.',
      },
      {
        id: 'cel-35',
        category: 'challenger',
        topic: 'Electrolysis of CuSO4 Followed by Water Electrolysis (Current Efficiency)',
        statement:
          'A steady current of $9.65\\text{ A}$ is passed for $1000\\text{ s}$ through $1.0\\text{ L}$ of $0.03\\text{ M}\\ \\text{CuSO}_4$ using Pt electrodes ($1\\text{ F} = 96500\\text{ C mol}^{-1}$). Assuming $100\\%$ current efficiency, how many moles of $\\text{H}_2(g)$ and $\\text{O}_2(g)$ are evolved in total?',
        options: [
          '$0.020\\text{ mol }\\text{H}_2$ and $0.025\\text{ mol }\\text{O}_2$',
          '$0.050\\text{ mol }\\text{H}_2$ and $0.025\\text{ mol }\\text{O}_2$',
          '$0.020\\text{ mol }\\text{H}_2$ and $0.015\\text{ mol }\\text{O}_2$',
          '$0.030\\text{ mol }\\text{H}_2$ and $0.015\\text{ mol }\\text{O}_2$',
        ],
        correctIndex: 0,
        explanation:
          'Total charge passed $= \\frac{9.65 \\times 1000}{96500} = 0.10\\text{ F}$. At the Pt anode, water is oxidized exclusively throughout ($4\\text{ F}$ per $\\text{mol O}_2$), yielding $\\frac{0.10}{4} = 0.025\\text{ mol }\\text{O}_2$. At the cathode, $0.03\\text{ mol }\\text{Cu}^{2+}$ first consumes $0.06\\text{ F}$; the remaining $0.04\\text{ F}$ reduces $\\text{H}^+/\\text{H}_2\\text{O}$ ($2\\text{ F}$ per $\\text{mol H}_2$), liberating $\\frac{0.04}{2} = 0.020\\text{ mol }\\text{H}_2$.',
      },
      {
        id: 'cel-36',
        category: 'challenger',
        topic: 'pH Shift During Brine Electrolysis',
        statement:
          '$200\\text{ mL}$ of $1.0\\text{ M}\\ \\text{NaCl}(aq)$ is electrolyzed with inert electrodes for $193\\text{ s}$ using $1.0\\text{ A}$ ($1\\text{ F} = 96500\\text{ C mol}^{-1}$). Neglecting volume change and dissolved $\\text{Cl}_2$ hydrolysis, what is the $\\text{pH}$ of the resulting solution at $298\\text{ K}$?',
        options: [
          '$12.0$',
          '$2.0$',
          '$13.0$',
          '$11.3$',
        ],
        correctIndex: 0,
        keyFormula: '$2\\text{Cl}^- + 2\\text{H}_2\\text{O} \\to \\text{Cl}_2 + \\text{H}_2 + 2\\text{OH}^-$',
        explanation:
          'Charge $= 1.0 \\times 193 = 193\\text{ C} = 2.0 \\times 10^{-3}\\text{ F}$. Every Faraday generates $1\\text{ mol }\\text{OH}^-$ at the cathode, so $n(\\text{OH}^-) = 2.0 \\times 10^{-3}\\text{ mol}$ in $0.200\\text{ L}$, giving $[\\text{OH}^-] = 10^{-2}\\text{ M}$, $\\text{pOH} = 2.0$, and $\\text{pH} = 12.0$.',
      },
      {
        id: 'cel-37',
        category: 'challenger',
        topic: 'Conductometric Titration Curve of Strong Acid vs Strong Base',
        statement:
          'When aqueous $\\text{NaOH}$ is gradually added to a dilute aqueous $\\text{HCl}$ solution in a conductivity cell at constant temperature, how does the total solution conductance vary before and after the equivalence point?',
        options: [
          'Decreases sharply up to the equivalence point, then rises linearly after the equivalence point',
          'Increases linearly before the equivalence point and stays constant afterward',
          'Remains constant up to the equivalence point and then drops sharply',
          'Decreases smoothly throughout the entire titration',
        ],
        correctIndex: 0,
        explanation:
          'Before equivalence, fast-moving $\\text{H}^+$ ions ($\\lambda^\\circ \\approx 350\\text{ S cm}^2\\text{ mol}^{-1}$) are replaced by much slower $\\text{Na}^+$ ions ($\\lambda^\\circ \\approx 50$), causing conductance to fall sharply. Beyond the equivalence point, excess $\\text{OH}^-$ ions ($\\lambda^\\circ \\approx 199$) add to the solution, causing conductance to rise linearly.',
      },
      {
        id: 'cel-38',
        category: 'challenger',
        topic: 'Maximum Non-Expansion Electrical Work of a Fuel Cell',
        statement:
          'A fuel cell operates isothermally at $298\\text{ K}$ via $\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$ with $\\Delta_r G^\\circ = -818\\text{ kJ mol}^{-1}$. What is its standard EMF $E^\\circ_{\\text{cell}}$? ($F = 96500\\text{ C mol}^{-1}$.)',
        options: [
          '$1.06\\text{ V}$',
          '$2.12\\text{ V}$',
          '$4.24\\text{ V}$',
          '$0.53\\text{ V}$',
        ],
        correctIndex: 0,
        keyFormula: '$E^\\circ = \\dfrac{-\\Delta_r G^\\circ}{nF}$',
        explanation:
          'Carbon changes oxidation state from $-4$ in $\\text{CH}_4$ to $+4$ in $\\text{CO}_2$, so $n = 8\\text{ mol}$ of electrons per mole of $\\text{CH}_4$. Hence $E^\\circ = \\frac{818000}{8 \\times 96500} = 1.0596 \\approx 1.06\\text{ V}$.',
      },
      {
        id: 'cel-39',
        category: 'challenger',
        topic: 'Ionic Conductivity of Sparingly Soluble Salt (BaSO4)',
        statement:
          'A saturated aqueous solution of $\\text{BaSO}_4$ at $298\\text{ K}$ has specific conductivity $\\kappa_{\\text{soln}} = 3.06 \\times 10^{-6}\\text{ S cm}^{-1}$, while pure water used has $\\kappa_{\\text{H}_2\\text{O}} = 0.60 \\times 10^{-6}\\text{ S cm}^{-1}$. Given $\\Lambda_m^\\circ(\\text{BaSO}_4) = 246\\text{ S cm}^2\\text{ mol}^{-1}$, what is $K_{\\text{sp}}(\\text{BaSO}_4)$?',
        options: [
          '$1.0 \\times 10^{-10}$',
          '$1.0 \\times 10^{-5}$',
          '$1.5 \\times 10^{-10}$',
          '$2.5 \\times 10^{-11}$',
        ],
        correctIndex: 0,
        keyFormula: '$S = \\dfrac{1000\\kappa_{\\text{salt}}}{\\Lambda_m^\\circ},\\quad K_{\\text{sp}} = S^2$',
        explanation:
          'Subtracting water conductivity gives $\\kappa(\\text{BaSO}_4) = (3.06 - 0.60) \\times 10^{-6} = 2.46 \\times 10^{-6}\\text{ S cm}^{-1}$. Solubility $S = \\frac{1000 \\times 2.46 \\times 10^{-6}}{246} = 1.0 \\times 10^{-5}\\text{ mol L}^{-1}$, so $K_{\\text{sp}} = S^2 = 1.0 \\times 10^{-10}$.',
      },
      {
        id: 'cel-40',
        category: 'challenger',
        topic: 'Galvanic Cell Sign Inversion on Increasing Cathode Dilution',
        statement:
          'For the cell $\\text{Sn}(s) \\mid \\text{Sn}^{2+}(1.0\\text{ M}) \\parallel \\text{Pb}^{2+}(c) \\mid \\text{Pb}(s)$ at $298\\text{ K}$, given $E^\\circ(\\text{Sn}^{2+}/\\text{Sn}) = -0.14\\text{ V}$ and $E^\\circ(\\text{Pb}^{2+}/\\text{Pb}) = -0.13\\text{ V}$, below what concentration $c$ of $\\text{Pb}^{2+}$ will the spontaneous cell polarity reverse?',
        options: [
          '$c < 0.458\\text{ M}$',
          '$c < 0.010\\text{ M}$',
          '$c < 0.210\\text{ M}$',
          '$c < 0.676\\text{ M}$',
        ],
        correctIndex: 0,
        keyFormula: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{2}\\log_{10}\\dfrac{[\\text{Sn}^{2+}]}{[\\text{Pb}^{2+}]}$',
        explanation:
          'Here $E^\\circ_{\\text{cell}} = -0.13 - (-0.14) = +0.01\\text{ V}$. Polarity reverses when $E_{\\text{cell}} < 0$, i.e., $0.01 - \\frac{0.059}{2}\\log_{10}(1/c) < 0 \\implies \\log_{10}(1/c) > \\frac{0.02}{0.059} = 0.339 \\implies c < 10^{-0.339} \\approx 0.458\\text{ M}$.',
      },
    ],
  },

  'chem-kinetics': {
    chapterLabel: 'Chapter 12',
    title: 'Chemical Kinetics — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (14 Conceptual, 13 Numerical, 3 Official IAT PYQs, 10 Challengers) covering reaction rates, rate laws, order vs molecularity, integrated rate equations, half-lives, temperature dependence (Arrhenius), and collision theory.',
    storageKey: 'imp_q_chem_kinetics_v1',
    questions: [
      {
        id: 'ck-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Parallel First-Order Reaction Kinetics',
        statement:
          'A reactant $\\text{A}$ decomposes simultaneously via $n$ parallel first-order pathways yielding products $\\text{P}_1, \\text{P}_2, \\dots, \\text{P}_n$ with rate constants $k, 2k, 3k, \\dots, nk$, respectively. What is the overall first-order rate constant for the consumption of $\\text{A}$?',
        options: [
          '$nk$',
          '$\\dfrac{n(n+1)}{2}k$',
          '$n!k$',
          '$\\dfrac{n^2}{2}k$',
        ],
        correctIndex: 1,
        keyFormula: '$k_{\\text{eff}} = \\sum_{r=1}^n k_r$',
        explanation:
          'For $n$ parallel first-order reactions, $-\\frac{d[\\text{A}]}{dt} = \\sum_{r=1}^n (rk)[\\text{A}] = \\left(k\\sum_{r=1}^n r\\right)[\\text{A}] = \\frac{n(n+1)}{2}k[\\text{A}]$.',
      },
      {
        id: 'ck-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Infinite-Temperature Limit of the Arrhenius Equation',
        statement:
          'According to the Arrhenius equation $k = A e^{-E_a/(RT)}$, what value does the rate constant $k$ approach in the formal high-temperature limit $T \\to \\infty$ (or when $E_a = 0$)?',
        options: [
          '$A$',
          '$0$',
          '$eA$',
          '$\\infty$',
        ],
        correctIndex: 0,
        keyFormula: '$\\lim_{T\\to\\infty} A e^{-E_a/(RT)} = A e^0 = A$',
        explanation:
          'As $T \\to \\infty$, the exponent $-E_a/(RT) \\to 0$, so $e^{-E_a/(RT)} \\to 1$ and $k \\to A$ (the pre-exponential frequency factor).',
      },
      {
        id: 'ck-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Half-Life Dependence on Rate Constant and Initial Concentration',
        statement:
          'Which of the following statements regarding the half-life ($t_{1/2}$) of chemical reactions is INCORRECT?',
        options: [
          'The half-life of a zero-order reaction is directly proportional to the rate constant',
          'The half-life of a first-order reaction is independent of the initial reactant concentration',
          'The half-life of a second-order reaction (single reactant) is inversely proportional to the initial concentration',
          'For a zero-order reaction, successive half-lives decrease in geometric ratio $1 : 1/2 : 1/4$',
        ],
        correctIndex: 0,
        keyFormula: '$t_{1/2}^{(0)} = \\dfrac{[\\text{A}]_0}{2k},\\quad t_{1/2}^{(1)} = \\dfrac{\\ln 2}{k},\\quad t_{1/2}^{(2)} = \\dfrac{1}{k[\\text{A}]_0}$',
        explanation:
          'For a zero-order reaction, $t_{1/2} = \\frac{[\\text{A}]_0}{2k}$, so $t_{1/2}$ is INVERSELY proportional to $k$ (and directly proportional to $[\\text{A}]_0$), making the first statement incorrect.',
      },
      {
        id: 'ck-4',
        category: 'conceptual',
        topic: 'Differential Rate Expression & Stoichiometry',
        statement:
          'For the gaseous reaction $2\\text{N}_2\\text{O}_5(g) \\to 4\\text{NO}_2(g) + \\text{O}_2(g)$, which relation between appearance and disappearance rates is exact at all times?',
        options: [
          '$-\\dfrac{1}{2}\\dfrac{d[\\text{N}_2\\text{O}_5]}{dt} = +\\dfrac{1}{4}\\dfrac{d[\\text{NO}_2]}{dt} = +\\dfrac{d[\\text{O}_2]}{dt}$',
          '$-\\dfrac{d[\\text{N}_2\\text{O}_5]}{dt} = \\dfrac{d[\\text{NO}_2]}{dt} = \\dfrac{d[\\text{O}_2]}{dt}$',
          '$-2\\dfrac{d[\\text{N}_2\\text{O}_5]}{dt} = 4\\dfrac{d[\\text{NO}_2]}{dt} = \\dfrac{d[\\text{O}_2]}{dt}$',
          '$-\\dfrac{1}{4}\\dfrac{d[\\text{N}_2\\text{O}_5]}{dt} = \\dfrac{1}{2}\\dfrac{d[\\text{NO}_2]}{dt} = \\dfrac{d[\\text{O}_2]}{dt}$',
        ],
        correctIndex: 0,
        explanation:
          'Each species’ concentration rate of change is divided by its stoichiometric coefficient (negative for reactants, positive for products) to obtain a unique reaction rate.',
      },
      {
        id: 'ck-5',
        category: 'conceptual',
        topic: 'Order vs Molecularity of a Reaction',
        statement:
          'Which statement correctly distinguishes order of a reaction from molecularity?',
        options: [
          'Order is an experimental quantity that can be zero or fractional and applies to both elementary and complex reactions, whereas molecularity is a positive integer defined strictly for elementary steps',
          'Molecularity can be zero or negative for multi-step mechanisms, whereas order must be an integer',
          'Order can always be read directly from the balanced overall chemical equation',
          'A trimolecular elementary step always exhibits zero-order kinetics',
        ],
        correctIndex: 0,
        explanation:
          'Molecularity counts the colliding species in a single elementary step ($1, 2,$ or rarely $3$) and cannot be zero or fractional. Reaction order is determined experimentally from the rate law and may be $0$, integer, fractional, or even negative.',
      },
      {
        id: 'ck-6',
        category: 'conceptual',
        topic: 'Units of Rate Constant Across Reaction Orders',
        statement:
          'If concentrations are expressed in $\\text{mol L}^{-1}$ and time in seconds ($\\text{s}$), a reaction whose rate constant $k$ has units $\\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}$ has what overall order?',
        options: [
          'Third order ($n = 3$)',
          'Second order ($n = 2$)',
          'First order ($n = 1$)',
          'Zero order ($n = 0$)',
        ],
        correctIndex: 0,
        keyFormula: 'Units of $k = (\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$',
        explanation:
          'Setting $1 - n = -2$ yields $n = 3$, corresponding to $(\\text{mol L}^{-1})^{-2}\\text{ s}^{-1} = \\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}$.',
      },
      {
        id: 'ck-7',
        category: 'conceptual',
        topic: 'Linear Kinetic Plots for Order Identification',
        statement:
          'For a single-reactant reaction $\\text{A} \\to \\text{Products}$, plotting $1/[\\text{A}]$ against time $t$ yields a straight line with a positive slope equal to $k$. What is the order of the reaction?',
        options: [
          'Second order with respect to $\\text{A}$',
          'First order with respect to $\\text{A}$',
          'Zero order with respect to $\\text{A}$',
          'Half order with respect to $\\text{A}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\dfrac{1}{[\\text{A}]_t} = kt + \\dfrac{1}{[\\text{A}]_0}$',
        explanation:
          'The integrated rate equation for a second-order reaction ($r = k[\\text{A}]^2$) is $\\frac{1}{[\\text{A}]_t} = \\frac{1}{[\\text{A}]_0} + kt$, which is linear in $1/[\\text{A}]_t$ vs $t$ with slope $+k$.',
      },
      {
        id: 'ck-8',
        category: 'conceptual',
        topic: 'Pseudo-First-Order Hydrolysis',
        statement:
          'Why does acid-catalyzed hydrolysis of ethyl acetate in dilute aqueous solution ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\to \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) follow pseudo-first-order kinetics despite being bimolecular?',
        options: [
          'Water is present in huge excess ($\\approx 55.5\\text{ M}$), so $[\\text{H}_2\\text{O}]$ remains practically constant during the reaction',
          'Water acts as an enzyme that saturates at $0.1\\text{ M}$',
          'Ethyl acetate has a molecularity of zero',
          'The reaction stops halfway once $\\text{pH}$ reaches $7$',
        ],
        correctIndex: 0,
        explanation:
          'With $r = k[\\text{ester}][\\text{H}_2\\text{O}]$ and $[\\text{H}_2\\text{O}] \\approx 55.5\\text{ M}$ remaining essentially constant, $r = k_{\\text{eff}}[\\text{ester}]$ where $k_{\\text{eff}} = k[\\text{H}_2\\text{O}]$, yielding first-order kinetics.',
      },
      {
        id: 'ck-9',
        category: 'conceptual',
        topic: 'Role of Catalyst on Kinetics and Thermodynamics',
        statement:
          'Adding a positive catalyst to a reversible reaction alters which set of quantities?',
        options: [
          'Lowers the activation energy $E_a$ equally for both forward and reverse steps, increasing both $k_f$ and $k_r$ while leaving $K_c$ and $\\Delta_r H$ unchanged',
          'Decreases $\\Delta_r G^\\circ$ and shifts the equilibrium composition toward products',
          'Increases $k_f$ while decreasing $k_r$ so $K_c$ increases exponentially',
          'Increases the enthalpy of reactants without affecting the transition state',
        ],
        correctIndex: 0,
        explanation:
          'A catalyst provides an alternative pathway with a lower transition-state barrier, reducing $E_{a,f}$ and $E_{a,r}$ by the same amount $\\Delta E_a$. Thus equilibrium is attained faster, while $\\Delta H$, $\\Delta G^\\circ$, and $K_c = k_f/k_r$ remain unchanged.',
      },
      {
        id: 'ck-10',
        category: 'conceptual',
        topic: 'Collision Theory: Threshold Energy and Steric Factor',
        statement:
          'In collision theory, the rate constant is written as $k = P Z_{AB} e^{-E_a/(RT)}$. What physical requirement does the steric (probability) factor $P$ capture?',
        options: [
          'Even sufficiently energetic collisions fail to form products unless the colliding molecules have proper spatial orientation',
          'The average kinetic energy of molecules decreases at higher temperatures',
          'Activation energy increases linearly with collision frequency $Z_{AB}$',
          'Only endothermic reactions possess an activation barrier',
        ],
        correctIndex: 0,
        explanation:
          'Simple hard-sphere collision frequency $Z_{AB}e^{-E_a/RT}$ overestimates rates because reactant molecules must collide with specific orientation (e.g., backside attack in $\\text{S}_\\text{N}2$) to convert into products; $P$ accounts for this geometric orientation constraint.',
      },
      {
        id: 'ck-11',
        category: 'conceptual',
        topic: 'Effect of Temperature on Maxwell-Boltzmann Energy Distribution',
        statement:
          'When the temperature of a reacting gas mixture rises by $10\\text{ K}$, the reaction rate typically doubles or triples primarily because:',
        options: [
          'The fraction of molecules possessing kinetic energy $\\ge E_a$ increases sharply (exponentially), whereas collision frequency increases only slightly ($\\propto \\sqrt{T}$)',
          'The activation energy $E_a$ is cut in half by higher temperature',
          'Collision frequency $Z$ doubles every $10\\text{ K}$',
          'The reaction order increases by $+1$',
        ],
        correctIndex: 0,
        explanation:
          'Raising $T$ from $300\\text{ K}$ to $310\\text{ K}$ changes $\\sqrt{T}$ (and $Z$) by less than $2\\%$, but broadens the Maxwell-Boltzmann tail so the fraction $e^{-E_a/(RT)}$ exceeding threshold energy $E_a$ doubles or triples.',
      },
      {
        id: 'ck-12',
        category: 'conceptual',
        topic: 'Zero-Order Kinetics Example: Heterogeneous Surface Catalysis',
        statement:
          'Why does the thermal decomposition of gaseous ammonia on a hot platinum surface ($2\\text{NH}_3(g) \\xrightarrow{\\text{Pt},\\,1130\\text{ K}} \\text{N}_2(g) + 3\\text{H}_2(g)$) follow zero-order kinetics at high pressures?',
        options: [
          'Active sites on the Pt surface become completely saturated with adsorbed $\\text{NH}_3$, so raising pressure further cannot increase surface coverage',
          'Ammonia molecules do not collide at $1130\\text{ K}$',
          'The equilibrium constant equals zero above $1000\\text{ K}$',
          'Hydrogen gas instantly poisons all ammonia molecules in the gas phase',
        ],
        correctIndex: 0,
        explanation:
          'At high pressure, fractional surface coverage $\\theta \\to 1$ on Pt, so the rate $r = k\\theta = k$ becomes independent of $p(\\text{NH}_3)$ (zero order).',
      },
      {
        id: 'ck-13',
        category: 'conceptual',
        topic: 'Arrhenius Slope and Intercept',
        statement:
          'A plot of $\\ln k$ versus $1/T$ for a single elementary reaction gives a straight line with slope $-5000\\text{ K}$ and $y$-intercept $+20$. What are the activation energy $E_a$ and pre-exponential factor $A$?',
        options: [
          '$E_a = 5000R,\\ A = e^{20}$',
          '$E_a = 5000/R,\\ A = \\ln 20$',
          '$E_a = -5000R,\\ A = 20$',
          '$E_a = 2.303 \\times 5000R,\\ A = 10^{20}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\ln k = \\ln A - \\dfrac{E_a}{R}\\left(\\dfrac{1}{T}\\right)$',
        explanation:
          'Matching $\\ln k = \\ln A - \\frac{E_a}{R}\\frac{1}{T}$ with slope $-5000\\text{ K}$ gives $E_a = 5000R$, and matching intercept $\\ln A = 20$ gives $A = e^{20}$.',
      },
      {
        id: 'ck-14',
        category: 'conceptual',
        topic: 'Rate-Determining Step and Pre-Equilibrium',
        statement:
          'Consider a two-step mechanism: (i) $\\text{A} + \\text{B} \\xrightleftharpoons[k_{-1}]{k_1} \\text{I}$ (fast equilibrium, $K = k_1/k_{-1}$), followed by (ii) $\\text{I} + \\text{B} \\xrightarrow{k_2} \\text{P}$ (slow, rate-determining). What rate law does this mechanism predict?',
        options: [
          '$\\text{Rate} = k_2 K [\\text{A}][\\text{B}]^2$',
          '$\\text{Rate} = k_1 [\\text{A}][\\text{B}]$',
          '$\\text{Rate} = k_2 [\\text{A}][\\text{B}]$',
          '$\\text{Rate} = k_1 k_2 [\\text{A}]^2 [\\text{B}]$',
        ],
        correctIndex: 0,
        explanation:
          'From the slow step, $\\text{Rate} = k_2[\\text{I}][\\text{B}]$. Using fast pre-equilibrium $[\\text{I}] = K[\\text{A}][\\text{B}]$ gives $\\text{Rate} = k_2 K [\\text{A}][\\text{B}]^2$.',
      },
      {
        id: 'ck-15',
        category: 'conceptual',
        topic: 'Radioactive Decay Kinetics & Activity',
        statement:
          'All natural and artificial radioactive nuclear disintegrations strictly obey first-order kinetics. If the decay constant is $\\lambda$, what is the average (mean) lifetime $\\tau$ of a radioactive nucleus?',
        options: [
          '$\\tau = \\dfrac{1}{\\lambda} = \\dfrac{t_{1/2}}{\\ln 2}$',
          '$\\tau = \\lambda \\ln 2 = \\dfrac{1}{t_{1/2}}$',
          '$\\tau = \\dfrac{t_{1/2}}{2}$',
          '$\\tau = \\ln 2 \\cdot t_{1/2}$',
        ],
        correctIndex: 0,
        explanation:
          'For $N(t) = N_0 e^{-\\lambda t}$, the mean lifetime is $\\tau = \\frac{1}{\\lambda} = \\frac{t_{1/2}}{\\ln 2} \\approx 1.443\\,t_{1/2}$.',
      },
      {
        id: 'ck-16',
        category: 'conceptual',
        topic: 'Activation Energy of Endothermic vs Exothermic Steps',
        statement:
          'A reversible reaction $\\text{A} \\rightleftharpoons \\text{B}$ has forward activation energy $E_{a,f} = 110\\text{ kJ mol}^{-1}$ and enthalpy change $\\Delta H = -40\\text{ kJ mol}^{-1}$. What is the activation energy $E_{a,r}$ of the reverse reaction?',
        options: [
          '$150\\text{ kJ mol}^{-1}$',
          '$70\\text{ kJ mol}^{-1}$',
          '$40\\text{ kJ mol}^{-1}$',
          '$-70\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\Delta H = E_{a,f} - E_{a,r}$',
        explanation:
          'Since $\\Delta H = E_{a,f} - E_{a,r}$, we have $E_{a,r} = E_{a,f} - \\Delta H = 110 - (-40) = 150\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'ck-17',
        category: 'conceptual',
        topic: 'Completion Time of Zero- vs First-Order Reactions',
        statement:
          'Compare the time required for $100\\%$ completion of a zero-order reaction and a first-order reaction starting from finite non-zero concentration $[\\text{A}]_0$ with positive rate constant $k > 0$.',
        options: [
          'A zero-order reaction finishes in finite time $t = [\\text{A}]_0/k$, whereas a first-order reaction strictly reaches zero concentration only as $t \\to \\infty$',
          'Both finish at $t = 2t_{1/2}$',
          'A first-order reaction finishes at $t = (\\ln 2)/k$, whereas zero-order takes infinite time',
          'Neither reaction can ever finish in finite time',
        ],
        correctIndex: 0,
        explanation:
          'For zero order, $[\\text{A}]_t = [\\text{A}]_0 - kt = 0$ at $t = [\\text{A}]_0/k$ (finite). For first order, $[\\text{A}]_t = [\\text{A}]_0 e^{-kt} > 0$ for all finite $t$.',
      },
      {
        id: 'ck-18',
        category: 'numerical',
        topic: 'Initial Rate Method: Experimental Rate Law Determination',
        statement:
          'For the reaction $2\\text{A} + \\text{B} \\to \\text{C}$, the initial rate doubles when $[\\text{A}]$ is doubled at fixed $[\\text{B}]$, and increases $4$-fold when both $[\\text{A}]$ and $[\\text{B}]$ are doubled simultaneously. What is the rate law?',
        options: [
          '$\\text{Rate} = k[\\text{A}][\\text{B}]$',
          '$\\text{Rate} = k[\\text{A}]^2[\\text{B}]$',
          '$\\text{Rate} = k[\\text{A}][\\text{B}]^2$',
          '$\\text{Rate} = k[\\text{A}]^2$',
        ],
        correctIndex: 0,
        explanation:
          'Doubling $[\\text{A}]$ alone doubles the rate $\\implies$ order in $\\text{A}$ is $1$. Doubling both $[\\text{A}]$ and $[\\text{B}]$ multiplies the rate by $2^1 \\times 2^b = 4 \\implies b = 1$. Thus $\\text{Rate} = k[\\text{A}][\\text{B}]$.',
      },
      {
        id: 'ck-19',
        category: 'numerical',
        topic: 'First-Order Half-Life & Rate Constant',
        statement:
          'In a first-order reaction, the concentration of reactant drops from $0.80\\text{ M}$ to $0.20\\text{ M}$ in $40\\text{ min}$. What are its half-life $t_{1/2}$ and rate constant $k$?',
        options: [
          '$t_{1/2} = 20\\text{ min},\\ k = 0.0347\\text{ min}^{-1}$',
          '$t_{1/2} = 10\\text{ min},\\ k = 0.0693\\text{ min}^{-1}$',
          '$t_{1/2} = 40\\text{ min},\\ k = 0.0173\\text{ min}^{-1}$',
          '$t_{1/2} = 20\\text{ min},\\ k = 0.0150\\text{ min}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$[\\text{A}]_t = [\\text{A}]_0\\left(\\dfrac{1}{2}\\right)^{t/t_{1/2}},\\quad k = \\dfrac{0.693}{t_{1/2}}$',
        explanation:
          'Dropping from $0.80\\text{ M}$ to $0.20\\text{ M}$ is a factor of $4 = 2^2$, which equals $2$ half-lives. Thus $2t_{1/2} = 40 \\implies t_{1/2} = 20\\text{ min}$, and $k = \\frac{0.693}{20} = 0.03465 \\approx 0.0347\\text{ min}^{-1}$.',
      },
      {
        id: 'ck-20',
        category: 'numerical',
        topic: 'Ratio of First-Order Completion Fractions ($t_{99.9\\%} / t_{50\\%}$)',
        statement:
          'For any first-order reaction, approximately how many times longer does it take for $99.9\\%$ completion than for $50\\%$ completion ($t_{99.9\\%}/t_{50\\%}$)?',
        options: [
          '$10$',
          '$3$',
          '$2$',
          '$6.6$',
        ],
        correctIndex: 0,
        keyFormula: '$\\dfrac{t_{99.9\\%}}{t_{50\\%}} = \\dfrac{\\log_{10}(1000)}{\\log_{10}(2)}$',
        explanation:
          '$t_{99.9\\%} = \\frac{2.303}{k}\\log_{10}\\left(\\frac{100}{0.1}\\right) = \\frac{2.303}{k}\\times 3$, whereas $t_{50\\%} = \\frac{2.303}{k}\\times 0.3010$. Their ratio is $\\frac{3}{0.3010} \\approx 9.97 \\approx 10$.',
      },
      {
        id: 'ck-21',
        category: 'numerical',
        topic: 'Gas-Phase First-Order Kinetics via Total Pressure',
        statement:
          'A gaseous first-order decomposition $\\text{A}(g) \\to \\text{B}(g) + \\text{C}(g)$ starts with pure $\\text{A}$ at initial pressure $P_0 = 0.40\\text{ atm}$. After $20\\text{ min}$ at constant volume and temperature, the total pressure reaches $0.60\\text{ atm}$. What is the rate constant $k$?',
        options: [
          '$0.0347\\text{ min}^{-1}$',
          '$0.0693\\text{ min}^{-1}$',
          '$0.0203\\text{ min}^{-1}$',
          '$0.0173\\text{ min}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$k = \\dfrac{1}{t}\\ln\\left(\\dfrac{P_0}{2P_0 - P_{\\text{total}}}\\right)$',
        explanation:
          'If pressure of $\\text{A}$ decreases by $x$, then $P_{\\text{total}} = (P_0 - x) + x + x = P_0 + x = 0.60\\text{ atm} \\implies x = 0.20\\text{ atm}$. Hence $P_A = 0.40 - 0.20 = 0.20\\text{ atm} = P_0/2$, meaning $t_{1/2} = 20\\text{ min}$ and $k = \\frac{0.693}{20} \\approx 0.0347\\text{ min}^{-1}$.',
      },
      {
        id: 'ck-22',
        category: 'numerical',
        topic: 'Zero-Order Kinetics: Half-Life and Completion Time',
        statement:
          'A zero-order reaction $\\text{A} \\to \\text{Products}$ starts with $[\\text{A}]_0 = 0.60\\text{ M}$ and has rate constant $k = 0.015\\text{ mol L}^{-1}\\text{ s}^{-1}$. What are its half-life and time for $100\\%$ completion?',
        options: [
          '$t_{1/2} = 20\\text{ s},\\ t_{100\\%} = 40\\text{ s}$',
          '$t_{1/2} = 40\\text{ s},\\ t_{100\\%} = 80\\text{ s}$',
          '$t_{1/2} = 20\\text{ s},\\ t_{100\\%} = \\infty$',
          '$t_{1/2} = 10\\text{ s},\\ t_{100\\%} = 20\\text{ s}$',
        ],
        correctIndex: 0,
        keyFormula: '$t_{1/2} = \\dfrac{[\\text{A}]_0}{2k},\\quad t_{100\\%} = \\dfrac{[\\text{A}]_0}{k}$',
        explanation:
          '$t_{1/2} = \\frac{0.60}{2 \\times 0.015} = 20\\text{ s}$, and complete consumption occurs at $t_{100\\%} = 2t_{1/2} = \\frac{0.60}{0.015} = 40\\text{ s}$.',
      },
      {
        id: 'ck-23',
        category: 'numerical',
        topic: 'Successive Half-Lives of a Second-Order Reaction',
        statement:
          'A second-order reaction $2\\text{A} \\to \\text{Products}$ (with $-\\frac{d[\\text{A}]}{dt} = k[\\text{A}]^2$) starts at $[\\text{A}]_0 = 0.50\\text{ M}$ with $k = 0.20\\text{ L mol}^{-1}\\text{ min}^{-1}$. How long does it take for $[\\text{A}]$ to fall from $0.50\\text{ M}$ to $0.125\\text{ M}$?',
        options: [
          '$30\\text{ min}$',
          '$20\\text{ min}$',
          '$10\\text{ min}$',
          '$40\\text{ min}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\dfrac{1}{[\\text{A}]_t} - \\dfrac{1}{[\\text{A}]_0} = kt$',
        explanation:
          '$t = \\frac{1}{k}\\left(\\frac{1}{0.125} - \\frac{1}{0.50}\\right) = \\frac{8 - 2}{0.20} = 30\\text{ min}$ (the first half-life $0.50 \\to 0.25\\text{ M}$ is $10\\text{ min}$ and the second $0.25 \\to 0.125\\text{ M}$ is $20\\text{ min}$).',
      },
      {
        id: 'ck-24',
        category: 'numerical',
        topic: 'Arrhenius Two-Temperature Activation Energy',
        statement:
          'The rate constant of a reaction doubles when the temperature increases from $300\\text{ K}$ to $310\\text{ K}$. Calculate its activation energy $E_a$ (take $2.303R = 19.15\\text{ J K}^{-1}\\text{ mol}^{-1}$ and $\\log_{10} 2 = 0.301$).',
        options: [
          '$53.6\\text{ kJ mol}^{-1}$',
          '$26.8\\text{ kJ mol}^{-1}$',
          '$107.2\\text{ kJ mol}^{-1}$',
          '$17.8\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\log_{10}\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2 - T_1}{T_1 T_2}\\right)$',
        explanation:
          '$E_a = \\frac{19.15 \\times 300 \\times 310 \\times 0.301}{10} = 19.15 \\times 9300 \\times 0.301 = 53606\\text{ J mol}^{-1} \\approx 53.6\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'ck-25',
        category: 'numerical',
        topic: 'Catalyst Rate Acceleration at Constant Temperature',
        statement:
          'At $300\\text{ K}$, a catalyst lowers the activation energy of a reaction by $11.49\\text{ kJ mol}^{-1}$ while keeping the pre-exponential factor $A$ unchanged. By what factor does the rate constant increase? (Use $2.303R = 19.15\\text{ J K}^{-1}\\text{ mol}^{-1}$.)',
        options: [
          '$100$',
          '$10$',
          '$1000$',
          '$2$',
        ],
        correctIndex: 0,
        keyFormula: '$\\log_{10}\\dfrac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\dfrac{\\Delta E_a}{2.303RT}$',
        explanation:
          '$\\log_{10}\\left(\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}}\\right) = \\frac{11490}{19.15 \\times 300} = \\frac{11490}{5745} = 2.00$, so $k_{\\text{cat}}/k_{\\text{uncat}} = 10^2 = 100$.',
      },
      {
        id: 'ck-26',
        category: 'numerical',
        topic: 'Pseudo-First-Order Second-Order Rate Constant Extraction',
        statement:
          'Hydrolysis of $0.01\\text{ M}$ ester in excess water ($[\\text{H}_2\\text{O}] = 55.5\\text{ M}$) gives an apparent pseudo-first-order rate constant $k^\\prime = 2.22 \\times 10^{-3}\\text{ s}^{-1}$. What is the true second-order rate constant $k$?',
        options: [
          '$4.0 \\times 10^{-5}\\text{ L mol}^{-1}\\text{ s}^{-1}$',
          '$4.0 \\times 10^{-3}\\text{ L mol}^{-1}\\text{ s}^{-1}$',
          '$2.22 \\times 10^{-1}\\text{ L mol}^{-1}\\text{ s}^{-1}$',
          '$1.23 \\times 10^{-1}\\text{ L mol}^{-1}\\text{ s}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$k = \\dfrac{k^\\prime}{[\\text{H}_2\\text{O}]}$',
        explanation:
          'Since $k^\\prime = k[\\text{H}_2\\text{O}]$, $k = \\frac{2.22 \\times 10^{-3}}{55.5} = 4.0 \\times 10^{-5}\\text{ L mol}^{-1}\\text{ s}^{-1}$.',
      },
      {
        id: 'ck-27',
        category: 'numerical',
        topic: 'Fraction of Effective Collisions ($e^{-E_a/RT}$)',
        statement:
          'A gas reaction has activation energy $E_a = 76.6\\text{ kJ mol}^{-1}$ at $400\\text{ K}$. Using $2.303R = 19.15\\text{ J K}^{-1}\\text{ mol}^{-1}$, what fraction of molecules possesses energy equal to or greater than $E_a$?',
        options: [
          '$10^{-10}$',
          '$10^{-5}$',
          '$10^{-20}$',
          '$10^{-8}$',
        ],
        correctIndex: 0,
        keyFormula: '$f = e^{-E_a/(RT)} = 10^{-E_a/(2.303RT)}$',
        explanation:
          '$\\log_{10} f = -\\frac{76600}{19.15 \\times 400} = -\\frac{76600}{7660} = -10$, so $f = 10^{-10}$.',
      },
      {
        id: 'ck-28',
        category: 'numerical',
        topic: 'First-Order Time Ratio $t_{99\\%} : t_{90\\%}$',
        statement:
          'Show the exact ratio of the time needed for $99\\%$ completion ($t_{99\\%}$) to the time needed for $90\\%$ completion ($t_{90\\%}$) in a first-order reaction.',
        options: [
          '$2 : 1$',
          '$10 : 1$',
          '$3 : 1$',
          '$1.1 : 1$',
        ],
        correctIndex: 0,
        explanation:
          '$t_{99\\%} = \\frac{2.303}{k}\\log_{10}(100) = \\frac{2.303}{k}(2)$ and $t_{90\\%} = \\frac{2.303}{k}\\log_{10}(10) = \\frac{2.303}{k}(1)$, giving $t_{99\\%}/t_{90\\%} = 2$.',
      },
      {
        id: 'ck-29',
        category: 'numerical',
        topic: 'Rate of Consumption from Rate of Formation in Ammonia Synthesis',
        statement:
          'In the Haber process $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$, ammonia is formed at a rate of $6.8 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$ at a given instant. What is the rate of disappearance of $\\text{H}_2(g)$ at that instant?',
        options: [
          '$1.02 \\times 10^{-1}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
          '$4.53 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
          '$3.40 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
          '$6.80 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          '$-\\frac{1}{3}\\frac{d[\\text{H}_2]}{dt} = +\\frac{1}{2}\\frac{d[\\text{NH}_3]}{dt} \\implies -\\frac{d[\\text{H}_2]}{dt} = \\frac{3}{2}(6.8 \\times 10^{-2}) = 1.02 \\times 10^{-1}\\text{ mol L}^{-1}\\text{ s}^{-1}$.',
      },
      {
        id: 'ck-30',
        category: 'numerical',
        topic: 'Temperature Coefficient Computation',
        statement:
          'If the temperature coefficient $\\mu = k_{T+10}/k_T$ of a reaction is $2.5$ near $300\\text{ K}$, by what factor does the rate increase when the temperature is raised from $300\\text{ K}$ to $330\\text{ K}$?',
        options: [
          '$15.625$',
          '$7.5$',
          '$6.25$',
          '$12.5$',
        ],
        correctIndex: 0,
        keyFormula: '$\\dfrac{r_2}{r_1} = \\mu^{\\Delta T / 10}$',
        explanation:
          'Raising temperature by $\\Delta T = 30\\text{ K}$ spans $3$ intervals of $10\\text{ K}$, so the rate increases by $(2.5)^3 = 15.625$.',
      },
      {
        id: 'ck-31',
        category: 'challenger',
        topic: 'Reversible First-Order Kinetics ($A \\rightleftharpoons B$)',
        statement:
          'A reversible first-order reaction $\\text{A} \\xrightleftharpoons[k_b]{k_f} \\text{B}$ has $k_f = 3.0 \\times 10^{-3}\\text{ s}^{-1}$ and $k_b = 1.0 \\times 10^{-3}\\text{ s}^{-1}$. Starting from pure $\\text{A}$ at $[\\text{A}]_0 = 1.0\\text{ M}$, what are $[\\text{A}]_{\\text{eq}}$ and the time required for $[\\text{A}]$ to reach halfway to equilibrium ($[\\text{A}] = 0.625\\text{ M}$)?',
        options: [
          '$[\\text{A}]_{\\text{eq}} = 0.25\\text{ M},\\ t = 173.3\\text{ s}$',
          '$[\\text{A}]_{\\text{eq}} = 0.33\\text{ M},\\ t = 231.0\\text{ s}$',
          '$[\\text{A}]_{\\text{eq}} = 0.25\\text{ M},\\ t = 231.0\\text{ s}$',
          '$[\\text{A}]_{\\text{eq}} = 0.50\\text{ M},\\ t = 173.3\\text{ s}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\ln\\left(\\dfrac{[\\text{A}]_0 - [\\text{A}]_{\\text{eq}}}{[\\text{A}]_t - [\\text{A}]_{\\text{eq}}}\\right) = (k_f + k_b)t$',
        explanation:
          'At equilibrium, $\\frac{[\\text{B}]_{\\text{eq}}}{[\\text{A}]_{\\text{eq}}} = \\frac{k_f}{k_b} = 3$, and $[\\text{A}]_{\\text{eq}} + [\\text{B}]_{\\text{eq}} = 1.0 \\implies [\\text{A}]_{\\text{eq}} = 0.25\\text{ M}$. The relaxation rate constant is $k_f + k_b = 4.0 \\times 10^{-3}\\text{ s}^{-1}$, so reaching halfway to equilibrium takes $t = \\frac{\\ln 2}{4.0 \\times 10^{-3}} = 173.3\\text{ s}$.',
      },
      {
        id: 'ck-32',
        category: 'challenger',
        topic: 'Parallel First-Order Branching Yield & Apparent Activation Energy',
        statement:
          'A compound $\\text{A}$ undergoes two parallel first-order reactions: $\\text{A} \\xrightarrow{k_1} \\text{B}$ ($E_{a1} = 40\\text{ kJ mol}^{-1}$) and $\\text{A} \\xrightarrow{k_2} \\text{C}$ ($E_{a2} = 80\\text{ kJ mol}^{-1}$). At a certain temperature $k_2 = 3k_1$. What are the percentage yield of $\\text{B}$ and the apparent activation energy $E_{a,\\text{eff}}$ for overall consumption of $\\text{A}$ at that temperature?',
        options: [
          '$25\\%\\ \\text{B},\\ E_{a,\\text{eff}} = 70\\text{ kJ mol}^{-1}$',
          '$75\\%\\ \\text{B},\\ E_{a,\\text{eff}} = 60\\text{ kJ mol}^{-1}$',
          '$25\\%\\ \\text{B},\\ E_{a,\\text{eff}} = 50\\text{ kJ mol}^{-1}$',
          '$33.3\\%\\ \\text{B},\\ E_{a,\\text{eff}} = 120\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$E_{a,\\text{eff}} = \\dfrac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$',
        explanation:
          'Product yield ratio $[\\text{B}]/([\\text{B}]+[\\text{C}]) = \\frac{k_1}{k_1 + k_2} = \\frac{1}{4} = 25\\%$. Differentiating $\\ln(k_1+k_2)$ wrt $T$ gives $E_{a,\\text{eff}} = \\frac{k_1(40) + 3k_1(80)}{4k_1} = 70\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'ck-33',
        category: 'challenger',
        topic: 'Gas-Phase First-Order Decomposition of N2O5',
        statement:
          'Thermal decomposition $2\\text{N}_2\\text{O}_5(g) \\to 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$ is first order in $\\text{N}_2\\text{O}_5$. Starting with pure $\\text{N}_2\\text{O}_5$ at $0.50\\text{ atm}$, the total pressure becomes $0.625\\text{ atm}$ after $10\\text{ min}$. What is the half-life of $\\text{N}_2\\text{O}_5$?',
        options: [
          '$10\\text{ min}$',
          '$20\\text{ min}$',
          '$5\\text{ min}$',
          '$15\\text{ min}$',
        ],
        correctIndex: 0,
        explanation:
          'If partial pressure of $\\text{N}_2\\text{O}_5$ drops by $2x$, total pressure is $P_{\\text{total}} = (0.50 - 2x) + 2x + x = 0.50 + x = 0.625 \\implies x = 0.125\\text{ atm}$. Thus $P(\\text{N}_2\\text{O}_5) = 0.50 - 2(0.125) = 0.25\\text{ atm} = P_0/2$, so $t_{1/2} = 10\\text{ min}$.',
      },
      {
        id: 'ck-34',
        category: 'challenger',
        topic: 'Equal-Rate Crossing Temperature for Two Parallel Arrhenius Processes',
        statement:
          'Reaction 1 has $k_1 = 10^{10} e^{-10000/T}\\text{ s}^{-1}$ and Reaction 2 has $k_2 = 10^{12} e^{-14606/T}\\text{ s}^{-1}$ ($T$ in $\\text{K}$). Above what temperature $T$ does Reaction 2 become faster than Reaction 1? (Use $\\ln 10 = 2.303$.)',
        options: [
          '$T > 1000\\text{ K}$',
          '$T > 500\\text{ K}$',
          '$T > 2000\\text{ K}$',
          '$T < 1000\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'Setting $k_2 = k_1$ gives $10^2 = e^{4606/T} \\implies \\frac{4606}{T} = \\ln(100) = 4.606 \\implies T = 1000\\text{ K}$. Since Reaction 2 has the higher activation energy (slope), $k_2 > k_1$ for $T > 1000\\text{ K}$.',
      },
      {
        id: 'ck-35',
        category: 'challenger',
        topic: 'Steady-State Approximation in Lindemann Unimolecular Mechanism',
        statement:
          'In the Lindemann mechanism for unimolecular decomposition ($\\text{A} + \\text{A} \\xrightleftharpoons[k_{-1}]{k_1} \\text{A}^* + \\text{A}$, followed by $\\text{A}^* \\xrightarrow{k_2} \\text{P}$), what reaction orders are observed in the high-pressure ($k_{-1}[\\text{A}] \\gg k_2$) and low-pressure ($k_{-1}[\\text{A}] \\ll k_2$) limits?',
        options: [
          'First order at high pressure and second order at low pressure',
          'Second order at high pressure and first order at low pressure',
          'Zero order at high pressure and first order at low pressure',
          'First order at both limits',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Rate} = \\dfrac{k_1 k_2 [\\text{A}]^2}{k_{-1}[\\text{A}] + k_2}$',
        explanation:
          'Applying steady state to $[\\text{A}^*]$ gives $\\text{Rate} = \\frac{k_1 k_2 [\\text{A}]^2}{k_{-1}[\\text{A}] + k_2}$. When $k_{-1}[\\text{A}] \\gg k_2$ (high $P$), $\\text{Rate} \\approx \\frac{k_1 k_2}{k_{-1}}[\\text{A}]$ (1st order); when $k_{-1}[\\text{A}] \\ll k_2$ (low $P$), $\\text{Rate} \\approx k_1[\\text{A}]^2$ (2nd order).',
      },
      {
        id: 'ck-36',
        category: 'challenger',
        topic: 'Sequential First-Order Reaction ($A \\to B \\to C$): Peak Time of Intermediate',
        statement:
          'In a consecutive first-order process $\\text{A} \\xrightarrow{k_1} \\text{B} \\xrightarrow{k_2} \\text{C}$ starting with pure $\\text{A}$, where $k_1 = 0.02\\text{ s}^{-1}$ and $k_2 = 0.04\\text{ s}^{-1}$, at what time $t_{\\max}$ does the concentration of intermediate $\\text{B}$ attain its maximum value?',
        options: [
          '$t_{\\max} = 34.65\\text{ s}$',
          '$t_{\\max} = 50.0\\text{ s}$',
          '$t_{\\max} = 17.33\\text{ s}$',
          '$t_{\\max} = 69.3\\text{ s}$',
        ],
        correctIndex: 0,
        keyFormula: '$t_{\\max} = \\dfrac{\\ln(k_2/k_1)}{k_2 - k_1}$',
        explanation:
          'Setting $d[\\text{B}]/dt = 0$ yields $t_{\\max} = \\frac{\\ln(k_2/k_1)}{k_2 - k_1} = \\frac{\\ln 2}{0.04 - 0.02} = \\frac{0.693}{0.02} = 34.65\\text{ s}$.',
      },
      {
        id: 'ck-37',
        category: 'challenger',
        topic: 'General $n$-th Order Half-Life Scaling ($n \\ne 1$)',
        statement:
          'A reaction $\\text{A} \\to \\text{Products}$ has half-life $t_{1/2} = 10\\text{ min}$ when $[\\text{A}]_0 = 0.20\\text{ M}$ and $t_{1/2} = 40\\text{ min}$ when $[\\text{A}]_0 = 0.10\\text{ M}$. What is the order $n$ of the reaction?',
        options: [
          '$n = 3$',
          '$n = 2$',
          '$n = 0$',
          '$n = 1.5$',
        ],
        correctIndex: 0,
        keyFormula: '$t_{1/2} \\propto [\\text{A}]_0^{1 - n}$',
        explanation:
          '$\\frac{(t_{1/2})_2}{(t_{1/2})_1} = \\left(\\frac{[\\text{A}]_{0,1}}{[\\text{A}]_{0,2}}\\right)^{n-1} \\implies 4 = 2^{n-1} \\implies n - 1 = 2 \\implies n = 3$.',
      },
      {
        id: 'ck-38',
        category: 'challenger',
        topic: 'First-Order Titration Kinetics Without Knowing $V_\\infty$',
        statement:
          'First-order acid hydrolysis of an ester is followed by titrating fixed aliquots with $\\text{NaOH}$: $V_0 = 20.0\\text{ mL}$ at $t=0$, $V_{10} = 25.0\\text{ mL}$ at $t=10\\text{ min}$, and $V_\\infty = 40.0\\text{ mL}$ after complete hydrolysis. What is the rate constant $k$?',
        options: [
          '$\\dfrac{1}{10}\\ln\\left(\\dfrac{4}{3}\\right)\\text{ min}^{-1}$',
          '$\\dfrac{1}{10}\\ln\\left(\\dfrac{5}{4}\\right)\\text{ min}^{-1}$',
          '$\\dfrac{1}{10}\\ln(2)\\text{ min}^{-1}$',
          '$\\dfrac{1}{10}\\ln\\left(\\dfrac{3}{2}\\right)\\text{ min}^{-1}$',
        ],
        correctIndex: 0,
        keyFormula: '$k = \\dfrac{1}{t}\\ln\\left(\\dfrac{V_\\infty - V_0}{V_\\infty - V_t}\\right)$',
        explanation:
          'The remaining ester concentration is proportional to $V_\\infty - V_t$. Thus $k = \\frac{1}{10}\\ln\\left(\\frac{40 - 20}{40 - 25}\\right) = \\frac{1}{10}\\ln\\left(\\frac{20}{15}\\right) = \\frac{1}{10}\\ln\\left(\\frac{4}{3}\\right)\\text{ min}^{-1}$.',
      },
      {
        id: 'ck-39',
        category: 'challenger',
        topic: 'Zero-Order vs First-Order Concentration Equality Under Equal Initial Rates',
        statement:
          'A zero-order reaction and a first-order reaction both start at $[\\text{A}]_0 = 1.0\\text{ M}$ with the exact same initial rate $r_0$. Compare their reactant concentrations $[\\text{A}]_{(0)}$ and $[\\text{A}]_{(1)}$ after a short positive time $t > 0$ (before zero-order exhaustion).',
        options: [
          '$[\\text{A}]_{(0)} < [\\text{A}]_{(1)}$ for all $t > 0$',
          '$[\\text{A}]_{(0)} > [\\text{A}]_{(1)}$ for all $t > 0$',
          '$[\\text{A}]_{(0)} = [\\text{A}]_{(1)}$ until $t = t_{1/2}$',
          '$[\\text{A}]_{(0)}$ drops exponentially while $[\\text{A}]_{(1)}$ drops linearly',
        ],
        correctIndex: 0,
        explanation:
          'Equal initial rates mean $k_0 = k_1 [\\text{A}]_0$. In the zero-order process, the rate stays constant at $r_0$, whereas in the first-order process the rate falls as $[\\text{A}]$ is consumed. Hence more reactant is consumed in zero order and $[\\text{A}]_{(0)} = 1 - r_0 t < e^{-r_0 t} = [\\text{A}]_{(1)}$ for all $t > 0$.',
      },
      {
        id: 'ck-40',
        category: 'challenger',
        topic: 'Enzymatic / Adsorption Kinetics Saturation Limit',
        statement:
          'An enzyme-catalyzed reaction obeys the Michaelis-Menten rate law $r = \\frac{k_2 [E]_0 [S]}{K_M + [S]}$. What are the apparent reaction orders with respect to substrate $[S]$ when $[S] \\ll K_M$ and when $[S] \\gg K_M$?',
        options: [
          'First order when $[S] \\ll K_M$; zero order when $[S] \\gg K_M$',
          'Zero order when $[S] \\ll K_M$; first order when $[S] \\gg K_M$',
          'Second order when $[S] \\ll K_M$; first order when $[S] \\gg K_M$',
          'First order in both limits',
        ],
        correctIndex: 0,
        explanation:
          'At low $[S] \\ll K_M$, $r \\approx \\frac{k_2[E]_0}{K_M}[S]$ (1st order in $[S]$). At saturating $[S] \\gg K_M$, $r \\approx k_2[E]_0 = V_{\\max}$ (0th order in $[S]$).',
      },
    ],
  },

  'chem-org-basics': {
    chapterLabel: 'Chapter 13',
    title: 'Organic Chemistry: Basic Principles — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (16 Conceptual, 12 Numerical, 2 Official IAT PYQs, 10 Challengers) covering carbon hybridization and shapes, structural representations, IUPAC nomenclature, isomerism, electronic and steric effects, reaction mechanisms, purification, and qualitative/quantitative analysis.',
    storageKey: 'imp_q_chem_org_basics_v1',
    questions: [
      {
        id: 'cob-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Stereoisomer Counting (Chiral Centers + Geometrical Double Bond)',
        statement:
          'What is the total number of stereoisomers possible for the compound $\\text{CH}_3\\text{CH(OH)CH(OH)CH}=\\text{CHCH}_3$?',
        options: [
          '$8$',
          '$4$',
          '$6$',
          '$2$',
        ],
        correctIndex: 0,
        keyFormula: 'Total stereoisomers $= 2^n$ (no plane/center of symmetry)',
        explanation:
          'The molecule has $2$ chiral carbons (at C2 and C3) and $1$ disubstituted double bond capable of $E/Z$ isomerism (at C4=C5). Because the two ends are constitutionally different (unsymmetrical), no meso form exists, giving $n = 3$ stereogenic units and $2^3 = 8$ stereoisomers.',
      },
      {
        id: 'cob-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Acidity Order of Phenols and Carboxylic Acids',
        statement:
          'Arrange the following four aromatic compounds in DECREASING order of their acidity in water: $M$ = phenol, $N$ = benzoic acid, $P$ = 2,4,6-trinitrophenol (picric acid), and $Q$ = 4-nitrophenol.',
        options: [
          '$P > N > Q > M$',
          '$P > Q > N > M$',
          '$N > P > Q > M$',
          '$Q > P > N > M$',
        ],
        correctIndex: 0,
        explanation:
          'Three strongly electron-withdrawing $-\\text{NO}_2$ groups at the ortho/para positions stabilize the picrate anion dramatically ($\\text{p}K_a \\approx 0.38$), making picric acid ($P$) even stronger than benzoic acid ($N$, $\\text{p}K_a \\approx 4.20$). Next is $4$-nitrophenol ($Q$, $\\text{p}K_a \\approx 7.15$), which is much more acidic than unsubstituted phenol ($M$, $\\text{p}K_a \\approx 10.0$). Hence $P > N > Q > M$.',
      },
      {
        id: 'cob-3',
        category: 'conceptual',
        topic: 'Hybridization and Geometry in Allene ($CH2=C=CH2$)',
        statement:
          'Which statement correctly describes the hybridization of carbon atoms and the relative orientation of the two $\\text{CH}_2$ planes in propadiene (allene, $\\text{H}_2\\text{C}=\\text{C}=\\text{CH}_2$)?',
        options: [
          'Terminal carbons are $sp^2$, the central carbon is $sp$, and the two $\\text{CH}_2$ planes are mutually perpendicular ($90^\\circ$)',
          'All three carbons are $sp^2$ and the molecule is completely planar',
          'All three carbons are $sp$ and the molecule is strictly linear',
          'Terminal carbons are $sp^3$ and the central carbon is $sp^2$',
        ],
        correctIndex: 0,
        explanation:
          'The central carbon forms two cumulative $\\pi$ bonds using its two orthogonal unhybridized $p$-orbitals ($p_y$ and $p_z$) while using two $sp$ hybrid orbitals for $\\sigma$ bonds. Consequently, the two terminal $sp^2$ $\\text{CH}_2$ planes lie at $90^\\circ$ to each other.',
      },
      {
        id: 'cob-4',
        category: 'conceptual',
        topic: 'IUPAC Nomenclature & Principal Functional Group Priority',
        statement:
          'What is the correct IUPAC name of the compound $\\text{HOCH}_2\\text{CH}_2\\text{COCH}_2\\text{COOH}$?',
        options: [
          '5-Hydroxy-3-oxopentanoic acid',
          '1-Hydroxy-3-oxopentan-5-oic acid',
          '5-Carboxy-3-oxopentan-1-ol',
          '3-Keto-5-hydroxypentanoic acid',
        ],
        correctIndex: 0,
        explanation:
          'According to IUPAC priority order ($-\\text{COOH} > \\text{C}=\\text{O} > -\\text{OH}$), the carboxylic acid carbon gets locant $1$, ketone gets $3$ (prefix oxo-), and alcohol gets $5$ (prefix hydroxy-): alphabetical order gives 5-hydroxy-3-oxopentanoic acid.',
      },
      {
        id: 'cob-5',
        category: 'conceptual',
        topic: 'Structural Isomerism: Metamerism vs Functional Isomerism',
        statement:
          'Which pair of compounds illustrates METAMERISM rather than functional or chain isomerism?',
        options: [
          'Diethyl ether ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$) and methyl propyl ether ($\\text{CH}_3\\text{OC}_3\\text{H}_7$)',
          'Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and dimethyl ether ($\\text{CH}_3\\text{OCH}_3$)',
          'Butan-1-ol and butan-2-ol',
          'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) and propanone ($\\text{CH}_3\\text{COCH}_3$)',
        ],
        correctIndex: 0,
        explanation:
          'Metamers possess the same polyvalent functional group (here $-\\text{O}-$) flanked by different alkyl chain lengths on either side. Ethanol/dimethyl ether and propanal/propanone are functional isomers; butan-1-ol/butan-2-ol are position isomers.',
      },
      {
        id: 'cob-6',
        category: 'conceptual',
        topic: 'Keto-Enol Tautomerism Driving Forces',
        statement:
          'Why does acetylacetone ($\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$) exist predominantly ($\\approx 76\\%$) in its enol form in the liquid state, whereas acetone exists overwhelmingly ($>99.9\\%$) in the keto form?',
        options: [
          'The enol form of acetylacetone is stabilized by both conjugation ($\\text{C}=\\text{C}-\\text{C}=\\text{O}$) and intramolecular six-membered hydrogen bonding',
          'Acetone cannot form any enol because it lacks $\\alpha$-hydrogens',
          'Acetylacetone enol is aromatic with $6\\pi$ electrons',
          'Keto-enol equilibrium always favours the enol form for all ketones',
        ],
        correctIndex: 0,
        explanation:
          'In $\\beta$-diketones like acetylacetone, enolization creates an extended conjugated $\\pi$-system locked by a stable $6$-membered intramolecular $\\text{O}-\\text{H}\\cdots\\text{O}$ hydrogen bond.',
      },
      {
        id: 'cob-7',
        category: 'conceptual',
        topic: 'Carbocation Stability & Hyperconjugation',
        statement:
          'Which is the correct order of DECREASING thermodynamic stability among the following carbocations?',
        options: [
          '$(\\text{CH}_3)_3\\text{C}^+ > (\\text{CH}_3)_2\\text{CH}^+ > \\text{CH}_3\\text{CH}_2^+ > \\text{CH}_3^+$',
          '$\\text{CH}_3^+ > \\text{CH}_3\\text{CH}_2^+ > (\\text{CH}_3)_2\\text{CH}^+ > (\\text{CH}_3)_3\\text{C}^+$',
          '$(\\text{CH}_3)_2\\text{CH}^+ > (\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_3^+ > \\text{CH}_3\\text{CH}_2^+$',
          '$\\text{CH}_3\\text{CH}_2^+ > (\\text{CH}_3)_2\\text{CH}^+ > (\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_3^+$',
        ],
        correctIndex: 0,
        explanation:
          'Each alkyl substituent donates electron density via both $+I$ inductive effect and hyperconjugation ($9, 6, 3, 0$ $\\alpha$-H atoms respectively), stabilizing $(\\text{CH}_3)_3\\text{C}^+$ most strongly.',
      },
      {
        id: 'cob-8',
        category: 'conceptual',
        topic: 'Aromaticity & Resonance vs Inductive Effect',
        statement:
          'Why does aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) undergo electrophilic substitution predominantly at the ortho and para positions, even though nitrogen is more electronegative than carbon ($-I$)?',
        options: [
          'The $+R$ (resonance) donation of the nitrogen lone pair into the benzene ring outweighs the $-I$ inductive withdrawal and increases electron density at ortho/para positions',
          'Nitrogen exerts a strong $+I$ effect on $\\text{sp}^2$ carbons',
          'Meta intermediates would be aromatic while ortho/para are antiaromatic',
          'Aniline reacts solely via free-radical substitution',
        ],
        correctIndex: 0,
        explanation:
          'For $-\\text{NH}_2$, resonance electron donation ($+R/+M$) into the ortho and para positions strongly dominates over its $-I$ electronegativity effect, strongly activating the ring toward electrophiles.',
      },
      {
        id: 'cob-9',
        category: 'conceptual',
        topic: 'Bredt’s Rule & Non-Planar Carbocation / Bridgehead Stability',
        statement:
          'Why is a bridgehead carbocation such as $1$-bicyclo$[2.2.1]$heptyl cation extraordinarily unstable compared to tert-butyl cation $(\\text{CH}_3)_3\\text{C}^+$?',
        options: [
          'The rigid bicyclic cage prevents the bridgehead carbon from flattening into the $sp^2$ trigonal-planar geometry needed for carbocation stability',
          'It has zero $\\alpha$-hydrogens available for inductive stabilization',
          'Bridgehead carbons are always $sp$ hybridized',
          'Bicyclic rings repel solvent molecules completely',
        ],
        correctIndex: 0,
        explanation:
          'A carbocation prefers $sp^2$ planar geometry ($120^\\circ$ bond angles) with an empty $p$ orbital. In small rigid bicyclic rings, geometric strain forces pyramidalization at the bridgehead, destabilizing the cation sharply.',
      },
      {
        id: 'cob-10',
        category: 'conceptual',
        topic: 'Electromeric Effect ($E$ Effect) Nature',
        statement:
          'How does the electromeric effect ($+E$ / $-E$) fundamentally differ from resonance ($R$) and inductive ($I$) effects?',
        options: [
          'Electromeric effect is a temporary, complete transfer of a shared $\\pi$-electron pair onto one atom induced strictly by an attacking reagent and vanishes when the reagent leaves',
          'Electromeric effect operates permanently through $\\sigma$-bonds only',
          'Electromeric effect applies only to saturated alkanes',
          'Electromeric effect permanently delocalizes $\\sigma$ electrons',
        ],
        correctIndex: 0,
        explanation:
          'Whereas inductive and resonance effects are permanent ground-state electronic displacements, the electromeric effect is a temporary polarization of a multiple bond demanded solely at the instant an attacking reagent approaches.',
      },
      {
        id: 'cob-11',
        category: 'conceptual',
        topic: 'Purification Methods: Vacuum vs Steam vs Fractional Distillation',
        statement:
          'Which purification technique is best suited for separating glycerol from spent-lye in soap manufacture (since glycerol decomposes below its normal boiling point of $563\\text{ K}$) and for purifying aniline from a water-immiscible reaction mixture, respectively?',
        options: [
          'Distillation under reduced pressure (vacuum distillation) for glycerol; steam distillation for aniline',
          'Simple distillation for glycerol; sublimation for aniline',
          'Steam distillation for glycerol; fractional distillation for aniline',
          'Sublimation for glycerol; paper chromatography for aniline',
        ],
        correctIndex: 0,
        explanation:
          'Lowering external pressure lowers boiling point so glycerol distills without thermal decomposition (vacuum distillation). Aniline is steam-volatile and water-immiscible, so steam distillation allows co-distillation below $373\\text{ K}$.',
      },
      {
        id: 'cob-12',
        category: 'conceptual',
        topic: 'Chromatography Principles: Adsorption vs Partition',
        statement:
          'Match each chromatographic technique to its underlying separation principle: (I) Column / TLC chromatography, (II) Paper chromatography.',
        options: [
          '(I) Differential adsorption on a solid stationary phase (silica/alumina); (II) Differential partition between water trapped in cellulose fibers and the mobile solvent',
          '(I) Differential sublimation; (II) Differential boiling point',
          '(I) Partition only; (II) Adsorption only',
          'Both rely exclusively on covalent bonding to silica gel',
        ],
        correctIndex: 0,
        explanation:
          'Column and thin-layer chromatography (TLC) are solid–liquid adsorption techniques, whereas paper chromatography relies on continuous liquid–liquid partition between immobilized water on cellulose and an organic mobile phase.',
      },
      {
        id: 'cob-13',
        category: 'conceptual',
        topic: 'Lassaigne’s Test: Nitrogen + Sulfur Simultaneous Case',
        statement:
          'During Lassaigne’s sodium fusion test on an organic compound containing BOTH nitrogen and sulfur, treating the sodium fusion extract with $\\text{FeCl}_3$ after acidification produces a blood-red colouration without Prussian blue. Why?',
        options: [
          '$\\text{NaSCN}$ forms during sodium fusion and reacts with $\\text{Fe}^{3+}$ to give blood-red $[\\text{Fe(SCN)}]^{2+}$',
          '$\\text{Na}_2\\text{S}$ precipitates black $\\text{FeS}$ which masks blue colour',
          '$\\text{NaCN}$ directly reduces $\\text{Fe}^{3+}$ to $\\text{Fe}(s)$',
          'Sulfur turns litmus paper blood-red',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Na} + \\text{C} + \\text{N} + \\text{S} \\xrightarrow{\\Delta} \\text{NaSCN};\\quad \\text{Fe}^{3+} + \\text{SCN}^- \\to [\\text{Fe(SCN)}]^{2+}$ (blood-red)',
        explanation:
          'With limited sodium fusion, N and S combine with C and Na to yield sodium thiocyanate ($\\text{NaSCN}$), forming blood-red $[\\text{Fe(SCN)}]^{2+}$ with $\\text{Fe}^{3+}$ (excess sodium breaks $\\text{NaSCN}$ down into $\\text{NaCN} + \\text{Na}_2\\text{S}$).',
      },
      {
        id: 'cob-14',
        category: 'conceptual',
        topic: 'Lassaigne’s Halogen Test: Role of Boiling with Conc. HNO3',
        statement:
          'Before adding $\\text{AgNO}_3$ to test for halogens in a Lassaigne’s sodium fusion extract containing nitrogen or sulfur, why must the extract first be boiled with concentrated $\\text{HNO}_3$?',
        options: [
          'To decompose $\\text{NaCN}$ and $\\text{Na}_2\\text{S}$ into volatile $\\text{HCN}$ and $\\text{H}_2\\text{S}$ so they do not form interfering $\\text{AgCN}$ or $\\text{Ag}_2\\text{S}$ precipitates',
          'To oxidize $\\text{Cl}^-$ into $\\text{ClO}_4^-$ so it precipitates faster',
          'To convert metallic sodium into $\\text{NaNO}_3$ crystals',
          'To reduce $\\text{Ag}^+$ to metallic silver mirror',
        ],
        correctIndex: 0,
        explanation:
          'Otherwise $\\text{CN}^-$ gives white $\\text{AgCN}$ and $\\text{S}^{2-}$ gives black $\\text{Ag}_2\\text{S}$, causing false positives or obscuring silver halide precipitates.',
      },
      {
        id: 'cob-15',
        category: 'conceptual',
        topic: 'Limitations of Kjeldahl’s Method for Nitrogen',
        statement:
          'Kjeldahl’s method for quantitative estimation of nitrogen CANNOT be directly applied to which class of organic compounds without modification?',
        options: [
          'Compounds containing nitro ($-\\text{NO}_2$), azo ($-\\text{N}=\\text{N}-$), or ring nitrogen (e.g., pyridine)',
          'Primary aliphatic amines ($\\text{RNH}_2$)',
          'Simple amides ($\\text{RCONH}_2$)',
          'Natural $\\alpha$-amino acids (e.g., glycine)',
        ],
        correctIndex: 0,
        explanation:
          'Nitrogen in nitro, azo, and heteroaromatic ring compounds is not quantitatively converted into ammonium sulfate ($(\\text{NH}_4)_2\\text{SO}_4$) upon digestion with boiling concentrated $\\text{H}_2\\text{SO}_4$, whereas Dumas’ method works for all nitrogenous organics.',
      },
      {
        id: 'cob-16',
        category: 'conceptual',
        topic: 'Nucleophiles vs Electrophiles Classification',
        statement:
          'Identify the set in which EVERY species acts exclusively as an electrophile (electron-pair acceptor) rather than a nucleophile.',
        options: [
          '$\\text{BF}_3,\\ \\text{AlCl}_3,\\ \\text{NO}_2^+,\\ \\text{SO}_3$',
          '$\\text{NH}_3,\\ \\text{BF}_3,\\ \\text{CN}^-,\\ \\text{H}_2\\text{O}$',
          '$\\text{Cl}^-,\\ \\text{ROH},\\ \\text{CH}_3\\text{NH}_2,\\ \\text{Br}^+$',
          '$\\text{CH}_2=\\text{CH}_2,\\ \\text{AlCl}_3,\\ \\text{OH}^-,\\ \\text{SO}_3$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{BF}_3$ and $\\text{AlCl}_3$ have incomplete octets (empty $p$ orbitals), $\\text{NO}_2^+$ is positively charged, and $\\text{SO}_3$ has a highly electron-deficient sulfur center, making all four pure electrophiles.',
      },
      {
        id: 'cob-17',
        category: 'conceptual',
        topic: 'Homolytic vs Heterolytic Bond Fission Conditions',
        statement:
          'Which set of reaction conditions selectively promotes HOMOLYTIC cleavage of a covalent bond to produce free radicals?',
        options: [
          'Non-polar solvent, high temperature, UV light, or organic peroxides',
          'Polar protic solvent at $-78^\\circ\\text{C}$ with a Lewis acid catalyst',
          'Concentrated aqueous $\\text{H}_2\\text{SO}_4$ in the dark',
          'Strong aqueous alkali at room temperature',
        ],
        correctIndex: 0,
        explanation:
          'Polar solvents and ionic Lewis acids stabilize ions (favoring heterolysis), whereas gas phase, non-polar media, UV irradiation, heat, or peroxide initiators promote symmetrical homolysis into free radicals.',
      },
      {
        id: 'cob-18',
        category: 'conceptual',
        topic: 'Rules for Valid Resonance (Canonical) Structures',
        statement:
          'Which criterion is VIOLATED if two drawn Lewis structures are falsely claimed to be resonance contributors of the same molecule?',
        options: [
          'Moving the positions of atomic nuclei (such as shifting a hydrogen atom from carbon to oxygen)',
          'Maintaining the same number of unpaired electrons across all contributors',
          'Having unequal energies among contributors (major and minor structures)',
          'Conserving total net formal charge across all contributors',
        ],
        correctIndex: 0,
        explanation:
          'Resonance structures differ strictly in the distribution of $\\pi$ or non-bonding electrons while ALL atomic nuclei remain fixed in position. Shifting a hydrogen atom creates a constitutional tautomer, not a resonance contributor.',
      },
      {
        id: 'cob-19',
        category: 'numerical',
        topic: 'Counting $\\sigma$ and $\\pi$ Bonds in Tetracyanoethylene',
        statement:
          'How many $\\sigma$ bonds and $\\pi$ bonds exist in one molecule of tetracyanoethylene, $(\\text{NC})_2\\text{C}=\\text{C}(\\text{CN})_2$?',
        options: [
          '$9\\ \\sigma\\text{ bonds and }9\\ \\pi\\text{ bonds}$',
          '$9\\ \\sigma\\text{ bonds and }8\\ \\pi\\text{ bonds}$',
          '$5\\ \\sigma\\text{ bonds and }9\\ \\pi\\text{ bonds}$',
          '$10\\ \\sigma\\text{ bonds and }8\\ \\pi\\text{ bonds}$',
        ],
        correctIndex: 0,
        explanation:
          'There is $1$ central $\\text{C}=\\text{C}$ bond ($1\\sigma, 1\\pi$), $4$ $\\text{C}-\\text{C}$ single bonds ($4\\sigma$), and $4$ $\\text{C}\\equiv\\text{N}$ triple bonds ($4\\sigma, 8\\pi$). Total: $9\\ \\sigma$ and $9\\ \\pi$ bonds.',
      },
      {
        id: 'cob-20',
        category: 'numerical',
        topic: 'Counting $sp^3$, $sp^2$, and $sp$ Carbons',
        statement:
          'In pent-3-en-1-yne ($\\text{HC}\\equiv\\text{C}-\\text{CH}=\\text{CH}-\\text{CH}_3$), what is the count of $(sp^3,\\ sp^2,\\ sp)$ hybridized carbon atoms, respectively?',
        options: [
          '$(1,\\ 2,\\ 2)$',
          '$(2,\\ 2,\\ 1)$',
          '$(1,\\ 3,\\ 1)$',
          '$(0,\\ 3,\\ 2)$',
        ],
        correctIndex: 0,
        explanation:
          'From C1 to C5: C1 and C2 carry the triple bond ($sp$), C3 and C4 carry the double bond ($sp^2$), and C5 ($\\text{CH}_3$) is tetrahedral ($sp^3$), giving $(1, 2, 2)$.',
      },
      {
        id: 'cob-21',
        category: 'numerical',
        topic: 'Constitutional Isomers of Alcohols and Ethers ($C_4H_{10}O$)',
        statement:
          'How many total constitutional (structural) isomers correspond to the molecular formula $\\text{C}_4\\text{H}_{10}\\text{O}$ (counting both alcohols and ethers)?',
        options: [
          '$7$',
          '$4$',
          '$6$',
          '$8$',
        ],
        correctIndex: 0,
        explanation:
          'The $4$ isomeric alcohols are butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, and 2-methylpropan-2-ol; the $3$ isomeric ethers are 1-methoxypropane, 2-methoxypropane, and ethoxyethane. Total $= 4 + 3 = 7$.',
      },
      {
        id: 'cob-22',
        category: 'numerical',
        topic: 'TLC Retardation Factor ($R_f$) Calculation',
        statement:
          'In a thin-layer chromatography (TLC) run, the mobile solvent front advances $12.0\\text{ cm}$ above the baseline while a dye spot travels $4.2\\text{ cm}$ above the baseline. What is the retardation factor $R_f$ of the dye?',
        options: [
          '$0.35$',
          '$2.86$',
          '$0.54$',
          '$0.28$',
        ],
        correctIndex: 0,
        keyFormula: '$R_f = \\dfrac{\\text{Distance moved by substance from baseline}}{\\text{Distance moved by solvent front from baseline}}$',
        explanation:
          '$R_f = \\frac{4.2\\text{ cm}}{12.0\\text{ cm}} = 0.35$.',
      },
      {
        id: 'cob-23',
        category: 'numerical',
        topic: 'Liebig Combustion Analysis for % Carbon and % Hydrogen',
        statement:
          'Complete combustion of $0.30\\text{ g}$ of an organic compound containing $\\text{C}$, $\\text{H}$, and $\\text{O}$ produces $0.44\\text{ g}$ of $\\text{CO}_2$ and $0.18\\text{ g}$ of $\\text{H}_2\\text{O}$. What are the percentage of carbon and the empirical formula?',
        options: [
          '$40.0\\%\\ \\text{C},\\ \\text{CH}_2\\text{O}$',
          '$60.0\\%\\ \\text{C},\\ \\text{C}_2\\text{H}_4\\text{O}$',
          '$40.0\\%\\ \\text{C},\\ \\text{CHO}$',
          '$26.7\\%\\ \\text{C},\\ \\text{CH}_2\\text{O}_2$',
        ],
        correctIndex: 0,
        explanation:
          'Mass of $\\text{C} = \\frac{12}{44}\\times 0.44 = 0.12\\text{ g}$ ($40.0\\%$); mass of $\\text{H} = \\frac{2}{18}\\times 0.18 = 0.02\\text{ g}$ ($6.67\\%$); remaining mass of $\\text{O} = 0.16\\text{ g}$ ($53.33\\%$). Mole ratio $\\text{C}:\\text{H}:\\text{O} = \\frac{0.12}{12}:\\frac{0.02}{1}:\\frac{0.16}{16} = 0.01:0.02:0.01 = 1:2:1 \\implies \\text{CH}_2\\text{O}$.',
      },
      {
        id: 'cob-24',
        category: 'numerical',
        topic: 'Dumas’ Method for Nitrogen Estimation',
        statement:
          'In Dumas’ method, $0.28\\text{ g}$ of a nitrogenous organic compound evolves $22.4\\text{ mL}$ of dry $\\text{N}_2(g)$ measured at STP ($1\\text{ mol} = 22400\\text{ mL}$). What is the percentage of nitrogen in the compound?',
        options: [
          '$10.0\\%$',
          '$20.0\\%$',
          '$5.0\\%$',
          '$14.0\\%$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{N}_2 = \\frac{22.4}{22400} = 10^{-3}\\text{ mol}$, so mass of $\\text{N} = 28 \\times 10^{-3} = 0.028\\text{ g}$. Thus $\\%\\text{N} = \\frac{0.028}{0.28} \\times 100 = 10.0\\%$.',
      },
      {
        id: 'cob-25',
        category: 'numerical',
        topic: 'Kjeldahl’s Method: Acid Back-Titration for % Nitrogen',
        statement:
          'During Kjeldahl estimation of $0.50\\text{ g}$ of an organic compound, the evolved $\\text{NH}_3$ is absorbed into $50\\text{ mL}$ of $0.5\\text{ M}\\ \\text{H}_2\\text{SO}_4$. The residual acid requires $60\\text{ mL}$ of $0.5\\text{ M}\\ \\text{NaOH}$ for complete neutralization. What is the percentage of nitrogen?',
        options: [
          '$56.0\\%$',
          '$28.0\\%$',
          '$42.0\\%$',
          '$14.0\\%$',
        ],
        correctIndex: 0,
        keyFormula: '$\\%\\text{N} = \\dfrac{1.4 \\times M_{\\text{acid}} \\times 2 \\times V_{\\text{used}}}{m}$',
        explanation:
          'Total $\\text{H}^+$ taken $= 50\\text{ mL} \\times 1.0\\text{ N} = 50\\text{ mmol}$; residual $\\text{H}^+$ neutralized by $\\text{NaOH} = 60 \\times 0.5 = 30\\text{ mmol}$. Thus $\\text{NH}_3$ absorbed $= 20\\text{ mmol}$ ($0.020\\text{ mol N} = 0.28\\text{ g N}$), giving $\\%\\text{N} = \\frac{0.28}{0.50} \\times 100 = 56.0\\%$.',
      },
      {
        id: 'cob-26',
        category: 'numerical',
        topic: 'Carius Method for Chlorine Estimation',
        statement:
          'In a Carius halogen determination, $0.15\\text{ g}$ of an organic chloro-compound yields $0.287\\text{ g}$ of dry $\\text{AgCl}$ ($M_{\\text{AgCl}} = 143.5\\text{ g mol}^{-1}$, $M_{\\text{Cl}} = 35.5\\text{ g mol}^{-1}$). What is the percentage of chlorine in the compound?',
        options: [
          '$47.33\\%$',
          '$23.67\\%$',
          '$71.00\\%$',
          '$35.50\\%$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{AgCl} = \\frac{0.287}{143.5} = 2.0 \\times 10^{-3}\\text{ mol} = \\text{moles of Cl}$. Mass of $\\text{Cl} = 2.0 \\times 10^{-3} \\times 35.5 = 0.071\\text{ g}$, so $\\%\\text{Cl} = \\frac{0.071}{0.15} \\times 100 = 47.33\\%$.',
      },
      {
        id: 'cob-27',
        category: 'numerical',
        topic: 'Carius Method for Sulfur Estimation',
        statement:
          'In a Carius sulfur estimation, $0.32\\text{ g}$ of an organic compound yields $0.466\\text{ g}$ of $\\text{BaSO}_4$ ($M_{\\text{BaSO}_4} = 233\\text{ g mol}^{-1}$, $M_{\\text{S}} = 32\\text{ g mol}^{-1}$). What is the percentage of sulfur in the compound?',
        options: [
          '$20.0\\%$',
          '$10.0\\%$',
          '$40.0\\%$',
          '$14.6\\%$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{BaSO}_4 = \\frac{0.466}{233} = 2.0 \\times 10^{-3}\\text{ mol}$, so mass of $\\text{S} = 2.0 \\times 10^{-3} \\times 32 = 0.064\\text{ g}$ and $\\%\\text{S} = \\frac{0.064}{0.32} \\times 100 = 20.0\\%$.',
      },
      {
        id: 'cob-28',
        category: 'numerical',
        topic: 'Hyperconjugation $\\alpha$-Hydrogen Count',
        statement:
          'How many $\\alpha$-hydrogens participate in hyperconjugation with the positively charged carbon in the $2$-methylbut-2-yl cation, $\\text{CH}_3\\text{CH}_2\\text{C}^+(\\text{CH}_3)_2$?',
        options: [
          '$8$',
          '$9$',
          '$6$',
          '$11$',
        ],
        correctIndex: 0,
        explanation:
          'The three carbons directly attached to the $\\text{C}^+$ center carry $3$ (from one $\\text{CH}_3$), $3$ (from the second $\\text{CH}_3$), and $2$ (from $-\\text{CH}_2-$ of ethyl) $\\alpha$-hydrogens, totaling $3 + 3 + 2 = 8$.',
      },
      {
        id: 'cob-29',
        category: 'numerical',
        topic: 'Degree of Unsaturation (Double Bond Equivalents)',
        statement:
          'What is the Degree of Unsaturation (index of hydrogen deficiency, IHD) of an organic compound with molecular formula $\\text{C}_8\\text{H}_7\\text{NO}_2\\text{Cl}_2$?',
        options: [
          '$5$',
          '$6$',
          '$4$',
          '$7$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{IHD} = C + 1 - \\dfrac{H + X - N}{2}$',
        explanation:
          '$\\text{IHD} = 8 + 1 - \\frac{7 + 2 - 1}{2} = 9 - 4 = 5$ (for example, a benzene ring plus one double bond or carbonyl group).',
      },
      {
        id: 'cob-30',
        category: 'numerical',
        topic: 'Counting Stereoisomers with Plane of Symmetry (Meso Case)',
        statement:
          'How many distinct stereoisomers exist for $2,3$-dichlorobutane, $\\text{CH}_3\\text{CH(Cl)CH(Cl)CH}_3$?',
        options: [
          '$3$',
          '$4$',
          '$2$',
          '$6$',
        ],
        correctIndex: 0,
        explanation:
          'Because the two chiral centers are identically substituted, the $(2R,3R)$ and $(2S,3S)$ enantiomers are chiral, whereas $(2R,3S)$ possesses an internal plane/center of symmetry (meso isomer) and is identical to $(2S,3R)$, giving $3$ stereoisomers total.',
      },
      {
        id: 'cob-31',
        category: 'challenger',
        topic: 'Base Strength Order in Aqueous vs Gas Phase (Arylamine vs Guanidine/Aliphatic)',
        statement:
          'Arrange the following four nitrogen bases in DECREASING order of base strength ($K_b$) in aqueous medium: (I) Guanidine, $\\text{HN}=\\text{C}(\\text{NH}_2)_2$; (II) Methylamine, $\\text{CH}_3\\text{NH}_2$; (III) Aniline, $\\text{C}_6\\text{H}_5\\text{NH}_2$; (IV) Acetamide, $\\text{CH}_3\\text{CONH}_2$.',
        options: [
          '$\\text{I} > \\text{II} > \\text{III} > \\text{IV}$',
          '$\\text{II} > \\text{I} > \\text{III} > \\text{IV}$',
          '$\\text{I} > \\text{III} > \\text{II} > \\text{IV}$',
          '$\\text{III} > \\text{II} > \\text{I} > \\text{IV}$',
        ],
        correctIndex: 0,
        explanation:
          'Protonation of guanidine ($\\text{I}$) gives a planar Y-shaped guanidinium cation stabilized equally across three equivalent resonance structures ($\\text{p}K_{BH^+} \\approx 13.6$). Methylamine ($\\text{II}$, $\\text{p}K_{BH^+} \\approx 10.6$) lacks delocalization, aniline ($\\text{III}$, $\\text{p}K_{BH^+} \\approx 4.6$) delocalizes its lone pair into the benzene ring, and acetamide ($\\text{IV}$, $\\text{p}K_{BH^+} < 0$) delocalizes it onto an electronegative carbonyl oxygen.',
      },
      {
        id: 'cob-32',
        category: 'challenger',
        topic: 'Ortho Effect in Substituted Benzoic Acids',
        statement:
          'Among $o$-toluic acid, $m$-toluic acid, $p$-toluic acid, and benzoic acid, which is the STRONGEST acid in water and why?',
        options: [
          '$o$-Toluic acid, because steric inhibition of resonance twists the $-\\text{COOH}$ group out of the ring plane (weakening ring conjugation) and stabilizes the carboxylate anion',
          '$p$-Toluic acid, because the $+I$ and hyperconjugative effects of $-\\text{CH}_3$ strengthen the acid',
          '$m$-Toluic acid, because meta groups cannot undergo resonance',
          'Benzoic acid, because all methyl groups weaken acidity at every position',
        ],
        correctIndex: 0,
        explanation:
          'Due to the ortho effect, an ortho substituent forces the bulky $-\\text{COOH}$ group out of coplanarity with the benzene ring, reducing stabilizing cross-conjugation in the neutral acid while relieving steric/solvation strain upon deprotonation. Hence $\\text{p}K_a$: $o$-toluic ($3.91$) $<$ benzoic ($4.20$) $<$ $m$-toluic ($4.27$) $<$ $p$-toluic ($4.37$).',
      },
      {
        id: 'cob-33',
        category: 'challenger',
        topic: 'Stability Order of Carbanions & Cyclopentadienyl Aromatic Anion',
        statement:
          'Arrange the following carbanions in DECREASING order of thermodynamic stability: (1) Cyclopentadienyl anion ($\\text{C}_5\\text{H}_5^-$), (2) Benzyl anion ($\\text{C}_6\\text{H}_5\\text{CH}_2^-$), (3) Acetylide ion ($\\text{HC}\\equiv\\text{C}^-$), (4) Ethyl carbanion ($\\text{CH}_3\\text{CH}_2^-$).',
        options: [
          '$1 > 3 > 2 > 4$',
          '$1 > 2 > 3 > 4$',
          '$3 > 1 > 2 > 4$',
          '$2 > 1 > 3 > 4$',
        ],
        correctIndex: 0,
        explanation:
          'Cyclopentadienyl anion ($1$) is Hückel aromatic with $6\\pi$ electrons delocalized equally over all five carbons (conjugate acid $\\text{p}K_a \\approx 16$). Acetylide ($3$, $\\text{p}K_a \\approx 25$) holds its lone pair in an $sp$ orbital ($50\\%\\ s$-character), making it substantially more stable than the $sp^2$ resonance-stabilized benzyl anion ($2$, $\\text{p}K_a \\approx 41$), which in turn is far more stable than the localized $sp^3$ ethyl carbanion ($4$, $\\text{p}K_a \\approx 50$). Hence $1 > 3 > 2 > 4$.',
      },
      {
        id: 'cob-34',
        category: 'challenger',
        topic: 'Hückel Aromatic vs Antiaromatic Carbocations',
        statement:
          'Arrange the following cyclic conjugated ions in DECREASING order of aromatic stabilization: (P) Tropylium cation ($\\text{C}_7\\text{H}_7^+$), (Q) Cyclopropenyl cation ($\\text{C}_3\\text{H}_3^+$), (R) Cyclopentadienyl cation ($\\text{C}_5\\text{H}_5^+$).',
        options: [
          '$\\text{P} \\approx \\text{Q} \\text{ (both aromatic)} \\gg \\text{R} \\text{ (antiaromatic)}$',
          '$\\text{R} > \\text{P} > \\text{Q}$',
          '$\\text{Q} > \\text{R} > \\text{P}$',
          'All three are antiaromatic with $4n\\ \\pi$ electrons',
        ],
        correctIndex: 0,
        explanation:
          'Both tropylium ($6\\pi$ electrons, $n=1$) and cyclopropenyl ($2\\pi$ electrons, $n=0$) cations satisfy Hückel’s $(4n+2)\\pi$ rule and are planar, fully conjugated aromatic ions; by contrast, cyclopentadienyl cation ($4\\pi$ electrons) is antiaromatic and exceptionally unstable.',
      },
      {
        id: 'cob-35',
        category: 'challenger',
        topic: 'Octet Rule Dominance in Evaluating Resonance Contributors',
        statement:
          'Compare the two resonance structures of protonated formaldehyde: $\\text{I}:\\ \\text{H}_2\\text{C}=\\overset{+}{\\text{O}}\\text{H}$ and $\\text{II}:\\ \\text{H}_2\\overset{+}{\\text{C}}-\\text{OH}$. Which contributor makes the greater contribution to the resonance hybrid and why?',
        options: [
          'Structure $\\text{I}$, because every carbon and oxygen atom has a complete valence octet despite positive charge resting on electronegative oxygen',
          'Structure $\\text{II}$, because oxygen is more electronegative than carbon and dislikes carrying positive formal charge',
          'Both contribute identically ($50\\%:50\\%$) because they have the same net charge',
          'Structure $\\text{II}$, because it contains more covalent bonds',
        ],
        correctIndex: 0,
        explanation:
          'Maximizing complete valence octets and covalent bonds outweighs placing positive charge on a less electronegative atom with an incomplete sextet. Hence $\\text{I}$ (all octets satisfied, one extra $\\pi$ bond) is the major contributor.',
      },
      {
        id: 'cob-36',
        category: 'challenger',
        topic: '1,2-Hydride vs 1,2-Methyl Shift in Carbocation Rearrangement',
        statement:
          'When $3$-methylbutan-$2$-ol is heated with concentrated $\\text{H}_2\\text{SO}_4$, the initial secondary carbocation $\\text{CH}_3\\text{CH(CH}_3)\\overset{+}{\\text{C}}\\text{HCH}_3$ rapidly rearranges before deprotonation. Which rearranged carbocation and major alkene result?',
        options: [
          'Rearrangement via $1,2$-hydride shift to $(\\text{CH}_3)_2\\overset{+}{\\text{C}}\\text{CH}_2\\text{CH}_3$, yielding $2$-methylbut-$2$-ene',
          'Rearrangement via $1,2$-methyl shift to $\\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{HCH}_2\\text{CH}_3$, yielding pent-$2$-ene',
          'No rearrangement occurs; $3$-methylbut-$1$-ene is the sole product',
          'Rearrangement to primary carbocation yielding $2$-methylbut-$1$-ene only',
        ],
        correctIndex: 0,
        explanation:
          'A $1,2$-hydride shift converts the $2^\\circ$ carbocation into the much more stable $3^\\circ$ carbocation $(\\text{CH}_3)_2\\overset{+}{\\text{C}}\\text{CH}_2\\text{CH}_3$, which then loses an internal $\\beta$-proton to form trisubstituted $2$-methylbut-$2$-ene (Saytzeff product).',
      },
      {
        id: 'cob-37',
        category: 'challenger',
        topic: 'Cahn-Ingold-Prelog (CIP) Priority Assignment Rules',
        statement:
          'Using the Cahn-Ingold-Prelog sequence rules, arrange the four groups $-\\text{CHO}$, $-\\text{CH}_2\\text{OH}$, $-\\text{CH}=\\text{CH}_2$, and $-\\text{CH}_3$ in DECREASING priority order around a stereocenter.',
        options: [
          '$-\\text{CHO} > -\\text{CH}_2\\text{OH} > -\\text{CH}=\\text{CH}_2 > -\\text{CH}_3$',
          '$-\\text{CH}_2\\text{OH} > -\\text{CHO} > -\\text{CH}=\\text{CH}_2 > -\\text{CH}_3$',
          '$-\\text{CHO} > -\\text{CH}=\\text{CH}_2 > -\\text{CH}_2\\text{OH} > -\\text{CH}_3$',
          '$-\\text{CH}=\\text{CH}_2 > -\\text{CHO} > -\\text{CH}_2\\text{OH} > -\\text{CH}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Expanding multiple bonds to phantom atoms gives the attached atom lists at the first carbon: $-\\text{CHO} \\to (\\text{O, O, H})$; $-\\text{CH}_2\\text{OH} \\to (\\text{O, H, H})$; $-\\text{CH}=\\text{CH}_2 \\to (\\text{C, C, H})$; $-\\text{CH}_3 \\to (\\text{H, H, H})$. Comparing highest atomic number at the first point of difference yields $-\\text{CHO} > -\\text{CH}_2\\text{OH} > -\\text{CH}=\\text{CH}_2 > -\\text{CH}_3$.',
      },
      {
        id: 'cob-38',
        category: 'challenger',
        topic: 'Secondary Deuterium Isotope Effect in Hyperconjugation',
        statement:
          'Why does $p$-methylbenzyl chloride ($p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{CH}_2\\text{Cl}$) undergo $\\text{S}_\\text{N}1$ solvolysis noticeably faster than its deuterated analogue $p\\text{-CD}_3\\text{C}_6\\text{H}_4\\text{CH}_2\\text{Cl}$ in aqueous ethanol?',
        options: [
          'A $\\text{C}-\\text{H}$ bond has higher zero-point vibrational energy and is polarized/delocalized more easily by hyperconjugation into the developing benzylic carbocation than a stronger $\\text{C}-\\text{D}$ bond',
          'Deuterium exerts a strong $-R$ resonance withdrawal through the aromatic ring',
          'The $\\text{C}-\\text{Cl}$ bond becomes covalent only in the $-\\text{CD}_3$ compound',
          '$-\\text{CD}_3$ undergoes faster $1,2$-deuteride shift',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{C}-\\text{D}$ has a lower zero-point energy than $\\text{C}-\\text{H}$, stretching/weakening via $\\sigma\\text{–}p$ hyperconjugation costs more energy for $-\\text{CD}_3$. Thus $-\\text{CH}_3$ stabilizes the transition state better by hyperconjugation (secondary kinetic isotope effect, $k_{\\text{H}}/k_{\\text{D}} > 1$).',
      },
      {
        id: 'cob-39',
        category: 'challenger',
        topic: 'Quasi-Aromatic Dipole Moment in Azulene',
        statement:
          'Unlike naphthalene ($\\mu = 0\\text{ D}$), its structural isomer azulene (a fused $5$-membered and $7$-membered bicyclic hydrocarbon, $\\text{C}_{10}\\text{H}_8$) possesses a substantial permanent dipole moment ($\\mu \\approx 1.08\\text{ D}$). Which end carries the negative pole?',
        options: [
          'The $5$-membered ring is negatively charged and the $7$-membered ring is positively charged because transferring one $\\pi$-electron creates two fused $6\\pi$ aromatic rings',
          'The $7$-membered ring is negatively charged because larger rings hold more electrons',
          'Both rings carry equal negative charge relative to the bridgehead bond',
          'Azulene is non-planar and therefore polar along the $z$-axis only',
        ],
        correctIndex: 0,
        explanation:
          'A dipolar resonance contributor places a negative charge in the $5$-membered ring (forming a $6\\pi$ cyclopentadienyl anion moiety) and a positive charge in the $7$-membered ring (forming a $6\\pi$ tropylium cation moiety), making the $5$-ring negative and $7$-ring positive.',
      },
      {
        id: 'cob-40',
        category: 'challenger',
        topic: 'Molar Mass of Mono-Amine from Kjeldahl Nitrogen Titration',
        statement:
          'A $0.59\\text{ g}$ sample of a pure volatile organic mono-amine (containing $1\\text{ N}$ atom per molecule) is analyzed by Kjeldahl’s method. The liberated $\\text{NH}_3$ exactly neutralizes $100\\text{ mL}$ of $0.10\\text{ M}\\ \\text{HCl}$. What is the molar mass and molecular formula of the amine?',
        options: [
          '$59\\text{ g mol}^{-1},\\ \\text{C}_3\\text{H}_9\\text{N}$',
          '$45\\text{ g mol}^{-1},\\ \\text{C}_2\\text{H}_7\\text{N}$',
          '$73\\text{ g mol}^{-1},\\ \\text{C}_4\\text{H}_{11}\\text{N}$',
          '$31\\text{ g mol}^{-1},\\ \\text{CH}_5\\text{N}$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{HCl}$ consumed $= 0.100\\text{ L} \\times 0.10\\text{ mol L}^{-1} = 0.010\\text{ mol} = \\text{moles of }\\text{NH}_3 = \\text{moles of mono-amine}$. Thus molar mass $M = \\frac{0.59\\text{ g}}{0.010\\text{ mol}} = 59\\text{ g mol}^{-1}$, matching $\\text{C}_3\\text{H}_9\\text{N}$ ($36 + 9 + 14 = 59$).',
      },
    ],
  },

  'chem-hydrocarbons': {
    chapterLabel: 'Chapter 14',
    title: 'Hydrocarbons — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (18 Conceptual, 12 Numerical, 10 Challengers) covering conformations, preparation, and reactions of alkanes, alkenes, and alkynes, alongside aromaticity, electrophilic aromatic substitution, and carcinogenicity/toxicity of polynuclear hydrocarbons.',
    storageKey: 'imp_q_chem_hydrocarbons_v1',
    questions: [
      {
        id: 'chc-1',
        category: 'conceptual',
        topic: 'Conformations of Ethane & Butane',
        statement:
          'Why is the staggered conformation of ethane ($\\approx 12.5\\text{ kJ mol}^{-1}$ lower in potential energy) more stable than the eclipsed conformation, and which conformation of $n$-butane is the global energy minimum?',
        options: [
          'Maximum separation between $\\text{C}-\\text{H}$ bonding electron pairs plus stabilizing $\\sigma \\to \\sigma^*$ hyperconjugation in staggered ethane; anti-periplanar conformation in $n$-butane',
          'Intramolecular hydrogen bonding in eclipsed ethane; gauche conformation in $n$-butane',
          'Shorter $\\text{C}-\\text{C}$ bond in eclipsed ethane; fully eclipsed in $n$-butane',
          'Smaller dipole moment in gauche $n$-butane than anti $n$-butane',
        ],
        correctIndex: 0,
        explanation:
          'Staggered ethane minimizes torsional repulsion between vicinal $\\text{C}-\\text{H}$ bond pairs and allows stabilizing $\\sigma(\\text{C}-\\text{H}) \\to \\sigma^*(\\text{C}-\\text{H})$ hyperconjugation. For $n$-butane, placing the two bulky $-\\text{CH}_3$ groups at a $180^\\circ$ dihedral angle (anti conformation) minimizes van der Waals steric repulsion.',
      },
      {
        id: 'chc-2',
        category: 'conceptual',
        topic: 'Wurtz Reaction Scope & Kolbe’s Electrolysis pH',
        statement:
          'Which statement correctly characterizes the Wurtz coupling of alkyl halides ($2\\text{R}-\\text{X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}}$) and Kolbe’s electrolysis of aqueous sodium acetate?',
        options: [
          'Wurtz reaction fails cleanly for unsymmetrical alkanes (producing a mixture of three alkanes) and cannot synthesize methane; in Kolbe’s electrolysis of $\\text{CH}_3\\text{COONa}(aq)$, ethane and $\\text{CO}_2$ form at the anode while solution $\\text{pH}$ rises due to $\\text{OH}^-$ formation at the cathode',
          'Wurtz reaction gives methane from $\\text{CH}_3\\text{Cl}$ exclusively; Kolbe’s electrolysis acidifies the solution',
          'Both reactions require concentrated aqueous $\\text{NaOH}$ as solvent',
          'Kolbe’s electrolysis generates $\\text{C}_2\\text{H}_6$ at the cathode and $\\text{H}_2$ at the anode',
        ],
        correctIndex: 0,
        explanation:
          'Using two different halides $\\text{RX}$ and $\\text{R}^\\prime\\text{X}$ in Wurtz coupling produces $\\text{R}-\\text{R}$, $\\text{R}^\\prime-\\text{R}^\\prime$, and $\\text{R}-\\text{R}^\\prime$ (difficult to separate). In Kolbe’s electrolysis, acetate decarboxylates to $\\text{C}_2\\text{H}_6 + 2\\text{CO}_2$ at the anode, while water reduces to $\\text{H}_2 + 2\\text{OH}^-$ at the cathode, raising solution $\\text{pH}$.',
      },
      {
        id: 'chc-3',
        category: 'conceptual',
        topic: 'Free-Radical Halogenation of Alkanes: Reactivity vs Selectivity',
        statement:
          'Which statement correctly explains why free-radical iodination of methane requires an oxidizing agent like $\\text{HIO}_3$ or $\\text{HNO}_3$, whereas bromination shows far greater selectivity ($3^\\circ > 2^\\circ > 1^\\circ$) than chlorination?',
        options: [
          'Iodination is reversible because $\\text{HI}$ reduces $\\text{CH}_3\\text{I}$ back to $\\text{CH}_4$, so $\\text{HIO}_3$ removes $\\text{HI}$; bromination has an endothermic H-abstraction transition state (product-like, sensitive to radical stability)',
          'Iodine reacts explosively in the dark while fluorine is totally unreactive',
          'Chlorination is endothermic in both propagation steps',
          'Bromination selects $1^\\circ$ hydrogens faster than $3^\\circ$ hydrogens due to steric hindrance',
        ],
        correctIndex: 0,
        explanation:
          'In $\\text{CH}_4 + \\text{I}_2 \\rightleftharpoons \\text{CH}_3\\text{I} + \\text{HI}$, the reverse reduction by $\\text{HI}$ is fast, so $\\text{HIO}_3 + 5\\text{HI} \\to 3\\text{I}_2 + 3\\text{H}_2\\text{O}$ drives equilibrium forward. By Hammond’s postulate, endothermic $\\cdot\\text{Br}$ abstraction resembles the incipient radical, giving huge selectivity ($3^\\circ \\gg 2^\\circ \\gg 1^\\circ$).',
      },
      {
        id: 'chc-4',
        category: 'conceptual',
        topic: 'Aromatization (Reforming) of n-Alkanes',
        statement:
          'Heating $n$-hexane or $n$-heptane to $773\\text{ K}$ at $10\\text{–}20\\text{ atm}$ over $\\text{Cr}_2\\text{O}_3$, $\\text{V}_2\\text{O}_5$, or $\\text{Mo}_2\\text{O}_3$ supported on alumina yields predominantly:',
        options: [
          'Benzene (from $n$-hexane) and toluene (from $n$-heptane) via cyclization and dehydrogenation',
          'Cyclohexene and hept-1-ene only without ring closure',
          'Methane and propene by complete steam reforming',
          'Isopentane only via skeletal rearrangement',
        ],
        correctIndex: 0,
        explanation:
          'Catalytic aromatization dehydrogenates and cyclizes $n$-alkanes of $6$ or more carbons into benzene and its alkyl derivatives ($\\text{C}_6\\text{H}_{14} \\to \\text{C}_6\\text{H}_6 + 4\\text{H}_2$).',
      },
      {
        id: 'chc-5',
        category: 'conceptual',
        topic: 'Physical Properties of cis- vs trans-But-2-ene',
        statement:
          'Compare the dipole moment, boiling point, and melting point of $cis$-but-$2$-ene and $trans$-but-$2$-ene.',
        options: [
          '$cis$-But-$2$-ene has higher dipole moment and higher boiling point, whereas $trans$-but-$2$-ene has the higher melting point',
          '$trans$-But-$2$-ene has higher dipole moment, boiling point, and melting point',
          '$cis$-But-$2$-ene has higher melting point due to closer crystal packing',
          'Both isomers have identical dipole moments ($\\mu = 0.33\\text{ D}$) and boiling points',
        ],
        correctIndex: 0,
        explanation:
          'In $cis$-but-2-ene ($\\mu \\approx 0.33\\text{ D}$), bond dipoles add vectorially to raise dipole–dipole attraction and boiling point ($277\\text{ K}$ vs $274\\text{ K}$). The symmetrical $trans$ isomer ($\\mu = 0$) packs much more tightly into a crystal lattice, giving a higher melting point ($168\\text{ K}$ vs $134\\text{ K}$).',
      },
      {
        id: 'chc-6',
        category: 'conceptual',
        topic: 'Kharasch Peroxide Effect Scope (HBr Only)',
        statement:
          'Propene reacts with $\\text{HBr}$ in the presence of benzoyl peroxide to give $1$-bromopropane (anti-Markovnikov addition), whereas under identical peroxide conditions $\\text{HCl}$ and $\\text{HI}$ still yield $2$-chloropropane and $2$-iodopropane (or fail radical addition). Why is the peroxide effect restricted to $\\text{HBr}$?',
        options: [
          'Only for $\\text{HBr}$ are BOTH radical chain propagation steps (addition of $\\text{X}\\cdot$ to alkene and H-abstraction from $\\text{HX}$) exothermic',
          'Peroxides cannot cleave $\\text{HCl}$ or $\\text{HI}$ because only $\\text{Br}^-$ ions exist',
          '$\\text{HCl}$ and $\\text{HI}$ undergo $E2$ elimination with peroxides',
          'Only $\\text{HBr}$ forms a $\\pi$-complex with propene',
        ],
        correctIndex: 0,
        explanation:
          'In radical chain propagation: for $\\text{HCl}$, hydrogen abstraction ($\\text{R}\\cdot + \\text{H}-\\text{Cl} \\to \\text{RH} + \\cdot\\text{Cl}$) is strongly endothermic because the $\\text{H}-\\text{Cl}$ bond is too strong ($431\\text{ kJ mol}^{-1}$); for $\\text{HI}$, addition of $\\cdot\\text{I}$ to the $\\text{C}=\\text{C}$ double bond is endothermic because the $\\text{C}-\\text{I}$ bond is too weak. Only $\\text{HBr}$ has two exothermic propagation steps.',
      },
      {
        id: 'chc-7',
        category: 'conceptual',
        topic: 'Hydroboration-Oxidation vs Acid-Catalyzed Hydration of Alkenes',
        statement:
          'Treating $1$-methylcyclopentene with (i) $\\text{BH}_3/\\text{THF}$ followed by (ii) $\\text{H}_2\\text{O}_2 / \\text{OH}^-$ yields which major product stereospecifically?',
        options: [
          '$trans$-$2$-Methylcyclopentan-$1$-ol (via $syn$ anti-Markovnikov addition of $\\text{H}$ and $\\text{OH}$)',
          '$1$-Methylcyclopentan-$1$-ol (Markovnikov product)',
          '$cis$-$2$-Methylcyclopentan-$1$-ol (via $anti$ addition)',
          'Cyclohexanol via carbocation ring expansion',
        ],
        correctIndex: 0,
        explanation:
          'Hydroboration adds $\\text{H}$ and $\\text{BH}_2$ in a concerted $syn$ fashion with boron at the less substituted carbon ($\\text{C}2$); oxidation by $\\text{H}_2\\text{O}_2/\\text{OH}^-$ replaces $\\text{C}-\\text{B}$ with $\\text{C}-\\text{OH}$ with retention of configuration. Because $\\text{H}$ and $\\text{OH}$ add $syn$ on the same face, the $-\\text{OH}$ and $-\\text{CH}_3$ end up $trans$ to each other!',
      },
      {
        id: 'chc-8',
        category: 'conceptual',
        topic: 'Electrophilic Addition of HBr with Carbocation Rearrangement',
        statement:
          'When $3,3$-dimethylbut-$1$-ene reacts with gaseous $\\text{HBr}$ (no peroxide), which alkyl bromide is formed as the major product?',
        options: [
          '$2$-Bromo-$2,3$-dimethylbutane',
          '$2$-Bromo-$3,3$-dimethylbutane',
          '$1$-Bromo-$3,3$-dimethylbutane',
          '$1$-Bromo-$2,3$-dimethylbutane',
        ],
        correctIndex: 0,
        explanation:
          'Protonation gives the $2^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}-\\overset{+}{\\text{C}}\\text{H}\\text{CH}_3$, which undergoes a rapid $1,2$-methyl shift to the more stable $3^\\circ$ carbocation $(\\text{CH}_3)_2\\overset{+}{\\text{C}}-\\text{CH}(\\text{CH}_3)_2$. Nucleophilic capture by $\\text{Br}^-$ yields $2$-bromo-$2,3$-dimethylbutane as the major product.',
      },
      {
        id: 'chc-9',
        category: 'conceptual',
        topic: 'Terminal Alkyne Acidity & Diagnostic Distinction Tests',
        statement:
          'Which pair of chemical tests cleanly distinguishes but-$1$-yne from but-$2$-yne?',
        options: [
          'Ammoniacal $\\text{AgNO}_3$ (white precipitate of silver alkynide) and ammoniacal $\\text{Cu}_2\\text{Cl}_2$ (red precipitate), both positive for but-$1$-yne and negative for but-$2$-yne',
          '$\\text{Br}_2$ in $\\text{CCl}_4$ and cold alkaline $\\text{KMnO}_4$ (only but-$1$-yne decolourizes them)',
          'Catalytic $\\text{H}_2/\\text{Pt}$ absorption (only but-$2$-yne reacts)',
          'Solubility in hexane',
        ],
        correctIndex: 0,
        explanation:
          'Both but-1-yne and but-2-yne decolourize $\\text{Br}_2/\\text{CCl}_4$ and Baeyer’s $\\text{KMnO}_4$, and both absorb $2\\text{ mol H}_2$. However, only terminal alkynes ($\\text{RC}\\equiv\\text{CH}$) possess an acidic $sp$-$\\text{C}-\\text{H}$ proton that precipitates silver ($\\text{Ag}^+$) and cuprous ($\\text{Cu}^+$) alkynides.',
      },
      {
        id: 'chc-10',
        category: 'conceptual',
        topic: 'Stereoselective Partial Reduction of Alkynes',
        statement:
          'Treating but-$2$-yne separately with (A) $\\text{H}_2$ over Lindlar’s catalyst ($\\text{Pd}/\\text{CaCO}_3$ poisoned with quinoline) and (B) $\\text{Na}$ in liquid $\\text{NH}_3$ yields, respectively:',
        options: [
          '(A) $cis$-But-$2$-ene; (B) $trans$-But-$2$-ene',
          '(A) $trans$-But-$2$-ene; (B) $cis$-But-$2$-ene',
          '(A) Butane; (B) $cis$-But-$2$-ene',
          'Both yield $cis$-but-$2$-ene exclusively',
        ],
        correctIndex: 0,
        explanation:
          'Lindlar’s catalyst performs heterogeneous $syn$-hydrogenation to give the $cis$-alkene, whereas Birch-type dissolving-metal reduction ($\\text{Na}/\\text{NH}_3(l)$) proceeds via a radical anion intermediate that equilibrates to the less sterically hindered $trans$-vinyl radical, yielding the $trans$-alkene.',
      },
      {
        id: 'chc-11',
        category: 'conceptual',
        topic: 'Kucherov Hydration of Alkynes',
        statement:
          'Passing propyne ($\\text{CH}_3\\text{C}\\equiv\\text{CH}$) into warm aqueous $\\text{HgSO}_4/\\text{H}_2\\text{SO}_4$ at $333\\text{ K}$ yields predominantly:',
        options: [
          'Propanone ($\\text{CH}_3\\text{COCH}_3$)',
          'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
          'Propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)',
          'Prop-$2$-en-$1$-ol',
        ],
        correctIndex: 0,
        explanation:
          'Markovnikov addition of water across propyne initially forms the enol $\\text{CH}_3\\text{C(OH)}=\\text{CH}_2$, which tautomerizes to propanone (acetone). Ethyne is the only alkyne whose $\\text{Hg}^{2+}$-catalyzed hydration produces an aldehyde (ethanal).',
      },
      {
        id: 'chc-12',
        category: 'conceptual',
        topic: 'Hückel Criteria for Aromaticity',
        statement:
          'Which molecule or ion is NON-AROMATIC or ANTIAROMATIC (i.e., fails Hückel’s criteria for aromaticity)?',
        options: [
          'Cyclooctatetraene ($\\text{C}_8\\text{H}_8$, $8\\pi$ electrons, tub-shaped)',
          'Pyrrole ($\\text{C}_4\\text{H}_5\\text{N}$, $6\\pi$ electrons including the N lone pair)',
          'Tropylium cation ($\\text{C}_7\\text{H}_7^+$, $6\\pi$ electrons)',
          'Naphthalene ($\\text{C}_{10}\\text{H}_8$, $10\\pi$ electrons)',
        ],
        correctIndex: 0,
        explanation:
          'Cyclooctatetraene possesses $4n = 8\\ \\pi$ electrons ($n = 2$), violating Hückel’s $(4n+2)\\pi$ rule; to avoid antiaromatic destabilization, it adopts a non-planar tub conformation and behaves as a non-aromatic polyene.',
      },
      {
        id: 'chc-13',
        category: 'conceptual',
        topic: 'Electrophilic Aromatic Substitution: Directing & Activating Paradox of Halogens',
        statement:
          'Chlorobenzene reacts with $\\text{HNO}_3/\\text{H}_2\\text{SO}_4$ more slowly than benzene, yet gives predominantly $o$- and $p$-chloronitrobenzene. Why is $-\\text{Cl}$ deactivating yet $ortho/para$-directing?',
        options: [
          'The strong $-I$ inductive pull of electronegative $\\text{Cl}$ lowers overall ring reactivity, whereas its $+R$ lone-pair donation selectively stabilizes the $ortho$ and $para$ arenium ($\\sigma$) intermediates',
          'Chlorine exerts $+I$ donation and $-R$ resonance withdrawal',
          'Meta attack violates the octet rule at carbon',
          'Chlorine reacts first with $\\text{H}_2\\text{SO}_4$ to become $-\\text{Cl}^+$',
        ],
        correctIndex: 0,
        explanation:
          'In halobenzenes, inductive withdrawal ($-I$) controls overall rate (deactivating), while $+R$ $\\pi$-donation from halogen lone pairs stabilizes the carbocation at $o/p$ relative to $m$ (controlling regioselectivity).',
      },
      {
        id: 'chc-14',
        category: 'conceptual',
        topic: 'Friedel-Crafts Acylation vs Alkylation Advantages',
        statement:
          'Which pair correctly states why Friedel-Crafts acylation ($\\text{RCOCl}/\\text{anh. AlCl}_3$) is preferred over Friedel-Crafts alkylation ($\\text{RCl}/\\text{anh. AlCl}_3$) when synthesizing $n$-propylbenzene from benzene?',
        options: [
          'Acylium ions ($\\text{R}-\\text{C}\\equiv\\text{O}^+$) do NOT rearrange and the resulting deactivating acyl group prevents polysubstitution (followed by Clemmensen/Wolff-Kishner reduction to $n$-propylbenzene)',
          'Alkylation stops cleanly after monosubstitution while acylation always polysubstitutes',
          'Benzene with $1$-chloropropane gives pure $n$-propylbenzene directly in $100\\%$ yield',
          'Acylation works smoothly even on nitrobenzene and aniline',
        ],
        correctIndex: 0,
        explanation:
          'Treating benzene with $1$-chloropropane/$\\text{AlCl}_3$ generates a primary carbocation that rearranges via $1,2$-H shift to give isopropylbenzene (cumene) as major product plus polyalkylated byproducts. Acylation via propanoyl chloride avoids rearrangement and poly-substitution, and reducing propiophenone yields pure $n$-propylbenzene.',
      },
      {
        id: 'chc-15',
        category: 'conceptual',
        topic: 'Failure of Friedel-Crafts Reaction on Aniline and Nitrobenzene',
        statement:
          'Why do BOTH nitrobenzene and aniline fail to undergo Friedel-Crafts alkylation or acylation with $\\text{AlCl}_3$?',
        options: [
          'Nitrobenzene is too strongly deactivated by $-\\text{NO}_2$; aniline forms an insoluble Lewis acid-base salt $\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$ in which $-\\text{NH}_2^+\\text{AlCl}_3^-$ strongly deactivates the ring',
          'Both are non-aromatic compounds',
          '$\\text{AlCl}_3$ oxidizes nitrobenzene to aniline',
          'Neither molecule has hydrogens on the benzene ring',
        ],
        correctIndex: 0,
        explanation:
          'Strongly electron-withdrawing $-\\text{NO}_2$ prevents attack on the weak alkylating/acylating electrophile (explaining why nitrobenzene is even used as an inert solvent for Friedel-Crafts!). Aniline acts as a Lewis base and complexes with $\\text{AlCl}_3$, converting activating $-\\text{NH}_2$ into a strongly deactivating positive substituent.',
      },
      {
        id: 'chc-16',
        category: 'conceptual',
        topic: 'Reversibility & Kinetic Isotope Effect in Sulfonation vs Nitration',
        statement:
          'How does aromatic sulfonation (with fuming $\\text{H}_2\\text{SO}_4$) differ mechanistically from aromatic nitration regarding reversibility and primary kinetic isotope effect ($k_{\\text{H}}/k_{\\text{D}}$)?',
        options: [
          'Sulfonation is reversible (desulfonation occurs with superheated steam) and shows a noticeable $k_{\\text{H}}/k_{\\text{D}} > 1$ because $\\text{C}-\\text{H}$ cleavage is partially rate-limiting, whereas nitration is irreversible with $k_{\\text{H}}/k_{\\text{D}} \\approx 1$',
          'Both reactions are completely irreversible and show $k_{\\text{H}}/k_{\\text{D}} = 7$',
          'Nitration uses $\\text{SO}_3$ as electrophile and is freely reversible in dilute acid',
          'Sulfonation never forms a Wheland $\\sigma$-complex intermediate',
        ],
        correctIndex: 0,
        explanation:
          'In nitration, $\\sigma$-complex formation is strictly slow and irreversible ($k_{\\text{H}}/k_{\\text{D}} \\approx 1$). In sulfonation, $-\\text{SO}_3\\text{H}$ is bulky and proton loss has a higher barrier comparable to reverse loss of $\\text{SO}_3$, making the reaction reversible and giving $k_{\\text{H}}/k_{\\text{D}} > 1$.',
      },
      {
        id: 'chc-17',
        category: 'conceptual',
        topic: 'Oxidation & Addition Reactions of Benzene (BHC / Ozone)',
        statement:
          'Treating benzene with excess $\\text{Cl}_2$ under intense UV light ($500\\text{ K}$) without any ferric catalyst produces:',
        options: [
          'Benzene hexachloride (BHC / gammaxane / lindane, $\\text{C}_6\\text{H}_6\\text{Cl}_6$) via free-radical addition',
          'Hexachlorobenzene ($\\text{C}_6\\text{Cl}_6$) via electrophilic substitution',
          'Monochlorobenzene exclusively',
          '1,3,5-Trichlorocyclohexane',
        ],
        correctIndex: 0,
        explanation:
          'In the absence of a Lewis acid catalyst ($\\text{FeCl}_3/\\text{AlCl}_3$) and under UV light, chlorine adds across the three double bonds of benzene via a radical chain mechanism to form $\\text{C}_6\\text{H}_6\\text{Cl}_6$ (BHC), destroying aromaticity.',
      },
      {
        id: 'chc-18',
        category: 'conceptual',
        topic: 'Carcinogenicity and Toxicity of Polynuclear Aromatic Hydrocarbons',
        statement:
          'Which polynuclear hydrocarbons formed during incomplete combustion of organic materials like tobacco, coal, and petroleum are well-known carcinogens that damage DNA via metabolic epoxide-diol formation?',
        options: [
          '$1,2$-Benzanthracene, $3$-methylcholanthrene, and $1,2$-benzpyrene (benzo[a]pyrene)',
          'Methane, ethane, and propane',
          'Cyclohexane, cyclopentane, and methylcyclopentane',
          'Benzene hexachloride and ethanol only',
        ],
        correctIndex: 0,
        explanation:
          'Fused-ring polynuclear hydrocarbons containing more than two benzene rings such as $1,2$-benzanthracene, $3$-methylcholanthrene, $1,2$-benzpyrene, and $1,2,5,6$-dibenzanthracene are potent carcinogens because cellular enzymes oxidize them to reactive diol-epoxides that alkylate DNA.',
      },
      {
        id: 'chc-19',
        category: 'numerical',
        topic: 'Acyclic Alkene Structural & Stereoisomer Count ($C_4H_8$)',
        statement:
          'How many total ACYCLIC alkene isomers (including both constitutional and geometrical $cis/trans$ stereoisomers) exist for the formula $\\text{C}_4\\text{H}_8$?',
        options: [
          '$4$',
          '$3$',
          '$5$',
          '$6$',
        ],
        correctIndex: 0,
        explanation:
          'The acyclic $\\text{C}_4\\text{H}_8$ alkenes are: (1) but-$1$-ene, (2) $cis$-but-$2$-ene, (3) $trans$-but-$2$-ene, and (4) $2$-methylpropene (isobutylene), giving $4$ distinct isomers.',
      },
      {
        id: 'chc-20',
        category: 'numerical',
        topic: 'Complete Catalytic Hydrogenation Stoichiometry',
        statement:
          'How many moles of $\\text{H}_2(g)$ are consumed when $0.5\\text{ mol}$ of hexa-$1,3$-dien-$5$-yne ($\\text{CH}_2=\\text{CH}-\\text{CH}=\\text{CH}-\\text{C}\\equiv\\text{CH}$) undergoes complete catalytic hydrogenation over $\\text{Pt}$?',
        options: [
          '$2.0\\text{ mol}$',
          '$4.0\\text{ mol}$',
          '$1.5\\text{ mol}$',
          '$3.0\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'One molecule contains $2$ $\\text{C}=\\text{C}$ double bonds ($2\\text{ mol H}_2$) and $1$ $\\text{C}\\equiv\\text{C}$ triple bond ($2\\text{ mol H}_2$), requiring $4\\text{ mol H}_2$ per mole of substrate; thus $0.5\\text{ mol}$ consumes $2.0\\text{ mol H}_2$.',
      },
      {
        id: 'chc-21',
        category: 'numerical',
        topic: 'Eudiometry / Hydrocarbon Combustion Stoichiometry',
        statement:
          'A $10\\text{ mL}$ sample of gaseous propene ($\\text{C}_3\\text{H}_6$) is completely burned in excess $\\text{O}_2(g)$ at $400\\text{ K}$ and $1\\text{ bar}$. What volume of $\\text{O}_2$ is consumed and what volume of $\\text{CO}_2(g)$ is formed?',
        options: [
          '$45\\text{ mL }\\text{O}_2$ consumed and $30\\text{ mL }\\text{CO}_2$ formed',
          '$30\\text{ mL }\\text{O}_2$ consumed and $30\\text{ mL }\\text{CO}_2$ formed',
          '$45\\text{ mL }\\text{O}_2$ consumed and $60\\text{ mL }\\text{CO}_2$ formed',
          '$90\\text{ mL }\\text{O}_2$ consumed and $30\\text{ mL }\\text{CO}_2$ formed',
        ],
        correctIndex: 0,
        explanation:
          'From $\\text{C}_3\\text{H}_6(g) + \\frac{9}{2}\\text{O}_2(g) \\to 3\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(g)$, $10\\text{ mL}$ of propene consumes $4.5 \\times 10 = 45\\text{ mL O}_2$ and produces $3 \\times 10 = 30\\text{ mL CO}_2$.',
      },
      {
        id: 'chc-22',
        category: 'numerical',
        topic: 'Alkane Formula from Stoichiometric Combustion O2 Requirement',
        statement:
          'Complete combustion of $1.0\\text{ mol}$ of an acyclic alkane requires exactly $15.5\\text{ mol}$ of $\\text{O}_2(g)$. What is the molecular formula of the alkane?',
        options: [
          '$\\text{C}_{10}\\text{H}_{22}$',
          '$\\text{C}_9\\text{H}_{20}$',
          '$\\text{C}_{11}\\text{H}_{24}$',
          '$\\text{C}_{10}\\text{H}_{20}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{C}_n\\text{H}_{2n+2} + \\dfrac{3n+1}{2}\\text{O}_2 \\to n\\text{CO}_2 + (n+1)\\text{H}_2\\text{O}$',
        explanation:
          'Setting $\\frac{3n + 1}{2} = 15.5$ gives $3n + 1 = 31 \\implies n = 10$, corresponding to decane ($\\text{C}_{10}\\text{H}_{22}$).',
      },
      {
        id: 'chc-23',
        category: 'numerical',
        topic: 'Constitutional vs Stereoisomers on Monochlorination of Isopentane',
        statement:
          'How many constitutional (structural) monochloro derivatives are formed upon light-induced free-radical monochlorination of $2$-methylbutane (isopentane), and how many total fractions are obtained after fractional distillation (counting enantiomeric pairs as single fractions)?',
        options: [
          '$4$ constitutional isomers ($4$ fractions)',
          '$5$ constitutional isomers ($5$ fractions)',
          '$3$ constitutional isomers ($3$ fractions)',
          '$6$ constitutional isomers ($6$ fractions)',
        ],
        correctIndex: 0,
        explanation:
          '$2$-Methylbutane ($\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3$) has $4$ non-equivalent sets of hydrogens, giving $4$ constitutional isomers: $1$-chloro-$2$-methylbutane ($\\pm$ enantiomeric pair), $2$-chloro-$2$-methylbutane (achiral), $2$-chloro-$3$-methylbutane ($\\pm$ enantiomeric pair), and $1$-chloro-$3$-methylbutane (achiral). Enantiomers have identical boiling points, so fractional distillation separates $4$ fractions.',
      },
      {
        id: 'chc-24',
        category: 'numerical',
        topic: 'Relative Yield in Free-Radical Chlorination of Propane',
        statement:
          'At $298\\text{ K}$, the relative reactivity per $\\text{C}-\\text{H}$ bond toward chlorine radicals ($\\cdot\\text{Cl}$) in propane is $k_{2^\\circ}/k_{1^\\circ} = 3.8$. What approximate percentage of the monochlorinated product mixture is $2$-chloropropane?',
        options: [
          '$55.9\\%$',
          '$25.0\\%$',
          '$79.2\\%$',
          '$44.1\\%$',
        ],
        correctIndex: 0,
        explanation:
          'Propane has $6$ primary hydrogens ($6 \\times 1.0 = 6.0$) and $2$ secondary hydrogens ($2 \\times 3.8 = 7.6$). Thus $\\%(\\text{2-chloropropane}) = \\frac{7.6}{6.0 + 7.6} \\times 100 = \\frac{7.6}{13.6} \\times 100 \\approx 55.9\\%$.',
      },
      {
        id: 'chc-25',
        category: 'numerical',
        topic: 'Benzene Resonance Energy from Enthalpies of Hydrogenation',
        statement:
          'The standard enthalpy of hydrogenation of cyclohexene ($\\text{C}_6\\text{H}_{10} + \\text{H}_2 \\to \\text{C}_6\\text{H}_{12}$) is $-119.5\\text{ kJ mol}^{-1}$, while that of benzene ($\\text{C}_6\\text{H}_6 + 3\\text{H}_2 \\to \\text{C}_6\\text{H}_{12}$) is $-208.0\\text{ kJ mol}^{-1}$. What is the resonance stabilization energy of benzene?',
        options: [
          '$150.5\\text{ kJ mol}^{-1}$',
          '$88.5\\text{ kJ mol}^{-1}$',
          '$358.5\\text{ kJ mol}^{-1}$',
          '$119.5\\text{ kJ mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Hypothetical localized $1,3,5$-cyclohexatriene would release $3 \\times 119.5 = 358.5\\text{ kJ mol}^{-1}$. Benzene actually releases only $208.0\\text{ kJ mol}^{-1}$, so its resonance energy is $358.5 - 208.0 = 150.5\\text{ kJ mol}^{-1}$.',
      },
      {
        id: 'chc-26',
        category: 'numerical',
        topic: 'STP Gas Volume from Acidic Alkyne + Grignard Reagent',
        statement:
          'Treating $1.0\\text{ mol}$ of propyne ($\\text{CH}_3\\text{C}\\equiv\\text{CH}$) with excess $\\text{CH}_3\\text{MgBr}$ in dry ether liberates how many moles of methane ($\\text{CH}_4$), and what is its STP volume ($1\\text{ mol} = 22.4\\text{ L}$)?',
        options: [
          '$1.0\\text{ mol}\\ (22.4\\text{ L})$',
          '$2.0\\text{ mol}\\ (44.8\\text{ L})$',
          '$0.5\\text{ mol}\\ (11.2\\text{ L})$',
          '$0\\text{ mol}\\ (0\\text{ L})$',
        ],
        correctIndex: 0,
        explanation:
          'Propyne has $1$ acidic terminal alkyne hydrogen ($\\text{CH}_3\\text{C}\\equiv\\text{CH} + \\text{CH}_3\\text{MgBr} \\to \\text{CH}_3\\text{C}\\equiv\\text{CMgBr} + \\text{CH}_4\\uparrow$), producing $1.0\\text{ mol}$ ($22.4\\text{ L}$) of methane.',
      },
      {
        id: 'chc-27',
        category: 'numerical',
        topic: 'Structure Elucidation via Reductive Ozonolysis Product Molar Ratio',
        statement:
          'Reductive ozonolysis ($\\text{O}_3$, then $\\text{Zn}/\\text{H}_2\\text{O}$) of $1.0\\text{ mol}$ of an acyclic hydrocarbon $\\text{X}$ ($\\text{C}_6\\text{H}_{10}$) produces $1.0\\text{ mol}$ of methanal ($\\text{HCHO}$), $1.0\\text{ mol}$ of glyoxal ($\\text{OHC}-\\text{CHO}$), and $1.0\\text{ mol}$ of propanone ($\\text{CH}_3\\text{COCH}_3$). Identify $\\text{X}$.',
        options: [
          '$4$-Methylpenta-$1,3$-diene',
          '$2$-Methylpenta-$1,3$-diene',
          'Hexa-$1,4$-diene',
          '$2,3$-Dimethylbuta-$1,3$-diene',
        ],
        correctIndex: 0,
        explanation:
          'Reconnecting the carbonyl oxygens in order $\\text{H}_2\\text{C}=\\text{O} + \\text{O}=\\text{CH}-\\text{CH}=\\text{O} + \\text{O}=\\text{C(CH}_3)_2$ yields $\\text{H}_2\\text{C}=\\text{CH}-\\text{CH}=\\text{C(CH}_3)_2$, whose IUPAC name (numbering from the terminal alkene) is $4$-methylpenta-$1,3$-diene.',
      },
      {
        id: 'chc-28',
        category: 'numerical',
        topic: 'Counting $\\sigma$, $\\pi$ Bonds and $sp^2$ Carbons in Aromatic Hydrocarbon',
        statement:
          'How many $\\sigma$ bonds, $\\pi$ bonds, and $sp^2$ carbons are present in one molecule of styrene ($\\text{C}_6\\text{H}_5-\\text{CH}=\\text{CH}_2$)?',
        options: [
          '$16\\ \\sigma,\\ 4\\ \\pi,\\ 8\\ sp^2\\text{ carbons}$',
          '$15\\ \\sigma,\\ 4\\ \\pi,\\ 6\\ sp^2\\text{ carbons}$',
          '$16\\ \\sigma,\\ 3\\ \\pi,\\ 8\\ sp^2\\text{ carbons}$',
          '$8\\ \\sigma,\\ 4\\ \\pi,\\ 8\\ sp^2\\text{ carbons}$',
        ],
        correctIndex: 0,
        explanation:
          'Styrene ($\\text{C}_8\\text{H}_8$) has $6$ ring carbons $+ 2$ vinyl carbons $= 8\\ sp^2$ carbons. Single $\\text{C}-\\text{H}$ bonds $= 8\\ \\sigma$; $\\text{C}-\\text{C}$ ring/chain skeleton $= 8\\ \\sigma$ ($6$ ring $+ 1$ phenyl-vinyl $+ 1$ $\\text{C}=\\text{C}$ $\\sigma$), giving $16\\ \\sigma$ and $4\\ \\pi$ bonds.',
      },
      {
        id: 'chc-29',
        category: 'numerical',
        topic: 'Number of Benzenoid Structural Isomers of Formula $C_8H_{10}$',
        statement:
          'How many constitutional benzenoid aromatic isomers have the molecular formula $\\text{C}_8\\text{H}_{10}$?',
        options: [
          '$4$',
          '$3$',
          '$5$',
          '$2$',
        ],
        correctIndex: 0,
        explanation:
          'The $4$ aromatic isomers of $\\text{C}_8\\text{H}_{10}$ are ethylbenzene, $o$-xylene ($1,2$-dimethylbenzene), $m$-xylene ($1,3$-dimethylbenzene), and $p$-xylene ($1,4$-dimethylbenzene).',
      },
      {
        id: 'chc-30',
        category: 'numerical',
        topic: 'Kolbe’s Electrolysis Gas Molar Ratio',
        statement:
          'During Kolbe’s electrolysis of concentrated aqueous $\\text{CH}_3\\text{COONa}$, what is the molar ratio $\\text{C}_2\\text{H}_6 : \\text{CO}_2 : \\text{H}_2$ of the total gases evolved across both electrodes?',
        options: [
          '$1 : 2 : 1$',
          '$1 : 1 : 1$',
          '$2 : 2 : 1$',
          '$1 : 2 : 2$',
        ],
        correctIndex: 0,
        keyFormula: '$2\\text{CH}_3\\text{COONa} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{electrolysis}} \\text{C}_2\\text{H}_6 + 2\\text{CO}_2 + \\text{H}_2 + 2\\text{NaOH}$',
        explanation:
          'From the balanced overall equation, $1\\text{ mol }\\text{C}_2\\text{H}_6$ and $2\\text{ mol }\\text{CO}_2$ evolve at the anode while $1\\text{ mol }\\text{H}_2$ evolves at the cathode, giving $1 : 2 : 1$.',
      },
      {
        id: 'chc-31',
        category: 'challenger',
        topic: 'Ozonolysis Evidence for Kekulé Resonance in ortho-Xylene',
        statement:
          'When $ortho$-xylene ($1,2$-dimethylbenzene) undergoes complete reductive ozonolysis ($\\text{O}_3$, then $\\text{Zn}/\\text{H}_2\\text{O}$), glyoxal ($\\text{OHC}-\\text{CHO}$), methylglyoxal ($\\text{CH}_3\\text{COCHO}$), and dimethylglyoxal ($\\text{CH}_3\\text{COCOCH}_3$) are obtained. Assuming equal contribution from both Kekulé resonance structures, what is their molar ratio ($\\text{glyoxal} : \\text{methylglyoxal} : \\text{dimethylglyoxal}$)?',
        options: [
          '$3 : 2 : 1$',
          '$1 : 2 : 1$',
          '$2 : 2 : 1$',
          '$2 : 1 : 1$',
        ],
        correctIndex: 0,
        explanation:
          'Kekulé form I (double bond between $\\text{C}1=\\text{C}2$) cleaves into $1$ dimethylglyoxal $+$ $2$ glyoxal. Kekulé form II (single bond between $\\text{C}1-\\text{C}2$) cleaves into $2$ methylglyoxal $+$ $1$ glyoxal. Summing $1:1$ gives $3\\text{ glyoxal} : 2\\text{ methylglyoxal} : 1\\text{ dimethylglyoxal}$.',
      },
      {
        id: 'chc-32',
        category: 'challenger',
        topic: 'Relative Rates of Electrophilic Nitration (KIE & Substituent Competition)',
        statement:
          'Arrange the following aromatic compounds in DECREASING order of reactivity toward electrophilic nitration ($\\text{HNO}_3/\\text{H}_2\\text{SO}_4$): (I) Toluene, (II) Benzene, (III) Chlorobenzene, (IV) Nitrobenzene, (V) Anisole.',
        options: [
          '$\\text{V} > \\text{I} > \\text{II} > \\text{III} > \\text{IV}$',
          '$\\text{I} > \\text{V} > \\text{II} > \\text{III} > \\text{IV}$',
          '$\\text{V} > \\text{II} > \\text{I} > \\text{IV} > \\text{III}$',
          '$\\text{V} > \\text{I} > \\text{III} > \\text{II} > \\text{IV}$',
        ],
        correctIndex: 0,
        explanation:
          'Anisole ($-\\text{OCH}_3$, strong $+R$) is strongly activating; toluene ($-\\text{CH}_3$, $+I$/hyperconjugation) is moderately activating; benzene is the baseline; chlorobenzene ($-I > +R$) is weakly deactivating; nitrobenzene ($-R, -I$) is strongly deactivating.',
      },
      {
        id: 'chc-33',
        category: 'challenger',
        topic: 'Bromination Stereochemistry: Bromonium Ion Ring Opening ($cis$ vs $trans$)',
        statement:
          'Addition of $\\text{Br}_2$ in $\\text{CCl}_4$ to $trans$-but-$2$-ene proceeds via an $anti$-addition cyclic bromonium ion intermediate. Which stereoisomer(s) of $2,3$-dibromobutane form?',
        options: [
          'Exclusively the achiral $meso$-$2,3$-dibromobutane',
          'A racemic $(\\pm)$ mixture of $(2R,3R)$- and $(2S,3S)$-$2,3$-dibromobutane',
          'Equal amounts of $meso$ and $(\\pm)$-racemic $2,3$-dibromobutane',
          '$cis$-addition giving $(2R,3R)$-$2,3$-dibromobutane only',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{Br}_2$ adds strictly $anti$ across a $trans$ alkene ($trans + anti \\to meso$), both $(R,S)$ and $(S,R)$ ring-openings generate the internal symmetry plane of $meso$-$2,3$-dibromobutane (whereas $cis$-but-2-ene $+ \\text{Br}_2 \\to (\\pm)$ racemic mixture).',
      },
      {
        id: 'chc-34',
        category: 'challenger',
        topic: 'Kinetic vs Thermodynamic Addition of HBr to 1,3-Butadiene',
        statement:
          'When $1\\text{ mol}$ of $\\text{HBr}$ adds to buta-$1,3$-diene at $-80^\\circ\\text{C}$ (kinetic control) versus $+40^\\circ\\text{C}$ (thermodynamic control), which major isomers predominate?',
        options: [
          '$3$-Bromobut-$1$-ene ($1,2$-adduct) at $-80^\\circ\\text{C}$; $1$-bromobut-$2$-ene ($1,4$-adduct) at $+40^\\circ\\text{C}$',
          '$1$-Bromobut-$2$-ene at $-80^\\circ\\text{C}$; $3$-bromobut-$1$-ene at $+40^\\circ\\text{C}$',
          '$4$-Bromobut-$1$-ene at both temperatures',
          'Exclusively $1,4$-dibromobutane at $+40^\\circ\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          'Protonation at C1 gives a resonance-stabilized allylic cation. At $-80^\\circ\\text{C}$, the transition state leading to $3$-bromobut-$1$-ene ($1,2$-addition, secondary-like carbon proximity) has lower activation energy (kinetic product); at $+40^\\circ\\text{C}$, equilibrium favours the more substituted, more stable internal alkene $1$-bromobut-$2$-ene ($1,4$-adduct, thermodynamic product).',
      },
      {
        id: 'chc-35',
        category: 'challenger',
        topic: 'Ipso / Directing Competition in Disubstituted Benzene Derivatives',
        statement:
          'Upon mononitration of $4$-methylacetanilide ($p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NHCOCH}_3$) with $\\text{HNO}_3/\\text{H}_2\\text{SO}_4$, at which ring position does the nitro group enter predominantly?',
        options: [
          'Ortho to the $-\\text{NHCOCH}_3$ group ($2$-nitro-$4$-methylacetanilide)',
          'Ortho to the $-\\text{CH}_3$ group ($3$-nitro-$4$-methylacetanilide)',
          'Meta to both groups equally',
          'Ipso replacement of $-\\text{CH}_3$ exclusively',
        ],
        correctIndex: 0,
        explanation:
          '$-\\text{NHCOCH}_3$ is a much stronger $o/p$-activating resonance donor ($+R$) than $-\\text{CH}_3$ ($+I$/hyperconjugation). Because its para position is blocked by methyl, substitution occurs predominantly ortho to $-\\text{NHCOCH}_3$.',
      },
      {
        id: 'chc-36',
        category: 'challenger',
        topic: 'Diels-Alder vs Radical Polymerization / Alkene Isomer Stability',
        statement:
          'Which of the following isomeric hexenes releases the LEAST heat upon complete catalytic hydrogenation ($\\Delta H_{\\text{hyd}}$ least negative), indicating the highest intrinsic thermodynamic stability?',
        options: [
          '$2,3$-Dimethylbut-$2$-ene (tetrasubstituted alkene)',
          'Hex-$1$-ene (monosubstituted alkene)',
          '$cis$-Hex-$3$-ene (disubstituted $cis$ alkene)',
          '$2$-Methylpent-$2$-ene (trisubstituted alkene)',
        ],
        correctIndex: 0,
        explanation:
          'All acyclic $\\text{C}_6\\text{H}_{12}$ alkenes hydrogenate to the same product ($n$-hexane) or skeleton; wait: $2,3$-dimethylbut-2-ene hydrogenates to $2,3$-dimethylbutane, and more importantly, increasing alkyl substitution ($4 > 3 > 2 > 1$) gives maximum hyperconjugative stabilization ($12$ $\\alpha$-H atoms in $2,3$-dimethylbut-2-ene!), yielding the lowest magnitude heat of hydrogenation.',
      },
      {
        id: 'chc-37',
        category: 'challenger',
        topic: 'Alkyne Metathesis / Lindlar vs Birch + Bromination Sequence',
        statement:
          'Consider the reaction sequence starting from but-$2$-yne: $\\text{CH}_3\\text{C}\\equiv\\text{CCH}_3 \\xrightarrow{\\text{Na / liq. NH}_3} \\text{A} \\xrightarrow{\\text{Br}_2/\\text{CCl}_4} \\text{B}$. Identify $\\text{A}$ and $\\text{B}$ accurately.',
        options: [
          '$\\text{A}$ = $trans$-but-$2$-ene; $\\text{B}$ = $meso$-$2,3$-dibromobutane',
          '$\\text{A}$ = $cis$-but-$2$-ene; $\\text{B}$ = $(\\pm)$-$2,3$-dibromobutane',
          '$\\text{A}$ = $trans$-but-$2$-ene; $\\text{B}$ = $(\\pm)$-$2,3$-dibromobutane',
          '$\\text{A}$ = butane; $\\text{B}$ = $1,2$-dibromobutane',
        ],
        correctIndex: 0,
        explanation:
          'Sodium in liquid ammonia performs $anti$-reduction of but-2-yne to $trans$-but-2-ene ($\\text{A}$). Subsequent $anti$-bromination of $trans$-but-2-ene yields exclusively $meso$-$2,3$-dibromobutane ($\\text{B}$).',
      },
      {
        id: 'chc-38',
        category: 'challenger',
        topic: 'Cyclic Aromatic Ions: Cycloheptatriene Bromination Anomaly',
        statement:
          'Unlike normal covalent allylic bromides, $5$-bromocyclopenta-$1,3$-diene is thermally unstable while tropylium bromide ($\\text{C}_7\\text{H}_7\\text{Br}$) is a high-melting ionic solid soluble in water that precipitates $\\text{AgBr}$ instantly with aqueous $\\text{AgNO}_3$. Why?',
        options: [
          'Tropylium bromide exists as an ionic salt $[\\text{C}_7\\text{H}_7]^+\\text{Br}^-$ because the planar $6\\pi$-electron tropylium cation is Hückel aromatic',
          'Bromine is covalently bonded to $\\text{C}7$ via an $sp$-hybrid orbital',
          'Tropylium cation has $8\\pi$ electrons and is antiaromatic',
          'Water hydrolyzes every $\\text{C}-\\text{Br}$ bond instantaneously',
        ],
        correctIndex: 0,
        explanation:
          'Ionization of cycloheptatrienyl bromide produces the $6\\pi$-electron ($n=1$) planar aromatic tropylium cation $[\\text{C}_7\\text{H}_7]^+$ and free $\\text{Br}^-$ ions, explaining its salt-like melting point and immediate $\\text{AgBr}$ precipitation.',
      },
      {
        id: 'chc-39',
        category: 'challenger',
        topic: 'Friedel-Crafts Rearrangement of Neopentyl / n-Butyl Halide',
        statement:
          'Treating excess benzene with $1$-chlorobutane and anhydrous $\\text{AlCl}_3$ produces which aromatic compound as the MAJOR product?',
        options: [
          '$sec$-Butylbenzene ($2$-phenylbutane)',
          '$n$-Butylbenzene ($1$-phenylbutane)',
          '$tert$-Butylbenzene',
          'Isobutylbenzene',
        ],
        correctIndex: 0,
        explanation:
          'The incipient $1^\\circ$ $n$-butyl carbocation rearranges swiftly via a $1,2$-hydride shift to the more stable $2^\\circ$ $sec$-butyl carbocation before electrophilic attack on benzene, yielding $sec$-butylbenzene predominantly.',
      },
      {
        id: 'chc-40',
        category: 'challenger',
        topic: 'Conjugated Diene vs Isolated Diene Aromatic Synthesis via Red-Hot Iron / Trimers',
        statement:
          'When propyne ($\\text{CH}_3\\text{C}\\equiv\\text{CH}$) is passed through a red-hot iron tube at $873\\text{ K}$, cyclic trimerization forms symmetrically substituted benzene derivative $\\text{X}$. How many distinct monochloro ring-substituted products can $\\text{X}$ yield with $\\text{Cl}_2/\\text{FeCl}_3$?',
        options: [
          '$1$ ($1,3,5$-trimethylbenzene, mesitylene, has $3$ equivalent ring positions)',
          '$3$ ($1,2,4$-trimethylbenzene has $3$ distinct ring hydrogens)',
          '$2$ ($1,2,3$-trimethylbenzene has $2$ distinct ring hydrogens)',
          '$4$',
        ],
        correctIndex: 0,
        explanation:
          'Head-to-tail trimerization of propyne yields $1,3,5$-trimethylbenzene (mesitylene), in which all $3$ unsubstituted aromatic ring carbons ($\\text{C}2, \\text{C}4, \\text{C}6$) are equivalent by $D_{3h}$ symmetry, giving only $1$ ring-monochloro product.',
      },
    ],
  },

  'chem-haloalkanes': {
    chapterLabel: 'Chapter 15',
    title: 'Haloalkanes & Haloarenes — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (18 Conceptual, 12 Numerical, 10 Challengers) covering classification, C–X bond polarity, preparation and Finkelstein/Swarts exchanges, SN1/SN2 and E1/E2 mechanisms, Grignard chemistry, haloarene SNAr, and polyhalogen compounds.',
    storageKey: 'imp_q_chem_haloalkanes_v1',
    questions: [
      {
        id: 'chal-1',
        category: 'conceptual',
        topic: 'Classification: Allylic vs Vinylic vs Benzylic Halides',
        statement:
          'Identify the correct classification of $\\text{CH}_2=\\text{CH}-\\text{CH}_2\\text{Br}$ and $\\text{CH}_2=\\text{CH}-\\text{Br}$, respectively.',
        options: [
          'Allylic halide ($\\text{Br}$ on $sp^3$ carbon next to $\\text{C}=\\text{C}$) and Vinylic halide ($\\text{Br}$ directly on $sp^2$ carbon of $\\text{C}=\\text{C}$)',
          'Vinylic halide and Allylic halide',
          'Benzylic halide and Aryl halide',
          'Vicinal dihalide and Geminal dihalide',
        ],
        correctIndex: 0,
        explanation:
          'In an allylic halide, the halogen is attached to an $sp^3$ carbon adjacent to a $\\text{C}=\\text{C}$ double bond ($\\text{CH}_2=\\text{CH}-\\text{CH}_2\\text{X}$), whereas in a vinylic halide it is bonded directly to an $sp^2$ carbon of the double bond.',
      },
      {
        id: 'chal-2',
        category: 'conceptual',
        topic: 'Dipole Moment Anomaly in Methyl Halides ($CH_3Cl$ vs $CH_3F$)',
        statement:
          'Although fluorine is more electronegative than chlorine, what is the TRUE decreasing order of dipole moments ($\\mu$) among the halomethanes?',
        options: [
          '$\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}$',
          '$\\text{CH}_3\\text{F} > \\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}$',
          '$\\text{CH}_3\\text{I} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F}$',
          '$\\text{CH}_3\\text{Br} > \\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F} > \\text{CH}_3\\text{I}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\mu = q \\times d$',
        explanation:
          'Because the $\\text{C}-\\text{Cl}$ bond length ($178\\text{ pm}$) is much larger than the $\\text{C}-\\text{F}$ bond length ($139\\text{ pm}$), the product $\\mu = qd$ is slightly larger for $\\text{CH}_3\\text{Cl}$ ($1.86\\text{ D}$) than for $\\text{CH}_3\\text{F}$ ($1.85\\text{ D}$), followed by $\\text{CH}_3\\text{Br}$ ($1.83\\text{ D}$) and $\\text{CH}_3\\text{I}$ ($1.64\\text{ D}$).',
      },
      {
        id: 'chal-3',
        category: 'conceptual',
        topic: 'Darzens Method ($\\text{SOCl}_2$) for Preparing Alkyl Chlorides',
        statement:
          'Why is thionyl chloride ($\\text{SOCl}_2$) preferred over $\\text{PCl}_5$ or $\\text{HCl}/\\text{ZnCl}_2$ for converting an alcohol $\\text{ROH}$ into pure chloroalkane $\\text{RCl}$?',
        options: [
          'Both byproducts ($\\text{SO}_2$ and $\\text{HCl}$) are gases that escape spontaneously, leaving pure $\\text{RCl}$ easy to isolate',
          '$\\text{SOCl}_2$ always gives carbocation rearrangement without stereochemical control',
          '$\\text{SOCl}_2$ converts alcohols directly into alkyl fluorides',
          'The reaction proceeds exclusively via free radicals in boiling water',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{ROH} + \\text{SOCl}_2 \\to \\text{RCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$',
        explanation:
          'In $\\text{ROH} + \\text{SOCl}_2 \\to \\text{RCl} + \\text{SO}_2(g) + \\text{HCl}(g)$, the gaseous byproducts escape cleanly without contaminating the liquid/solid haloalkane.',
      },
      {
        id: 'chal-4',
        category: 'conceptual',
        topic: 'Finkelstein and Swarts Halogen Exchange Reactions',
        statement:
          'How does the Finkelstein reaction drive the conversion of $\\text{R}-\\text{Cl}$ or $\\text{R}-\\text{Br}$ to $\\text{R}-\\text{I}$ using $\\text{NaI}$ in dry acetone, and which reagent system is used in the Swarts reaction for $\\text{R}-\\text{F}$ synthesis?',
        options: [
          'Dry acetone precipitates insoluble $\\text{NaCl}$/$\\text{NaBr}$ while keeping $\\text{NaI}$ dissolved (Le Chatelier’s principle); Swarts uses metallic fluorides such as $\\text{AgF}$, $\\text{Hg}_2\\text{F}_2$, $\\text{CoF}_2$, or $\\text{SbF}_3$',
          'Dry acetone precipitates $\\text{NaI}$ while $\\text{NaCl}$ remains dissolved; Swarts uses $\\text{HF}/\\text{H}_2\\text{O}$',
          'Finkelstein gives $\\text{R}-\\text{F}$ via $\\text{KF}$; Swarts gives $\\text{R}-\\text{I}$ via $\\text{AgI}$',
          'Both require aqueous $\\text{H}_2\\text{SO}_4$ as catalyst',
        ],
        correctIndex: 0,
        explanation:
          'In dry acetone, $\\text{NaI}$ is soluble whereas $\\text{NaCl}$ and $\\text{NaBr}$ are virtually insoluble and precipitate out, shifting equilibrium quantitatively toward $\\text{RI}$. Alkyl fluorides cannot be cleanly made by Finkelstein and instead require heavy-metal fluorides ($\\text{AgF}, \\text{Hg}_2\\text{F}_2, \\text{SbF}_3$) in the Swarts reaction.',
      },
      {
        id: 'chal-5',
        category: 'conceptual',
        topic: 'Boiling Point & Melting Point Trends in Haloalkanes and Dichlorobenzenes',
        statement:
          'Which statement accurately explains the melting-point comparison among $ortho$-, $meta$-, and $para$-dichlorobenzene?',
        options: [
          '$para$-Dichlorobenzene has a substantially higher melting point than $ortho$ and $meta$ isomers because its molecular symmetry permits tighter packing in the crystal lattice',
          '$ortho$-Dichlorobenzene has the highest melting point because it has the largest dipole moment',
          'All three isomers have identical melting points because their molar masses are identical',
          '$meta$-Dichlorobenzene has the highest melting point due to hydrogen bonding',
        ],
        correctIndex: 0,
        explanation:
          'While $o$-, $m$-, and $p$-dichlorobenzene have nearly similar boiling points ($453, 446, 448\\text{ K}$), the linear $C_{2h}$ symmetry of $p$-dichlorobenzene packs far more efficiently in the solid state, elevating its melting point ($323\\text{ K}$) well above $o$- ($256\\text{ K}$) and $m$-dichlorobenzene ($249\\text{ K}$).',
      },
      {
        id: 'chal-6',
        category: 'conceptual',
        topic: 'SN1 vs SN2 Reactivity Orders and Allylic/Benzylic Enhancement',
        statement:
          'Compare the reactivity orders of alkyl substrates in $\\text{S}_\\text{N}2$ versus $\\text{S}_\\text{N}1$ substitution, and explain why allyl bromide ($\\text{CH}_2=\\text{CH}-\\text{CH}_2\\text{Br}$) and benzyl bromide ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$) react rapidly under $\\text{S}_\\text{N}1$ conditions despite being primary halides.',
        options: [
          '$\\text{S}_\\text{N}2$: $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$; $\\text{S}_\\text{N}1$: $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$; allylic and benzylic cations are strongly stabilized by resonance delocalization',
          '$\\text{S}_\\text{N}2$: $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$; allylic halides form $sp$ vinyl cations',
          'Both mechanisms share the order $3^\\circ > 2^\\circ > 1^\\circ$',
          'Allyl bromide undergoes zero $\\text{S}_\\text{N}1$ reaction due to inductive withdrawal',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{S}_\\text{N}2$ requires backside nucleophilic approach (blocked by steric crowding $\\implies 1^\\circ > 2^\\circ > 3^\\circ$). $\\text{S}_\\text{N}1$ rate depends on carbocation stability ($3^\\circ > 2^\\circ > 1^\\circ$). Although $1^\\circ$, allyl and benzyl halides ionize rapidly because their carbocations are resonance-delocalized (comparable to $3^\\circ$ stability).',
      },
      {
        id: 'chal-7',
        category: 'conceptual',
        topic: 'Stereochemical Outcome: Inversion ($\\text{S}_\\text{N}2$) vs Racemization ($\\text{S}_\\text{N}1$)',
        statement:
          'When optically pure $(R)$-$2$-bromooctane undergoes nucleophilic substitution with $\\text{OH}^-$ under strictly $\\text{S}_\\text{N}2$ conditions (low concentration of $\\text{H}_2\\text{O}$ in DMSO) versus strictly $\\text{S}_\\text{N}1$ solvolysis conditions, what are the expected stereochemical outcomes?',
        options: [
          '$\\text{S}_\\text{N}2$ gives complete inversion of configuration to $(S)$-octan-$2$-ol; $\\text{S}_\\text{N}1$ gives predominantly racemization (often with slight net inversion due to ion-pair shielding)',
          '$\\text{S}_\\text{N}2$ gives complete retention; $\\text{S}_\\text{N}1$ gives $100\\%$ inversion',
          'Both give $100\\%$ racemic $(\\pm)$-octan-$2$-ol',
          '$\\text{S}_\\text{N}2$ retains configuration while $\\text{S}_\\text{N}1$ yields oct-$1$-ene only',
        ],
        correctIndex: 0,
        explanation:
          'Backside attack in $\\text{S}_\\text{N}2$ flips the umbrella at the stereocenter (Walden inversion). In $\\text{S}_\\text{N}1$, the planar $sp^2$ carbocation is attacked from both faces, producing a racemic mixture (with minor excess inversion if the departing anion shields the front face briefly).',
      },
      {
        id: 'chal-8',
        category: 'conceptual',
        topic: 'Ambident Nucleophiles: KCN vs AgCN and KNO2 vs AgNO2',
        statement:
          'Why does bromoethane react with alcoholic $\\text{KCN}$ to give propanenitrile ($\\text{CH}_3\\text{CH}_2\\text{CN}$), whereas with $\\text{AgCN}$ it gives ethyl isocyanide ($\\text{CH}_3\\text{CH}_2\\text{NC}$)?',
        options: [
          '$\\text{KCN}$ is predominantly ionic, making the softer, more nucleophilic carbon atom of free $\\text{CN}^-$ attack; $\\text{AgCN}$ is mainly covalent, leaving only the nitrogen lone pair free to attack',
          '$\\text{AgCN}$ reduces bromoethane to ethane first',
          '$\\text{KCN}$ attacks via $\\text{N}$ and $\\text{AgCN}$ attacks via $\\text{C}$',
          'Nitrogen is always more nucleophilic than carbon in free $\\text{CN}^-$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{CN}^-$ is an ambident nucleophile. Ionic $\\text{KCN}$ supplies free $\\text{CN}^-$ where the negative carbon forms the stronger $\\text{C}-\\text{C}$ bond (nitrile). Covalent $\\text{Ag}-\\text{C}\\equiv\\text{N}$ blocks carbon coordination, forcing nitrogen’s lone pair to attack and form the isocyanide.',
      },
      {
        id: 'chal-9',
        category: 'conceptual',
        topic: 'Solvent Effect in SN1 vs SN2: Polar Protic vs Polar Aprotic',
        statement:
          'Why does switching solvent from methanol (polar protic) to DMSO or DMF (polar aprotic) accelerate an $\\text{S}_\\text{N}2$ reaction of $\\text{CH}_3\\text{Br} + \\text{Cl}^-$ by several orders of magnitude?',
        options: [
          'Polar aprotic solvents solvate cations well via negative oxygen dipoles without hydrogen-bonding to the anionic nucleophile $\\text{Cl}^-$, leaving $\\text{Cl}^-$ “naked” and far more reactive',
          'DMSO converts the reaction into an $\\text{S}_\\text{N}1$ carbocation pathway',
          'Methanol precipitates $\\text{CH}_3\\text{Br}$ as a solid',
          'DMSO forms strong hydrogen bonds specifically around $\\text{Cl}^-$',
        ],
        correctIndex: 0,
        explanation:
          'Protic solvents cage anionic nucleophiles in tight hydrogen-bonding shells, lowering their energy and nucleophilicity. Polar aprotic solvents ($\\text{DMSO}, \\text{DMF}, \\text{acetone}$) lack acidic $\\text{O}-\\text{H}/\\text{N}-\\text{H}$ protons, leaving anions unencumbered and hyper-reactive in $\\text{S}_\\text{N}2$.',
      },
      {
        id: 'chal-10',
        category: 'conceptual',
        topic: 'Why Haloarenes Resist Nucleophilic Substitution',
        statement:
          'Which of the following is NOT a reason for the extremely low reactivity of chlorobenzene toward aqueous $\\text{OH}^-$ compared to chloroethane?',
        options: [
          'Chlorobenzene undergoes rapid $\\text{S}_\\text{N}1$ ionization to form an unusually stable phenyl cation',
          'Lone-pair resonance imparts partial double-bond character to the $\\text{C}-\\text{Cl}$ bond',
          'The $sp^2$-hybridized ring carbon holds the shared electron pair more tightly, giving a shorter, stronger $\\text{C}-\\text{Cl}$ bond',
          'The $\\pi$-electron cloud of the benzene ring electrostatically repels approaching nucleophiles',
        ],
        correctIndex: 0,
        explanation:
          'In fact, the exact opposite is true: a phenyl cation ($\\text{C}_6\\text{H}_5^+$) is extremely unstable (its empty $sp^2$ orbital is orthogonal to the $\\pi$ cloud and cannot be stabilized by resonance), so $\\text{S}_\\text{N}1$ cannot occur.',
      },
      {
        id: 'chal-11',
        category: 'conceptual',
        topic: 'Nitro Group Activation in SNAr (Dow-Type Hydrolysis)',
        statement:
          'Why does $2,4,6$-trinitrochlorobenzene hydrolyze readily even with warm water ($\\text{H}_2\\text{O}, 323\\text{ K}$), whereas $m$-nitrochlorobenzene remains virtually unreactive toward mild $\\text{NaOH}$?',
        options: [
          'Ortho and para $-\\text{NO}_2$ groups delocalize the negative charge of the Meisenheimer carbanion intermediate directly onto oxygen, whereas a meta $-\\text{NO}_2$ cannot participate in resonance with the ipso carbanion',
          'Ortho and para nitro groups accelerate $\\text{S}_\\text{N}1$ phenyl cation formation',
          'Meta nitro groups donate electrons by $+R$ into the $\\text{C}-\\text{Cl}$ carbon',
          'Picryl chloride reacts by a benzyne mechanism in cold water',
        ],
        correctIndex: 0,
        explanation:
          'Nucleophilic aromatic substitution ($\\text{S}_\\text{N}\\text{Ar}$) passes through a negatively charged Meisenheimer $\\sigma$-complex whose negative charge rests specifically at the $o$ and $p$ carbons relative to the leaving group. Only $o/p$-placed $-\\text{NO}_2$ groups stabilize that carbanion by resonance.',
      },
      {
        id: 'chal-12',
        category: 'conceptual',
        topic: 'Grignard Reagent Synthesis & Extreme Sensitivity to Protic Moisture',
        statement:
          'Why must Grignard reagents ($\\text{RMgX}$) be prepared and used strictly in anhydrous diethyl ether or THF free of moisture, alcohols, or terminal alkynes?',
        options: [
          'Because the strongly carbanion-like $\\text{R}^{\\delta-}-\\text{Mg}^{\\delta+}\\text{X}$ bond abstracts even weakly acidic protons from water, $\\text{ROH}$, or amines to immediately form the alkane $\\text{R}-\\text{H}$, while ether lone pairs coordinate and stabilize $\\text{Mg}$',
          'Water oxidizes $\\text{Mg}^{2+}$ to $\\text{Mg}^{4+}$',
          'Ether acts as the electrophile that replaces $\\text{X}$',
          'Grignard reagents explode unless diluted in aqueous $\\text{HCl}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{RMgX} + \\text{H}_2\\text{O} \\to \\text{RH} + \\text{Mg(OH)X}$',
        explanation:
          'Water (or any $\\text{O}-\\text{H}/\\text{N}-\\text{H}/\\equiv\\text{C}-\\text{H}$ group) protonates the strongly basic $\\text{R}^{\\delta-}$ group of the Grignard reagent irreversibly into $\\text{RH}$, destroying the reagent.',
      },
      {
        id: 'chal-13',
        category: 'conceptual',
        topic: 'Elimination vs Substitution: Saytzeff vs Hofmann',
        statement:
          'Heating $2$-bromopentane with alcoholic $\\text{KOH}$ yields pent-$2$-ene ($\\approx 80\\%$) as the major product, whereas heating it with bulky potassium $tert$-butoxide ($\\text{K}^+\\text{O}^-\\text{C}(\\text{CH}_3)_3$) yields predominantly pent-$1$-ene. Why?',
        options: [
          'Small $\\text{EtO}^-/\\text{OH}^-$ removes an internal $\\beta$-H to give the more substituted, more stable Saytzeff alkene; bulky $t$-$\\text{BuO}^-$ sterically prefers the less hindered terminal methyl $\\beta$-H (Hofmann product)',
          '$t$-$\\text{BuO}^-$ enforces an $\\text{S}_\\text{N}1$ pathway',
          'Alcoholic $\\text{KOH}$ gives pent-$1$-ene while $t$-$\\text{BuO}^-$ gives pentan-$2$-ol',
          'Pent-$1$-ene is thermodynamically more stable than pent-$2$-ene',
        ],
        correctIndex: 0,
        explanation:
          'In $E2$ elimination, unhindered bases follow Saytzeff’s rule (forming the more substituted internal alkene pent-2-ene). Sterically demanding $t\\text{-BuO}^-$ encounters severe crowding at the secondary $\\beta$-hydrogens and selectively abstracts the accessible primary $\\beta$-hydrogens at C1 (Hofmann elimination).',
      },
      {
        id: 'chal-14',
        category: 'conceptual',
        topic: 'Chloroform Storage Precautions: Phosgene Prevention',
        statement:
          'Why is laboratory chloroform ($\\text{CHCl}_3$) stored in dark-coloured bottles filled completely to the brim and stabilized with $\\sim 1\\%$ ethanol?',
        options: [
          'Dark glass and absence of air headspace block light-induced oxidation to toxic phosgene ($\\text{COCl}_2$); ethanol scavenges any trace $\\text{COCl}_2$ into non-toxic diethyl carbonate',
          'Ethanol converts chloroform into iodoform over time',
          'Dark glass stops chloroform from polymerizing into PVC',
          'Chloroform evaporates instantly unless $\\text{COCl}_2$ forms a crust',
        ],
        correctIndex: 0,
        keyFormula: '$2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2 + 2\\text{HCl}$',
        explanation:
          'Sunlight and atmospheric oxygen slowly oxidize $\\text{CHCl}_3$ into lethal phosgene ($\\text{COCl}_2$). Amber bottles exclude UV light, full bottles exclude air, and $1\\%$ $\\text{C}_2\\text{H}_5\\text{OH}$ reacts with any $\\text{COCl}_2$ to form harmless $(\\text{C}_2\\text{H}_5\\text{O})_2\\text{CO}$.',
      },
      {
        id: 'chal-15',
        category: 'conceptual',
        topic: 'Polyhalogen Compounds: Freon-12, CCl4, Iodoform, and DDT',
        statement:
          'Match each polyhalogen compound with its well-known property or environmental/medical application: (I) $\\text{CHI}_3$, (II) $\\text{CCl}_2\\text{F}_2$ (Freon-12), (III) DDT.',
        options: [
          '(I) Mild antiseptic due to liberation of free $\\text{I}_2$; (II) Stratospheric ozone-depleting refrigerant; (III) Persistent chlorinated insecticide showing biological magnification',
          '(I) Ozone-depleting refrigerant; (II) Antiseptic; (III) Biodegradable fertilizer',
          '(I) Dry-cleaning solvent; (II) Surgical anesthetic; (III) Antiseptic',
          'All three are water-soluble biodegradable salts',
        ],
        correctIndex: 0,
        explanation:
          'Iodoform ($\\text{CHI}_3$) works as an antiseptic via slow $\\text{I}_2$ release; Freon-12 ($\\text{CCl}_2\\text{F}_2$, made from $\\text{CCl}_4$ via Swarts reaction) photolyzes in the stratosphere to generate $\\cdot\\text{Cl}$ ozone-depleting radicals; DDT resists metabolism and accumulates in adipose tissue along food chains.',
      },
      {
        id: 'chal-16',
        category: 'conceptual',
        topic: 'Wurtz-Fittig vs Fittig Reactions',
        statement:
          'Heating a mixture of bromobenzene ($\\text{C}_6\\text{H}_5\\text{Br}$) and bromomethane ($\\text{CH}_3\\text{Br}$) with metallic sodium in dry ether yields predominantly toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$). What is this reaction called, and what forms if bromomethane is omitted?',
        options: [
          'Wurtz-Fittig reaction; omitting bromomethane yields biphenyl ($\\text{C}_6\\text{H}_5-\\text{C}_6\\text{H}_5$) via the Fittig reaction',
          'Sandmeyer reaction; omitting bromomethane yields phenol',
          'Friedel-Crafts reaction; omitting bromomethane yields benzene',
          'Swarts reaction; omitting bromomethane yields fluorobenzene',
        ],
        correctIndex: 0,
        explanation:
          'Coupling an aryl halide with an alkyl halide using $\\text{Na}$/dry ether is the Wurtz-Fittig reaction, whereas self-coupling of two aryl halides under the same conditions is the Fittig reaction (forming biaryls).',
      },
      {
        id: 'chal-17',
        category: 'conceptual',
        topic: 'Sandmeyer & Diazonium Halide Syntheses',
        statement:
          'Starting from freshly prepared benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$), which reagent cleanly produces iodobenzene ($\\text{C}_6\\text{H}_5\\text{I}$) without needing any $\\text{Cu(I)}$ salt?',
        options: [
          'Warming with aqueous $\\text{KI}$ solution',
          'Warming with $\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$',
          'Treating with $\\text{HBF}_4$ followed by heating',
          'Treating with $\\text{I}_2$ in $\\text{CCl}_4$',
        ],
        correctIndex: 0,
        explanation:
          'While $\\text{ArCl}$ and $\\text{ArBr}$ require $\\text{Cu(I)}$ catalysis (Sandmeyer reaction) and $\\text{ArF}$ requires $\\text{HBF}_4/\\Delta$ (Balz-Schiemann), $\\text{I}^-$ is nucleophilic enough to displace $\\text{N}_2$ directly upon warming with aqueous $\\text{KI}$.',
      },
      {
        id: 'chal-18',
        category: 'conceptual',
        topic: 'Wedge-Dash Stereochemistry: Retention vs Inversion Identification',
        statement:
          'If replacing a substituent $-\\text{X}$ at an asymmetric carbon with $-\\text{Y}$ yields a product in which $-\\text{Y}$ occupies the same relative spatial position once held by $-\\text{X}$ (and the opposite enantiomer would put $-\\text{Y}$ on the reverse face), the reaction proceeded with:',
        options: [
          'Retention of configuration (common in intramolecular reactions or two successive $\\text{S}_\\text{N}2$ inversions)',
          'Walden inversion',
          'Complete racemization',
          'Formation of an achiral meso dimer',
        ],
        correctIndex: 0,
        explanation:
          'Retention keeps the three untouched bonds in the same spatial arrangement relative to the incoming group; inversion reverses the tetrahedral umbrella (note that $(R)/(S)$ labels themselves depend on CIP priority changes, not solely retention/inversion).',
      },
      {
        id: 'chal-19',
        category: 'numerical',
        topic: 'Optical Purity & Enantiomeric Composition Calculation',
        statement:
          'Pure $(S)$-$2$-chlorobutane has a specific rotation $[\\alpha]_{\\text{D}} = +31.8^\\circ$. A reaction sample of $2$-chlorobutane displays an observed specific rotation of $-15.9^\\circ$ under identical conditions. What are the enantiomeric excess ($ee$) and percentage of $(R)$ and $(S)$ enantiomers?',
        options: [
          '$50\\%\\ ee$; $75\\%\\ (R)$ and $25\\%\\ (S)$',
          '$50\\%\\ ee$; $75\\%\\ (S)$ and $25\\%\\ (R)$',
          '$25\\%\\ ee$; $62.5\\%\\ (R)$ and $37.5\\%\\ (S)$',
          '$50\\%\\ ee$; $50\\%\\ (R)$ and $50\\%\\ (S)$',
        ],
        correctIndex: 0,
        keyFormula: '$\\%\\,ee = \\dfrac{|[\\alpha]_{\\text{obs}}|}{|[\\alpha]_{\\text{pure}}|} \\times 100$',
        explanation:
          'The negative sign shows $(R)$ is in excess. $\\%ee = \\frac{15.9}{31.8}\\times 100 = 50\\%$. The remaining $50\\%$ is racemic ($25\\% (R) + 25\\% (S)$), giving total $50 + 25 = 75\\% (R)$ and $25\\% (S)$.',
      },
      {
        id: 'chal-20',
        category: 'numerical',
        topic: 'SN2 Rate Law Scaling',
        statement:
          'For the $\\text{S}_\\text{N}2$ reaction $\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{OH}^- \\to \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{Br}^-$, if the concentration of ethyl bromide is tripled and the concentration of $\\text{OH}^-$ is doubled simultaneously at constant temperature, by what factor does the reaction rate increase?',
        options: [
          '$6$',
          '$3$',
          '$5$',
          '$12$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Rate}_{\\text{S}_\\text{N}2} = k[\\text{RX}][\\text{Nu}^-]$',
        explanation:
          '$\\text{S}_\\text{N}2$ is first order in both substrate and nucleophile, so $\\text{Rate}_{\\text{new}}/\\text{Rate}_{\\text{old}} = 3 \\times 2 = 6$.',
      },
      {
        id: 'chal-21',
        category: 'numerical',
        topic: 'SN1 Solvolysis Rate Insensitivity to Nucleophile Concentration',
        statement:
          'In the $\\text{S}_\\text{N}1$ solvolysis of $tert$-butyl bromide in aqueous acetone, the concentration of $(t\\text{-BuBr})$ is doubled and the concentration of added $\\text{NaOH}$ nucleophile is increased $10$-fold. By what factor does the initial substitution rate change?',
        options: [
          '$2$',
          '$20$',
          '$10$',
          '$1$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{Rate}_{\\text{S}_\\text{N}1} = k[\\text{RX}]$',
        explanation:
          'The rate-determining step of $\\text{S}_\\text{N}1$ is unimolecular ionization of $\\text{R}-\\text{X}$ and does not involve the nucleophile, so doubling $[\\text{R}-\\text{X}]$ doubles the rate regardless of $[\\text{OH}^-]$.',
      },
      {
        id: 'chal-22',
        category: 'numerical',
        topic: 'Finkelstein Precipitation Stoichiometry',
        statement:
          '$0.10\\text{ mol}$ of $1$-chlorobutane reacts completely with excess $\\text{NaI}$ in dry acetone ($M_{\\text{NaCl}} = 58.5\\text{ g mol}^{-1}$). What mass of white $\\text{NaCl}(s)$ precipitates?',
        options: [
          '$5.85\\text{ g}$',
          '$11.7\\text{ g}$',
          '$2.925\\text{ g}$',
          '$14.99\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{C}_4\\text{H}_9\\text{Cl} + \\text{NaI} \\to \\text{C}_4\\text{H}_9\\text{I} + \\text{NaCl}\\downarrow$ gives $0.10\\text{ mol NaCl} = 0.10 \\times 58.5 = 5.85\\text{ g}$.',
      },
      {
        id: 'chal-23',
        category: 'numerical',
        topic: 'Swarts Stoichiometry for Freon-12 ($CCl_2F_2$) Production',
        statement:
          'How many moles of $\\text{SbF}_3$ are stoichiometrically required to convert $3.0\\text{ mol}$ of $\\text{CCl}_4$ completely into $\\text{CCl}_2\\text{F}_2$ (Freon-12) via the balanced Swarts reaction ($3\\text{CCl}_4 + 2\\text{SbF}_3 \\to 3\\text{CCl}_2\\text{F}_2 + 2\\text{SbCl}_3$)?',
        options: [
          '$2.0\\text{ mol}$',
          '$3.0\\text{ mol}$',
          '$1.5\\text{ mol}$',
          '$6.0\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          '$3\\text{ mol }\\text{CCl}_4$ require exchanging $6\\text{ mol Cl}$ for $6\\text{ mol F}$, which is supplied by $2\\text{ mol }\\text{SbF}_3$ ($2 \\times 3\\text{ F} = 6\\text{ F}$).',
      },
      {
        id: 'chal-24',
        category: 'numerical',
        topic: 'Constitutional Isomers of Bromobutanes ($C_4H_9Br$) + Chirality',
        statement:
          'How many constitutional isomers exist for $\\text{C}_4\\text{H}_9\\text{Br}$, and how many of them are optically active (chiral)?',
        options: [
          '$4$ constitutional isomers, $1$ chiral ($2$-bromobutane)',
          '$4$ constitutional isomers, $2$ chiral',
          '$5$ constitutional isomers, $1$ chiral',
          '$3$ constitutional isomers, $0$ chiral',
        ],
        correctIndex: 0,
        explanation:
          'The $4$ constitutional isomers are $1$-bromobutane, $2$-bromobutane, $1$-bromo-$2$-methylpropane, and $2$-bromo-$2$-methylpropane. Only $2$-bromobutane ($\\text{CH}_3\\text{CH(Br)CH}_2\\text{CH}_3$) possesses an asymmetric carbon and is chiral.',
      },
      {
        id: 'chal-25',
        category: 'numerical',
        topic: 'Wurtz Reaction Product Mixture Molar Mass / Count',
        statement:
          'An equimolar mixture of bromoethane and $1$-bromopropane is treated with sodium in dry ether. How many distinct alkane products are formed, and what is the molar mass of the cross-coupled alkane ($M_{\\text{C}}=12, M_{\\text{H}}=1$)?',
        options: [
          '$3$ alkanes ($n$-butane, $n$-pentane, $n$-hexane); cross-coupled molar mass $= 72\\text{ g mol}^{-1}$',
          '$2$ alkanes; cross-coupled molar mass $= 72\\text{ g mol}^{-1}$',
          '$3$ alkanes; cross-coupled molar mass $= 58\\text{ g mol}^{-1}$',
          '$1$ alkane only ($n$-pentane); molar mass $= 72\\text{ g mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Self-coupling gives $n$-butane ($\\text{C}_4\\text{H}_{10}$, $M=58$) and $n$-hexane ($\\text{C}_6\\text{H}_{14}$, $M=86$), while cross-coupling gives $n$-pentane ($\\text{C}_5\\text{H}_{12}$, $M=72\\text{ g mol}^{-1}$).',
      },
      {
        id: 'chal-26',
        category: 'numerical',
        topic: 'Grignard Acid-Base Gas Estimation (Zerewitinoff Test)',
        statement:
          '$0.10\\text{ mol}$ of ethylene glycol ($\\text{HO}-\\text{CH}_2\\text{CH}_2-\\text{OH}$) reacts with excess $\\text{CH}_3\\text{MgI}$ in dry ether. What volume of $\\text{CH}_4(g)$ is liberated at STP ($1\\text{ mol} = 22.4\\text{ L}$)?',
        options: [
          '$4.48\\text{ L}$',
          '$2.24\\text{ L}$',
          '$1.12\\text{ L}$',
          '$6.72\\text{ L}$',
        ],
        correctIndex: 0,
        explanation:
          'Each $-\\text{OH}$ group reacts stoichiometrically with $1\\text{ mol }\\text{CH}_3\\text{MgI}$ to yield $1\\text{ mol }\\text{CH}_4$. Because ethylene glycol has $2$ $-\\text{OH}$ protons per molecule, $0.10\\text{ mol}$ liberates $0.20\\text{ mol }\\text{CH}_4 = 4.48\\text{ L}$ at STP.',
      },
      {
        id: 'chal-27',
        category: 'numerical',
        topic: 'Isomeric Dichloropropanes ($C_3H_6Cl_2$)',
        statement:
          'Counting constitutional isomers only, how many isomeric dichloropropanes have the molecular formula $\\text{C}_3\\text{H}_6\\text{Cl}_2$?',
        options: [
          '$4$',
          '$3$',
          '$5$',
          '$6$',
        ],
        correctIndex: 0,
        explanation:
          'The $4$ constitutional isomers are $1,1$-dichloropropane, $2,2$-dichloropropane, $1,2$-dichloropropane (chiral), and $1,3$-dichloropropane.',
      },
      {
        id: 'chal-28',
        category: 'numerical',
        topic: 'Percentage Yield in Sandmeyer Chlorobenzene Synthesis',
        statement:
          'Starting from $9.3\\text{ g}$ of aniline ($M = 93\\text{ g mol}^{-1}$), diazotization followed by Sandmeyer reaction ($\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$) yields $9.0\\text{ g}$ of chlorobenzene ($M = 112.5\\text{ g mol}^{-1}$). What is the overall percentage yield?',
        options: [
          '$80\\%$',
          '$90\\%$',
          '$75\\%$',
          '$96.8\\%$',
        ],
        correctIndex: 0,
        explanation:
          '$9.3\\text{ g}$ aniline $= 0.10\\text{ mol}$, so theoretical chlorobenzene mass $= 0.10 \\times 112.5 = 11.25\\text{ g}$. Percentage yield $= \\frac{9.0}{11.25} \\times 100 = 80\\%$.',
      },
      {
        id: 'chal-29',
        category: 'numerical',
        topic: 'Mass Ratio in Haloform Reaction vs Hydrolysis',
        statement:
          'Boiling $1.0\\text{ mol}$ of chloroform ($\\text{CHCl}_3$) completely with excess aqueous $\\text{KOH}$ consumes how many moles of $\\text{KOH}$ ($\\text{CHCl}_3 + 4\\text{KOH} \\to \\text{HCOOK} + 3\\text{KCl} + 2\\text{H}_2\\text{O}$)?',
        options: [
          '$4\\text{ mol}$',
          '$3\\text{ mol}$',
          '$2\\text{ mol}$',
          '$1\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'Hydrolysis replaces $3\\text{ Cl}$ atoms to initially form unstable $\\text{HC(OH)}_3 \\to \\text{HCOOH} + \\text{H}_2\\text{O}$ ($3\\text{ KOH}$ used), and neutralizing formic acid to potassium formate ($\\text{HCOOK}$) consumes the $4\\text{th mol}$ of $\\text{KOH}$.',
      },
      {
        id: 'chal-30',
        category: 'numerical',
        topic: 'Dipole Moment Comparison in Dichlorobenzenes ($\\mu = 2.5\\text{ D}$)',
        statement:
          'If the group moment of one $\\text{C}-\\text{Cl}$ bond in chlorobenzene is $\\mu_0 = 1.70\\text{ D}$, what is the approximate resultant dipole moment of $o$-dichlorobenzene (bond angle $60^\\circ$) and $p$-dichlorobenzene (angle $180^\\circ$), respectively?',
        options: [
          '$o \\approx 2.94\\text{ D},\\ p = 0\\text{ D}$',
          '$o \\approx 1.70\\text{ D},\\ p = 3.40\\text{ D}$',
          '$o \\approx 2.40\\text{ D},\\ p = 1.70\\text{ D}$',
          '$o = 0\\text{ D},\\ p = 2.94\\text{ D}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\mu_{\\text{res}} = \\sqrt{\\mu_0^2 + \\mu_0^2 + 2\\mu_0^2 \\cos\\theta}$',
        explanation:
          'At $\\theta = 60^\\circ$ ($ortho$), $\\mu = \\mu_0\\sqrt{2 + 2\\cos 60^\\circ} = \\sqrt{3}\\mu_0 = 1.732 \\times 1.70 \\approx 2.94\\text{ D}$ (experimentally slightly lower $\\sim 2.54\\text{ D}$ due to ortho repulsion); at $\\theta = 180^\\circ$ ($para$), opposing vectors cancel to $0\\text{ D}$.',
      },
      {
        id: 'chal-31',
        category: 'challenger',
        topic: 'Bicyclic / Bridgehead Inertness Toward Both SN1 and SN2',
        statement:
          'Why is $1$-bromobicyclo$[2.2.2]$octane practically inert toward BOTH $\\text{S}_\\text{N}2$ (with $\\text{NaI}$/acetone) and $\\text{S}_\\text{N}1$ (with boiling alcoholic $\\text{AgNO}_3$)?',
        options: [
          'The bicyclic cage completely blocks backside $\\text{S}_\\text{N}2$ approach from inside the ring AND prevents the bridgehead carbon from flattening into the $sp^2$ trigonal-planar geometry needed for an $\\text{S}_\\text{N}1$ carbocation',
          'Bromine forms a $p\\pi\\text{–}d\\pi$ bond with bridgehead carbon',
          '$\\text{AgNO}_3$ reacts first with the $sp^3$ $\\text{CH}_2$ bridges',
          'Because $1$-bromobicyclo$[2.2.2]$octane is a primary halide',
        ],
        correctIndex: 0,
        explanation:
          'Bridgehead halides in rigid small-to-medium bicyclic systems cannot undergo $\\text{S}_\\text{N}2$ (backside lies inside the cage) and resist $\\text{S}_\\text{N}1$ because flattening to an $sp^2$ carbocation introduces prohibitive angle strain.',
      },
      {
        id: 'chal-32',
        category: 'challenger',
        topic: 'Vinyl Halide vs Allyl Halide vs Benzyl Halide AgNO3 Reactivity',
        statement:
          'Arrange the following four chlorides in DECREASING order of rate of precipitation of $\\text{AgCl}$ upon warming with ethanolic $\\text{AgNO}_3$ ($\\text{S}_\\text{N}1$-type ionization): (1) $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$, (2) $\\text{CH}_3\\text{CH}_2\\text{Cl}$, (3) $\\text{CH}_2=\\text{CH}-\\text{Cl}$, (4) $(\\text{C}_6\\text{H}_5)_3\\text{CCl}$.',
        options: [
          '$4 > 1 > 2 > 3$',
          '$1 > 4 > 2 > 3$',
          '$4 > 2 > 1 > 3$',
          '$2 > 1 > 4 > 3$',
        ],
        correctIndex: 0,
        explanation:
          'Triphenylmethyl chloride ($4$) forms the extraordinarily resonance-stabilized trityl carbocation ($\\text{Ph}_3\\text{C}^+$, instant $\\text{AgCl}$ even in the cold); benzyl chloride ($1$) forms $\\text{PhCH}_2^+$; ethyl chloride ($2$) forms slow $1^\\circ$ $\\text{Et}^+$; vinyl chloride ($3$) has partial $\\text{C}=\\text{Cl}$ double-bond character and essentially never ionizes.',
      },
      {
        id: 'chal-33',
        category: 'challenger',
        topic: 'Neighboring Group Participation (Anchimeric Assistance) Retention',
        statement:
          'When enantiomerically pure $(R)$-2-bromopropanoate reacts with $\\text{OH}^-$ at low concentration via carboxylate neighboring-group participation ($\\alpha$-lactone intermediate), the product $(R)$-lactate retains the SAME relative configuration as starting material. Why?',
        options: [
          'Two consecutive $\\text{S}_\\text{N}2$ inversions (intramolecular backside attack by $-\\text{COO}^-$ followed by backside ring-opening by $\\text{OH}^-$) yield overall net retention of configuration',
          'The reaction proceeds through a free planar carbocation',
          '$\\text{OH}^-$ performs a concerted frontside $\\text{S}_\\text{N}i$ attack directly on bromine',
          'A $1,2$-hydride shift converts $(R)$ to $(R)$ directly',
        ],
        correctIndex: 0,
        explanation:
          'Intramolecular displacement of $\\text{Br}^-$ by the neighboring $-\\text{COO}^-$ flips configuration once (forming a strained $\\alpha$-lactone); nucleophilic opening of the $\\alpha$-lactone by $\\text{OH}^-$ flips it a second time, returning net retention ($2 \\times \\text{inversion} = \\text{retention}$).',
      },
      {
        id: 'chal-34',
        category: 'challenger',
        topic: 'Anti-Periplanar Requirement in E2 Elimination of Cyclohexanes',
        statement:
          'For $E2$ dehydrochlorination of $cis$- versus $trans$-$1$-chloro-$2$-methylcyclohexane with alcoholic $\\text{NaOEt}$, why does $cis$-$1$-chloro-$2$-methylcyclohexane react rapidly to give $1$-methylcyclohexene while the $trans$ isomer reacts much more slowly to give $3$-methylcyclohexene?',
        options: [
          '$E2$ requires the leaving $-\\text{Cl}$ and the abstracted $\\beta$-H to adopt a trans-diaxial (anti-periplanar) conformation; in the $trans$ isomer the tertiary H at $\\text{C}2$ is trans to $\\text{CH}_3$ (cis to $\\text{Cl}$) and cannot become anti-periplanar to $\\text{Cl}$',
          'The $trans$ isomer cannot undergo ring flip at any temperature',
          'Alcoholic $\\text{NaOEt}$ operates purely via $E1$ on the $trans$ isomer',
          '$3$-Methylcyclohexene is more stable than $1$-methylcyclohexene',
        ],
        correctIndex: 0,
        explanation:
          'Concerted $E2$ requires a $180^\\circ$ anti-periplanar (diaxial) geometry between $\\text{C}-\\text{Cl}$ and $\\text{C}-\\text{H}$. In $trans$-$1$-chloro-$2$-methylcyclohexane, when $\\text{Cl}$ is axial, the $\\text{C}2$ substituent $-\\text{CH}_3$ is axial and its $\\text{H}$ is equatorial—so only a less-substituted $\\text{C}6$ axial proton can be eliminated, yielding $3$-methylcyclohexene.',
      },
      {
        id: 'chal-35',
        category: 'challenger',
        topic: 'Benzynes in High-Temperature Aryl Halide Substitution ($NaNH_2/NH_3$)',
        statement:
          'When $^{14}\\text{C}$-labeled chlorobenzene ($\\text{C}-1$ carrying $^{14}\\text{C}$ and $-\\text{Cl}$) is treated with $\\text{NaNH}_2$ in liquid $\\text{NH}_3$ at $196\\text{ K}$, where is the $^{14}\\text{C}$ label found in the resulting aniline product?',
        options: [
          'Distributed nearly $50\\%$ at $\\text{C}-1$ ($ipso$) and $50\\%$ at $\\text{C}-2$ ($ortho$) because reaction proceeds via a symmetrical benzyne intermediate',
          'Strictly $100\\%$ at $\\text{C}-1$ ($ipso$)',
          'Strictly $100\\%$ at $\\text{C}-4$ ($para$)',
          'Equal distribution ($25\\%$ each) across all four ring carbons',
        ],
        correctIndex: 0,
        explanation:
          'Strongly basic $\\text{NH}_2^-$ abstracts an ortho proton to eliminate $\\text{HCl}$ and generate neutral benzyne ($\\text{C}_6\\text{H}_4$). Subsequent addition of $\\text{NH}_2^-$ occurs almost equally at the $\\text{C}-1$ and $\\text{C}-2$ ends of the strained triple bond, scrambling the $^{14}\\text{C}$ label $50:50$ between $\\text{C}-1$ and $\\text{C}-2$.',
      },
      {
        id: 'chal-36',
        category: 'challenger',
        topic: 'DDT Structure & IUPAC Nomenclature',
        statement:
          'What is the correct IUPAC name of the insecticide $p,p^\\prime$-DDT ($\\text{Cl}_3\\text{C}-\\text{CH}(\\text{C}_6\\text{H}_4\\text{Cl})_2$)?',
        options: [
          '$2,2$-Bis($4$-chlorophenyl)-$1,1,1$-trichloroethane',
          '$1,1$-Bis($4$-chlorophenyl)-$2,2,2$-trichloroethane',
          '$1,1,1$-Trichloro-$2,2$-diphenylethane',
          '$1,2$-Bis($4$-chlorophenyl)-$1,1,2$-trichloroethane',
        ],
        correctIndex: 0,
        explanation:
          'To give the lowest set of locants along the two-carbon ethane parent, the carbon carrying three $-\\text{Cl}$ atoms is C1 ($1,1,1$-trichloro) and the carbon carrying two $4$-chlorophenyl rings is C2 ($2,2$-bis($4$-chlorophenyl)), yielding $2,2$-bis($4$-chlorophenyl)-$1,1,1$-trichloroethane.',
      },
      {
        id: 'chal-37',
        category: 'challenger',
        topic: 'SN1 vs E2 Selectivity in Bromocyclohexane vs Phenylethyl Bromide',
        statement:
          'Treating $1$-bromo-$2$-phenylethane ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{Br}$) with alcoholic $\\text{KOH}$ smoothly yields styrene ($\\text{C}_6\\text{H}_5\\text{CH}=\\text{CH}_2$), whereas $1$-bromo-$1$-phenylethane ($\\text{C}_6\\text{H}_5\\text{CH(Br)CH}_3$) under aqueous acetone undergoes rapid $\\text{S}_\\text{N}1$ hydrolysis. Why is $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{Br}$ so slow in $\\text{S}_\\text{N}1$?',
        options: [
          'Ionization of $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{Br}$ yields a primary $\\beta$-phenylethyl carbocation NOT conjugated with the phenyl ring, whereas $\\text{C}_6\\text{H}_5\\text{CH}^+\\text{CH}_3$ is directly benzylic-stabilized; furthermore, $\\beta$-elimination forms conjugated styrene',
          '$1$-Bromo-$2$-phenylethane is a vinylic halide',
          'Phenyl groups block $\\text{H}_2\\text{O}$ via H-bonding',
          'Styrene forms an antiaromatic $8\\pi$ system',
        ],
        correctIndex: 0,
        explanation:
          'An $\\text{CH}_2$ spacer insulates the primary cation $\\text{PhCH}_2\\text{CH}_2^+$ from $\\pi$-resonance with the benzene ring, disabling $\\text{S}_\\text{N}1$. With $\\text{alc. KOH}$, $E2$ rapidly forms conjugated styrene ($\\text{PhCH}=\\text{CH}_2$).',
      },
      {
        id: 'chal-38',
        category: 'challenger',
        topic: 'Selective Substitution of Allylic/Benzylic vs Aryl Halide',
        statement:
          'When $1$-chloro-$4$-(chloromethyl)benzene ($p\\text{-Cl}-\\text{C}_6\\text{H}_4-\\text{CH}_2\\text{Cl}$) is treated with $1\\text{ mol}$ of aqueous $\\text{NaOH}$ at $330\\text{ K}$, which product is isolated cleanly?',
        options: [
          '($4$-Chlorophenyl)methanol ($p\\text{-Cl}-\\text{C}_6\\text{H}_4-\\text{CH}_2\\text{OH}$)',
          '$4$-(Chloromethyl)phenol ($p\\text{-HO}-\\text{C}_6\\text{H}_4-\\text{CH}_2\\text{Cl}$)',
          '$4$-(Hydroxymethyl)phenol',
          'No reaction occurs at either chlorine',
        ],
        correctIndex: 0,
        explanation:
          'The benzylic $\\text{C}(sp^3)-\\text{Cl}$ group reacts rapidly with mild $\\text{OH}^-$, while the aryl $\\text{C}(sp^2)-\\text{Cl}$ bond resists nucleophilic substitution completely under these mild conditions.',
      },
      {
        id: 'chal-39',
        category: 'challenger',
        topic: 'Stereochemistry of Alkane-to-Alkyl Halide Free Radical Chlorination',
        statement:
          'Radical chlorination ($\\text{Cl}_2/h\\nu$) of optically pure $(S)$-$1$-chloro-$2$-methylbutane generates $1,2$-dichloro-$2$-methylbutane along with other isomers. What is the optical activity of the isolated $1,2$-dichloro-$2$-methylbutane fraction?',
        options: [
          'Optically INACTIVE (racemic $\\pm$ mixture) because abstraction of the $\\text{C}2$ hydrogen forms a planar $sp^2$ radical attacked equally from both faces',
          'Optically active with $100\\%$ retention of $(S)$ configuration',
          'Optically active with $100\\%$ inversion to $(R)$',
          'A $meso$ diastereomer only',
        ],
        correctIndex: 0,
        explanation:
          'Homolytic $\\text{C}2-\\text{H}$ abstraction converts the chiral center into a flat (or rapidly inverting pyramidal) $3^\\circ$ carbon radical. Chlorine attack occurs with equal probability from top and bottom faces, yielding a $50:50$ racemic mixture.',
      },
      {
        id: 'chal-40',
        category: 'challenger',
        topic: 'Sequential Synthesis: Haloalkane -> Nitrile -> Amine / Grignard -> Carboxylic Acid',
        statement:
          'A bromoalkane $\\text{C}_4\\text{H}_9\\text{Br}$ reacts with $\\text{Mg}$ in dry ether, then with dry ice ($\\text{CO}_2$) followed by $\\text{H}_3\\text{O}^+$ to produce $2,2$-dimethylpropanoic acid (pivalic acid). What is the starting bromoalkane?',
        options: [
          '$2$-Bromo-$2$-methylpropane ($tert$-butyl bromide)',
          '$1$-Bromo-$2$-methylpropane (isobutyl bromide)',
          '$1$-Bromobutane',
          '$2$-Bromobutane',
        ],
        correctIndex: 0,
        explanation:
          'Carbonation of $\\text{RMgBr}$ adds one $-\\text{COOH}$ carbon without skeletal rearrangement: $\\text{R}-\\text{COOH} = (\\text{CH}_3)_3\\text{C}-\\text{COOH} \\implies \\text{R} = (\\text{CH}_3)_3\\text{C}-$, so the starting halide is $2$-bromo-$2$-methylpropane.',
      },
    ],
  },

  'chem-alcohols': {
    chapterLabel: 'Chapter 16',
    title: 'Alcohols, Phenols & Ethers — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (17 Conceptual, 12 Numerical, 1 Official IAT PYQ, 10 Challengers) covering classification and acidity, preparation and Lucas/oxidation distinctions, phenol Kolbe and Reimer-Tiemann reactions, commercial alcohols, Williamson ether synthesis, and HI ether cleavage.',
    storageKey: 'imp_q_chem_alcohols_v1',
    questions: [
      {
        id: 'cal-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Williamson Ether Synthesis, Friedel-Crafts Acylation & Haloform Oxidation',
        statement:
          'Consider the reaction sequence starting from phenol: $\\text{Phenol} \\xrightarrow[\\text{2. MeI}]{\\text{1. NaOH}} M \\xrightarrow{\\text{CH}_3\\text{COCl, anh. AlCl}_3} N \\xrightarrow{\\text{NaOCl}} O$. Identify the major products $M$, $N$, and $O$, respectively.',
        options: [
          'Anisole, $p$-methoxyacetophenone, sodium $p$-methoxybenzoate',
          'Phenol acetate, $o$-hydroxyacetophenone, salicylic acid',
          'Anisole, $m$-methoxyacetophenone, sodium $m$-methoxybenzoate',
          'Diphenyl ether, benzophenone, sodium benzoate',
        ],
        correctIndex: 0,
        explanation:
          'Step 1 (Williamson etherification): sodium phenoxide reacts with $\\text{MeI}$ to give anisole ($M$). Step 2 (Friedel-Crafts acylation): $-\\text{OCH}_3$ is strongly $o/p$-directing and steric hindrance favours the $para$ isomer, yielding $p$-methoxyacetophenone ($N$). Step 3 (Haloform oxidation): the $-\\text{COCH}_3$ methyl ketone reacts with $\\text{NaOCl}$ to yield sodium $p$-methoxybenzoate ($O$, plus $\\text{CHCl}_3$).',
      },
      {
        id: 'cal-2',
        category: 'conceptual',
        topic: 'Bond Angles and C–O Lengths in Methanol, Phenol, and Methoxymethane',
        statement:
          'Why is the $\\text{C}-\\text{O}$ bond length shorter in phenol ($136\\text{ pm}$) than in methanol ($142\\text{ pm}$), and why is the $\\text{C}-\\text{O}-\\text{C}$ bond angle in methoxymethane ($111.7^\\circ$) slightly greater than the tetrahedral angle ($109.5^\\circ$)?',
        options: [
          'In phenol, lone-pair conjugation with the ring gives partial double-bond character and $sp^2$ C contraction; in methoxymethane, steric repulsion between the two bulky $-\\text{CH}_3$ groups widens the $\\text{C}-\\text{O}-\\text{C}$ angle',
          'Oxygen is $sp$ hybridized in phenol and $sp^2$ hybridized in methoxymethane',
          'Intramolecular H-bonding stretches the $\\text{C}-\\text{O}$ bond of methanol',
          'Methanol has partial triple-bond character along $\\text{C}-\\text{O}$',
        ],
        correctIndex: 0,
        explanation:
          'Resonance delocalization of oxygen’s lone pair into the aromatic ring creates partial $\\text{C}=\\text{O}$ character ($136\\text{ pm}$ vs $142\\text{ pm}$) alongside $sp^2$ carbon bonding. In ethers, steric crowding between the two methyl groups opens the $\\text{C}-\\text{O}-\\text{C}$ angle to $111.7^\\circ$ (whereas methanol’s $\\text{C}-\\text{O}-\\text{H}$ is $108.9^\\circ$).',
      },
      {
        id: 'cal-3',
        category: 'conceptual',
        topic: 'Cumene Industrial Process for Phenol Synthesis',
        statement:
          'In the world’s primary industrial synthesis of phenol, cumene (isopropylbenzene) is oxidized by air to cumene hydroperoxide and then cleaved with dilute aqueous acid ($\\text{H}^+$). What valuable co-product is obtained in equimolar amount alongside phenol?',
        options: [
          'Acetone (propanone, $\\text{CH}_3\\text{COCH}_3$)',
          'Formaldehyde ($\\text{HCHO}$)',
          'Propan-2-ol',
          'Benzaldehyde',
        ],
        correctIndex: 0,
        explanation:
          'Acid-catalyzed Hock rearrangement of cumene hydroperoxide involves $1,2$-phenyl migration to oxygen accompanied by loss of water, cleaving smoothly into phenol and acetone in $1:1$ stoichiometry.',
      },
      {
        id: 'cal-4',
        category: 'conceptual',
        topic: 'NaBH4 vs LiAlH4 Chemoselectivity in Carbonyl Reduction',
        statement:
          'Which reducing agent reduces aldehydes and ketones cleanly to alcohols at room temperature while leaving carboxylic acids and esters untouched?',
        options: [
          'Sodium borohydride ($\\text{NaBH}_4$)',
          'Lithium aluminium hydride ($\\text{LiAlH}_4$)',
          'Hydrogen over Raney $\\text{Ni}$ at $500\\text{ K}, 100\\text{ atm}$',
          'Red phosphorus / $\\text{HI}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{NaBH}_4$ is a milder, chemoselective hydride donor that reduces aldehydes, ketones, and acid chlorides but does NOT reduce esters, carboxylic acids, or amides (whereas stronger $\\text{LiAlH}_4$ reduces all of them).',
      },
      {
        id: 'cal-5',
        category: 'conceptual',
        topic: 'Grignard + Carbonyl Classes to Form 1°, 2°, and 3° Alcohols',
        statement:
          'To synthesize $2$-methylbutan-$2$-ol using ethylmagnesium bromide ($\\text{CH}_3\\text{CH}_2\\text{MgBr}$) followed by acidic workup, which carbonyl partner should be chosen?',
        options: [
          'Propanone (acetone, $\\text{CH}_3\\text{COCH}_3$)',
          'Methanal ($\\text{HCHO}$)',
          'Ethanal ($\\text{CH}_3\\text{CHO}$)',
          'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
        ],
        correctIndex: 0,
        explanation:
          'Adding $\\text{CH}_3\\text{CH}_2^-$ to propanone produces $(\\text{CH}_3)_2\\text{C(OH)CH}_2\\text{CH}_3$, which is $2$-methylbutan-$2$-ol ($3^\\circ$ alcohol). Methanal gives $1^\\circ$ alcohols and other aldehydes give $2^\\circ$ alcohols.',
      },
      {
        id: 'cal-6',
        category: 'conceptual',
        topic: 'Acidity Ranking: Carboxylic Acid vs Phenol vs Water vs Alcohols',
        statement:
          'What is the TRUE decreasing order of acid strength ($K_a$) in aqueous solution among acetic acid, phenol, water, ethanol, and $tert$-butyl alcohol?',
        options: [
          '$\\text{CH}_3\\text{COOH} > \\text{C}_6\\text{H}_5\\text{OH} > \\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH} > (\\text{CH}_3)_3\\text{COH}$',
          '$\\text{C}_6\\text{H}_5\\text{OH} > \\text{CH}_3\\text{COOH} > \\text{C}_2\\text{H}_5\\text{OH} > \\text{H}_2\\text{O} > (\\text{CH}_3)_3\\text{COH}$',
          '$\\text{CH}_3\\text{COOH} > \\text{H}_2\\text{O} > \\text{C}_6\\text{H}_5\\text{OH} > (\\text{CH}_3)_3\\text{COH} > \\text{C}_2\\text{H}_5\\text{OH}$',
          '$\\text{CH}_3\\text{COOH} > (\\text{CH}_3)_3\\text{COH} > \\text{C}_2\\text{H}_5\\text{OH} > \\text{H}_2\\text{O} > \\text{C}_6\\text{H}_5\\text{OH}$',
        ],
        correctIndex: 0,
        explanation:
          'Carboxylate has two equivalent electronegative oxygen contributors ($\\text{p}K_a \\approx 4.76$); phenoxide is stabilized over ring carbons ($\\text{p}K_a \\approx 10.0$); water ($\\text{p}K_a = 15.7$ at $\\text{M}$ convention / $14$) is slightly more acidic than ethanol ($\\approx 15.9$) and $tert$-butanol ($\\approx 18$), because $+I$ alkyl groups destabilize alkoxide ions and hinder solvation.',
      },
      {
        id: 'cal-7',
        category: 'conceptual',
        topic: 'Intramolecular vs Intermolecular H-Bonding in Nitrophenols',
        statement:
          'A mixture of $o$-nitrophenol and $p$-nitrophenol is readily separated by steam distillation. Which isomer distills over with steam and why?',
        options: [
          '$o$-Nitrophenol distills over because intramolecular $\\text{O}-\\text{H}\\cdots\\text{O}$ chelation prevents intermolecular association, lowering its boiling point and making it steam-volatile',
          '$p$-Nitrophenol distills over because its symmetry lowers intermolecular attraction',
          '$o$-Nitrophenol stays in the flask due to strong hydrogen bonding with water',
          'Neither distills unless converted into sodium phenoxide',
        ],
        correctIndex: 0,
        explanation:
          'Ortho chelation ties up the phenolic $-\\text{OH}$ internally in a $6$-membered H-bonded ring, minimizing external H-bonding between molecules ($o$-nitrophenol is steam-volatile), whereas $p$-nitrophenol forms extensive intermolecular H-bonded networks.',
      },
      {
        id: 'cal-8',
        category: 'conceptual',
        topic: 'Lucas Reagent ($ZnCl_2 / conc.\\ HCl$) Test Principle',
        statement:
          'On shaking with Lucas reagent (anhydrous $\\text{ZnCl}_2 + \\text{conc. HCl}$) at room temperature, three unknown alcohols $A$, $B$, and $C$ produce oily turbidity immediately, after $\\sim 5\\text{ min}$, and not at all even after $30\\text{ min}$, respectively. Classify $A$, $B$, and $C$.',
        options: [
          '$A$ = tertiary ($3^\\circ$), $B$ = secondary ($2^\\circ$), $C$ = primary ($1^\\circ$)',
          '$A$ = primary ($1^\\circ$), $B$ = secondary ($2^\\circ$), $C$ = tertiary ($3^\\circ$)',
          '$A$ = secondary ($2^\\circ$), $B$ = tertiary ($3^\\circ$), $C$ = primary ($1^\\circ$)',
          '$A$ = phenol, $B$ = primary ($1^\\circ$), $C$ = tertiary ($3^\\circ$)',
        ],
        correctIndex: 0,
        explanation:
          'Lucas reaction proceeds via an $\\text{S}_\\text{N}1$ carbocation mechanism forming water-insoluble alkyl chloride droplets (turbidity). Carbocation stability $3^\\circ > 2^\\circ > 1^\\circ$ gives immediate turbidity for $3^\\circ$, $\\sim 5\\text{ min}$ for $2^\\circ$, and no RT reaction for $1^\\circ$ alcohols.',
      },
      {
        id: 'cal-9',
        category: 'conceptual',
        topic: 'Copper-Catalyzed Dehydrogenation vs Dehydration at 573 K',
        statement:
          'Passing vapours of a $1^\\circ$, $2^\\circ$, and $3^\\circ$ alcohol separately over heated copper gauze at $573\\text{ K}$ yields which respective classes of products?',
        options: [
          '$1^\\circ \\to$ Aldehyde (dehydrogenation); $2^\\circ \\to$ Ketone (dehydrogenation); $3^\\circ \\to$ Alkene (dehydration)',
          '$1^\\circ \\to$ Carboxylic acid; $2^\\circ \\to$ Alkene; $3^\\circ \\to$ Ketone',
          'All three give alkenes exclusively',
          'All three give aldehydes or ketones',
        ],
        correctIndex: 0,
        explanation:
          '$1^\\circ$ and $2^\\circ$ alcohols possess $\\alpha$-H atoms and undergo smooth $\\text{Cu}$-catalyzed dehydrogenation to aldehydes and ketones, respectively. $3^\\circ$ alcohols lack an $\\alpha$-H atom and instead undergo dehydration to an alkene.',
      },
      {
        id: 'cal-10',
        category: 'conceptual',
        topic: 'Kolbe’s Reaction and Reimer-Tiemann Reaction on Phenol',
        statement:
          'Identify the products and key electrophile involved in (I) Kolbe’s reaction ($\\text{PhO}^-\\text{Na}^+ + \\text{CO}_2$, $400\\text{ K}, 4\\text{–}7\\text{ atm}$, then $\\text{H}^+$) and (II) Reimer-Tiemann reaction ($\\text{PhOH} + \\text{CHCl}_3 + \\text{aq. NaOH}$, then $\\text{H}^+$).',
        options: [
          '(I) Salicylic acid ($2$-hydroxybenzoic acid); (II) Salicylaldehyde ($2$-hydroxybenzaldehyde) via neutral dichlorocarbene ($:\\text{CCl}_2$) electrophile',
          '(I) Salicylaldehyde; (II) Benzoic acid via $\\text{Cl}^+$ electrophile',
          '(I) Aspirin; (II) Picric acid',
          '(I) $p$-Hydroxybenzoic acid; (II) Chlorobenzene',
        ],
        correctIndex: 0,
        explanation:
          'Kolbe’s carboxylation of phenoxide produces $2$-hydroxybenzoic acid (salicylic acid, precursor to aspirin). Reimer-Tiemann generates singlet dichlorocarbene ($:\\text{CCl}_2$) from $\\text{CHCl}_3/\\text{OH}^-$, which attacks the ortho position of phenoxide to yield salicylaldehyde after hydrolysis.',
      },
      {
        id: 'cal-11',
        category: 'conceptual',
        topic: 'Solvent-Controlled Bromination of Phenol (Water vs CS2)',
        statement:
          'Treating phenol with $\\text{Br}_2$ in water produces a white precipitate of $2,4,6$-tribromophenol instantly, whereas treating phenol with $\\text{Br}_2$ in $\\text{CS}_2$ at $273\\text{ K}$ yields predominantly monobrominated $p$-bromophenol. Why?',
        options: [
          'In polar water, phenol partly ionizes to the hyper-activating phenoxide ion ($\\text{PhO}^-$), driving rapid trisubstitution; in non-polar $\\text{CS}_2$, ionization is suppressed and only neutral $-\\text{OH}$ participates',
          '$\\text{CS}_2$ destroys bromine before it reacts',
          'Phenoxide ion is meta-directing in $\\text{CS}_2$',
          'Water acts as a Lewis acid catalyst stronger than $\\text{FeBr}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Ionization of phenol to $\\text{C}_6\\text{H}_5\\text{O}^-$ in aqueous medium enormously increases ring electron density and polarizes $\\text{Br}_2$, causing immediate $2,4,6$-trisubstitution; in low-polarity $\\text{CS}_2$ at $273\\text{ K}$, phenol remains un-ionized and selectively forms monobromophenol ($p$-major).',
      },
      {
        id: 'cal-12',
        category: 'conceptual',
        topic: 'Williamson Ether Synthesis: Avoiding E2 Elimination',
        statement:
          'To synthesize $tert$-butyl ethyl ether ($(\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{C}_2\\text{H}_5$) via Williamson synthesis in high yield, which pair of reactants MUST be selected?',
        options: [
          'Sodium $tert$-butoxide ($(\\text{CH}_3)_3\\text{CONa}$) + bromoethane ($\\text{CH}_3\\text{CH}_2\\text{Br}$)',
          'Sodium ethoxide ($\\text{C}_2\\text{H}_5\\text{ONa}$) + $2$-bromo-$2$-methylpropane ($(\\text{CH}_3)_3\\text{CBr}$)',
          '$tert$-Butanol + ethanol in cold $\\text{NaOH}$',
          'Sodium $tert$-butoxide + bromobenzene',
        ],
        correctIndex: 0,
        explanation:
          'Williamson ether synthesis proceeds via an $\\text{S}_\\text{N}2$ displacement, which requires a $1^\\circ$ (or methyl) alkyl halide. Using $3^\\circ$ $tert$-butyl bromide with ethoxide causes complete $E2$ elimination to $2$-methylpropene instead of ether formation.',
      },
      {
        id: 'cal-13',
        category: 'conceptual',
        topic: 'Cleavage of Unsymmetrical Ethers with HI (SN2 vs SN1)',
        statement:
          'Identify the products obtained upon heating (I) ethyl methyl ether ($\\text{C}_2\\text{H}_5\\text{OCH}_3$) and (II) $tert$-butyl methyl ether ($(\\text{CH}_3)_3\\text{COCH}_3$) each with $1\\text{ equiv.}$ of concentrated $\\text{HI}$:',
        options: [
          '(I) $\\text{CH}_3\\text{I} + \\text{C}_2\\text{H}_5\\text{OH}$ ($\\text{S}_\\text{N}2$ at less hindered methyl); (II) $(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{OH}$ ($\\text{S}_\\text{N}1$ via stable $3^\\circ$ $t$-$\\text{Bu}^+$)',
          '(I) $\\text{C}_2\\text{H}_5\\text{I} + \\text{CH}_3\\text{OH}$; (II) $\\text{CH}_3\\text{I} + (\\text{CH}_3)_3\\text{COH}$',
          'Both give exclusively $\\text{CH}_3\\text{I}$ and the larger alcohol',
          'Both give exclusively $\\text{CH}_3\\text{OH}$ and the larger alkyl iodide',
        ],
        correctIndex: 0,
        explanation:
          'When protonated ether carries only $1^\\circ$ or $2^\\circ$ groups ($\\text{Et}-\\text{O}^+\\text{H}-\\text{Me}$), $\\text{I}^-$ attacks the less sterically hindered alkyl carbon via $\\text{S}_\\text{N}2$, forming $\\text{CH}_3\\text{I} + \\text{C}_2\\text{H}_5\\text{OH}$. When one group is $3^\\circ$ (or benzyl/allyl), cleavage switches to $\\text{S}_\\text{N}1$ via the stable $t\\text{-Bu}^+$ cation, forming $t\\text{-BuI} + \\text{CH}_3\\text{OH}$.',
      },
      {
        id: 'cal-14',
        category: 'conceptual',
        topic: 'Cleavage of Alkyl Aryl Ethers (Anisole) with HI',
        statement:
          'Why does heating anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$) with concentrated $\\text{HI}$ ALWAYS yield phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) and iodomethane ($\\text{CH}_3\\text{I}$), and NEVER iodobenzene and methanol?',
        options: [
          'The $\\text{O}-\\text{C}(\\text{aryl})$ bond has partial double-bond character ($sp^2$ carbon) and neither $\\text{S}_\\text{N}2$ nor $\\text{S}_\\text{N}1$ (unstable phenyl cation) can occur at the aromatic carbon, so $\\text{I}^-$ cleanly attacks the $\\text{CH}_3$ carbon',
          'Methanol immediately dehydrates to ethene',
          'Iodide ion cannot dissolve in phenol',
          'Anisole protonates on the benzene ring rather than on oxygen',
        ],
        correctIndex: 0,
        explanation:
          'Protonation occurs at ether oxygen to give $\\text{Ph}-\\overset{+}{\\text{O}}\\text{H}-\\text{CH}_3$. Because cleavage of the strong $sp^2$ $\\text{C}_{\\text{aryl}}-\\text{O}$ bond is both electronically and sterically blocked, $\\text{I}^-$ displaces phenol by $\\text{S}_\\text{N}2$ attack on the $-\\text{CH}_3$ group.',
      },
      {
        id: 'cal-15',
        category: 'conceptual',
        topic: 'Selective Oxidation of Primary Alcohols to Aldehydes (PCC)',
        statement:
          'Which oxidizing agent selectively converts propan-$1$-ol into propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) in $\\text{CH}_2\\text{Cl}_2$ without over-oxidizing it to propanoic acid?',
        options: [
          'Pyridinium chlorochromate (PCC)',
          'Acidified potassium permanganate ($\\text{KMnO}_4/\\text{H}_2\\text{SO}_4$)',
          'Jones reagent ($\\text{CrO}_3/\\text{aq. H}_2\\text{SO}_4$)',
          'Warm concentrated $\\text{HNO}_3$',
        ],
        correctIndex: 0,
        explanation:
          'PCC ($\\text{C}_5\\text{H}_5\\text{NH}^+\\text{CrO}_3\\text{Cl}^-$) works in anhydrous $\\text{CH}_2\\text{Cl}_2$, where the absence of water prevents aldehyde hydrate formation and stops oxidation cleanly at the aldehyde stage.',
      },
      {
        id: 'cal-16',
        category: 'conceptual',
        topic: 'Methanol & Ethanol Industrial Preparation and Denaturation',
        statement:
          'Which statement correctly matches industrial alcohol production and denaturation?',
        options: [
          'Methanol (“wood spirit”) is synthesized from $\\text{CO} + 2\\text{H}_2$ over $\\text{ZnO}-\\text{Cr}_2\\text{O}_3$ at $573\\text{–}673\\text{ K}, 200\\text{–}300\\text{ atm}$; industrial ethanol is fermented from molasses by invertase and zymase and denatured with $\\text{CuSO}_4$ and pyridine',
          'Methanol is fermented by zymase from glucose while ethanol comes exclusively from water gas',
          'Denatured alcohol is $100\\%$ pure drinking ethanol chilled to $200\\text{ K}$',
          'Invertase directly converts sucrose into methanol and acetic acid',
        ],
        correctIndex: 0,
        explanation:
          'Catalytic hydrogenation of $\\text{CO}$ yields methanol; yeast enzymes invertase (sucrose $\\to$ glucose + fructose) and zymase (monosaccharides $\\to$ ethanol + $\\text{CO}_2$) produce ethanol, which is made unfit for drinking (denatured) with $\\text{CuSO}_4$ (colour) and pyridine/methanol (foul odour/toxicity).',
      },
      {
        id: 'cal-17',
        category: 'conceptual',
        topic: 'Boiling Point Comparison: Alcohols vs Ethers vs Hydrocarbons',
        statement:
          'Arrange ethanol ($\\text{M}=46$), methoxymethane ($\\text{M}=46$), and propane ($\\text{M}=44$) in DECREASING order of normal boiling point.',
        options: [
          'Ethanol ($351\\text{ K}$) $>$ Methoxymethane ($248\\text{ K}$) $>$ Propane ($231\\text{ K}$)',
          'Methoxymethane $>$ Ethanol $>$ Propane',
          'Ethanol $>$ Propane $>$ Methoxymethane',
          'Propane $>$ Methoxymethane $>$ Ethanol',
        ],
        correctIndex: 0,
        explanation:
          'Ethanol forms extensive intermolecular $\\text{O}-\\text{H}\\cdots\\text{O}$ hydrogen bonds ($351\\text{ K}$); methoxymethane has weak dipole–dipole attractions ($248\\text{ K}$); propane has only weak London dispersion forces ($231\\text{ K}$).',
      },
      {
        id: 'cal-18',
        category: 'conceptual',
        topic: 'Acid-Catalyzed Dehydration of Ethanol: Temperature Dependence',
        statement:
          'Treating excess ethanol with concentrated $\\text{H}_2\\text{SO}_4$ at $413\\text{ K}$ versus $443\\text{ K}$ yields predominantly which two different products?',
        options: [
          'Diethyl ether ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$) at $413\\text{ K}$; Ethene ($\\text{CH}_2=\\text{CH}_2$) at $443\\text{ K}$',
          'Ethene at $413\\text{ K}$; Diethyl ether at $443\\text{ K}$',
          'Ethyl hydrogen sulfate at $443\\text{ K}$; Acetylene at $413\\text{ K}$',
          'Ethanal at $413\\text{ K}$; Acetic acid at $443\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'At $413\\text{ K}$, intermolecular $\\text{S}_\\text{N}2$ nucleophilic substitution by a second ethanol molecule predominates to yield ethoxyethane (diethyl ether); at higher temperature ($443\\text{ K}$, entropy-favoured), unimolecular elimination yields ethene.',
      },
      {
        id: 'cal-19',
        category: 'numerical',
        topic: 'Alcohol Hydroxyl Count via Acetyl Chloride Stoichiometry',
        statement:
          'A polyhydric alcohol of molar mass $92\\text{ g mol}^{-1}$ (glycerol) reacts completely with excess $\\text{CH}_3\\text{COCl}$ in pyridine, gaining $126\\text{ g}$ in mass per mole of alcohol ($M_{\\text{acetyl}} - M_{\\text{H}} = 43 - 1 = 42\\text{ g mol}^{-1}$). How many $-\\text{OH}$ groups are present per molecule?',
        options: [
          '$3$',
          '$2$',
          '$4$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'Each acylated $-\\text{OH} \\to -\\text{OCOCH}_3$ adds $\\Delta M = 42\\text{ g mol}^{-1}$. Number of $-\\text{OH}$ groups $= \\frac{126}{42} = 3$.',
      },
      {
        id: 'cal-20',
        category: 'numerical',
        topic: 'Zerewitinoff Sodium Reaction: Dihydric Alcohol Gas Volume',
        statement:
          '$9.2\\text{ g}$ of anhydrous glycerol ($\\text{C}_3\\text{H}_8\\text{O}_3$, $M = 92\\text{ g mol}^{-1}$) is treated with excess metallic sodium. How many moles of $\\text{H}_2(g)$ are evolved?',
        options: [
          '$0.15\\text{ mol}$',
          '$0.30\\text{ mol}$',
          '$0.10\\text{ mol}$',
          '$0.05\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          '$9.2\\text{ g}$ glycerol $= 0.10\\text{ mol}$, containing $0.30\\text{ mol}$ of acidic $-\\text{OH}$ protons. Since $2\\,\\text{ROH} + 2\\text{Na} \\to 2\\,\\text{RONa} + \\text{H}_2$, moles of $\\text{H}_2 = \\frac{0.30}{2} = 0.15\\text{ mol}$.',
      },
      {
        id: 'cal-21',
        category: 'numerical',
        topic: 'Iodoform Positive Isomeric Alcohols of $C_4H_{10}O$',
        statement:
          'Among the $4$ constitutional alcohol isomers of formula $\\text{C}_4\\text{H}_{10}\\text{O}$, how many give a positive yellow precipitate in the iodoform test ($\\text{I}_2/\\text{NaOH}$)?',
        options: [
          '$1$ (butan-$2$-ol only)',
          '$2$ (butan-$1$-ol and butan-$2$-ol)',
          '$3$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'Iodoform positive alcohols must possess the $\\text{CH}_3\\text{CH(OH)}-$ unit (note ethanol is the only $1^\\circ$ alcohol that passes). Among $\\text{C}_4\\text{H}_{10}\\text{O}$ alcohols, only butan-$2$-ol ($\\text{CH}_3\\text{CH(OH)C}_2\\text{H}_5$) contains this motif.',
      },
      {
        id: 'cal-22',
        category: 'numerical',
        topic: 'Br2 Water Titration of Phenol',
        statement:
          '$4.70\\text{ g}$ of phenol ($M = 94\\text{ g mol}^{-1}$) is treated quantitatively with excess bromine water to form $2,4,6$-tribromophenol ($M = 331\\text{ g mol}^{-1}$). How many moles of $\\text{Br}_2$ are consumed and what theoretical mass of tribromophenol precipitates?',
        options: [
          '$0.15\\text{ mol }\\text{Br}_2,\\ 16.55\\text{ g}$',
          '$0.05\\text{ mol }\\text{Br}_2,\\ 8.65\\text{ g}$',
          '$0.10\\text{ mol }\\text{Br}_2,\\ 16.55\\text{ g}$',
          '$0.15\\text{ mol }\\text{Br}_2,\\ 33.10\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$n(\\text{phenol}) = \\frac{4.70}{94} = 0.050\\text{ mol}$. Because $1\\text{ mol}$ phenol consumes $3\\text{ mol }\\text{Br}_2$, $\\text{Br}_2$ used $= 0.15\\text{ mol}$, and mass of tribromophenol $= 0.050 \\times 331 = 16.55\\text{ g}$.',
      },
      {
        id: 'cal-23',
        category: 'numerical',
        topic: 'Zeisel Methoxy Estimation via AgI Precipitation',
        statement:
          'In a Zeisel methoxy determination, $0.270\\text{ g}$ of anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$, $M = 108\\text{ g mol}^{-1}$) is heated with concentrated $\\text{HI}$, and the evolved $\\text{CH}_3\\text{I}$ is passed into alcoholic $\\text{AgNO}_3$. What mass of $\\text{AgI}$ ($M = 235\\text{ g mol}^{-1}$) precipitates assuming $100\\%$ conversion?',
        options: [
          '$0.5875\\text{ g}$',
          '$0.2938\\text{ g}$',
          '$1.175\\text{ g}$',
          '$0.470\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          'Moles of anisole $= \\frac{0.270}{108} = 2.50 \\times 10^{-3}\\text{ mol} \\to 2.50 \\times 10^{-3}\\text{ mol CH}_3\\text{I} \\to 2.50 \\times 10^{-3}\\text{ mol AgI}$. Mass of $\\text{AgI} = 2.50 \\times 10^{-3} \\times 235 = 0.5875\\text{ g}$.',
      },
      {
        id: 'cal-24',
        category: 'numerical',
        topic: 'Ethanol Fermentation Yield from Sucrose',
        statement:
          'Complete anaerobic fermentation of $171\\text{ g}$ of sucrose ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M = 342\\text{ g mol}^{-1}$) produces how many moles of ethanol ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\to 4\\text{C}_2\\text{H}_5\\text{OH} + 4\\text{CO}_2$)?',
        options: [
          '$2.0\\text{ mol}$',
          '$1.0\\text{ mol}$',
          '$4.0\\text{ mol}$',
          '$0.5\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          '$171\\text{ g}$ sucrose $= 0.50\\text{ mol}$, which yields $4 \\times 0.50 = 2.0\\text{ mol}$ of ethanol (and $2.0\\text{ mol }\\text{CO}_2$).',
      },
      {
        id: 'cal-25',
        category: 'numerical',
        topic: 'Counting Secondary Alcohols of Formula $C_5H_{12}O$',
        statement:
          'How many constitutional isomers of formula $\\text{C}_5\\text{H}_{12}\\text{O}$ are SECONDARY ($2^\\circ$) alcohols?',
        options: [
          '$3$',
          '$2$',
          '$4$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'The $3$ constitutional $2^\\circ$ pentanols are pentan-$2$-ol (chiral), pentan-$3$-ol (achiral), and $3$-methylbutan-$2$-ol (chiral).',
      },
      {
        id: 'cal-26',
        category: 'numerical',
        topic: 'Esterification Equilibrium Yield ($K_c = 4$)',
        statement:
          'When $1.0\\text{ mol}$ of acetic acid and $1.0\\text{ mol}$ of ethanol are heated in a sealed vessel until equilibrium ($\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$, $K_c = 4.0$), what percentage of ethanol converts into ethyl acetate?',
        options: [
          '$66.7\\%$',
          '$50.0\\%$',
          '$80.0\\%$',
          '$75.0\\%$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{x^2}{(1-x)^2} = 4 \\implies \\frac{x}{1-x} = 2 \\implies x = \\frac{2}{3} \\approx 66.7\\%$.',
      },
      {
        id: 'cal-27',
        category: 'numerical',
        topic: 'Hydrogen Bonding Comparison: pKa Difference Between Phenol & Picric Acid',
        statement:
          'If phenol has $\\text{p}K_a = 10.0$ and $2,4,6$-trinitrophenol (picric acid) has $\\text{p}K_a = 0.4$, by approximately what factor is the acid dissociation constant $K_a$ of picric acid greater than that of phenol?',
        options: [
          '$10^{9.6}\\ (\\approx 4 \\times 10^9)$',
          '$25$',
          '$10^{4.0}$',
          '$9.6$',
        ],
        correctIndex: 0,
        explanation:
          '$\\Delta \\text{p}K_a = 10.0 - 0.4 = 9.6$, so $K_a(\\text{picric})/K_a(\\text{phenol}) = 10^{9.6} \\approx 4.0 \\times 10^9$.',
      },
      {
        id: 'cal-28',
        category: 'numerical',
        topic: 'Consumption of HI by Excess-HI Ether Cleavage',
        statement:
          'When $1.0\\text{ mol}$ of diethyl ether ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$) is heated with EXCESS concentrated $\\text{HI}$ so that the intermediate ethanol is also completely converted into ethyl iodide, how many moles of $\\text{HI}$ are consumed in total?',
        options: [
          '$2.0\\text{ mol}$',
          '$1.0\\text{ mol}$',
          '$3.0\\text{ mol}$',
          '$4.0\\text{ mol}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{ROR} + 2\\text{HI} \\xrightarrow{\\Delta} 2\\text{RI} + \\text{H}_2\\text{O}$',
        explanation:
          'First $\\text{Et}_2\\text{O} + \\text{HI} \\to \\text{EtI} + \\text{EtOH}$, then with excess hot $\\text{HI}$, $\\text{EtOH} + \\text{HI} \\to \\text{EtI} + \\text{H}_2\\text{O}$, consuming $2.0\\text{ mol HI}$ in total.',
      },
      {
        id: 'cal-29',
        category: 'numerical',
        topic: 'Total Number of Ethers with Formula $C_4H_{10}O$',
        statement:
          'How many structural (constitutional) ethers correspond to the molecular formula $\\text{C}_4\\text{H}_{10}\\text{O}$?',
        options: [
          '$3$',
          '$2$',
          '$4$',
          '$5$',
        ],
        correctIndex: 0,
        explanation:
          'The $3$ isomeric ethers are ethoxyethane ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$), $1$-methoxypropane ($\\text{CH}_3\\text{OCH}_2\\text{CH}_2\\text{CH}_3$), and $2$-methoxypropane ($\\text{CH}_3\\text{OCH(CH}_3)_2$).',
      },
      {
        id: 'cal-30',
        category: 'numerical',
        topic: 'Hydrolysis of Aspirin vs Acetylation of Salicylic Acid Stoichiometry',
        statement:
          '$13.8\\text{ g}$ of salicylic acid ($M = 138\\text{ g mol}^{-1}$) is completely acetylated with acetic anhydride in the presence of catalytic $\\text{H}_2\\text{SO}_4$ to form aspirin ($M = 180\\text{ g mol}^{-1}$). What is the theoretical mass of aspirin obtained?',
        options: [
          '$18.0\\text{ g}$',
          '$13.8\\text{ g}$',
          '$22.2\\text{ g}$',
          '$9.0\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$13.8\\text{ g}$ salicylic acid $= 0.10\\text{ mol}$, giving $0.10\\text{ mol}$ of aspirin ($2$-acetoxybenzoic acid) $= 0.10 \\times 180 = 18.0\\text{ g}$.',
      },
      {
        id: 'cal-31',
        category: 'challenger',
        topic: 'Substituted Phenol Acidity Order: Meta vs Para Methoxyphenol',
        statement:
          'Compare the acidity of $p$-methoxyphenol, $m$-methoxyphenol, and unsubstituted phenol in water. What is the TRUE decreasing order of $K_a$?',
        options: [
          '$m$-Methoxyphenol $>$ Phenol $>$ $p$-Methoxyphenol',
          '$p$-Methoxyphenol $>$ Phenol $>$ $m$-Methoxyphenol',
          'Phenol $>$ $m$-Methoxyphenol $>$ $p$-Methoxyphenol',
          '$p$-Methoxyphenol $>$ $m$-Methoxyphenol $>$ Phenol',
        ],
        correctIndex: 0,
        explanation:
          'At the $meta$ position, $-\\text{OCH}_3$ cannot exert its destabilizing $+R$ effect directly onto the phenoxide carbon, so only its electron-withdrawing $-I$ effect operates, making $m$-methoxyphenol ($\\text{p}K_a = 9.65$) MORE acidic than phenol ($10.0$). At the $para$ position, strong $+R$ electron donation destabilizes phenoxide and weakens acidity ($p$-methoxyphenol $\\text{p}K_a = 10.21$).',
      },
      {
        id: 'cal-32',
        category: 'challenger',
        topic: 'Pinacol-Pinacolone Carbocation Stability & Rearrangement',
        statement:
          'When $1,1$-diphenyl-$2$-methylpropane-$1,2$-diol ($\\text{Ph}_2\\text{C(OH)}-\\text{C(OH)(CH}_3)_2$) is heated with catalytic dilute $\\text{H}_2\\text{SO}_4$, which carbocation intermediate forms preferentially and what major ketone is produced?',
        options: [
          'Loss of $-\\text{OH}$ at the diphenyl carbon forms $\\text{Ph}_2\\overset{+}{\\text{C}}-\\text{C(OH)(CH}_3)_2$, followed by $1,2$-methyl shift to yield $3,3$-diphenylbutan-$2$-one ($\\text{Ph}_2\\text{C(CH}_3)\\text{COCH}_3$)',
          'Loss of $-\\text{OH}$ at the dimethyl carbon forms $(\\text{CH}_3)_2\\overset{+}{\\text{C}}-\\text{C(OH)Ph}_2$, followed by $1,2$-phenyl shift to $2$-methyl-$1,2$-diphenylpropan-$1$-one',
          'Simple dehydration forms an epoxide without rearrangement',
          'Both carbons lose $-\\text{OH}$ simultaneously to form a conjugated diene',
        ],
        correctIndex: 0,
        explanation:
          'Protonation removes the $-\\text{OH}$ group that yields the far more stable diaryl benzylic carbocation $\\text{Ph}_2\\overset{+}{\\text{C}}-\\text{C(OH)(CH}_3)_2$ rather than the dialkyl carbocation. Subsequent $1,2$-methyl migration from the adjacent carbon gives the protonated ketone $\\text{Ph}_2\\text{C(CH}_3)-\\text{C(OH}^+)\\text{CH}_3 \\to 3,3$-diphenylbutan-$2$-one.',
      },
      {
        id: 'cal-33',
        category: 'challenger',
        topic: 'Wagner-Meerwein Shift in Acid-Catalyzed Dehydration of Alcohols',
        statement:
          'Heating $3,3$-dimethylbutan-$2$-ol with concentrated $\\text{H}_2\\text{SO}_4$ produces which alkene as the MAJOR product?',
        options: [
          '$2,3$-Dimethylbut-$2$-ene (via $1,2$-methyl shift of the $2^\\circ$ carbocation)',
          '$3,3$-Dimethylbut-$1$-ene (without skeletal rearrangement)',
          '$2,3$-Dimethylbut-$1$-ene only',
          '$2$-Methylpent-$2$-ene',
        ],
        correctIndex: 0,
        explanation:
          'Initial dehydration forms the $2^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}-\\overset{+}{\\text{C}}\\text{HCH}_3$, which rapidly undergoes a $1,2$-methyl shift to the $3^\\circ$ carbocation $(\\text{CH}_3)_2\\overset{+}{\\text{C}}-\\text{CH}(\\text{CH}_3)_2$. Loss of an internal proton yields tetrasubstituted $2,3$-dimethylbut-$2$-ene ($\\approx 80\\%$).',
      },
      {
        id: 'cal-34',
        category: 'challenger',
        topic: 'Regioselective Epoxide Ring Opening: Basic ($\\text{S}_\\text{N}2$) vs Acidic ($\\text{S}_\\text{N}1$-like)',
        statement:
          'When $2$-methyloxirane (propylene oxide) reacts separately with (I) $\\text{CH}_3\\text{O}^-/\\text{CH}_3\\text{OH}$ and (II) $\\text{CH}_3\\text{OH}/\\text{H}_2\\text{SO}_4$, which major regioisomers are formed?',
        options: [
          '(I) $1$-Methoxypropan-$2$-ol (attack at less hindered $\\text{C}3$); (II) $2$-Methoxypropan-$1$-ol (attack at more substituted $\\text{C}2$ bearing greater $\\delta^+$)',
          '(I) $2$-Methoxypropan-$1$-ol; (II) $1$-Methoxypropan-$2$-ol',
          'Both conditions yield $1$-methoxypropan-$2$-ol exclusively',
          'Both conditions yield $2$-methoxypropan-$1$-ol exclusively',
        ],
        correctIndex: 0,
        explanation:
          'Under basic conditions ($\\text{S}_\\text{N}2$), steric hindrance dominates, directing $\\text{CH}_3\\text{O}^-$ to the primary epoxide carbon ($1$-methoxypropan-$2$-ol). Under acid catalysis, the protonated epoxide builds substantial $\\delta^+$ charge at the more substituted secondary carbon, directing $\\text{CH}_3\\text{OH}$ there ($2$-methoxypropan-$1$-ol).',
      },
      {
        id: 'cal-35',
        category: 'challenger',
        topic: 'Chemoselective Allylic Alcohol Oxidation with Active MnO2',
        statement:
          'Treating pent-$1$-en-$3,5$-diol ($\\text{CH}_2=\\text{CH}-\\text{CH(OH)}-\\text{CH}_2\\text{CH}_2\\text{OH}$) with activated $\\text{MnO}_2$ in neutral $\\text{CH}_2\\text{Cl}_2$ at room temperature selectively yields:',
        options: [
          '$5$-Hydroxypent-$1$-en-$3$-one ($\\text{CH}_2=\\text{CH}-\\text{CO}-\\text{CH}_2\\text{CH}_2\\text{OH}$)',
          '$3$-Hydroxypent-$4$-enal',
          '$3$-Oxopent-$4$-enoic acid',
          'Pent-$1$-ene-$3,5$-dione',
        ],
        correctIndex: 0,
        explanation:
          'Activated manganese dioxide ($\\text{MnO}_2$) selectively oxidizes allylic and benzylic alcohols to conjugated carbonyls while leaving isolated primary/secondary aliphatic alcohols completely unoxidized.',
      },
      {
        id: 'cal-36',
        category: 'challenger',
        topic: 'Intramolecular Williamson Synthesis of Cyclic Ethers',
        statement:
          'Treating $4$-bromobutan-$1$-ol ($\\text{HO}-\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2-\\text{Br}$) with aqueous $\\text{NaOH}$ yields cleanly:',
        options: [
          'Tetrahydrofuran (THF, a $5$-membered cyclic ether) via rapid intramolecular $\\text{S}_\\text{N}2$ cyclization',
          'Butane-$1,4$-diol exclusively via intermolecular hydrolysis',
          'But-$3$-en-$1$-ol via $E2$ elimination only',
          'Oxane (a $6$-membered cyclic ether)',
        ],
        correctIndex: 0,
        explanation:
          'Deprotonation gives the alkoxide $^-\\text{O}-(\\text{CH}_2)_4-\\text{Br}$, which undergoes entropically and enthalpically favoured $5$-exo-tet intramolecular $\\text{S}_\\text{N}2$ ring closure to tetrahydrofuran ($\\text{C}_4\\text{H}_8\\text{O}$).',
      },
      {
        id: 'cal-37',
        category: 'challenger',
        topic: 'Claisen Rearrangement of Allyl Phenyl Ether',
        statement:
          'Heating allyl phenyl ether ($\\text{C}_6\\text{H}_5-\\text{O}-\\text{CH}_2-\\text{CH}=\\text{CH}_2$) at $473\\text{ K}$ triggers a concerted $[3,3]$-sigmatropic Claisen rearrangement followed by tautomerization to yield predominantly:',
        options: [
          '$2$-Allylphenol ($o$-allylphenol)',
          '$p$-Propylphenol',
          'Phenyl propenyl ether',
          'Benzofuran',
        ],
        correctIndex: 0,
        explanation:
          'Concerted $[3,3]$-sigmatropic shift migrates the allyl group to the ortho carbon forming a cyclohexadienone intermediate, which rapidly enolizes to restore aromaticity and afford $2$-allylphenol.',
      },
      {
        id: 'cal-38',
        category: 'challenger',
        topic: 'Victor Meyer Colour Test for 1°, 2°, and 3° Alcohols',
        statement:
          'In Victor Meyer’s sequence ($\\text{ROH} \\xrightarrow{\\text{P}/\\text{I}_2} \\text{RI} \\xrightarrow{\\text{AgNO}_2} \\text{RNO}_2 \\xrightarrow{\\text{HNO}_2} \\xrightarrow{\\text{aq. NaOH}}$), which final colours distinguish $1^\\circ$, $2^\\circ$, and $3^\\circ$ alcohols, respectively?',
        options: [
          '$1^\\circ$ = blood-red (soluble sodium nitrolate); $2^\\circ$ = blue (pseudonitrol); $3^\\circ$ = colourless (no reaction with $\\text{HNO}_2$)',
          '$1^\\circ$ = blue; $2^\\circ$ = blood-red; $3^\\circ$ = green',
          '$1^\\circ$ = colourless; $2^\\circ$ = yellow; $3^\\circ$ = blood-red',
          'All three give a blood-red ferric complex',
        ],
        correctIndex: 0,
        explanation:
          'Primary nitroalkanes ($\\text{RCH}_2\\text{NO}_2$) form nitrolic acid with $\\text{HNO}_2$, dissolving in $\\text{NaOH}$ to give a blood-red solution; secondary nitroalkanes form blue pseudonitrols; tertiary nitroalkanes lack $\\alpha$-H and remain colourless.',
      },
      {
        id: 'cal-39',
        category: 'challenger',
        topic: 'Synthetic Comparison: Aspirin vs Oil of Wintergreen from Salicylic Acid',
        statement:
          'Treating salicylic acid ($2$-hydroxybenzoic acid) with (A) acetic anhydride / $\\text{H}_2\\text{SO}_4$ versus (B) methanol / catalytic $\\text{H}_2\\text{SO}_4$ produces which two medicinal/ester derivatives?',
        options: [
          '(A) Aspirin ($2$-acetoxybenzoic acid, acetylation of phenolic $-\\text{OH}$); (B) Oil of wintergreen (methyl $2$-hydroxybenzoate, esterification of $-\\text{COOH}$)',
          '(A) Methyl salicylate; (B) Aspirin',
          '(A) Phenyl salicylate (salol); (B) Benzoic acid',
          'Both reagents esterify the phenolic $-\\text{OH}$ identically',
        ],
        correctIndex: 0,
        explanation:
          'Acetic anhydride selectively acylates the phenolic $-\\text{OH}$ of salicylic acid to form aspirin, whereas $\\text{CH}_3\\text{OH}/\\text{H}^+$ esterifies its carboxylic acid group to form methyl salicylate (oil of wintergreen).',
      },
      {
        id: 'cal-40',
        category: 'challenger',
        topic: 'Darzens Stereochemistry: SOCl2 Neat vs SOCl2 + Pyridine',
        statement:
          'Reacting optically active $(R)$-butan-$2$-ol with thionyl chloride ($\\text{SOCl}_2$) in dioxane alone yields mainly $(R)$-$2$-chlorobutane (retention via $\\text{S}_\\text{N}i$), whereas performing the same reaction with $\\text{SOCl}_2$ in the presence of PYRIDINE yields $(S)$-$2$-chlorobutane (inversion). Why?',
        options: [
          'Pyridine reacts with liberated $\\text{HCl}$ to generate free nucleophilic $\\text{Cl}^-$ (pyridinium chloride), which displaces the chlorosulfite leaving group from the backside via $\\text{S}_\\text{N}2$ inversion rather than intramolecular frontside $\\text{S}_\\text{N}i$ delivery',
          'Pyridine protonates the oxygen to generate a planar carbocation ($\\text{S}_\\text{N}1$)',
          'Dioxane reverses optical rotation sign without changing absolute configuration',
          'Pyridine oxidizes butan-$2$-ol directly to butanone',
        ],
        correctIndex: 0,
        explanation:
          'In dioxane alone, the alkyl chlorosulfite collapses intramolecularly via a tight ion pair ($\\text{S}_\\text{N}i$) delivering $\\text{Cl}$ from the same face (retention). Added pyridine deprotonates $\\text{HCl}$ to free $\\text{Cl}^-$ nucleophile, triggering normal backside $\\text{S}_\\text{N}2$ displacement with clean inversion.',
      },
    ],
  },

  'chem-aldehydes': {
    chapterLabel: 'Chapter 17',
    title: 'Aldehydes, Ketones & Carboxylic Acids — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (18 Conceptual, 12 Numerical, 10 Challengers) covering carbonyl preparation, nucleophilic addition reactivity, Tollens/Fehling/haloform distinctions, aldol and Cannizzaro reactions, carboxylic acid dimerization and acidity trends, and HVZ halogenation.',
    storageKey: 'imp_q_chem_aldehydes_v1',
    questions: [
      {
        id: 'cald-1',
        category: 'conceptual',
        topic: 'Carbonyl Structure, Hybridization & Polarity vs Ethers',
        statement:
          'Why do aldehydes and ketones possess substantially higher boiling points and larger dipole moments ($\\mu \\approx 2.3\\text{–}2.8\\text{ D}$) than ethers of comparable molecular mass?',
        options: [
          'Resonance contribution from the dipolar structure $\\overset{+}{\\text{C}}-\\overset{-}{\\text{O}}$ strongly polarizes the $sp^2$ carbonyl $\\text{C}=\\text{O}$ bond, creating strong intermolecular dipole–dipole attractions',
          'Aldehydes and ketones form extensive intermolecular $\\text{O}-\\text{H}\\cdots\\text{O}$ hydrogen bonds',
          'Carbonyl carbons are $sp$ hybridized with $180^\\circ$ bond angles',
          'Ethers have zero oxygen lone pairs',
        ],
        correctIndex: 0,
        explanation:
          'The $\\text{C}=\\text{O}$ $\\pi$-bond is readily polarized toward electronegative oxygen ($\\text{C}=\\text{O} \\leftrightarrow \\text{C}^+-\\text{O}^-$), raising the molecular dipole moment well above that of $\\text{C}-\\text{O}-\\text{C}$ ethers ($\\mu \\approx 1.2\\text{ D}$) and increasing dipole–dipole boiling points (though still below H-bonded alcohols).',
      },
      {
        id: 'cald-2',
        category: 'conceptual',
        topic: 'Selective Aldehyde Syntheses: Rosenmund, Stephen, DIBAL-H & Etard',
        statement:
          'Which named reagent sequence converts an arylmethyl group ($\\text{Ar}-\\text{CH}_3$) selectively into an aromatic aldehyde ($\\text{Ar}-\\text{CHO}$) via a brown chromium complex without oxidizing it to a carboxylic acid?',
        options: [
          'Chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) in $\\text{CS}_2$ followed by $\\text{H}_3\\text{O}^+$ (Etard reaction)',
          'Hot alkaline $\\text{KMnO}_4$ followed by $\\text{H}_3\\text{O}^+$',
          'Jones reagent ($\\text{CrO}_3/\\text{H}_2\\text{SO}_4$)',
          'Lithium aluminium hydride ($\\text{LiAlH}_4$) in ether',
        ],
        correctIndex: 0,
        explanation:
          'In the Etard reaction, $\\text{CrO}_2\\text{Cl}_2$ oxidizes toluene to a precipitated chromium complex $[\\text{C}_6\\text{H}_5\\text{CH(OCrOHCl}_2)_2]$, halting further oxidation until hydrolysis liberates benzaldehyde cleanly.',
      },
      {
        id: 'cald-3',
        category: 'conceptual',
        topic: 'Preventing Over-Oxidation of Toluene with CrO3 / Acetic Anhydride',
        statement:
          'When toluene reacts with $\\text{CrO}_3$ in acetic anhydride at $273\\text{–}283\\text{ K}$, oxidation stops at the aldehyde oxidation state rather than proceeding to benzoic acid. Why?',
        options: [
          'The nascent aldehyde is trapped immediately as insoluble benzylidene diacetate, $\\text{C}_6\\text{H}_5\\text{CH(OCOCH}_3)_2$, protecting it from further oxidation until acid hydrolysis',
          'Acetic anhydride reduces benzoic acid back to benzaldehyde',
          '$\\text{CrO}_3$ reacts exclusively with acetic anhydride to form methane',
          'Benzaldehyde is more strongly oxidizing than $\\text{CrO}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Conversion to gem-diacetate removes the oxidizable $-\\text{CHO}$ functionality during the $\\text{CrO}_3$ treatment; subsequent warming with aqueous acid hydrolyzes the diacetate cleanly to benzaldehyde.',
      },
      {
        id: 'cald-4',
        category: 'conceptual',
        topic: 'Dialkylcadmium & DIBAL-H Chemoselectivity',
        statement:
          'What happens when (A) propanoyl chloride reacts with dimethylcadmium ($(\\text{CH}_3)_2\\text{Cd}$), and (B) methyl hexanoate reacts with DIBAL-H at $-78^\\circ\\text{C}$ followed by $\\text{H}_2\\text{O}$, respectively?',
        options: [
          '(A) Butan-$2$-one (ketone stops cleanly without $3^\\circ$ alcohol over-addition); (B) Hexanal (ester stops cleanly at aldehyde)',
          '(A) $2$-Methylbutan-$2$-ol; (B) Hexan-$1$-ol',
          '(A) Propanal; (B) Hexanoic acid',
          'Neither reagent reacts at $-78^\\circ\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          '$(\\text{CH}_3)_2\\text{Cd}$ is milder than $\\text{CH}_3\\text{MgBr}$: it acylates $\\text{RCOCl}$ to a ketone without adding a second time to form a $3^\\circ$ alcohol. Cold DIBAL-H reduces esters and nitriles cleanly to aldehydes upon hydrolysis.',
      },
      {
        id: 'cald-5',
        category: 'conceptual',
        topic: 'Relative Nucleophilic Addition Reactivity: Aldehydes vs Ketones',
        statement:
          'Arrange methanal ($\\text{HCHO}$), ethanal ($\\text{CH}_3\\text{CHO}$), and propanone ($\\text{CH}_3\\text{COCH}_3$) in DECREASING order of reactivity toward nucleophilic addition ($\\text{HCN}$ / $\\text{NaHSO}_3$), and identify the governing factors.',
        options: [
          '$\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{CH}_3\\text{COCH}_3$ (increasing steric crowding and $+I$ electron release progressively disfavour addition)',
          '$\\text{CH}_3\\text{COCH}_3 > \\text{CH}_3\\text{CHO} > \\text{HCHO}$',
          '$\\text{CH}_3\\text{CHO} > \\text{HCHO} > \\text{CH}_3\\text{COCH}_3$',
          'All three react at identical rates',
        ],
        correctIndex: 0,
        explanation:
          'Each alkyl substituent increases steric hindrance in the crowded tetrahedral addition adduct ($sp^2 \\to sp^3$) and donates electron density ($+I$) to reduce carbonyl $\\delta^+$ electrophilicity, making $\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{CH}_3\\text{COCH}_3$.',
      },
      {
        id: 'cald-6',
        category: 'conceptual',
        topic: 'Optimum pH Window (~3.5) for Imine / Hydrazone / Semicarbazone Formation',
        statement:
          'Addition-elimination reactions of aldehydes and ketones with ammonia derivatives ($\\text{H}_2\\text{N}-\\text{G}$, such as $\\text{NH}_2\\text{OH}$ or $2,4$-DNP) proceed fastest at a weakly acidic $\\text{pH}$ of $3.5\\text{–}4.5$. Why do BOTH strongly acidic ($\\text{pH} < 1$) and strongly basic ($\\text{pH} > 10$) media retard the reaction?',
        options: [
          'Strong acid protonates the nucleophilic $\\text{H}_2\\text{N}-\\text{G}$ into inactive $\\text{H}_3\\overset{+}{\\text{N}}-\\text{G}$; strong base suppresses protonation of the carbonyl/carbinolamine oxygen needed to catalyze dehydration',
          'Strong acid hydrolyzes the carbonyl oxygen to water while base precipitates the ketone',
          'Hydrazones decompose into carboxylic acids at $\\text{pH } 4$',
          'Only at $\\text{pH } 3.5$ does carbon become $sp$ hybridized',
        ],
        correctIndex: 0,
        explanation:
          'At $\\text{pH } 3.5\\text{–}4.5$, enough unprotonated free $\\text{H}_2\\text{N}-\\text{G}$ nucleophile remains to attack $\\text{C}=\\text{O}$, while sufficient $\\text{H}^+$ is available to protonate the intermediate $-\\text{OH}$ into a good $\\text{H}_2\\text{O}$ leaving group.',
      },
      {
        id: 'cald-7',
        category: 'conceptual',
        topic: 'Semicarbazide Regioselectivity at Nitrogen',
        statement:
          'Semicarbazide ($\\text{H}_2\\text{N}^{(1)}-\\text{CO}-\\text{NH}^{(2)}-\\text{NH}_2^{(3)}$) contains two $-\\text{NH}_2$ groups. Which nitrogen atom condenses with a ketone to form a semicarbazone, and why?',
        options: [
          'The terminal hydrazinic $-\\text{NH}_2^{(3)}$ farthest from the $\\text{C}=\\text{O}$ group, because the amide $-\\text{NH}_2^{(1)}$ lone pair is delocalized into the carbonyl and is far less nucleophilic',
          'The amide $-\\text{NH}_2^{(1)}$ next to $\\text{C}=\\text{O}$, because carbonyl withdrawal activates it',
          'The internal $-\\text{NH}^{(2)}-$ group exclusively',
          'Both $-\\text{NH}_2$ groups react equally',
        ],
        correctIndex: 0,
        explanation:
          'Resonance $\\text{H}_2\\text{N}-\\text{C}(=\\text{O})-\\leftrightarrow \\text{H}_2\\overset{+}{\\text{N}}=\\text{C}(\\text{O}^-)-$ ties up the lone pair on $\\text{N}^{(1)}$, whereas $\\text{N}^{(3)}$ is insulated by $\\text{N}^{(2)}$ and retains full nucleophilic availability (plus $\\alpha$-effect enhancement).',
      },
      {
        id: 'cald-8',
        category: 'conceptual',
        topic: 'Clemmensen vs Wolff-Kishner Reduction Chemoselectivity',
        statement:
          'To convert $4$-hydroxycyclohexan-$1$-one cleanly into cyclohexanol ($\\text{C}=\\text{O} \\to \\text{CH}_2$) without causing dehydration or substitution of the secondary $-\\text{OH}$ group, which deoxygenation method MUST be chosen?',
        options: [
          'Wolff-Kishner reduction ($\\text{NH}_2\\text{NH}_2$, then $\\text{KOH}$ in ethylene glycol, $\\Delta$)',
          'Clemmensen reduction ($\\text{Zn-Hg} / \\text{conc. HCl}$)',
          'Refluxing with $\\text{HI} / \\text{red P}$',
          'Heating with concentrated $\\text{H}_2\\text{SO}_4$',
        ],
        correctIndex: 0,
        explanation:
          'Clemmensen reduction uses boiling concentrated $\\text{HCl}$, which converts or dehydrates acid-sensitive $-\\text{OH}$ groups into chlorides/alkenes. Wolff-Kishner operates under strongly basic conditions where alcohols remain completely intact.',
      },
      {
        id: 'cald-9',
        category: 'conceptual',
        topic: 'Tollens’ Test vs Fehling’s Test Scope (Aliphatic vs Aromatic Aldehydes)',
        statement:
          'How do Tollens’ reagent ($[\\text{Ag(NH}_3)_2]^+$) and Fehling’s solution ($\\text{Cu}^{2+}$ in alkaline tartrate) compare when tested separately on ethanal, benzaldehyde, and propanone?',
        options: [
          'Tollens’ gives a silver mirror with BOTH ethanal and benzaldehyde (negative for propanone); Fehling’s gives a red $\\text{Cu}_2\\text{O}$ precipitate with ethanal ONLY (benzaldehyde and propanone are negative)',
          'Both reagents test positive for benzaldehyde and propanone',
          'Fehling’s reduces benzaldehyde while Tollens’ fails for aromatic aldehydes',
          'Neither reagent oxidizes ethanal',
        ],
        correctIndex: 0,
        explanation:
          'Tollens’ reagent ($E^\\circ$ higher) oxidizes both aliphatic and aromatic aldehydes, whereas weaker Fehling’s solution oxidizes aliphatic aldehydes cleanly but fails with aromatic aldehydes like benzaldehyde (and simple ketones).',
      },
      {
        id: 'cald-10',
        category: 'conceptual',
        topic: 'Aldol vs Cannizzaro Conditions & $\\alpha$-Hydrogen Requirement',
        statement:
          'Treating an aldehyde with dilute aqueous $\\text{NaOH}$ yields a $\\beta$-hydroxyaldehyde (aldol) ONLY if the aldehyde possesses at least one $\\alpha$-hydrogen, whereas aldehydes lacking $\\alpha$-hydrogens undergo disproportionation (Cannizzaro reaction) in concentrated $\\text{NaOH}$. Which pair undergoes Cannizzaro disproportionation?',
        options: [
          'Methanal ($\\text{HCHO}$) and $2,2$-dimethylpropanal ($(\\text{CH}_3)_3\\text{CCHO}$)',
          'Ethanal ($\\text{CH}_3\\text{CHO}$) and propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
          'Phenylacetaldehyde ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CHO}$) and ethanal',
          '$2$-Methylpropanal and butanal',
        ],
        correctIndex: 0,
        explanation:
          'Both $\\text{HCHO}$ and $(\\text{CH}_3)_3\\text{C}-\\text{CHO}$ (as well as $\\text{C}_6\\text{H}_5\\text{CHO}$) lack $\\alpha$-hydrogens on the carbon attached to $-\\text{CHO}$, so they cannot enolize for aldol condensation and instead undergo base-induced hydride transfer (Cannizzaro reaction).',
      },
      {
        id: 'cald-11',
        category: 'conceptual',
        topic: 'Crossed Cannizzaro Regioselectivity ($HCHO + ArCHO$)',
        statement:
          'When an equimolar mixture of benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$) and formaldehyde ($\\text{HCHO}$) is warmed with $50\\%$ aqueous $\\text{NaOH}$, which two organic products predominate?',
        options: [
          'Benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$) and sodium formate ($\\text{HCOONa}$)',
          'Sodium benzoate ($\\text{C}_6\\text{H}_5\\text{COONa}$) and methanol ($\\text{CH}_3\\text{OH}$)',
          'Benzoic acid and methanoic acid only',
          'Cinnamaldehyde and water',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{OH}^-$ attacks the much less sterically hindered, far more electrophilic $\\text{HCHO}$ faster to form the oxyanion adduct, which transfers a hydride to benzaldehyde—so $\\text{HCHO}$ is selectively oxidized to formate while $\\text{C}_6\\text{H}_5\\text{CHO}$ is reduced to benzyl alcohol.',
      },
      {
        id: 'cald-12',
        category: 'conceptual',
        topic: 'Iodoform Test ($I_2 / NaOH$) Structural Requirement',
        statement:
          'Which of the following compounds does NOT give a yellow precipitate of iodoform ($\\text{CHI}_3$) when warmed with $\\text{I}_2$ and aqueous $\\text{NaOH}$?',
        options: [
          'Pentan-$3$-one ($\\text{CH}_3\\text{CH}_2\\text{COCH}_2\\text{CH}_3$)',
          'Ethanal ($\\text{CH}_3\\text{CHO}$)',
          'Pentan-$2$-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_3$)',
          'Propan-$2$-ol ($\\text{CH}_3\\text{CH(OH)CH}_3$)',
        ],
        correctIndex: 0,
        explanation:
          'A positive haloform test requires either a $\\text{CH}_3\\text{C}(=\\text{O})-$ unit or a $\\text{CH}_3\\text{CH(OH)}-$ unit oxidizable to $\\text{CH}_3\\text{CO}-$. Pentan-$3$-one is a symmetrical ethyl ketone lacking a $\\text{CH}_3\\text{CO}-$ group and tests negative.',
      },
      {
        id: 'cald-13',
        category: 'conceptual',
        topic: 'Carboxylic Acid Vapour-Phase Dimerization & Boiling Point',
        statement:
          'Why do simple carboxylic acids ($\\text{RCOOH}$) have even higher boiling points than alcohols of comparable molar mass and exhibit an apparent molar mass nearly double their formula mass in benzene or the vapour phase?',
        options: [
          'Two carboxylic acid molecules associate via TWO strong cyclic $\\text{O}-\\text{H}\\cdots\\text{O}=\\text{C}$ hydrogen bonds forming a stable eight-membered dimer ring that resists dissociation even on vaporization',
          'Carboxylic acids polymerize covalently into polyanhydrides in benzene',
          'Carboxylic acids exist solely as ion pairs $\\text{RCOO}^-\\text{H}^+$ in the gas phase',
          'Alkyl chains interlock tightly via London forces',
        ],
        correctIndex: 0,
        explanation:
          'Each carboxylic acid dimerizes symmetrically via two strong hydrogen bonds ($\\Delta H \\approx -60\\text{ kJ mol}^{-1}$ total), surviving largely intact in non-polar solvents like benzene and in the vapour phase.',
      },
      {
        id: 'cald-14',
        category: 'conceptual',
        topic: 'Acidity of Carboxylic Acids vs Inductive Substituents & Phenyl Group',
        statement:
          'What is the TRUE decreasing order of acid strength ($K_a$) in water among $\\text{CF}_3\\text{COOH}$, $\\text{ClCH}_2\\text{COOH}$, $\\text{HCOOH}$, $\\text{C}_6\\text{H}_5\\text{COOH}$, and $\\text{CH}_3\\text{COOH}$?',
        options: [
          '$\\text{CF}_3\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{C}_6\\text{H}_5\\text{COOH} > \\text{CH}_3\\text{COOH}$',
          '$\\text{CF}_3\\text{COOH} > \\text{CH}_3\\text{COOH} > \\text{C}_6\\text{H}_5\\text{COOH} > \\text{HCOOH} > \\text{ClCH}_2\\text{COOH}$',
          '$\\text{HCOOH} > \\text{C}_6\\text{H}_5\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{CF}_3\\text{COOH} > \\text{CH}_3\\text{COOH}$',
          '$\\text{C}_6\\text{H}_5\\text{COOH} > \\text{CH}_3\\text{COOH} > \\text{HCOOH} > \\text{ClCH}_2\\text{COOH} > \\text{CF}_3\\text{COOH}$',
        ],
        correctIndex: 0,
        explanation:
          'Measured $\\text{p}K_a$ values confirm $\\text{CF}_3\\text{COOH}$ ($0.23$) $>$ $\\text{ClCH}_2\\text{COOH}$ ($2.87$) $>$ $\\text{HCOOH}$ ($3.75$) $>$ $\\text{C}_6\\text{H}_5\\text{COOH}$ ($4.20$, where $-I$ of $sp^2$ phenyl beats $+I$ of methyl in $\\text{CH}_3\\text{COOH}$ at $4.76$).',
      },
      {
        id: 'cald-15',
        category: 'conceptual',
        topic: 'Hell-Volhard-Zelinsky (HVZ) Reaction Requirement',
        statement:
          'Treating a carboxylic acid with $\\text{Br}_2$ and a catalytic amount of red phosphorus followed by $\\text{H}_2\\text{O}$ (HVZ reaction) introduces a bromine atom specifically at the $\\alpha$-carbon. Which acid CANNOT undergo the HVZ reaction?',
        options: [
          'Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) or $2,2$-dimethylpropanoic acid ($(\\text{CH}_3)_3\\text{CCOOH}$)',
          'Propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)',
          'Acetic acid ($\\text{CH}_3\\text{COOH}$)',
          '$3$-Methylbutanoic acid',
        ],
        correctIndex: 0,
        explanation:
          'The HVZ reaction proceeds via enolization of the acyl bromide intermediate ($\\text{RCH}_2\\text{COBr} \\rightleftharpoons \\text{RCH}=\\text{C(OH)Br}$) and strictly requires at least one $\\alpha$-hydrogen on the carbon adjacent to $-\\text{COOH}$.',
      },
      {
        id: 'cald-16',
        category: 'conceptual',
        topic: 'Reducing Behaviour of Formic Acid (HCOOH) Anomaly',
        statement:
          'Unlike acetic acid and benzoic acid, formic acid ($\\text{HCOOH}$) reduces Tollens’ reagent, Fehling’s solution, and mercuric chloride ($\\text{HgCl}_2$). Why?',
        options: [
          'Formic acid uniquely contains both a carboxylic acid group and an aldehydic $\\text{H}-\\text{C}(=\\text{O})-$ fragment, allowing easy oxidation to $\\text{CO}_2 + \\text{H}_2\\text{O}$',
          'Formic acid dimerizes in water into glyoxal',
          'Formic acid is weaker than acetic acid',
          'Acetic acid lacks an $\\text{O}-\\text{H}$ bond',
        ],
        correctIndex: 0,
        explanation:
          'Structurally $\\text{H}-\\text{CO}-\\text{OH}$ retains a free formyl hydrogen attached directly to the carbonyl carbon, giving it reducing properties similar to aldehydes and oxidizing smoothly to carbonic acid ($\\text{H}_2\\text{O} + \\text{CO}_2$).',
      },
      {
        id: 'cald-17',
        category: 'conceptual',
        topic: 'Electrophilic Ring Substitution in Benzaldehyde vs Benzoic Acid',
        statement:
          'On nitration with $\\text{HNO}_3/\\text{H}_2\\text{SO}_4$, benzaldehyde and benzoic acid both react more slowly than benzene and yield mainly the $meta$-nitro derivative, and benzoic acid fails to undergo Friedel-Crafts alkylation/acylation. Why?',
        options: [
          'Both $-\\text{CHO}$ and $-\\text{COOH}$ are strongly electron-withdrawing ($-R, -I$) $meta$-directors; additionally $-\\text{COOH}$ coordinates tightly with $\\text{AlCl}_3$, blocking Friedel-Crafts catalysis',
          'Both groups are $ortho/para$-directing activators',
          'Benzoic acid decarboxylates instantly to benzene in $\\text{HNO}_3$',
          '$\\text{AlCl}_3$ reduces $-\\text{COOH}$ to $-\\text{CH}_3$',
        ],
        correctIndex: 0,
        explanation:
          'Carbonyl groups attached directly to the ring withdraw $\\pi$-electron density from $o/p$ carbons ($-R$), leaving $meta$ substitution relatively less disfavoured. Moreover, Lewis acid $\\text{AlCl}_3$ binds to the carboxyl group and shuts down Friedel-Crafts reactions.',
      },
      {
        id: 'cald-18',
        category: 'conceptual',
        topic: 'Industrial & Everyday Uses of Aldehydes, Ketones, and Carboxylic Acids',
        statement:
          'Identify the correct commercial/synthetic pairing from NCERT: (I) $40\\%$ aqueous formaldehyde, (II) hexanedioic acid (adipic acid) + hexamethylenediamine, (III) sodium benzoate.',
        options: [
          '(I) Formalin (biological specimen preservative & Bakelite monomer); (II) Nylon-$6,6$ polymer; (III) Food preservative',
          '(I) Vinegar; (II) Nylon-$6$; (III) Anesthetic',
          '(I) Nail polish remover; (II) Bakelite; (III) Perfume ester',
          '(I) Tear gas; (II) Teflon; (III) Antifreeze',
        ],
        correctIndex: 0,
        explanation:
          'Formalin ($40\\%$ aq. $\\text{HCHO}$) preserves biological specimens and forms urea-formaldehyde/Bakelite resins; adipic acid condenses with hexamethylenediamine to form Nylon-$6,6$; sodium benzoate is a widely used food preservative.',
      },
      {
        id: 'cald-19',
        category: 'numerical',
        topic: 'Crossed Aldol Condensation Product Count ($CH_3CHO + CH_3CH_2CHO$)',
        statement:
          'When an equimolar mixture of ethanal ($\\text{CH}_3\\text{CHO}$) and propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) is warmed with dilute aqueous $\\text{NaOH}$ followed by dehydration, how many distinct constitutional $\\alpha,\\beta$-unsaturated aldehyde products are obtained?',
        options: [
          '$4$',
          '$2$',
          '$3$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'Each aldehyde has $\\alpha$-hydrogens and can act as both nucleophile (enolate) and electrophile: $2$ self-aldol products (but-$2$-enal and $2$-methylpent-$2$-enal) plus $2$ crossed-aldol products ($2$-methylbut-$2$-enal and pent-$2$-enal) $= 4$ constitutional products.',
      },
      {
        id: 'cald-20',
        category: 'numerical',
        topic: 'Iodoform Stoichiometry for Methyl Ketone',
        statement:
          'In the balanced iodoform reaction of acetone ($\\text{CH}_3\\text{COCH}_3 + x\\,\\text{I}_2 + y\\,\\text{NaOH} \\to \\text{CHI}_3 + \\text{CH}_3\\text{COONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}$), what are $x$ and $y$?',
        options: [
          '$x = 3,\\ y = 4$',
          '$x = 3,\\ y = 3$',
          '$x = 2,\\ y = 4$',
          '$x = 4,\\ y = 6$',
        ],
        correctIndex: 0,
        explanation:
          'Exhaustive $\\alpha$-triiodination consumes $3\\text{ I}_2$ and $3\\text{ NaOH}$ to form $\\text{CI}_3\\text{COCH}_3$ (plus $3\\text{ NaI} + 3\\text{ H}_2\\text{O}$), and cleavage requires $1$ more $\\text{NaOH}$ to form $\\text{CH}_3\\text{COONa} + \\text{CHI}_3$: total $x = 3$, $y = 4$.',
      },
      {
        id: 'cald-21',
        category: 'numerical',
        topic: 'Tollens’ Silver Mirror Mass Yield',
        statement:
          '$2.20\\text{ g}$ of ethanal ($\\text{CH}_3\\text{CHO}$, $M = 44\\text{ g mol}^{-1}$) is warmed with excess Tollens’ reagent ($\\text{RCHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\to \\text{RCOO}^- + 2\\text{Ag}\\downarrow + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}$). What mass of metallic silver ($M_{\\text{Ag}} = 108\\text{ g mol}^{-1}$) is deposited?',
        options: [
          '$10.8\\text{ g}$',
          '$5.40\\text{ g}$',
          '$21.6\\text{ g}$',
          '$2.70\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$2.20\\text{ g}$ ethanal $= 0.050\\text{ mol}$. Since $1\\text{ mol}$ aldehyde precipitates $2\\text{ mol Ag}$, $n(\\text{Ag}) = 0.10\\text{ mol} = 0.10 \\times 108 = 10.8\\text{ g}$.',
      },
      {
        id: 'cald-22',
        category: 'numerical',
        topic: 'Molar Mass of Monocarboxylic Acid via Silver Salt Ignition',
        statement:
          '$0.334\\text{ g}$ of the dry silver salt ($\\text{RCOOAg}$) of a saturated aliphatic monocarboxylic acid leaves $0.216\\text{ g}$ of pure metallic silver upon strong ignition ($M_{\\text{Ag}} = 108\\text{ g mol}^{-1}$). What is the molar mass of the parent carboxylic acid $\\text{RCOOH}$?',
        options: [
          '$60\\text{ g mol}^{-1}$ ($\\text{CH}_3\\text{COOH}$)',
          '$46\\text{ g mol}^{-1}$ ($\\text{HCOOH}$)',
          '$74\\text{ g mol}^{-1}$ ($\\text{C}_2\\text{H}_5\\text{COOH}$)',
          '$88\\text{ g mol}^{-1}$ ($\\text{C}_3\\text{H}_7\\text{COOH}$)',
        ],
        correctIndex: 0,
        explanation:
          'Moles of $\\text{Ag} = \\frac{0.216}{108} = 2.0 \\times 10^{-3}\\text{ mol} = \\text{moles of }\\text{RCOOAg}$. Hence $M(\\text{RCOOAg}) = \\frac{0.334}{2.0 \\times 10^{-3}} = 167\\text{ g mol}^{-1}$, and replacing $\\text{Ag}$ ($108$) by $\\text{H}$ ($1$) gives $M(\\text{RCOOH}) = 167 - 107 = 60\\text{ g mol}^{-1}$ (acetic acid).',
      },
      {
        id: 'cald-23',
        category: 'numerical',
        topic: 'Degree of Dissociation & pH of Weak Carboxylic Acid',
        statement:
          'A $0.10\\text{ M}$ aqueous solution of acetic acid ($K_a = 1.8 \\times 10^{-5}$) is prepared at $298\\text{ K}$. What is its approximate $\\text{pH}$? ($\\log_{10} 1.34 = 0.127$.)',
        options: [
          '$2.87$',
          '$1.00$',
          '$4.74$',
          '$3.74$',
        ],
        correctIndex: 0,
        keyFormula: '$[\\text{H}^+] \\approx \\sqrt{K_a c}$',
        explanation:
          '$[\\text{H}^+] \\approx \\sqrt{1.8 \\times 10^{-5} \\times 0.10} = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}\\text{ M}$, so $\\text{pH} = 3 - \\log_{10}(1.34) = 3 - 0.127 \\approx 2.87$.',
      },
      {
        id: 'cald-24',
        category: 'numerical',
        topic: 'Cannizzaro Stoichiometry ($C_6H_5CHO + KOH$)',
        statement:
          'Treating $21.2\\text{ g}$ of benzaldehyde ($M = 106\\text{ g mol}^{-1}$) completely with $50\\%$ aqueous $\\text{KOH}$ yields what theoretical mass of benzyl alcohol ($M = 108\\text{ g mol}^{-1}$)?',
        options: [
          '$10.8\\text{ g}$',
          '$21.6\\text{ g}$',
          '$5.4\\text{ g}$',
          '$12.2\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$n(\\text{C}_6\\text{H}_5\\text{CHO}) = \\frac{21.2}{106} = 0.20\\text{ mol}$. Because $2\\text{ mol}$ benzaldehyde disproportionate into $1\\text{ mol}$ benzyl alcohol + $1\\text{ mol}$ potassium benzoate, $n(\\text{PhCH}_2\\text{OH}) = 0.10\\text{ mol} = 10.8\\text{ g}$.',
      },
      {
        id: 'cald-25',
        category: 'numerical',
        topic: 'Counting Carbonyl Isomers of $C_5H_{10}O$',
        statement:
          'How many constitutional aldehyde AND ketone isomers combined possess the molecular formula $\\text{C}_5\\text{H}_{10}\\text{O}$?',
        options: [
          '$7$ ($4$ aldehydes + $3$ ketones)',
          '$6$ ($3$ aldehydes + $3$ ketones)',
          '$5$ ($3$ aldehydes + $2$ ketones)',
          '$8$ ($5$ aldehydes + $3$ ketones)',
        ],
        correctIndex: 0,
        explanation:
          'Aldehydes ($\\text{C}_4\\text{H}_9-\\text{CHO}$): $4$ isomers (pentanal, $2$-methylbutanal, $3$-methylbutanal, $2,2$-dimethylpropanal). Ketones: $3$ isomers (pentan-$2$-one, pentan-$3$-one, $3$-methylbutan-$2$-one). Total $= 4 + 3 = 7$.',
      },
      {
        id: 'cald-26',
        category: 'numerical',
        topic: 'Aldol + Dehydration Molecular Mass Loss',
        statement:
          'Two molecules of propanone condense in base to form diacetone alcohol ($M = 116\\text{ g mol}^{-1}$), which loses water on mild acidification to yield mesityl oxide ($4$-methylpent-$3$-en-$2$-one). What is the molar mass of mesityl oxide?',
        options: [
          '$98\\text{ g mol}^{-1}$',
          '$116\\text{ g mol}^{-1}$',
          '$100\\text{ g mol}^{-1}$',
          '$84\\text{ g mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Dehydration removes $1\\text{ mol H}_2\\text{O}$ ($18\\text{ g mol}^{-1}$) from diacetone alcohol ($116$), giving mesityl oxide ($\\text{C}_6\\text{H}_{10}\\text{O}$) with molar mass $116 - 18 = 98\\text{ g mol}^{-1}$.',
      },
      {
        id: 'cald-27',
        category: 'numerical',
        topic: 'Soda-Lime Decarboxylation Gas Volume',
        statement:
          'Heating $8.2\\text{ g}$ of anhydrous sodium acetate ($\\text{CH}_3\\text{COONa}$, $M = 82\\text{ g mol}^{-1}$) with excess soda-lime ($\\text{NaOH} + \\text{CaO}$) evolves what volume of $\\text{CH}_4(g)$ at STP ($1\\text{ mol} = 22.4\\text{ L}$)?',
        options: [
          '$2.24\\text{ L}$',
          '$1.12\\text{ L}$',
          '$4.48\\text{ L}$',
          '$22.4\\text{ L}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{CH}_3\\text{COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\,\\Delta} \\text{CH}_4\\uparrow + \\text{Na}_2\\text{CO}_3$. Since $8.2\\text{ g}$ $= 0.10\\text{ mol}$, $0.10\\text{ mol CH}_4 = 2.24\\text{ L}$ at STP.',
      },
      {
        id: 'cald-28',
        category: 'numerical',
        topic: '2,4-DNP Hydrazone Product Molar Mass',
        statement:
          '$0.10\\text{ mol}$ of propanone ($M = 58\\text{ g mol}^{-1}$) condenses completely with $2,4$-dinitrophenylhydrazine ($M = 198\\text{ g mol}^{-1}$) eliminating $1\\text{ mol H}_2\\text{O}$ per mole of ketone. What is the theoretical mass of the orange-red $2,4$-DNP hydrazone formed?',
        options: [
          '$23.8\\text{ g}$',
          '$25.6\\text{ g}$',
          '$19.8\\text{ g}$',
          '$14.0\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          'Hydrazone molar mass $= 58 + 198 - 18 = 238\\text{ g mol}^{-1}$. For $0.10\\text{ mol}$, mass $= 23.8\\text{ g}$.',
      },
      {
        id: 'cald-29',
        category: 'numerical',
        topic: 'Dry Distillation of Calcium Salt Mixture',
        statement:
          'When an equimolar solid mixture of calcium acetate ($(\\text{CH}_3\\text{COO})_2\\text{Ca}$) and calcium formate ($(\\text{HCOO})_2\\text{Ca}$) undergoes dry distillation, how many distinct carbonyl compounds are formed?',
        options: [
          '$3$ (propanone, methanal, and ethanal)',
          '$1$ (ethanal exclusively)',
          '$2$ (propanone and methanal only)',
          '$4$',
        ],
        correctIndex: 0,
        explanation:
          'Self-pyrolysis of calcium acetate gives propanone; self-pyrolysis of calcium formate gives methanal; cross-pyrolysis gives ethanal ($2\\text{ mol}$ per pair). Thus $3$ distinct carbonyl compounds are produced.',
      },
      {
        id: 'cald-30',
        category: 'numerical',
        topic: 'Acidity Constant Comparison from $\\text{p}K_a$ ($HCOOH$ vs $CH_3COOH$)',
        statement:
          'Formic acid has $\\text{p}K_a = 3.75$ and acetic acid has $\\text{p}K_a = 4.75$ at $298\\text{ K}$. What is the exact ratio $K_a(\\text{HCOOH}) / K_a(\\text{CH}_3\\text{COOH})$?',
        options: [
          '$10$',
          '$1.27$',
          '$100$',
          '$0.1$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{p}K_a(\\text{CH}_3\\text{COOH}) - \\text{p}K_a(\\text{HCOOH}) = 1.00 \\implies K_a(\\text{HCOOH})/K_a(\\text{CH}_3\\text{COOH}) = 10^{1.00} = 10$.',
      },
      {
        id: 'cald-31',
        category: 'challenger',
        topic: 'Intramolecular Aldol Cyclization Ring Size Preference',
        statement:
          'Heating heptane-$2,6$-dione ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_2\\text{COCH}_3$) with dilute aqueous $\\text{NaOH}$ triggers an intramolecular aldol condensation to form which cyclic $\\alpha,\\beta$-unsaturated ketone predominantly?',
        options: [
          '$3$-Methylcyclohex-$2$-en-$1$-one (via $6$-membered ring closure)',
          '$2$-Acetylcyclopentan-$1$-one (via $4$-membered ring)',
          '$2$-Methylcyclohept-$2$-en-$1$-one ($7$-membered ring)',
          'No cyclization occurs; only linear polymer forms',
        ],
        correctIndex: 0,
        explanation:
          'Enolization can occur at C1 (terminal methyl) or C3 (internal methylene). Attack by C1 enolate onto C6 forms an unstrained $6$-membered ring ($3$-methylcyclohex-$2$-en-$1$-one after dehydration), whereas C3 enolate would form a strained $4$-membered ring.',
      },
      {
        id: 'cald-32',
        category: 'challenger',
        topic: 'Chloral Hydrate & Ninhydrin Exception to Erlenmeyer Rule',
        statement:
          'Geminal diols ($\\text{R}_2\\text{C(OH)}_2$) normally dehydrate spontaneously back to carbonyls, yet trichloroacetaldehyde (chloral, $\\text{CCl}_3\\text{CHO}$) forms a remarkably stable crystalline hydrate $\\text{CCl}_3\\text{CH(OH)}_2$. Why?',
        options: [
          'The strong $-I$ effect of three $-\\text{CCl}_3$ chlorines destabilizes the electron-deficient $\\text{C}=\\text{O}$ dipole AND intramolecular $\\text{O}-\\text{H}\\cdots\\text{Cl}$ hydrogen bonds lock the gem-diol',
          'Steric bulk of $-\\text{CCl}_3$ compresses the $sp^2$ carbonyl bond',
          'Chloral hydrate is aromatic',
          'Chlorine atoms donate $+R$ electrons into the carbonyl carbon',
        ],
        correctIndex: 0,
        explanation:
          'Adjacent $\\delta^+$ carbonyl carbon next to electronegative $-\\text{CCl}_3$ creates severe dipolar repulsion relieved by hydration ($sp^2 \\to sp^3$), reinforced by two five-membered intramolecular $\\text{O}-\\text{H}\\cdots\\text{Cl}$ H-bonds.',
      },
      {
        id: 'cald-33',
        category: 'challenger',
        topic: 'Oppenauer Oxidation vs Meerwein-Ponndorf-Verley (MPV) Equilibrium',
        statement:
          'How does treating a secondary alcohol with aluminium isopropoxide ($\\text{Al(O}i\\text{-Pr)}_3$) in excess ACETONE (Oppenauer oxidation) cleanly oxidize it to a ketone without touching any $\\text{C}=\\text{C}$ double bonds?',
        options: [
          'Acetone acts as a mild hydride acceptor via a six-membered cyclic $\\text{Al}$-coordinated transition state, shifting the reversible alcohol/ketone equilibration toward the product ketone as isopropanol forms',
          'Acetone reacts as a free-radical peroxide',
          '$\\text{Al(O}i\\text{-Pr)}_3$ performs electrophilic addition across $\\text{C}=\\text{C}$ first',
          'Water oxidizes the secondary alcohol directly at $273\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'Oppenauer oxidation is the exact reverse of MPV reduction: reversible hydride transfer between $\\text{R}_2\\text{CH}-\\text{OH}$ and excess acetone over $\\text{Al(O}i\\text{-Pr)}_3$ leaves alkenes, phenols, and sulfides completely intact.',
      },
      {
        id: 'cald-34',
        category: 'challenger',
        topic: 'Decarboxylation Ease of $\\beta$-Keto Acids & Malonic Acid Derivatives',
        statement:
          'Why do $\\beta$-keto acids ($\\text{R}-\\text{CO}-\\text{CH}_2-\\text{COOH}$) and malonic acid ($\\text{HOOC}-\\text{CH}_2-\\text{COOH}$) lose $\\text{CO}_2$ smoothly upon gentle warming ($373\\text{–}420\\text{ K}$), whereas simple monocarboxylic acids resist decarboxylation unless strongly heated with soda-lime?',
        options: [
          'They pass through a concerted six-membered cyclic transition state liberating $\\text{CO}_2$ directly alongside a stabilized enol intermediate ($\\text{R}-\\text{C(OH)}=\\text{CH}_2 \\to \\text{RCOCH}_3$)',
          'The $\\beta$-carbonyl carbon is positively charged and repels $\\text{CO}_2$ electrostatically',
          'Malonic acid is strongly basic and absorbs $\\text{CO}_2$',
          '$\\beta$-Keto acids decompose via free-radical homolysis of $\\text{C}-\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          'The $\\beta$-carbonyl oxygen internally H-bonds to the carboxylic $-\\text{OH}$ proton, forming a low-barrier $6$-membered cyclic transition state that expels neutral $\\text{CO}_2$ directly into an enol, which tautomerizes to a ketone (or monocarboxylic acid).',
      },
      {
        id: 'cald-35',
        category: 'challenger',
        topic: 'Cannizzaro Disproportionation in $\\alpha$-Diketones / Phenylglyoxal (Intramolecular)',
        statement:
          'When phenylglyoxal ($\\text{C}_6\\text{H}_5-\\text{CO}-\\text{CHO}$) is warmed with concentrated aqueous $\\text{NaOH}$ followed by acidification, an intramolecular Cannizzaro reaction occurs quantitatively. What product is isolated?',
        options: [
          'Mandelic acid ($\\text{C}_6\\text{H}_5-\\text{CH(OH)}-\\text{COOH}$)',
          'Benzaldehyde and formic acid',
          'Benzoic acid and methanol',
          '$2$-Hydroxy-$2$-phenylethanal',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{OH}^-$ adds to the more reactive aldehydic $-\\text{CHO}$, followed by an intramolecular $1,2$-hydride shift onto the adjacent ketonic carbonyl, yielding mandelate anion $\\to$ mandelic acid upon acidification.',
      },
      {
        id: 'cald-36',
        category: 'challenger',
        topic: 'Kinetic Deuterium Isotope Effect in Aldol vs Bromination of Acetone',
        statement:
          'Acid-catalyzed bromination of acetone ($\\text{CH}_3\\text{COCH}_3 + \\text{Br}_2 \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COCH}_2\\text{Br} + \\text{HBr}$) exhibits the experimental rate law $\\text{Rate} = k[\\text{acetone}][\\text{H}^+]$, completely independent of $[\\text{Br}_2]$. What happens if $\\text{Br}_2$ is replaced by $\\text{I}_2$ or $\\text{Cl}_2$ under identical conditions?',
        options: [
          'The halogenation rate stays IDENTICAL for $\\text{Cl}_2$, $\\text{Br}_2$, and $\\text{I}_2$ because rate-determining enol formation occurs BEFORE fast reaction with the halogen',
          'Chlorination is $1000\\times$ faster than iodination',
          'The rate becomes first order in $[\\text{I}_2]$',
          'No reaction occurs with $\\text{I}_2$ in acid',
        ],
        correctIndex: 0,
        explanation:
          'Because the rate-determining step is acid-catalyzed enolization (C–H bond cleavage to form $\\text{CH}_2=\\text{C(OH)CH}_3$), the nature and concentration of the subsequent fast electrophilic halogen trap do not enter the rate law.',
      },
      {
        id: 'cald-37',
        category: 'challenger',
        topic: 'Acetals as Base-Stable Carbonyl Protecting Groups',
        statement:
          'Why are cyclic ketals/acetals (formed with ethylene glycol, $\\text{HOCH}_2\\text{CH}_2\\text{OH}$ + dry $\\text{HCl}$/$\\text{TsOH}$) widely used to protect aldehydes/ketones against $\\text{LiAlH}_4$ or Grignard reagents during multi-step syntheses?',
        options: [
          'Acetals are stable geminal diethers (unreactive toward strong bases, nucleophiles, and $\\text{LiAlH}_4$) yet hydrolyze back cleanly to the parent carbonyl in dilute aqueous acid ($\\text{H}_3\\text{O}^+$)',
          'Acetals are easily cleaved by aqueous $\\text{NaOH}$',
          'Acetals form stable carbocations in ether alone',
          'Ethylene glycol protects carboxylic acids as alcohols',
        ],
        correctIndex: 0,
        explanation:
          'Converting $\\text{C}=\\text{O}$ into a $1,3$-dioxolane acetal eliminates the electrophilic carbonyl carbon, rendering it inert to bases, $\\text{RMgX}$, and hydrides; once needed, mild $\\text{H}_3\\text{O}^+$ restores $\\text{C}=\\text{O}$ smoothly.',
      },
      {
        id: 'cald-38',
        category: 'challenger',
        topic: 'Deuterium Exchange at $\\alpha$-Carbons of Ketones in $D_2O / OD^-$',
        statement:
          'Consider optically active $(R)$-$3$-phenylbutan-$2$-one dissolved in $\\text{D}_2\\text{O}$ containing a trace of $\\text{NaOD}$. What happens simultaneously to its optical rotation and its $\\alpha$-hydrogens?',
        options: [
          'Both optical activity decays to zero (racemization via planar achiral enolate) AND all $4$ $\\alpha$-hydrogens ($3$ at $\\text{C}1$ + $1$ at $\\text{C}3$) exchange gradually for deuterium',
          'Configuration is strictly retained while only $\\text{C}1$ exchanges',
          'Racemization occurs with zero deuterium incorporation',
          'Only the aromatic ortho hydrogens exchange for deuterium',
        ],
        correctIndex: 0,
        explanation:
          'Reversible $\\alpha$-deprotonation at C3 converts the chiral $sp^3$ center into a planar $sp^2$ enolate; re-deuteration from either face gives $(\\pm)$-racemic $3$-deutero-$3$-phenylbutan-$2$-one while C1 methyl hydrogens also exchange with $\\text{D}_2\\text{O}$.',
      },
      {
        id: 'cald-39',
        category: 'challenger',
        topic: 'Acetic Acid vs Formic Acid vs Oxalic Acid with KMnO4 / Heat',
        statement:
          'Which acid decolourizes warm acidic $\\text{KMnO}_4$ quantitatively while liberating $\\text{CO}_2(g)$, whereas acetic acid resists $\\text{KMnO}_4$ oxidation under identical conditions?',
        options: [
          'Both formic acid ($\\text{HCOOH}$) and oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4$)',
          'Propanoic acid only',
          'Benzoic acid only',
          'Trichloroacetic acid only',
        ],
        correctIndex: 0,
        explanation:
          'Both oxalic acid ($\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2 + 2e^-$) and formic acid ($\\text{HCOOH} \\to \\text{CO}_2 + 2\\text{H}^+ + 2e^-$) are readily oxidized by warm acidic $\\text{KMnO}_4$ with effervescence of $\\text{CO}_2$.',
      },
      {
        id: 'cald-40',
        category: 'challenger',
        topic: 'Multi-Step Aldol-Reduction-Esterification Sequence',
        statement:
          'Identify the final product $Z$ in the sequence: $\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH, } 293\\text{ K}} X \\xrightarrow{\\Delta} Y \\xrightarrow{\\text{Tollens’ reagent, then }\\text{H}_3\\text{O}^+} Z$.',
        options: [
          'But-$2$-enoic acid ($\\text{CH}_3\\text{CH}=\\text{CHCOOH}$, crotonic acid)',
          'Butanoic acid ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$)',
          'But-$2$-en-$1$-ol',
          '$3$-Hydroxybutanoic acid',
        ],
        correctIndex: 0,
        explanation:
          '$X$ is aldol ($3$-hydroxybutanal); heating dehydrates $X$ to crotonaldehyde ($Y$, but-$2$-enal); Tollens’ reagent selectively oxidizes the $-\\text{CHO}$ group without touching the conjugated $\\text{C}=\\text{C}$ double bond, yielding but-$2$-enoic acid ($Z$).',
      },
    ],
  },

  'chem-amines': {
    chapterLabel: 'Chapter 18',
    title: 'Organic Compounds Containing Nitrogen — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (18 Conceptual, 10 Numerical, 2 Official IAT PYQs, 10 Challengers) covering amine classification, Gabriel and Hoffmann syntheses, gas vs aqueous basicity, Hinsberg and carbylamine tests, aniline protection/nitration, and diazonium coupling and Sandmeyer syntheses.',
    storageKey: 'imp_q_chem_amines_v1',
    questions: [
      {
        id: 'cam-1',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Relative Basicity of Aromatic Heterocycles',
        statement:
          'Arrange the following four nitrogen heterocycles in DECREASING order of base strength in aqueous medium: (i) Imidazole ($1,3$-diazole), (ii) Pyrrole, (iii) Pyrazole ($1,2$-diazole), (iv) Pyridine.',
        options: [
          '$\\text{(i)} > \\text{(iv)} > \\text{(iii)} > \\text{(ii)}$',
          '$\\text{(iv)} > \\text{(i)} > \\text{(iii)} > \\text{(ii)}$',
          '$\\text{(i)} > \\text{(iii)} > \\text{(iv)} > \\text{(ii)}$',
          '$\\text{(ii)} > \\text{(iii)} > \\text{(iv)} > \\text{(i)}$',
        ],
        correctIndex: 0,
        explanation:
          'Imidazole (i, $\\text{p}K_{BH^+} \\approx 7.0$) has an accessible $sp^2$ lone pair AND forms a symmetrical, resonance-stabilized imidazolium cation; pyridine (iv, $\\text{p}K_{BH^+} \\approx 5.2$) has a localized $sp^2$ lone pair; pyrazole (iii, $\\text{p}K_{BH^+} \\approx 2.5$) is weakened by the adjacent inductive $-I$ nitrogen; pyrrole (ii, $\\text{p}K_{BH^+} \\approx -3.8$) is practically non-basic because its lone pair is part of the $6\\pi$ aromatic sextet.',
      },
      {
        id: 'cam-2',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Basicity Comparison: Saturated Amine vs Pyridine vs Arylamine vs Lactam',
        statement:
          'Arrange the following four nitrogen compounds in DECREASING order of basicity: (i) Piperidine (cyclic $2^\\circ$ aliphatic amine), (ii) Pyridine, (iii) $2$-Pyrrolidone (cyclic lactam/amide), (iv) Diphenylamine ($\\text{Ph}_2\\text{NH}$).',
        options: [
          '$\\text{(i)} > \\text{(iv)} > \\text{(ii)} > \\text{(iii)}$',
          '$\\text{(ii)} > \\text{(i)} > \\text{(iv)} > \\text{(iii)}$',
          '$\\text{(i)} > \\text{(ii)} > \\text{(iv)} > \\text{(iii)}$',
          '$\\text{(i)} > \\text{(ii)} > \\text{(iii)} > \\text{(iv)}$',
        ],
        correctIndex: 2,
        explanation:
          'Piperidine (i, $sp^3$ localized lone pair, $\\text{p}K_{BH^+} \\approx 11.1$) $>$ Pyridine (ii, $sp^2$ localized lone pair, $\\text{p}K_{BH^+} \\approx 5.2$) $>$ Diphenylamine (iv, lone pair delocalized over two benzene rings, $\\text{p}K_{BH^+} \\approx 0.8$) $>$ $2$-Pyrrolidone (iii, amide resonance into $\\text{C}=\\text{O}$ oxygen, $\\text{p}K_{BH^+} < 0$).',
      },
      {
        id: 'cam-3',
        category: 'conceptual',
        topic: 'Pyramidal Geometry & Rapid Nitrogen Inversion of Amines',
        statement:
          'Trimethylamine, $(\\text{CH}_3)_3\\text{N}$, has $\\text{C}-\\text{N}-\\text{C}$ bond angles of $108^\\circ$ (pyramidal $sp^3$), yet an unsymmetrical tertiary amine $\\text{R}_1\\text{R}_2\\text{R}_3\\text{N}$ cannot normally be resolved into isolable enantiomers at room temperature. Why?',
        options: [
          'Rapid low-barrier pyramidal (“umbrella”) inversion interconverts the two enantiomers billions of times per second ($\\Delta E^\\ddagger \\approx 25\\text{ kJ mol}^{-1}$)',
          'Nitrogen is strictly trigonal planar ($sp^2$) in all tertiary amines',
          'Alkyl groups dissociate reversibly at room temperature',
          'Quaternary ammonium salts also invert at the same rate',
        ],
        correctIndex: 0,
        explanation:
          'Whereas quaternary ammonium salts $[\\text{R}_1\\text{R}_2\\text{R}_3\\text{R}_4\\text{N}]^+\\text{X}^-$ lack a lone pair and can be resolved, neutral $3^\\circ$ amines undergo rapid quantum/thermal inversion through a planar $sp^2$ transition state, racemizing instantaneously.',
      },
      {
        id: 'cam-4',
        category: 'conceptual',
        topic: 'Gabriel Phthalimide Synthesis Scope & Limitation',
        statement:
          'Why is Gabriel phthalimide synthesis ideal for preparing pure $1^\\circ$ aliphatic amines ($\\text{RNH}_2$ free of $2^\\circ$ and $3^\\circ$ contamination), yet completely unsuitable for preparing aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)?',
        options: [
          'Potassium phthalimide reacts via $\\text{S}_\\text{N}2$ substitution, and aryl halides ($\\text{C}_6\\text{H}_5\\text{X}$) do NOT undergo nucleophilic substitution with phthalimide anion under standard conditions',
          'Phthalimide cannot be deprotonated by ethanolic $\\text{KOH}$',
          'Aniline reacts reversibly with potassium phthalimide to form nylon',
          'Hydrolysis of $N$-phenylphthalimide gives ammonia only',
        ],
        correctIndex: 0,
        explanation:
          'The $\\text{C}(sp^2)-\\text{X}$ bond of bromobenzene/chlorobenzene resists $\\text{S}_\\text{N}2$ backside attack by potassium phthalimide, restricting Gabriel synthesis strictly to $1^\\circ$ (and unhindered $2^\\circ$) aliphatic amines.',
      },
      {
        id: 'cam-5',
        category: 'conceptual',
        topic: 'Hoffmann Bromamide Degradation Mechanism & Stereochemistry',
        statement:
          'Treating an amide $\\text{RCONH}_2$ with $\\text{Br}_2$ in aqueous/ethanolic $\\text{NaOH}$ gives the $1^\\circ$ amine $\\text{RNH}_2$ with one carbon atom less. What key intermediate is formed during this rearrangement, and what happens to a chiral group $\\text{R}^*$ during migration?',
        options: [
          'An alkyl isocyanate ($\\text{R}-\\text{N}=\\text{C}=\\text{O}$) forms via concerted $1,2$-migration of $\\text{R}^*$ with complete RETENTION of configuration',
          'A free carbocation $\\text{R}^+$ forms, causing complete racemization',
          'A nitrile ($\\text{R}-\\text{C}\\equiv\\text{N}$) intermediate forms',
          'Inversion of configuration occurs via $\\text{S}_\\text{N}2$ attack on carbon',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{RNH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$',
        explanation:
          '$N$-bromoamide deprotonation triggers concerted $1,2$-alkyl shift synchronized with $\\text{Br}^-$ departure to form $\\text{R}-\\text{N}=\\text{C}=\\text{O}$ (isocyanate) with strict retention of stereochemistry at the migrating carbon; base hydrolysis then releases $\\text{RNH}_2 + \\text{CO}_3^{2-}$.',
      },
      {
        id: 'cam-6',
        category: 'conceptual',
        topic: 'Gas-Phase vs Aqueous Basicity Order of Methylamines & Ethylamines',
        statement:
          'In the gas phase, basicity follows $(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$. What are the TRUE decreasing basicity orders in AQUEOUS solution for methylamines and ethylamines, respectively?',
        options: [
          'Methylamines: $(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$; Ethylamines: $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$',
          'Both follow $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$ in water as well',
          'Both follow $1^\\circ > 2^\\circ > 3^\\circ > \\text{NH}_3$ in water',
          'Methylamines: $(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$; Ethylamines: $\\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N}$',
        ],
        correctIndex: 0,
        explanation:
          'Aqueous basicity balances $+I$ inductive donation (favouring $3^\\circ$), H-bonding hydration of $\\text{R}_x\\text{NH}_{4-x}^+$ ($1^\\circ > 2^\\circ > 3^\\circ$), and steric hindrance to protonation. This leaves $2^\\circ$ strongest in both series, with $1^\\circ > 3^\\circ$ for small methyls and $3^\\circ > 1^\\circ$ for stronger-inductive ethyls.',
      },
      {
        id: 'cam-7',
        category: 'conceptual',
        topic: 'Carbylamine (Isocyanide) Diagnostic Test for 1° Amines',
        statement:
          'Heating an amine with chloroform ($\\text{CHCl}_3$) and ethanolic $\\text{KOH}$ yields an intensely foul-smelling isocyanide ($\\text{R}-\\text{NC}$). Which class of amines responds positively to this carbylamine test?',
        options: [
          'Both $1^\\circ$ aliphatic amines AND $1^\\circ$ aromatic amines (e.g., aniline), whereas $2^\\circ$ and $3^\\circ$ amines fail',
          'Aliphatic $1^\\circ$ amines ONLY (aniline fails)',
          'All $1^\\circ$, $2^\\circ$, and $3^\\circ$ aliphatic amines',
          'Secondary amines ($\\text{R}_2\\text{NH}$) exclusively',
        ],
        correctIndex: 0,
        explanation:
          'Both primary alkylamines and primary arylamines possess an $-\\text{NH}_2$ group capable of reacting with dichlorocarbene ($:\\text{CCl}_2$) to form the malodorous $-\\text{N}\\equiv\\text{C}$ isocyanide; $2^\\circ$ and $3^\\circ$ amines cannot form isocyanides.',
      },
      {
        id: 'cam-8',
        category: 'conceptual',
        topic: 'Hinsberg’s Reagent ($C_6H_5SO_2Cl$) Separation of 1°, 2°, and 3° Amines',
        statement:
          'Three amines ($1^\\circ$, $2^\\circ$, $3^\\circ$) are treated separately with benzenesulfonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$, Hinsberg’s reagent) followed by excess aqueous $\\text{KOH}$. What distinguishes the three?',
        options: [
          '$1^\\circ \\to$ Clear solution (acidic sulfonamide $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NHR}$ dissolves in $\\text{KOH}$); $2^\\circ \\to$ Precipitate insoluble in $\\text{KOH}$ ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NR}_2$ lacks $\\text{N}-\\text{H}$); $3^\\circ \\to$ No reaction',
          '$1^\\circ \\to$ Insoluble precipitate; $2^\\circ \\to$ Clear solution; $3^\\circ \\to$ Foul odour',
          'All three form water-soluble potassium sulfonamides',
          '$3^\\circ$ reacts fastest to form a solid salt soluble in ether',
        ],
        correctIndex: 0,
        explanation:
          'In $N$-alkylbenzenesulfonamide ($\\text{ArSO}_2\\text{NH}-\\text{R}$), the strong electron-withdrawing $-\\text{SO}_2-$ group renders the remaining $\\text{N}-\\text{H}$ proton acidic so it dissolves in $\\text{KOH}$. $2^\\circ$ sulfonamides lack $\\text{N}-\\text{H}$ and remain insoluble; $3^\\circ$ amines lack replaceable $\\text{N}-\\text{H}$ and do not form a stable sulfonamide.',
      },
      {
        id: 'cam-9',
        category: 'conceptual',
        topic: 'Nitration Anomaly of Aniline (~47% meta-Nitroaniline)',
        statement:
          'Even though $-\\text{NH}_2$ is strongly $ortho/para$-directing, direct nitration of aniline with $\\text{conc. HNO}_3 + \\text{conc. H}_2\\text{SO}_4$ at $288\\text{ K}$ yields nearly $47\\%$ $meta$-nitroaniline alongside $51\\%$ $para$ and $2\\%$ $ortho$. Why?',
        options: [
          'In strongly acidic nitrating medium, a substantial equilibrium fraction of aniline is protonated to the anilinium ion ($-\\text{NH}_3^+$), which is strongly $meta$-directing',
          '$m$-Nitroaniline is more stable than $p$-nitroaniline by resonance',
          '$\\text{NO}_2^+$ attacks the nitrogen atom first and rearranges strictly meta',
          'Ortho and para positions are completely oxidized to tar before nitration',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{H}_2\\text{SO}_4$ protonates aniline into $\\text{C}_6\\text{H}_5\\overset{+}{\\text{N}}\\text{H}_3$, the positively charged $-\\text{NH}_3^+$ substituent pulls electron density by $-I$ and directs electrophiles to the $meta$ position. Protecting $-\\text{NH}_2$ as acetanilide ($\\text{CH}_3\\text{CONHPh}$) restores clean $para$ nitration ($>90\\%$).',
      },
      {
        id: 'cam-10',
        category: 'conceptual',
        topic: 'Reaction of Primary Aliphatic vs Aromatic Amines with Nitrous Acid ($HNO_2$)',
        statement:
          'Contrast the behaviour of ethanamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$) and aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) when treated with $\\text{NaNO}_2 + \\text{HCl}$ at $273\\text{–}278\\text{ K}$:',
        options: [
          'Ethanamine forms an unstable aliphatic diazonium salt that decomposes immediately to liberate $\\text{N}_2(g)$ quantitatively and yield ethanol; aniline forms stable benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$) stabilized by $\\pi$-resonance',
          'Both form stable crystalline diazonium salts below $278\\text{ K}$',
          'Aniline liberates $\\text{N}_2(g)$ instantly at $273\\text{ K}$ to yield phenol',
          'Ethanamine forms a bright orange azo dye upon adding $\\beta$-naphthol',
        ],
        correctIndex: 0,
        explanation:
          'Aliphatic $\\text{R}-\\text{N}_2^+$ ions lack resonance delocalization with the $\\text{N}_2^+$ group and break down instantaneously even at $0^\\circ\\text{C}$ into $\\text{N}_2(g)$ and alcohols (making $\\text{HNO}_2$ a quantitative amino-group gasometric assay), whereas aryl diazonium salts survive up to $278\\text{ K}$ via ring conjugation.',
      },
      {
        id: 'cam-11',
        category: 'conceptual',
        topic: 'Replacement of Diazonium Group by Hydrogen (Deamination)',
        statement:
          'Which pair of reducing reagents cleanly replaces the $-\\text{N}_2^+$ group of benzenediazonium chloride with $-\\text{H}$ (converting $\\text{ArN}_2^+\\text{Cl}^- \\to \\text{ArH}$, e.g. preparing $1,3,5$-tribromobenzene from aniline)?',
        options: [
          'Hypophosphorous acid ($\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$) OR ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)',
          'Lithium aluminium hydride ($\\text{LiAlH}_4$) OR $\\text{NaBH}_4$',
          'Tin and hydrochloric acid ($\\text{Sn}/\\text{HCl}$)',
          'Copper powder with $\\text{HCl}$ (Gattermann reaction)',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\to \\text{ArH} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}$',
        explanation:
          'Mild reducing agents $\\text{H}_3\\text{PO}_2$ (oxidized to $\\text{H}_3\\text{PO}_3$) and $\\text{C}_2\\text{H}_5\\text{OH}$ (oxidized to $\\text{CH}_3\\text{CHO}$) cleanly deaminate diazonium salts via radical chain pathways without reducing it to phenylhydrazine ($\\text{SnCl}_2/\\text{HCl}$ gives $\\text{PhNHNH}_2$).',
      },
      {
        id: 'cam-12',
        category: 'conceptual',
        topic: 'Azo Dye Coupling Optimum pH for Phenol vs Aniline',
        statement:
          'Benzenediazonium chloride couples with phenol to form $p$-hydroxyazobenzene (orange dye) and with aniline to form $p$-aminoazobenzene (yellow dye). What optimal $\\text{pH}$ conditions are used for each coupling?',
        options: [
          'Weakly alkaline ($\\text{pH } 9\\text{–}10$) for phenol (converts phenol into reactive phenoxide $\\text{ArO}^-$); weakly acidic ($\\text{pH } 4\\text{–}5$) for aniline (leaves free aniline unprotonated while generating $\\text{ArN}_2^+$)',
          'Strongly acidic ($\\text{pH } 1$) for phenol and strongly alkaline ($\\text{pH } 13$) for aniline',
          'Strictly neutral $\\text{pH } 7$ in pure hexane for both',
          'Concentrated $\\text{H}_2\\text{SO}_4$ for both',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\text{ArN}_2^+$ is a weak electrophile, phenol must be deprotonated to strongly activating $\\text{PhO}^-$ at $\\text{pH } 9\\text{–}10$ (excess $\\text{OH}^-$ converts $\\text{ArN}_2^+$ to unreactive diazotate!). Aniline already reacts cleanly at $\\text{pH } 4\\text{–}5$ without turning into inactive $\\text{PhNH}_3^+$.',
      },
      {
        id: 'cam-13',
        category: 'conceptual',
        topic: 'Boiling Point Order of Isomeric 1°, 2°, and 3° Amines',
        statement:
          'Propan-$1$-amine ($\\text{b.p. } 322\\text{ K}$), $N$-methylethanamine ($\\text{b.p. } 310\\text{ K}$), and $N,N$-dimethylmethanamine ($\\text{b.p. } 276\\text{ K}$) are constitutional isomers ($\\text{C}_3\\text{H}_9\\text{N}$). Why do their boiling points follow $1^\\circ > 2^\\circ > 3^\\circ$?',
        options: [
          'Primary amines possess two $\\text{N}-\\text{H}$ bonds permitting extensive intermolecular H-bonding; $2^\\circ$ amines have only one $\\text{N}-\\text{H}$ bond; $3^\\circ$ amines lack $\\text{N}-\\text{H}$ bonds and cannot self-associate via H-bonding',
          'Tertiary amines have lower molecular weight than primary amines',
          'Primary amines exist as zwitterions in the pure liquid',
          'Hydrogen bonding is stronger in $3^\\circ$ amines due to $+I$ charge density',
        ],
        correctIndex: 0,
        explanation:
          'Intermolecular H-bonding strength falls with the number of $\\text{N}-\\text{H}$ donors: $1^\\circ$ ($2\\ \\text{H}$) $>$ $2^\\circ$ ($1\\ \\text{H}$) $>$ $3^\\circ$ ($0\\ \\text{H}$, dipole–dipole/dispersion only).',
      },
      {
        id: 'cam-14',
        category: 'conceptual',
        topic: 'Mendius Reduction vs Ammonolysis Over-Alkylation',
        statement:
          'Why is catalytic reduction of nitriles ($\\text{R}-\\text{C}\\equiv\\text{N} + 2\\text{H}_2/\\text{Ni}$ or $\\text{Na(Hg)}/\\text{C}_2\\text{H}_5\\text{OH}$) preferred over ammonolysis of alkyl halides ($\\text{RX} + \\text{NH}_3$) for clean synthesis of a $1^\\circ$ amine?',
        options: [
          'Ammonolysis yields a messy mixture of $1^\\circ, 2^\\circ, 3^\\circ$ amines and $4^\\circ$ ammonium salt unless huge excess $\\text{NH}_3$ is used, whereas nitrile reduction stops cleanly at the $1^\\circ$ amine $\\text{RCH}_2\\text{NH}_2$ (chain extended by $+1$ carbon)',
          'Nitrile reduction loses one carbon atom like Hoffmann bromamide',
          'Ammonolysis forms strictly quaternary ammonium salts even with excess $\\text{NH}_3$',
          'Nitriles reduce exclusively to $2^\\circ$ amines with $\\text{LiAlH}_4$',
        ],
        correctIndex: 0,
        explanation:
          'In ammonolysis, the freshly formed $1^\\circ$ amine $\\text{RNH}_2$ is more nucleophilic than $\\text{NH}_3$ and keeps reacting with $\\text{RX}$, whereas nitrile reduction cleanly yields $\\text{RCH}_2\\text{NH}_2$.',
      },
      {
        id: 'cam-15',
        category: 'conceptual',
        topic: 'Substituent Effects on Aniline Basicity (pKa)',
        statement:
          'Arrange $p$-methoxyaniline, aniline, $p$-chloroaniline, and $p$-nitroaniline in DECREASING order of basicity ($K_b$).',
        options: [
          '$p$-Methoxyaniline $>$ Aniline $>$ $p$-Chloroaniline $>$ $p$-Nitroaniline',
          '$p$-Nitroaniline $>$ $p$-Chloroaniline $>$ Aniline $>$ $p$-Methoxyaniline',
          'Aniline $>$ $p$-Methoxyaniline $>$ $p$-Nitroaniline $>$ $p$-Chloroaniline',
          '$p$-Chloroaniline $>$ $p$-Methoxyaniline $>$ Aniline $>$ $p$-Nitroaniline',
        ],
        correctIndex: 0,
        explanation:
          'Electron-donating $+R$ $-\\text{OCH}_3$ increases electron density on $-\\text{NH}_2$ and stabilizes the $p$-methoxyanilinium ion; $-I$ $-\\text{Cl}$ weakens basicity; strong $-R/-I$ $-\\text{NO}_2$ delocalizes the nitrogen lone pair extensively into the nitro group, dropping basicity sharply ($\\text{p}K_b \\approx 13.0$ vs $9.38$ for aniline).',
      },
      {
        id: 'cam-16',
        category: 'conceptual',
        topic: 'Acylation / Protection & Controlled Monobromination of Aniline',
        statement:
          'Why does direct treatment of aniline with bromine water precipitate $2,4,6$-tribromoaniline, whereas acetylating aniline first with $(\\text{CH}_3\\text{CO})_2\\text{O}$/pyridine followed by $\\text{Br}_2/\\text{CH}_3\\text{COOH}$ and hydrolysis gives pure $p$-bromoaniline?',
        options: [
          'Acetanilide’s amide lone pair cross-conjugates with the carbonyl oxygen, moderating ring activation, while the bulky $-\\text{NHCOCH}_3$ group sterically blocks the $ortho$ positions',
          'Acetic anhydride converts $-\\text{NH}_2$ into a $meta$-directing nitro group',
          'Bromine water reacts exclusively at the $meta$ positions of acetanilide',
          'Hydrolysis shifts bromine from ortho to para',
        ],
        correctIndex: 0,
        explanation:
          'Delocalizing nitrogen’s lone pair into the acetyl $\\text{C}=\\text{O}$ lowers ring electron density enough to prevent polysubstitution, and steric bulk favours $para$ substitution; final acid/base hydrolysis removes the acetyl protecting group.',
      },
      {
        id: 'cam-17',
        category: 'conceptual',
        topic: 'Why N-Methylaniline Still Reacts with Benzenesulfonyl Chloride',
        statement:
          'Can Hinsberg’s reagent distinguish between $N$-methylaniline ($\\text{C}_6\\text{H}_5\\text{NHCH}_3$) and $N,N$-dimethylaniline ($\\text{C}_6\\text{H}_5\\text{N(CH}_3)_2$)?',
        options: [
          'Yes: $N$-methylaniline ($2^\\circ$) forms $N$-methyl-$N$-phenylbenzenesulfonamide insoluble in $\\text{KOH}$, whereas $N,N$-dimethylaniline ($3^\\circ$) does not form a sulfonamide',
          'No, because aromatic amines never react with sulfonyl chlorides',
          'Yes: $N$-methylaniline dissolves completely in aqueous $\\text{KOH}$',
          'No, both yield foul-smelling isocyanides',
        ],
        correctIndex: 0,
        explanation:
          '$N$-methylaniline is a $2^\\circ$ amine ($1\\ \\text{N}-\\text{H}$), so it forms an alkali-insoluble sulfonamide; $N,N$-dimethylaniline is a $3^\\circ$ amine ($0\\ \\text{N}-\\text{H}$) and remains unreactive (or dissolves only upon adding mineral acid).',
      },
      {
        id: 'cam-18',
        category: 'conceptual',
        topic: 'Reduction of Nitrobenzene: Neutral (Zn/NH4Cl) vs Acidic (Sn/HCl)',
        statement:
          'Reducing nitrobenzene with $\\text{Sn}/\\text{HCl}$ or $\\text{Fe}/\\text{HCl}$ gives aniline, whereas reducing nitrobenzene with $\\text{Zn}$ dust in neutral aqueous $\\text{NH}_4\\text{Cl}$ yields predominantly:',
        options: [
          '$N$-Phenylhydroxylamine ($\\text{C}_6\\text{H}_5\\text{NHOH}$)',
          'Azobenzene ($\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5$)',
          'Azoxybenzene',
          'Benzenediazonium chloride',
        ],
        correctIndex: 0,
        explanation:
          'Mild neutral reduction ($\\text{Zn}/\\text{NH}_4\\text{Cl}$) stops cleanly at the $4$-electron reduction stage, $N$-phenylhydroxylamine ($\\text{PhNHOH}$), whereas strong acidic $\\text{Fe}/\\text{HCl}$ carries it all the way ($6e^-$) to aniline ($\\text{Fe}/\\text{HCl}$ is preferred industrially because $\\text{FeCl}_2$ hydrolyzes to regenerate $\\text{HCl}$, needing only trace acid initially).',
      },
      {
        id: 'cam-19',
        category: 'conceptual',
        topic: 'Balz-Schiemann Synthesis of Aryl Fluorides',
        statement:
          'Which sequence cleanly synthesizes fluorobenzene from benzenediazonium chloride in the laboratory?',
        options: [
          'Treating with fluoroboric acid ($\\text{HBF}_4$) to precipitate $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{BF}_4^-$, followed by gentle dry thermal decomposition ($\\Delta$)',
          'Direct reaction with $\\text{KF}$ in cold water',
          'Sandmeyer reaction with $\\text{CuF}_2 / \\text{HF}$ at $273\\text{ K}$',
          'Electrophilic fluorination of benzene with $\\text{F}_2 / \\text{FeF}_3$',
        ],
        correctIndex: 0,
        explanation:
          'In the Balz-Schiemann reaction, insoluble $\\text{ArN}_2^+\\text{BF}_4^-$ is isolated, dried, and heated carefully to evolve $\\text{N}_2 + \\text{BF}_3$ and leave $\\text{Ar}-\\text{F}$.',
      },
      {
        id: 'cam-20',
        category: 'conceptual',
        topic: 'Relative Nucleophilicity vs Basicity in Acylation of Amines',
        statement:
          'Why is pyridine (or aqueous $\\text{NaOH}$) added during the Schotten-Baumann / acylation reaction of aniline with benzoyl chloride ($\\text{C}_6\\text{H}_5\\text{COCl}$) or ethanoyl chloride ($\\text{CH}_3\\text{COCl}$)?',
        options: [
          'To neutralize the liberated $\\text{HCl}$ byproduct and prevent protonation of unreacted aniline into non-nucleophilic anilinium chloride',
          'To act as a reducing agent for $\\text{C}_6\\text{H}_5\\text{COCl}$',
          'To catalyze hydrolysis of the amide back to carboxylic acid',
          'To convert aniline into a diazonium ion',
        ],
        correctIndex: 0,
        explanation:
          'Each mole of acylation releases $1\\text{ mol HCl}$, which would protonate another mole of free amine into unreactive $\\text{RNH}_3^+\\text{Cl}^-$. Adding pyridine/$\\text{NaOH}$ scavenges $\\text{HCl}$ and drives acylation to completion.',
      },
      {
        id: 'cam-21',
        category: 'numerical',
        topic: 'Isomeric Primary, Secondary, and Tertiary Amines of Formula $C_4H_{11}N$',
        statement:
          'How many total constitutional (structural) amine isomers correspond to the molecular formula $\\text{C}_4\\text{H}_{11}\\text{N}$ (combining $1^\\circ$, $2^\\circ$, and $3^\\circ$ amines)?',
        options: [
          '$8$ ($4$ primary, $3$ secondary, $1$ tertiary)',
          '$7$ ($4$ primary, $2$ secondary, $1$ tertiary)',
          '$6$ ($3$ primary, $2$ secondary, $1$ tertiary)',
          '$9$ ($4$ primary, $3$ secondary, $2$ tertiary)',
        ],
        correctIndex: 0,
        explanation:
          '$1^\\circ$ amines ($\\text{C}_4\\text{H}_9\\text{NH}_2$): $4$ (butan-1-amine, butan-2-amine, $2$-methylpropan-1-amine, $2$-methylpropan-2-amine). $2^\\circ$ amines: $3$ ($N$-methylpropan-1-amine, $N$-methylpropan-2-amine, $N$-ethylethanamine). $3^\\circ$ amines: $1$ ($N,N$-dimethylethanamine). Total $= 8$.',
      },
      {
        id: 'cam-22',
        category: 'numerical',
        topic: 'Hoffmann Bromamide Stoichiometry (Moles of NaOH Consumed)',
        statement:
          'In the complete Hoffmann bromamide degradation of $0.50\\text{ mol}$ of propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$), how many moles of $\\text{Br}_2$ and $\\text{NaOH}$ are stoichiometrically consumed?',
        options: [
          '$0.50\\text{ mol }\\text{Br}_2$ and $2.0\\text{ mol }\\text{NaOH}$',
          '$0.50\\text{ mol }\\text{Br}_2$ and $1.0\\text{ mol }\\text{NaOH}$',
          '$1.0\\text{ mol }\\text{Br}_2$ and $2.0\\text{ mol }\\text{NaOH}$',
          '$0.50\\text{ mol }\\text{Br}_2$ and $0.50\\text{ mol }\\text{NaOH}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $1\\text{ mol}$ amide requires $1\\text{ mol }\\text{Br}_2 + 4\\text{ mol }\\text{NaOH}$, $0.50\\text{ mol}$ propanamide requires $0.50\\text{ mol }\\text{Br}_2$ and $2.0\\text{ mol }\\text{NaOH}$.',
      },
      {
        id: 'cam-23',
        category: 'numerical',
        topic: 'Van Slyke Nitrous Acid Gasometric Estimation of Primary Amines',
        statement:
          'Treating $0.45\\text{ g}$ of a primary aliphatic amine ($\\text{RNH}_2$) with excess nitrous acid ($\\text{HNO}_2$) quantitatively evolves $224\\text{ mL}$ of dry $\\text{N}_2(g)$ at STP ($1\\text{ mol} = 22400\\text{ mL}$). Identify the amine.',
        options: [
          'Ethanamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$, $M = 45\\text{ g mol}^{-1}$)',
          'Methanamine ($\\text{CH}_3\\text{NH}_2$, $M = 31\\text{ g mol}^{-1}$)',
          'Propan-$1$-amine ($\\text{C}_3\\text{H}_7\\text{NH}_2$, $M = 59\\text{ g mol}^{-1}$)',
          'Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$, $M = 93\\text{ g mol}^{-1}$)',
        ],
        correctIndex: 0,
        explanation:
          'From $\\text{RNH}_2 + \\text{HNO}_2 \\to \\text{ROH} + \\text{N}_2\\uparrow + \\text{H}_2\\text{O}$, $n(\\text{RNH}_2) = n(\\text{N}_2) = \\frac{224}{22400} = 0.010\\text{ mol}$. Thus $M = \\frac{0.45}{0.010} = 45\\text{ g mol}^{-1}$, which is $\\text{C}_2\\text{H}_5\\text{NH}_2$ (note aniline would not release $\\text{N}_2$ at $273\\text{ K}$).',
      },
      {
        id: 'cam-24',
        category: 'numerical',
        topic: 'Exhaustive Hoffmann Methylation of Primary Amine ($\\text{CH}_3\\text{I}$ Count)',
        statement:
          'How many moles of iodomethane ($\\text{CH}_3\\text{I}$) are consumed to convert $1.0\\text{ mol}$ of ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) exhaustively into ethyltrimethylammonium iodide ($[\\text{C}_2\\text{H}_5\\text{N(CH}_3)_3]^+\\text{I}^-$) in the presence of mild base ($\\text{K}_2\\text{CO}_3$)?',
        options: [
          '$3.0\\text{ mol}$',
          '$2.0\\text{ mol}$',
          '$1.0\\text{ mol}$',
          '$4.0\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'Three successive nucleophilic substitutions replace the two $\\text{N}-\\text{H}$ hydrogens and quaternize the nitrogen lone pair, consuming $3\\text{ mol }\\text{CH}_3\\text{I}$ per mole of primary amine.',
      },
      {
        id: 'cam-25',
        category: 'numerical',
        topic: 'Hydrolysis of Acetyl Chloride / Mass Gain on Amine Acetylation',
        statement:
          'When $1.0\\text{ mol}$ of an unknown volatile amine $\\text{X}$ reacts completely with excess acetic anhydride ($\\text{CH}_3\\text{CO}_2\\text{O}$), the purified amide product shows a molar mass increase of exactly $84\\text{ g mol}^{-1}$. What type of amine could $\\text{X}$ be (if molar mass gain per $-\\text{NH}_2 \\to -\\text{NHCOCH}_3$ is $42\\text{ g mol}^{-1}$)?',
        options: [
          'A diamine containing TWO primary/secondary $-\\text{NH}_2$ / $-\\text{NH}-$ groups (such as hexane-$1,6$-diamine)',
          'A simple tertiary amine ($\\text{R}_3\\text{N}$)',
          'A mono-amine such as ethylamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$)',
          'A secondary mono-amine ($\\text{R}_2\\text{NH}$)',
        ],
        correctIndex: 0,
        explanation:
          'Each acetylatable $-\\text{NH}-$ bond gains $\\text{CH}_3\\text{CO} - \\text{H} = 43 - 1 = 42\\text{ g mol}^{-1}$ (note mono-amines only undergo monoacetylation under mild conditions). A net gain of $84 = 2 \\times 42\\text{ g mol}^{-1}$ implies $2$ acetylated amino groups.',
      },
      {
        id: 'cam-26',
        category: 'numerical',
        topic: 'pH of Aqueous Methylamine Buffer / Pure Solution',
        statement:
          'An aqueous $0.10\\text{ M}$ solution of methylamine has $K_b = 4.0 \\times 10^{-4}$ at $298\\text{ K}$. Using the quadratic check ($[\\text{OH}^-] = \\frac{-K_b + \\sqrt{K_b^2 + 4K_b c}}{2} \\approx 6.13 \\times 10^{-3}\\text{ M}$, or $\\approx \\sqrt{K_b c} = 6.32 \\times 10^{-3}\\text{ M}$), what is the approximate $\\text{pH}$? ($\\log_{10} 6.13 = 0.79$.)',
        options: [
          '$11.79$',
          '$2.21$',
          '$10.60$',
          '$12.80$',
        ],
        correctIndex: 0,
        explanation:
          'With $[\\text{OH}^-] \\approx 6.13 \\times 10^{-3}\\text{ M}$, $\\text{pOH} = 3 - \\log_{10}(6.13) = 2.21$, giving $\\text{pH} = 14.00 - 2.21 = 11.79$.',
      },
      {
        id: 'cam-27',
        category: 'numerical',
        topic: 'Mass of 2,4,6-Tribromoaniline from Aniline + Br2 Water',
        statement:
          '$4.65\\text{ g}$ of aniline ($M = 93\\text{ g mol}^{-1}$) is treated with excess bromine water to precipitate $2,4,6$-tribromoaniline ($M = 330\\text{ g mol}^{-1}$). Assuming $100\\%$ yield, what mass precipitates?',
        options: [
          '$16.5\\text{ g}$',
          '$8.25\\text{ g}$',
          '$33.0\\text{ g}$',
          '$11.5\\text{ g}$',
        ],
        correctIndex: 0,
        explanation:
          '$4.65\\text{ g}$ aniline $= 0.050\\text{ mol} \\implies 0.050\\text{ mol}$ of $2,4,6$-tribromoaniline $= 0.050 \\times 330 = 16.5\\text{ g}$.',
      },
      {
        id: 'cam-28',
        category: 'numerical',
        topic: 'Iron/HCl Industrial Nitrobenzene Reduction: Fe & HCl Role',
        statement:
          'How many moles of electrons are transferred to reduce $1.0\\text{ mol}$ of nitrobenzene ($\\text{C}_6\\text{H}_5\\text{NO}_2$) completely to aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) using $\\text{Sn}/\\text{HCl}$ ($\\text{PhNO}_2 + 6\\text{H}^+ + 6e^- \\to \\text{PhNH}_2 + 2\\text{H}_2\\text{O}$)?',
        options: [
          '$6\\text{ mol}$',
          '$4\\text{ mol}$',
          '$2\\text{ mol}$',
          '$3\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'In $-\\text{NO}_2$, nitrogen’s formal oxidation state changes from $+3$ (in nitrobenzene) to $-3$ (in aniline), requiring $\\Delta = 6$ electrons per mole.',
      },
      {
        id: 'cam-29',
        category: 'numerical',
        topic: 'Azo Dye Molar Mass Calculation (p-Hydroxyazobenzene)',
        statement:
          'Coupling $1.0\\text{ mol}$ of benzenediazonium chloride ($M = 140.5\\text{ g mol}^{-1}$) with $1.0\\text{ mol}$ of phenol ($M = 94\\text{ g mol}^{-1}$) eliminates $1\\text{ mol HCl}$ ($36.5\\text{ g mol}^{-1}$) to give $p$-hydroxyazobenzene. What is the molar mass of the orange dye?',
        options: [
          '$198\\text{ g mol}^{-1}$',
          '$234.5\\text{ g mol}^{-1}$',
          '$180\\text{ g mol}^{-1}$',
          '$214\\text{ g mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Conservation of mass gives $M(\\text{dye}) = 140.5 + 94 - 36.5 = 198\\text{ g mol}^{-1}$ ($\\text{C}_{12}\\text{H}_{10}\\text{N}_2\\text{O}$).',
      },
      {
        id: 'cam-30',
        category: 'numerical',
        topic: 'Isomeric Aromatic Amines of Formula $C_7H_9N$',
        statement:
          'How many structural isomers containing a benzene ring exist for the molecular formula $\\text{C}_7\\text{H}_9\\text{N}$?',
        options: [
          '$5$ ($o, m, p$-toluidines, benzylamine, and $N$-methylaniline)',
          '$4$',
          '$3$',
          '$6$',
        ],
        correctIndex: 0,
        explanation:
          'The $5$ benzenoid isomers of $\\text{C}_7\\text{H}_9\\text{N}$ are: $o$-toluidine, $m$-toluidine, $p$-toluidine ($3$ $1^\\circ$ arylamines), benzylamine ($1$ $1^\\circ$ aralkylamine), and $N$-methylaniline ($1$ $2^\\circ$ amine).',
      },
      {
        id: 'cam-31',
        category: 'challenger',
        topic: 'Ortho-Substituted Aniline Basicity Anomaly (Solvation + Steric Inhibition)',
        statement:
          'Why is $o$-methylaniline ($o$-toluidine, $\\text{p}K_b = 9.56$) actually a WEAKER base in water than unsubstituted aniline ($\\text{p}K_b = 9.38$), even though $-\\text{CH}_3$ is an electron-donating group?',
        options: [
          'Steric hindrance by the ortho methyl group twists/crowds the protonated $-\\text{NH}_3^+$ group and disrupts stabilizing hydrogen-bonding solvation by water (ortho effect in anilines)',
          'Ortho-methyl exerts a $-R$ resonance pull through $\\pi$-bonds',
          'Aniline is aromatic whereas $o$-toluidine is non-aromatic',
          '$o$-Toluidine forms an intramolecular amide',
        ],
        correctIndex: 0,
        explanation:
          'While $p$-toluidine ($\\text{p}K_b = 8.92$) is stronger than aniline via $+I$/hyperconjugation, almost ALL ortho-substituted anilines (including $o$-toluidine) are weaker bases than aniline in water because the ortho group impedes solvation of the conjugate acid $-\\text{NH}_3^+$ ion.',
      },
      {
        id: 'cam-32',
        category: 'challenger',
        topic: 'Steric Inhibition of Resonance in N,N-Dimethyl-2,6-dimethylaniline',
        statement:
          'Compare the basicities of $N,N$-dimethylaniline ($\\text{I}$, $\\text{p}K_b = 8.94$) and $N,N$-dimethyl-$2,6$-dimethylaniline ($\\text{II}$, $\\text{p}K_b = 6.77$). Why is $\\text{II}$ nearly $150$ times STRONGER a base than $\\text{I}$?',
        options: [
          'Two bulky ortho methyl groups force the $-\\text{N(CH}_3)_2$ group out of the benzene plane, breaking lone-pair conjugation with the ring (steric inhibition of resonance) and making the nitrogen lone pair localized and far more basic',
          'Two ortho methyls double the $-R$ effect of nitrogen',
          'Protonation occurs on the benzene ring carbon in $\\text{II}$',
          'Water solvates $\\text{II}$ via $3$ extra $\\text{N}-\\text{H}$ bonds',
        ],
        correctIndex: 0,
        explanation:
          'This classic phenomenon—steric inhibition of resonance (SIR)—twists $-\\text{NMe}_2$ orthogonal to the aromatic $\\pi$-cloud. Because the lone pair can no longer delocalize into the benzene ring, it stays localized on nitrogen like an aliphatic amine, raising basicity dramatically.',
      },
      {
        id: 'cam-33',
        category: 'challenger',
        topic: 'Zwitterion Form & Failure of Sulfanilic Acid in Diazo vs Friedel-Crafts',
        statement:
          'Sulfanilic acid ($4$-aminobenzenesulfonic acid) has a very high melting point ($>550\\text{ K}$, decomposing), is practically insoluble in organic solvents, and dissolves in aqueous $\\text{NaOH}$ but NOT in dilute aqueous $\\text{HCl}$. Why?',
        options: [
          'It exists internally as a dipolar zwitterion ($\\text{H}_3\\overset{+}{\\text{N}}-\\text{C}_6\\text{H}_4-\\text{SO}_3^-$); strongly acidic $-\\text{SO}_3\\text{H}$ already protonates $-\\text{NH}_2$, so $\\text{NaOH}$ deprotonates $-\\text{NH}_3^+$ to a soluble salt whereas dilute $\\text{HCl}$ cannot protonate the weakly basic $-\\text{SO}_3^-$',
          'It forms a cyclic lactam dimer',
          'The sulfonic acid group polymerizes spontaneously in dilute $\\text{HCl}$',
          'Aniline rings never dissolve in mineral acids',
        ],
        correctIndex: 0,
        explanation:
          'Sulfanilic acid undergoes internal proton transfer to form $\\text{H}_3\\overset{+}{\\text{N}}-\\text{C}_6\\text{H}_4-\\text{SO}_3^-$. Aqueous $\\text{NaOH}$ converts $-\\text{NH}_3^+$ back to soluble sodium sulfanilate, whereas $-\\text{SO}_3^-$ ($\\text{H}_2\\text{SO}_4$-like strong conjugate acid) is too weak a base to accept a proton from dilute $\\text{HCl}$.',
      },
      {
        id: 'cam-34',
        category: 'challenger',
        topic: 'Hoffmann Elimination ($4^\\circ$ Ammonium Hydroxide Pyrolysis)',
        statement:
          'When $sec$-butyltrimethylammonium hydroxide ($[\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3)\\text{N}^+(\\text{CH}_3)_3]\\text{OH}^-$) is heated strongly, which alkene predominates and why?',
        options: [
          'But-$1$-ene (least substituted Hofmann alkene), because bulky $-\\text{N}^+(\\text{CH}_3)_3$ sterically blocks internal $\\beta$-H abstraction and inductive withdrawal increases carbanion-like character in the $E2$ transition state, favouring primary $\\beta$-H removal',
          '$trans$-But-$2$-ene (Saytzeff alkene) exclusively',
          'Propene and methane via $\\text{C}-\\text{C}$ cleavage',
          'No alkene forms; $sec$-butanol forms by $\\text{S}_\\text{N}2$',
        ],
        correctIndex: 0,
        explanation:
          'Pyrolysis of quaternary ammonium hydroxides (Hoffmann exhaustive methylation/elimination) uses a very bulky poor leaving group ($-\\text{NMe}_3^+$). Both steric crowding and $E1\\text{cb}$-like transition state acidity favour removing a proton from the least substituted terminal $\\beta$-carbon (giving but-$1$-ene).',
      },
      {
        id: 'cam-35',
        category: 'challenger',
        topic: 'Synthesis of 1,3,5-Tribromobenzene from Aniline',
        statement:
          'To prepare $1,3,5$-tribromobenzene cleanly from aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$), which exact three-step sequence succeeds?',
        options: [
          '(1) $\\text{Br}_2/\\text{H}_2\\text{O}$ $\\to$ $2,4,6$-tribromoaniline; (2) $\\text{NaNO}_2/\\text{HCl}$ ($273\\text{ K}$) $\\to$ diazonium salt; (3) $\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$ (or $\\text{C}_2\\text{H}_5\\text{OH}$)',
          '(1) $\\text{NaNO}_2/\\text{HCl}$; (2) $\\text{H}_3\\text{PO}_2$; (3) $\\text{Br}_2/\\text{FeBr}_3$',
          '(1) $(\\text{CH}_3\\text{CO})_2\\text{O}$; (2) $\\text{Br}_2/\\text{H}_2\\text{O}$; (3) $\\text{NaOH}$',
          'Direct bromination of benzene with $\\text{Br}_2/\\text{FeBr}_3$ in excess',
        ],
        correctIndex: 0,
        explanation:
          'Brominating benzene directly yields $1,2,4$-tribromobenzene because $-\\text{Br}$ is $o,p$-directing. Using $-\\text{NH}_2$ as a temporary $2,4,6$-directing activator with $\\text{Br}_2/\\text{H}_2\\text{O}$, followed by diazotization and $\\text{H}_3\\text{PO}_2$ deamination, yields pure $1,3,5$-tribromobenzene cleanly.',
      },
      {
        id: 'cam-36',
        category: 'challenger',
        topic: 'Secondary Amine + Nitrous Acid: Liebermann Nitroso Test',
        statement:
          'When $N$-methylaniline (a $2^\\circ$ amine) reacts with $\\text{NaNO}_2 + \\text{HCl}$ at $273\\text{ K}$, instead of liberating $\\text{N}_2$ gas or forming a diazonium salt, what product separates as a yellow oily layer?',
        options: [
          '$N$-Nitroso-$N$-methylaniline ($\\text{C}_6\\text{H}_5\\text{N(CH}_3)-\\text{N}=\\text{O}$), which gives Liebermann’s colour test with phenol + $\\text{H}_2\\text{SO}_4$',
          '$p$-Nitroso-$N$-methylaniline directly in $100\\%$ yield',
          'Methanol and benzenediazonium chloride',
          '$N,N$-Dimethylaniline',
        ],
        correctIndex: 0,
        explanation:
          '$2^\\circ$ aliphatic and aromatic amines lack the second $\\text{N}-\\text{H}$ required to dehydrate to a diazonium ion; nitrosation stops at yellow oily $N$-nitrosamines ($\\text{R}_2\\text{N}-\\text{N}=\\text{O}$). (With $3^\\circ$ aromatic amines like $N,N$-dimethylaniline, $\\text{NO}^+$ performs electrophilic ring substitution at the $para$ position!)',
      },
      {
        id: 'cam-37',
        category: 'challenger',
        topic: 'Tertiary Aromatic Amine + Nitrous Acid Regioselectivity',
        statement:
          'Treating $N,N$-dimethylaniline with cold $\\text{NaNO}_2 + \\text{HCl}$ produces predominantly:',
        options: [
          '$p$-Nitroso-$N,N$-dimethylaniline (C-nitrosation on the activated benzene ring)',
          'No reaction at any carbon or nitrogen atom',
          'Benzenediazonium chloride + dimethyl ether',
          '$N$-Nitroso-$N$-methylaniline via demethylation',
        ],
        correctIndex: 0,
        explanation:
          'Since $3^\\circ$ $N,N$-dimethylaniline has no $\\text{N}-\\text{H}$ proton to lose after N-nitrosation, the nitrosonium ion ($\\text{NO}^+$) instead undergoes electrophilic aromatic substitution at the highly activated $para$ carbon to yield green $p$-nitroso-$N,N$-dimethylaniline.',
      },
      {
        id: 'cam-38',
        category: 'challenger',
        topic: 'Selective Reduction of One Nitro Group in m-Dinitrobenzene',
        statement:
          'Which reagent selectively reduces ONLY ONE nitro group of $1,3$-dinitrobenzene to give $m$-nitroaniline in high yield?',
        options: [
          'Ammonium sulfide ($\\text{(NH}_4)_2\\text{S}$) or sodium polysulfide ($\\text{Na}_2\\text{S}_x$)',
          'Tin and excess concentrated $\\text{HCl}$ ($\\text{Sn}/\\text{HCl}$)',
          'Lithium aluminium hydride ($\\text{LiAlH}_4$)',
          '$\\text{H}_2$ over Raney $\\text{Ni}$ at $400\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'In Zinin reduction, mild sulfide/polysulfide reagents selectively reduce one $-\\text{NO}_2$ group to $-\\text{NH}_2$, whereas $\\text{Sn}/\\text{HCl}$ or catalytic $\\text{H}_2/\\text{Ni}$ reduces both nitro groups to $1,3$-diaminobenzene.',
      },
      {
        id: 'cam-39',
        category: 'challenger',
        topic: 'Diazonium Salt Coupling Site Competition in Naphthol / Resorcinol / blocked para',
        statement:
          'When $p$-cresol ($4$-methylphenol) is treated with benzenediazonium chloride in weakly alkaline solution ($\\text{pH } 9$), where does azo coupling occur?',
        options: [
          'Ortho to the $-\\text{OH}$ group ($2$-hydroxy-$5$-methylazobenzene), because $-\\text{O}^-$ dominates directing power and the $para$ position is blocked',
          'No reaction occurs whenever the $para$ position is occupied',
          'Ortho to the $-\\text{CH}_3$ group ($3$-position relative to $-\\text{OH}$)',
          'Ipso displacement of $-\\text{CH}_3$ as methane',
        ],
        correctIndex: 0,
        explanation:
          'Although azo coupling strongly prefers the less sterically hindered $para$ position, when $para$ is blocked by $-\\text{CH}_3$, coupling with phenoxide readily proceeds $ortho$ to $-\\text{O}^-$ (unlike $o$-cresol, which couples cleanly $para$ to $-\\text{O}^-$).',
      },
      {
        id: 'cam-40',
        category: 'challenger',
        topic: 'Carbylamine + Hinsberg Multi-Step Unknown Amine Identification',
        statement:
          'An optically active amine $A$ ($\\text{C}_4\\text{H}_{11}\\text{N}$) gives a foul-smelling gas with $\\text{CHCl}_3/\\text{KOH}$ and yields a sulfonamide with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ that dissolves completely in aqueous $\\text{KOH}$. What is $A$?',
        options: [
          'Butan-$2$-amine ($\\text{CH}_3\\text{CH(NH}_2)\\text{CH}_2\\text{CH}_3$)',
          '$2$-Methylpropan-$2$-amine ($tert$-butylamine)',
          '$N$-Methylpropan-$1$-amine',
          '$N,N$-Dimethylethanamine',
        ],
        correctIndex: 0,
        explanation:
          'Positive carbylamine test and alkali-soluble Hinsberg sulfonamide prove $A$ is a $1^\\circ$ amine. Among the four $1^\\circ$ isomers of $\\text{C}_4\\text{H}_{11}\\text{N}$, ONLY butan-$2$-amine contains a chiral carbon ($\\text{C}2$) and is optically active.',
      },
    ],
  },

  'chem-biomolecules': {
    chapterLabel: 'Chapter 19',
    title: 'Biomolecules — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (22 Conceptual, 8 Numerical, 10 Challengers) covering monosaccharide cyclic hemiacetals, disaccharides and polysaccharides, amino acid zwitterions and protein structures, enzymes, vitamins, DNA/RNA nucleic acids, and hormones.',
    storageKey: 'imp_q_chem_biomolecules_v1',
    questions: [
      {
        id: 'cbio-1',
        category: 'conceptual',
        topic: 'D/L Configuration vs (+)/(-) Optical Sign in Carbohydrates',
        statement:
          'Why is natural fructose named $\\text{D}$-$(-)$-fructose while natural glucose is named $\\text{D}$-$(+)$-glucose?',
        options: [
          'Both carry the bottom-most chiral $-\\text{OH}$ ($\\text{C}5$) on the right in Fischer projection matching $\\text{D}$-(+)-glyceraldehyde ($\\text{D}$ family), whereas $(+)$ and $(-)$ record the actual measured direction of plane-polarized light rotation',
          '$\\text{D}$ stands strictly for dextrorotatory and $(-)$ indicates basic character',
          'Fructose belongs to the $\\text{L}$-series structurally because it rotates light to the left',
          'Only ketoses carry the $\\text{D}$ prefix while aldoses carry $\\text{L}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{D}/\\text{L}$ denotes relative stereochemical configuration at the highest-numbered chiral carbon ($\\text{C}5$ in hexoses) compared to $(R)$-(+)-glyceraldehyde and bears NO fixed relation to the experimental optical rotation sign $(+)/(-)$.',
      },
      {
        id: 'cbio-2',
        category: 'conceptual',
        topic: 'Chemical Evidence for Open-Chain Glucose Structure',
        statement:
          'Which matching of reagent to structural conclusion for $\\text{D}$-glucose is INCORRECT?',
        options: [
          'Reaction with $\\text{Br}_2$ water to give gluconic acid proves glucose is a ketose with a ketone at $\\text{C}2$',
          'Prolonged heating with $\\text{HI}$ giving $n$-hexane proves all six carbons form an unbranched straight chain',
          'Reaction with acetic anhydride giving glucose pentaacetate proves the presence of $5$ $-\\text{OH}$ groups',
          'Oxidation with concentrated $\\text{HNO}_3$ to saccharic acid alongside $\\text{Br}_2$ oxidation proves a primary alcohol ($-\\text{CH}_2\\text{OH}$) alongside $-\\text{CHO}$',
        ],
        correctIndex: 0,
        explanation:
          'Mild bromine water oxidizes ONLY an aldehyde group ($-\\text{CHO} \\to -\\text{COOH}$) into gluconic acid (ketoses do not react with $\\text{Br}_2$ water), proving glucose has an aldehydic carbonyl at $\\text{C}1$.',
      },
      {
        id: 'cbio-3',
        category: 'conceptual',
        topic: 'Limitations of Open-Chain Glucose Structure & Cyclic Hemiacetal',
        statement:
          'Which experimental observation CANNOT be explained by the open-chain structure of $\\text{D}$-glucose and proved the existence of its cyclic $\\alpha/\\beta$-pyranose hemiacetal forms?',
        options: [
          'Despite possessing a formal $-\\text{CHO}$ group, crystalline glucose fails to give Schiff’s test or a $\\text{NaHSO}_3$ addition adduct, AND glucose pentaacetate does not react with hydroxylamine ($\\text{NH}_2\\text{OH}$)',
          'Glucose reacts with excess $\\text{HCN}$ to form a cyanohydrin',
          'Glucose reduces Tollens’ and Fehling’s reagents on warming',
          'Glucose reacts with $\\text{HI}$ on prolonged heating to give $n$-hexane',
        ],
        correctIndex: 0,
        explanation:
          'In cyclic hemiacetal $\\alpha$- and $\\beta$-D-glucopyranose, the $\\text{C}1$ aldehyde is masked; very weak reagents like Schiff’s/$\\text{NaHSO}_3$ cannot reopen the ring, and once acetylated as the pentaacetate at $\\text{C}1$, mutarotation is locked shut so $\\text{NH}_2\\text{OH}$ cannot react.',
      },
      {
        id: 'cbio-4',
        category: 'conceptual',
        topic: 'Anomers ($\\alpha$ vs $\\beta$) vs Epimers in Monosaccharides',
        statement:
          'Identify the stereochemical relationship between (I) $\\alpha$-$\\text{D}$-$(+)$-glucopyranose and $\\beta$-$\\text{D}$-$(+)$-glucopyranose, and (II) $\\text{D}$-glucose and $\\text{D}$-galactose.',
        options: [
          '(I) Anomers (diastereomers differing solely in configuration at the $\\text{C}1$ hemiacetal carbon); (II) $\\text{C}4$-epimers (diastereomers differing solely at chiral $\\text{C}4$)',
          '(I) Enantiomers; (II) Constitutional isomers',
          '(I) $\\text{C}2$-epimers; (II) Anomers',
          'Both pairs are mirror-image enantiomers',
        ],
        correctIndex: 0,
        explanation:
          'Anomers are cyclic carbohydrate diastereomers differing specifically at the newly created hemiacetal/hemiketal carbon ($\\text{C}1$ in aldoses), whereas epimers differ at one other stereocenter ($\\text{C}2$ for glucose/mannose; $\\text{C}4$ for glucose/galactose).',
      },
      {
        id: 'cbio-5',
        category: 'conceptual',
        topic: 'Reducing vs Non-Reducing Sugars & Why Sucrose Is Non-Reducing',
        statement:
          'Maltose and lactose are reducing disaccharides, whereas sucrose is a NON-REDUCING sugar. What structural feature accounts for this difference?',
        options: [
          'In sucrose, BOTH anomeric carbons ($\\text{C}1$ of $\\alpha$-D-glucose and $\\text{C}2$ of $\\beta$-D-fructose) are locked together in the glycosidic linkage leaving zero free hemiacetal/hemiketal groups; maltose and lactose retain one free hemiacetal ring',
          'Sucrose contains a ketone whereas ketones can never reduce Tollens’ reagent',
          'Sucrose is a $1\\text{–}4$ linked polymer of $\\beta$-D-glucose only',
          'Sucrose has zero $-\\text{OH}$ groups',
        ],
        correctIndex: 0,
        explanation:
          'A free hemiacetal/hemiketal group equilibrates in water to an open-chain reducing aldehyde/$\\alpha$-hydroxyketone. Because sucrose joins C1(Glc) directly to C2(Fru), neither ring can open in alkaline Tollens’/Fehling’s solution.',
      },
      {
        id: 'cbio-6',
        category: 'conceptual',
        topic: 'Invert Sugar Hydrolysis of Sucrose',
        statement:
          'Why is the equimolar hydrolysis product of sucrose called “invert sugar”?',
        options: [
          'Dextrorotatory sucrose ($[\\alpha]_D = +66.5^\\circ$) hydrolyzes into $\\text{D}$-$(+)$-glucose ($+52.5^\\circ$) and strongly levorotatory $\\text{D}$-$(-)$-fructose ($-92.4^\\circ$), inverting the net optical rotation of the solution from $(+)$ to $(-)$',
          'Hydrolysis inverts the stereochemistry at every carbon of glucose from $\\text{D}$ to $\\text{L}$',
          'Sucrose becomes insoluble upon boiling with water',
          'Invertase reverses the glycosidic bond from $\\alpha$ to $\\beta$ without cleavage',
        ],
        correctIndex: 0,
        explanation:
          'Because the magnitude of levorotation of D-fructose ($-92.4^\\circ$) exceeds the dextrorotation of D-glucose ($+52.5^\\circ$), the mixture rotates plane-polarized light in the opposite (levo) direction relative to initial sucrose.',
      },
      {
        id: 'cbio-7',
        category: 'conceptual',
        topic: 'Polysaccharides Comparison: Amylose, Amylopectin, Cellulose, and Glycogen',
        statement:
          'Which comparison among the major D-glucose polysaccharides is ACCURATE?',
        options: [
          'Amylose is a water-soluble unbranched $\\alpha$-$1,4$-glucose chain ($15\\text{–}20\\%$ of starch); amylopectin ($80\\text{–}85\\%$ of starch) and glycogen are branched $\\alpha$-$1,4/\\alpha$-$1,6$ polymers; cellulose is a linear $\\beta$-$1,4$-D-glucose polymer',
          'Cellulose uses $\\alpha$-$1,4$ linkages whereas starch uses $\\beta$-$1,4$ linkages',
          'Amylose is insoluble and highly branched while amylopectin is linear and water-soluble',
          'Glycogen is composed of $\\beta$-D-fructose chains',
        ],
        correctIndex: 0,
        explanation:
          'Starch combines helical $\\alpha$-1,4 amylose (water-soluble, blue complex with $\\text{I}_2$) and $\\alpha$-1,6-branched amylopectin (water-insoluble); glycogen (“animal starch”) has an even higher $\\alpha$-1,6 branch density; plant cell-wall cellulose forms rigid H-bonded sheets via $\\beta$-1,4 links.',
      },
      {
        id: 'cbio-8',
        category: 'conceptual',
        topic: 'Optically Inactive Amino Acid & Zwitterionic Amphoteric Behaviour',
        statement:
          'Out of the $20$ common proteinogenic $\\alpha$-amino acids, which one is optically INACTIVE (achiral), and in what predominant form do amino acids exist in crystalline solids and neutral water?',
        options: [
          'Glycine ($\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COOH}$); exists predominantly as a dipolar zwitterion ($^+\\text{H}_3\\text{N}-\\text{CHR}-\\text{COO}^-$)',
          'Alanine; exists as a neutral uncharged molecule $\\text{H}_2\\text{N}-\\text{CHR}-\\text{COOH}$',
          'Proline; exists as a volatile covalent dimer',
          'Cysteine; exists only as a trianion',
        ],
        correctIndex: 0,
        explanation:
          'Glycine has two identical $-\\text{H}$ atoms on its $\\alpha$-carbon, making it achiral. Internal acid–base transfer yields high-melting water-soluble zwitterions with salt-like properties.',
      },
      {
        id: 'cbio-9',
        category: 'conceptual',
        topic: 'Essential vs Non-Essential Amino Acids',
        statement:
          'Which set contains ONLY ESSENTIAL $\\alpha$-amino acids (which cannot be synthesized sufficiently in the human body and must be obtained through diet)?',
        options: [
          'Valine, Leucine, Isoleucine, Lysine, Methionine',
          'Glycine, Alanine, Glutamic acid, Aspartic acid, Serine',
          'Glycine, Valine, Alanine, Cysteine, Tyrosine',
          'Proline, Serine, Asparagine, Glutamine, Alanine',
        ],
        correctIndex: 0,
        explanation:
          'The ten essential amino acids (in growing humans) are Valine, Leucine, Isoleucine, Arginine, Lysine, Threonine, Methionine, Phenylalanine, Tryptophan, and Histidine. Glycine, alanine, serine, glutamate, aspartate, proline, and tyrosine are non-essential.',
      },
      {
        id: 'cbio-10',
        category: 'conceptual',
        topic: 'Fibrous vs Globular Proteins Examples and Solubility',
        statement:
          'Classify keratin (hair/wool/silk), myosin (muscle), insulin, and egg albumin correctly as fibrous or globular proteins.',
        options: [
          'Keratin and myosin = fibrous (water-insoluble parallel polypeptide chains held by H- and disulfide bonds); insulin and albumin = globular (water-soluble folded spherical chains)',
          'Insulin and keratin = fibrous; myosin and albumin = globular',
          'All four are water-soluble globular proteins',
          'Myosin and albumin = fibrous; keratin and insulin = globular',
        ],
        correctIndex: 0,
        explanation:
          'Fibrous proteins (keratin, collagen, myosin) adopt elongated fiber bundles insoluble in water for structural/mechanical roles, whereas globular proteins (insulin, hemoglobin, enzymes, albumin) fold hydrophobic side chains inward and polar groups outward for water solubility.',
      },
      {
        id: 'cbio-11',
        category: 'conceptual',
        topic: 'Levels of Protein Structure & Peptide Bond Planarity',
        statement:
          'Why is rotation restricted around the $\\text{C}-\\text{N}$ peptide linkage ($-\\text{CO}-\\text{NH}-$), and which levels of protein structure stabilize an $\\alpha$-helix versus multi-subunit hemoglobin ($\\alpha_2\\beta_2$)?',
        options: [
          'Resonance imparts partial double-bond character to $\\text{C}-\\text{N}$ keeping the $6$-atom amide unit planar; $\\alpha$-helix ($2^\\circ$ structure) is stabilized by regular intramolecular $i \\to i+4$ $\\text{C}=\\text{O}\\cdots\\text{H}-\\text{N}$ H-bonds, while hemoglobin’s four-subunit assembly defines quaternary ($4^\\circ$) structure',
          'Peptide bonds rotate freely ($sp^3$); $\\alpha$-helix is primary structure and hemoglobin assembly is secondary structure',
          '$\\alpha$-helix is held solely by covalent disulfide bridges between chains',
          'Quaternary structure refers to the linear amino acid sequence',
        ],
        correctIndex: 0,
        explanation:
          'Amide resonance ($\\text{O}=\\text{C}-\\text{NH} \\leftrightarrow ^-\\text{O}-\\text{C}=\\overset{+}{\\text{N}}\\text{H}$) locks the peptide group planar (usually $trans$). Regular backbone H-bonding gives $2^\\circ$ structures ($\\alpha$-helix intramolecular; $\\beta$-sheet intermolecular), tertiary folding gives 3D shape, and spatial packing of multiple folded chains gives $4^\\circ$ structure.',
      },
      {
        id: 'cbio-12',
        category: 'conceptual',
        topic: 'Denaturation of Proteins (Coagulation of Egg White / Curdling of Milk)',
        statement:
          'When a globular protein is heated or treated with strong acid/alkali (denaturation, such as boiling egg white or lactic acid curdling milk), which structural levels are disrupted and which remains intact?',
        options: [
          'Secondary ($2^\\circ$), tertiary ($3^\\circ$), and quaternary ($4^\\circ$) structures unfold with loss of biological activity, whereas the covalent primary ($1^\\circ$) amino acid sequence remains intact',
          'Primary ($1^\\circ$) peptide bonds cleave into free amino acids while $2^\\circ$ helices remain folded',
          'Only quaternary structure breaks while enzyme activity doubles',
          'All four levels including $1^\\circ$ sequence are completely unchanged',
        ],
        correctIndex: 0,
        explanation:
          'Mild heat or pH shift breaks weak H-bonds, hydrophobic interactions, and salt bridges holding $2^\\circ/3^\\circ/4^\\circ$ folding together without hydrolyzing the strong covalent peptide backbone ($1^\\circ$ structure).',
      },
      {
        id: 'cbio-13',
        category: 'conceptual',
        topic: 'Enzyme Catalysis Specificity & Mechanism',
        statement:
          'Which statement regarding biological enzymes is INCORRECT?',
        options: [
          'Enzymes increase the equilibrium constant $K_{\\text{eq}}$ of metabolic reactions by supplying chemical energy',
          'Nearly all natural enzymes are globular proteins that reduce activation energy $E_a$ by providing an alternative pathway',
          'Enzyme names end in “-ase” and reflect their substrate or reaction class (e.g., maltase hydrolyzes maltose, oxidoreductases catalyze redox)',
          'Enzymes exhibit high substrate and stereochemical specificity',
        ],
        correctIndex: 0,
        explanation:
          'Like all catalysts, enzymes accelerate forward and reverse rates equally by lowering the activation barrier $E_a$, leaving the thermodynamic equilibrium constant $K_{\\text{eq}}$ and $\\Delta G^\\circ$ completely unchanged.',
      },
      {
        id: 'cbio-14',
        category: 'conceptual',
        topic: 'Vitamins Classification & Vitamin B12 Storage Exception',
        statement:
          'Fat-soluble vitamins ($A, D, E, K$) are stored in the liver and adipose tissue, whereas water-soluble vitamins ($B$-group and $C$) must generally be supplied regularly in the diet because they are excreted in urine. Which water-soluble vitamin is the NOTABLE EXCEPTION stored in the human body (liver), and which metal does it contain?',
        options: [
          'Vitamin $\\text{B}_{12}$ (cyanocobalamin), containing cobalt ($\\text{Co}$)',
          'Vitamin $\\text{C}$ (ascorbic acid), containing iron ($\\text{Fe}$)',
          'Vitamin $\\text{B}_1$ (thiamine), containing magnesium ($\\text{Mg}$)',
          'Vitamin $\\text{B}_6$ (pyridoxine), containing zinc ($\\text{Zn}$)',
        ],
        correctIndex: 0,
        explanation:
          'Vitamin $\\text{B}_{12}$ is uniquely stored in the liver for years despite being water-soluble, and contains a central $\\text{Co}^{3+}$ ion coordinated in a corrin ring.',
      },
      {
        id: 'cbio-15',
        category: 'conceptual',
        topic: 'Vitamin Deficiency Diseases Match',
        statement:
          'Match each vitamin to its classic NCERT deficiency disorder: (I) Vitamin $\\text{B}_1$ (Thiamine), (II) Vitamin $\\text{C}$, (III) Vitamin $\\text{D}$, (IV) Vitamin $\\text{K}$.',
        options: [
          '(I) Beri-beri; (II) Scurvy (bleeding gums); (III) Rickets in children / osteomalacia in adults; (IV) Increased blood-clotting time',
          '(I) Scurvy; (II) Beri-beri; (III) Pernicious anaemia; (IV) Night blindness',
          '(I) Cheilosis; (II) Rickets; (III) Scurvy; (IV) Sterility / RBC fragility',
          '(I) Goitre; (II) Xerophthalmia; (III) Beri-beri; (IV) Convulsions',
        ],
        correctIndex: 0,
        explanation:
          'Standard vitamin deficiencies: $\\text{A}$ $\\to$ xerophthalmia/night blindness; $\\text{B}_1$ $\\to$ beri-beri; $\\text{B}_2$ $\\to$ cheilosis; $\\text{B}_6$ $\\to$ convulsions; $\\text{B}_{12}$ $\\to$ pernicious anaemia; $\\text{C}$ $\\to$ scurvy; $\\text{D}$ $\\to$ rickets; $\\text{E}$ $\\to$ increased fragility of RBCs & muscular weakness; $\\text{K}$ $\\to$ delayed blood clotting.',
      },
      {
        id: 'cbio-16',
        category: 'conceptual',
        topic: 'DNA vs RNA Structural & Chemical Differences',
        statement:
          'Which set accurately lists the three chemical differences between DNA and RNA?',
        options: [
          'DNA contains $\\beta$-$\\text{D}$-$2$-deoxyribose sugar, thymine ($\\text{T}$) pyrimidine, and normally exists as a double-stranded helix; RNA contains $\\beta$-$\\text{D}$-ribose sugar, uracil ($\\text{U}$) instead of thymine, and is usually single-stranded',
          'DNA contains ribose and uracil; RNA contains $2$-deoxyribose and thymine',
          'DNA uses $2^\\prime\\text{–}5^\\prime$ phosphodiester linkages while RNA uses $3^\\prime\\text{–}5^\\prime$ amide bonds',
          'RNA lacks phosphate groups altogether',
        ],
        correctIndex: 0,
        explanation:
          'Both DNA and RNA share purines Adenine ($\\text{A}$) and Guanine ($\\text{G}$), pyrimidine Cytosine ($\\text{C}$), and $3^\\prime \\to 5^\\prime$ phosphodiester backbones, differing in $2$-deoxyribose vs ribose, Thymine vs Uracil, and double- vs single-stranded architecture.',
      },
      {
        id: 'cbio-17',
        category: 'conceptual',
        topic: 'Nucleoside vs Nucleotide Composition & Linkage Positions',
        statement:
          'How does a nucleotide differ from a nucleoside, and at which sugar carbons are the heterocyclic base and phosphate ester attached?',
        options: [
          'A nucleoside = Base + Pentose sugar (base at $\\text{C}1^\\prime$); a nucleotide = Base + Sugar + Phosphate group (phosphate esterified at $\\text{C}5^\\prime$)',
          'A nucleoside contains phosphate while a nucleotide lacks phosphate',
          'Both base and phosphate attach directly to $\\text{C}1^\\prime$',
          'A nucleotide consists of two purine bases joined without any sugar',
        ],
        correctIndex: 0,
        explanation:
          'In nucleosides, the nitrogenous base forms a $\\beta$-glycosidic bond at $\\text{C}1^\\prime$ of the pentose; esterifying a phosphoric acid unit onto the $\\text{C}5^\\prime-\\text{OH}$ produces a nucleotide monomer, which polymerizes via $3^\\prime \\to 5^\\prime$ phosphodiester linkages.',
      },
      {
        id: 'cbio-18',
        category: 'conceptual',
        topic: 'Watson-Crick Base Pairing Hydrogen Bond Counts',
        statement:
          'In the Watson-Crick double-stranded B-DNA helix, which complementary base pairs form between the two antiparallel strands and with how many hydrogen bonds?',
        options: [
          'Adenine pairs with Thymine ($\\text{A}=\\text{T}$) via $2$ H-bonds; Guanine pairs with Cytosine ($\\text{G}\\equiv\\text{C}$) via $3$ H-bonds',
          'Adenine pairs with Guanine via $3$ H-bonds; Cytosine pairs with Thymine via $2$ H-bonds',
          'Adenine pairs with Thymine via $3$ H-bonds; Guanine pairs with Cytosine via $2$ H-bonds',
          'Purines pair exclusively with purines to keep helix diameter constant',
        ],
        correctIndex: 0,
        explanation:
          'Consistent helix diameter requires pairing a bicyclic purine with a monocyclic pyrimidine: $\\text{A}=\\text{T}$ forms $2$ H-bonds and $\\text{G}\\equiv\\text{C}$ forms $3$ H-bonds (making GC-rich DNA thermally more stable with higher melting temperature $T_m$).',
      },
      {
        id: 'cbio-19',
        category: 'conceptual',
        topic: 'Types of RNA and Cellular Functions',
        statement:
          'Which three main functional types of RNA participate in protein synthesis from DNA instructions?',
        options: [
          'Messenger RNA ($\\text{mRNA}$), ribosomal RNA ($\\text{rRNA}$), and transfer RNA ($\\text{tRNA}$)',
          'Alpha RNA, beta RNA, and gamma RNA',
          'Plasmid RNA, genomic RNA, and mitochondrial DNA',
          'Histone RNA, steroid RNA, and enzymatic RNA',
        ],
        correctIndex: 0,
        explanation:
          '$\\text{mRNA}$ carries codon sequence from DNA, $\\text{tRNA}$ delivers specific amino acids matched to codons via anticodons, and $\\text{rRNA}$ forms the structural and catalytic core of ribosomes.',
      },
      {
        id: 'cbio-20',
        category: 'conceptual',
        topic: 'Chemical Classification & Functions of Hormones',
        statement:
          'Match each human hormone to its chemical class and physiological role: (I) Insulin, (II) Estrogen / Testosterone, (III) Thyroxine, (IV) Epinephrine (adrenaline).',
        options: [
          '(I) Polypeptide lowering blood glucose; (II) Steroids regulating sex characteristics; (III) Iodinated amino-acid derivative controlling metabolism; (IV) Amine/amino-acid derivative mediating fight-or-flight stress response',
          '(I) Steroid raising blood sugar; (II) Polypeptides; (III) Fat-soluble vitamin; (IV) Nucleic acid',
          '(I) Amino-acid derivative; (II) Polysaccharides; (III) Steroid; (IV) Polypeptide',
          'All four hormones are cholesterol-derived steroids',
        ],
        correctIndex: 0,
        explanation:
          'Hormones fall into three chemical classes: polypeptides (insulin, glucagon), steroids (testosterone, estradiol, progesterone, glucocorticoids/cortisone), and amino-acid derivatives (thyroxine from tyrosine + iodine; epinephrine/norepinephrine).',
      },
      {
        id: 'cbio-21',
        category: 'conceptual',
        topic: 'Zwitterion vs Acidic/Basic Media Protonation States of Glycine',
        statement:
          'During paper electrophoresis of glycine ($\\text{p}I \\approx 6.0$) in aqueous buffer at (A) $\\text{pH } 2.0$ and (B) $\\text{pH } 10.0$, toward which electrodes does glycine migrate?',
        options: [
          '(A) Toward the cathode ($-$) as net cation $^+\\text{H}_3\\text{NCH}_2\\text{COOH}$; (B) Toward the anode ($+$) as net anion $\\text{H}_2\\text{NCH}_2\\text{COO}^-$',
          '(A) Toward the anode ($+$); (B) Toward the cathode ($-$)',
          'Does not migrate at either $\\text{pH}$',
          'Migrates toward the cathode at both $\\text{pH } 2.0$ and $\\text{pH } 10.0$',
        ],
        correctIndex: 0,
        explanation:
          'Below its isoelectric point ($\\text{pH} < \\text{p}I$), excess $\\text{H}^+$ protonates $-\\text{COO}^-$ into neutral $-\\text{COOH}$, leaving net $+1$ charge (migrates to negative cathode). Above $\\text{p}I$, $\\text{OH}^-$ deprotonates $-\\text{NH}_3^+$, leaving net $-1$ charge (migrates to positive anode).',
      },
      {
        id: 'cbio-22',
        category: 'conceptual',
        topic: 'Disulfide Cross-Links & Insulin Structure',
        statement:
          'Which amino acid carries a thiol ($-\\text{SH}$) side chain whose mild oxidation forms covalent disulfide bridges ($-\\text{S}-\\text{S}-$) that cross-link polypeptide chains (such as the A and B chains of insulin)?',
        options: [
          'Cysteine',
          'Methionine',
          'Serine',
          'Proline',
        ],
        correctIndex: 0,
        explanation:
          'While methionine contains a thioether ($-\\text{SCH}_3$), ONLY cysteine contains a free $-\\text{SH}$ thiol capable of oxidizing reversibly to a covalent cystine $-\\text{S}-\\text{S}-$ disulfide cross-link stabilizing tertiary and quaternary protein folding.',
      },
      {
        id: 'cbio-23',
        category: 'numerical',
        topic: 'Peptide Bond Count & Dehydration Stoichiometry',
        statement:
          'How many peptide linkages ($-\\text{CO}-\\text{NH}-$) exist in one linear decapeptide molecule (composed of $10$ $\\alpha$-amino acid residues), and how many water molecules are released during its condensation from free amino acids?',
        options: [
          '$9$ peptide linkages and $9\\ \\text{H}_2\\text{O}$ molecules',
          '$10$ peptide linkages and $10\\ \\text{H}_2\\text{O}$ molecules',
          '$8$ peptide linkages and $9\\ \\text{H}_2\\text{O}$ molecules',
          '$9$ peptide linkages and $10\\ \\text{H}_2\\text{O}$ molecules',
        ],
        correctIndex: 0,
        explanation:
          'Joining $N$ amino acid residues into a linear polypeptide creates $N - 1 = 10 - 1 = 9$ amide (peptide) bonds and eliminates $9$ molecules of $\\text{H}_2\\text{O}$.',
      },
      {
        id: 'cbio-24',
        category: 'numerical',
        topic: 'Tripeptide Sequence Permutations Without Repetition',
        statement:
          'Using the three distinct amino acids Glycine (Gly), Alanine (Ala), and Valine (Val) such that EACH amino acid appears EXACTLY ONCE per chain, how many distinct tripeptides can be formed?',
        options: [
          '$6$',
          '$3$',
          '$27$',
          '$9$',
        ],
        correctIndex: 0,
        explanation:
          'Because peptides are directional ($\\text{N}$-terminus $\\to$ $\\text{C}$-terminus), permuting $3$ distinct residues gives $3! = 6$ distinct tripeptides (if repetition were allowed, $3^3 = 27$).',
      },
      {
        id: 'cbio-25',
        category: 'numerical',
        topic: 'Isoelectric Point ($\\text{p}I$) of a Neutral $\\alpha$-Amino Acid',
        statement:
          'Alanine has $\\text{p}K_{a1} = 2.34$ ($-\\text{COOH}$) and $\\text{p}K_{a2} = 9.69$ ($-\\text{NH}_3^+$) at $298\\text{ K}$. What is its isoelectric point ($\\text{p}I$)?',
        options: [
          '$6.015$',
          '$7.350$',
          '$4.845$',
          '$12.03$',
        ],
        correctIndex: 0,
        keyFormula: '$\\text{p}I = \\dfrac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}$',
        explanation:
          'For an amino acid with a neutral side chain, the zwitterion concentration maximizes halfway between its two $\\text{p}K_a$ values: $\\text{p}I = \\frac{2.34 + 9.69}{2} = 6.015$.',
      },
      {
        id: 'cbio-26',
        category: 'numerical',
        topic: 'Chargaff Base Composition & Hydrogen Bond Counting in DNA',
        statement:
          'A double-stranded DNA fragment contains $100$ base pairs ($200$ bases total), of which $20\\%$ of the total bases are Adenine ($\\text{A}$). How many Cytosine ($\\text{C}$) bases are present, and how many total inter-strand Watson-Crick hydrogen bonds hold this duplex together?',
        options: [
          '$60$ Cytosine bases and $260$ hydrogen bonds',
          '$40$ Cytosine bases and $240$ hydrogen bonds',
          '$30$ Cytosine bases and $260$ hydrogen bonds',
          '$60$ Cytosine bases and $200$ hydrogen bonds',
        ],
        correctIndex: 0,
        explanation:
          '$20\\%$ of $200 = 40\\ \\text{A}$ bases, so $\\text{T} = 40$ bases ($40\\ \\text{A}=\\text{T}$ pairs). The remaining $120$ bases split equally into $60\\ \\text{G}$ and $60\\ \\text{C}$ ($60\\ \\text{G}\\equiv\\text{C}$ pairs). Total H-bonds $= 40(2) + 60(3) = 80 + 180 = 260$.',
      },
      {
        id: 'cbio-27',
        category: 'numerical',
        topic: 'Mutarotation Equilibrium Composition of D-Glucose',
        statement:
          'Fresh aqueous $\\alpha$-$\\text{D}$-glucose has $[\\alpha]_D = +111^\\circ$ and $\\beta$-$\\text{D}$-glucose has $[\\alpha]_D = +19^\\circ$. At mutarotation equilibrium, the specific rotation settles at $+52.5^\\circ$ (neglecting the $<0.1\\%$ open-chain form). What percentage of $\\alpha$-$\\text{D}$-glucose is present at equilibrium?',
        options: [
          '$36.4\\%$',
          '$63.6\\%$',
          '$50.0\\%$',
          '$47.3\\%$',
        ],
        correctIndex: 0,
        explanation:
          'Let $x$ be the mole fraction of $\\alpha$: $111x + 19(1 - x) = 52.5 \\implies 92x = 33.5 \\implies x = \\frac{33.5}{92} \\approx 0.364$ ($36.4\\%\\ \\alpha$ and $63.6\\%\\ \\beta$, because $\\beta$-D-glucopyranose places all substituents equatorial!).',
      },
      {
        id: 'cbio-28',
        category: 'numerical',
        topic: 'Optical Stereoisomers of Open-Chain Aldohexoses ($C_6H_{12}O_6$)',
        statement:
          'How many stereoisomers exist for an open-chain aldohexose ($\\text{HOCH}_2-(\\text{CHOH})_4-\\text{CHO}$), and how many of them belong specifically to the $\\text{D}$-family?',
        options: [
          '$16$ total stereoisomers ($8\\ \\text{D}$-aldohexoses + $8\\ \\text{L}$-aldohexoses)',
          '$8$ total stereoisomers ($4\\ \\text{D}$ + $4\\ \\text{L}$)',
          '$32$ total stereoisomers ($16\\ \\text{D}$ + $16\\ \\text{L}$)',
          '$4$ total stereoisomers ($2\\ \\text{D}$ + $2\\ \\text{L}$)',
        ],
        correctIndex: 0,
        explanation:
          'An open-chain aldohexose contains $4$ non-equivalent chiral carbons ($\\text{C}2, \\text{C}3, \\text{C}4, \\text{C}5$), giving $2^4 = 16$ stereoisomers split symmetrically into $8$ $\\text{D}$- and $8$ $\\text{L}$-sugars.',
      },
      {
        id: 'cbio-29',
        category: 'numerical',
        topic: 'Minimum Protein Molar Mass from Trace Metal Assay',
        statement:
          'A globular metalloprotein (like an iron-storage subunit) contains $0.28\\%$ iron ($M_{\\text{Fe}} = 56\\text{ g mol}^{-1}$) by mass. What is the MINIMUM possible molar mass of this protein?',
        options: [
          '$20,000\\text{ g mol}^{-1}$',
          '$2,000\\text{ g mol}^{-1}$',
          '$56,000\\text{ g mol}^{-1}$',
          '$15,680\\text{ g mol}^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Each protein molecule must contain at least $1$ atom of $\\text{Fe}$ ($56\\text{ g}$ per mole of protein). Thus $\\frac{56}{M_{\\min}} \\times 100 = 0.28 \\implies M_{\\min} = \\frac{5600}{0.28} = 20,000\\text{ g mol}^{-1}$.',
      },
      {
        id: 'cbio-30',
        category: 'numerical',
        topic: 'Periodate ($HIO_4$) Cleavage Stoichiometry of Glucose / Methyl Glucoside',
        statement:
          'How many moles of periodic acid ($\\text{HIO}_4$) are consumed to cleave $1.0\\text{ mol}$ of open-chain $\\text{D}$-glucose completely versus $1.0\\text{ mol}$ of methyl $\\alpha$-$\\text{D}$-glucopyranoside, respectively?',
        options: [
          '$5\\text{ mol}$ for open-chain glucose (gives $5\\ \\text{HCOOH} + 1\\ \\text{HCHO}$); $2\\text{ mol}$ for methyl $\\alpha$-$\\text{D}$-glucopyranoside (gives $1\\ \\text{HCOOH}$)',
          '$6\\text{ mol}$ and $3\\text{ mol}$',
          '$4\\text{ mol}$ and $1\\text{ mol}$',
          '$5\\text{ mol}$ and $5\\text{ mol}$',
        ],
        correctIndex: 0,
        explanation:
          'Open-chain glucose has $5$ adjacent cleavable $\\text{C}-\\text{C}$ bonds along $\\text{C}1$–$\\text{C}6$ ($5\\ \\text{HIO}_4$ consumed). In the cyclic pyranoside, $\\text{C}1$ (acetal) and $\\text{C}5$ (ring ether oxygen) cannot cleave directly; only the $\\text{C}2$–$\\text{C}3$ and $\\text{C}3$–$\\text{C}4$ vicinal diol bonds cleave ($2\\ \\text{HIO}_4$, releasing $1\\ \\text{HCOOH}$ from $\\text{C}3$, proving the $6$-membered pyranose ring!).',
      },
      {
        id: 'cbio-31',
        category: 'challenger',
        topic: 'Isoelectric Point ($\\text{p}I$) of Acidic (Asp/Glu) and Basic (Lys/Arg) Amino Acids',
        statement:
          'Glutamic acid has side-chain carboxyl $\\text{p}K_{a,R} = 4.25$, $\\alpha$-carboxyl $\\text{p}K_{a1} = 2.19$, and $\\alpha$-amino $\\text{p}K_{a2} = 9.67$. Lysine has $\\alpha$-carboxyl $\\text{p}K_{a1} = 2.18$, $\\alpha$-amino $\\text{p}K_{a2} = 8.95$, and side-chain $\\varepsilon$-amino $\\text{p}K_{a,R} = 10.53$. What are $\\text{p}I(\\text{Glu})$ and $\\text{p}I(\\text{Lys})$?',
        options: [
          '$\\text{p}I(\\text{Glu}) = 3.22,\\ \\text{p}I(\\text{Lys}) = 9.74$',
          '$\\text{p}I(\\text{Glu}) = 5.93,\\ \\text{p}I(\\text{Lys}) = 5.56$',
          '$\\text{p}I(\\text{Glu}) = 6.96,\\ \\text{p}I(\\text{Lys}) = 6.36$',
          '$\\text{p}I(\\text{Glu}) = 2.19,\\ \\text{p}I(\\text{Lys}) = 10.53$',
        ],
        correctIndex: 0,
        explanation:
          'The isoelectric point is ALWAYS the average of the two $\\text{p}K_a$ values flanking the neutral (zero-net-charge) zwitterion: for acidic Glu, $\\text{p}I = \\frac{2.19 + 4.25}{2} = 3.22$; for basic Lys, $\\text{p}I = \\frac{8.95 + 10.53}{2} = 9.74$.',
      },
      {
        id: 'cbio-32',
        category: 'challenger',
        topic: 'Why D-Fructose Reduces Tollens’ and Fehling’s Reagents',
        statement:
          'Although $\\text{D}$-fructose is a ketohexose ($\\text{C}2$ ketone) rather than an aldose, it readily reduces Tollens’ reagent and Fehling’s solution in alkaline medium. Why?',
        options: [
          'In basic solution, $\\text{D}$-fructose undergoes Lobry de Bruyn–Alberda van Ekenstein enediol isomerization into an equilibrium mixture containing $\\text{D}$-glucose and $\\text{D}$-mannose (which carry $-\\text{CHO}$ groups)',
          'Ketones always react faster with Fehling’s solution than aldehydes',
          'Fructose breaks down into ethanol and $\\text{CO}_2$ in $\\text{NaOH}$',
          '$\\text{C}6$ primary alcohol reduces $\\text{Cu}^{2+}$ directly at $320\\text{ K}$',
        ],
        correctIndex: 0,
        explanation:
          'An $\\alpha$-hydroxyketone reversibly enolizes in aqueous base via an enediol intermediate ($\\text{C}1=\\text{C}2$) to produce the corresponding aldoses ($\\text{D}$-glucose and $\\text{D}$-mannose), which then reduce $\\text{Ag}^+$ and $\\text{Cu}^{2+}$.',
      },
      {
        id: 'cbio-33',
        category: 'challenger',
        topic: 'Identical Osazone Formation Across Glucose, Mannose, and Fructose',
        statement:
          'When treated separately with excess phenylhydrazine ($\\text{C}_6\\text{H}_5\\text{NHNH}_2$) in dilute acetic acid, $\\text{D}$-glucose, $\\text{D}$-mannose, and $\\text{D}$-fructose ALL yield the EXACT SAME crystalline yellow osazone (glucosazone). What does this prove chemically?',
        options: [
          'All three sugars share the identical stereochemical configuration at carbons $\\text{C}3$, $\\text{C}4$, and $\\text{C}5$ (because osazone formation destroys the chiral difference at $\\text{C}1$ and $\\text{C}2$)',
          'Glucose, mannose, and fructose are identical stereoisomers before reaction',
          'Phenylhydrazine reacts only at $\\text{C}5$ and $\\text{C}6$',
          'Glucose and fructose are $\\text{C}4$-epimers',
        ],
        correctIndex: 0,
        explanation:
          'Osazone formation converts BOTH $\\text{C}1$ and $\\text{C}2$ into $\\text{C}=\\text{N}-\\text{NHPh}$ bis-hydrazones, erasing stereochemistry at $\\text{C}2$ ($\\text{C}2$-epimers glucose and mannose) and functional distinction at $\\text{C}1/\\text{C}2$ (fructose), leaving $\\text{C}3, \\text{C}4, \\text{C}5$ identical across all three.',
      },
      {
        id: 'cbio-34',
        category: 'challenger',
        topic: 'Anomeric Effect & $\\beta$ vs $\\alpha$ Predominance in Aqueous D-Glucose',
        statement:
          'In aqueous equilibrium, $\\beta$-$\\text{D}$-glucopyranose ($\\approx 64\\%$) predominates over $\\alpha$-$\\text{D}$-glucopyranose ($\\approx 36\\%$), whereas $\\beta$-$\\text{D}$-glucopyranose has ALL five ring substituents in what chair positions?',
        options: [
          'ALL five substituents ($\\text{C}1-\\text{OH}, \\text{C}2-\\text{OH}, \\text{C}3-\\text{OH}, \\text{C}4-\\text{OH}, \\text{C}5-\\text{CH}_2\\text{OH}$) occupy equatorial positions in the $^4C_1$ chair conformation, avoiding $1,3$-diaxial repulsions',
          'All five substituents are axial',
          'Four substituents are axial and $\\text{C}1-\\text{OH}$ is equatorial',
          '$\\beta$-D-glucopyranose adopts a planar furanose ring exclusively',
        ],
        correctIndex: 0,
        explanation:
          'Uniquely among aldohexoses, $\\beta$-D-glucopyranose places every bulky group ($\\text{C}1$ to $\\text{C}5$) equatorial in the $^4C_1$ chair, minimizing $1,3$-diaxial steric strain and giving superior hydration in water.',
      },
      {
        id: 'cbio-35',
        category: 'challenger',
        topic: 'Non-Mutarotating Sugar Glycosides ($Methyl\\ \\alpha\\text{-D-Glucoside}$)',
        statement:
          'Why does methyl $\\alpha$-$\\text{D}$-glucopyranoside fail to show mutarotation, fail to react with Tollens’ reagent, and fail to form an osazone?',
        options: [
          'Replacing the hemiacetal $\\text{C}1-\\text{OH}$ with $-\\text{OCH}_3$ converts it into a full ACETAL (glycoside), which cannot ring-open to the free aldehyde in neutral or basic water',
          'Methoxy groups are permanently dextrorotatory and inert to acids as well',
          'The $\\text{C}6-\\text{CH}_2\\text{OH}$ group blocks Tollens’ reagent',
          'Methyl glucoside is an $\\text{L}$-sugar',
        ],
        correctIndex: 0,
        explanation:
          'Ring opening requires deprotonation/proton-transfer of a hemiacetal $-\\text{OH}$ at $\\text{C}1$. Once locked as an acetal ($\\text{C}1-\\text{OCH}_3$), the glycoside is stable in neutral/alkaline water (though cleaved back in aqueous acid).',
      },
      {
        id: 'cbio-36',
        category: 'challenger',
        topic: 'Amino Acid Chirality Trap: L-Cysteine Absolute Configuration ($R$ vs $S$)',
        statement:
          'Out of the $19$ chiral proteinogenic $\\text{L}$-$\\alpha$-amino acids, $18$ have the $(S)$ absolute CIP configuration, whereas $\\text{L}$-cysteine ($\\text{HSCH}_2-\\text{CH(NH}_2)-\\text{COOH}$) is uniquely $(R)$. Why?',
        options: [
          'Its $-\\text{CH}_2\\text{SH}$ side chain contains sulfur (atomic number $16 > \\text{O}=8$), outranking $-\\text{COOH}$ in CIP priority without changing its spatial $\\text{L}$-geometry',
          'L-Cysteine naturally adopts the $\\text{D}$-amino acid spatial arrangement',
          'Its amino group has lower priority than hydrogen',
          'Thiol oxidation reverses optical rotation in situ',
        ],
        correctIndex: 0,
        explanation:
          'All proteinogenic amino acids share the same 3D arrangement ($\\text{L}$). Normally $-\\text{NH}_2$ (1) $>$ $-\\text{COOH}$ (2) $>$ $-\\text{R}$ (3) gives $(S)$. In cysteine, sulfur ($Z=16$) gives $-\\text{CH}_2\\text{SH}$ priority 2 above $-\\text{COOH}$ (3), reversing the nominal label to $(R)$.',
      },
      {
        id: 'cbio-37',
        category: 'challenger',
        topic: 'Why RNA Undergoes Rapid Alkaline Hydrolysis While DNA Resists Base',
        statement:
          'RNA is rapidly hydrolyzed to $2^\\prime/3^\\prime$-mononucleotides in dilute aqueous $\\text{NaOH}$, whereas double-stranded DNA remains stable in mild alkali. What structural feature makes RNA base-labile?',
        options: [
          'The $2^\\prime$-$\\text{OH}$ group of ribose acts as an internal nucleophile in base to attack the adjacent $3^\\prime$-phosphodiester phosphorus, forming a $2^\\prime,3^\\prime$-cyclic phosphate intermediate and cleaving the backbone (DNA lacks $2^\\prime$-$\\text{OH}$)',
          'Uracil reacts instantaneously with $\\text{NaOH}$ to break glycosidic bonds',
          'Single-stranded DNA is equally unstable in $\\text{NaOH}$',
          'Deoxyribose forms covalent esters with $\\text{Na}^+$',
        ],
        correctIndex: 0,
        explanation:
          'Deprotonation of RNA’s $2^\\prime$-hydroxyl by $\\text{OH}^-$ triggers intramolecular nucleophilic attack on the $3^\\prime$-phosphate, cleaving the chain cleanly; lacking a $2^\\prime$-$\\text{OH}$ group makes DNA vastly more chemically stable as a genetic archive.',
      },
      {
        id: 'cbio-38',
        category: 'challenger',
        topic: 'Ninhydrin & Biuret Colour Tests Distinction',
        statement:
          'How do the Biuret test ($\\text{CuSO}_4 + \\text{aq. NaOH}$) and Ninhydrin test distinguish between a free $\\alpha$-amino acid (glycine) and a tripeptide/protein (albumin)?',
        options: [
          'Biuret gives violet colour ONLY with compounds containing $\\ge 2$ peptide linkages (positive for tripeptides/proteins, negative for free amino acids and dipeptides); Ninhydrin reacts with free $\\alpha$-amino groups (Ruhemann’s purple for glycine and peptide N-termini; yellow for proline)',
          'Both tests are positive for free glycine and negative for proteins',
          'Biuret is positive for free amino acids ONLY; Ninhydrin requires $\\ge 3$ peptide bonds',
          'Both tests identify reducing sugars exclusively',
        ],
        correctIndex: 0,
        explanation:
          'Biuret requires at least two $-\\text{CO}-\\text{NH}-$ groups (two peptide bonds, i.e., tripeptide or larger) to chelate $\\text{Cu}^{2+}$ in alkaline solution, whereas ninhydrin decarboxylates free $-\\text{NH}_2$/$\\alpha$-amino acids into Ruhemann’s purple.',
      },
      {
        id: 'cbio-39',
        category: 'challenger',
        topic: 'DNA Thermal Melting ($T_m$) vs GC Content',
        statement:
          'Arrange three $500$-bp DNA duplexes in DECREASING order of their thermal melting temperature ($T_m$): DNA-1 ($30\\%\\ \\text{A}$), DNA-2 ($20\\%\\ \\text{T}$), DNA-3 ($15\\%\\ \\text{G}$).',
        options: [
          'DNA-2 ($60\\%\\ \\text{GC}$) $>$ DNA-1 ($40\\%\\ \\text{GC}$) $>$ DNA-3 ($30\\%\\ \\text{GC}$)',
          'DNA-3 $>$ DNA-1 $>$ DNA-2',
          'DNA-1 $>$ DNA-2 $>$ DNA-3',
          'All three $500$-bp duplexes have the exact same $T_m$',
        ],
        correctIndex: 0,
        explanation:
          'By Chargaff’s rules, $\\%(\\text{G}+\\text{C}) = 100\\% - 2(\\%\\text{A}) = 100\\% - 2(\\%\\text{T})$: DNA-2 ($20\\%\\ \\text{T} \\implies 60\\%\\ \\text{GC}$), DNA-1 ($30\\%\\ \\text{A} \\implies 40\\%\\ \\text{GC}$), DNA-3 ($15\\%\\ \\text{G} \\implies 30\\%\\ \\text{GC}$). Triple H-bonded $\\text{G}\\equiv\\text{C}$ pairs and stronger base stacking raise $T_m$.',
      },
      {
        id: 'cbio-40',
        category: 'challenger',
        topic: 'Sanger Terminal Residue Identification vs Complete Acid Hydrolysis',
        statement:
          'Treating a pure peptide with $2,4$-dinitrofluorobenzene (Sanger’s reagent, DNFB) followed by complete acid hydrolysis isolates yellow $2,4$-dinitrophenyl-alanine ($\\text{DNP-Ala}$) plus free Gly and Val ($1:1:1$ overall molar ratio). What partial structure is established?',
        options: [
          'Alanine MUST be the $\\text{N}$-terminal residue (either Ala-Gly-Val or Ala-Val-Gly)',
          'Alanine MUST be the $\\text{C}$-terminal residue',
          'The exact sequence is proven to be Gly-Ala-Val',
          'Glycine is the $\\text{N}$-terminal residue',
        ],
        correctIndex: 0,
        explanation:
          'Sanger’s reagent undergoes $\\text{S}_\\text{N}\\text{Ar}$ selectively with the lone free $\\alpha$-amino group at the $\\text{N}$-terminus, tagging it permanently as an acid-stable $\\text{DNP}$-amino acid after total hydrolysis of peptide bonds.',
      },
    ],
  },
};
