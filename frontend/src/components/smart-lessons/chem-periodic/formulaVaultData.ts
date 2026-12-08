// =======================================================================
// IISER SmartPrep — Chapter 03: Classification of Elements & Periodicity
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Chapter 03 • IISER IAT 2026 Core Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'm01',
    number: 1,
    title: 'Genesis of Periodic Classification',
    shortTitle: 'Periodic Genesis',
    cardCount: 5,
    icon: 'History',
    accent: 'amber',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Modern Periodic Law & Present Form of the Table',
    shortTitle: 'Modern Law & IUPAC',
    cardCount: 6,
    icon: 'Grid3X3',
    accent: 'cyan',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Electronic Configurations & the Periodic Table',
    shortTitle: 'Configs & Shells',
    cardCount: 6,
    icon: 'Layers',
    accent: 'emerald',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Types of Elements: s-, p-, d-, f- Blocks',
    shortTitle: 's, p, d, f Blocks',
    cardCount: 6,
    icon: 'Boxes',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Periodic Trends in Properties of Elements',
    shortTitle: 'Periodic Trends',
    cardCount: 15,
    icon: 'TrendingUp',
    accent: 'rose',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 01: GENESIS OF PERIODIC CLASSIFICATION
  // =====================================================================
  {
    id: 'f-01',
    chapterId: 3,
    moduleId: 1,
    category: 'Genesis of Periodic Classification',
    title: "Döbereiner's Law of Triads (Arithmetic Mass Mean)",
    latex: String.raw`A_{\text{middle}} \approx \frac{A_1 + A_3}{2}, \qquad \Delta A = A_{\text{middle}} - A_1 \approx A_3 - A_{\text{middle}}`,
    description:
      'When three chemically homologous elements are arranged in ascending order of atomic weight, the middle element exhibits an atomic weight close to the arithmetic mean of the lighter and heavier flanking members, with intermediate density and reactivity.',
    variables: [
      { symbol: 'A_1', meaning: 'Atomic mass of the lightest triad member', unit: String.raw`\mathrm{u}` },
      { symbol: String.raw`A_{\text{middle}}`, meaning: 'Atomic mass of the middle element', unit: String.raw`\mathrm{u}` },
      { symbol: 'A_3', meaning: 'Atomic mass of the heaviest triad member', unit: String.raw`\mathrm{u}` },
    ],
    validity: [
      'Classic working triads: (Li 7, Na 23, K 39), (Ca 40, Sr 88, Ba 137), (Cl 35.5, Br 80, I 127), (S 32, Se 79, Te 128), and (P 31, As 75, Sb 122).',
      'Fails across mixed periods/d-contraction spans such as F (19), Cl (35.5), Br (80) -> average 49.5 u.',
    ],
    examApplication:
      'Testing whether a given trio of main-group elements qualifies as a Döbereiner triad or identifying the anomalous set (usually F, Cl, Br or Fe, Co, Ni).',
    iiserTips:
      'Check consecutive period atomic-number spacing too: genuine working triads always share equal Z jumps (like 8 -> 8 for Li/Na/K or 18 -> 18 for Cl/Br/I); F/Cl/Br fails because +8 precedes +18!',
    commonTrap:
      'Calling (F, Cl, Br) or (Zn, Cd, Hg) a Döbereiner triad without checking the arithmetic mean (19+80)/2 = 49.5 != 35.5!',
    crossRefs: ['Module 1', 'Formula 6', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-02',
    chapterId: 3,
    moduleId: 1,
    category: 'Genesis of Periodic Classification',
    title: "Newlands' Law of Octaves & Calcium ($Z = 20$) Breakdown",
    latex: String.raw`Z_{\text{octave repeat}} = Z_{\text{initial}} + 8 \quad (\text{valid only for } Z \le 20, \text{ excluding noble gases})`,
    description:
      'Arranged lighter known elements by increasing atomic weight before noble gases were discovered; every eighth element echoed the chemical properties of the first (Li -> Na -> K, Be -> Mg -> Ca), analogous to musical octaves.',
    variables: [
      { symbol: String.raw`Z_{\text{initial}}`, meaning: 'Atomic number of reference main-group element', unit: 'Integer' },
      { symbol: '8', meaning: 'Main-group sp octet period span (prior to He, Ne, Ar discovery)', unit: 'Elements' },
    ],
    validity: [
      'Held strictly only up to Calcium (Z = 20, atomic weight 40 u); collapsed beyond Ca once the 10 d-block transition metals intervened (+18 gap).',
      'Subsequent discovery of Group 18 noble gases shifted every period length from 8 to 9 steps historically.',
    ],
    examApplication:
      'Conceptual assertion–reason questions on the exact boundary element (Calcium, Z = 20) and why Co/Ni crowding in the same musical note failed.',
    iiserTips:
      'Remember two fatal flaws together: (1) stops working after Calcium (Z = 20), and (2) places Co & Ni in the halogen column F/Cl/Br while putting Fe far away.',
    commonTrap:
      'Claiming Newlands Law failed due to isotopes or radioactive elements rather than the Z = 20 onset of transition metals and absence of noble gases.',
    crossRefs: ['Module 1', 'Formula 7', 'Table T01'],
    isHighYield: false,
  },
  {
    id: 'f-03',
    chapterId: 3,
    moduleId: 1,
    category: 'Genesis of Periodic Classification',
    title: "Lothar Meyer's Atomic Volume Periodicity",
    latex: String.raw`V_{\text{atomic}} = \frac{\text{Gram Atomic Mass}}{\rho_{\text{solid}}} \quad (\mathrm{cm^3\,mol^{-1}})`,
    description:
      'Independently demonstrated physical periodicity in 1869 by plotting molar atomic volume against atomic weight, exposing repeating sharp maxima (alkali metals) and characteristic slope positions for chemical families.',
    variables: [
      { symbol: String.raw`V_{\text{atomic}}`, meaning: 'Molar volume occupied by 1 mol of solid elemental atoms', unit: String.raw`\mathrm{cm^3\,mol^{-1}}` },
      { symbol: String.raw`\rho_{\text{solid}}`, meaning: 'Bulk density of element in condensed solid/liquid phase', unit: String.raw`\mathrm{g\,cm^{-3}}` },
    ],
    validity: [
      'Peaks (Maxima): Alkali metals (Li, Na, K, Rb, Cs). Ascending slopes (before peaks): Halogens (F, Cl, Br, I) and electropositive metalloids.',
      'Descending slopes (after peaks): Alkaline earth metals (Be, Mg, Ca, Sr, Ba). Minima / Troughs: Dense transition metals and B, C, Al, Si.',
    ],
    examApplication:
      'Graph-identification MCQs asking which family sits at peaks, rising slopes, falling slopes, or valleys of Lothar Meyer curve.',
    iiserTips:
      'Ascending = Halogens (strongly electronegative, approaching huge Alkali expansion!); Descending = Alkaline earths (Mg, Ca, Sr, Ba)! Notice Alkaline earths sit LOWER down from alkali peaks.',
    commonTrap:
      'Swapping ascending and descending slopes (falsely assigning halogens to descending slopes or transition metals to peaks).',
    crossRefs: ['Module 1', 'Formula 4', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-04',
    chapterId: 3,
    moduleId: 1,
    category: 'Genesis of Periodic Classification',
    title: "Mendeleev's Periodic Law, Formula Rules & Eka-Predictions",
    latex: String.raw`\text{Oxide: } \mathrm{R}_2\mathrm{O}_n \; (n = 1 \dots 7), \qquad \text{Hydride: } \mathrm{RH}_{8-n} \; (n = 4 \dots 7), \qquad A(\text{pair}_1) > A(\text{pair}_2) \text{ while } Z_1 < Z_2`,
    description:
      'Periodic Law of 1869: Physical and chemical properties are periodic functions of atomic weights. Mendeleev prioritized chemical valence and oxide/hydride stoichiometry over strict atomic mass, leaving predictive gaps and intentionally inverting four mass pairs.',
    variables: [
      { symbol: 'n', meaning: 'Mendeleev Roman group number (I to VII; VIII holds Fe/Co/Ni triads)', unit: '1–7' },
      { symbol: String.raw`\mathrm{R}_2\mathrm{O}_n`, meaning: 'Maximum group oxide stoichiometry (e.g. R2O3 simplified Al2O3, RO2 for Group IV)', unit: 'Formula' },
    ],
    validity: [
      'Eka-gaps matched later discoveries: Eka-boron -> Scandium (Sc, 21), Eka-aluminium -> Gallium (Ga, 31), Eka-silicon -> Germanium (Ge, 32), Eka-manganese -> Technetium (Tc, 43).',
      'Four weight-inverted pairs placed correctly by chemical similarity: Ar–K (39.95 > 39.10), Co–Ni (58.93 > 58.69), Te–I (127.60 > 126.90), Th–Pa (232.04 > 231.04).',
    ],
    examApplication:
      'Matching Eka-elements (especially Eka-Al = Ga vs Eka-Si = Ge) and spotting all four anomalous atomic-weight inversions.',
    iiserTips:
      'Remember the mnemonic for the 4 mass-inverted pairs: "Aamir Khan (Ar–K), Company (Co–Ni), Teri (Te–I), Theek hai (Th–Pa)" — the heavier element always precedes the lighter one!',
    commonTrap:
      'Missing the 4th actinoid inverted pair (Th 232.04 -> Pa 231.04) or mixing up Eka-aluminium (Ga) with Eka-boron (Sc).',
    crossRefs: ['Module 1', 'Formula 5', 'Formula 6', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-05',
    chapterId: 3,
    moduleId: 1,
    category: 'Genesis of Periodic Classification',
    title: "Atomic Weight Correction via Valency (Mendeleev's Re-assignment)",
    latex: String.raw`A_{\text{corrected}} = E_{\text{eq}} \times v, \qquad \text{Be: } 4.5 \times 2 = 9.0\,\mathrm{u} \;\; (\text{not } 4.5 \times 3 = 13.5\,\mathrm{u})`,
    description:
      'When an element with known chemical equivalent weight failed to fit its Mendeleevian group column, Mendeleev corrected its assumed valency v to place it cleanly by chemical behavior (Be, In, Au, Pt, U).',
    variables: [
      { symbol: String.raw`A_{\text{corrected}}`, meaning: 'Revised atomic mass satisfying group periodicity', unit: String.raw`\mathrm{g\,mol^{-1}}` },
      { symbol: String.raw`E_{\text{eq}}`, meaning: 'Experimentally measured chemical equivalent mass', unit: String.raw`\mathrm{g\,eq^{-1}}` },
      { symbol: 'v', meaning: 'Corrected valency matching target periodic group', unit: 'Integer' },
    ],
    validity: [
      'Historically moved Beryllium from Group III (13.5 u, between C and N) to Group II (9.0 u, between Li and B).',
      'Also revised Indium (from 75.6 to 114.8 u, v = 3) and Uranium (120 to 240 u).',
    ],
    examApplication:
      'Numerical/historical questions asking which group an element shifts into once its equivalent mass and true valency re-evaluate A.',
    iiserTips:
      'Notice no real empty gap existed between C (12 u) and N (14 u), confirming Beryllium MUST have valency 2 (Be = 9.0 u) rather than 3!',
    commonTrap:
      'Leaving Beryllium in trivalent Aluminium group (Group 13) due to Be/Al diagonal resemblance.',
    crossRefs: ['Module 1', 'Formula 4', 'Formula 36'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 02: MODERN PERIODIC LAW & PRESENT FORM OF THE TABLE
  // =====================================================================
  {
    id: 'f-06',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: "Moseley's Characteristic X-Ray Frequency Law",
    latex: String.raw`\sqrt{\nu} = a\,(Z - b), \qquad \frac{\nu_2}{\nu_1} = \left(\frac{Z_2 - b}{Z_1 - b}\right)^2 \quad (b \approx 1 \text{ for } K_\alpha \text{ line})`,
    description:
      'In 1913 Henry Moseley measured inner-shell K-alpha X-ray emission frequencies across metals and proved that √ν plotted linearly against integer atomic number Z (whereas √ν vs atomic mass A was erratic), proving Z—not mass—is the fundamental periodic property.',
    variables: [
      { symbol: String.raw`\nu`, meaning: 'Characteristic K-alpha X-ray transition frequency (2p -> 1s)', unit: String.raw`\mathrm{Hz}\;(\mathrm{s^{-1}})` },
      { symbol: 'Z', meaning: 'Nuclear charge / Atomic number (number of protons)', unit: 'Integer' },
      { symbol: 'a, b', meaning: 'Proportionality constant (√(3Rc/4) for Kα) and screening constant (b ≈ 1 for Kα)', unit: String.raw`\mathrm{Hz^{1/2}} / \text{dimless}` },
    ],
    validity: [
      'Screening b = 1 applies accurately to K-alpha (n=2 -> 1) X-rays; K-beta and L-alpha lines use different a and larger b.',
      'Frequency ν or wavelength λ alone scales QUADRATICALLY / INVERSE-QUADRATICALLY with (Z - b), NEVER linearly!',
    ],
    examApplication:
      'Solving unknown element atomic number Z from X-ray frequency/wavelength ratios (e.g., if λ₁/λ₂ = 4, then √(ν₂/ν₁) = 2 -> Z₂ - 1 = 2(Z₁ - 1)).',
    iiserTips:
      'Memorize b = 1 for Kα unless stated otherwise! Check immediately: "If Z₁ = 13 (Al), what Z₂ has 4× the Kα frequency?" -> √4 = 2 -> Z₂ - 1 = 2(12) -> Z₂ = 25 (Mn)!',
    commonTrap:
      'Treating ν itself (instead of √ν) as directly proportional to (Z - b), missing the square factor!',
    crossRefs: ['Module 2', 'Formula 4', 'Benchmark test-03'],
    isHighYield: true,
  },
  {
    id: 'f-07',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: 'Long-Form Period Length & Subshell Capacity Formula',
    latex: String.raw`N_{\text{period}}(n) = 2\left\lfloor \frac{n + 2}{2} \right\rfloor^2 = \begin{cases} \frac{(n+1)^2}{2} & \text{if } n \text{ is odd} \\ \frac{(n+2)^2}{2} & \text{if } n \text{ is even} \end{cases}`,
    description:
      'Exactly generates the element capacity of every horizontal period n from quantum filling order ns -> (n-2)f -> (n-1)d -> np, reproducing 2, 8, 8, 18, 18, 32, 32 and even hypothetical Period 8 (50 elements).',
    variables: [
      { symbol: 'n', meaning: 'Horizontal period number (principal quantum shell of ns/np valence orbitals)', unit: '1, 2, 3...' },
      { symbol: String.raw`N_{\text{period}}(n)`, meaning: 'Total elements housed in Period n', unit: 'Elements' },
    ],
    validity: [
      'Produces Period 1: 2 (H–He), Period 2: 8 (Li–Ne), Period 3: 8 (Na–Ar), Period 4: 18 (K–Kr), Period 5: 18 (Rb–Xe), Period 6: 32 (Cs–Rn), Period 7: 32 (Fr–Og).',
      'Extrapolates to hypothetical Period 8 (starting Z=119): n = 8 even -> (10²)/2 = 50 elements (filling 8s, 5g, 6f, 7d, 8p), ending at Z = 168!',
    ],
    examApplication:
      'Asking total elements in a hypothetical 8th or 9th period (2×(5)² = 50 in P8, 50 in P9), or why Period 6 has 32 elements despite maximum n = 6 having 2n² = 72.',
    iiserTips:
      'Distinguish carefully: MAX capacity of shell n is 2n² (2, 8, 18, 32, 50...), whereas length of PERIOD n is 2⌊(n+2)/2⌋² (2, 8, 8, 18, 18, 32, 32, 50, 50)!',
    commonTrap:
      'Using 2n² (2×4² = 32) instead of 18 for Period 4 length because 4f and 4d do NOT fill in Period 4!',
    crossRefs: ['Module 2', 'Formula 8', 'Formula 13', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-08',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: 'Magic Numbers & Consecutive Vertical Group Jumps ($\\Delta Z$)',
    latex: String.raw`\Delta Z_{\text{vertical}} \in \{2,\; 8,\; 8,\; 18,\; 18,\; 32,\; 32\}`,
    description:
      'Moving vertically down the same periodic group adds exact block-specific period gaps depending on whether d- (Z=21–30, 39–48) and 4f- (Z=57–70) orbitals intervene between consecutive rows.',
    variables: [
      { symbol: String.raw`\Delta Z`, meaning: 'Atomic number increment descending one row in a fixed group', unit: 'Integer' },
    ],
    validity: [
      'Groups 1–2 (s-block): +2 (H->Li only), +8, +8, +18, +18, +32 (Cs->Fr: 55+32=87).',
      'Group 3 / La–Ac: +18 (Sc 21 -> Y 39 -> La 57) then +32 (La 57 -> Ac 89).',
      'Groups 4–12 (d-block): P4 -> P5 adds +18 (Ti 22 -> Zr 40), whereas P5 -> P6 adds +32 due to 4f14 lanthanoids (Zr 40 -> Hf 72)!',
      'Groups 13–17 (p-block): +8 (B 5 -> Al 13), +18 (Al 13 -> Ga 31), +18 (Ga 31 -> In 49), +32 (In 49 -> Tl 81).',
    ],
    examApplication:
      'Finding atomic number of the undiscovered next congener below an element (e.g., Eka-francium = Z 87 + 32 = 119; element below Polonium Z=84 is 84 + 32 = 116!).',
    iiserTips:
      'Quick rule for which jump applies: ask "Did I cross a new d- or f-block between the two elements?" Crossing 3d adds +10 (8+10=18); crossing 4f adds +14 (18+14=32)!',
    commonTrap:
      'Adding +8 instead of +18 from Aluminium (13) to Gallium (31), or adding +18 instead of +32 from Zr (40) to Hf (72)!',
    crossRefs: ['Module 2', 'Formula 7', 'Formula 10', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-09',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: 'IUPAC Systematic Nomenclature & Symbol Rules ($Z > 100$)',
    latex: String.raw`\text{Roots: } 0\,\text{nil},\;1\,\text{un},\;2\,\text{bi},\;3\,\text{tri},\;4\,\text{quad},\;5\,\text{pent},\;6\,\text{hex},\;7\,\text{sept},\;8\,\text{oct},\;9\,\text{enn} \;+\; \text{-ium}`,
    description:
      'Assigns temporary provisional names and 3-letter symbols cleanly from decimal digits of Z above 100, using two strict spelling elision rules before appending "-ium".',
    variables: [
      { symbol: 'Z', meaning: 'Three-digit (or larger) atomic number (> 100)', unit: 'Integer' },
    ],
    validity: [
      'Elision 1 (bi/tri + ium): Drop one "i" so 2 -> -bium and 3 -> -trium (e.g., Z=112 Ununbium Uub, NOT Ununbiium; Z=103 Unniltrium Unt).',
      'Elision 2 (enn + nil): Drop one "n" to form "-ennil-" instead of "-ennnil-" (e.g., Z=190 -> Unennilium Uen).',
      'Three-letter symbol concatenates ONLY the first letter of each root with the first letter capitalized (Z=119 -> Un + un + enn + ium = Ununennium, symbol Uue).',
    ],
    examApplication:
      'Directly tested IUPAC name-to-Z, symbol-to-official-name (e.g., Uuh = 116 Livermorium Lv; Unq = 104 Rutherfordium Rf), and spelling elision traps.',
    iiserTips:
      'Digit 4 is "quad" (q) and Digit 9 is "enn" (e) — never "quart" or "non"! Check Z=104 Unnilquadium (Unq, Rf) and Z=118 Ununoctium (Uuo, Og).',
    commonTrap:
      'Writing double-i ("Ununbiium") for 2/3 endings, triple-n ("ennnil") for 9+0, or confusing Z=109 (Meitnerium Mt = Une) with Z=119 (Uue).',
    crossRefs: ['Module 2', 'Formula 10', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-10',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: 'Noble-Gas Anchor Formula for Instant Period, Group & Block ($Z \\le 118$)',
    latex: String.raw`\text{Group} = 18 - (Z_{\text{next}} - Z) \quad (\text{if outside } f\text{-block windows } [58,71],\,[90,103])`,
    description:
      'Maps any atomic number Z directly to its Period, Group, and Block in under 5 seconds by anchoring between consecutive closed noble-gas cores (2, 10, 18, 36, 54, 86, 118).',
    variables: [
      { symbol: String.raw`Z_{\text{next}}`, meaning: 'Lowest noble-gas closing atomic number >= Z (Period n index)', unit: '2,10,18,36,54,86,118' },
      { symbol: 'Z', meaning: 'Target element atomic number (1 to 118)', unit: 'Integer' },
    ],
    validity: [
      'Step 1: If 58 <= Z <= 71 -> Period 6, Group 3, 4f-block (Lanthanoid); if 90 <= Z <= 103 -> Period 7, Group 3, 5f-block (Actinoid).',
      'Step 2: Otherwise Period n = index of Z_next in {2,10,18,36,54,86,118}.',
      'Step 3: If (Z - Z_prev) is 1 or 2 -> Group 1 or 2 (s-block); else use Group = 18 - (Z_next - Z) (valid across d- and p-blocks for Periods 4–7)!',
      'Wait: in Periods 2 and 3 (Z_next = 10 or 18), subtracting from 18 STILL works for Groups 13–18 (e.g., C Z=6: 18 - (10 - 6) = Group 14!).',
    ],
    examApplication:
      'Zero-error locator for unfamiliar high-Z elements (Z = 78, 83, 105, 114, 117) without wasting time writing 1s2..7p6.',
    iiserTips:
      'Test Z = 79 (Gold) and Z = 114 (Flerovium): Z=79 sits under Z_next = 86 (Period 6) -> Group = 18 - (86 - 79) = 11 (d-block)! Z=114 under 118 (P7) -> Group = 18 - 4 = 14 (p-block)!',
    commonTrap:
      'Applying Group = 18 - (Z_next - Z) blindly to Lanthanoids/Actinoids (58–71, 90–103), which ALL sit in Group 3!',
    crossRefs: ['Module 2', 'Formula 7', 'Formula 15', 'Benchmark test-04'],
    isHighYield: true,
  },
  {
    id: 'f-11',
    chapterId: 3,
    moduleId: 2,
    category: 'Modern Periodic Law & Present Form of the Table',
    title: 'Periodic Boundaries: Metalloids, Liquid/Noble Classes & Diagonals',
    latex: String.raw`\text{Metalloids: } \mathrm{B,\; Si,\; Ge,\; As,\; Sb,\; Te} \; (\pm \mathrm{Po, At}), \qquad \text{Diagonal Pairs: } \mathrm{Li}\leftrightarrow\mathrm{Mg},\; \mathrm{Be}\leftrightarrow\mathrm{Al},\; \mathrm{B}\leftrightarrow\mathrm{Si}`,
    description:
      'Defines the zig-zag metal–nonmetal diagonal frontier across the p-block, condensed-phase liquid elements near room temperature, and second-period diagonal similarities.',
    variables: [
      { symbol: String.raw`\text{Liquids}`, meaning: 'Elements liquid at or slightly above 298 K (Hg, Br2 always; Cs, Ga, Fr near 30 °C)', unit: '2 (at 25 °C)' },
      { symbol: String.raw`\text{Gases}`, meaning: '11 gaseous elements at 298 K (H2, N2, O2, F2, Cl2 + 6 noble gases He..Rn)', unit: '11 Elements' },
    ],
    validity: [
      'Commonly listed NCERT/IAT metalloids (semi-metals): Silicon, Germanium, Arsenic, Antimony, Tellurium (with Boron & Polonium often borderline). Aluminium and Tin are TRUE METALS.',
      'Diagonal relationship terminates cleanly after Boron–Silicon; Carbon and Phosphorus do NOT form a strong NCERT diagonal pair.',
    ],
    examApplication:
      'True/false sets classifying B/Si/Ge/As/Sb/Te vs Al/Sn/Bi, counting liquid/gaseous elements, and identifying diagonal chemistry (BeO/Al2O3 amphoteric, Li2CO3/MgCO3 decomposing on heating).',
    iiserTips:
      'Metals > 78% of all elements; every known gaseous element lies strictly in the nonmetal/noble-gas corner (+ Hydrogen)! Only ONE liquid nonmetal exists (Br2), plus ONE standard liquid metal (Hg).',
    commonTrap:
      'Checking Aluminium (metal!) or Selenium (nonmetal!) as metalloids, or assuming Carbon–Phosphorus is an NCERT diagonal pair.',
    crossRefs: ['Module 2', 'Formula 36', 'Table T08'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 03: ELECTRONIC CONFIGURATIONS & THE PERIODIC TABLE
  // =====================================================================
  {
    id: 'f-12',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'Aufbau $(n+l)$ Filling Sequence Within Any Period $n$',
    latex: String.raw`\text{Period } n \text{ subshell order: } ns \longrightarrow (n-2)f \longrightarrow (n-1)d \longrightarrow np`,
    description:
      'Electronic energy increases strictly by the Madelung (n + l) sum (lower n breaking ties). Translating this onto rows reveals why (n - 2)f and (n - 1)d subshells trail two and one shells behind the row number n.',
    variables: [
      { symbol: 'n', meaning: 'Outer valence principal quantum shell (= Period number)', unit: '1–7' },
      { symbol: 'n + l', meaning: 'Madelung subshell energy sum', unit: 'Integer' },
    ],
    validity: [
      'Active subshells exist only if subshell quantum index >= l + 1: so (n-2)f begins only when n - 2 >= 4 -> n >= 6 (Periods 6 & 7)!',
      '(n-1)d begins only when n - 1 >= 3 -> n >= 4 (Periods 4–7)!',
    ],
    examApplication:
      'Explaining why 4f fills ONLY in Period 6 (Z=58–71, after 6s) and why 3d fills ONLY in Period 4 (Z=21–30, after 4s).',
    iiserTips:
      'Need to know the orbital sequence after 8s in Period 8? Run the generalized template ns -> (n-3)g -> (n-2)f -> (n-1)d -> np! So Period 8 fills 8s -> 5g -> 6f -> 7d -> 8p!',
    commonTrap:
      'Trying to place 3d elements into Period 3 because n = 3 (Period 3 fills only 3s and 3p because (n+l) puts 3d = 5 above 4s = 4!).',
    crossRefs: ['Module 3', 'Formula 7', 'Formula 13', 'Formula 14'],
    isHighYield: true,
  },
  {
    id: 'f-13',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'Orbital Degeneracy, Block Width & Shell vs. Period Capacity',
    latex: String.raw`N_{\text{block}}(l) = 2(2l + 1) \in \{2,\, 6,\, 10,\, 14,\, 18\}, \qquad N_{\text{shell}}(n) = 2n^2 \neq N_{\text{period}}(n)`,
    description:
      'By Pauli Exclusion, each orbital holds 2 electrons with opposite spins. Hence every angular momentum type l dictates the exact horizontal column width of its block in the periodic table.',
    variables: [
      { symbol: 'l', meaning: 'Azimuthal quantum number (0=s, 1=p, 2=d, 3=f, 4=g)', unit: 'Integer' },
      { symbol: String.raw`2(2l+1)`, meaning: 'Number of groups spanning that block horizontally', unit: 'Groups' },
    ],
    validity: [
      's-block (l=0): 2 columns (Grps 1–2); p-block (l=1): 6 columns (Grps 13–18); d-block (l=2): 10 columns (Grps 3–12); f-block (l=3): 14 columns.',
      'Hypothetical g-block (l=4) would contain 2(9) = 18 electrons/columns! Period 8 length = 2 + 18 + 14 + 10 + 6 = 50 elements!',
    ],
    examApplication:
      'Hypothetical universe / spin-3-electron MCQs ("What if each orbital could hold 3 electrons instead of 2?"), changing widths to 3, 9, 15, 21 and Period 2 length to 12!',
    iiserTips:
      'For spin-modified questions ("ms has k values instead of 2"): multiply 2(2l+1) or Period formula N_period(n) by k/2! E.g. if ms takes 3 values (-1, 0, +1), Period 2 holds 8 × (3/2) = 12 elements!',
    commonTrap:
      'Confusing 2n² (shell capacity = 32 for n=4) with the number of elements in Period 4 (18 elements)!',
    crossRefs: ['Module 3', 'Formula 7', 'Formula 12'],
    isHighYield: true,
  },
  {
    id: 'f-14',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'Exchange Energy Stability & Aufbau Exception Elements',
    latex: String.raw`K_{\text{ex}} = \binom{N_{\uparrow}}{2} + \binom{N_{\downarrow}}{2} = \frac{N_\uparrow(N_\uparrow - 1)}{2} + \frac{N_\downarrow(N_\downarrow - 1)}{2}`,
    description:
      'Parallel-spin electrons occupying degenerate d or f orbitals exchange spatial positions freely, lowering electrostatic repulsion. Maximizing parallel exchange pairs stabilizes half-filled (d5, f7) and full-filled (d10, f14) exceptions over naive Aufbau expectations.',
    variables: [
      { symbol: String.raw`N_{\uparrow}, N_{\downarrow}`, meaning: 'Counts of spin-up and spin-down electrons inside a single subshell', unit: 'Integers' },
      { symbol: String.raw`K_{\text{ex}}`, meaning: 'Number of degenerate quantum exchange pairs', unit: 'Pairs' },
    ],
    validity: [
      '3d exceptions: Cr (24: [Ar] 3d5 4s1), Cu (29: [Ar] 3d10 4s1). Note: Cr d5 has 10 d-d exchanges vs 6 in d4!',
      '4d exceptions (critical): Nb (41: 4d4 5s1), Mo (42: 4d5 5s1), Ru (44: 4d7 5s1), Rh (45: 4d8 5s1), Pd (46: 4d10 5s0 -> ZERO 5s electrons!), Ag (47: 4d10 5s1).',
      '5d & f exceptions: La (57: 5d1 6s2), Pt (78: 5d9 6s1), Au (79: 5d10 6s1), Ce (58: 4f1 5d1 6s2), Gd (64: 4f7 5d1 6s2), Ac (89: 6d1 7s2), Th (90: 6d2 7s2), Cm (96: 5f7 6d1 7s2).',
    ],
    examApplication:
      'High-frequency IAT check on Palladium (4d10 5s0), Chromium/Copper, Gadolinium (4f7 5d1 6s2), and Thorium (6d2 7s2 -> zero 5f electrons in neutral Th!).',
    iiserTips:
      'Exchange pair ladder for d-subshell: d2 -> 1, d3 -> 3, d4 -> 6, d5 -> 10 (+4 jump!). Also remember Palladium is the ONLY stable element with a completely empty valence s-orbital (5s0)!',
    commonTrap:
      'Writing W (Tungsten, Z=74) as 5d5 6s1 (FALSE — W stays 5d4 6s2!), writing Pd as 4d8 5s2, or putting 5f electrons in Thorium (Th = [Rn] 6d2 7s2!).',
    crossRefs: ['Module 3', 'Formula 15', 'Formula 16', 'Table T03'],
    isHighYield: true,
  },
  {
    id: 'f-15',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'General Outer Valence Configurations & Group-Locator Equations',
    latex: String.raw`\text{Group} = \begin{cases} n_{ns} & (s\text{-block, } ns^{1..2}\text{; excl. He } 1s^2 \to 18) \\ 10 + n_{ns} + n_{np} = 12 + n_{np} & (p\text{-block, } ns^2 np^{1..6}) \\ n_{(n-1)d} + n_{ns} & (d\text{-block, } (n-1)d^{1..10} ns^{0..2}) \\ 3 & (f\text{-block, } (n-2)f^{1..14}(n-1)d^{0..1} ns^2) \end{cases}`,
    description:
      'Deduces exact periodic Group and Block directly from a given ground-state neutral electronic configuration using the differentiating (last-entering) electron subshell and outer shell sum.',
    variables: [
      { symbol: String.raw`n_{ns}, n_{np}, n_d`, meaning: 'Electron occupancy in outermost ns, np, and penultimate (n-1)d subshells', unit: 'Electrons' },
    ],
    validity: [
      'Always verify whether an inner filled 4f14 subshell belongs to the core: e.g., in Tungsten [Xe] 4f14 5d4 6s2 or Bismuth [Xe] 4f14 5d10 6s2 6p3, 4f14 is FULL -> NOT f-block!',
      'Palladium ([Kr] 4d10 5s0) uses n_d + n_s = 10 + 0 = Group 10, Period 5!',
    ],
    examApplication:
      'Finding Period, Group, and Block given valence shorthand like [Rn] 5f14 6d4 7s2 (Sg Z=106 -> Period 7, Group 6, d-block!) or ns2 np4 (Group 16).',
    iiserTips:
      'When a configuration gives [Noble Core] 4f14 5d^x 6s^y, check if f has 14 electrons: if f is completely filled (14), SKIP f completely when naming the block — look ONLY at d or p!',
    commonTrap:
      'Seeing 4f14 inside Pt ([Xe] 4f14 5d9 6s1) or Pb ([Xe] 4f14 5d10 6s2 6p2) and mistakenly labeling it an f-block element!',
    crossRefs: ['Module 3', 'Formula 10', 'Formula 18', 'Formula 20'],
    isHighYield: true,
  },
  {
    id: 'f-16',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'Cation Ionization Order Rule (Outer $ns$ Before Penultimate $(n-1)d$)',
    latex: String.raw`\mathrm{M}: [\text{Core}]\,(n-1)d^a\,ns^b \xrightarrow{-k\,e^-} \mathrm{M}^{k+} \quad \text{(remove from highest } n = ns \text{ FIRST!)}`,
    description:
      'Although 4s fills before 3d in neutral Potassium/Calcium due to radial penetration, once 3d starts occupying and nuclear charge rises, 3d drops LOWER in energy than 4s. Therefore ion formation ALWAYS removes outermost ns electrons before (n - 1)d.',
    variables: [
      { symbol: 'a', meaning: 'Ground-state electron count in (n-1)d subshell', unit: '0–10' },
      { symbol: 'b', meaning: 'Ground-state electron count in outermost ns subshell', unit: '0–2' },
    ],
    validity: [
      'Examples: Fe ([Ar] 3d6 4s2) -> Fe2+ = [Ar] 3d6, Fe3+ = [Ar] 3d5 (5 unpaired e-!). Cu ([Ar] 3d10 4s1) -> Cu+ = [Ar] 3d10, Cu2+ = [Ar] 3d9.',
      'Lanthanoid Gd ([Xe] 4f7 5d1 6s2) -> Gd3+ = [Xe] 4f7 (removes both 6s2 AND 5d1, preserving half-filled 4f7!).',
    ],
    examApplication:
      'Predicting unpaired electrons, spin-only magnetic moment μ, and colour/diamagnetism of transition and lanthanoid cations.',
    iiserTips:
      'Universal two-step cation protocol: (1) Write neutral config first WITH exceptions; (2) Strip outer s -> d -> f strictly from largest principal n downward!',
    commonTrap:
      'Writing Fe2+ as [Ar] 3d4 4s2 or Cr2+ as [Ar] 3d2 4s2 by stripping 3d before 4s!',
    crossRefs: ['Module 3', 'Formula 14', 'Formula 21', 'Benchmark test-06'],
    isHighYield: true,
  },
  {
    id: 'f-17',
    chapterId: 3,
    moduleId: 3,
    category: 'Electronic Configurations & the Periodic Table',
    title: 'Isoelectronic Electron-Count Equivalence & Iso-Valence Series',
    latex: String.raw`N_{e^-} = \sum_{\text{atoms}} Z_i - q_{\text{net}} = \text{constant} \quad (\text{isoelectronic species})`,
    description:
      'Two ions or molecules are strictly isoelectronic when they possess identical total electron count N_e- (often sharing identical orbital structure), whereas iso-valence species match only outer valence electrons (e.g., F2 and I2).',
    variables: [
      { symbol: String.raw`Z_i`, meaning: 'Atomic number of atom i in a neutral molecule or polyatomic ion', unit: 'Protons' },
      { symbol: String.raw`q_{\text{net}}`, meaning: 'Net algebraic ionic charge (+k for cations, -k for anions)', unit: 'e' },
    ],
    validity: [
      'Classic 10e- set: N3-, O2-, F-, Ne, Na+, Mg2+, Al3+, NH4+, CH4, H2O, NH3, HF.',
      'Classic 14e- set: CO (6+8=14), N2 (7+7=14), CN- (6+7+1=14), NO+ (7+8-1=14), C2^2- (12+2=14).',
      'Classic 22e- set: CO2, N2O, N3-, OCN-, NO2+ (all linear 3-atom 16-valence / 22-total e-!).',
    ],
    examApplication:
      'Identifying hidden polyatomic or atomic isoelectronic matches (like NO+ / CN- / CO / N2, or P3- / S2- / Cl- / Ar / K+ / Ca2+ = 18e-) and applying radius ranking.',
    iiserTips:
      'Check polyatomic isoelectronicity in 3 seconds: add Z + (-q) AND verify equal atom count for "isostructural + isoelectronic" questions (e.g., CO3^2- = NO3- = BF3 = 32e-, 4 atoms)!',
    commonTrap:
      'Calling F- (10e-) and Cl- (18e-) isoelectronic — they only share equal VALENCE count (8), not total electrons!',
    crossRefs: ['Module 3', 'Formula 27', 'Benchmark test-10'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 04: ELECTRONIC CONFIGURATIONS & TYPES OF ELEMENTS: s,p,d,f
  // =====================================================================
  {
    id: 'f-18',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 's-Block Reactive Metals, Helium Placement & Flame Threshold',
    latex: String.raw`\text{Group 1: } ns^1 \; (+1), \qquad \text{Group 2: } ns^2 \; (+2), \qquad \mathrm{He}: 1s^2 \; (\text{s-block config in Group 18})`,
    description:
      'Groups 1 (alkali metals) and 2 (alkaline earth metals) possess reactive, low-ionization-enthalpy valence ns electrons, forming strongly ionic electropositive compounds (except covalent/amphoteric Be and diagonal Li). Helium sits in Group 18 by chemical inertness despite an s2 configuration.',
    variables: [
      { symbol: 'n', meaning: 'Outer s-orbital principal quantum number (n = 2..7 for metals)', unit: '2–7' },
    ],
    validity: [
      'Alkali metals + Ca, Sr, Ba give characteristic Bunsen flame colours; Be and Mg have tightly bound valence e- too high for visible Bunsen excitation.',
      'Reactivity toward water/air increases down both Group 1 (Li -> Cs) and Group 2 (Be -> Ba), although Lithium has the highest aqueous reducing power E° = -3.04 V due to hydration.',
    ],
    examApplication:
      'Spotting why Helium belongs to s-block electronically (last e- enters 1s) yet Group 18 chemically, and why Be/Mg show NO flame test colour.',
    iiserTips:
      'Be & Mg = NO Bunsen flame colour! Also remember all Alkali metals (Gr 1) & heavier Alkaline earths (Ca, Sr, Ba) dissolve in liquid NH3 giving paramagnetic deep-blue solvated electrons!',
    commonTrap:
      'Classifying Helium (1s2) as a p-block element because it sits at the top right above Neon (2p6)!',
    crossRefs: ['Module 4', 'Formula 15', 'Formula 37', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-19',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 'p-Block Representative Families & The Inert Pair Effect ($G - 2$)',
    latex: String.raw`\text{Valence: } ns^2\,np^{1..6}, \qquad \text{Inert-Pair Stable O.S.} = (\text{Group O.S.}) - 2: \; \mathrm{Tl}^+ > \mathrm{Tl}^{3+},\; \mathrm{Pb}^{2+} > \mathrm{Pb}^{4+},\; \mathrm{Bi}^{3+} > \mathrm{Bi}^{5+}`,
    description:
      'Together with s-block, p-block (Groups 13–18) forms Main-Group / Representative elements, housing all nonmetals, metalloids, noble gases, and post-transition metals. In Period 6 (Tl, Pb, Bi), poor shielding by intervening 4f14 and 5d10 contracts the 6s2 pair so tightly that only np electrons ionize stably.',
    variables: [
      { symbol: String.raw`\text{Group O.S.}`, meaning: 'Maximum group oxidation state (+3 for G13, +4 for G14, +5 for G15)', unit: 'Charge' },
      { symbol: 'G - 2', meaning: 'Lower stable oxidation state stabilized down Period 5 -> 6', unit: '+1, +2, +3' },
    ],
    validity: [
      'Stability order in Group 13 (+1 state): B < Al < Ga < In < Tl (so Tl+ >> Tl3+).',
      'Stability order in Group 14 (+2 state): Ge < Sn < Pb -> Sn2+ reduces easily to Sn4+ (SnCl2 is a REDUCING agent), whereas Pb4+ reduces to Pb2+ (PbO2 is an OXIDIZING agent)!',
      'In Group 15: Bi3+ >> Bi5+ -> BiF5 / NaBiO3 are fierce oxidizers! Also TlI3 exists as Tl+ (I3)-, NOT Tl3+ (3 I-).',
    ],
    examApplication:
      'Comparing oxidizing/reducing strength (PbO2 > SnO2 oxidant; SnCl2 reductant), explaining solid TlI3 structure, or ordering stability of In+/Tl+ halides.',
    iiserTips:
      'Golden shortcut: In Period 6 heavy p-block, high oxidation states WANT to drop by 2 (strong OXIDIZERS: Tl3+, PbO2, BiO3-), while Group 14 Tin(II) wants to climb +2 -> +4 (Sn2+ REDUCER)!',
    commonTrap:
      'Thinking PbCl4 is more stable than PbCl2, OR calling TlI3 "Thallium(III) iodide" with Tl3+ ions!',
    crossRefs: ['Module 4', 'Formula 26', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-20',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 'd-Block Membership vs. IUPAC Transition Element Definition',
    latex: String.raw`\text{d-Block}: (n-1)d^{1..10}\,ns^{0..2} \;\; (\text{Grps 3–12}), \qquad \text{Transition}: \text{incomplete } (n-1)d^{1..9} \text{ in ground state OR common ion}`,
    description:
      'While all Groups 3–12 sit in the d-block because their differentiating electron fills (n-1)d, IUPAC defines Transition Elements strictly as metals having incompletely filled d-orbitals either as neutral atoms or in at least one common oxidation state.',
    variables: [
      { symbol: String.raw`(n-1)d`, meaning: 'Penultimate d subshell determining catalytic, variable-O.S., and coloured behavior', unit: 'Subshell' },
    ],
    validity: [
      'Group 11 (Cu 3d10 4s1, Ag 4d10 5s1, Au 5d10 6s1) ARE TRUE TRANSITION METALS because Cu2+ (3d9), Ag2+ (4d9), and Au3+ (5d8) possess partially filled d-orbitals!',
      'Group 12 (Zn, Cd, Hg, Cn) remain (n-1)d10 in BOTH neutral atoms and their only common M2+ ions -> d-BLOCK ELEMENTS, NOT TRANSITION ELEMENTS!',
    ],
    examApplication:
      'Classic assertion–reason pair: "Cu is a transition element despite having full 3d10 in ground state, whereas Zn is NOT." Total transition elements in 3d series = 9 (Sc to Cu, excluding Zn)!',
    iiserTips:
      'Mnemonic: "ALL transition metals are d-block, but Group 12 (Zn, Cd, Hg, Cn) are d-block NON-TRANSITION!" Total 40 d-block elements across P4–P7 -> 36 true transition elements.',
    commonTrap:
      'Classifying Zn, Cd, Hg as transition metals because they belong to Groups 3–12, OR excluding Cu/Ag/Au just because their neutral atoms are d10 s1!',
    crossRefs: ['Module 4', 'Formula 14', 'Formula 21', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-21',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 'Spin-Only Magnetic Moment & Unpaired $d$/$f$ Ion Rule',
    latex: String.raw`\mu_{\text{spin}} = \sqrt{n(n + 2)}\;\mathrm{BM}, \qquad n = \text{unpaired } d/f \text{ electrons} \;\; (n = 0 \implies \text{diamagnetic, colourless})`,
    description:
      'Partially filled d-subshells generate paramagnetism proportional to unpaired spin count n and produce vivid d–d electronic transitions in aqueous complexes, whereas completely empty (d0) or filled (d10) ions are diamagnetic and typically colourless.',
    variables: [
      { symbol: 'n', meaning: 'Number of unpaired electrons after ns stripping (d1–d5 -> n; d6–d10 -> 10 - d)', unit: '0–5 (d) / 0–7 (f)' },
      { symbol: String.raw`\mu_{\text{spin}}`, meaning: 'Spin-only magnetic moment in Bohr Magnetons', unit: String.raw`\mathrm{BM}` },
    ],
    validity: [
      'Benchmark spin values: n=1 -> 1.73 BM, n=2 -> 2.83 BM, n=3 -> 3.87 BM, n=4 -> 4.90 BM, n=5 -> 5.92 BM.',
      'Quick integer trick: integer part of μ equals n directly! (1.73, 2.83, 3.87, 4.90, 5.92).',
      'Holds spin-only cleanly for 3d ions (orbital contribution mostly quenched); heavier 4f lanthanoids use J = L ± S total angular momentum.',
    ],
    examApplication:
      'Calculating μ for Fe2+ (3d6 -> n=4 -> 4.90 BM), Cr3+ (3d3 -> 3.87 BM), Mn2+ (3d5 -> 5.92 BM), or spotting colourless diamagnetic aqua ions (Sc3+, Ti4+, V5+, Cu+, Zn2+).',
    iiserTips:
      'Want μ faster than computing square roots? If n = 3 unpaired electrons, answer ALWAYS starts with "3." -> 3.87 BM! Also note Cr+ (d5) and Mn2+ (d5) share identical μ = 5.92 BM.',
    commonTrap:
      'Calculating n directly from neutral atomic number instead of writing the ionized cation configuration FIRST (stripping 4s2 before 3d!).',
    crossRefs: ['Module 4', 'Formula 16', 'Benchmark test-06'],
    isHighYield: true,
  },
  {
    id: 'f-22',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 'f-Block Inner-Transition Signatures, +3 State & Radioactivity',
    latex: String.raw`4f\text{-series (58–71): } [\text{Xe}]\,4f^{1..14}\,5d^{0..1}\,6s^2, \qquad 5f\text{-series (90–103): } [\text{Rn}]\,5f^{0..14}\,6d^{0..2}\,7s^2 \;\; (\text{all in Group 3})`,
    description:
      'Differentiating electrons enter deep antipenultimate (n - 2)f orbitals inside Group 3 across Periods 6 (Lanthanoids, Ce–Lu) and 7 (Actinoids, Th–Lr). All share +3 as their characteristic oxidation state, while Actinoids show wider oxidation states (+3 to +7) because 5f, 6d, and 7s lie very close in energy.',
    variables: [
      { symbol: '58-71', meaning: '14 Lanthanoids (Period 6, Group 3; follow anchor La Z=57)', unit: '4f-block' },
      { symbol: '90-103', meaning: '14 Actinoids (Period 7, Group 3; follow anchor Ac Z=89)', unit: '5f-block' },
    ],
    validity: [
      'Key 4f configurations: La (57: 5d1 6s2, 4f0), Ce (58: 4f1 5d1 6s2), Eu (63: 4f7 6s2), Gd (64: 4f7 5d1 6s2), Yb (70: 4f14 6s2), Lu (71: 4f14 5d1 6s2).',
      'Only radioactive Lanthanoid: Promethium (Pm, Z = 61). ALL Actinoids (Ac–Lr) are radioactive; elements Z >= 93 (starting Neptunium Np) are Transuranic.',
      'Lanthanum (57) and Actinium (89) are technically Group 3 d-block anchors whose names introduce each series.',
    ],
    examApplication:
      'Testing 5d1 exceptions (Ce, Gd, Lu), why Actinoids exhibit wide variable O.S. compared to +3-dominated Lanthanoids, and identifying Pm (61) & Np (93).',
    iiserTips:
      'Look at the only three Lanthanoids carrying a 5d1 electron: Cerium (58), Gadolinium (64), Lutetium (71) — beginning, exact middle (f7), and end (f14)!',
    commonTrap:
      'Assuming ALL lanthanoids are stable (Pm 61 is radioactive!), OR placing Th (90) as 5f2 7s2 (Th is [Rn] 6d2 7s2 -> 5f0!).',
    crossRefs: ['Module 4', 'Formula 14', 'Formula 26', 'Table T03'],
    isHighYield: true,
  },
  {
    id: 'f-23',
    chapterId: 3,
    moduleId: 4,
    category: 'Types of Elements: s-, p-, d-, f- Blocks',
    title: 'Second-Period Maximum Covalency ($C_{\\max} = 4$) & $p\\pi\\text{–}p\\pi$ Rule',
    latex: String.raw`C_{\max}(\text{Period 2: } n=2) = n^2 = 4 \;\; (2s + 2p_x + 2p_y + 2p_z), \qquad C_{\max}(\text{Period 3+}) \ge 6 \;\; (\text{accessible } nd)`,
    description:
      'Second-period elements (Li–F) possess strictly four valence orbitals (one 2s and three 2p) with NO 2d orbitals in existence, capping their covalent coordination number strictly at 4. Period 3+ elements expand valency to 5, 6, or higher and prefer single-bonded networks over weak 3pπ–3pπ double bonds.',
    variables: [
      { symbol: String.raw`C_{\max}`, meaning: 'Maximum number of shared covalent electron-pair bonds around central atom', unit: 'Bonds' },
    ],
    validity: [
      'Covalent limit: [BF4]- exists, [BF6]3- CANNOT exist (whereas [AlF6]3- exists); [BeF4]2- vs [Mg(H2O)6]2+; CF4 only vs SiF6^2-; N cannot exceed 4 bonds (NO3-, NH4+, N2O5 OK; NCl5/NF5 IMPOSSIBLE!).',
      'Multiple bonding: Small 2p orbitals overlap effectively side-on -> CO2 (O=C=O gas) vs SiO2 (3D Si–O network solid), N≡N gas vs P4 tetrahedra, O=O gas vs S8 crown.',
    ],
    examApplication:
      'Explaining why NF5 / NCl5 / OF6 / [BF6]3- fail while PF5 / SF6 / [AlF6]3- thrive, and distinguishing oxidation state (+5 in HNO3) from covalency (4 around N).',
    iiserTips:
      'In HNO3, Nitrogen shows formal oxidation number +5 while having COVALENCY = 4 (one N=O double + one N–OH single + one N+ -> O- dative = 4 shared pairs, octet never violated!).',
    commonTrap:
      'Concluding Nitrogen cannot exhibit +5 oxidation state simply because its maximum covalency is 4!',
    crossRefs: ['Module 4', 'Formula 36', 'Table T08'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 05: PERIODIC TRENDS IN PROPERTIES OF ELEMENTS
  // =====================================================================
  {
    id: 'f-24',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: "Effective Nuclear Charge ($Z_{\\text{eff}}$) & Slater's Shielding Rules",
    latex: String.raw`Z_{\text{eff}} = Z - \sigma, \qquad \sigma_{ns,np} = 0.35\,n_{\text{same}} + 0.85\,n_{n-1} + 1.00\,n_{\le n-2}, \qquad \sigma_{nd,nf} = 0.35\,n_{\text{same}} + 1.00\,n_{\text{lower}}`,
    description:
      'Quantifies the net attractive nuclear pull experienced by an outer test electron after inner and co-shell electrons partially screen charge Z. Screening efficiency drops along s > p > d > f because s orbitals penetrate deepest near the nucleus.',
    variables: [
      { symbol: 'Z', meaning: 'Actual nuclear proton number', unit: 'e' },
      { symbol: String.raw`\sigma`, meaning: 'Slater screening constant summed over all OTHER electrons (exclude the test e-!)', unit: 'e' },
      { symbol: String.raw`Z_{\text{eff}}`, meaning: 'Effective nuclear charge felt by target electron', unit: 'e' },
    ],
    validity: [
      'Slater Groups: (1s), (2s, 2p), (3s, 3p), (3d), (4s, 4p), (4d), (4f), (5s, 5p)... Electrons ABOVE target group contribute 0.00.',
      'For a 1s electron tested in 1s2 (e.g. He): partner 1s shields by 0.30 (NOT 0.35!), giving Z_eff(He) = 2 - 0.30 = 1.70!',
      'Across a main-group period, Z rises by +1 while same-shell screening rises only by +0.35 -> ΔZ_eff = +0.65 per step!',
    ],
    examApplication:
      'Numerical calculation of σ and Z_eff on 2p of N/F, 4s vs 3d of Sc/Fe/Zn, and demonstrating why 3d10 adds +3.50 while 3d Z jumps +10 (net Z_eff jump explaining Ga!).',
    iiserTips:
      'CRITICAL check for 3d vs 4s in transition atoms (like Fe 3d6 4s2): for a 4s electron, the (3s3p3d) shell is (n-1) -> all 14 of them shield by 0.85; for a 3d electron, 4s contributes ZERO and 3s3p shield by 1.00!',
    commonTrap:
      'Forgetting to subtract 1 from the test group electron count (every electron never shields itself!), or using 0.35 instead of 0.30 for 1s2!',
    crossRefs: ['Module 5', 'Formula 25', 'Formula 26', 'Benchmark test-08'],
    isHighYield: true,
  },
  {
    id: 'f-25',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Atomic Radius Definitions ($r_{\\text{vdW}} > r_{\\text{met}} > r_{\\text{cov}}$) & Noble Gas Jump',
    latex: String.raw`r_{\text{cov}} = \frac{d_{\text{A–A}}}{2}, \qquad r_{\text{vdW}} = \frac{d_{\text{non-bonded}}}{2}, \qquad r_{\text{vdW}} > r_{\text{metallic}} > r_{\text{covalent}} \;\; (\text{same atom})`,
    description:
      'Because quantum orbitals lack hard edges, atomic size depends strictly on how distance is measured: half a shared covalent bond (smallest, compressed by orbital overlap), half a metallic crystal spacing, or half the closest van der Waals contact between non-bonded molecules (largest).',
    variables: [
      { symbol: String.raw`r_{\text{cov}}`, meaning: 'Half single homonuclear covalent bond length (e.g., Cl = 198/2 = 99 pm)', unit: String.raw`\mathrm{pm} / \text{\AA}` },
      { symbol: String.raw`r_{\text{vdW}}`, meaning: 'Half non-bonded contact spacing (standard convention reported for inert Group 18)', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Across a period (Groups 1 -> 17), Z_eff climbs steadily so covalent/metallic radii shrink cleanly to minimum at the halogen (F < O < N < C < B < Be < Li).',
      'At Group 18 (He, Ne, Ar, Kr, Xe), absence of covalent bonds means tabulated radii switch to van der Waals values, creating an apparent sudden jump (r_vdW(Ne) ≈ 154 pm > r_cov(F) ≈ 64 pm; sometimes exceeding even Group 1!).',
    ],
    examApplication:
      'Ranking Period 2 or Period 3 elements including Neon/Argon accurately when van der Waals values are contrasted against covalent bonds.',
    iiserTips:
      'Read carefully: "Covalent radius minimum in Period 2 = Fluorine; tabulated atomic radius largest at end of Period 2 = Neon (vdW) or Group 1 Alkali metal Lithium (if comparing bonded metallic/covalent radii only)!"',
    commonTrap:
      'Placing Neon as the SMALLEST Period 2 atom in radius tables without checking that Group 18 reports r_vdW!',
    crossRefs: ['Module 5', 'Formula 24', 'Formula 26', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-26',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Transition ($3d$) & Lanthanoid ($4f$) Contraction Radius Anomalies',
    latex: String.raw`r(\mathrm{B}) < r(\mathrm{Ga})\;135\,\mathrm{pm} < r(\mathrm{Al})\;143\,\mathrm{pm} < r(\mathrm{In}) < r(\mathrm{Tl}), \qquad r(4d) \approx r(5d):\; \mathrm{Zr} \approx \mathrm{Hf},\; \mathrm{Nb} \approx \mathrm{Ta}`,
    description:
      'Because diffuse d and extremely diffuse f orbitals screen nuclear protons very poorly (s > p > d > f), crossing the ten 3d metals (Z=21–30) contracts Gallium below Aluminium, and crossing the fourteen 4f lanthanoids (Z=58–71) completely cancels the expected Period 5 -> Period 6 shell expansion across 5d metals!',
    variables: [
      { symbol: String.raw`3d\text{-Contraction}`, meaning: 'Gallium shrinks slightly smaller than Aluminium above it (135 pm < 143 pm)', unit: String.raw`\mathrm{pm}` },
      { symbol: String.raw`4f\text{-Contraction}`, meaning: 'Nearly identical atomic/ionic radii for 4d/5d pairs (Zr 160 pm ≈ Hf 159 pm; cov 145 vs 144 pm)', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Group 13 atomic radius order: B (85) < Ga (135) < Al (143) < In (167) < Tl (170 pm)! Note that IONIC M3+ radii do NOT invert (B3+ < Al3+ < Ga3+ < In3+ < Tl3+).',
      '3d series atomic radii trend: Sc -> Mn decreases -> Fe ≈ Co ≈ Ni stays nearly constant -> Cu < Zn rises slightly due to 3d10 inter-electronic repulsion!',
      'Consequences of Lanthanoid Contraction: (1) Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W hard to separate; (2) Lanthanoid hydroxides basicity falls La(OH)3 > ... > Lu(OH)3; (3) Period 6 post-transition IE1 jumps!',
    ],
    examApplication:
      'Must-know IAT questions: Ga vs Al radius, Zr vs Hf pair similarity, and 3d transition series plateau (Fe ≈ Co ≈ Ni < Cu < Zn).',
    iiserTips:
      'Separate Group 13 trends cleanly: ATOMIC radius has Ga < Al, whereas +3 IONIC radius increases normally Al3+ (53.5 pm) < Ga3+ (62 pm) because 3d10 screens the core inside Ga3+ slightly better when 4s2 4p1 are gone!',
    commonTrap:
      'Assuming atomic radius increases monotonically B < Al < Ga < In < Tl, OR thinking M3+ ions also put Ga3+ < Al3+!',
    crossRefs: ['Module 5', 'Formula 24', 'Formula 29', 'Table T05', 'Benchmark test-09'],
    isHighYield: true,
  },
  {
    id: 'f-27',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Cation, Anion & Isoelectronic Radius Law ($r_{\\text{iso}} \\propto 1/Z$)',
    latex: String.raw`r_{\text{anion}} > r_{\text{parent atom}} > r_{\text{cation}}, \qquad \text{Fixed } N_{e^-}: \; r \propto \frac{1}{Z} \;\; \text{as } e/Z \text{ ratio falls}`,
    description:
      'Losing valence electrons decreases electron–electron repulsion and raises nuclear pull per remaining electron (often shedding the entire outer shell), shrinking cations sharply. Gaining electrons expands inter-electronic repulsion at constant nuclear charge, swelling anions. Across any isoelectronic sequence, radius falls monotonically with increasing Z.',
    variables: [
      { symbol: 'e/Z', meaning: 'Electron-to-proton ratio governing radial expansion of an isoelectronic cloud', unit: 'Ratio' },
    ],
    validity: [
      '10e- Isoelectronic Ladder: N3- (171 pm) > O2- (140 pm) > F- (133 pm) > Na+ (102 pm) > Mg2+ (72 pm) > Al3+ (53.5 pm). Note Ne (vdW 154 pm) breaks bond-defined ionic comparisons.',
      '18e- Isoelectronic Ladder: P3- > S2- > Cl- > K+ > Ca2+ > Sc3+.',
      'Special Hydride Benchmark: H- (1s2, Z=1, e/Z = 2.0!) swells to ~208 pm — larger than F- (133), Cl- (181), AND Br- (196): F- < Cl- < Br- < H- < I- (220 pm)!',
    ],
    examApplication:
      'Ordering multi-charge isoelectronic ions (N3- to Al3+), ranking Fe > Fe2+ > Fe3+, and placing tiny-Z Hydride H- accurately among halides.',
    iiserTips:
      'H- has Z = 1 trying to hold TWO electrons (e/Z = 2.00 — highest in all of chemistry!), so H- (208 pm) lands surprisingly between Br- (196 pm) and I- (220 pm)!',
    commonTrap:
      'Using r ∝ 1/Z on non-isoelectronic ions from different periods (e.g. claiming S2- < F- because Z(S)=16 > Z(F)=9; actually S2- has an extra n=3 shell so S2- 184 pm > F- 133 pm!).',
    crossRefs: ['Module 5', 'Formula 17', 'Table T05', 'Benchmark test-10'],
    isHighYield: true,
  },
  {
    id: 'f-28',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Successive Ionization Enthalpies & Core-Shell Jump Diagnostic',
    latex: String.raw`\Delta_i H_1 < \Delta_i H_2 < \Delta_i H_3 < \dots, \qquad \text{Giant Jump } \Delta_i H_{k+1} \gg \Delta_i H_k \implies k \text{ valence electrons}`,
    description:
      'Removing each successive electron from a progressively more positively charged cation costs strictly more energy (strictly endothermic, > 0). Removing the (k + 1)-th electron breaks into a closed noble-gas core, triggering a massive factor-of-3x–10x leap that immediately identifies main-group valence count k.',
    variables: [
      { symbol: String.raw`\Delta_i H_k`, meaning: 'k-th molar ionization enthalpy: M^(k-1)+ (g) -> M^k+ (g) + e-', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: 'k', meaning: 'Number of outer valence electrons before noble-gas inner core', unit: 'Integer' },
    ],
    validity: [
      'Strictly holds for every atom: IE_1 < IE_2 < IE_3 with ZERO exceptions.',
      '1 eV/atom = 96.485 kJ/mol = 23.06 kcal/mol (used when converting atomic eV spectra into chemical molar kJ/mol enthalpies).',
    ],
    examApplication:
      'Given an array like (IE1, IE2, IE3, IE4) = (578, 1817, 2745, 11578 kJ/mol), pinpointing k = 3 (Group 13 Al, largest jump between IE3 and IE4!).',
    iiserTips:
      'Spot the MAXIMUM RATIO (IE_{k+1}/IE_k), not just absolute difference! In Mg (738, 1451, 7733, 10543): 1451/738 ≈ 2.0, while 7733/1451 ≈ 5.3 -> Group 2 (valency = 2)!',
    commonTrap:
      'Picking absolute jump when absolute values climb higher at IE4/IE5, OR equating negative enthalpy with ionization (Δ_iH is ALWAYS positive/endothermic!).',
    crossRefs: ['Module 5', 'Formula 29', 'Benchmark test-11', 'Benchmark test-13'],
    isHighYield: true,
  },
  {
    id: 'f-29',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'First & Second Ionization Enthalpy Anomalies Across Periods & Groups',
    latex: String.raw`\mathrm{IE}_1(\text{P2}):\; \mathrm{Li < B < Be < C < O < N < F < Ne}, \qquad \mathrm{IE}_1(\text{Gr 13}):\; \mathrm{B > Tl > Ga > Al > In}`,
    description:
      'Breaks monotonic left-to-right growth whenever a more-penetrating filled ns2 shell precedes a higher-energy np1 electron (Be > B; Mg > Al) or when a symmetrical half-filled np3 configuration precedes paired np4 repulsion (N > O; P > S). Down Group 13, 3d- and 4f-contractions elevate Ga and Tl unexpectedly above Al and In.',
    variables: [
      { symbol: String.raw`\mathrm{IE}_1(\text{P2})`, meaning: 'Li (520) < B (801) < Be (899) < C (1086) < O (1314) < N (1402) < F (1681) < Ne (2081)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\mathrm{IE}_2`, meaning: '2nd ionization shifted right by 1 column: Be < C < B < N < F < O < Ne < Li', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Period 3 mirrors Period 2 identically: Na < Al < Mg < Si < S < P < Cl < Ar.',
      'For IE_2 of Period 2, examine M+ configurations! O+ (2p3) beats N+ (2p2), B+ (2s2) beats C+ (2p1), and Li+ (1s2 core!) skyrockets to 7298 kJ/mol — highest of all!',
      'Group 14 IE1 also shows 4f-contraction bump at bottom: C > Si > Ge > Pb > Sn (Lead 716 > Tin 709 kJ/mol!). Group 1–2 extremum: He (2372 kJ/mol) max; Cs (376 kJ/mol) min.',
    ],
    examApplication:
      'Favorite IAT trap: comparing IE_1(N > O) alongside IE_2(O > N), ranking Group 13 IE_1 (B > Tl > Ga > Al > In), and ranking Group 14 IE_1 (Pb > Sn!).',
    iiserTips:
      'Never memorize IE_2 blindly! Just subtract 1 from Z horizontally (think of each atom as its left neighbor!) and boost Li+ (Z-1=He noble core!) above everyone: so IE2 has O > F, N < O, B > C!',
    commonTrap:
      'Assuming N > O holds for IE_2 too, OR ordering Group 13 monotonically as B > Al > Ga > In > Tl!',
    crossRefs: ['Module 5', 'Formula 26', 'Formula 28', 'Table T06', 'Benchmark test-12'],
    isHighYield: true,
  },
  {
    id: 'f-30',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Signed IUPAC Electron Gain Enthalpy ($\\Delta_{eg}H$) vs. Electron Affinity',
    latex: String.raw`\mathrm{X}(g) + e^- \longrightarrow \mathrm{X}^-(g), \qquad \Delta_{eg}H_1 = -\mathrm{EA}_0 - \frac{5}{2}RT \;\; (\approx -\mathrm{EA} \text{ at } 0\,\mathrm{K}), \qquad \Delta_{eg}H_2 > 0 \text{ ALWAYS}`,
    description:
      'IUPAC Δ_egH carries thermodynamic sign: negative when energy is released (exothermic, like Cl -349 kJ/mol) and positive when forced energy is absorbed (endothermic, like Ne +116 or O- -> O2- +780 kJ/mol). Conversely, Electron Affinity (EA) is positive when exothermic (-Δ_egH at 0 K).',
    variables: [
      { symbol: String.raw`\Delta_{eg}H_1`, meaning: 'First molar electron gain enthalpy (sign tells heat released < 0 or absorbed > 0)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{eg}H_2`, meaning: 'Second electron addition enthalpy to an already-negative anion X- + e- -> X2-', unit: String.raw`> 0\;\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Endothermic Δ_egH1 > 0 neutral families: Group 2 (Be, Mg have filled ns2!), Nitrogen (2p3 half-filled exchange stability, +31 kJ/mol!), Group 12 (Zn/Cd/Hg), and ALL Group 18 Noble Gases (He +48, Ne +116 max, Ar/Kr/Xe +96..+77).',
      'Δ_egH2 is ALWAYS positive (> 0, endothermic) for EVERY element (even O -> O2- or S -> S2-) due to strong Coulombic e-–anion repulsion.',
    ],
    examApplication:
      'Identifying which element has positive Δ_egH1 (N, Be, Mg, Ne), resolving overall O(g) + 2e- -> O2-(g) enthalpy (+639 kJ/mol endothermic), and decoding phrasing ("most negative Δ_egH" = Cl vs "largest +Δ_egH" = Ne).',
    iiserTips:
      'Remember Δ_egH = -EA - (5/2)RT ≈ -EA - 6.2 kJ/mol at 298 K! Whenever an IAT option asks for Δ_egH2 of Oxygen, Sulfur, or Nitrogen, choose POSITIVE (> 0) immediately — noble-gas stability in oxide crystals comes from Lattice Energy, NEVER from gas-phase Δ_egH2!',
    commonTrap:
      'Claiming O- + e- -> O2-(g) is exothermic because O2- acquires the stable Neon octet!',
    crossRefs: ['Module 5', 'Formula 31', 'Benchmark test-14', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-31',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Second-Period Compact $2p$ Repulsion Anomalies ($\\mathrm{Cl} > \\mathrm{F}$, $\\mathrm{S} > \\mathrm{O}$)',
    latex: String.raw`|\Delta_{eg}H_1|:\; \mathrm{Cl}\,(349) > \mathrm{F}\,(328) > \mathrm{Br}\,(325) > \mathrm{I}\,(295), \qquad \mathrm{S}\,(200) > \mathrm{Se}\,(195) > \mathrm{Te}\,(190) > \mathrm{Po}\,(183) > \mathrm{O}\,(141)`,
    description:
      'Compact n = 2 orbitals (F, O, N, C) crowd existing valence electrons into a tiny radial volume, causing strong inter-electronic repulsion when an incoming electron enters. Consequently, every Group 13–17 row has a Period 3 atom (Al, Si, P, S, Cl) exhibiting a MORE negative Δ_egH1 than its Period 2 head!',
    variables: [
      { symbol: String.raw`\Delta_{eg}H(\mathrm{Cl})`, meaning: 'Most negative (most exothermic) Δ_egH in the entire Periodic Table (-349 kJ/mol)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{eg}H(\mathrm{O})`, meaning: 'Actually the LEAST negative value in Group 16 (-141 kJ/mol < Po -183!)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Holds universally across all p-block rows: Cl > F, S > O, P > N (+31 -> -72), Si > C, Al > B (though B/Al stay small!).',
      'Halogen bond dissociation enthalpy (BDE) shows the identical 2p lone-pair repulsion penalty: Cl2 (243) > Br2 (193) > F2 (155) > I2 (151 kJ/mol)!',
    ],
    examApplication:
      'IAT favorite pair: ranking Group 16 Δ_egH magnitude where Oxygen plunges ALL the way to LAST place (S > Se > Te > Po > O), and halogen BDE ordering (Cl2 > Br2 > F2 > I2).',
    iiserTips:
      'Watch wording carefully: if an MCQ asks for "most negative" / "highest magnitude" Δ_egH in Halogens -> Cl (-349)! In Chalcogens -> S (-200) and LEAST negative -> O (-141)! For BDE -> F2 sits BEHIND Br2 (Cl2 > Br2 > F2 > I2)!',
    commonTrap:
      'Ranking O between S and Se (S > O > Se) or placing Fluorine above Chlorine in gas-phase electron gain enthalpy!',
    crossRefs: ['Module 5', 'Formula 30', 'Formula 37', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-32',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Electronegativity Scales: Pauling, Mulliken & Allred–Rochow',
    latex: String.raw`\chi_P = \frac{\chi_M}{2.8} = \frac{\mathrm{IE} + \mathrm{EA}}{5.6}\;\;(\text{in eV}) = \frac{\mathrm{IE} + \mathrm{EA}}{540}\;\;(\text{in }\mathrm{kJ\,mol^{-1}}), \qquad \chi_{AR} = \frac{0.359\,Z_{\text{eff}}}{r_{\text{cov}}^2\,(\text{\AA}^2)} + 0.744`,
    description:
      'Measures the qualitative tendency of a chemically BONDED atom to attract shared electron density toward itself (dimensionless). Pauling calibrated χ_P from bond dissociation energies, Mulliken equated χ_M to the average of IE and EA, and Allred–Rochow linked χ_AR directly to electrostatic force at the covalent radius.',
    variables: [
      { symbol: String.raw`\chi_P`, meaning: 'Pauling electronegativity (F = 3.98 ≈ 4.0, O = 3.44, Cl = 3.16, N = 3.04, C = 2.55, H = 2.20)', unit: 'Dimensionless' },
      { symbol: String.raw`\chi_M`, meaning: 'Mulliken mean electronegativity (IE + EA)/2 in eV', unit: String.raw`\mathrm{eV}` },
      { symbol: String.raw`r_{\text{cov}}`, meaning: 'Covalent radius expressed strictly in Angstroms (1 Å = 100 pm = 10^-10 m)', unit: String.raw`\text{\AA}` },
    ],
    validity: [
      'Unlike IE and Δ_egH (properties of isolated gas atoms), EN is NOT constant — it shifts with oxidation state (+O.S. -> higher χ) and orbital hybridization!',
      'More rigorous Allred/Mulliken conversions replace 5.6 with ~5.44–5.6 for neutral valence state affinities; NCERT uses 2.8 factor between χ_M and χ_P directly.',
    ],
    examApplication:
      'Converting IE + EA directly into Pauling EN (divide eV sum by 5.6, or kJ/mol sum by 540), and computing Allred–Rochow EN from Slater Z_eff and r_cov (converting pm to Å first!).',
    iiserTips:
      'Top 5 Pauling EN benchmark ladder to lock in: F (4.0) > O (3.5/3.44) > Cl (3.16 ≈ 3.0) ≈ N (3.04) > Br (2.96) > I ≈ C ≈ S (2.5–2.6) > H (2.2)! Notice Chlorine (3.16) actually edges out Nitrogen (3.04) slightly on modern NIST Pauling tables (NCERT lists both ~3.0)!',
    commonTrap:
      'Substituting r_cov in picometers (pm) instead of Angstroms (Å) into Allred–Rochow χ_AR (off by 10^4!), or dividing (IE+EA) by 2.8 instead of 5.6!',
    crossRefs: ['Module 5', 'Formula 33', 'Formula 34', 'Table T07', 'Benchmark test-15', 'Benchmark test-17'],
    isHighYield: true,
  },
  {
    id: 'f-33',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: "Pauling Bond-Energy $\\Delta\\chi$ Formula & Hybridization EN ($sp > sp^2 > sp^3$)",
    latex: String.raw`|\chi_A - \chi_B| = 0.208\,\sqrt{\Delta_{\text{kcal}}} = 0.102\,\sqrt{\Delta_{\text{kJ}}}, \qquad \Delta = E_{A-B} - \sqrt{E_{A-A}\,E_{B-B}} \;\; \text{or} \;\; E_{A-B} - \frac{E_{A-A}+E_{B-B}}{2}`,
    description:
      'Pauling originally defined electronegativity difference from excess heteronuclear bond resonance energy Δ above the pure covalent mean. For a single bonded atom (especially Carbon), EN also rises steeply with fractional orbital s-character because s electrons hug the nucleus most closely.',
    variables: [
      { symbol: String.raw`\Delta_{\text{kJ}}`, meaning: 'Excess polar resonance energy in kJ/mol', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{kcal}}`, meaning: 'Excess polar resonance energy in kcal/mol (0.208 ≈ 1/√23.06)', unit: String.raw`\mathrm{kcal\,mol^{-1}}` },
    ],
    validity: [
      'Pauling 1932 paper used arithmetic mean (E_AA + E_BB)/2 for H–Cl, whereas later textbooks also define Δ via geometric mean √(E_AA · E_BB) (check question wording; factor 0.102 is used for both in kJ/mol, or 0.1017).',
      'Hybridization carbon EN scale: C(sp, 50% s) ≈ 3.25 > N(sp3, 3.04) > C(sp2, 33.3% s) ≈ 2.75 > C(sp3, 25% s) ≈ 2.50!',
    ],
    examApplication:
      'Explaining terminal alkyne acidity (sp C–H pKa ≈ 25, reacting with NaNH2 because sp C χ = 3.25 beats sp3 N!), and solving for χ_B given three bond energies.',
    iiserTips:
      'Know BOTH factor numbers: 0.208 if bond energies are in kcal/mol, and 0.102 (≈ 0.208 / √4.184) if bond energies are in kJ/mol!',
    commonTrap:
      'Using 0.208 on kJ/mol bond energies (overestimating Δχ by 2.04×!), OR putting sp3 Nitrogen above sp Carbon!',
    crossRefs: ['Module 5', 'Formula 32', 'Benchmark test-16', 'Table T07'],
    isHighYield: true,
  },
  {
    id: 'f-34',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: "Hannay–Smyth % Ionic Character & Fajan's Polarization Ratio",
    latex: String.raw`\%\,\text{Ionic Character} = 16\,|\Delta\chi| + 3.5\,(\Delta\chi)^2, \qquad \phi = \frac{q_{\text{cation}}}{r_{\text{cation}}} \;\; (\text{or } \propto Z/r_{\text{cation}}^2)`,
    description:
      'Estimates covalent-vs-ionic bond polarity from Pauling Δχ (crossing ~50% ionic character near Δχ ≈ 2.1), while ionic potential ϕ measures a cation’s polarizing distortion of an adjacent anion cloud (Fajan’s rule) and accounts for covalent/acidic behavior of tiny high-charge cations.',
    variables: [
      { symbol: String.raw`\Delta\chi`, meaning: 'Absolute Pauling electronegativity difference |χ_A - χ_B|', unit: 'Dimensionless' },
      { symbol: String.raw`\phi`, meaning: 'Ionic potential (charge-to-radius ratio of cation)', unit: String.raw`e\,\mathrm{pm^{-1}} / e\,\text{\AA}^{-1}` },
    ],
    validity: [
      'Older Pauling formula used 18(Δχ)^{1.4} or 1 - exp(-0.25 Δχ²); NCERT / Indian IAT standard uses Hannay–Smyth 16|Δχ| + 3.5(Δχ)² cleanly.',
      'Boundary check: Δχ = 1.78 (HF) gives 39.6% ionic (< 50%!); Δχ = 2.1 gives 16(2.1) + 3.5(4.41) = 49.0% (≈ 50% boundary); above 2.13 is predominantly ionic (> 50%).',
    ],
    examApplication:
      'Computing % ionic character of HCl / HF / NaCl, finding the exact Δχ yielding 50% ionic bond, and predicting melting point / covalency via ϕ = q/r.',
    iiserTips:
      'Do not confuse the quadratic Hannay–Smyth equation with Pauling old rule of 1.7: on Hannay–Smyth, 50% ionic falls strictly at Δχ = 2.1 (solve 3.5x² + 16x - 50 = 0 -> x = 2.12)! Notice HF (Δχ=1.78) stays ~40% ionic under Hannay–Smyth!',
    commonTrap:
      'Plugging Δχ = 1.7 and falsely expecting 50% from the Hannay–Smyth equation (16(1.7) + 3.5(2.89) = 37.3%, NOT 50%!).',
    crossRefs: ['Module 5', 'Formula 32', 'Formula 36', 'Benchmark test-18', 'Benchmark test-19'],
    isHighYield: true,
  },
  {
    id: 'f-35',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Oxide Acid–Base Trends Across Periods & Oxidation States',
    latex: String.raw`\underbrace{\mathrm{Na_2O,\; MgO}}_{\text{Basic}} \;\longrightarrow\; \underbrace{\mathrm{Al_2O_3}}_{\text{Amphoteric}} \;\longrightarrow\; \underbrace{\mathrm{SiO_2,\; P_4O_{10},\; SO_3,\; Cl_2O_7}}_{\text{Increasingly Acidic}}`,
    description:
      'Metallic character decreases and electronegativity rises from left to right across a period, shifting oxides continuously from ionic bases (yielding OH-) through dual-reacting amphoterics to strongly acidic covalent oxides (yielding oxyacids in water). Acidity also rises steeply with metal/nonmetal oxidation number.',
    variables: [
      { symbol: String.raw`\text{O.S.}`, meaning: 'Oxidation state of central element (e.g. MnO +2 basic -> MnO2 +4 amph -> Mn2O7 +7 strongly acidic)', unit: 'Charge' },
    ],
    validity: [
      'Strictly NEUTRAL oxides (react with neither acid nor base; litmus-neutral): CO, NO, N2O (ONLY these 3 common NCERT neutrals!).',
      'Core AMPHOTERIC oxides (dissolve in BOTH HCl and NaOH): BeO, Al2O3, Ga2O3, ZnO, SnO, SnO2, PbO, PbO2, Cr2O3, Sb2O3, As2O3 (sometimes MnO2 borderline).',
      'Acidic transition metal high-O.S. oxides: CrO3 (+6 -> H2CrO4), Mn2O7 (+7 -> HMnO4), V2O5 (amphoteric, leaning acidic).',
    ],
    examApplication:
      'Matching sets of neutral vs amphoteric vs acidic oxides, and ordering CrO < Cr2O3 < CrO3 or HClO < HClO2 < HClO3 < HClO4 by acidity.',
    iiserTips:
      'Memorize ALL amphoteric oxides with one rhyme: "Beryllium (BeO), Aluminium (Al2O3), Zinc (ZnO), Gallium (Ga2O3), Tin & Lead (SnO/2, PbO/2), Chromium(+3) (Cr2O3)" — plus ONLY 3 Neutrals: CO, NO, N2O (remember H2O is also neutral)!',
    commonTrap:
      'Labeling CO, NO, or N2O as acidic nonmetal oxides (like CO2 or NO2), OR labeling CrO3 and Mn2O7 as basic simply because Cr and Mn are metals!',
    crossRefs: ['Module 5', 'Formula 37', 'Table T08', 'Benchmark test-20'],
    isHighYield: true,
  },
  {
    id: 'f-36',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Diagonal Relationship Ionic Potential Equivalence ($\\mathrm{Li\\text{–}Mg},\\; \\mathrm{Be\\text{–}Al},\\; \\mathrm{B\\text{–}Si}$)',
    latex: String.raw`\phi = \frac{q}{r_{\text{ion}}} \approx \text{constant diagonally:} \quad \mathrm{Li}^+ \approx \mathrm{Mg}^{2+},\quad \mathrm{Be}^{2+} \approx \mathrm{Al}^{3+},\quad \mathrm{B}^{3+} \approx \mathrm{Si}^{4+}`,
    description:
      'Moving one step RIGHT (radius shrinks, charge rises) and one step DOWN (radius expands back) leaves ionic polarizing power q/r and electronegativity nearly conserved diagonally between Period 2 and Period 3 elements.',
    variables: [
      { symbol: 'q', meaning: 'Nominal ionic charge (+1, +2, +3, +4)', unit: 'e' },
      { symbol: String.raw`r_{\text{ion}}`, meaning: 'Shannon–Prewitt ionic crystal radius', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Li ↔ Mg: Both form covalent alkyl/organometallics, yield monoxides (Li2O, MgO) instead of peroxides in O2, form sparingly soluble fluorides/carbonates/phosphates, and thermal-decompose nitrates to M_xO_y + NO2 + O2!',
      'Be ↔ Al: Both resist HNO3 via passive oxide film, form amphoteric hydroxides Be(OH)2 / Al(OH)3, form polymeric bridged halides (BeCl2 / Al2Cl6), and carbides yield methane (Be2C, Al4C3 -> CH4!).',
      'B ↔ Si: Both are hard nonmetals forming acidic oxides/hydroxides, covalent volatile halides (BCl3, SiCl4 hydrolyzing rapidly), and polymeric borosilicates.',
    ],
    examApplication:
      'Predicting gas evolved on Be2C / Al4C3 hydrolysis (CH4!), comparing nitrate decomposition (LiNO3 matches Mg(NO3)2, NOT NaNO3!), and explaining diagonal ionic potential.',
    iiserTips:
      'Carbide hydrolysis shortcut: Be2C and Al4C3 BOTH liberate METHANE (CH4), whereas CaC2 (not diagonal to Be!) yields acetylene (C2H2) and Mg2C3 yields propyne!',
    commonTrap:
      'Assuming LiNO3 decomposes to nitrite + O2 like NaNO3 — Li matches Mg(NO3)2 diagonally, evolving NO2 + O2 + Li2O!',
    crossRefs: ['Module 5', 'Formula 23', 'Formula 34', 'Table T08', 'Benchmark test-19'],
    isHighYield: true,
  },
  {
    id: 'f-37',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Hydride Trends & Gas-Phase vs. Aqueous Redox Crossover ($\\mathrm{Li}, \\mathrm{F}_2$)',
    latex: String.raw`\Delta G_{\text{redox}}^\circ = -n F E^\circ, \qquad \mathrm{Li} \xrightarrow{\text{aq}} \mathrm{Li}^+ \;(E^\circ = -3.04\,\mathrm{V}), \qquad \mathrm{F}_2 \xrightarrow{\text{aq}} \mathrm{F}^- \;(E^\circ = +2.87\,\mathrm{V})`,
    description:
      'Standard aqueous electrode potentials invert naive gas-phase ionization and electron gain orderings whenever massive hydration energy of tiny ions (Li+ and F-) plus weak F–F covalent bond strength overwhelm single-atom Δ_iH or Δ_egH!',
    variables: [
      { symbol: String.raw`\Delta_{\text{sub}}H`, meaning: 'Sublimation enthalpy (or ½ BDE for diatomics like F2, Cl2)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{hyd}}H`, meaning: 'Exothermic hydration enthalpy released when gaseous ion enters H2O', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Overall Aqueous Reducing Cycle: ΔH_total = Δ_subH(M) + IE_1(M) + Δ_hydH(M+). Although Li has highest Group-1 IE1 (520 kJ/mol), tiny Li+ gains massive Δ_hydH (-520 kJ/mol), making Li (-3.04 V) stronger aq reducer than Cs (-2.92 V)!',
      'Overall Halogen Oxidizing Cycle: ΔH_total = ½ BDE(X2) + Δ_egH(X) + Δ_hydH(X-). Low BDE(F2) (155 vs Cl2 243) + massive hydration of tiny F- makes F2 (+2.87 V) far stronger oxidizer than Cl2 (+1.36 V)!',
      'Binary Hydride Acid Strength: CH4 < NH3 < H2O < HF (across period, EN rises); HF < HCl < HBr < HI and H2O < H2S < H2Se < H2Te (down group, H–X bond length ↑ / BDE ↓!).',
    ],
    examApplication:
      'Solving why Li beats Cs in aqueous E° despite IE1, why F2 oxidizes Cl- despite Cl having larger |Δ_egH|, and ranking hydride acidity (HI > HBr > HCl > HF!).',
    iiserTips:
      'Gas-phase = isolated ion (Cl beats F; Cs loses e- easiest!). Aqueous solution = Born–Haber cycle including hydration + ½ BDE (F2 beats Cl2; Li reduces strongest!).',
    commonTrap:
      'Claiming Cs is the strongest reducing agent in WATER (true only in gas phase!), or saying HF is a stronger acid than HI in water!',
    crossRefs: ['Module 5', 'Formula 31', 'Formula 38', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-38',
    chapterId: 3,
    moduleId: 5,
    category: 'Periodic Trends in Properties of Elements',
    title: 'Hydration vs. Lattice Energy & Aqueous Mobility Inversion',
    latex: String.raw`\Delta_{\text{sol}}H^\circ = U_{\text{lattice}} + \Delta_{\text{hyd}}H^\circ, \qquad |\Delta_{\text{hyd}}H| \propto \frac{q^2}{r_{\text{ion}}}, \qquad U_{\text{lattice}} \propto \frac{q_+ q_-}{r_+ + r_-}`,
    description:
      'Tiny high-charge ions bind thick multi-layered shells of polar water dipoles, releasing huge negative hydration enthalpy. Consequently, hydrated ionic radii and electrical mobilities in water reverse the bare crystal radius order across alkali cations!',
    variables: [
      { symbol: String.raw`U_{\text{lattice}}`, meaning: 'Endothermic lattice energy required to separate ionic crystal into gaseous ions', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{hyd}}H`, meaning: 'Exothermic ion–dipole solvation energy released upon immersion in H2O', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Bare crystal radius: Li+ < Na+ < K+ < Rb+ < Cs+.',
      'Hydration enthalpy magnitude: Li+ > Na+ > K+ > Rb+ > Cs+ -> Hydrated radius in water REVERSES: [Li(aq)]+ > [Na(aq)]+ > [K(aq)]+ > [Rb(aq)]+ > [Cs(aq)]+!',
      'Aqueous ionic conductance / mobility matches smaller hydrated radius: Li+(aq) < Na+(aq) < K+(aq) < Rb+(aq) < Cs+(aq) (Cs+ swims FASTEST in water!).',
      'Solubility rule of thumb: Mismatched cation/anion sizes favor solubility because Δ_hydH drops slowly while U_lattice collapses when one ion is tiny and one is huge (so BeSO4, MgSO4 soluble while BaSO4 insoluble; conversely CsF soluble, LiF almost insoluble!).',
    ],
    examApplication:
      'Ranking ionic mobility in aqueous solution (Cs+ fastest, Li+ slowest!), hydration energy order, and BaSO4 vs BeSO4 solubility.',
    iiserTips:
      'Think of tiny Li+ wearing a bulky winter coat of H2O molecules: bare Li+ is smallest, dressed [Li(H2O)x]+ is BIGGEST and moves SLOWEST in water!',
    commonTrap:
      'Thinking tiny bare Li+ moves faster in aqueous electrolysis than heavy Cs+ — forgetting hydration shell drag!',
    crossRefs: ['Module 5', 'Formula 27', 'Formula 37'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'Historical Periodic Milestones, Pioneers & Inverted Pairs',
    subtitle: 'Complete Genesis Timeline & Quantitative Checks (Module 01)',
    headers: ['Law / Pioneer', 'Organizing Principle', 'Verified Scope / Matches', 'Exact Failure / Exception'],
    rows: [
      ['Döbereiner Triads (1817)', '$A_{\\text{mid}} \\approx (A_1 + A_3)/2$', '(Li,Na,K); (Ca,Sr,Ba); (Cl,Br,I); (S,Se,Te)', 'Fails on (F, Cl, Br): $(19+80)/2 = 49.5 \\neq 35.5$'],
      ['Newlands Octaves (1865)', 'Every 8th resembles 1st ($A_r$)', 'Li–Mg, Na–Ca matches ($Z \\le 20$)', 'Fails cleanly after Calcium ($Z = 20$); no noble gases'],
      ['Lothar Meyer (1869)', 'Molar $V_{\\text{at}}$ vs $A_r$ curve', 'Peaks=Alkali; Asc=Halogen; Desc=Alk. Earth', 'Qualitative graph; hard to predict gaps quantitatively'],
      ['Mendeleev Table (1869)', '$A_r$ + oxide/hydride valency', 'Eka-B (Sc), Eka-Al (Ga), Eka-Si (Ge), Eka-Mn (Tc)', '4 Inverted Pairs: Ar–K, Co–Ni, Te–I, Th–Pa'],
      ['Moseley Modern Law (1913)', '$\\sqrt{\\nu} = a(Z - b)$ X-rays', 'Linear plot vs proton count $Z$ ($b \\approx 1$)', 'Plotting $\\nu$ vs $Z$ curves parabolically; use $\\sqrt{\\nu}$'],
    ],
    keyTakeaway:
      'Remember both hidden Chapter 03 traps: F/Cl/Br is NOT a triad, and Th–Pa ($232.04 > 231.04$) joins Ar–K, Co–Ni, Te–I as the 4th Mendeleev weight inversion.',
  },
  {
    id: 't02',
    title: 'Long-Form Period Architecture & IUPAC Systematic Naming ($Z > 100$)',
    subtitle: 'Period Capacities, Subshells, Magic Jumps & Naming Roots (Module 02)',
    headers: ['Period $n$', 'Span ($Z$)', 'Length $N$', 'Filling Subshells', 'IUPAC Digit Roots & Elisions'],
    rows: [
      ['1', '1 (H) – 2 (He)', '2', '$1s$', '0=nil (n), 1=un (u), 2=bi (b), 3=tri (t)'],
      ['2', '3 (Li) – 10 (Ne)', '8', '$2s,\\; 2p$', '4=quad (q), 5=pent (p), 6=hex (h)'],
      ['3', '11 (Na) – 18 (Ar)', '8', '$3s,\\; 3p$', '7=sept (s), 8=oct (o), 9=enn (e)'],
      ['4', '19 (K) – 36 (Kr)', '18', '$4s,\\; 3d,\\; 4p$', 'bi+ium $\\to$ bium ($Z=112$ Ununbium, Uub)'],
      ['5', '37 (Rb) – 54 (Xe)', '18', '$5s,\\; 4d,\\; 5p$', 'tri+ium $\\to$ trium ($Z=103$ Unniltrium, Unt)'],
      ['6', '55 (Cs) – 86 (Rn)', '32', '$6s,\\; 4f,\\; 5d,\\; 6p$', 'enn+nil $\\to$ ennil ($Z=190$ Unennilium)'],
      ['7 / (8)', '87–118 / (119–168)', '32 / (50)', '$7s,\\;5f,\\;6d,\\;7p$ / $(5g)$', '$Z=104$ Unq (Rf), $115$ Uup (Mc), $118$ Uuo (Og)'],
    ],
    keyTakeaway:
      'Anchor every $Z$ below its closing noble gas $\\{2, 10, 18, 36, 54, 86, 118\\}$: Group $= 18 - (Z_{\\text{next}} - Z)$ once $f$-windows $58\\text{–}71$ and $90\\text{–}103$ are excluded.',
  },
  {
    id: 't03',
    title: 'Anomalous Ground-State Configurations & Cation Ionization',
    subtitle: 'Mandatory Exceptions Across 3d, 4d, 5d & 4f/5f Series (Module 03)',
    headers: ['Element ($Z$)', 'Expected Naive', 'Observed Ground State', 'Key Cation / Magnetism'],
    rows: [
      ['Cr ($24$), Cu ($29$)', '$3d^4 4s^2$, $3d^9 4s^2$', '$[\\text{Ar}]\\,3d^5 4s^1$, $[\\text{Ar}]\\,3d^{10} 4s^1$', '$\\text{Cr}^{3+}\\,(3d^3,\\,3.87\\text{ BM})$, $\\text{Cu}^{2+}\\,(3d^9,\\,1.73\\text{ BM})$'],
      ['Mo ($42$), Ag ($47$)', '$4d^4 5s^2$, $4d^9 5s^2$', '$[\\text{Kr}]\\,4d^5 5s^1$, $[\\text{Kr}]\\,4d^{10} 5s^1$', 'Plus Nb $4d^4 5s^1$, Ru $4d^7 5s^1$, Rh $4d^8 5s^1$'],
      ['Pd ($46$, unique!)', '$4d^8 5s^2$', '$[\\text{Kr}]\\,4d^{10} 5s^0$', 'Diamagnetic zero $5s$ ground state; Period 5 Grp 10'],
      ['Pt ($78$), Au ($79$)', '$5d^8 6s^2$, $5d^9 6s^2$', '$[\\text{Xe}]\\,4f^{14} 5d^9 6s^1$, $5d^{10} 6s^1$', 'Note W ($74$) stays regular $[\\text{Xe}]\\,4f^{14} 5d^4 6s^2$'],
      ['La ($57$), Ce ($58$), Gd ($64$)', '$4f^1 6s^2$, $4f^2 6s^2$, $4f^8 6s^2$', '$5d^1 6s^2$, $4f^1 5d^1 6s^2$, $4f^7 5d^1 6s^2$', '$\\text{Gd}^{3+} = [\\text{Xe}]\\,4f^7$ ($7$ unpaired spins!)'],
      ['Ac ($89$), Th ($90$), Cm ($96$)', '$5f^1 7s^2$, $5f^2 7s^2$, $5f^8 7s^2$', '$6d^1 7s^2$, $6d^2 7s^2$, $5f^7 6d^1 7s^2$', 'Neutral Thorium ($90$) holds ZERO $5f$ electrons!'],
    ],
    keyTakeaway:
      'Write the neutral atom INCLUDING exceptions first, then strip outermost $ns$ electrons BEFORE $(n-1)d$ or $(n-2)f$ to form any cation.',
  },
  {
    id: 't04',
    title: 'Periodic Block Signatures, Transition Status & Inert Pair',
    subtitle: 's-, p-, d-, f- Block Diagnostics (Module 04)',
    headers: ['Block', 'Groups', 'General Outer Config', 'Critical Classification & Reactivity Rules'],
    rows: [
      ['$s$-block', '1–2 (+ He)', '$ns^{1..2}$', 'Reactive metals ($\\text{Li}$ max aq reducer); He ($1s^2$) placed in Grp 18; Be/Mg give no Bunsen flame'],
      ['$p$-block', '13–18 (excl. He)', '$ns^2 np^{1..6}$', 'All nonmetals & metalloids; Period 2 $C_{\\max} = 4$; Inert pair stabilizes $\\text{Tl}^+,\\; \\text{Pb}^{2+},\\; \\text{Bi}^{3+}$'],
      ['$d$-block', '3–12', '$(n-1)d^{1..10} ns^{0..2}$', 'True Transition excludes Zn, Cd, Hg, Cn ($d^{10}$); includes Cu, Ag, Au; coloured/catalytic ions'],
      ['$f$-block', 'Grp 3 (P6–7)', '$(n-2)f^{1..14}(n-1)d^{0..1} ns^2$', '+3 signature O.S.; Pm ($61$) & ALL Actinoids ($89-103$) radioactive; $Z \\ge 93$ transuranic'],
    ],
    keyTakeaway:
      'Never equate "d-block" with "transition element": Zn, Cd, Hg, Cn have full $(n-1)d^{10}$ in both atom and $M^{2+}$, excluding them from IUPAC transition metals.',
  },
  {
    id: 't05',
    title: 'Atomic & Ionic Radius Anomalies & Isoelectronic Benchmarks',
    subtitle: 'Contractions, Bonding Conventions & Hydride Benchmark (Module 05)',
    headers: ['Comparison / Series', 'True Size Order (Increasing $\\to$ Decreasing)', 'Physical Cause & Key Numbers (pm)'],
    rows: [
      ['Group 13 Atomic', '$\\mathrm{B\\,(85) < Ga\\,(135) < Al\\,(143) < In\\,(167) < Tl\\,(170)}$', 'Weak $3d^{10}$ shielding shrinks Ga below Al'],
      ['4d vs 5d Pairs', '$\\mathrm{Ti < Zr\\,(160) \\approx Hf\\,(159)}$; $\\mathrm{Nb \\approx Ta}$; $\\mathrm{Mo \\approx W}$', 'Lanthanoid $4f^{14}$ poor shielding cancels Period 6 jump'],
      ['Period 2 Covalent + Ne', '$\\mathrm{F\\,(64) < O < N < C < B < Be < Li\\,(152) < Ne\\,(154\\,vdW)}$', 'F is smallest bonded atom; Ne jumps sharply ($r_{\\text{vdW}}$)'],
      ['10e- Isoelectronic', '$\\mathrm{N^{3-}\\,(171) > O^{2-}\\,(140) > F^-\\,(133) > Na^+\\,(102) > Mg^{2+}\\,(72) > Al^{3+}\\,(53.5)}$', 'Equal $10e^-$ cloud pulled inward as $Z$ climbs $7 \\to 13$'],
      ['Hydride vs Halides', '$\\mathrm{F^-\\,(133) < Cl^-\\,(181) < Br^-\\,(196) < H^-\\,(208) < I^-\\,(220)}$', 'Single proton ($Z=1$) holding $2e^-$ ($e/Z = 2.0$) swells $\\text{H}^-$'],
      ['3d Transition Series', '$\\mathrm{Sc > Ti > V > Cr > Mn > Fe \\approx Co \\approx Ni < Cu < Zn}$', 'End-of-series $3d^{10}$ electron repulsion expands Zn slightly'],
    ],
    keyTakeaway:
      'Always verify two switches: whether Ne uses $r_{\\text{vdW}}$, and whether Group 13 asks ATOMIC ($\\text{Ga < Al}$) vs IONIC ($\\text{Al}^{3+} < \\text{Ga}^{3+}$).',
  },
  {
    id: 't06',
    title: 'Ionization Enthalpy ($\\mathrm{IE}$) & Electron Gain ($\\Delta_{eg}H_1$) Orders',
    subtitle: 'Sawtooth Rules, Compact 2p Repulsion & Halide/Aqueous Outliers (Module 05)',
    headers: ['Property', 'Exact Validated Order', 'Benchmark Numbers (kJ/mol) & Reason'],
    rows: [
      ['P2 First $\\mathrm{IE}_1$', '$\\mathrm{Li < B < Be < C < O < N < F < Ne}$', 'B (801) < Be (899) [$2s>2p$]; O (1314) < N (1402) [$2p^3$ exch]'],
      ['P2 Second $\\mathrm{IE}_2$', '$\\mathrm{Be < C < B < N < F < O < Ne < Li}$', '$\\text{O}^+(2p^3) > \\text{N}^+(2p^2)$; $\\text{Li}^+(1s^2) = 7298$ peaks'],
      ['Grp 13 First $\\mathrm{IE}_1$', '$\\mathrm{B > Tl > Ga > Al > In}$', 'B (801) > Tl (589) > Ga (579) > Al (578) > In (558) [$d/f$ pull]'],
      ['Grp 14 First $\\mathrm{IE}_1$', '$\\mathrm{C > Si > Ge > Pb > Sn}$', 'Pb (716) edges Sn (709) via $4f^{14}$ lanthanoid contraction'],
      ['Grp 17 $|\\Delta_{eg}H_1|$', '$\\mathrm{Cl > F > Br > I}$', 'Cl ($-349$) > F ($-328$) > Br ($-325$) > I ($-295$); tiny $2p$ repels'],
      ['Grp 16 $|\\Delta_{eg}H_1|$', '$\\mathrm{S > Se > Te > Po > O}$', 'S ($-200$) best; Oxygen ($-141$) drops BELOW Po ($-183$)!'],
      ['Endo $\\Delta_{eg}H_1 > 0$', '$\\mathrm{Be, Mg, N (+31),\\; Zn, He..Rn (+48..+116)}$', 'Neon ($+116$) most positive; $\\Delta_{eg}H_2 > 0$ ALWAYS (e.g. $\\text{O}^- +780$)'],
      ['Halogen BDE vs Aq $E^\\circ$', 'BDE: $\\mathrm{Cl_2 > Br_2 > F_2 > I_2}$; $E^\\circ$: $\\mathrm{F_2 > Cl_2 > Br_2 > I_2}$', 'Weak F–F ($155$) + tiny $\\text{F}^-$ hydration gives $E^\\circ(\\text{F}_2) = +2.87\\text{ V}$'],
    ],
    keyTakeaway:
      'Keep gas-phase trends (Cl > F in $|\\Delta_{eg}H_1|$, Cs lowest $\\mathrm{IE}_1$) completely separate from aqueous $E^\\circ$ trends ($\\text{F}_2$ top oxidizer, Li top reducer)!',
  },
  {
    id: 't07',
    title: 'Electronegativity Scales, Benchmarks & Bond Polarity',
    subtitle: 'Pauling, Mulliken, Allred–Rochow & Carbon Hybridization (Module 05)',
    headers: ['Scale / Atom', 'Formula / Benchmark Value', 'Critical Scale Rule / Exam Use'],
    rows: [
      ['Pauling Top 8', '$\\mathrm{F\\,(3.98) > O\\,(3.44) > Cl\\,(3.16) > N\\,(3.04) > Br\\,(2.96) > I\\,(2.66) \\approx S \\approx C\\,(2.55) > H\\,(2.20)}$', 'Note Cl ($3.16$) slightly exceeds N ($3.04$); Cs ($0.79$) is min'],
      ['Mulliken Bridge', '$\\chi_P = (\\mathrm{IE} + \\mathrm{EA})/5.6\\;(\\text{eV}) = (\\mathrm{IE} + \\mathrm{EA})/540\\;(\\text{kJ/mol})$', 'Use same energy unit for both IE & EA; $\\chi_M \\approx 2.8\\chi_P$'],
      ['Allred–Rochow', '$\\chi_{AR} = 0.359\\,Z_{\\text{eff}}/r_{\\text{cov}}^2\\;(\\text{\\AA}^2) + 0.744$', 'Must convert $r_{\\text{cov}}$ from pm to $\\text{\\AA}$ ($100\\text{ pm} = 1\\text{ \\AA}$)!'],
      ['C Hybridization', '$\\mathrm{C}(sp\\text{, } 3.25) > \\mathrm{N}(sp^3\\text{, } 3.04) > \\mathrm{C}(sp^2\\text{, } 2.75) > \\mathrm{C}(sp^3\\text{, } 2.50)$', 'Higher % $s$-character pulls shared electrons deeper; terminal alkynes acidic'],
      ['Hannay–Smyth %', '$\\%\\,\\text{Ionic} = 16\\,|\\Delta\\chi| + 3.5\\,|\\Delta\\chi|^2$', 'Reaches $\\sim 50\\%$ near $\\Delta\\chi \\approx 2.1$ ($\\text{HF} \\approx 39.6\\%$, $\\text{HCl} \\approx 18.6\\%$)'],
    ],
    keyTakeaway:
      'EN depends on chemical environment: higher oxidation state ($\\chi(\\mathrm{Cu}^{2+}) > \\chi(\\mathrm{Cu}^+)$) and higher $s$-character ($sp > sp^2 > sp^3$) sharply increase EN.',
  },
  {
    id: 't08',
    title: 'Complete Acid–Base Oxide, Diagonal & Hydride Matrix',
    subtitle: 'Classifying Oxides, Diagonal Chemistry & Aqueous Inversion (Module 05)',
    headers: ['Chemical Class', 'Signature Members', 'Decisive Rule / Exam Trap'],
    rows: [
      ['Strongly Basic Oxides', '$\\mathrm{Na_2O, K_2O, CaO, BaO, MgO, CrO, MnO}$', 'Low-O.S. alkali/alkaline earth/transition metals yield hydroxides in water'],
      ['Amphoteric Oxides', '$\\mathrm{BeO, Al_2O_3, Ga_2O_3, ZnO, SnO, SnO_2, PbO, PbO_2, Cr_2O_3}$', 'React with BOTH strong acids ($\\text{HCl}$) and strong bases ($\\text{NaOH}$)'],
      ['Neutral Oxides', '$\\mathrm{CO,\\; NO,\\; N_2O}$ (plus $\\mathrm{H_2O}$)', 'ONLY 3 common gas neutral oxides — never call $\\text{CO}$ or $\\text{NO}$ acidic!'],
      ['Acidic Oxides', '$\\mathrm{CO_2, SiO_2, N_2O_5, SO_3, Cl_2O_7, CrO_3, Mn_2O_7, V_2O_5}$', 'Include high-O.S. metal oxides ($\\text{Cr}^{+6}, \\text{Mn}^{+7}$) and all high-$\\chi$ nonmetal oxides'],
      ['Diagonal Pairs', '$\\mathrm{Li\\leftrightarrow Mg,\\; Be\\leftrightarrow Al,\\; B\\leftrightarrow Si}$', '$\\text{LiNO}_3/\\text{Mg(NO}_3)_2 \\to \\text{NO}_2$; $\\text{Be}_2\\text{C}/\\text{Al}_4\\text{C}_3 + \\text{H}_2\\text{O} \\to \\text{CH}_4$'],
      ['Group Hydride Acids', '$\\mathrm{HF < HCl < HBr < HI}$; $\\mathrm{H_2O < H_2S < H_2Se < H_2Te}$', 'Down-group H–X bond weakens faster than EN drops; reducing power also rises!'],
    ],
    keyTakeaway:
      'Check Chromium and Manganese series directly: acidity climbs strictly with oxidation state ($\\mathrm{CrO}$ basic $< \\mathrm{Cr_2O_3}$ amphoteric $< \\mathrm{CrO_3}$ acidic).',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Periodic Genesis',
    severity: 'high',
    title: 'Counting Fluorine–Chlorine–Bromine as a Döbereiner Triad',
    description: 'Testing halogen triples by chemical similarity alone without verifying the arithmetic mass mean.',
    wrongAssumption: 'Assuming any three consecutive Group 17 elements (F, Cl, Br) obey $(A_1 + A_3)/2 \\approx A_2$.',
    correctRule: 'Only (Cl 35.5, Br 80, I 127) works: $(35.5+127)/2 = 81.25 \\approx 80$; $(19+80)/2 = 49.5 \\neq 35.5$ for (F, Cl, Br).',
    trapScenario: 'MCQ asks "Which trio does NOT form a Döbereiner triad?" listing (Li, Na, K), (Ca, Sr, Ba), (Cl, Br, I), and (F, Cl, Br).',
  },
  {
    id: 'trap-02',
    category: 'Periodic Genesis',
    severity: 'medium',
    title: 'Swapping Eka-Boron, Eka-Aluminium & Eka-Silicon',
    description: 'Mixing up Mendeleev Sanskrit "Eka-" prefixes when asked for modern discovered elements.',
    wrongAssumption: 'Thinking Eka-aluminium = Boron/Indium or matching Germanium to Eka-aluminium.',
    correctRule: 'Eka-boron = Scandium (Sc, 21); Eka-aluminium = Gallium (Ga, 31); Eka-silicon = Germanium (Ge, 32); Eka-manganese = Technetium (Tc, 43).',
    trapScenario: 'Match-the-column problem scrambling Sc, Ga, Ge, Tc against Mendeleev prefixes.',
  },
  {
    id: 'trap-03',
    category: 'Periodic Genesis',
    severity: 'medium',
    title: 'Forgetting Thorium–Protactinium (4th Mendeleev Mass Inversion)',
    description: 'Knowing only Ar–K, Co–Ni, Te–I while overlooking the heavy actinoid inversion pair.',
    wrongAssumption: 'Believing there are only three atomic-weight reversals in Mendeleev periodic order.',
    correctRule: 'Four inversions exist: Ar (39.95) -> K (39.10), Co (58.93) -> Ni (58.69), Te (127.60) -> I (126.90), and Th (232.04) -> Pa (231.04).',
    trapScenario: 'Statement check asking how many inverted atomic mass pairs exist across the modern periodic table.',
  },
  {
    id: 'trap-04',
    category: 'Modern Law & IUPAC',
    severity: 'critical',
    title: 'Assuming Moseley Plotted $\\nu$ Instead of $\\sqrt{\\nu}$ Linearly Against $Z$',
    description: 'Using direct proportionality between X-ray frequency $\\nu$ and $(Z - b)$ rather than $\\sqrt{\\nu}$.',
    wrongAssumption: 'Setting $\\nu_2 / \\nu_1 = (Z_2 - 1)/(Z_1 - 1)$ in K$\\alpha$ calculations.',
    correctRule: 'Moseley proved $\\sqrt{\\nu} = a(Z - b)$, so $\\nu \\propto (Z - b)^2$! Doubling $(Z - b)$ quadruples X-ray frequency.',
    trapScenario: 'Numerical question giving $K_\\alpha$ wavelength dropping to $\\lambda/4$ and asking for the new $Z$.',
  },
  {
    id: 'trap-05',
    category: 'Modern Law & IUPAC',
    severity: 'high',
    title: 'Spelling Elision Blunders in IUPAC $Z > 100$ Names (`biium`, `quad`)',
    description: 'Leaving double "i" in `Ununbiium` / `Ununtrium` or misspelling digit 4/9.',
    wrongAssumption: 'Joining `bi` + `ium` directly into `-biium` or `enn` + `nil` into `-ennnil-`.',
    correctRule: 'Drop one `i` (`Ununbium` Uub 112, `Ununtrium` Uut 113), use `quad` for 4 (`Unnilquadium`), and drop one `n` in `ennnil` -> `ennil`.',
    trapScenario: 'Four nearly identical systematic spelling choices for Z = 112, 113, or 104.',
  },
  {
    id: 'trap-06',
    category: 'Modern Law & IUPAC',
    severity: 'medium',
    title: 'Classifying Helium ($1s^2$) as a $p$-Block Element',
    description: 'Judging Helium’s orbital block strictly from its visual top-right Group 18 box.',
    wrongAssumption: 'Grouping Helium with Ne, Ar, Kr, Xe inside the $p$-block because all sit in Group 18.',
    correctRule: 'Helium’s differentiating electrons fill $1s^2$, making He electronically an $s$-block element placed in Group 18 by chemical inertness.',
    trapScenario: '"Which Group 18 member belongs electronically to the $s$-block?" or total $p$-block element count checks.',
  },
  {
    id: 'trap-07',
    category: 'Configs & Shells',
    severity: 'critical',
    title: 'Writing Palladium ($Z = 46$) as $[\\mathrm{Kr}]\\,4d^8\\,5s^2$ & Tungsten as $5d^5\\,6s^1$',
    description: 'Assuming 4d/5d transition rows mimic 3d Cr/Cu blindly or keep $ns^2$.',
    wrongAssumption: 'Applying the exact Cr/Cu pattern to W and forcing $5s$ occupation in Pd.',
    correctRule: 'Pd is uniquely $[\\text{Kr}]\\,4d^{10}\\,5s^0$ (diamagnetic, ZERO $5s$ electrons!), whereas Tungsten ($Z=74$) stays regular $[\\text{Xe}]\\,4f^{14}\\,5d^4\\,6s^2$!',
    trapScenario: 'Asking number of unpaired electrons in ground-state Pd ($0$, NOT $2$!) or W ($4$, NOT $6$!).',
  },
  {
    id: 'trap-08',
    category: 'Configs & Shells',
    severity: 'critical',
    title: 'Ionizing $(n-1)d$ Electrons Before Outer $ns$ in Cations',
    description: 'Following Aufbau filling sequence backwards during cation formation.',
    wrongAssumption: 'Writing $\\text{Fe}^{2+} = [\\text{Ar}]\\,3d^4\\,4s^2$ or $\\text{Sc}^{2+} = [\\text{Ar}]\\,4s^1$.',
    correctRule: 'Outer $ns$ ALWAYS has higher radial energy once $d$ fills -> strip $ns$ electrons FIRST! $\\text{Fe}^{2+} = [\\text{Ar}]\\,3d^6$, $\\text{Fe}^{3+} = [\\text{Ar}]\\,3d^5$.',
    trapScenario: 'Comparing spin-only magnetic moments of $\\text{Fe}^{2+}$ ($4.90$ BM) and $\\text{Mn}^{2+}$ ($5.92$ BM).',
  },
  {
    id: 'trap-09',
    category: 'Configs & Shells',
    severity: 'high',
    title: 'Mislabeling Heavy $d$/$p$ Elements Containing $4f^{14}$ Core as $f$-Block',
    description: 'Seeing $4f^{14}$ written in the middle of configurations like $[\\text{Xe}]\\,4f^{14}\\,5d^4\\,6s^2$ (W) or $[\\text{Xe}]\\,4f^{14}\\,5d^{10}\\,6s^2\\,6p^3$ (Bi).',
    wrongAssumption: 'Picking $f$-block simply because $4f$ appears in the orbital notation.',
    correctRule: 'A completely filled $4f^{14}$ or $5d^{10}$ acts as inert inner core; block comes strictly from the LAST unfilled/differentiating subshell ($d$ for W, $p$ for Bi)!',
    trapScenario: 'Given $4f^{14} 5d^{10} 6s^2 6p^2$ ($Z=82$ Pb) and asked for Block, Period, and Group.',
  },
  {
    id: 'trap-10',
    category: 's, p, d, f Blocks',
    severity: 'critical',
    title: 'Calling Zn, Cd, Hg Transition Metals (or Excluding Cu, Ag, Au)',
    description: 'Equating geometric d-block position (Groups 3–12) with the IUPAC Transition criterion.',
    wrongAssumption: 'Treating all 40 $d$-block metals identically as transition elements.',
    correctRule: 'IUPAC requires incomplete $(n-1)d^{1..9}$ in ground state OR a common ion: Group 12 (Zn, Cd, Hg) are $d^{10}$ in BOTH, so NOT transition; Cu ($\\text{Cu}^{2+} 3d^9$), Ag, Au ARE transition!',
    trapScenario: '"How many transition elements exist in the $3d$ series?" -> Answer: 9 (Sc–Cu), NOT 10!',
  },
  {
    id: 'trap-11',
    category: 's, p, d, f Blocks',
    severity: 'high',
    title: 'Misreading $\\mathrm{TlI}_3$ & Oxidizing Strength of $\\mathrm{PbO}_2$',
    description: 'Treating $+3$ Thallium and $+4$ Lead like stable $+3$ Al and $+4$ C/Si.',
    wrongAssumption: 'Writing $\\text{TlI}_3$ as ionic $\\text{Tl}^{3+}\\,(3\\text{I}^-)$ or expecting $\\text{PbCl}_2$ to oxidize like $\\text{SnCl}_2$ reduces.',
    correctRule: 'Inert pair effect locks $\\text{Tl}^+$ and $\\text{Pb}^{2+}$ strongly: $\\text{TlI}_3$ is ionic $\\text{Tl}^+\\,(\\text{I}_3)^-$, and $\\text{PbO}_2$ is a strong OXIDIZING agent (while $\\text{SnCl}_2$ reduces!).',
    trapScenario: 'Assertion–reason testing why $\\text{TlI}_3$ does not oxidize $\\text{I}^-$ back, or contrasting $\\text{PbCl}_2 > \\text{PbCl}_4$ vs $\\text{SnCl}_4 > \\text{SnCl}_2$.',
  },
  {
    id: 'trap-12',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Forgetting Self-Exclusion & $1s$ Special Coefficient in Slater $Z_{\\text{eff}}$',
    description: 'Counting all electrons including the observed electron itself inside $\\sigma$.',
    wrongAssumption: 'Using $0.35\\,n_{\\text{total}}$ on the valence shell or $0.35$ for a $1s$ test electron.',
    correctRule: 'Exclude the single electron being tested! Use $0.30$ for partner $1s$, $0.35/0.85/1.00$ for $ns/np$, and $0.35$ (same) $+ 1.00$ (ALL lower shells!) for $nd/nf$.',
    trapScenario: 'Calculating $Z_{\\text{eff}}$ on a $3d$ electron vs $4s$ electron in Sc/Fe/Zn.',
  },
  {
    id: 'trap-13',
    category: 'Periodic Trends',
    severity: 'critical',
    title: 'Ranking Group 13 Atomic Radius as $\\mathrm{Al < Ga}$ (or $\\mathrm{Zr \\ll Hf}$)',
    description: 'Ignoring poor nuclear shielding by filled $3d^{10}$ and $4f^{14}$ orbitals.',
    wrongAssumption: 'Assuming atomic radius always increases strictly down every main-group and transition column.',
    correctRule: 'ATOMIC radii follow $\\text{B} < \\text{Ga}\\,(135) < \\text{Al}\\,(143) < \\text{In} < \\text{Tl}$, and $4d \\approx 5d$ pairs satisfy $\\text{Zr} \\approx \\text{Hf}$! Note $M^{3+}$ ionic radius stays normal ($\\text{Al}^{3+} < \\text{Ga}^{3+}$).',
    trapScenario: 'Radius ordering MCQ mixing B, Al, Ga, In or comparing separation difficulty of Zr and Hf.',
  },
  {
    id: 'trap-14',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Placing Noble Gas Neon Smaller Than Fluorine in Atomic Radius Lists',
    description: 'Applying left-to-right shrinkage straight through Group 18.',
    wrongAssumption: 'Concluding $r(\\text{Ne}) < r(\\text{F})$ from increasing $Z_{\\text{eff}}$.',
    correctRule: 'Noble gases report large non-bonded van der Waals radii ($r_{\\text{vdW}}(\\text{Ne}) \\approx 154\\text{ pm}$), far larger than covalent Fluorine ($r_{\\text{cov}} \\approx 64\\text{ pm}$).',
    trapScenario: '"Which Period 2 element has the largest tabulated van der Waals / atomic radius?" -> Watch Ne vs Li!',
  },
  {
    id: 'trap-15',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Underrating Hydride Ion ($\\mathrm{H}^-$) Radius Relative to Halides',
    description: 'Placing Hydride smaller than Fluoride simply because Hydrogen sits in Period 1.',
    wrongAssumption: 'Assuming $\\text{H}^- < \\text{F}^- < \\text{Cl}^- < \\text{Br}^- < \\text{I}^-$.',
    correctRule: 'With $Z=1$ proton pulling $2$ electrons ($e/Z = 2.0$), Hydride swells to $208\\text{ pm}$: $\\text{F}^-\\,(133) < \\text{Cl}^-\\,(181) < \\text{Br}^-\\,(196) < \\text{H}^-\\,(208) < \\text{I}^-\\,(220)$!',
    trapScenario: 'Ranking anionic radii among $\\text{F}^-, \\text{Cl}^-, \\text{Br}^-, \\text{I}^-, \\text{H}^-$.',
  },
  {
    id: 'trap-16',
    category: 'Periodic Trends',
    severity: 'critical',
    title: 'Applying Period 2 $\\mathrm{N > O}$ Rule Blindly to Second Ionization ($\\mathrm{IE}_2$)',
    description: 'Using neutral-atom half-filled stability to compare $\\text{IE}_2$ of N and O.',
    wrongAssumption: 'Claiming $\\text{IE}_2(\\text{N}) > \\text{IE}_2(\\text{O})$ just like $\\text{IE}_1(\\text{N}) > \\text{IE}_1(\\text{O})$.',
    correctRule: '$\\mathrm{IE}_2$ removes an electron from $M^+$: $\\text{O}^+$ is half-filled $2p^3$ while $\\text{N}^+$ is $2p^2$ -> therefore $\\text{IE}_2(\\text{O}) = 3388 > \\text{IE}_2(\\text{N}) = 2856\\text{ kJ/mol}$! Also $\\text{IE}_2(\\text{B}) > \\text{IE}_2(\\text{C})$ and $\\text{Li}^+$ peaks.',
    trapScenario: 'Multi-part IAT MCQ pairing $\\text{IE}_1(\\text{O} < \\text{N})$ with $\\text{IE}_2(\\text{O} > \\text{N})$.',
  },
  {
    id: 'trap-17',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Monotonic Group 13 $\\mathrm{IE}_1$ Mistake ($\\mathrm{Tl}$ & $\\mathrm{Ga}$ Bumps)',
    description: 'Expecting $\\mathrm{IE}_1$ to decline steadily down Group 13 from Boron to Thallium.',
    wrongAssumption: 'Ordering Group 13 $\\text{IE}_1$ as $\\text{B} > \\text{Al} > \\text{Ga} > \\text{In} > \\text{Tl}$.',
    correctRule: 'True IUPAC/NIST order is $\\text{B}\\,(801) > \\text{Tl}\\,(589) > \\text{Ga}\\,(579) > \\text{Al}\\,(578) > \\text{In}\\,(558)\\text{ kJ/mol}$ due to weak $3d$ and $4f$ shielding raising Ga and especially Tl!',
    trapScenario: 'Asking specifically for minimum ($\\text{In}$!) or maximum heavier metal ($\\text{Tl}$ beats Al, Ga, In!) in Group 13 $\\text{IE}_1$.',
  },
  {
    id: 'trap-18',
    category: 'Periodic Trends',
    severity: 'critical',
    title: 'Saying Fluorine > Chlorine or Oxygen > Sulfur in Electron Gain Magnitude',
    description: 'Confusing electronegativity (F > O > Cl) with gas-phase electron gain enthalpy.',
    wrongAssumption: 'Ranking $|\\Delta_{eg}H_1|$ as $\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$ and $\\text{O} > \\text{S} > \\text{Se} > \\text{Te}$.',
    correctRule: 'Severe crowding in tiny $2p$ orbitals penalizes F and O: $\\text{Cl}\\,(-349) > \\text{F}\\,(-328) > \\text{Br} > \\text{I}$, and in Group 16 Oxygen drops DEAD LAST: $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}\\,(-141)$!',
    trapScenario: 'Both Group 16 complete ranking and identifying Nitrogen ($+31\\text{ kJ/mol}$ endothermic!) are tested relentlessly.',
  },
  {
    id: 'trap-19',
    category: 'Periodic Trends',
    severity: 'critical',
    title: 'Believing $\\mathrm{O}^-(g) + e^- \\to \\mathrm{O}^{2-}(g)$ Is Exothermic',
    description: 'Using noble-gas octet formation ($\\text{O}^{2-}$ matches Neon) to assume $\\Delta_{eg}H_2 < 0$.',
    wrongAssumption: 'Thinking energy is released upon adding a second electron to $\\text{O}^-$ or $\\text{S}^-$.',
    correctRule: 'Adding a negative electron to an already negative anion faces intense electrostatic repulsion -> $\\Delta_{eg}H_2$ is STRICTLY POSITIVE ($+780\\text{ kJ/mol}$ for O; overall $\\text{O} \\to \\text{O}^{2-}$ is $+639\\text{ kJ/mol}$ endothermic)!',
    trapScenario: 'Asking the sign of $\\Delta H$ for $\\text{O}(g) + 2e^- \\to \\text{O}^{2-}(g)$ vs solid MgO formation (saved by lattice energy!).',
  },
  {
    id: 'trap-20',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Thinking Hybridization Leaves Carbon Below Nitrogen Always',
    description: 'Using constant atomic Pauling EN ($\\text{C} = 2.55, \\text{N} = 3.04$) for hybridized organic centers.',
    wrongAssumption: 'Placing all carbon hybridizations below $sp^3$ Nitrogen.',
    correctRule: 'EN scales strongly with fractional $s$-character: $\\text{C}(sp\\text{, } 3.25) > \\text{N}(sp^3\\text{, } 3.04) > \\text{C}(sp^2\\text{, } 2.75) > \\text{C}(sp^3\\text{, } 2.50)$, explaining terminal alkyne C–H acidity.',
    trapScenario: 'Comparing $\\chi$ order among ethane, ethene, ethyne carbons and ammonia nitrogen.',
  },
  {
    id: 'trap-21',
    category: 's, p, d, f Blocks',
    severity: 'high',
    title: 'Writing $[\\mathrm{BF}_6]^{3-}$ or $\\mathrm{NF}_5$ Analogs Beyond Covalency 4',
    description: 'Extending Period 3 hypervalent complexes ([AlF6]3-, PF5, SF6) upward to Boron, Nitrogen, or Oxygen.',
    wrongAssumption: 'Equating maximum formal oxidation number ($+5$ in HNO3) with 5 covalent single bonds.',
    correctRule: 'Period 2 atoms possess only four valence orbitals ($2s + 2p_{x,y,z}$) and ZERO $2d$ orbitals -> maximum covalency = 4 ($\\text{BF}_4^-,\\; \\text{NH}_4^+,\\; \\text{NO}_3^-$ OK; $\\text{BF}_6^{3-},\\; \\text{NF}_5$ impossible!).',
    trapScenario: '"Which ion/molecule does NOT exist?" among $[\\text{BF}_6]^{3-}, [\\text{AlF}_6]^{3-}, [\\text{SiF}_6]^{2-}, \\text{PF}_5$.',
  },
  {
    id: 'trap-22',
    category: 'Periodic Trends',
    severity: 'critical',
    title: 'Naming $\\mathrm{Cs}$ Top Aqueous Reducer & $\\mathrm{Cl}_2$ Top Oxidizer',
    description: 'Applying gas-phase $\\text{IE}_1$ (Cs lowest) and $|\\Delta_{eg}H_1|$ (Cl highest) directly to aqueous electrode potentials.',
    wrongAssumption: 'Thinking Cs beats Li as an aqueous reducer and $\\text{Cl}_2$ beats $\\text{F}_2$ in water.',
    correctRule: 'Extreme exothermic hydration enthalpy of tiny $\\text{Li}^+$ ($-520\\text{ kJ/mol}$) makes Lithium ($-3.04\\text{ V}$) the strongest aqueous reducer, while low F–F BDE + high $\\text{F}^-$ hydration make $\\text{F}_2$ ($+2.87\\text{ V}$) the strongest oxidizer!',
    trapScenario: 'Contrasting gas-phase reducing power (Cs > Rb > K > Na > Li) vs aqueous reducing power (Li > Cs ≈ Rb > K > Na).',
  },
  {
    id: 'trap-23',
    category: 'Periodic Trends',
    severity: 'medium',
    title: 'Expecting $\\mathrm{Li}^+$ to Travel Fastest in Aqueous Electrolytes',
    description: 'Using bare ionic crystal size ($\\text{Li}^+ < \\text{Cs}^+$) to rank ionic conductance in water.',
    wrongAssumption: 'Smallest bare radius $\\implies$ highest aqueous speed.',
    correctRule: 'Tiny $\\text{Li}^+$ pulls the largest hydration shell of water dipoles, making $[\\text{Li(aq)}]^+$ the BULKIEST and SLOWEST hydrated ion while $\\text{Cs}^+(\\text{aq})$ moves fastest!',
    trapScenario: 'Ranking molar ionic conductivity $\\Lambda_m^\\circ$ across $\\text{LiCl}, \\text{NaCl}, \\text{KCl}, \\text{CsCl}$.',
  },
  {
    id: 'trap-24',
    category: 'Periodic Trends',
    severity: 'high',
    title: 'Classifying Neutral Oxides ($\\mathrm{CO, NO, N_2O}$) as Acidic or High-$Z$ Metal Oxides ($\\mathrm{Mn_2O_7}$) as Basic',
    description: 'Using oversimplified "all nonmetal oxides = acidic, all metal oxides = basic" heuristics.',
    wrongAssumption: 'Labeling NO acidic, $\\text{CrO}_3$ basic, and overlooking ZnO/PbO amphoteric behavior.',
    correctRule: '$\\text{CO, NO, N}_2\\text{O}$ are NEUTRAL; BeO, Al$_2$O$_3$, ZnO, Ga$_2$O$_3$, SnO/SnO$_2$, PbO/PbO$_2$, Cr$_2$O$_3$ are AMPHOTERIC; high-oxidation metal oxides CrO$_3$ (+6) and Mn$_2$O$_7$ (+7) are STRONGLY ACIDIC!',
    trapScenario: 'Counting exact number of amphoteric and neutral oxides in a mixed 8-oxide list.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Döbereiner Triad Verification vs. Halogen Counter-Example',
    module: 'Genesis of Periodic Classification',
    given: String.raw`\text{Trio A: } \mathrm{Ca}(40),\,\mathrm{Sr}(88),\,\mathrm{Ba}(137); \qquad \text{Trio B: } \mathrm{F}(19),\,\mathrm{Cl}(35.5),\,\mathrm{Br}(80)`,
    formula: String.raw`A_{\text{mid,pred}} = \frac{A_1 + A_3}{2}`,
    calculation: String.raw`\text{Trio A: } \frac{40 + 137}{2} = 88.5\,\mathrm{u} \approx 88\,\mathrm{u} \; (\text{Match!}); \qquad \text{Trio B: } \frac{19 + 80}{2} = 49.5\,\mathrm{u} \neq 35.5\,\mathrm{u} \; (\text{Fails})`,
    result: 'Ca–Sr–Ba Pass (88.5 vs 88) | F–Cl–Br Fail (49.5 vs 35.5)',
    unit: 'u',
    keyTakeaway: 'Arithmetic mass average within ~1 u confirms Ca–Sr–Ba and Cl–Br–I while disqualifying F–Cl–Br immediately.',
  },
  {
    id: 'test-02',
    title: 'Mendeleev Equivalent-Mass Correction for Beryllium',
    module: 'Genesis of Periodic Classification',
    given: String.raw`E_{\text{eq}}(\mathrm{Be}) = 4.5\,\mathrm{g\,eq^{-1}}, \quad \text{Original assumed } v = 3 \text{ vs Corrected Group II } v = 2`,
    formula: String.raw`A_{\text{atomic}} = E_{\text{eq}} \times v`,
    calculation: String.raw`A_{\text{old}} = 4.5 \times 3 = 13.5\,\mathrm{u}\;(\text{clashes between C }12\text{ and N }14); \quad A_{\text{new}} = 4.5 \times 2 = 9.0\,\mathrm{u}\;(\text{fits cleanly between Li }7\text{ and B }11)`,
    result: 'A_Be = 9.0 u (Valency = 2, Group II)',
    unit: 'u',
    keyTakeaway: 'Reassigning Be valency from 3 to 2 anchored Beryllium neatly at 9.0 u between Lithium and Boron.',
  },
  {
    id: 'test-03',
    title: 'Moseley $K_\\alpha$ X-Ray Frequency Atomic Number Solver',
    module: 'Modern Periodic Law & Present Form',
    given: String.raw`Z_1 = 13\;(\mathrm{Al}), \quad \lambda_{\alpha 2} = \frac{\lambda_{\alpha 1}}{4} \implies \nu_2 = 4\nu_1, \quad b = 1\;(K_\alpha)`,
    formula: String.raw`\sqrt{\nu} = a(Z - 1) \implies \frac{Z_2 - 1}{Z_1 - 1} = \sqrt{\frac{\nu_2}{\nu_1}}`,
    calculation: String.raw`\frac{Z_2 - 1}{13 - 1} = \sqrt{4} = 2 \implies Z_2 - 1 = 24 \implies Z_2 = 25\;(\text{Manganese, Mn})`,
    result: 'Z = 25 (Mn)',
    unit: 'Atomic Number',
    keyTakeaway: 'Quadrupling Kα frequency doubles (Z − 1) rather than doubling Z or ν linearly.',
  },
  {
    id: 'test-04',
    title: 'IUPAC Naming & Fast Periodic Location for $Z = 115$ and $Z = 120$',
    module: 'Modern Periodic Law & Present Form',
    given: String.raw`Z = 115 \; (\text{Moscovium, Mc}); \qquad Z = 120 \; (\text{Undiscovered Alkaline Earth})`,
    formula: String.raw`\text{Group} = 18 - (Z_{\text{next}} - Z), \qquad Z_{\text{next}}(P7) = 118`,
    calculation: String.raw`Z=115: \text{1(un)-1(un)-5(pent)+ium} = \text{Ununpentium (Uup)}, \quad \text{Grp} = 18-(118-115)=15\;(\text{P7 } p\text{-block}); \quad Z=120 = \text{Unbinilium (Ubn)},\; 120-118=2\;(\text{P8, Grp 2 }s\text{-block})`,
    result: '115: Uup (P7 G15 p) | 120: Ubn (P8 G2 s)',
    unit: 'Periodic Coordinates',
    keyTakeaway: 'Subtracting from 118 gives superheavy Group instantly, and digits translate cleanly into Uup/Ubn.',
  },
  {
    id: 'test-05',
    title: 'Extrapolated Hypothetical 8th Period Length & Closing Noble Gas',
    module: 'Modern Periodic Law & Present Form',
    given: String.raw`\text{Period } n = 8, \quad \text{Subshells filling: } 8s,\,5g,\,6f,\,7d,\,8p, \quad Z_{\text{prev}} = 118`,
    formula: String.raw`N_{\text{period}}(n) = 2\left\lfloor \frac{n+2}{2} \right\rfloor^2 = \sum 2(2l+1)`,
    calculation: String.raw`N_{\text{period}}(8) = 2\left(\frac{8+2}{2}\right)^2 = 2(5)^2 = 50 = 2(s) + 18(g) + 14(f) + 10(d) + 6(p) \implies Z_{\text{next}}(P8) = 118 + 50 = 168`,
    result: '50 Elements in Period 8 (Ends at Z = 168)',
    unit: 'Elements',
    keyTakeaway: 'Period 8 accommodates the first g-block (18 columns), totaling 50 elements closing at Z = 168.',
  },
  {
    id: 'test-06',
    title: 'Aufbau Exchange Pairs & Cation Spin-Only Magnetic Moments ($\\mathrm{Fe}^{2+}, \\mathrm{Fe}^{3+}, \\mathrm{Cr}^+$)',
    module: 'Electronic Configurations & Table',
    given: String.raw`\mathrm{Fe}\,(26): [\text{Ar}]\,3d^6 4s^2; \qquad \mathrm{Cr}\,(24): [\text{Ar}]\,3d^5 4s^1 \;\text{vs naive } 3d^4 4s^2`,
    formula: String.raw`K_{\text{ex}} = \frac{N_\uparrow(N_\uparrow - 1)}{2}, \qquad \mu = \sqrt{n(n+2)}\;\mathrm{BM}`,
    calculation: String.raw`K_{\text{ex}}(d^5) = \frac{5(4)}{2} = 10 > K_{\text{ex}}(d^4) = 6; \quad \mathrm{Fe}^{2+}(3d^6, n=4): \mu = \sqrt{24} = 4.90\,\mathrm{BM}; \quad \mathrm{Fe}^{3+}(3d^5, n=5): \mu = \sqrt{35} = 5.92\,\mathrm{BM}`,
    result: 'd⁵ gives 10 exchanges | Fe²⁺ = 4.90 BM | Fe³⁺ = 5.92 BM',
    unit: 'Pairs / BM',
    keyTakeaway: 'Parallel spin exchange jumps from 6 to 10 in d5, and stripping 4s2 before 3d separates Fe²⁺ (d⁶, n=4) cleanly from Fe³⁺ (d⁵, n=5).',
  },
  {
    id: 'test-07',
    title: 'Reverse Configuration Audit for Palladium ($Z = 46$) & Cobalt(II) Ion',
    module: 'Types of Elements (s/p/d/f)',
    given: String.raw`\text{Atom A: } [\text{Kr}]\,4d^{10}\,5s^0; \qquad \text{Ion B: } \mathrm{Co}^{2+} \; (Z=27)`,
    formula: String.raw`\text{Grp}_d = n_{(n-1)d} + n_{ns}, \qquad \mu = \sqrt{n(n+2)}`,
    calculation: String.raw`\text{A: } Z = 36+10 = 46\;(\mathrm{Pd}),\; \text{P5},\; \text{Grp } 10+0=10,\; d\text{-block},\; n=0\;(\text{diamag}); \quad \mathrm{Co}\,(3d^7 4s^2) \xrightarrow{-2e^-} \mathrm{Co}^{2+}\,(3d^7, n=3) \implies \mu = \sqrt{15} = 3.87\,\mathrm{BM}`,
    result: 'Pd: P5 G10 (0 unpaired) | Co²⁺: 3d⁷ (3.87 BM)',
    unit: 'Group / BM',
    keyTakeaway: 'Pd is diamagnetic with an empty 5s shell (n_d + n_s = 10), while Co²⁺ retains 3d⁷ after losing 4s².',
  },
  {
    id: 'test-08',
    title: 'Slater Effective Nuclear Charge ($Z_{\\text{eff}}$) in Nitrogen vs. Zinc $3d$',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{N}\,(Z=7): 1s^2\,(2s^2 2p^3); \qquad \mathrm{Zn}\,(Z=30): 1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2`,
    formula: String.raw`Z_{\text{eff}} = Z - \sigma`,
    calculation: String.raw`\mathrm{N}(2p): \sigma = 4(0.35) + 2(0.85) = 3.10 \implies Z_{\text{eff}} = 7 - 3.10 = 3.90; \quad \mathrm{Zn}(3d): \sigma = 9(0.35) + 18(1.00) = 21.15 \implies Z_{\text{eff}} = 30 - 21.15 = 8.85`,
    result: 'N(2p): Z_eff = 3.90 | Zn(3d): Z_eff = 8.85',
    unit: 'e',
    keyTakeaway: 'Note 4s2 contributes 0.00 to Zn 3d shielding, whereas for Zn 4s test e-, σ(n-1) uses 0.85 across 18 electrons (3s3p3d)!',
  },
  {
    id: 'test-09',
    title: 'Slater Screening Proof of $d$-Contraction in Gallium ($\\mathrm{Ga} < \\mathrm{Al}$)',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{Al}\,(Z=13): (1s^2)(2s^2 2p^6)(3s^2 3p^1); \qquad \mathrm{Ga}\,(Z=31): \dots(3s^2 3p^6)(3d^{10})(4s^2 4p^1)`,
    formula: String.raw`\sigma_{ns,np} = 0.35\,n_{\text{same}} + 0.85\,n_{n-1} + 1.00\,n_{\le n-2}`,
    calculation: String.raw`\mathrm{Al}: \sigma = 2(0.35)+8(0.85)+2(1.00)=9.50 \implies Z_{\text{eff}}=3.50; \quad \mathrm{Ga}: \sigma = 2(0.35)+18(0.85)+10(1.00)=26.00 \implies Z_{\text{eff}} = 31 - 26.00 = 5.00 \gg 3.50`,
    result: 'Z_eff: Ga (5.00) >> Al (3.50) -> r(Ga 135 pm) < r(Al 143 pm)',
    unit: 'e / pm',
    keyTakeaway: 'Adding 10 protons along with 10 imperfectly shielding 3d electrons jumps Z_eff from 3.50 to 5.00, pulling Ga slightly smaller than Al!',
  },
  {
    id: 'test-10',
    title: 'Isoelectronic Radius Ladder ($10e^-$) & Hydride ($\\mathrm{H}^-$) Anomaly',
    module: 'Periodic Trends in Properties',
    given: String.raw`10e^- \text{ set: } \mathrm{N}^{3-}(7),\,\mathrm{O}^{2-}(8),\,\mathrm{F}^-(9),\,\mathrm{Na}^+(11),\,\mathrm{Mg}^{2+}(12),\,\mathrm{Al}^{3+}(13); \quad \mathrm{H}^-(1, 2e^-)`,
    formula: String.raw`r_{\text{iso}} \propto \frac{1}{Z}, \qquad \frac{e}{Z}(\mathrm{H}^-) = 2.00`,
    calculation: String.raw`10e^-: r(7) > r(8) > r(9) > r(11) > r(12) > r(13); \qquad r(\mathrm{H}^-) = 208\,\mathrm{pm} \text{ lies strictly between } r(\mathrm{Br}^-)=196 \text{ and } r(\mathrm{I}^-)=220\,\mathrm{pm}`,
    result: 'N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺ | Br⁻ < H⁻ < I⁻',
    unit: 'pm',
    keyTakeaway: 'Nuclear charge Z dominates monotonically within fixed electron counts, while e/Z = 2 swells H⁻ larger than Br⁻.',
  },
  {
    id: 'test-11',
    title: 'Successive Ionization Jump Diagnostic for Unknown Metal $X$',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{IE}_1 = 738,\quad \mathrm{IE}_2 = 1451,\quad \mathrm{IE}_3 = 7733,\quad \mathrm{IE}_4 = 10543\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`\text{Valence } k = \arg\max_k \left(\frac{\mathrm{IE}_{k+1}}{\mathrm{IE}_k}\right)`,
    calculation: String.raw`\frac{\mathrm{IE}_2}{\mathrm{IE}_1} = \frac{1451}{738} = 1.97; \qquad \frac{\mathrm{IE}_3}{\mathrm{IE}_2} = \frac{7733}{1451} = 5.33\;(\text{CORE LEAP!}); \qquad \frac{\mathrm{IE}_4}{\mathrm{IE}_3} = 1.36`,
    result: 'k = 2 Valence e⁻ -> Group 2 (Mg) | Oxide XO',
    unit: 'Ratio / Formula',
    keyTakeaway: 'A 5.3x jump immediately after IE2 proves the 3rd electron broke a filled noble-gas core, locking Element X in Group 2.',
  },
  {
    id: 'test-12',
    title: 'Period 2 Second Ionization Shift ($\\mathrm{IE}_2$ of Nitrogen vs. Oxygen)',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{N}\,(2p^3) \text{ vs } \mathrm{O}\,(2p^4) \quad \text{after first electron loss } (\mathrm{N}^+ \text{ vs } \mathrm{O}^+)`,
    formula: String.raw`\mathrm{IE}_2(X) = \mathrm{IE}_1(X^+)`,
    calculation: String.raw`\mathrm{N}^+: [\text{He}]\,2s^2\,2p^2\;(\text{non-symmetric}) \implies 2856\,\mathrm{kJ/mol}; \qquad \mathrm{O}^+: [\text{He}]\,2s^2\,2p^3\;(\text{half-filled!}) \implies 3388\,\mathrm{kJ/mol} > \mathrm{N}^+`,
    result: 'IE₂(O) = 3388 > IE₂(N) = 2856 kJ/mol',
    unit: 'kJ mol⁻¹',
    keyTakeaway: 'While neutral N beats O in IE1, O+ possesses the stable half-filled 2p³ configuration, making IE₂(O) > IE₂(N)!',
  },
  {
    id: 'test-13',
    title: 'Molar Conversion & Longest Ionizing Wavelength for Caesium',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{IE}_1(\mathrm{Cs}) = 376\,\mathrm{kJ\,mol^{-1}}, \qquad 1\,\mathrm{eV/atom} = 96.485\,\mathrm{kJ\,mol^{-1}}, \qquad h c = 1240\,\mathrm{eV\,nm}`,
    formula: String.raw`\mathrm{IE}_{\text{atom}}(\mathrm{eV}) = \frac{\mathrm{IE}_{\text{mol}}}{96.485}, \qquad \lambda_{\max}(\mathrm{nm}) = \frac{1240}{\mathrm{IE}_{\text{atom}}}`,
    calculation: String.raw`\mathrm{IE}_{\text{atom}} = \frac{376}{96.485} = 3.897\,\mathrm{eV}; \qquad \lambda_{\max} = \frac{1240}{3.897} \approx 318\,\mathrm{nm}\;(\text{near UV, smallest alkali metal threshold!})`,
    result: '3.90 eV/atom | λ_max = 318 nm',
    unit: 'eV / nm',
    keyTakeaway: 'Dividing kJ/mol by 96.485 instantly bridges thermochemical tables to atomic spectroscopy wavelengths.',
  },
  {
    id: 'test-14',
    title: 'Thermochemical Net Enthalpy of Gas-Phase Oxide Anion ($\\mathrm{O} \\to \\mathrm{O}^{2-}$)',
    module: 'Periodic Trends in Properties',
    given: String.raw`\Delta_{eg}H_1(\mathrm{O}) = -141\,\mathrm{kJ\,mol^{-1}}, \qquad \Delta_{eg}H_2(\mathrm{O}^-) = +780\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`\Delta H_{\text{total}} = \Delta_{eg}H_1 + \Delta_{eg}H_2`,
    calculation: String.raw`\Delta H(\mathrm{O}(g)+2e^- \to \mathrm{O}^{2-}(g)) = -141 + 780 = +639\,\mathrm{kJ\,mol^{-1}} \; (> 0 \text{ ENDOTHERMIC})`,
    result: '+639 kJ mol⁻¹ (Endothermic)',
    unit: 'kJ mol⁻¹',
    keyTakeaway: 'Formation of O²⁻ is strongly unfavorable in gas phase; solid ionic oxides form ONLY because crystal lattice energy pays back the +639 kJ/mol cost.',
  },
  {
    id: 'test-15',
    title: 'Mulliken to Pauling Electronegativity Bridge for Chlorine',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{IE}_1(\mathrm{Cl}) = 1251\,\mathrm{kJ\,mol^{-1}}\;(12.97\,\mathrm{eV}), \qquad \mathrm{EA}_1(\mathrm{Cl}) = 349\,\mathrm{kJ\,mol^{-1}}\;(3.61\,\mathrm{eV})`,
    formula: String.raw`\chi_P = \frac{\mathrm{IE} + \mathrm{EA}}{5.6}\;(\text{eV}) = \frac{\mathrm{IE} + \mathrm{EA}}{540}\;(\mathrm{kJ\,mol^{-1}})`,
    calculation: String.raw`\text{eV path: } \frac{12.97 + 3.61}{5.6} = \frac{16.58}{5.6} = 2.96; \qquad \text{kJ/mol path: } \frac{1251 + 349}{540} = \frac{1600}{540} = 2.96 \;\; (\text{Pauling table } \approx 3.0\text{--}3.16)`,
    result: 'χ_M = 8.29 eV | χ_P ≈ 2.96 (~3.0)',
    unit: 'Pauling EN',
    keyTakeaway: 'Both 5.6 (eV) and 540 (kJ/mol) denominators yield consistent Mulliken-to-Pauling estimates (~3.0 for Cl).',
  },
  {
    id: 'test-16',
    title: "Pauling Bond-Energy Calculation of $\\chi_{\\mathrm{Cl}}$ from $\\mathrm{HCl}$",
    module: 'Periodic Trends in Properties',
    given: String.raw`E_{\mathrm{H-H}} = 436,\quad E_{\mathrm{Cl-Cl}} = 243,\quad E_{\mathrm{H-Cl}} = 431\,\mathrm{kJ\,mol^{-1}}, \quad \chi_{\mathrm{H}} = 2.20`,
    formula: String.raw`\Delta = E_{\mathrm{H-Cl}} - \frac{E_{\mathrm{H-H}} + E_{\mathrm{Cl-Cl}}}{2}, \qquad |\chi_{\mathrm{Cl}} - \chi_{\mathrm{H}}| = 0.102\sqrt{\Delta}`,
    calculation: String.raw`\Delta = 431 - \frac{436+243}{2} = 431 - 339.5 = 91.5\,\mathrm{kJ/mol} \implies \Delta\chi = 0.102\sqrt{91.5} = 0.976 \implies \chi_{\mathrm{Cl}} = 2.20 + 0.98 = 3.18`,
    result: 'Δχ = 0.98 | χ_Cl = 3.18 (NIST: 3.16)',
    unit: 'Pauling EN',
    keyTakeaway: 'Excess bond enthalpy Δ above covalent average directly yields the modern Pauling electronegativity of Chlorine (3.16–3.18).',
  },
  {
    id: 'test-17',
    title: 'Allred–Rochow Electrostatic Electronegativity of Silicon',
    module: 'Periodic Trends in Properties',
    given: String.raw`\mathrm{Si}\,(Z=14): (1s^2)(2s^2 2p^6)(3s^2 3p^2), \qquad r_{\text{cov}}(\mathrm{Si}) = 117\,\mathrm{pm} = 1.17\,\text{\AA}`,
    formula: String.raw`Z_{\text{eff}} = Z - \sigma, \qquad \chi_{AR} = \frac{0.359\,Z_{\text{eff}}}{r_{\text{cov}}^2\,(\text{\AA}^2)} + 0.744`,
    calculation: String.raw`\sigma = 3(0.35)+8(0.85)+2(1.00) = 9.85 \implies Z_{\text{eff}} = 4.15; \quad \chi_{AR} = \frac{0.359 \times 4.15}{(1.17)^2} + 0.744 = \frac{1.490}{1.369} + 0.744 = 1.83`,
    result: 'Z_eff = 4.15 | χ_AR(Si) = 1.83 (Pauling ~1.90)',
    unit: 'Allred–Rochow',
    keyTakeaway: 'Always convert covalent radius into Angstroms before squaring in the Allred–Rochow electrostatic denominator.',
  },
  {
    id: 'test-18',
    title: 'Hannay–Smyth % Ionic Character across $\\mathrm{HCl}$, $\\mathrm{HF}$ & $\\mathrm{NaCl}$',
    module: 'Periodic Trends in Properties',
    given: String.raw`\Delta\chi(\mathrm{HCl}) = 0.96, \qquad \Delta\chi(\mathrm{HF}) = 1.78, \qquad \Delta\chi(\mathrm{NaCl}) = 2.23`,
    formula: String.raw`\%\,\text{Ionic} = 16\,|\Delta\chi| + 3.5\,(\Delta\chi)^2`,
    calculation: String.raw`\mathrm{HCl}: 16(0.96)+3.5(0.922)=18.6\%; \quad \mathrm{HF}: 16(1.78)+3.5(3.168)=39.6\%; \quad \mathrm{NaCl}: 16(2.23)+3.5(4.973)=53.1\%`,
    result: 'HCl: 18.6% | HF: 39.6% | NaCl: 53.1%',
    unit: '% Ionic',
    keyTakeaway: 'Under Hannay–Smyth, even HF stays ~40% ionic and the 50% ionic threshold occurs near Δχ = 2.12.',
  },
  {
    id: 'test-19',
    title: 'Ionic Potential ($\\phi = q/r$) Match for Diagonal $\\mathrm{Be}^{2+}$ & $\\mathrm{Al}^{3+}$',
    module: 'Periodic Trends in Properties',
    given: String.raw`r(\mathrm{Be}^{2+}) = 31\,\mathrm{pm}\;(0.31\,\text{\AA}), \qquad r(\mathrm{Al}^{3+}) = 50\,\mathrm{pm}\;(0.50\,\text{\AA})`,
    formula: String.raw`\phi = \frac{q}{r_{\text{ion}}\;(\text{\AA})}`,
    calculation: String.raw`\phi(\mathrm{Be}^{2+}) = \frac{2}{0.31} = 6.45\,e\,\text{\AA}^{-1} \approx \phi(\mathrm{Al}^{3+}) = \frac{3}{0.50} = 6.00\,e\,\text{\AA}^{-1} \;\; (\text{vs } \mathrm{Mg}^{2+} = 3.0)`,
    result: 'φ(Be²⁺) = 6.45 ≈ φ(Al³⁺) = 6.00 e/Å',
    unit: 'e Å⁻¹',
    keyTakeaway: 'Nearly identical ionic potential φ drives the shared amphoteric oxide chemistry and carbide hydrolysis of Be and Al.',
  },
  {
    id: 'test-20',
    title: 'Oxide Acid–Base Screening Across Period 3 & Amphoteric Reactivity',
    module: 'Periodic Trends in Properties',
    given: String.raw`\text{Test Set: } \mathrm{Na_2O,\; Al_2O_3,\; Cl_2O_7,\; CO,\; Mn_2O_7}`,
    formula: String.raw`\mathrm{Al_2O_3} + 6\mathrm{H}^+ \to 2\mathrm{Al}^{3+} + 3\mathrm{H_2O}; \qquad \mathrm{Al_2O_3} + 2\mathrm{OH}^- + 3\mathrm{H_2O} \to 2[\mathrm{Al(OH)_4}]^-`,
    calculation: String.raw`\mathrm{Na_2O} \text{ (Basic)} \to \mathrm{Al_2O_3} \text{ (Amphoteric)} \to \mathrm{Cl_2O_7} \text{ (Strongest Acidic: yields }\mathrm{2HClO_4}\text{)}; \quad \mathrm{CO} \text{ (Neutral)}; \quad \mathrm{Mn_2O_7} \text{ (Acidic +7 metal oxide)}`,
    result: '1 Basic | 1 Amphoteric | 1 Neutral | 2 Acidic',
    unit: 'Oxide Classes',
    keyTakeaway: 'Classify oxides via central oxidation state and metal/nonmetal position, remembering CO/NO/N₂O stay strictly neutral.',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Moseley',
  'Triads',
  'Octaves',
  'Lothar Meyer',
  'Eka-aluminium',
  'IUPAC Z>100',
  'Noble-Gas Anchor',
  'Period Length',
  'Pd 4d10',
  '4s before 3d',
  'Exchange Energy',
  'Group 12 Transition',
  'Spin Magnetic Moment',
  'Inert Pair',
  'Covalency = 4',
  'Slater Zeff',
  'Ga < Al',
  'Zr ≈ Hf',
  'Isoelectronic',
  'Hydride H-',
  'IE1 Period 2',
  'IE2 O > N',
  'Group 13 IE1',
  'Cl > F',
  'S > O',
  'Delta_egH2 > 0',
  'Mulliken',
  'Allred-Rochow',
  'Hannay-Smyth',
  'Amphoteric Oxides',
];
