// =======================================================================
// IISER SmartPrep -- Haloalkanes and Haloarenes (Ch 15)
// Premium Formula Vault Data Repository
// Chemistry . NCERT Class 12 Unit 6 (Ch 10/15) . IISER IAT / JEE Advanced Syllabus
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
    title: 'Halide Classification, Carbon Hybridisation & IUPAC Nomenclature',
    shortTitle: 'Class & Naming',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Nature of C--X Bond, Dipole Anomalies & Physical Properties',
    shortTitle: 'C-X Bond & Trends',
    cardCount: 5,
    icon: 'Flame',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Preparations: Darzens, Finkelstein, Swarts, Sandmeyer & Balz-Schiemann',
    shortTitle: 'Syntheses & Routes',
    cardCount: 5,
    icon: 'Scale',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Nucleophilic Substitution (SN2 vs SN1), Solvents & Ambident Nucleophiles',
    shortTitle: 'SN1/SN2 & Ambident',
    cardCount: 5,
    icon: 'Zap',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Stereochemistry: Chirality, Polarimetry, Inversion, Retention & Racemisation',
    shortTitle: 'Optics & Stereo',
    cardCount: 5,
    icon: 'GitBranch',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Elimination (Zaitsev E2), Grignard Umpolung, Wurtz-Fittig & SNAr/EAS',
    shortTitle: 'E2, RMgX & Arenes',
    cardCount: 5,
    icon: 'Shield',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Polyhalogen Compounds: CH2Cl2, CHCl3 Phosgene, CHI3, CCl4, CFCs & DDT',
    shortTitle: 'Polyhalogens & DDT',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: CLASSIFICATION, HYBRIDISATION & IUPAC NOMENCLATURE
  // =====================================================================
  {
    id: 'hx-01',
    chapterId: 15,
    moduleId: 1,
    category: 'Classification',
    title: String.raw`Alkyl Halide Degree ($1^\circ, 2^\circ, 3^\circ$) & Neopentyl Exception`,
    latex: String.raw`\mathrm{RCH_2X}\;(1^\circ)\quad vs\quad \mathrm{R_2CHX}\;(2^\circ)\quad vs\quad \mathrm{R_3CX}\;(3^\circ);\qquad \mathrm{(CH_3)_3C-CH_2Cl}\;(1^\circ,\;S_N2\text{-inert})`,
    description:
      String.raw`Haloalkanes are classified as primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$) strictly by counting how many carbon atoms bond directly to the halogen-bearing $sp^3$ carbon, NOT by counting hydrogens elsewhere or $\beta$-branching.`,
    variables: [
      { symbol: String.raw`1^\circ\text{ alkyl}`, meaning: String.raw`Halogenated carbon bonded to $1$ carbon (e.g. $\mathrm{CH_3CH_2Cl}$, neopentyl chloride)`, unit: String.raw`sp^3` },
      { symbol: String.raw`2^\circ\text{ alkyl}`, meaning: String.raw`Halogenated carbon bonded to $2$ carbons (e.g. isopropyl bromide)`, unit: String.raw`sp^3` },
      { symbol: String.raw`3^\circ\text{ alkyl}`, meaning: String.raw`Halogenated carbon bonded to $3$ carbons (e.g. tert-butyl iodide)`, unit: String.raw`sp^3` },
      { symbol: String.raw`\beta\text{-shield}`, meaning: String.raw`Quaternary adjacent carbon in neopentyl chloride blocks backside attack`, unit: String.raw`S_N2\text{ dead}` },
    ],
    validity: [
      String.raw`Applies to saturated $sp^3$ monohaloalkanes ($\mathrm{C_nH_{2n+1}X}$).`,
      String.raw`Degree determines carbocation stability ($S_N1$) vs steric accessibility ($S_N2$), except when $\beta$-branching creates neopentyl hindrance.`,
    ],
    examApplication:
      String.raw`Instant classification of $\mathrm{(CH_3)_3CCH_2Cl}$ (1-chloro-2,2-dimethylpropane) as a $1^\circ$ alkyl halide that nonetheless shows near-zero $S_N2$ rate ($\sim 10^{-5}$ relative to $\mathrm{CH_3CH_2Cl}$).`,
    iiserTips:
      String.raw`In IISER IAT structural problems, count carbons attached to $\mathrm{C_\alpha}$; never label neopentyl chloride as $3^\circ$ just because a tert-butyl group sits one bond away.`,
    commonTrap:
      String.raw`Confusing neopentyl chloride ($1^\circ$, $\mathrm{C_5H_{11}Cl}$) with tert-pentyl chloride ($\mathrm{CH_3CH_2C(Cl)(CH_3)_2}$, $3^\circ$) or expecting neopentyl bromide to displace rapidly via $S_N2$.`,
    crossRefs: ['hx-02', 'hx-16', 'hx-17'],
    isHighYield: true,
  },
  {
    id: 'hx-02',
    chapterId: 15,
    moduleId: 1,
    category: 'Classification',
    title: String.raw`Allylic & Benzylic ($sp^3$) vs Vinylic & Aryl ($sp^2$) C--X Systems`,
    latex: String.raw`\underbrace{\mathrm{C=C-CH_2-X}}_{\text{Allylic } (sp^3)},\;\underbrace{\mathrm{Ar-CH_2-X}}_{\text{Benzylic } (sp^3)}\quad \text{(Fast }S_N1/S_N2\text{)}\qquad vs\qquad \underbrace{\mathrm{C=CH-X}}_{\text{Vinylic } (sp^2)},\;\underbrace{\mathrm{Ar-X}}_{\text{Aryl } (sp^2)}\quad \text{(Inert)}`,
    description:
      String.raw`Allylic and benzylic halides bond $\mathrm{X}$ to an $sp^3$ carbon next to a $\pi$ system, making them exceptionally reactive; vinylic and aryl halides bond $\mathrm{X}$ directly to an $sp^2$ carbon with partial double-bond resonance, making mild $S_N$ impossible.`,
    variables: [
      { symbol: String.raw`sp^3\text{ conjugated}`, meaning: String.raw`Allylic ($\mathrm{CH_2=CH-CH_2X}$) and benzylic ($\mathrm{PhCH_2X}$)`, unit: String.raw`\text{Ultra-fast } S_N` },
      { symbol: String.raw`sp^2\text{ vinylic/aryl}`, meaning: String.raw`$\mathrm{CH_2=CH-X}$ and $\mathrm{C_6H_5-X}$`, unit: String.raw`\text{Mild } S_N\text{ dead}` },
      { symbol: String.raw`\text{AgNO}_3\text{ test}`, meaning: String.raw`Benzyl/allyl halides give immediate $\mathrm{AgX}\downarrow$; $\mathrm{PhCl}$ gives none`, unit: String.raw`\text{Precipitate}` },
    ],
    validity: [
      String.raw`3-bromocyclohex-1-ene is a $2^\circ$ allylic halide ($sp^3$ C-3 next to $\mathrm{C1=C2}$).`,
      String.raw`1-chloro-1-phenylethane ($\mathrm{PhCH(Cl)CH_3}$) is a $2^\circ$ benzylic halide, NOT aryl.`,
    ],
    examApplication:
      String.raw`Distinguishing $\mathrm{PhCH_2Cl}$ (warm alcoholic $\mathrm{AgNO_3}$ gives white $\mathrm{AgCl}\downarrow$ immediately) from $\mathrm{o}$-chlorotoluene (aryl $\mathrm{C-Cl}$, zero precipitate).`,
    iiserTips:
      String.raw`Notice the hybridisation test: $33.3\%$ $s$-character on $sp^2$ carbon shrinks bond length ($\mathrm{Ph-Cl}$ $169\text{ pm}$ vs $\mathrm{R-Cl}$ $178\text{ pm}$) and locks $+R$ lone pairs.`,
    commonTrap:
      String.raw`Mislabeling chlorotoluene ($p\text{-ClC}_6\mathrm{H}_4\mathrm{CH}_3$) as benzylic, or allyl bromide ($\mathrm{CH_2=CHCH_2Br}$) as vinylic.`,
    crossRefs: ['hx-01', 'hx-06', 'hx-18', 'hx-29'],
    isHighYield: true,
  },
  {
    id: 'hx-03',
    chapterId: 15,
    moduleId: 1,
    category: 'Nomenclature',
    title: String.raw`Geminal vs Vicinal Dihalides & Trivial Naming`,
    latex: String.raw`\underbrace{\mathrm{CH_3-CHX_2}}_{\text{Geminal (1,1): Alkylidene}}\qquad vs\qquad \underbrace{\mathrm{XCH_2-CH_2X}}_{\text{Vicinal (1,2): Alkylene}}`,
    description:
      String.raw`Dihalides with both halogens on the exact same carbon atom are geminal dihalides (common class name: alkylidene dihalides), whereas those on two adjacent carbons are vicinal dihalides (common class name: alkylene dihalides).`,
    variables: [
      { symbol: String.raw`\mathrm{CH_3CHCl_2}`, meaning: String.raw`Ethylidene chloride (IUPAC: 1,1-dichloroethane)`, unit: String.raw`\text{Geminal}` },
      { symbol: String.raw`\mathrm{ClCH_2CH_2Cl}`, meaning: String.raw`Ethylene dichloride (IUPAC: 1,2-dichloroethane)`, unit: String.raw`\text{Vicinal}` },
      { symbol: String.raw`\mathrm{Zn/}\Delta`, meaning: String.raw`Both vicinal and geminal dihalides undergo reductive dehalogenation`, unit: String.raw`\text{Alkene/Alkyne}` },
    ],
    validity: [
      String.raw`Hydrolysis of terminal gem-dihalide ($\mathrm{RCHX_2}$ + $\mathrm{aq.\ KOH}$) yields an aldehyde; internal gem-dihalide yields a ketone.`,
      String.raw`Hydrolysis of vicinal dihalide ($\mathrm{ClCH_2CH_2Cl}$) yields a 1,2-diol (ethylene glycol).`,
    ],
    examApplication:
      String.raw`Translating trivial reagent names like "ethylidene dichloride + alc. KOH ($\mathrm{NaNH_2}$)" $\rightarrow$ ethyne, vs "ethylene dichloride + $\mathrm{Zn}$ dust" $\rightarrow$ ethene.`,
    iiserTips:
      String.raw`Mnemonic: Gem = Twin stars (Castor and Pollux) sitting on ONE carbon; Vic = Vicinity/Neighbours on ADJACENT carbons.`,
    commonTrap:
      String.raw`Writing $\mathrm{ClCH_2CH_2Cl}$ when a question specifies "ethylidene chloride" ($\mathrm{CH_3CHCl_2}$).`,
    crossRefs: ['hx-04', 'hx-12', 'hx-26'],
    isHighYield: true,
  },
  {
    id: 'hx-04',
    chapterId: 15,
    moduleId: 1,
    category: 'Nomenclature',
    title: String.raw`IUPAC Priority: Multiple Bonds Beat Halogens & Lowest Locant Set`,
    latex: String.raw`\text{Principal Chain Selection:}\quad \text{C=C / C}\equiv\text{C}\;>\;-\mathrm{R},\;-\mathrm{X},\;-\mathrm{NO_2}\qquad (\text{Alphabetical at tie})`,
    description:
      String.raw`In IUPAC rules, halogens are strictly prefixes (fluoro, chloro, bromo, iodo) with zero suffix priority. Carbon-carbon double and triple bonds automatically receive lower locants than halogen substituents.`,
    variables: [
      { symbol: String.raw`\mathrm{CH_2=CH-CH_2Br}`, meaning: String.raw`3-bromoprop-1-ene (NOT 1-bromoprop-2-ene)`, unit: String.raw`\text{Alkene priority}` },
      { symbol: String.raw`\mathrm{CH_3CH=C(Cl)CH_3}`, meaning: String.raw`2-chlorobut-2-ene`, unit: String.raw`\text{Symmetrical tie}` },
      { symbol: String.raw`1\text{-Br},2\text{-Cl}\text{ vs }1\text{-Cl},2\text{-Br}`, meaning: String.raw`When both ends give identical locant set $\{1,2\}$, alphabetical order assigns $1$ to bromo`, unit: String.raw`b < c` },
    ],
    validity: [
      String.raw`Polyhalo-alkane prefixes ignore multiplier prefixes (di, tri, tetra) when alphabetising: dibromo comes under 'b' before chloro ('c').`,
      String.raw`In cycloalkenes, the $\mathrm{C=C}$ carbons MUST be numbered $1$ and $2$ through the double bond.`,
    ],
    examApplication:
      String.raw`Correctly naming $\mathrm{BrCH_2CH=CHCH_2Cl}$ as 1-bromo-4-chlorobut-2-ene ($1,2,4$ vs $1,2,4$ tie resolved alphabetically in favour of bromo = C-1).`,
    iiserTips:
      String.raw`Test every candidate chain with NCERT intext benchmarks: $\mathrm{CH_3CH=CH-CH(Br)CH_3}$ is 4-bromopent-2-ene (double bond gets C-2 rather than C-3).`,
    commonTrap:
      String.raw`Numbering 4-chlorobut-1-ene backwards as 1-chlorobut-3-ene by giving halogen lower locant than the double bond.`,
    crossRefs: ['hx-03', 'hx-05'],
    isHighYield: true,
  },
  {
    id: 'hx-05',
    chapterId: 15,
    moduleId: 1,
    category: 'Nomenclature',
    title: String.raw`Haloarene Common vs IUPAC Prefixes & Degree of Unsaturation ($\mathrm{IHD}$)`,
    latex: String.raw`\mathrm{IHD} = C + 1 - \frac{H + X - N}{2};\qquad \text{Monosubstituted arenes:}\;o\text{- (1,2)},\;m\text{- (1,3)},\;p\text{- (1,4)}`,
    description:
      String.raw`Halogens are monovalent ($X = \mathrm{F, Cl, Br, I}$) and contribute equivalently to hydrogen in the Index of Hydrogen Deficiency ($\mathrm{IHD}$). Disubstituted benzene rings use $o/m/p$ trivially and numerical locants systematically.`,
    variables: [
      { symbol: String.raw`C, H, X, N`, meaning: String.raw`Atom counts in molecular formula ($\mathrm{O}$ and $\mathrm{S}$ ignored)`, unit: String.raw`\text{integers}` },
      { symbol: String.raw`s\text{-Tribromobenzene}`, meaning: String.raw`Symmetrical 1,3,5-tribromobenzene`, unit: String.raw`D_{3h}\text{ sym}` },
      { symbol: String.raw`\mathrm{PhCHCl_2}`, meaning: String.raw`Benzal chloride = (dichloromethyl)benzene`, unit: String.raw`\mathrm{IHD}=4` },
      { symbol: String.raw`\mathrm{PhCCl_3}`, meaning: String.raw`Benzotrichloride = (trichloromethyl)benzene`, unit: String.raw`\mathrm{IHD}=4` },
    ],
    validity: [
      String.raw`For benzene derivatives ($\mathrm{IHD} \ge 4$): 1 ring + 3 $\pi$-bonds = $4$.`,
      String.raw`A saturated monohaloalkane $\mathrm{C_nH_{2n+1}X}$ always yields $\mathrm{IHD} = 0$.`,
    ],
    examApplication:
      String.raw`Counting total structural isomers of $\mathrm{C_4H_9Br}$ ($4$ isomers: 1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane, 2-bromo-2-methylpropane) or $\mathrm{C_7H_7Cl}$ ($\mathrm{IHD}=4 \implies o/m/p$-chlorotoluene + benzyl chloride = $4$ isomers).`,
    iiserTips:
      String.raw`Remember benzyl ($\mathrm{PhCH_2-}$), benzal ($\mathrm{PhCH=}$), and benzo ($\mathrm{PhC\equiv}$) from NCERT haloarene side-chain chlorination.`,
    commonTrap:
      String.raw`Forgetting benzyl chloride ($\mathrm{PhCH_2Cl}$) when counting all aromatic isomers of formula $\mathrm{C_7H_7Cl}$.`,
    crossRefs: ['hx-04', 'hx-14', 'hx-29'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 2: C-X BOND NATURE, DIPOLE ANOMALIES & PHYSICAL PROPERTIES
  // =====================================================================
  {
    id: 'hx-06',
    chapterId: 15,
    moduleId: 2,
    category: 'C-X Bond Physics',
    title: String.raw`C--X Bond Length, Dissociation Enthalpy & Cleavage Order`,
    latex: String.raw`d(\mathrm{C-X}):\;139 < 178 < 193 < 214\text{ pm}\;(\mathrm{F < Cl < Br < I});\qquad \Delta H^\circ_{\mathrm{C-X}}:\;452 > 351 > 293 > 234\text{ kJ/mol}`,
    description:
      String.raw`Down Group 17 ($\mathrm{F} \rightarrow \mathrm{I}$), halogen atomic radius increases sharply so $\mathrm{C-X}$ bond length lengthens ($139 \rightarrow 214\text{ pm}$), orbital overlap weakens, bond enthalpy drops ($452 \rightarrow 234\text{ kJ/mol}$), and leaving-group reactivity climbs.`,
    variables: [
      { symbol: String.raw`d(\mathrm{C-X})`, meaning: String.raw`Equilibrium bond distance in $\mathrm{CH_3X}$`, unit: String.raw`\text{pm}` },
      { symbol: String.raw`\Delta H^\circ_{\mathrm{C-X}}`, meaning: String.raw`Homolytic/cleavage bond dissociation enthalpy`, unit: String.raw`\text{kJ mol}^{-1}` },
      { symbol: String.raw`\text{Rate order}`, meaning: String.raw`Leaving ease in BOTH $S_N1$, $S_N2$, and $E2$: $\mathrm{R-I > R-Br > R-Cl \gg R-F}$`, unit: String.raw`\text{Reactivity}` },
    ],
    validity: [
      String.raw`Applies across all $1^\circ$, $2^\circ$, and $3^\circ$ alkyl halides; aryl $\mathrm{C-Cl}$ drops to $169\text{ pm}$ due to $sp^2$ carbon plus $+R$ double-bond character.`,
    ],
    examApplication:
      String.raw`Explaining why $\mathrm{CH_3I}$ reacts orders of magnitude faster with $\mathrm{OH^-}$ or $\mathrm{AgNO_3}$ than $\mathrm{CH_3F}$ despite fluorine's higher electronegativity.`,
    iiserTips:
      String.raw`Bond breaking appears in the rate-determining transition state for both $S_N1$ and $S_N2$; therefore weaker $\mathrm{C-I}$ ($234\text{ kJ/mol}$) + softer polarisable $\mathrm{I^-}$ wins both pathways.`,
    commonTrap:
      String.raw`Predicting $\mathrm{R-F} > \mathrm{R-Cl}$ because $\mathrm{C^{\delta+}-F^{\delta-}}$ has higher electronegativity difference ($\Delta \chi = 1.5$).`,
    crossRefs: ['hx-07', 'hx-16', 'hx-17'],
    isHighYield: true,
  },
  {
    id: 'hx-07',
    chapterId: 15,
    moduleId: 2,
    category: 'C-X Bond Physics',
    title: String.raw`Dipole Moment ($\mu = q \cdot d$) Anomaly: $\mathrm{CH_3Cl} > \mathrm{CH_3F}$ & Haloarene $\mu$`,
    latex: String.raw`\mu(\mathrm{CH_3Cl}) = 1.860\text{ D} > \mu(\mathrm{CH_3F}) = 1.847\text{ D} > \mu(\mathrm{CH_3Br}) = 1.830\text{ D} > \mu(\mathrm{CH_3I}) = 1.636\text{ D}`,
    description:
      String.raw`Even though $\mathrm{F}$ is more electronegative than $\mathrm{Cl}$ (larger $q$), the $\mathrm{C-F}$ distance ($139\text{ pm}$) is much shorter than $\mathrm{C-Cl}$ ($178\text{ pm}$), so the product $\mu = q \times d$ peaks at chloromethane ($\mathrm{CH_3Cl}$).`,
    variables: [
      { symbol: String.raw`q`, meaning: String.raw`Partial charge separation on $\mathrm{C^{\delta+}-X^{\delta-}}$`, unit: String.raw`\text{C (or e)}` },
      { symbol: String.raw`d`, meaning: String.raw`$\mathrm{C-X}$ internuclear distance ($139$ vs $178\text{ pm}$)`, unit: String.raw`\text{pm}` },
      { symbol: String.raw`\mu(\mathrm{Ph-Cl})`, meaning: String.raw`Lower dipole moment of chlorobenzene vs cyclohexyl chloride ($\sim 2.2\text{ D}$)`, unit: String.raw`1.69\text{ D}` },
    ],
    validity: [
      String.raw`$1\text{ Debye} = 3.3356 \times 10^{-30}\text{ C m}$.`,
      String.raw`In chlorobenzene, $sp^2$ carbon withdraws more strongly than $sp^3$ AND $+R$ back-donation opposes $-I$, reducing $\mu(\mathrm{Ph-Cl})$ to $1.69\text{ D}$.`,
    ],
    examApplication:
      String.raw`Ranking $\mu$ of $\mathrm{CH_3Cl, CH_3F, CH_3Br, CH_3I}$ or chlorobenzene vs cyclohexyl chloride / $\mathrm{CH_2Cl_2, CHCl_3, CCl_4}$.`,
    iiserTips:
      String.raw`Polychloromethane dipole order is $\mathrm{CH_3Cl}\ (1.86\text{ D}) > \mathrm{CH_2Cl_2}\ (1.60\text{ D}) > \mathrm{CHCl_3}\ (1.03\text{ D}) > \mathrm{CCl_4}\ (0\text{ D})$ because vector cancellation increases with Cl count.`,
    commonTrap:
      String.raw`Assuming $\mu(\mathrm{CCl_4}) > \mu(\mathrm{CHCl_3})$ (tetrahedral symmetry makes $\mu(\mathrm{CCl_4}) = 0$) or placing $\mathrm{CH_3F}$ above $\mathrm{CH_3Cl}$.`,
    crossRefs: ['hx-06', 'hx-09', 'hx-31'],
    isHighYield: true,
  },
  {
    id: 'hx-08',
    chapterId: 15,
    moduleId: 2,
    category: 'Physical Properties',
    title: String.raw`Boiling Point Scaling: Halogen Mass, Chain Length & Isomeric Branching`,
    latex: String.raw`\mathrm{R-I} > \mathrm{R-Br} > \mathrm{R-Cl} > \mathrm{R-F};\qquad \text{bp}\;(1^\circ > 2^\circ > 3^\circ\text{ isomeric halides})`,
    description:
      String.raw`Alkyl halides boil higher than comparable hydrocarbons due to dipole-dipole + stronger van der Waals dispersion forces. For fixed $\mathrm{R}$, boiling point rises with halogen polarisability ($\mathrm{I > Br > Cl > F}$); for isomers, branching reduces surface area and lowers boiling point.`,
    variables: [
      { symbol: String.raw`1\text{-bromobutane}`, meaning: String.raw`Linear $1^\circ$ chain: maximum contact area ($\text{bp } 375\text{ K}$)`, unit: String.raw`\text{K}` },
      { symbol: String.raw`2\text{-bromobutane}`, meaning: String.raw`Moderately branched $2^\circ$ isomer ($\text{bp } 364\text{ K}$)`, unit: String.raw`\text{K}` },
      { symbol: String.raw`2\text{-Br-}2\text{-Me-propane}`, meaning: String.raw`Compact spherical $3^\circ$ isomer: minimum van der Waals forces ($\text{bp } 346\text{ K}$)`, unit: String.raw`\text{K}` },
    ],
    validity: [
      String.raw`Within chloromethanes: $\mathrm{CH_3Cl}\ (249\text{ K}) < \mathrm{CH_2Cl_2}\ (313\text{ K}) < \mathrm{CHCl_3}\ (334\text{ K}) < \mathrm{CCl_4}\ (350\text{ K})$ -- dispersion wins over dipole moment!`,
    ],
    examApplication:
      String.raw`Ordering $\mathrm{CCl_4, CHCl_3, CH_2Cl_2, CH_3Cl}$ or isomeric $\mathrm{C_4H_9Br}$ compounds by boiling point.`,
    iiserTips:
      String.raw`Even though $\mathrm{CCl_4}$ has $\mu = 0$, having 4 polarisable $\mathrm{Cl}$ atoms ($M = 154\text{ g/mol}$) gives stronger dispersion forces than $\mathrm{CH_3Cl}$ ($\mu = 1.86\text{ D}$, $M = 50.5\text{ g/mol}$).`,
    commonTrap:
      String.raw`Ranking boiling points of $\mathrm{CH_3Cl > CH_2Cl_2 > CHCl_3 > CCl_4}$ by dipole moment instead of molecular mass / van der Waals dispersion.`,
    crossRefs: ['hx-07', 'hx-09', 'hx-10'],
    isHighYield: true,
  },
  {
    id: 'hx-09',
    chapterId: 15,
    moduleId: 2,
    category: 'Physical Properties',
    title: String.raw`o-/m-/p-Dichlorobenzene: Lattice Symmetry Melting Point Jump`,
    latex: String.raw`\text{bp: } o\ (453\text{ K}) \approx p\ (448\text{ K}) \approx m\ (446\text{ K});\qquad \text{mp: } p\ (325\text{ K}) \gg o\ (256\text{ K}) > m\ (249\text{ K})`,
    description:
      String.raw`All three dichlorobenzene isomers share virtually identical boiling points (~$446-453\text{ K}$), whereas $p$-dichlorobenzene exhibits a massive melting-point spike ($325\text{ K}$) because its rod-like $D_{2h}$ symmetry packs densely into crystals.`,
    variables: [
      { symbol: String.raw`p\text{-}\mathrm{C_6H_4Cl_2}`, meaning: String.raw`Para isomer: highest crystal symmetry ($\text{mp } 325\text{ K}$, solid at room temp)`, unit: String.raw`\mu = 0\text{ D}` },
      { symbol: String.raw`o\text{-}\mathrm{C_6H_4Cl_2}`, meaning: String.raw`Ortho isomer: highest dipole moment ($\mu \approx 2.5\text{ D}$, $\text{mp } 256\text{ K}$)`, unit: String.raw`\text{liquid}` },
      { symbol: String.raw`m\text{-}\mathrm{C_6H_4Cl_2}`, meaning: String.raw`Meta isomer: lowest melting point ($\text{mp } 249\text{ K}$)`, unit: String.raw`\mu \approx 1.7\text{ D}` },
    ],
    validity: [
      String.raw`Para melting-point dominance holds broadly across disubstituted benzenes ($p$-xylene, $p$-dinitrobenzene, $p$-chlorotoluene).`,
      String.raw`Boiling point order follows $o > p \approx m$ slightly due to ortho dipole-dipole interaction in the liquid phase.`,
    ],
    examApplication:
      String.raw`Direct NCERT assertion-reason question: why $p$-dichlorobenzene has higher melting point and lower solubility than $o$- and $m$-isomers.`,
    iiserTips:
      String.raw`Melting requires dismantling a rigid crystal lattice (governed by packing symmetry); boiling only separates disordered liquid molecules (governed by molar mass & $\mu$).`,
    commonTrap:
      String.raw`Predicting $o$-dichlorobenzene melts highest because its molecular dipole moment ($\sim 2.5\text{ D}$) is nonzero while para is zero.`,
    crossRefs: ['hx-07', 'hx-08', 'hx-10'],
    isHighYield: true,
  },
  {
    id: 'hx-10',
    chapterId: 15,
    moduleId: 2,
    category: 'Physical Properties',
    title: String.raw`Water Insolubility Energetics & Haloalkane Density Crossover ($\rho = 1\text{ g/mL}$)`,
    latex: String.raw`|\Delta H_{\text{mix}(\mathrm{RX-H_2O})}| < |\Delta H_{\text{H-bond}(\mathrm{H_2O-H_2O})}|;\qquad \rho:\; \mathrm{RCl}\ (0.89) < 1.00 < \mathrm{RBr}\ (1.34) < \mathrm{RI}\ (1.78)\text{ g/mL}`,
    description:
      String.raw`Haloalkanes are practically insoluble in water because dipole-dipole attractions between $\mathrm{RX}$ and $\mathrm{H_2O}$ release far less energy than needed to rupture water's strong hydrogen-bond network. Only polychloro, bromo, and iodo alkanes sink below water.`,
    variables: [
      { symbol: String.raw`\rho(\mathrm{C_3H_7Cl})`, meaning: String.raw`Monochloroalkanes ($n\text{-PrCl}$, $0.89\text{ g/mL}$) float on water`, unit: String.raw`0.89\text{ g/mL}` },
      { symbol: String.raw`\rho(\mathrm{CH_2Cl_2,CHCl_3,CCl_4})`, meaning: String.raw`Polychloromethanes all exceed $1.00\text{ g/mL}$ and form bottom layers`, unit: String.raw`1.336, 1.489, 1.595` },
      { symbol: String.raw`\rho(\mathrm{C_3H_7I})`, meaning: String.raw`Bromo- and iodo-derivatives sink immediately in separatory funnels`, unit: String.raw`1.747\text{ g/mL}` },
    ],
    validity: [
      String.raw`Applies at $293-298\text{ K}$ against liquid water ($\rho \approx 1.00\text{ g/mL}$).`,
      String.raw`Alkyl halides mix freely with non-polar organic solvents ($\mathrm{Et_2O}$, $\mathrm{CCl_4}$, benzene) because new dispersion interactions match old ones.`,
    ],
    examApplication:
      String.raw`Identifying whether the organic phase sits in the upper or lower layer during aqueous workup of $\mathrm{CH_3CH_2CH_2Cl}$ (upper) vs $\mathrm{CH_2Cl_2}$ or $\mathrm{PhBr}$ (lower).`,
    iiserTips:
      String.raw`Density grows monotonically with BOTH halogen atomic weight ($\mathrm{Cl < Br < I}$) and number of halogens ($\mathrm{CH_2Cl_2 < CHCl_3 < CCl_4}$).`,
    commonTrap:
      String.raw`Assuming every chlorinated organic compound sinks in water (monochloroalkanes float cleanly above water!).`,
    crossRefs: ['hx-08', 'hx-31'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 3: PREPARATIONS OF HALOALKANES & HALOARENES
  // =====================================================================
  {
    id: 'hx-11',
    chapterId: 15,
    moduleId: 3,
    category: 'Haloalkane Prep',
    title: String.raw`Alcohols to Haloalkanes: Darzens ($\mathrm{SOCl_2}$), Lucas ($\mathrm{HCl/ZnCl_2}$), $\mathrm{PX_3}$ & $\mathrm{PCl_5}$`,
    latex: String.raw`\mathrm{ROH + SOCl_2 \longrightarrow RCl + SO_2\uparrow + HCl\uparrow};\qquad \mathrm{3\,ROH + PCl_3 \longrightarrow 3\,RCl + H_3PO_3};\qquad \mathrm{ROH + PCl_5 \longrightarrow RCl + POCl_3 + HCl}`,
    description:
      String.raw`Thionyl chloride ($\mathrm{SOCl_2}$, Darzens process) is the cleanest laboratory route to alkyl chlorides because both byproducts ($\mathrm{SO_2}$ and $\mathrm{HCl}$) escape as gases. Lucas reagent ($\mathrm{HCl + anhyd.\ ZnCl_2}$) distinguishes $3^\circ > 2^\circ > 1^\circ$ alcohols by cloudiness rate.`,
    variables: [
      { symbol: String.raw`\mathrm{SOCl_2}\text{ (neat)}`, meaning: String.raw`Proceeds via intramolecular $S_Ni$ mechanism giving retention`, unit: String.raw`\text{Retention}` },
      { symbol: String.raw`\mathrm{SOCl_2 + pyridine}`, meaning: String.raw`Pyridine liberates free $\mathrm{Cl^-}$ giving $S_N2$ Walden inversion`, unit: String.raw`\text{Inversion}` },
      { symbol: String.raw`\mathrm{ZnCl_2}`, meaning: String.raw`Lewis acid coordinates $\mathrm{O}$ of $\mathrm{R-OH}$ to break stronger $\mathrm{C-O}$ bond ($S_N1$ for $3^\circ/2^\circ$)`, unit: String.raw`\text{Lucas catalyst}` },
    ],
    validity: [
      String.raw`ALL of $\mathrm{HX/ZnCl_2}$, $\mathrm{PX_3}$, $\mathrm{PCl_5}$, and $\mathrm{SOCl_2}$ FAIL on phenol ($\mathrm{Ar-OH}$) due to partial $\mathrm{C=O}$ resonance double-bond character.`,
      String.raw`Tertiary alcohols react rapidly with cold conc. $\mathrm{HCl}$ alone without needing $\mathrm{ZnCl_2}$.`,
    ],
    examApplication:
      String.raw`Predicting stoichiometry ($\mathrm{H_3PO_3}$ with $\mathrm{PCl_3}$ vs $\mathrm{POCl_3}$ with $\mathrm{PCl_5}$) and stereochemical outcome (neat $\mathrm{SOCl_2}$ vs $\mathrm{SOCl_2}$/pyridine) on chiral $(R)$-butan-2-ol.`,
    iiserTips:
      String.raw`Note that $1^\circ$ allylic/benzylic alcohols give instant Lucas turbidity despite being $1^\circ$, because allyl/benzyl carbocations match $3^\circ$ stability.`,
    commonTrap:
      String.raw`Writing $\mathrm{POCl_3}$ for $\mathrm{PCl_3 + ROH}$, or using $\mathrm{SOCl_2}$ on phenol expecting chlorobenzene.`,
    crossRefs: ['hx-12', 'hx-13', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-12',
    chapterId: 15,
    moduleId: 3,
    category: 'Haloalkane Prep',
    title: String.raw`$\mathrm{KI + 95\%\ H_3PO_4}$ Iodination Guard & Alkene HBr/Kharasch Switch`,
    latex: String.raw`\mathrm{ROH + KI + H_3PO_4 \longrightarrow RI + KH_2PO_4 + H_2O};\qquad \mathrm{RCH=CH_2 + HBr \xrightarrow{(\mathrm{PhCO})_2\mathrm{O_2}} RCH_2CH_2Br}`,
    description:
      String.raw`Preparing alkyl iodides from alcohols requires non-oxidising $95\%$ $\mathrm{H_3PO_4}$ with $\mathrm{KI}$, because $\mathrm{H_2SO_4}$ oxidises $\mathrm{I^-}$ to $\mathrm{I_2}$. From unsymmetrical alkenes, $\mathrm{HX}$ gives Markovnikov addition, while peroxides flip ONLY $\mathrm{HBr}$ (Kharasch radical effect) to anti-Markovnikov.`,
    variables: [
      { symbol: String.raw`\mathrm{H_2SO_4 + KI}`, meaning: String.raw`Forbidden redox side reaction: $2\mathrm{HI + H_2SO_4 \to I_2 + SO_2 + 2H_2O}$`, unit: String.raw`\text{Redox trap}` },
      { symbol: String.raw`\mathrm{Br_2/CCl_4}`, meaning: String.raw`Anti addition of $\mathrm{Br_2}$ across $\mathrm{C=C}$ decolourises reddish-brown bromine`, unit: String.raw`\text{Unsaturation test}` },
      { symbol: String.raw`\text{Peroxide scope}`, meaning: String.raw`Radical chain steps are both exothermic ONLY for $\mathrm{HBr}$; $\mathrm{HCl}$ and $\mathrm{HI}$ stay Markovnikov`, unit: String.raw`\text{HBr only}` },
    ],
    validity: [
      String.raw`Free-radical alkane chlorination ($\mathrm{RH + Cl_2}/h\nu$) yields an isomeric monochloro/polychloro mixture, poor for single-product prep.`,
      String.raw`In the presence of peroxide, $\mathrm{Br\cdot}$ adds first to the less hindered alkene terminal carbon to form the more stable secondary radical.`,
    ],
    examApplication:
      String.raw`Selecting reagents for $\mathrm{CH_3CH=CH_2} \rightarrow$ 1-bromopropane ($\mathrm{HBr/(PhCO)_2O_2}$) vs 2-bromopropane ($\mathrm{HBr}$ dark/no peroxide) vs 1-chloropropane (must use hydroboration-oxidation + $\mathrm{SOCl_2}$, NOT $\mathrm{HCl}$/peroxide).`,
    iiserTips:
      String.raw`Both propagation steps of Kharasch peroxide addition ($\mathrm{Br\cdot + C=C}$ and $\mathrm{R\cdot + HBr}$) are exothermic ($\Delta H < 0$) exclusively for $\mathrm{HBr}$.`,
    commonTrap:
      String.raw`Applying anti-Markovnikov peroxide rule to $\mathrm{HCl}$ or $\mathrm{HI}$, or pairing $\mathrm{NaI/KI}$ with $\mathrm{conc.\ H_2SO_4}$ on an alcohol.`,
    crossRefs: ['hx-11', 'hx-13', 'hx-26'],
    isHighYield: true,
  },
  {
    id: 'hx-13',
    chapterId: 15,
    moduleId: 3,
    category: 'Halogen Exchange',
    title: String.raw`Finkelstein ($\mathrm{NaI}$ / Acetone) & Swarts ($\mathrm{AgF/SbF_3}$) Exchanges`,
    latex: String.raw`\mathrm{R-Cl/Br + NaI \xrightarrow{\text{dry acetone}} R-I + NaX\downarrow}\quad (S_N2);\qquad \mathrm{CH_3-Br + AgF \longrightarrow CH_3-F + AgBr\downarrow}`,
    description:
      String.raw`Finkelstein reaction converts $\mathrm{R-Cl}$ or $\mathrm{R-Br}$ to $\mathrm{R-I}$ via $S_N2$ in dry acetone, where $\mathrm{NaI}$ dissolves but $\mathrm{NaCl/NaBr}$ precipitate out, driving equilibrium forward. Swarts reaction synthesises fluoroalkanes ($\mathrm{R-F}$) using metallic fluorides ($\mathrm{AgF, Hg_2F_2, CoF_2, SbF_3}$).`,
    variables: [
      { symbol: String.raw`\text{Dry acetone}`, meaning: String.raw`Polar aprotic solvent dissolving $\mathrm{NaI}$ while precipitating $\mathrm{NaCl/NaBr}$`, unit: String.raw`\text{Le Chatelier}` },
      { symbol: String.raw`\mathrm{AgF/Hg_2F_2/SbF_3}`, meaning: String.raw`Swarts heavy-metal fluorinating reagents ($\mathrm{F_2}$ explodes directly!)`, unit: String.raw`\text{Fluorination}` },
      { symbol: String.raw`\text{Finkelstein stereo}`, meaning: String.raw`Single backside $S_N2$ step causes $100\%$ Walden inversion at chiral $\mathrm{C}$`, unit: String.raw`\text{Inversion}` },
    ],
    validity: [
      String.raw`Anhydrous acetone is mandatory; water redissolves $\mathrm{NaCl/NaBr}$ and reverses/stalls the exchange.`,
      String.raw`Direct reaction $\mathrm{R-OH + HF}$ or $\mathrm{RH + F_2}$ is dangerously violent and unselective, making Swarts the standard industrial route (including Freon-12 from $\mathrm{CCl_4 + SbF_3}$).`,
    ],
    examApplication:
      String.raw`Predicting stereochemical configuration of $(R)$-2-bromobutane + $\mathrm{NaI}$/acetone ($\rightarrow$ $(S)$-2-iodobutane) and identifying Swarts reagents ($\mathrm{SbF_3/SbCl_5}$ on $\mathrm{CCl_4}$).`,
    iiserTips:
      String.raw`Why do $\mathrm{NaCl/NaBr}$ precipitate in acetone while $\mathrm{NaI}$ dissolves? Higher lattice energy of $\mathrm{NaCl}$ + polarisability of large $\mathrm{I^-}$ solvated softly in acetone.`,
    commonTrap:
      String.raw`Running Finkelstein on aryl chloride ($\mathrm{PhCl + NaI/acetone} \to$ No reaction!) or claiming retention in Finkelstein.`,
    crossRefs: ['hx-11', 'hx-16', 'hx-25', 'hx-34'],
    isHighYield: true,
  },
  {
    id: 'hx-14',
    chapterId: 15,
    moduleId: 3,
    category: 'Haloarene Prep',
    title: String.raw`Toluene Halogenation Fork: Dark $\mathrm{FeCl_3}$ (Ring EAS) vs $h\nu/\Delta$ (Benzylic)`,
    latex: String.raw`\mathrm{PhCH_3 + Cl_2} \xrightarrow{\mathrm{Fe},\;\text{dark}} o\text{-} + p\text{-chlorotoluene};\qquad \mathrm{PhCH_3 + Cl_2} \xrightarrow{383\text{ K},\;h\nu} \mathrm{PhCH_2Cl \to PhCHCl_2 \to PhCCl_3}`,
    description:
      String.raw`Electrophilic aromatic chlorination requires a Lewis acid ($\mathrm{Fe/FeCl_3}$) in the dark and attacks the aromatic ring ortho/para to methyl, whereas UV sunlight or high temperature ($383\text{ K}$) triggers free-radical benzylic side-chain chlorination.`,
    variables: [
      { symbol: String.raw`\mathrm{Fe/FeCl_3,\;dark}`, meaning: String.raw`Generates $\mathrm{Cl^+}$ electrophile targeting $o/p$-ring positions`, unit: String.raw`\text{EAS}` },
      { symbol: String.raw`h\nu\text{ or }383\text{ K}`, meaning: String.raw`Generates $\mathrm{Cl\cdot}$ radicals targeting weak benzylic $\mathrm{C-H}$ ($375\text{ kJ/mol}$)`, unit: String.raw`\text{Radical}` },
      { symbol: String.raw`\mathrm{I_2\text{ oxidative trap}}`, meaning: String.raw`Aryl iodination $\mathrm{ArH + I_2 \rightleftharpoons ArI + HI}$ is reversible; needs $\mathrm{HNO_3}$ or $\mathrm{HIO_3}$ to destroy $\mathrm{HI}$`, unit: String.raw`\text{Reversible}` },
    ],
    validity: [
      String.raw`$o$- and $p$-chlorotoluenes are easily separated by fractional distillation due to $p$-isomer higher melting point vs $o$-isomer.`,
      String.raw`Direct aromatic fluorination with $\mathrm{F_2}$ is too explosive to control; use Balz-Schiemann instead.`,
    ],
    examApplication:
      String.raw`Multi-step conversion: Toluene $\xrightarrow{\mathrm{Cl_2}/h\nu}$ Benzyl chloride $\xrightarrow{\mathrm{aq.\ KOH}}$ Benzyl alcohol, contrasted against $\xrightarrow{\mathrm{Cl_2/Fe,\ dark}}$ $p$-chlorotoluene.`,
    iiserTips:
      String.raw`Whenever $\mathrm{HI}$ forms in direct ring iodination ($\mathrm{C_6H_6 + I_2}$), $\mathrm{HI}$ reduces $\mathrm{PhI}$ back to benzene unless oxidants ($\mathrm{HIO_3}$ or $\mathrm{HNO_3}$) remove $\mathrm{HI}$.`,
    commonTrap:
      String.raw`Predicting $p$-chlorotoluene from toluene + $\mathrm{Cl_2}/h\nu$ (UV hits the methyl group!).`,
    crossRefs: ['hx-05', 'hx-15', 'hx-30'],
    isHighYield: true,
  },
  {
    id: 'hx-15',
    chapterId: 15,
    moduleId: 3,
    category: 'Diazonium Routes',
    title: String.raw`Cold Diazotisation ($273-278\text{ K}$), Sandmeyer, Warm $\mathrm{KI}$ & Balz-Schiemann`,
    latex: String.raw`\mathrm{ArNH_2 \xrightarrow{\mathrm{NaNO_2 + HX},\;273-278\text{ K}} ArN_2^+X^-} \begin{cases} \xrightarrow{\mathrm{Cu_2X_2/HX}} \mathrm{ArX}\;(\mathrm{Cl, Br}) \\ \xrightarrow{\mathrm{KI,\ warm}} \mathrm{ArI} \\ \xrightarrow{\mathrm{HBF_4},\;\Delta} \mathrm{ArF} \end{cases}`,
    description:
      String.raw`Treating primary aromatic amines with cold nitrous acid ($273-278\text{ K}$) produces benzene diazonium halide, the universal gateway to haloarenes: Sandmeyer ($\mathrm{Cu_2X_2/HX}$) or Gattermann ($\mathrm{Cu/HX}$) gives $\mathrm{ArCl/ArBr}$; warm aq. $\mathrm{KI}$ gives $\mathrm{ArI}$ without copper; Balz-Schiemann ($\mathrm{HBF_4}/\Delta$) gives $\mathrm{ArF}$.`,
    variables: [
      { symbol: String.raw`T = 273-278\text{ K}`, meaning: String.raw`Strict ice-bath ceiling ($0-5^\circ\mathrm{C}$); warmer decomposes $\mathrm{ArN_2^+}$ to phenol`, unit: String.raw`\text{K}` },
      { symbol: String.raw`\mathrm{Cu_2Cl_2}` , meaning: String.raw`Cuprous $\mathrm{Cu(I)}$ Sandmeyer catalyst (NOT cupric $\mathrm{CuCl_2}$!)`, unit: String.raw`\text{Sandmeyer}` },
      { symbol: String.raw`\mathrm{ArN_2^+BF_4^-}`, meaning: String.raw`Insoluble fluoroborate salt thermally decomposes to $\mathrm{ArF + BF_3 + N_2}$`, unit: String.raw`\text{Balz-Schiemann}` },
    ],
    validity: [
      String.raw`Aliphatic diazonium salts ($\mathrm{R-N_2^+X^-}$) are unstable even at $273\text{ K}$ and decompose immediately to alcohols + $\mathrm{N_2}$.`,
      String.raw`Gattermann uses $\mathrm{Cu}$ powder + $\mathrm{HX}$, generally giving slightly lower yields than Sandmeyer.`,
    ],
    examApplication:
      String.raw`Best industrial/laboratory synthesis of fluorobenzene ($\mathrm{PhF}$) and iodobenzene ($\mathrm{PhI}$) starting from benzene $\to$ nitrobenzene $\to$ aniline.`,
    iiserTips:
      String.raw`Iodide ion ($\mathrm{I^-}$) is a strong enough reducing nucleophile to initiate single-electron transfer with $\mathrm{ArN_2^+}$ simply on shaking/warming aqueous $\mathrm{KI}$ -- zero copper required!`,
    commonTrap:
      String.raw`Writing $\mathrm{CuCl_2}$ instead of cuprous $\mathrm{Cu_2Cl_2}$, omitting the $273-278\text{ K}$ window, or putting $\mathrm{Cu_2I_2}$ for $\mathrm{ArI}$.`,
    crossRefs: ['hx-13', 'hx-14', 'hx-29'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 4: SN1 VS SN2, SOLVENTS & AMBIDENT NUCLEOPHILES
  // =====================================================================
  {
    id: 'hx-16',
    chapterId: 15,
    moduleId: 4,
    category: 'Kinetics & Mechanism',
    title: String.raw`Bimolecular $S_N2$: Second-Order Rate Law, Pentacoordinate TS & $1^\circ > 2^\circ > 3^\circ$`,
    latex: String.raw`\mathrm{Rate}_{S_N2} = k[\mathrm{R-X}][\mathrm{Nu^-}];\qquad \text{Substrate Order:}\; \mathrm{CH_3X} > 1^\circ > 2^\circ \gg 3^\circ\;\text{(sterically dead)}`,
    description:
      String.raw`$S_N2$ is a single-step, concerted bimolecular displacement without any carbocation intermediate. The nucleophile attacks $180^\circ$ opposite the leaving group through a trigonal-bipyramidal transition state, penalising steric bulk and inverting chirality.`,
    variables: [
      { symbol: String.raw`\mathrm{Rate} \propto [\mathrm{Nu^-}]`, meaning: String.raw`Doubling BOTH $[\mathrm{RX}]$ and $[\mathrm{Nu^-}]$ quadruples $S_N2$ speed`, unit: String.raw`\text{mol L}^{-1}\text{s}^{-1}` },
      { symbol: String.raw`180^\circ\text{ trajectory}`, meaning: String.raw`Backside attack pushes three substituents like an umbrella flipping inside out`, unit: String.raw`\text{Walden inv}` },
      { symbol: String.raw`\text{No rearrangement}`, meaning: String.raw`Zero carbocation means zero hydride/methyl shift ever occurs`, unit: String.raw`\text{Concerted}` },
    ],
    validity: [
      String.raw`Steric hindrance at $\alpha$-carbon ($\mathrm{CH_3Br}: 30$, $\mathrm{EtBr}: 1$, $i\text{-PrBr}: 0.02$, $t\text{-BuBr}: \sim 0$) OR $\beta$-carbon (neopentyl bromide: $10^{-5}$) kills $S_N2$.`,
      String.raw`Aryl, vinylic, and bicyclic bridgehead halides completely refuse $S_N2$ because backside access is geometrically blocked.`,
    ],
    examApplication:
      String.raw`Kinetic doubling test: doubling $[\mathrm{OH^-}]$ doubles reaction rate $\implies S_N2$; rate independent of $[\mathrm{OH^-}] \implies S_N1$.`,
    iiserTips:
      String.raw`Pentacoordinate carbon in the $S_N2$ transition state is $sp^2$ hybridised with an unhybridised $p$-orbital simultaneously overlapping both incoming $\mathrm{Nu}$ and departing $\mathrm{X}$.`,
    commonTrap:
      String.raw`Assuming neopentyl bromide reacts fast in $S_N2$ because it is a $1^\circ$ halide, or expecting skeletal rearrangements in $S_N2$.`,
    crossRefs: ['hx-01', 'hx-17', 'hx-18', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-17',
    chapterId: 15,
    moduleId: 4,
    category: 'Kinetics & Mechanism',
    title: String.raw`Unimolecular $S_N1$: Carbocation Rate-Determining Step & Bridgehead Dead Zone`,
    latex: String.raw`\mathrm{Rate}_{S_N1} = k[\mathrm{R-X}];\qquad \text{Order:}\; \text{Allyl / Benzyl / } 3^\circ > 2^\circ \gg 1^\circ > \mathrm{CH_3X};\qquad \Delta \text{rearrangement possible}`,
    description:
      String.raw`$S_N1$ proceeds in two steps: slow, rate-determining $\mathrm{C-X}$ ionisation to a planar $sp^2$ carbocation ($R^+$), followed by rapid nucleophile capture from either face. Stability of $R^+$ strictly governs speed, permitting hydride/alkyl shifts and racemisation.`,
    variables: [
      { symbol: String.raw`\text{RDS: } \mathrm{RX \to R^+ + X^-}`, meaning: String.raw`Zero nucleophile participation in RDS; rate ignores $[\mathrm{Nu^-}]$`, unit: String.raw`\text{Order } 1` },
      { symbol: String.raw`\text{Trigonal } R^+`, meaning: String.raw`$sp^2$-planar carbocation yields ~equal syn/anti attack (racemisation)`, unit: String.raw`120^\circ` },
      { symbol: String.raw`\text{Bridgehead inert}`, meaning: String.raw`1-bromobicyclo[2.2.1]heptane cannot flatten to $120^\circ$ $sp^2$ $R^+$ (Bredt rule)`, unit: String.raw`S_N1/S_N2\text{ dead}` },
    ],
    validity: [
      String.raw`Warm aqueous $\mathrm{AgNO_3}$ precipitates $\mathrm{AgX}\downarrow$ fastest with $3^\circ$, benzylic, and allylic halides via $S_N1$.`,
      String.raw`Carbocation stability rank: $\mathrm{Ph_3C^+ > Ph_2CH^+ > PhCH_2^+ \approx CH_2=CH-CH_2^+ \approx 3^\circ > 2^\circ > 1^\circ > CH_3^+}$.`,
    ],
    examApplication:
      String.raw`Identifying why 1-bromobicyclo[2.2.2]octane does NOT precipitate $\mathrm{AgBr}$ even on boiling with $\mathrm{AgNO_3}$ (rigid cage prevents planar carbocation geometry AND blocks backside $S_N2$).`,
    iiserTips:
      String.raw`Any time $S_N1$ generates a $2^\circ$ carbocation next to a quaternary or tertiary carbon, expect $1,2$-hydride or methyl shift before $\mathrm{Nu}$ attack!`,
    commonTrap:
      String.raw`Stating that a $3^\circ$ bicyclic bridgehead bromide is ultra-fast in $S_N1$ simply because it is tertiary.`,
    crossRefs: ['hx-16', 'hx-18', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-18',
    chapterId: 15,
    moduleId: 4,
    category: 'Dual Reactivity & Solvents',
    title: String.raw`Allylic/Benzylic Dual Excellence & Polar Protic vs Polar Aprotic Control`,
    latex: String.raw`\mathrm{CH_2=CHCH_2X,\;PhCH_2X}:\;\text{Fast } S_N1\;\text{AND Fast } S_N2;\qquad \text{Protic}\;(\mathrm{H_2O, EtOH})\to S_N1;\;\text{Aprotic}\;(\mathrm{DMSO, DMF})\to S_N2`,
    description:
      String.raw`Allylic and benzylic halides excel in BOTH pathways: resonance stabilises the carbocation ($S_N1$) AND $\pi$-conjugation lowers the pentacoordinate transition state while holding $\mathrm{X}$ at an unhindered $1^\circ$ carbon ($S_N2$). Solvents separate the pathways cleanly.`,
    variables: [
      { symbol: String.raw`\text{Polar Protic}`, meaning: String.raw`$\mathrm{H_2O, ROH, HCOOH}$: H-bond solvates anions (suppresses $\mathrm{Nu^-}$) and stabilises $R^+ + X^-$ ($S_N1$)`, unit: String.raw`\varepsilon_{\text{high}},\;S_N1` },
      { symbol: String.raw`\text{Polar Aprotic}`, meaning: String.raw`Acetone, $\mathrm{DMSO}$, $\mathrm{DMF}$, $\mathrm{CH_3CN}$: solvates only $\mathrm{M^+}$, leaving naked unsolvated $\mathrm{Nu^-}$ ($S_N2$)`, unit: String.raw`\text{Naked }\mathrm{Nu^-},\;S_N2` },
      { symbol: String.raw`\text{Nu strength (protic)}`, meaning: String.raw`H-bonding reverses halide reactivity in water: $\mathrm{I^- > Br^- > Cl^- > F^-}$ (size/softness wins)`, unit: String.raw`\text{Water}` },
    ],
    validity: [
      String.raw`In polar aprotic solvents ($\mathrm{DMSO}$), tight solvation vanishes and basicity tracks nucleophilicity: $\mathrm{F^- > Cl^- > Br^- > I^-}$.`,
      String.raw`Diphenylmethyl ($\mathrm{Ph_2CHCl}$) and 1-phenylethyl ($\mathrm{PhCH(Cl)CH_3}$) tilt sharply toward $S_N1$ in aqueous acetone.`,
    ],
    examApplication:
      String.raw`Switching a $2^\circ$ halide like 2-bromobutane cleanly between $S_N2$ ($\mathrm{NaCN}$ in dry $\mathrm{DMSO}$) and $S_N1$ (solvolysis in $80\%$ aqueous ethanol).`,
    iiserTips:
      String.raw`NCERT classic comparison pair: between $\mathrm{C_6H_5CH_2Cl}$ and $\mathrm{C_6H_5CH(Cl)C_6H_5}$, the diphenyl substrate ionises much faster in aqueous $\mathrm{KOH}$ ($S_N1$) because two phenyl rings delocalise the positive charge.`,
    commonTrap:
      String.raw`Thinking benzyl chloride undergoes only $S_N1$ or rating $\mathrm{F^-}$ as the best nucleophile in aqueous alcohol.`,
    crossRefs: ['hx-02', 'hx-16', 'hx-17', 'hx-20'],
    isHighYield: true,
  },
  {
    id: 'hx-19',
    chapterId: 15,
    moduleId: 4,
    category: 'Ambident Nucleophiles',
    title: String.raw`Ambident Reagents: Ionic ($\mathrm{KCN, KNO_2}$) vs Covalent ($\mathrm{AgCN, AgNO_2}$)`,
    latex: String.raw`\mathrm{R-X} + \mathrm{KCN} \to \mathrm{R-CN};\qquad \mathrm{R-X} + \mathrm{AgCN} \to \mathrm{R-NC};\qquad \mathrm{R-X} + \mathrm{KNO_2} \to \mathrm{R-O-N=O};\qquad \mathrm{R-X} + \mathrm{AgNO_2} \to \mathrm{R-NO_2}`,
    description:
      String.raw`Ambident nucleophiles ($\mathrm{^-C\equiv N:}$ and $\mathrm{^-O-N=O}$) possess two distinct donor atoms. Ionic alkali salts dissociate freely so the negatively charged site ($\mathrm{C}$ in $\mathrm{CN^-}$, $\mathrm{O}$ in $\mathrm{NO_2^-}$) attacks; covalent silver salts tie up the anionic site, forcing neutral nitrogen lone-pair attack.`,
    variables: [
      { symbol: String.raw`\mathrm{KCN\ / NaCN}`, meaning: String.raw`Predominantly ionic: $\mathrm{C-C}$ bond ($> \mathrm{C-N}$) forms alkane nitrile ($\mathrm{RCN}$)`, unit: String.raw`\text{Nitrile}` },
      { symbol: String.raw`\mathrm{AgCN}`, meaning: String.raw`Covalent $\mathrm{Ag-C}$ blocks carbon: $\mathrm{N}$ lone pair forms foul-smelling isocyanide ($\mathrm{RNC}$)`, unit: String.raw`\text{Carbylamine}` },
      { symbol: String.raw`\mathrm{KNO_2}`, meaning: String.raw`Ionic $\mathrm{O^-}$ attacks giving alkyl nitrite ester ($\mathrm{R-O-N=O}$)`, unit: String.raw`\text{Alkyl nitrite}` },
      { symbol: String.raw`\mathrm{AgNO_2}`, meaning: String.raw`Covalent $\mathrm{Ag-O}$ exposes $\mathrm{N}$ lone pair giving nitroalkane ($\mathrm{R-NO_2}$)`, unit: String.raw`\text{Nitroalkane}` },
    ],
    validity: [
      String.raw`Works reliably on $1^\circ$ and $2^\circ$ alkyl halides; $3^\circ$ halides tend to eliminate under strongly basic $\mathrm{CN^-}$.`,
      String.raw`Reduction check: $\mathrm{R-CN} \xrightarrow{\mathrm{LiAlH_4}} \mathrm{RCH_2NH_2}$ ($1^\circ$ amine), whereas $\mathrm{R-NC} \xrightarrow{\mathrm{LiAlH_4}} \mathrm{R-NHCH_3}$ ($2^\circ$ methylamine)!`,
    ],
    examApplication:
      String.raw`Multi-step problem: $\mathrm{CH_3CH_2Br} \xrightarrow{\mathrm{AgCN}} \mathrm{X} \xrightarrow{\mathrm{H_2/Ni}} \mathrm{Y}$ gives $N$-methylethanamine ($2^\circ$), whereas $\mathrm{KCN}$ gives propan-1-amine ($1^\circ$).`,
    iiserTips:
      String.raw`Remember the NCERT rationale verbatim: $\mathrm{C-C}$ bond is thermodynamically stronger than $\mathrm{C-N}$, so free $\mathrm{CN^-}$ picks carbon; covalent $\mathrm{AgCN}$ forces nitrogen attack.`,
    commonTrap:
      String.raw`Writing $\mathrm{R-CN}$ from $\mathrm{AgCN}$ or $\mathrm{R-NO_2}$ from $\mathrm{KNO_2}$.`,
    crossRefs: ['hx-16', 'hx-20', 'hx-27'],
    isHighYield: true,
  },
  {
    id: 'hx-20',
    chapterId: 15,
    moduleId: 4,
    category: 'Substitution Catalog',
    title: String.raw`Nucleophilic Substitution Reagent Matrix & Competition Window`,
    latex: String.raw`\mathrm{R-X} + \begin{cases} \mathrm{aq.\ KOH} \to \mathrm{R-OH} \\ \mathrm{NaOR'} \to \mathrm{R-O-R'}\;(\text{Williamson } S_N2) \\ \mathrm{R'COOAg} \to \mathrm{R'COOR}\;(\text{Ester}) \\ \mathrm{NaSH} \to \mathrm{R-SH};\quad \mathrm{NH_3} \to \mathrm{RNH_2} \dots \mathrm{R_4N^+X^-} \end{cases}`,
    description:
      String.raw`Haloalkanes serve as universal electrophilic building blocks converted in one step to alcohols, ethers, esters, thiols, thioethers, amines (Hofmann ammonolysis), and terminal alkynes ($\mathrm{R'C\equiv C^-Na^+}$). Strong alkoxides must pair with $1^\circ$ halides to avoid $E2$ alkene byproducts.`,
    variables: [
      { symbol: String.raw`\mathrm{aq.\ KOH}`, meaning: String.raw`Substitution to alcohol ($\mathrm{ROH}$), distinct from alcoholic $\mathrm{KOH}$ elimination`, unit: String.raw`\text{Aqueous}` },
      { symbol: String.raw`\mathrm{R'C\equiv CNa}`, meaning: String.raw`Carbon-carbon homologation works only with $\mathrm{CH_3X}$ or $1^\circ\ \mathrm{RX}$`, unit: String.raw`S_N2` },
      { symbol: String.raw`\mathrm{NH_3\ (excess)}`, meaning: String.raw`Excess ammonia suppresses over-alkylation to $2^\circ/3^\circ/4^\circ$ ammonium salts`, unit: String.raw`\text{1}\text{-amine}` },
    ],
    validity: [
      String.raw`Williamson synthesis of tert-butyl methyl ether MUST use $\mathrm{(CH_3)_3C-O^-Na^+ + CH_3Br}$, NOT $\mathrm{(CH_3)_3C-Br + CH_3O^-Na^+}$ (which eliminates to isobutene!).`,
    ],
    examApplication:
      String.raw`Selecting starting halide vs alkoxide for asymmetric ethers and predicting polyalkylation unless excess $\mathrm{NH_3}$ is maintained.`,
    iiserTips:
      String.raw`For alkyl azides $\mathrm{RX + NaN_3 \to R-N_3}$, mild reduction cleanly delivers pure $1^\circ$ amine without Hofmann over-alkylation.`,
    commonTrap:
      String.raw`Reacting $3^\circ$-butyl bromide with sodium methoxide expecting $t$-butyl methyl ether instead of 2-methylpropene ($E2$).`,
    crossRefs: ['hx-16', 'hx-18', 'hx-26'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 5: STEREOCHEMISTRY & POLARIMETRY
  // =====================================================================
  {
    id: 'hx-21',
    chapterId: 15,
    moduleId: 5,
    category: 'Stereochemistry',
    title: String.raw`Chirality Criterion, Plane-Polarised Light & Molecular Symmetry`,
    latex: String.raw`\text{Chiral}\;\iff\;\text{Non-superimposable mirror image}\;\iff\;\text{Zero }\sigma\text{ (plane) and Zero } i\text{ (inversion centre)}`,
    description:
      String.raw`An object or molecule is chiral (optically active, rotating plane-polarised light through a Nicol prism) if and only if it lacks any improper symmetry axis ($S_n$), practically tested in organic chemistry by checking for zero plane of symmetry ($\sigma$) and zero centre of symmetry ($i$).`,
    variables: [
      { symbol: String.raw`C^*\text{ (asymmetric)}`, meaning: String.raw`$sp^3$ carbon holding four strictly distinct groups ($\mathrm{a \neq b \neq c \neq d}$)`, unit: String.raw`\text{Stereocentre}` },
      { symbol: String.raw`(+)\;/\;d`, meaning: String.raw`Dextrorotatory: rotates plane-polarised light clockwise (to the right)`, unit: String.raw`\alpha > 0` },
      { symbol: String.raw`(-)\;/\;l`, meaning: String.raw`Laevorotatory: rotates plane-polarised light anticlockwise (to the left)`, unit: String.raw`\alpha < 0` },
    ],
    validity: [
      String.raw`A single $C^*$ atom guarantees chirality; multiple $C^*$ atoms can yield an achiral meso form.`,
      String.raw`Important distinction: $(+)/(-)$ is purely an EXPERIMENTAL optical rotation sign, independent of absolute $R/S$ or $D/L$ labels.`,
    ],
    examApplication:
      String.raw`Scanning propan-2-ol (achiral, $\sigma$ plane) vs butan-2-ol (chiral C-2) vs 2,3-dichlorobutane stereoisomers.`,
    iiserTips:
      String.raw`At $3^\circ$ sp^3 nitrogen ($\mathrm{R_1R_2R_3N}$), rapid pyramidal umbrella inversion ($E_a \approx 25\text{ kJ/mol}$) racemises non-cyclic amines, whereas quaternary ammonium salts ($\mathrm{R_1R_2R_3R_4N^+X^-}$) are resolvable.`,
    commonTrap:
      String.raw`Assuming every molecule with chiral centres is optically active (meso compounds are achiral!), or equating $(d)$ automatically with $(R)$ configuration.`,
    crossRefs: ['hx-22', 'hx-24', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-22',
    chapterId: 15,
    moduleId: 5,
    category: 'Polarimetry',
    title: String.raw`Specific Rotation $[\alpha]^T_\lambda$ Law & Decimetre Unit Rule`,
    latex: String.raw`[\alpha]^T_\lambda = \frac{\alpha_{\mathrm{obs}}}{l_{\mathrm{dm}} \times c_{\mathrm{g/mL}}};\qquad 1\text{ dm} = 10\text{ cm}`,
    description:
      String.raw`Observed optical rotation $\alpha_{\text{obs}}$ depends linearly on cell path length ($l$ in decimetres) and sample concentration ($c$ in $\mathrm{g\,mL^{-1}}$). Dividing them out gives the intrinsic physical constant $[\alpha]^T_\lambda$ (measured at sodium D-line $589\text{ nm}$).`,
    variables: [
      { symbol: String.raw`\alpha_{\mathrm{obs}}`, meaning: String.raw`Raw angle read on polarimeter dial`, unit: String.raw`^\circ` },
      { symbol: String.raw`l_{\mathrm{dm}}`, meaning: String.raw`Polarimeter tube length STRICTLY in decimetres ($20\text{ cm} = 2\text{ dm}$)`, unit: String.raw`\text{dm}` },
      { symbol: String.raw`c`, meaning: String.raw`Solution concentration (or neat density for pure liquid)`, unit: String.raw`\text{g mL}^{-1}` },
    ],
    validity: [
      String.raw`Temperature ($T$, typically $293$ or $298\text{ K}$), wavelength ($\lambda = 589.3\text{ nm}$ D-line), and solvent must be held constant when comparing $[\alpha]$ values.`,
      String.raw`If diluted $2$-fold in the same tube, $\alpha_{\text{obs}}$ halves while $[\alpha]$ remains unchanged.`,
    ],
    examApplication:
      String.raw`Quantitative IAT problem: given observed angle $+13.2^\circ$ in a $20\text{ cm}$ tube containing $2.0\text{ g}$ in $25\text{ mL}$, calculate $[\alpha] = +13.2 / (2.0 \times 0.08) = +82.5^\circ$.`,
    iiserTips:
      String.raw`First action on every polarimetry calculation: immediately divide centimetres by $10$ to convert path length into decimetres!`,
    commonTrap:
      String.raw`Plugging tube length in centimetres ($20\text{ cm}$ instead of $2\text{ dm}$) or concentration in $\mathrm{g/L}$ into the denominator, causing a $10\times$ or $1000\times$ error.`,
    crossRefs: ['hx-21', 'hx-23', 'hx-24'],
    isHighYield: true,
  },
  {
    id: 'hx-23',
    chapterId: 15,
    moduleId: 5,
    category: 'Polarimetry',
    title: String.raw`Enantiomeric Excess ($\%\,\text{ee}$) & Optical Mixture Composition`,
    latex: String.raw`\%\,\text{ee} = \frac{|[\alpha]_{\mathrm{mix}}|}{[\alpha]_{\mathrm{pure}}} \times 100\% = |\%\,d - \%\,l|;\qquad \%\,\text{major} = 50 + \frac{\%\,\text{ee}}{2},\qquad \%\,\text{minor} = 50 - \frac{\%\,\text{ee}}{2}`,
    description:
      String.raw`Optical purity (enantiomeric excess, $\% \text{ee}$) measures the net excess of one enantiomer over the equal $50:50$ racemic fraction. An enantiomeric mixture with $60\% \text{ee}$ behaves optically as $60\%$ pure major isomer plus $40\%$ inactive racemate ($80\%$ major + $20\%$ minor).`,
    variables: [
      { symbol: String.raw`[\alpha]_{\mathrm{mix}}`, meaning: String.raw`Measured specific rotation of partial inversion/racemisation mixture`, unit: String.raw`^\circ` },
      { symbol: String.raw`[\alpha]_{\mathrm{pure}}`, meaning: String.raw`Literature specific rotation of single enantiomer`, unit: String.raw`^\circ` },
      { symbol: String.raw`\text{Major / Minor }\%`, meaning: String.raw`Must sum to $100\%$; sign of $[\alpha]_{\text{mix}}$ tells which isomer is in excess`, unit: String.raw`\%` },
    ],
    validity: [
      String.raw`Valid assuming linear optical rotation additivity (no strong solute-solute self-association distortion).`,
      String.raw`For a $70:30$ $d:l$ mixture, $\% \text{ee} = |70 - 30| = 40\%$ (NOT $70\%$).`,
    ],
    examApplication:
      String.raw`Computing actual $S_N2$ vs $S_N1$ split when optically pure $(+)$-2-bromooctane ($[\alpha] = +34.6^\circ$) yields product with $[\alpha] = -20.76^\circ$ ($\implies 60\%$ net inversion = $80\%$ inverted + $20\%$ retained).`,
    iiserTips:
      String.raw`Wait time trick: if $[\alpha]_{\text{mix}}$ is $40\%$ of pure magnitude, the fraction that underwent racemisation is $100\% - 40\% = 60\%$ ($30\%$ inverted + $30\%$ retained)!`,
    commonTrap:
      String.raw`Saying a mixture with $60\% \text{ee}$ contains $60\%$ major and $40\%$ minor enantiomer (wrong: $60 - 40 = 20\% \text{ee}$; true split is $80\% : 20\%$).`,
    crossRefs: ['hx-22', 'hx-24', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-24',
    chapterId: 15,
    moduleId: 5,
    category: 'Stereoisomer Relations',
    title: String.raw`Enantiomers, Diastereomers, Racemates (External) & Meso Forms (Internal)`,
    latex: String.raw`\text{Total isomers}\;(n\text{ distinct } C^*) = 2^n;\qquad \text{Racemate}\;(50\,d + 50\,l,\;\text{external})\quad vs\quad \text{Meso}\;(\sigma\text{ plane},\;\text{internal})`,
    description:
      String.raw`Enantiomers are non-superimposable mirror images with identical bp/mp/solubility but opposite $[\alpha]$; diastereomers are non-mirror stereoisomers with DIFFERENT physical properties. Racemic mixtures ($dl$) cancel rotation externally; meso isomers cancel internally via a mirror plane.`,
    variables: [
      { symbol: String.raw`\text{Enantiomers}`, meaning: String.raw`All $C^*$ centres inverted; identical boiling/melting points, resolvable via chiral reagents`, unit: String.raw`[\alpha]_d = -[\alpha]_l` },
      { symbol: String.raw`\text{Diastereomers}`, meaning: String.raw`At least one $C^*$ conserved and one inverted; separable by fractional distillation/crystallisation`, unit: String.raw`\text{Diff bp/mp}` },
      { symbol: String.raw`\text{Meso isomer}`, meaning: String.raw`Achiral molecule containing $\ge 2$ chiral centres; zero net rotation ($\alpha = 0$); unresolvable`, unit: String.raw`\text{Achiral}` },
    ],
    validity: [
      String.raw`Tartaric acid ($\mathrm{HOOC-CH(OH)-CH(OH)-COOH}$) and 2,3-dichlorobutane each have symmetric ends: $1$ meso isomer + $1$ enantiomeric $d/l$ pair = $3$ stereoisomers (not $4$).`,
      String.raw`Only racemic ($dl$) mixtures can be separated (resolved) into active components using chiral bases like brucine/quinine; a single meso molecule cannot.`,
    ],
    examApplication:
      String.raw`Counting optically active isomers vs total stereoisomers for $\mathrm{CH_3CH(Cl)CH(Cl)CH_3}$ ($3$ stereoisomers, $2$ optically active) vs $\mathrm{CH_3CH(Br)CH(Cl)CH_3}$ ($4$ stereoisomers, all $4$ active).`,
    iiserTips:
      String.raw`Classic alkene stereochemistry link: cis-but-2-ene + $\mathrm{Br_2/CCl_4}$ (anti addition) gives racemic ($dl$) 2,3-dibromobutane, while trans-but-2-ene + $\mathrm{Br_2/CCl_4}$ gives meso 2,3-dibromobutane!`,
    commonTrap:
      String.raw`Trying to resolve a meso compound into $(d)$ and $(l)$ fractions or assigning equal boiling points to diastereomers.`,
    crossRefs: ['hx-21', 'hx-23', 'hx-25'],
    isHighYield: true,
  },
  {
    id: 'hx-25',
    chapterId: 15,
    moduleId: 5,
    category: 'Reaction Stereochemistry',
    title: String.raw`Walden Inversion ($S_N2$), Racemisation ($S_N1$) & Off-Centre Retention vs Sign Flip`,
    latex: String.raw`S_N2\implies 100\%\text{ Inversion};\qquad S_N1\implies \text{Racemisation};\qquad \text{No bond cut at } C^*\implies 100\%\text{ Retention}\;\;(\text{even if } (+) \leftrightarrow (-))`,
    description:
      String.raw`Stereochemical outcomes follow mechanism strictly: $S_N2$ produces inversion of configuration, $S_N1$ produces racemisation via planar carbocation, and any reaction breaking bonds AWAY from the chiral carbon gives 100% retention -- regardless of whether the $(+)/(-)$ rotation sign changes.`,
    variables: [
      { symbol: String.raw`\text{Retention}`, meaning: String.raw`3D spatial bond geometry around $C^*$ remains identical (e.g. $(-)$-2-methylbutan-1-ol $+\ \mathrm{HCl} \to (+)$-1-chloro-2-methylbutane)`, unit: String.raw`\text{Bonds kept}` },
      { symbol: String.raw`\text{Inversion}`, meaning: String.raw`Backside $S_N2$ flips umbrella geometry around $C^*$`, unit: String.raw`S_N2` },
      { symbol: String.raw`\text{Sign }(+) \leftrightarrow (-)`, meaning: String.raw`Depends ONLY on polarimeter measurement of the new molecule; cannot prove inversion alone`, unit: String.raw`\text{Experimental}` },
    ],
    validity: [
      String.raw`Note CIP priority caveat: swapping $-\mathrm{Br}$ (priority 1) for $-\mathrm{SH}$ or $-\mathrm{CN}$ (lower priority than $-\mathrm{COOEt}$?) can occasionally leave $R/S$ letter unchanged despite geometric inversion, or invert $R/S$ during retention -- always follow 3D bond geometry.`,
    ],
    examApplication:
      String.raw`NCERT benchmark: converting $(-)$-2-methylbutan-1-ol (chiral at C-2) using $\mathrm{HCl}$ changes $\mathrm{C1-OH}$ to $\mathrm{C1-Cl}$ giving $(+)$-1-chloro-2-methylbutane; this is STILL 100% Retention because no bond to C-2 broke.`,
    iiserTips:
      String.raw`Also recall $S_N1$ solvolysis frequently yields slight net inversion ($55:45$ to $70:30$) due to tight ion-pair shielding by the departing $\mathrm{X^-}$ anion on the front face.`,
    commonTrap:
      String.raw`Seeing $(-) \to (+)$ in the NCERT 2-methylbutan-1-ol example and mistakenly picking "Walden Inversion" on the MCQ.`,
    crossRefs: ['hx-11', 'hx-16', 'hx-17', 'hx-21'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: ELIMINATION, GRIGNARD, WURTZ-FITTIG & HALOARENE REACTIONS
  // =====================================================================
  {
    id: 'hx-26',
    chapterId: 15,
    moduleId: 6,
    category: 'Elimination Reactions',
    title: String.raw`Zaitsev (Saytzeff) $\beta$-Dehydrohalogenation & Alcoholic vs Aqueous KOH`,
    latex: String.raw`\mathrm{CH_3CH_2CH_2CH(Br)CH_3} \xrightarrow{\mathrm{alc.\ KOH},\;\Delta} \underbrace{\mathrm{CH_3CH_2CH=CHCH_3}}_{\text{Pent-2-ene (81\%, Major Zaitsev)}} + \underbrace{\mathrm{CH_3CH_2CH_2CH=CH_2}}_{\text{Pent-1-ene (19\%)}}`,
    description:
      String.raw`Heating a haloalkane with alcoholic $\mathrm{KOH}$ removes a $\beta$-hydrogen and $\alpha$-halogen cleanly via anti-periplanar $E2$ elimination. By Zaitsev's rule, the major alkene carries the maximum number of alkyl substituents ($\alpha$-C-H hyperconjugation) across the $\mathrm{C=C}$ bond.`,
    variables: [
      { symbol: String.raw`\mathrm{alc.\ KOH},\;\Delta`, meaning: String.raw`Ethoxide equilibrium ($\mathrm{C_2H_5O^-}$) is a stronger, hotter base favouring $E2$ elimination`, unit: String.raw`\text{Alkene}` },
      { symbol: String.raw`\mathrm{aq.\ KOH}`, meaning: String.raw`Solvated hydroxide favours nucleophilic substitution ($S_N$) on $1^\circ/2^\circ$ substrates`, unit: String.raw`\text{Alcohol}` },
      { symbol: String.raw`E2\text{ ease}`, meaning: String.raw`$3^\circ\ \mathrm{RX} > 2^\circ\ \mathrm{RX} > 1^\circ\ \mathrm{RX}$; leaving group $\mathrm{R-I > R-Br > R-Cl > R-F}$`, unit: String.raw`\text{Stability}` },
    ],
    validity: [
      String.raw`Exception (Hofmann rule): using bulky bases ($t\text{-}\mathrm{BuO^-K^+}$) OR poorly leaving fluorides ($\mathrm{R-F}$) switches major product to the less substituted terminal alkene.`,
      String.raw`Anti-periplanar ($180^\circ$) $\mathrm{H-\beta-C-C_\alpha-X}$ alignment is stereochemically required for concerted $E2$.`,
    ],
    examApplication:
      String.raw`Predicting regioisomer yields (81% pent-2-ene vs 19% pent-1-ene) and stereoisomer selectivities in cyclohexyl $E2$ (anti-H required).`,
    iiserTips:
      String.raw`When a substrate ($3^\circ$ halide + strong hot alkoxide/base) collides in $S_N$ vs $E2$, elimination wins cleanly ($t\text{-}\mathrm{BuBr + EtO^-Na^+} \to$ 2-methylpropene!).`,
    commonTrap:
      String.raw`Treating 2-bromopentane with alcoholic KOH and drawing pentan-2-ol, or picking pent-1-ene as the major elimination isomer.`,
    crossRefs: ['hx-12', 'hx-20', 'hx-28'],
    isHighYield: true,
  },
  {
    id: 'hx-27',
    chapterId: 15,
    moduleId: 6,
    category: 'Organometallics',
    title: String.raw`Grignard Reagent ($\mathrm{R-Mg-X}$): Dry Ether Umpolung & Protic Quench Law`,
    latex: String.raw`\mathrm{R-X + Mg \xrightarrow{\text{dry } \mathrm{Et_2O}} \overset{\delta-}{\mathrm{R}}-\overset{\delta+}{\mathrm{Mg}}\mathrm{X}};\qquad \mathrm{RMgX + H-A} \longrightarrow \mathrm{R-H + Mg(A)X}\quad (\mathrm{HA = H_2O, ROH, RNH_2, HC\equiv CH})`,
    description:
      String.raw`Reacting haloalkanes or bromoarenes with Mg turnings in strictly dry diethyl ether or THF reverses carbon's polarity (umpolung) from electrophilic $\mathrm{C^{\delta+}}$ to strongly nucleophilic/basic $\mathrm{C^{\delta-}}$. Grignards quantitatively deprotonate ANY active acid hydrogen ($\mathrm{p}K_a < 25$).`,
    variables: [
      { symbol: String.raw`\text{Dry }\mathrm{Et_2O/THF}`, meaning: String.raw`Ether lone pairs coordinate electron-deficient $\mathrm{Mg^{2+}}$ stabilising the reagent`, unit: String.raw`\text{Anhydrous}` },
      { symbol: String.raw`\mathrm{D_2O}\text{ isotopic probe}`, meaning: String.raw`$\mathrm{RMgX + D_2O \to R-D + Mg(OD)X}$ introduces deuterium cleanly at the halogen site`, unit: String.raw`1:1\text{ mol}` },
      { symbol: String.raw`\text{Active-H count}`, meaning: String.raw`Each $-\mathrm{OH, -NH_2, -SH, -COOH, -C\equiv CH}$ liberates $1\text{ mol}$ $\mathrm{CH_4}$ from excess $\mathrm{CH_3MgBr}$`, unit: String.raw`\text{Zerewitinoff}` },
    ],
    validity: [
      String.raw`Halide reactivity with Mg: $\mathrm{R-I > R-Br > R-Cl > Ar-Br \gg Ar-Cl}$ (chlorobenzene requires boiling THF instead of diethyl ether).`,
      String.raw`Grignard formation CANNOT occur in molecules containing unmasked $-\mathrm{OH}$, $-\mathrm{COOH}$, $-\mathrm{NH_2}$, or $-\mathrm{SH}$ groups.`,
    ],
    examApplication:
      String.raw`Zerewitinoff gas stoichiometry ($2\text{ mol}$ $\mathrm{CH_4}$ from ethylene glycol + excess $\mathrm{CH_3MgI}$) and isotopic deuteration ($\mathrm{C_6H_5Br \to C_6H_5MgBr \xrightarrow{D_2O} C_6H_5D}$).`,
    iiserTips:
      String.raw`With $1\text{ equiv}$ $\mathrm{CO_2}$ followed by $\mathrm{H_3O^+}$, $\mathrm{RMgX}$ gives $\mathrm{RCOOH}$ (+1 carbon!); with $\mathrm{HCHO} \to 1^\circ\text{ ROH}$; other aldehydes $\to 2^\circ\text{ ROH}$; ketones $\to 3^\circ\text{ ROH}$.`,
    commonTrap:
      String.raw`Preparing a Grignard reagent from 4-bromophenol without first protecting $-\mathrm{OH}$, or forgetting $\mathrm{C_2H_5MgBr + H_2O \to C_2H_6 + Mg(OH)Br}$.`,
    crossRefs: ['hx-26', 'hx-28', 'hx-29'],
    isHighYield: true,
  },
  {
    id: 'hx-28',
    chapterId: 15,
    moduleId: 6,
    category: 'Metal Couplings',
    title: String.raw`Wurtz, Wurtz-Fittig & Fittig Sodium Coupling Syntheses`,
    latex: String.raw`\begin{aligned} \text{Wurtz:}&\quad 2\,\mathrm{R-X + 2Na \xrightarrow{\text{dry ether}} R-R + 2NaX} \\ \text{Wurtz-Fittig:}&\quad \mathrm{Ar-X + R-X + 2Na \xrightarrow{\text{dry ether}} Ar-R + 2NaX} \\ \text{Fittig:}&\quad 2\,\mathrm{Ar-X + 2Na \xrightarrow{\text{dry ether}} Ar-Ar + 2NaX}\;(\text{Biphenyl}) \end{aligned}`,
    description:
      String.raw`Sodium metal in dry ether couples alkyl halides to symmetrical higher alkanes (Wurtz), mixed alkyl+aryl halides to alkylarenes (Wurtz-Fittig), and two aryl halides to biaryls (Fittig). Notice Wurtz cleanly synthesises ONLY even-carbon symmetrical alkanes.`,
    variables: [
      { symbol: String.raw`\text{Wurtz-Fittig}`, meaning: String.raw`$\mathrm{PhBr + CH_3Br + 2Na \to PhCH_3}$ (toluene + minor biphenyl & ethane)`, unit: String.raw`\text{Alkylarene}` },
      { symbol: String.raw`\text{Fittig}`, meaning: String.raw`Two aryl halide rings join directly forming $\mathrm{Ph-Ph}$ (biphenyl)`, unit: String.raw`\text{Biaryl}` },
      { symbol: String.raw`3^\circ\text{ alkyl fail}`, meaning: String.raw`Strongly basic $\mathrm{R^-Na^+}$ triggers disproportionation / $E2$ alkene instead of $\mathrm{R-R}$`, unit: String.raw`\text{E2 trap}` },
    ],
    validity: [
      String.raw`Reacting two DIFFERENT alkyl halides ($\mathrm{RX + R'X + 2Na}$) yields an unselective statistical mix of $\mathrm{R-R}$, $\mathrm{R'-R'}$, and $\mathrm{R-R'}$.`,
      String.raw`Intramolecular Wurtz on $1,3$- or $1,4$-dihalides closes strained rings ($\mathrm{BrCH_2CH_2CH_2Br + Na \to}$ cyclopropane!).`,
    ],
    examApplication:
      String.raw`Spotting why methane ($\mathrm{CH_4}$) and $t\text{-Bu}-t\text{-Bu}$ (via $3^\circ$-RX) cannot be prepared efficiently via standard Wurtz synthesis.`,
    iiserTips:
      String.raw`To make unsymmetrical alkanes ($n$-pentane or 2-methylhexane) cleanly without mixed products, substitute the Corey-House lithium dialkylcuprate ($\mathrm{R_2CuLi + R'X}$) route!`,
    commonTrap:
      String.raw`Assuming $\mathrm{CH_3CH_2Br + CH_3Br + Na}$ gives 100% pure propane without forming ethane and $n$-butane.`,
    crossRefs: ['hx-26', 'hx-27', 'hx-29'],
    isHighYield: true,
  },
  {
    id: 'hx-29',
    chapterId: 15,
    moduleId: 6,
    category: 'Haloarene Reactivity',
    title: String.raw`Haloarene Inertness, Dow Harsh Conditions & $o/p$-Nitro $S_N\mathrm{Ar}$ Ladder`,
    latex: String.raw`\mathrm{Ar-Cl} \xrightarrow[\text{temp drop per } o/p\text{-}\mathrm{NO_2}]{\mathrm{aq.\ NaOH}} \mathrm{Ar-OH}:\quad 623\text{ K (}0\mathrm{)} \to 443\text{ K (}1\mathrm{)} \to 368\text{ K (}2\mathrm{)} \to 323\text{ K warm }\mathrm{H_2O}\text{ (}3\mathrm{)}`,
    description:
      String.raw`Aryl halides resist mild $S_N1/S_N2$ for four reasons: $+R$ partial $\mathrm{C=Cl^+}$ bond ($169\text{ pm}$), higher electronegativity of $sp^2$ C, unstable phenyl cation, and $\pi$-cloud repulsion of incoming $\mathrm{Nu^-}$. Only strongly $-R$ groups ($\mathrm{-NO_2}$) placed ortho or para stabilise the Meisenheimer carbanion and sharply slash hydrolysis temperature.`,
    variables: [
      { symbol: String.raw`0\text{-}\mathrm{NO_2}\text{ (Dow)}`, meaning: String.raw`Chlorobenzene + $\mathrm{NaOH}$ needs $623\text{ K}$, $300\text{ atm}$, then $\mathrm{H^+}$ to give phenol`, unit: String.raw`623\text{ K}` },
      { symbol: String.raw`1\text{ }p\text{-}\mathrm{NO_2}`, meaning: String.raw`4-chloronitrobenzene hydrolyses at $443\text{ K}$ ($\mathrm{aq.\ NaOH}$)`, unit: String.raw`443\text{ K}` },
      { symbol: String.raw`2\text{ }o,p\text{-}\mathrm{NO_2}`, meaning: String.raw`2,4-dinitrochlorobenzene hydrolyses at $368\text{ K}$`, unit: String.raw`368\text{ K}` },
      { symbol: String.raw`3\text{ }o,o',p\text{-}\mathrm{NO_2}`, meaning: String.raw`2,4,6-trinitrochlorobenzene (picryl chloride) hydrolyses in warm water ($323\text{ K}$)`, unit: String.raw`323\text{ K}` },
    ],
    validity: [
      String.raw`CRITICAL: $m$-chloronitrobenzene does NOT undergo facile $S_N\mathrm{Ar}$ because negative charge in the Meisenheimer ring hits only ortho and para carbons relative to $-\mathrm{Cl}$.`,
      String.raw`Halide reactivity in addition-elimination $S_N\mathrm{Ar}$ REVERSES alkyl $S_N1/S_N2$: $\mathrm{Ar-F > Ar-Cl > Ar-Br > Ar-I}$ (C--F addition step is RDS!).`,
    ],
    examApplication:
      String.raw`Ranking hydrolysis rates of $p$-chloronitrobenzene vs $m$-chloronitrobenzene vs 2,4-dinitrochlorobenzene vs chlorobenzene in $\mathrm{aq.\ NaOH}$.`,
    iiserTips:
      String.raw`Do NOT miss the halogen reactivity inversion in $S_N\mathrm{Ar}$: nucleophilic attack forming the Meisenheimer anion is rate-determining, so strongly inductive $\mathrm{F}$ makes ipso-C most $\delta^+$ and reacts FASTEST ($\mathrm{Ar-F \gg Ar-I}$).`,
    commonTrap:
      String.raw`Thinking $m$-nitrochlorobenzene activates hydrolysis like $p$-nitrochlorobenzene, or forgetting that $\mathrm{NaOH}$ workup first makes phenoxide ($\mathrm{ArO^-Na^+}$) needing $\mathrm{H^+}$ acidification.`,
    crossRefs: ['hx-02', 'hx-07', 'hx-30'],
    isHighYield: true,
  },
  {
    id: 'hx-30',
    chapterId: 15,
    moduleId: 6,
    category: 'Haloarene EAS',
    title: String.raw`Haloarene EAS Dichotomy: Deactivating ($-I > +R$) Yet $o,p$-Directing ($+R$)`,
    latex: String.raw`\text{Rate vs Benzene: } -I > +R \implies \text{Slower EAS};\qquad \text{Orientation: } +R\text{ stabilises }\sigma^+\implies \text{para (major) + ortho}`,
    description:
      String.raw`Halogens are the famous exception among EAS substituents: they pull electron density out of the ring strongly by $-I$ (making chlorobenzene slower than benzene in nitration, halogenation, sulfonation, and Friedel-Crafts), yet donate lone pairs via $+R$ exclusively to ortho and para positions in the arenium ion.`,
    variables: [
      { symbol: String.raw`\text{Reactivity } (-I)`, meaning: String.raw`Inductive electron withdrawal destabilises ALL arenium ions relative to $\mathrm{C_6H_6}$`, unit: String.raw`\text{Deactivator}` },
      { symbol: String.raw`\text{Orientation } (+R)`, meaning: String.raw`Resonance halonium contributor ($\mathrm{C=Cl^+}$) forms ONLY for $o/p$-attack, making $p$-product major`, unit: String.raw`o,p\text{-director}` },
      { symbol: String.raw`\text{Friedel-Crafts}`, meaning: String.raw`Works on $\mathrm{PhCl + CH_3Cl/AlCl_3}$ (unlike $-\mathrm{NO_2}$), giving $p$-chlorotoluene major`, unit: String.raw`\text{EAS}` },
    ],
    validity: [
      String.raw`Because $o$-substitution suffers steric hindrance next to bulky $-\mathrm{Cl}$ (and $-\mathrm{SO_3H}$ in sulfonation), the $p$-isomer is consistently major in chlorination, nitration, sulfonation, and Friedel-Crafts acylation/alkylation.`,
    ],
    examApplication:
      String.raw`Predicting major product and relative rate sequence: Anisole $>$ Toluene $>$ Benzene $>$ Chlorobenzene $>$ Nitrobenzene toward $\mathrm{HNO_3/H_2SO_4}$.`,
    iiserTips:
      String.raw`Even though rate is $-I$ controlled, look carefully at $\mathrm{Ph-Cl}$ resonance during $o/p$-attack: only the halogen lone pair delocalises the positive charge over a fourth resonance structure.`,
    commonTrap:
      String.raw`Treating $-\mathrm{Cl}$ as a meta-director merely because it deactivates benzene toward electrophiles.`,
    crossRefs: ['hx-05', 'hx-14', 'hx-29'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 7: POLYHALOGEN COMPOUNDS, CFCs & DDT
  // =====================================================================
  {
    id: 'hx-31',
    chapterId: 15,
    moduleId: 7,
    category: 'Polyhalomethanes',
    title: String.raw`Dichloromethane ($\mathrm{CH_2Cl_2}$) & Polychloromethane Property Ladder`,
    latex: String.raw`\rho:\;\mathrm{CH_2Cl_2}\ (1.336) < \mathrm{CHCl_3}\ (1.489) < \mathrm{CCl_4}\ (1.595\text{ g/mL});\qquad \mu:\;\mathrm{CH_3Cl} > \mathrm{CH_2Cl_2} > \mathrm{CHCl_3} > \mathrm{CCl_4}=0`,
    description:
      String.raw`Dichloromethane (methylene chloride) is widely used as a paint remover, propellant, process solvent for drugs, and metal degreaser. Direct human inhalation harms the central nervous system, causing tingling, dizziness, numbness, and elevated blood carboxyhaemoglobin via metabolism to $\mathrm{CO}$.`,
    variables: [
      { symbol: String.raw`\mathrm{CH_2Cl_2}`, meaning: String.raw`Boiling point $313\text{ K}$ ($40^\circ\mathrm{C}$); volatile dense solvent ($\rho = 1.336\text{ g/mL}$)`, unit: String.raw`\text{bp } 313\text{ K}` },
      { symbol: String.raw`\text{CNS \& Ocular}`, meaning: String.raw`Higher concentrations impair hearing/vision; liquid skin contact causes intense burning/redness`, unit: String.raw`\text{Toxicity}` },
    ],
    validity: [
      String.raw`All three liquid polychloromethanes ($\mathrm{CH_2Cl_2, CHCl_3, CCl_4}$) sink below aqueous layers during organic extraction.`,
    ],
    examApplication:
      String.raw`Match-the-column NCERT toxicity questions linking $\mathrm{CH_2Cl_2}$ (paint stripper + CNS/vision impairment), $\mathrm{CHCl_3}$ (anaesthetic replaced by ether due to phosgene/liver injury), and $\mathrm{CCl_4}$ (Pyrene extinguisher / liver cancer).`,
    iiserTips:
      String.raw`Note the opposing trends across the chloromethane series: boiling point & density climb strictly $\mathrm{CH_3Cl \to CCl_4}$, while dipole moment drops strictly $\mathrm{CH_3Cl \to CCl_4}$!`,
    commonTrap:
      String.raw`Confusing $\mathrm{CH_2Cl_2}$ (dipolar, $1.60\text{ D}$) with $\mathrm{CCl_4}$ (zero dipole) or misstating which layer it forms with water.`,
    crossRefs: ['hx-07', 'hx-08', 'hx-10', 'hx-32'],
    isHighYield: false,
  },
  {
    id: 'hx-32',
    chapterId: 15,
    moduleId: 7,
    category: 'Polyhalomethanes',
    title: String.raw`Chloroform ($\mathrm{CHCl_3}$) Photo-Oxidation to Phosgene & Ethanol Preservation`,
    latex: String.raw`\mathrm{2\,CHCl_3 + O_2} \xrightarrow{\text{light } h\nu} \underbrace{\mathrm{2\,COCl_2}}_{\text{Phosgene (toxic)}} + \mathrm{2\,HCl};\qquad \mathrm{COCl_2 + 2\,C_2H_5OH \longrightarrow (C_2H_5O)_2CO + 2\,HCl}`,
    description:
      String.raw`Chloroform slowly oxidises in air and sunlight to form intensely poisonous carbonyl chloride (phosgene, $\mathrm{COCl_2}$). Laboratory reagent bottles are therefore dark amber glass, filled completely to the brim (excluding air), and spiked with $\sim 1\%$ ethanol to convert any trace phosgene into harmless diethyl carbonate.`,
    variables: [
      { symbol: String.raw`\mathrm{COCl_2}`, meaning: String.raw`Phosgene (carbonyl chloride): lethal lung-injuring gas formed from $h\nu + \mathrm{O_2}$`, unit: String.raw`\text{Toxin}` },
      { symbol: String.raw`\text{Dark bottle + brim}`, meaning: String.raw`Dark glass blocks UV light; brim-filling eliminates $\mathrm{O_2}$ headspace`, unit: String.raw`\text{Physical guard}` },
      { symbol: String.raw`1\%\ \mathrm{C_2H_5OH}`, meaning: String.raw`Scavenger ethanol yields non-toxic diethyl carbonate $\mathrm{(C_2H_5O)_2C=O}$`, unit: String.raw`\text{Chemical guard}` },
    ],
    validity: [
      String.raw`Metabolically, $\mathrm{CHCl_3}$ is also oxidised by hepatic cytochrome P450 enzymes directly into phosgene, explaining why medical anaesthesia switched away from chloroform.`,
      String.raw`Pure $\mathrm{CHCl_3}$ gives ZERO white precipitate with $\mathrm{AgNO_3}$; stale phosgene-contaminated $\mathrm{CHCl_3}$ (containing $\mathrm{HCl}$) turns $\mathrm{AgNO_3}$ cloudy!`,
    ],
    examApplication:
      String.raw`Multi-part NCERT/IAT check: (1) write balanced $\mathrm{CHCl_3 + O_2}$ equation, (2) state the exact role of $1\%$ ethanol, and (3) distinguish pure vs spoiled chloroform using $\mathrm{AgNO_3}$.`,
    iiserTips:
      String.raw`Notice a second reaction of chloroform: boiling with $\mathrm{KOH}$ + $1^\circ$ amine ($\mathrm{RNH_2}$) triggers the foul-smelling Carbylamine isocyanide test ($\mathrm{R-NC}$).`,
    commonTrap:
      String.raw`Saying ethanol simply acts as an antioxidant preventing $\mathrm{O_2}$ oxidation directly rather than scavenging formed $\mathrm{COCl_2}$ into diethyl carbonate, or thinking $\mathrm{CHCl_3}$ tests positive with $\mathrm{AgNO_3}$ when pure.`,
    crossRefs: ['hx-31', 'hx-33'],
    isHighYield: true,
  },
  {
    id: 'hx-33',
    chapterId: 15,
    moduleId: 7,
    category: 'Polyhalomethanes',
    title: String.raw`Iodoform ($\mathrm{CHI_3}$) Antiseptic Action & $\mathrm{CCl_4}$ Steam Phosgene Trap`,
    latex: String.raw`\mathrm{CHI_3 \text{ antiseptic}} \iff \text{slow liberation of }\mathrm{I_2};\qquad \mathrm{CCl_4 + H_2O\;(steam,\;\Delta)} \longrightarrow \mathrm{COCl_2 + 2\,HCl}`,
    description:
      String.raw`Triiodomethane (iodoform, yellow crystalline solid) was historically applied as an antiseptic dressing because it slowly releases free iodine ($\mathrm{I_2}$) rather than acting intrinsically itself. Tetrachloromethane ($\mathrm{CCl_4}$, Pyrene) extinguishes electrical/oil fires but releases deadly phosgene ($\mathrm{COCl_2}$) on contacting hot metal + steam.`,
    variables: [
      { symbol: String.raw`\mathrm{CHI_3}`, meaning: String.raw`Pale yellow ppt ($\text{mp } 392\text{ K}$) with medicinal odour; antiseptic due to free $\mathrm{I_2}$`, unit: String.raw`\text{Solid}` },
      { symbol: String.raw`\mathrm{CCl_4}`, meaning: String.raw`Non-flammable $\mathrm{sp^3}$ tetrachloromethane ($\mu = 0\text{ D}$, $\rho = 1.595\text{ g/mL}$)`, unit: String.raw`\text{Fire hazard}` },
      { symbol: String.raw`\mathrm{CCl_4}\text{ toxicity}`, meaning: String.raw`Induces liver cancer, cardiac arrhythmia, and ozone depletion when vented`, unit: String.raw`\text{Banned use}` },
    ],
    validity: [
      String.raw`Iodoform is produced synthetically from methyl ketones ($\mathrm{CH_3COR}$) or $\mathrm{CH_3CH(OH)R}$ ethanol/secondary alcohols using $\mathrm{I_2 + NaOH}$.`,
      String.raw`Always ventilate rooms thoroughly after using $\mathrm{CCl_4}$ Pyrene extinguishers on hot surfaces to flush out $\mathrm{COCl_2}$.`,
    ],
    examApplication:
      String.raw`NCERT reasoning: "Iodoform has been replaced by other iodine formulations -- why did $\mathrm{CHI_3}$ work in the first place, and why was it replaced?" (Slow $\mathrm{I_2}$ release gave antiseptic action, but objectionable smell prompted replacement).`,
    iiserTips:
      String.raw`Memorise BOTH routes generating phosgene ($\mathrm{COCl_2}$): (1) $\mathrm{CHCl_3 + O_2}/h\nu$ and (2) $\mathrm{CCl_4 + H_2O}$ (hot steam/iron).`,
    commonTrap:
      String.raw`Claiming $\mathrm{CHI_3}$ molecules themselves kill bacteria or forgetting that $\mathrm{CCl_4}$ yields $\mathrm{COCl_2}$ with hot water vapour.`,
    crossRefs: ['hx-31', 'hx-32', 'hx-34'],
    isHighYield: true,
  },
  {
    id: 'hx-34',
    chapterId: 15,
    moduleId: 7,
    category: 'Freons & Ozone',
    title: String.raw`Freon-12 ($\mathrm{CCl_2F_2}$) Swarts Synthesis & Catalytic $\mathrm{Cl\cdot}$ Ozone Depletion`,
    latex: String.raw`\mathrm{3\,CCl_4 + 2\,SbF_3} \xrightarrow{\mathrm{SbCl_5}} \mathrm{3\,CCl_2F_2 + 2\,SbCl_3};\qquad \mathrm{CCl_2F_2} \xrightarrow{h\nu} \mathrm{\cdot CClF_2 + Cl\cdot};\quad \begin{cases} \mathrm{Cl\cdot + O_3 \to ClO\cdot + O_2} \\ \mathrm{ClO\cdot + O \to Cl\cdot + O_2} \end{cases}`,
    description:
      String.raw`Freons (chlorofluorocarbons of methane and ethane, led by Freon-12 $\mathrm{CCl_2F_2}$) are extremely inert, non-toxic, low-boiling gases manufactured from $\mathrm{CCl_4}$ via Swarts reaction. In the stratosphere, UV light homolyses the weaker $\mathrm{C-Cl}$ bond, freeing catalytic $\mathrm{Cl\cdot}$ radicals that destroy thousands of $\mathrm{O_3}$ molecules per radical.`,
    variables: [
      { symbol: String.raw`\mathrm{CCl_2F_2}`, meaning: String.raw`Freon-12 (dichlorodifluoromethane), most common historical refrigerant`, unit: String.raw`\text{CFC-12}` },
      { symbol: String.raw`\mathrm{Cl\cdot}\text{ cycle}`, meaning: String.raw`Radical chain catalyst regenerated at step 2; net reaction: $\mathrm{O_3 + O \to 2\,O_2}$`, unit: String.raw`\sim 10^5\ \mathrm{O_3}` },
      { symbol: String.raw`\text{Why C-Cl breaks}`, meaning: String.raw`$\mathrm{C-Cl}$ ($351\text{ kJ/mol}$) cleaves under stratospheric UV while stronger $\mathrm{C-F}$ ($452\text{ kJ/mol}$) resists`, unit: String.raw`\text{UV } < 230\text{ nm}` },
    ],
    validity: [
      String.raw`HFCs ($\mathrm{CF_3CH_2F}$, HFC-134a) contain NO chlorine, eliminating the $\mathrm{Cl\cdot}$ ozone catalytic cycle.`,
      String.raw`Naming code rule-of-90 for CFC-$xyz$: $\mathrm{C} = x+1$, $\mathrm{H} = y-1$, $\mathrm{F} = z$; remaining valences are $\mathrm{Cl}$ (Freon-12 = CFC-012 $\implies 1\mathrm{C}, 0\mathrm{H}, 2\mathrm{F}, 2\mathrm{Cl}$).`,
    ],
    examApplication:
      String.raw`Decoding CFC numbers (Freon-11 $\to \mathrm{CCl_3F}$; Freon-12 $\to \mathrm{CCl_2F_2}$; Freon-114 $\to \mathrm{C_2Cl_2F_4}$), writing the Swarts equation, and proving $\mathrm{Cl\cdot}$ regeneration.`,
    iiserTips:
      String.raw`Apply the Rule of 90 instantly: add $90$ to the Freon number! E.g. Freon-12 + 90 = 102 $\implies 1\text{ C}, 0\text{ H}, 2\text{ F}$ $\implies$ fill remaining 2 bonds with $\mathrm{Cl}$ = $\mathrm{CCl_2F_2}$.`,
    commonTrap:
      String.raw`Writing $\mathrm{F\cdot}$ radicals instead of $\mathrm{Cl\cdot}$ radicals for CFC ozone destruction, or misidentifying Freon-12 as $\mathrm{CF_4}$ or $\mathrm{CHClF_2}$.`,
    crossRefs: ['hx-06', 'hx-13', 'hx-35'],
    isHighYield: true,
  },
  {
    id: 'hx-35',
    chapterId: 15,
    moduleId: 7,
    category: 'Polyhalogen Pesticides',
    title: String.raw`$p,p^\prime$-DDT Synthesis, 5-Chlorine Formula & Lipophilic Biomagnification`,
    latex: String.raw`\mathrm{Cl_3C-CHO} + 2\,\mathrm{C_6H_5Cl} \xrightarrow{\text{conc. }\mathrm{H_2SO_4}} \mathrm{Cl_3C-CH(C_6H_4Cl)_2 + H_2O};\qquad \text{5 Cl atoms},\quad \mathrm{C_{14}H_9Cl_5}`,
    description:
      String.raw`$p,p^\prime$-Dichlorodiphenyltrichloroethane (DDT) is synthesised by acid-catalysed condensation of 1 mole chloral ($\mathrm{Cl_3CCHO}$) with 2 moles chlorobenzene. Its 2 aryl $\mathrm{C-Cl}$ bonds resist biodegradation while non-polar lipophilicity causes cumulative fatty-tissue biomagnification up food chains.`,
    variables: [
      { symbol: String.raw`\text{IUPAC Name}`, meaning: String.raw`2,2-bis(4-chlorophenyl)-1,1,1-trichloroethane (or 1,1,1-trichloro-2,2-bis(4-chlorophenyl)ethane)`, unit: String.raw`\mathrm{C_{14}H_9Cl_5}` },
      { symbol: String.raw`\text{Chlorine count}`, meaning: String.raw`Three aliphatic Cl ($\mathrm{-CCl_3}$) plus two para-aryl Cl = $5\text{ Cl}$ total (4 in DDT name? NO -- 5!)`, unit: String.raw`5\text{ Cl}` },
      { symbol: String.raw`\text{Biomagnification}`, meaning: String.raw`Insoluble in water ($0\%$ excretion), stored in animal adipose fat, intensifying across trophic levels`, unit: String.raw`\text{Persistent}` },
    ],
    validity: [
      String.raw`Structure contains ZERO double bonds outside the two benzene rings ($\mathrm{IHD} = 2 \times 4 = 8$).`,
      String.raw`First synthesised in 1873; insecticidal power discovered by Paul Muller (1939, Nobel Prize 1948); later banned due to resistance and eggshell thinning in raptors.`,
    ],
    examApplication:
      String.raw`Direct JEE/IAT structural count questions: number of $sp^2$ carbons ($12$), $sp^3$ carbons ($2$), $\mathrm{Cl}$ atoms ($5$), and starting reactants (chloral + 2 chlorobenzene) in DDT.`,
    iiserTips:
      String.raw`DDT dehydrochlorination trap: treating DDT with $\mathrm{alc.\ KOH}$ removes 1 HCl from $\mathrm{-CH-CCl_3}$ giving DDE ($\mathrm{(p\text{-}ClC_6H_4)_2C=CCl_2}$)!`,
    commonTrap:
      String.raw`Misreading "dichloro" + "trichloro" as only 3 chlorines instead of summing $2 + 3 = 5\text{ Cl}$ atoms, or drawing meta-substituted rings.`,
    crossRefs: ['hx-05', 'hx-30', 'hx-34'],
    isHighYield: true,
  },
];

// =========================================================================
// PART B: MASTER REFERENCE DATA MATRICES (8 TABLES)
// =========================================================================

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 'tbl-15-1',
    title: String.raw`C--X Bond Length, Bond Dissociation Enthalpy & Dipole Moment ($\mathrm{CH_3X}$ vs $\mathrm{Ph-X}$)`,
    subtitle: String.raw`Comparing physical bond metrics across Group 17 halides and $sp^3$ vs $sp^2$ hybridisation`,
    headers: ['Bond / Compound', 'Carbon Hybridisation', 'Bond Length (pm)', 'Bond Enthalpy (kJ/mol)', 'Dipole Moment (D)', 'Exam Priority'],
    rows: [
      [String.raw`\mathrm{CH_3-F}`, String.raw`sp^3`, '139', '452', '1.847', String.raw`\text{Strongest, shortest alkyl C--F; }\mu < \mathrm{CH_3Cl}`],
      [String.raw`\mathrm{CH_3-Cl}`, String.raw`sp^3`, '178', '351', '1.860', String.raw`\text{Peak dipole moment }\mu\text{ in series}`],
      [String.raw`\mathrm{CH_3-Br}`, String.raw`sp^3`, '193', '293', '1.830', String.raw`\text{Intermediate leaving group}`],
      [String.raw`\mathrm{CH_3-I}`, String.raw`sp^3`, '214', '234', '1.636', String.raw`\text{Weakest C--I; fastest } S_N1,\;S_N2,\;E2`],
      [String.raw`\mathrm{C_6H_5-Cl}`, String.raw`sp^2\ (+R)`, '169', '> 351', '1.69', String.raw`\text{Partial double bond resists } S_N1/S_N2`],
      [String.raw`\mathrm{C_6H_{11}-Cl}`, String.raw`sp^3`, '178', '351', '2.20', String.raw`\text{Alkyl cyclohexyl reference for }\mathrm{PhCl}`],
    ],
    keyTakeaway:
      String.raw`Dipole moment peaks at $\mathrm{CH_3Cl}$ ($1.860\text{ D}$) because larger bond length $d$ ($178\text{ vs }139\text{ pm}$) outweighs F's higher electronegativity, while leaving-group rate strictly follows bond weakness ($\mathrm{R-I > R-Br > R-Cl \gg R-F}$).`,
  },
  {
    id: 'tbl-15-2',
    title: String.raw`Boiling Point, Melting Point & Density Benchmarks (Haloalkanes & Dihalobenzenes)`,
    subtitle: String.raw`Dispersion mass, isomeric branching, crystal symmetry ($p$-isomer jump), and water layer density`,
    headers: ['Compound', 'Boiling Point (K)', 'Melting Point (K)', String.raw`$\rho$ at 293 K (g/mL)`, 'Water Layer', 'Governing Factor'],
    rows: [
      [String.raw`\mathrm{CH_3Cl}`, '249', '175', 'Gas (liq < 1)', 'Gas / floats', String.raw`\text{Max }\mu\text{ (1.86 D), lowest mass}`],
      [String.raw`\mathrm{CH_2Cl_2}`, '313', '178', '1.336', 'Bottom (sinks)', String.raw`\text{Higher dispersion vs }\mathrm{CH_3Cl}`],
      [String.raw`\mathrm{CHCl_3}`, '334', '210', '1.489', 'Bottom (sinks)', String.raw`\text{High mass; photo-oxidises to }\mathrm{COCl_2}`],
      [String.raw`\mathrm{CCl_4}`, '350', '250', '1.595', 'Bottom (sinks)', String.raw`\text{Non-polar }\mu=0\text{ yet max bp/density}`],
      [String.raw`1\text{-Bromobutane}\ (1^\circ)`, '375', '161', '1.275', 'Bottom', String.raw`\text{Extended chain = peak dispersion}`],
      [String.raw`2\text{-Br-}2\text{-Me-propane}\ (3^\circ)`, '346', '257', '1.220', 'Bottom', String.raw`\text{Spherical branching drops bp by 29 K}`],
      [String.raw`$n\text{-}\mathrm{C_3H_7Cl}$ vs $n\text{-}\mathrm{C_3H_7I}$`, '320 vs 375', '150 vs 172', '0.890 vs 1.747', 'Cl floats / I sinks', String.raw`\text{Monochloroalkanes < } 1.00\text{ g/mL}`],
      [String.raw`o / m / p\text{-}\mathrm{C_6H_4Cl_2}`, '453 / 446 / 448', '256 / 249 / 325', '> 1.24', 'Bottom / Solid', String.raw`p\text{-isomer packs tightly (+76 K mp jump)}`],
    ],
    keyTakeaway:
      String.raw`Boiling points depend on van der Waals surface area ($1^\circ > 2^\circ > 3^\circ$; $\mathrm{CCl_4 > CHCl_3 > CH_2Cl_2 > CH_3Cl}$); melting point jumps only at symmetric $p$-dichlorobenzene ($325\text{ K}$); monochlorides float while polychloro/bromo/iodo alkanes sink.`,
  },
  {
    id: 'tbl-15-3',
    title: String.raw`Master Preparation Routes for Alkyl & Aryl Halides`,
    subtitle: String.raw`Optimal reagents, co-products, stereochemical signatures, and forbidden combinations`,
    headers: ['Route / Name', 'Starting Material + Reagent', 'Major Product', 'Co-Product / Driver', 'Stereochem / Scope'],
    rows: [
      ['Darzens (neat)', String.raw`\mathrm{ROH + SOCl_2}`, String.raw`\mathrm{R-Cl}`, String.raw`\mathrm{SO_2\uparrow + HCl\uparrow}\text{ (purest)}`, String.raw`S_Ni\text{ Retention}`],
      ['Darzens (pyridine)', String.raw`\mathrm{ROH + SOCl_2 / Pyr}`, String.raw`\mathrm{R-Cl}`, String.raw`\mathrm{Pyr\cdot HCl + SO_2\uparrow}`, String.raw`S_N2\text{ Inversion}`],
      ['Phosphorus Tri/Pentahalide', String.raw`\mathrm{3\,ROH + PCl_3\ /\ + PCl_5}`, String.raw`\mathrm{R-Cl}`, String.raw`\mathrm{H_3PO_3}\text{ (3:1) vs }\mathrm{POCl_3 + HCl}\text{ (1:1)}`, String.raw`\text{Fails on phenol}`],
      ['Alkyl Iodide from ROH', String.raw`\mathrm{ROH + KI + 95\%\ H_3PO_4}`, String.raw`\mathrm{R-I}`, String.raw`\mathrm{KH_2PO_4 + H_2O}`, String.raw`\text{Never use }\mathrm{conc.\ H_2SO_4}`],
      ['Finkelstein Exchange', String.raw`\mathrm{R-Cl/Br + NaI / acetone}`, String.raw`\mathrm{R-I}`, String.raw`\mathrm{NaCl\downarrow / NaBr\downarrow}`, String.raw`S_N2\text{ Inversion}`],
      ['Swarts Fluorination', String.raw`\mathrm{R-Br/Cl + AgF / SbF_3}`, String.raw`\mathrm{R-F}`, String.raw`\mathrm{AgBr\downarrow / SbCl_3}`, String.raw`\text{Safe fluorination route}`],
      ['Sandmeyer / Gattermann', String.raw`\mathrm{ArN_2^+X^- + Cu_2X_2\ (or Cu)/HX}`, String.raw`\mathrm{Ar-Cl,\;Ar-Br}`, String.raw`\mathrm{N_2\uparrow}\text{ evolution}`, String.raw`\text{Diazotise at } 273-278\text{ K}`],
      ['Aryl Iodide & Fluoride', String.raw`\mathrm{ArN_2^+X^- + KI}\text{ (or }\mathrm{HBF_4}/\Delta\text{)}`, String.raw`\mathrm{Ar-I / Ar-F}`, String.raw`\mathrm{N_2\uparrow}\text{ (Balz-Schiemann: }\mathrm{BF_3}\text{)}`, String.raw`\text{No Cu needed for }\mathrm{ArI}`],
    ],
    keyTakeaway:
      String.raw`Thionyl chloride produces purest $\mathrm{R-Cl}$ via escaping gases; $\mathrm{KI + H_3PO_4}$ avoids iodine oxidation; Finkelstein dry acetone precipitates $\mathrm{NaCl/NaBr}$; Balz-Schiemann thermal decomposition is the sole clean $\mathrm{Ar-F}$ route.`,
  },
  {
    id: 'tbl-15-4',
    title: String.raw`$S_N2$ vs $S_N1$ vs $E2$ Competing Mechanism Matrix`,
    subtitle: String.raw`Comprehensive side-by-side comparison for kinetic, structural, solvent, and stereochemical problems`,
    headers: ['Feature', String.raw`$S_N2$ (Bimolecular)`, String.raw`$S_N1$ (Unimolecular)`, String.raw`$E2$ (Dehydrohalogenation)`],
    rows: [
      ['Rate Law', String.raw`\mathrm{Rate} = k[\mathrm{RX}][\mathrm{Nu^-}]`, String.raw`\mathrm{Rate} = k[\mathrm{RX}]`, String.raw`\mathrm{Rate} = k[\mathrm{RX}][\mathrm{Base^-}]`],
      ['Mechanism Steps', '1 concerted step (pentacoordinate TS)', '2 steps (planar sp^2 carbocation R^+ RDS)', '1 concerted anti-periplanar step'],
      ['Substrate Order', String.raw`\mathrm{CH_3X} > 1^\circ > 2^\circ \gg 3^\circ\text{ (dead)}`, String.raw`3^\circ \approx \text{Allyl/Benzyl} > 2^\circ \gg 1^\circ`, String.raw`3^\circ > 2^\circ > 1^\circ\text{ (alkene stability)}`],
      ['Leaving Group Speed', String.raw`\mathrm{R-I > R-Br > R-Cl \gg R-F}`, String.raw`\mathrm{R-I > R-Br > R-Cl \gg R-F}`, String.raw`\mathrm{R-I > R-Br > R-Cl \gg R-F}`],
      ['Favoured Solvent', 'Polar aprotic (DMSO, DMF, acetone)', 'Polar protic (H_2O, EtOH, HCOOH)', 'Alcoholic KOH / EtOH + heat'],
      ['Stereochemistry', '100% Walden Inversion', 'Racemisation (slight inversion bias)', 'Anti-periplanar -> Zaitsev (or Hofmann bulky base)'],
      ['Rearrangement', 'Never occurs', 'Common (1,2-H^- / CH_3^- shift in R^+)', 'Zero rearrangement in E2'],
    ],
    keyTakeaway:
      String.raw`Both $S_N2$ and $S_N1$ accelerate as $\mathrm{R-I > R-Br > R-Cl \gg R-F}$ and shine with allyl/benzyl substrates; solvent, temperature, base strength, and substrate crowding separate $S_N2$ (aprotic, $1^\circ$), $S_N1$ (protic, $3^\circ$), and $E2$ (hot alcoholic KOH).`,
  },
  {
    id: 'tbl-15-5',
    title: String.raw`Ambident & Common Nucleophilic Substitution Reagents`,
    subtitle: String.raw`Predicting $\mathrm{C}$ vs $\mathrm{N}$ and $\mathrm{O}$ vs $\mathrm{N}$ bond regioselectivity on $\mathrm{R-X}$`,
    headers: ['Reagent', 'Reactive Type', 'Product Formula', 'Product Class / IUPAC', 'Distinguishing Reaction / Test'],
    rows: [
      [String.raw`\mathrm{KCN}`, String.raw`\text{Ionic }\mathrm{CN^-}\text{ (C attacks)}`, String.raw`\mathrm{R-CN}`, 'Alkane nitrile', String.raw`\xrightarrow{\mathrm{LiAlH_4}} \mathrm{RCH_2NH_2}\ (1^\circ\text{ amine})`],
      [String.raw`\mathrm{AgCN}`, String.raw`\text{Covalent }\mathrm{Ag-C}\text{ (N attacks)}`, String.raw`\mathrm{R-N\equiv C}`, 'Alkyl isocyanide', String.raw`\text{Foul odour};\;\xrightarrow{\mathrm{LiAlH_4}} \mathrm{RNHCH_3}\ (2^\circ)`],
      [String.raw`\mathrm{KNO_2}`, String.raw`\text{Ionic }\mathrm{O^-}\text{ attacks}`, String.raw`\mathrm{R-O-N=O}`, 'Alkyl nitrite', String.raw`\text{Hydrolyses cleanly to }\mathrm{ROH + HNO_2}`],
      [String.raw`\mathrm{AgNO_2}`, String.raw`\text{Covalent }\mathrm{Ag-O}\text{ (N attacks)}`, String.raw`\mathrm{R-NO_2}`, 'Nitroalkane', String.raw`\xrightarrow{\mathrm{Sn/HCl}} \mathrm{RNH_2}`],
      [String.raw`\mathrm{aq.\ KOH}`, String.raw`\text{Solvated }\mathrm{OH^-}`, String.raw`\mathrm{R-OH}`, 'Alcohol', String.raw`\text{Contrast vs }\mathrm{alc.\ KOH} \to \text{alkene}`],
      [String.raw`\mathrm{NaOR'}`, String.raw`\text{Williamson } S_N2`, String.raw`\mathrm{R-O-R'}`, 'Ether', String.raw`\text{Fails if R is } 3^\circ\text{ (E2 alkene!)}`],
      [String.raw`\mathrm{R'COOAg}`, String.raw`\text{Carboxylate displacement}`, String.raw`\mathrm{R'COOR}`, 'Ester', String.raw`\text{Precipitates }\mathrm{AgX}\downarrow`],
    ],
    keyTakeaway:
      String.raw`Always switch donor atom cleanly between potassium salts ($\mathrm{KCN \to R-CN}$, $\mathrm{KNO_2 \to R-O-N=O}$) and silver salts ($\mathrm{AgCN \to R-NC}$, $\mathrm{AgNO_2 \to R-NO_2}$).`,
  },
  {
    id: 'tbl-15-6',
    title: String.raw`Optical Isomerism & Specific Rotation Formulas ($[\alpha]$, $\% \text{ee}$, Racemate vs Meso)`,
    subtitle: String.raw`Quantitative polarimetry relations and stereochemical diagnostic benchmarks`,
    headers: ['Concept / Metric', 'Formula / Criterion', 'Numerical / Chemical Example', 'Key Interpretation', 'Common Student Trap'],
    rows: [
      ['Specific Rotation', String.raw`[\alpha] = \alpha_{\mathrm{obs}} / (l_{\mathrm{dm}} \cdot c_{\mathrm{g/mL}})`, String.raw`\alpha=+12^\circ,\;l=20\text{ cm}=2\text{ dm},\;c=0.1 \implies +60^\circ`, 'Intrinsic constant at fixed T, solvent, 589 nm', 'Forgetting to convert cm to dm!'],
      ['Enantiomeric Excess', String.raw`\%\text{ee} = (|[\alpha]_{\mathrm{mix}}|/[\alpha]_{\mathrm{pure}}) \times 100\%`, String.raw`75:25\ d:l \implies |75-25| = 50\%\text{ ee}`, 'Equals net excess above 50:50 racemate', 'Reading 60% ee as 60:40 instead of 80:20'],
      ['Racemic Mixture (dl)', String.raw`50\%\ (+)\ +\ 50\%\ (-),\;\alpha_{\mathrm{net}} = 0`, String.raw`S_N1\text{ on }(S)\text{-2-bromobutane}`, 'External compensation; resolvable via chiral agent', 'Saying racemate cannot be resolved'],
      ['Meso Isomer', String.raw`\ge 2\text{ }C^*\text{ + }\sigma\text{ mirror plane},\;\alpha=0`, String.raw`\text{meso-2,3-dibromobutane}`, 'Internal compensation; achiral & unresolvable', 'Trying to resolve a single meso compound'],
      ['Off-Centre Reaction', String.raw`\text{No bond to } C^*\text{ cleaved}`, String.raw`(-)\text{-2-Me-butan-1-ol} \xrightarrow{\mathrm{HCl}} (+)\text{-halide}`, '100% Configuration Retention!', 'Assuming (-) to (+) flip proves Walden inversion'],
    ],
    keyTakeaway:
      String.raw`Always verify polarimetry units ($l$ in $\text{dm}$, $c$ in $\mathrm{g\,mL^{-1}}$), compute major fraction as $50 + \text{ee}/2$, and distinguish experimental $(+)/(-)$ sign flips from actual bond cleavage stereochemistry at $C^*$.`,
  },
  {
    id: 'tbl-15-7',
    title: String.raw`Haloarene Reactivity: $S_N\mathrm{Ar}$ Activation Ladder vs Electrophilic Aromatic Substitution`,
    subtitle: String.raw`Why aryl halides fail mild $S_N$, when $-\mathrm{NO_2}$ turns hydrolysis on, and how $\mathrm{-Cl}$ directs EAS`,
    headers: ['Substrate / Conditions', 'Reaction Type', 'Temp / Pressure', 'Major Product', 'Electronic Mechanism Rule'],
    rows: [
      [String.raw`\mathrm{C_6H_5Cl + aq.\ NaOH}\text{ (Dow)}`, String.raw`S_N\mathrm{Ar}\text{ (Harsh)}`, '623 K, 300 atm (then H^+)', 'Phenol', String.raw`+R\text{ (169 pm) and }sp^2\text{ force drastic forcing}`],
      [String.raw`p\text{-}\mathrm{O_2N-C_6H_4-Cl + aq.\ NaOH}`, String.raw`S_N\mathrm{Ar}`, '443 K (then H^+)', '4-Nitrophenol', String.raw`-R\text{ nitro at para stabilises carbanion}`],
      [String.raw`2,4\text{-}(\mathrm{NO_2})_2\mathrm{C_6H_3Cl + aq.\ NaOH}`, String.raw`S_N\mathrm{Ar}`, '368 K (then H^+)', '2,4-Dinitrophenol', String.raw`\text{Two }o/p\text{ nitros halve hydrolysis barrier}`],
      [String.raw`2,4,6\text{-}(\mathrm{NO_2})_3\mathrm{C_6H_2Cl + H_2O}`, String.raw`S_N\mathrm{Ar}`, '323 K (warm water)', 'Picric acid', String.raw`\text{Three }o,o',p\text{-nitros make }\mathrm{H_2O}\text{ sufficient}`],
      [String.raw`m\text{-}\mathrm{O_2N-C_6H_4-Cl + aq.\ NaOH}`, String.raw`\text{No mild }S_N\mathrm{Ar}`, '623 K required', 'Trace/no reaction at 443 K', String.raw`\text{Meta nitro cannot bear Meisenheimer }e^-`],
      [String.raw`\mathrm{PhCl + HNO_3/H_2SO_4}`, 'EAS Nitration', 'Warm', String.raw`4\text{-chloronitrobenzene (major)}`, String.raw`\text{Deactivates }(-I > +R)\text{ yet }o/p\text{-directs }(+R)`],
      [String.raw`\mathrm{PhCl + CH_3COCl / AlCl_3}`, 'EAS Acylation', 'Anhyd. AlCl_3', String.raw`4\text{-chloroacetophenone (major)}`, String.raw`\text{Para wins over ortho by sterics}`],
    ],
    keyTakeaway:
      String.raw`Only ortho/para $-\mathrm{NO_2}$ lowers haloarene $S_N\mathrm{Ar}$ temperature ($623 \to 443 \to 368 \to 323\text{ K}$); meta $-\mathrm{NO_2}$ fails. Meanwhile in EAS, chlorine deactivates rate ($-I > +R$) while directing ortho/para ($+R$).`,
  },
  {
    id: 'tbl-15-8',
    title: String.raw`Polyhalogen Compounds: Storage, Uses, Photochemistry & Toxicity`,
    subtitle: String.raw`High-yield NCERT Part C reference across $\mathrm{CH_2Cl_2}$, $\mathrm{CHCl_3}$, $\mathrm{CHI_3}$, $\mathrm{CCl_4}$, CFC-12, and DDT`,
    headers: ['Compound', 'Formula & Prep', 'Key Chemical Property / Hazard', 'Antidote / Safe Handling', 'Classic IISER / NCERT Question'],
    rows: [
      ['Dichloromethane', String.raw`\mathrm{CH_2Cl_2}\;(\text{bp } 313\text{ K})`, 'Paint remover/solvent; CNS depression, CO formation in blood', 'Avoid inhalation/skin burn', 'Higher density (1.336) than water; sinks'],
      ['Chloroform', String.raw`\mathrm{CHCl_3}\;(\text{bp } 334\text{ K})`, 'h\nu + O_2 -> lethal Phosgene (COCl_2); Carbylamine test', 'Dark amber bottle, brim-full + 1% EtOH', String.raw`1\%\text{ EtOH traps }\mathrm{COCl_2}\text{ as diethyl carbonate}`],
      ['Iodoform', String.raw`\mathrm{CHI_3}\;(\text{yellow solid})`, 'Antiseptic ONLY via slow liberation of free I_2', 'Replaced by iodine solutions (odour)', 'Product of CH_3COR / CH_3CH(OH)R + I_2/NaOH'],
      ['Tetrachloromethane', String.raw`\mathrm{CCl_4}\;(\mu = 0\text{ D})`, 'Hot steam hydrolysis -> COCl_2; liver cancer; ozone loss', 'Ventilate room after Pyrene fire use', 'Non-flammable dense liquid (1.595 g/mL)'],
      ['Freon-12', String.raw`\mathrm{CCl_2F_2}\;(\text{Swarts } \mathrm{CCl_4+SbF_3})`, 'Stratospheric UV -> Cl\cdot destroys ~10^5 O_3 molecules catalytically', 'Replace CFCs with Cl-free HFCs', 'Cl\cdot regenerates; F\cdot never cleaves in UV'],
      ["p,p'-DDT", String.raw`\mathrm{C_{14}H_9Cl_5}\;(\text{Chloral}+2\mathrm{PhCl})`, 'Lipid-soluble, non-biodegradable aryl Cl -> biomagnification', 'Banned insecticide', 'Total 5 Cl atoms; + alc. KOH -> DDE'],
    ],
    keyTakeaway:
      String.raw`Phosgene ($\mathrm{COCl_2}$) appears twice ($\mathrm{CHCl_3 + O_2}/h\nu$ guarded by $1\%$ EtOH, and $\mathrm{CCl_4}$ + hot steam); $\mathrm{CHI_3}$ acts via freed $\mathrm{I_2}$; Freon-12 destroys ozone via $\mathrm{Cl\cdot}$ radicals; DDT carries 5 Cl atoms.`,
  },
];

// =========================================================================
// PART C: 25 HIGH-RISK EXAM TRAPS (EXAMINER MISCONCEPTIONS)
// =========================================================================

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'tr-15-01',
    category: 'Classification & Sterics',
    severity: 'critical',
    title: String.raw`Neopentyl Chloride: $1^\circ$ Classification Yet Inert to $S_N2$`,
    description:
      String.raw`Because 1-chloro-2,2-dimethylpropane ($\mathrm{(CH_3)_3C-CH_2Cl}$) holds $\mathrm{Cl}$ on a $-\mathrm{CH_2-}$ carbon bonded to only one other carbon, it is strictly primary ($1^\circ$), yet it is practically dead in $S_N2$ reactions.`,
    wrongAssumption:
      String.raw`Calling neopentyl chloride a $3^\circ$ halide OR expecting a typical fast $1^\circ$ $S_N2$ reaction rate.`,
    correctRule:
      String.raw`Structurally $1^\circ$ halide, kinetically $S_N2$-unreactive ($\sim 10^{-5}$ rate) because the adjacent tert-butyl shield completely blocks backside nucleophilic approach.`,
    trapScenario:
      String.raw`Q: Arrange $\mathrm{CH_3CH_2Br}$, $\mathrm{(CH_3)_2CHBr}$, and $\mathrm{(CH_3)_3CCH_2Br}$ by $S_N2$ rate. Trap: placing $\mathrm{(CH_3)_3CCH_2Br}$ ahead of isopropyl bromide! True order: $\mathrm{EtBr > i\text{-}PrBr \gg Neopentyl\ Br}$.`,
  },
  {
    id: 'tr-15-02',
    category: 'Hybridisation vs Reactivity',
    severity: 'critical',
    title: String.raw`Confusing Allylic/Benzylic ($sp^3$) with Vinylic/Aryl ($sp^2$) Halides`,
    description:
      String.raw`Many students assume any carbon-carbon double bond or benzene ring near $\mathrm{X}$ prevents substitution. Only direct attachment to $sp^2$ carbon prevents it; one $-\mathrm{CH_2}-$ spacer makes it hyper-reactive!`,
    wrongAssumption:
      String.raw`Grouping allyl bromide ($\mathrm{CH_2=CH-CH_2Br}$) or benzyl chloride ($\mathrm{PhCH_2Cl}$) with inert vinylic/aryl halides.`,
    correctRule:
      String.raw`Allyl and benzyl halides hold $\mathrm{X}$ on $sp^3$ carbon, reacting rapidly in BOTH $S_N1$ and $S_N2$ and giving instant $\mathrm{AgX}\downarrow$ with $\mathrm{AgNO_3}$.`,
    trapScenario:
      String.raw`Q: Which gives white $\mathrm{AgCl}\downarrow$ fastest with warm $\mathrm{aq.\ AgNO_3}$ among chlorobenzene, vinyl chloride, $p$-chlorotoluene, and benzyl chloride? Answer: ONLY benzyl chloride ($\mathrm{PhCH_2Cl}$).`,
  },
  {
    id: 'tr-15-03',
    category: 'Trivial Nomenclature',
    severity: 'medium',
    title: String.raw`Ethylidene Chloride (Geminal $1,1$) vs Ethylene Dichloride (Vicinal $1,2$)`,
    description:
      String.raw`Trivial suffix shifts of two letters flip both halogen positions and downstream synthetic products completely.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{ClCH_2CH_2Cl}$ for "ethylidene chloride" or $\mathrm{CH_3CHCl_2}$ for "ethylene dichloride".`,
    correctRule:
      String.raw`Alkylidene ($\mathrm{CH_3CHCl_2}$, geminal, same carbon) hydrolyses to ethanal; Alkylene ($\mathrm{ClCH_2CH_2Cl}$, vicinal, adjacent carbons) hydrolyses to ethylene glycol.`,
    trapScenario:
      String.raw`Q: Hydrolysis of $\mathrm{A}$ ($\mathrm{C_2H_4Cl_2}$, ethylidene chloride) with $\mathrm{aq.\ KOH}$ gives positive Tollens test. Only $1,1$-dichloroethane yields acetaldehyde!`,
  },
  {
    id: 'tr-15-04',
    category: 'IUPAC Numbering',
    severity: 'medium',
    title: String.raw`Numbering Halo-Alkenes from the Halogen End`,
    description:
      String.raw`Halogens have zero functional-group suffix priority under IUPAC rules; multiple bonds always dictate numbering direction.`,
    wrongAssumption:
      String.raw`Naming $\mathrm{CH_2=CH-CH_2Br}$ as 1-bromoprop-2-ene or 3-chlorocyclohexene with Cl at C-1.`,
    correctRule:
      String.raw`Double bonds get lowest locant: $\mathrm{CH_2=CH-CH_2Br}$ is 3-bromoprop-1-ene, and $\mathrm{Br-CH_2-CH=CH_2}$ must put $\mathrm{C1=C2}$ first.`,
    trapScenario:
      String.raw`Q: IUPAC name of allyl bromide? Trap option: 1-bromoprop-2-ene. Correct: 3-bromoprop-1-ene.`,
  },
  {
    id: 'tr-15-05',
    category: 'C-X Bond Dipole',
    severity: 'critical',
    title: String.raw`Dipole Moment Peak at $\mathrm{CH_3Cl}$ Instead of $\mathrm{CH_3F}$`,
    description:
      String.raw`Because electronegativity decreases monotonically $\mathrm{F > Cl > Br > I}$, students intuitively rank $\mu(\mathrm{CH_3F}) > \mu(\mathrm{CH_3Cl})$.`,
    wrongAssumption:
      String.raw`Assuming greater $\Delta \chi$ guarantees larger dipole moment in $\mathrm{CH_3F}$ than $\mathrm{CH_3Cl}$.`,
    correctRule:
      String.raw`Dipole moment $\mu = q \times d$: the much shorter $\mathrm{C-F}$ distance ($139\text{ pm}$ vs $178\text{ pm}$) shrinks $q \cdot d$, making $\mu(\mathrm{CH_3Cl}) = 1.860\text{ D} > \mu(\mathrm{CH_3F}) = 1.847\text{ D}$.`,
    trapScenario:
      String.raw`Q: Decreasing order of dipole moment among $\mathrm{CH_3F, CH_3Cl, CH_3Br, CH_3I}$. Answer: $\mathrm{CH_3Cl > CH_3F > CH_3Br > CH_3I}$.`,
  },
  {
    id: 'tr-15-06',
    category: 'Leaving Group Reactivity',
    severity: 'critical',
    title: String.raw`Confusing Bond Polarity With Cleavage Speed ($\mathrm{R-F}$ Fastest Error)`,
    description:
      String.raw`High polarity of the $\mathrm{C-F}$ bond creates a large partial positive carbon, tempting students to predict alkyl fluorides react fastest.`,
    wrongAssumption:
      String.raw`Ranking alkyl halide substitution rate as $\mathrm{R-F > R-Cl > R-Br > R-I}$.`,
    correctRule:
      String.raw`Aliphatic $S_N1$, $S_N2$, and $E2$ transition states break the $\mathrm{C-X}$ bond; weakest $\mathrm{C-I}$ ($234\text{ kJ/mol}$) breaks fastest: $\mathrm{R-I > R-Br > R-Cl \gg R-F}$.`,
    trapScenario:
      String.raw`Q: Fastest substrate with $\mathrm{NaOH/DMSO}$ among 1-fluoro-, 1-chloro-, 1-bromo-, and 1-iodobutane? Always 1-iodobutane (reverse only occurs in aryl $S_N\mathrm{Ar}$ addition!).`,
  },
  {
    id: 'tr-15-07',
    category: 'Phenol vs Alcohols',
    severity: 'critical',
    title: String.raw`Trying to Convert Phenol to Chlorobenzene With $\mathrm{SOCl_2}$ or $\mathrm{PCl_5}$`,
    description:
      String.raw`While aliphatic alcohols react quantitatively with $\mathrm{HX/ZnCl_2}$, $\mathrm{PX_3}$, $\mathrm{PCl_5}$, or $\mathrm{SOCl_2}$, phenols completely fail these standard substitution reagents.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{C_6H_5OH + SOCl_2 \to C_6H_5Cl + SO_2 + HCl}$.`,
    correctRule:
      String.raw`Phenolic $-\mathrm{OH}$ participates in $+R$ conjugation with the ring, giving strong partial $\mathrm{C=O}$ double-bond strength ($sp^2$ carbon); aryl halides must be made via EAS or diazonium Sandmeyer salts.`,
    trapScenario:
      String.raw`Q: Product when 4-hydroxymethylphenol ($\mathrm{HO-C_6H_4-CH_2OH}$) reacts with $1\text{ equiv}$ $\mathrm{SOCl_2}$? ONLY benzylic $-\mathrm{CH_2OH}$ converts to $-\mathrm{CH_2Cl}$; phenolic $-\mathrm{OH}$ stays intact!`,
  },
  {
    id: 'tr-15-08',
    category: 'Iodide Prep Redox',
    severity: 'high',
    title: String.raw`Mixing $\mathrm{KI + conc.\ H_2SO_4}$ to Make Alkyl Iodides from Alcohols`,
    description:
      String.raw`Just as $\mathrm{NaBr + conc.\ H_2SO_4}$ makes bromoalkanes in situ, students attempt $\mathrm{KI + conc.\ H_2SO_4}$ directly with an alcohol.`,
    wrongAssumption:
      String.raw`Expecting $\mathrm{ROH + KI + H_2SO_4 \to RI + KHSO_4 + H_2O}$.`,
    correctRule:
      String.raw`Hot concentrated $\mathrm{H_2SO_4}$ is an oxidising acid that oxidises $\mathrm{HI/I^-}$ directly into violet elemental $\mathrm{I_2}$! Always use non-oxidising $\mathrm{KI + 95\%\ H_3PO_4}$.`,
    trapScenario:
      String.raw`Q: Why does ethanol + $\mathrm{KI + conc.\ H_2SO_4}$ yield poor iodoethane and violet vapours? Because $\mathrm{H_2SO_4}$ oxidises generated $\mathrm{HI}$ to $\mathrm{I_2}$.`,
  },
  {
    id: 'tr-15-09',
    category: 'Darzens Stereochemistry',
    severity: 'high',
    title: String.raw`Neat $\mathrm{SOCl_2}$ Retention vs $\mathrm{SOCl_2 + Pyridine}$ Inversion`,
    description:
      String.raw`Thionyl chloride appears universally in syntheses, yet switching a single drop of pyridine solvent reverses its stereochemical outcome.`,
    wrongAssumption:
      String.raw`Assuming every $\mathrm{ROH \to RCl}$ reaction with $\mathrm{SOCl_2}$ always causes Walden inversion.`,
    correctRule:
      String.raw`Neat $\mathrm{SOCl_2}$ in ether collapses internally via cyclic chlorosulfite ($S_Ni$ = frontside RETENTION); added pyridine protonates $\mathrm{HCl}$ releasing external $\mathrm{Cl^-}$ ($S_N2$ = backside INVERSION).`,
    trapScenario:
      String.raw`Q: $(R)$-2-octanol + $\mathrm{SOCl_2}$ (no pyridine) gives $(R)$-2-chlorooctane; with pyridine gives $(S)$-2-chlorooctane.`,
  },
  {
    id: 'tr-15-10',
    category: 'PX3 vs PCl5 Stoichiometry',
    severity: 'medium',
    title: String.raw`Mixing Up $\mathrm{PCl_3}$ vs $\mathrm{PCl_5}$ Phosphorus Byproducts`,
    description:
      String.raw`NCERT asks balanced conversions cleanly; swapping $\mathrm{H_3PO_3}$ and $\mathrm{POCl_3}$ loses stoichiometry points.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{ROH + PCl_3 \to RCl + POCl_3}$ or balancing $3:1$ for $\mathrm{PCl_5}$.`,
    correctRule:
      String.raw`Three moles alcohol react with $\mathrm{PCl_3}$ yielding $\mathrm{H_3PO_3}$ ($3\,\mathrm{ROH + PCl_3 \to 3\,RCl + H_3PO_3}$); $1:1$ reaction with $\mathrm{PCl_5}$ yields $\mathrm{POCl_3 + HCl}$.`,
    trapScenario:
      String.raw`Q: Number of moles of ethanol converted to chloroethane by $1\text{ mol}$ $\mathrm{PCl_3}$ vs $1\text{ mol}$ $\mathrm{PCl_5}$? Answer: $3\text{ mol}$ vs $1\text{ mol}$.`,
  },
  {
    id: 'tr-15-11',
    category: 'Peroxide Effect Scope',
    severity: 'critical',
    title: String.raw`Applying Kharasch Anti-Markovnikov Peroxide Rule to $\mathrm{HCl}$ or $\mathrm{HI}$`,
    description:
      String.raw`Adding benzoyl peroxide reverses regioselectivity ONLY for $\mathrm{HBr}$, yet students routinely flip $\mathrm{HCl}$ and $\mathrm{HI}$ too.`,
    wrongAssumption:
      String.raw`Predicting propene + $\mathrm{HCl}$ + peroxide $\to$ 1-chloropropane.`,
    correctRule:
      String.raw`Step 1 is endothermic for $\mathrm{I\cdot}$; step 2 is endothermic for $\mathrm{Cl\cdot}$. Only $\mathrm{HBr}$ has two exothermic radical chain propagation steps, so $\mathrm{HCl}$ and $\mathrm{HI}$ stay strictly Markovnikov (2-halopropane) even with peroxide!`,
    trapScenario:
      String.raw`Q: Propene + $\mathrm{HCl} / \mathrm{(PhCO)_2O_2}$ major product? Answer: 2-chloropropane (ionic Markovnikov wins).`,
  },
  {
    id: 'tr-15-12',
    category: 'Toluene Radical vs EAS',
    severity: 'high',
    title: String.raw`Expecting Ring Chlorotoluene under $\mathrm{Cl_2}/h\nu$`,
    description:
      String.raw`Toluene carries two reactive targets: the electron-rich benzene ring and the benzylic methyl $\mathrm{C-H}$ bonds.`,
    wrongAssumption:
      String.raw`Predicting $o$- and $p$-chlorotoluene when toluene is boiled with $\mathrm{Cl_2}$ under sunlight ($h\nu$).`,
    correctRule:
      String.raw`Sunlight / $383\text{ K}$ activates benzylic radical substitution ($\mathrm{PhCH_3 \to PhCH_2Cl \to PhCHCl_2 \to PhCCl_3}$); ring chlorination needs cold $\mathrm{Fe/FeCl_3}$ in the dark.`,
    trapScenario:
      String.raw`Q: $\mathrm{PhCH_3 \xrightarrow{\mathrm{Cl_2}/h\nu,\;1\text{ equiv}} X \xrightarrow{\mathrm{aq.\ NaOH}} Y}$. Product Y is benzyl alcohol ($\mathrm{PhCH_2OH}$), NOT cresol!`,
  },
  {
    id: 'tr-15-13',
    category: 'Diazonium & Iodide/Fluoride',
    severity: 'high',
    title: String.raw`Warm Diazonium Hydrolysis & Missing $\mathrm{KI}$ / Balz-Schiemann Roles`,
    description:
      String.raw`Benzene diazonium chloride decomposes violently above $283\text{ K}$, ruining Sandmeyer prep unless kept ice cold.`,
    wrongAssumption:
      String.raw`Running aniline + $\mathrm{NaNO_2/HCl}$ at room temperature ($298\text{ K}$) or trying to make $\mathrm{Ph-F}$ via $\mathrm{Cu_2F_2}$.`,
    correctRule:
      String.raw`Hold $273-278\text{ K}$ strictly during diazotisation; swap $-\mathrm{N_2^+}$ using warm $\mathrm{KI}$ (for $\mathrm{ArI}$) or $\mathrm{HBF_4}/\Delta$ (Balz-Schiemann for $\mathrm{ArF}$).`,
    trapScenario:
      String.raw`Q: What forms if aniline + $\mathrm{NaNO_2 + HCl}$ is mixed at $323\text{ K}$? Phenol ($\mathrm{C_6H_5OH}$) + $\mathrm{N_2}$ gas instead of $\mathrm{PhN_2^+Cl^-}$.`,
  },
  {
    id: 'tr-15-14',
    category: 'Physical Symmetries',
    severity: 'high',
    title: String.raw`Predicting $o$-Dichlorobenzene Melts Higher Than $p$-Dichlorobenzene`,
    description:
      String.raw`Ortho-dichlorobenzene possesses the largest permanent dipole moment ($\sim 2.5\text{ D}$), whereas para has zero dipole moment.`,
    wrongAssumption:
      String.raw`Assuming $\mu(o\text{-}\mathrm{C_6H_4Cl_2}) = 2.5\text{ D} > \mu(p\text{-isomer}) = 0$ makes ortho melt at a higher temperature.`,
    correctRule:
      String.raw`Crystal packing symmetry controls melting point: $p$-dichlorobenzene packs tightly into crystals shooting to $\text{mp } 325\text{ K}$ ($o = 256\text{ K}$, $m = 249\text{ K}$); boiling points differ little ($453, 446, 448\text{ K}$).`,
    trapScenario:
      String.raw`Q: Room-temperature physical state at $298\text{ K}$ of $o$-, $m$-, and $p$-dichlorobenzene? Ortho and meta are liquids; para ($\text{mp } 325\text{ K}$) is a crystalline solid!`,
  },
  {
    id: 'tr-15-15',
    category: 'Density & Water Solubility',
    severity: 'medium',
    title: String.raw`Assuming All Alkyl Chlorides Sink Below Water or Dissolve via Polarity`,
    description:
      String.raw`Seeing a polar $\mathrm{C^{\delta+}-Cl^{\delta-}}$ dipole misleads students into predicting water solubility or $> 1.00\text{ g/mL}$ density across the board.`,
    wrongAssumption:
      String.raw`Saying 1-chloropropane sinks in water or alkyl halides dissolve well because of dipole moments.`,
    correctRule:
      String.raw`Monochloroalkanes ($\rho \approx 0.89\text{ g/mL}$) float above water! Only polychloro ($\mathrm{CH_2Cl_2, CHCl_3, CCl_4}$), bromo, and iodo compounds exceed $1.00\text{ g/mL}$. All haloalkanes are water-insoluble because weak dipole attractions cannot break water's H-bonds.`,
    trapScenario:
      String.raw`Q: Separate aqueous layer and organic layer after making 1-chlorobutane ($\rho = 0.886$). Which layer is on top? The 1-chlorobutane organic layer!`,
  },
  {
    id: 'tr-15-16',
    category: 'Bridgehead & Protic Nu',
    severity: 'critical',
    title: String.raw`Bicyclic Bridgehead Halides Fail BOTH $S_N1$ and $S_N2$`,
    description:
      String.raw`1-bromobicyclo[2.2.1]heptane looks like a normal $3^\circ$ halide by connectivity, tempting an automatic $S_N1$ assignment.`,
    wrongAssumption:
      String.raw`Claiming bridgehead halides ionise fast by $S_N1$ because they are $3^\circ$.`,
    correctRule:
      String.raw`The rigid bicyclic cage prevents the bridgehead carbon from flattening to $120^\circ$ ($sp^2$ $R^+$ violates Bredt-type angle strain) AND completely seals off the interior cage against backside $S_N2$ attack.`,
    trapScenario:
      String.raw`Q: Compare $\mathrm{aq.\ AgNO_3}$ precipitation speed of $t$-butyl bromide vs 1-bromobicyclo[2.2.1]heptane. $t$-BuBr precipitates instantly; the bridgehead halide stays crystal clear even on reflux!`,
  },
  {
    id: 'tr-15-17',
    category: 'Ambident Selectivity',
    severity: 'critical',
    title: String.raw`Swapping $\mathrm{KCN/KNO_2}$ and $\mathrm{AgCN/AgNO_2}$ Products`,
    description:
      String.raw`One letter ($\mathrm{R-CN}$ vs $\mathrm{R-NC}$ or $\mathrm{R-ONO}$ vs $\mathrm{R-NO_2}$) completely changes downstream hydrolysis and reduction chemistry.`,
    wrongAssumption:
      String.raw`Treating $\mathrm{AgCN}$ as a nitrile source or $\mathrm{KNO_2}$ as a nitroalkane source.`,
    correctRule:
      String.raw`Ionic $\mathrm{KCN \to R-CN}$ (nitrile) and $\mathrm{KNO_2 \to R-O-N=O}$ (alkyl nitrite); covalent $\mathrm{AgCN \to R-NC}$ (isocyanide) and $\mathrm{AgNO_2 \to R-NO_2}$ (nitroalkane).`,
    trapScenario:
      String.raw`Q: $\mathrm{CH_3Br + AgNO_2 \to X \xrightarrow{Sn/HCl} Y}$. Because $\mathrm{AgNO_2}$ gives nitromethane ($\mathrm{CH_3NO_2}$), tin reduction cleanly delivers methanamine ($\mathrm{CH_3NH_2}$). ($\mathrm{KNO_2}$ gives $\mathrm{CH_3ONO}$, not nitro!).`,
  },
  {
    id: 'tr-15-18',
    category: 'Polarimetry & Retention Trap',
    severity: 'critical',
    title: String.raw`Equating $(+) \leftrightarrow (-)$ Rotation Sign Flip With Inversion`,
    description:
      String.raw`In the classic NCERT stereochemistry trap, reacting $(-)$-2-methylbutan-1-ol with $\mathrm{HCl}$ produces $(+)$-1-chloro-2-methylbutane.`,
    wrongAssumption:
      String.raw`Saying $(-)$-reactant giving $(+)$-product guarantees Walden inversion occurred.`,
    correctRule:
      String.raw`Optical rotation sign depends on the entire chiral chromophore! Because the broken $\mathrm{C1-O}$ bond is NOT directly attached to chiral C-2, all four groups on C-2 remain stationary: 100% Retention!`,
    trapScenario:
      String.raw`Q: $(S)$-2-methylbutan-1-ol ($[\alpha] = -5.76^\circ$) $+\ \mathrm{HCl} \to$ $(S)$-1-chloro-2-methylbutane ($[\alpha] = +1.64^\circ$). Stereochemical outcome? Complete retention of configuration.`,
  },
  {
    id: 'tr-15-19',
    category: 'Polarimetry Unit Error',
    severity: 'medium',
    title: String.raw`Dividing Polarimetry Angle by Centimetres Instead of Decimetres`,
    description:
      String.raw`Laboratory polarimeter cells are almost always marked "$10\text{ cm}$" or "$20\text{ cm}$", while the Biot specific rotation equation demands decimetres.`,
    wrongAssumption:
      String.raw`Plugging $l = 20$ directly into $[\alpha] = \alpha / (l \cdot c)$.`,
    correctRule:
      String.raw`Always convert $l_{\text{dm}} = l_{\text{cm}} / 10$ ($20\text{ cm} = 2\text{ dm}$) and $c = \text{mass}(\mathrm{g}) / \text{vol}(\mathrm{mL})$.`,
    trapScenario:
      String.raw`Q: Tube $10\text{ cm}$, $c = 0.5\text{ g/mL}$, $\alpha_{\text{obs}} = +12^\circ$. Calculation: $+12 / (1.0 \times 0.5) = +24^\circ$ (NOT $+2.4^\circ$).`,
  },
  {
    id: 'tr-15-20',
    category: 'Meso & Optical Purity Split',
    severity: 'high',
    title: String.raw`Meso Resolution Fallacy & $\% \text{ee}$ Fraction Arithmetic`,
    description:
      String.raw`Students confuse $50:50$ racemic mixtures (resolvable) with meso compounds (unresolvable) and misconvert $\% \text{ee}$ into composition percentages.`,
    wrongAssumption:
      String.raw`Saying $60\% \text{ee}$ means $60:40$ enantiomer ratio, or claiming meso-tartaric acid can be separated into $(+)$ and $(-)$ isomers.`,
    correctRule:
      String.raw`$\% \text{ee} = |d - l| \implies$ major $= 50 + \text{ee}/2 = 80\%$, minor $= 20\%$. Meso molecules possess an internal mirror plane $\sigma$ making mirror images identical and unresolvable.`,
    trapScenario:
      String.raw`Q: trans-but-2-ene $+\ \mathrm{Br_2/CCl_4}$ gives how many fractions upon chiral chromatography? Trans + anti $\mathrm{Br_2}$ addition gives meso-2,3-dibromobutane (1 achiral fraction!).`,
  },
  {
    id: 'tr-15-21',
    category: 'Alcoholic vs Aqueous KOH & Wurtz',
    severity: 'high',
    title: String.raw`Alcoholic vs Aqueous KOH & Applying Wurtz to $3^\circ$ Halides`,
    description:
      String.raw`Both reactions mix strong base or sodium with alkyl halides, yet product classes switch completely between substitution, elimination, and coupling.`,
    wrongAssumption:
      String.raw`Using $\mathrm{alc.\ KOH}$ to hydrolyse $\mathrm{RX}$ to $\mathrm{ROH}$, or heating $\mathrm{(CH_3)_3C-Br + Na/ether}$ expecting $2,2,3,3$-tetramethylbutane.`,
    correctRule:
      String.raw`$\mathrm{aq.\ KOH} \to \mathrm{ROH}$ ($S_N$), while $\mathrm{alc.\ KOH},\;\Delta \to$ Zaitsev alkene ($E2$). With $3^\circ$-RX + $\mathrm{Na/ether}$, disproportionation gives 2-methylpropene + 2-methylpropane instead of Wurtz coupling!`,
    trapScenario:
      String.raw`Q: Major product from tert-butyl bromide + Na/dry ether? Disproportionated alkene (isobutene) + isobutane, NOT hexamethylethane!`,
  },
  {
    id: 'tr-15-22',
    category: 'Grignard Moisture Poisoning',
    severity: 'critical',
    title: String.raw`Unprotected $-\mathrm{OH/H_2O}$ Destroying Grignard Syntheses`,
    description:
      String.raw`Students treat $\mathrm{RMgX}$ purely as an electrophile-coupling reagent toward carbonyls while ignoring its extreme basicity ($\mathrm{p}K_a$ of $\mathrm{R-H} \approx 50$).`,
    wrongAssumption:
      String.raw`Adding $\mathrm{Mg}$ in ethanol to $\mathrm{R-Br}$ or adding $\mathrm{CH_3MgBr}$ to 4-hydroxybenzaldehyde expecting selective carbonyl addition with $1\text{ equiv}$.`,
    correctRule:
      String.raw`$\mathrm{RMgX}$ reacts instantaneously and quantitatively with $\mathrm{H_2O, ROH, RNH_2, SH, COOH, C\equiv CH}$ yielding alkane $\mathrm{R-H}$; ethanol or water immediately destroys all Grignard reagent.`,
    trapScenario:
      String.raw`Q: $1\text{ mol}$ $\mathrm{HO-CH_2CH_2-NH_2}$ $+\ 3\text{ mol}$ $\mathrm{CH_3MgI}$ liberates how many moles $\mathrm{CH_4}$? $1$ from $-\mathrm{OH} + 2$ from $-\mathrm{NH_2}$? At room temp $1$ from OH + $1$ from $\mathrm{NH_2}$ = $2\text{ mol}\ \mathrm{CH_4}$ cleanly (up to 3 on heating).`,
  },
  {
    id: 'tr-15-23',
    category: 'Haloarene SNAr Position',
    severity: 'critical',
    title: String.raw`Expecting $m$-Nitrochlorobenzene to Activate $S_N\mathrm{Ar}$ Hydrolysis`,
    description:
      String.raw`Adding any $-\mathrm{NO_2}$ group withdraws electrons inductively, leading students to assume meta-nitrochlorobenzene hydrolyses easily in warm $\mathrm{NaOH}$.`,
    wrongAssumption:
      String.raw`Ranking $m$-chloronitrobenzene much faster than chlorobenzene in $S_N\mathrm{Ar}$.`,
    correctRule:
      String.raw`Resonance forms of the Meisenheimer anion place negative charge ONLY on the carbons ortho and para to the leaving $-\mathrm{Cl}$; only o- and p-$\mathrm{NO_2}$ delocalise it via $-R$ to drop reaction temperature ($443/368/323\text{ K}$).`,
    trapScenario:
      String.raw`Q: Order of $\mathrm{aq.\ NaOH}$ hydrolysis rate: $m$-chloronitrobenzene $< p$-chloronitrobenzene $< 2,4$-dinitrochlorobenzene $< 2,4,6$-trinitrochlorobenzene.`,
  },
  {
    id: 'tr-15-24',
    category: 'Chlorobenzene EAS Dual Rule',
    severity: 'high',
    title: String.raw`Misclassifying $-\mathrm{Cl}$ as a Meta-Director Because It Deactivates Benzene`,
    description:
      String.raw`Almost every deactivating substituent on benzene ($-\mathrm{NO_2, -CN, -CHO, -COOH}$) directs electrophiles to the meta position, making halogens an infamous trap.`,
    wrongAssumption:
      String.raw`Predicting $m$-chloronitrobenzene as major product from chlorobenzene + $\mathrm{HNO_3/H_2SO_4}$.`,
    correctRule:
      String.raw`Inductive withdrawal ($-I > +R$) slows overall EAS rate vs benzene, while lone-pair $+R$ resonance selectively stabilises the ortho and para arenium $\sigma$-complexes ($p$-isomer major!).`,
    trapScenario:
      String.raw`Q: Nitration of chlorobenzene yields 1-chloro-4-nitrobenzene (major) + 1-chloro-2-nitrobenzene; zero significant meta product.`,
  },
  {
    id: 'tr-15-25',
    category: 'Phosgene, Freons & DDT Structure',
    severity: 'critical',
    title: String.raw`Chloroform + $\mathrm{EtOH}$ Chemistry, $\mathrm{Cl\cdot}$ Ozone Catalysis & DDT 5-Cl Count`,
    description:
      String.raw`Three classic NCERT polyhalogen conceptual traps frequently packed into multi-statement IISER IAT questions.`,
    wrongAssumption:
      String.raw`Claiming pure $\mathrm{CHCl_3}$ precipitates $\mathrm{AgCl}$, $\mathrm{F\cdot}$ radicals destroy ozone in CFC-12, or $p,p^\prime$-DDT contains 2 or 3 Cl atoms.`,
    correctRule:
      String.raw`Pure $\mathrm{CHCl_3}$ gives ZERO $\mathrm{AgCl}$ (unless photo-oxidised to $\mathrm{COCl_2 + HCl}$; $1\%$ $\mathrm{EtOH}$ converts $\mathrm{COCl_2}$ to diethyl carbonate); CFC UV cleaves $\mathrm{C-Cl}$ freeing $\mathrm{Cl\cdot}$; $p,p^\prime$-DDT ($\mathrm{C_{14}H_9Cl_5}$) holds 5 Cl atoms.`,
    trapScenario:
      String.raw`Q: Statement check -- (i) $\mathrm{CCl_4}$ + hot steam generates phosgene ($\mathrm{True}$); (ii) Pure $\mathrm{CHI_3}$ owes its antiseptic action directly to intact $\mathrm{CHI_3}$ ($\mathrm{False}$, liberated $\mathrm{I_2}$!).`,
  },
];

// =========================================================================
// PART D: 20 WORKED NUMERICAL & PREDICTIVE BENCHMARKS
// =========================================================================

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'nt-15-01',
    title: String.raw`Dipole Moment vs Charge-Distance Product ($\mathrm{CH_3Cl}$ vs $\mathrm{CH_3F}$)`,
    module: String.raw`Mod 02: C-X Bond Physics`,
    given: String.raw`C--F bond length $139\text{ pm}$ ($\mu = 1.847\text{ D}$) vs C--Cl bond length $178\text{ pm}$ ($\mu = 1.860\text{ D}$); compute effective fractional charge $q/e$ ($1\text{ D} = 3.336 \times 10^{-30}\text{ C m}$, $e = 1.602 \times 10^{-19}\text{ C}$).`,
    formula: String.raw`q_{\mathrm{frac}} = \frac{\mu}{e \cdot d}`,
    calculation: String.raw`q_{\mathrm{F}} = \frac{1.847 \times 3.336 \times 10^{-30}}{1.602 \times 10^{-19} \times 139 \times 10^{-12}} \approx 0.277\,e;\qquad q_{\mathrm{Cl}} = \frac{1.860 \times 3.336 \times 10^{-30}}{1.602 \times 10^{-19} \times 178 \times 10^{-12}} \approx 0.218\,e`,
    result: String.raw`$q_{\mathrm{F}} = 0.277\,e > q_{\mathrm{Cl}} = 0.218\,e$, yet $\mu(\mathrm{CH_3Cl}) > \mu(\mathrm{CH_3F})$`,
    unit: String.raw`\text{Debye (D)}`,
    keyTakeaway:
      String.raw`Quantitatively proves $\mathrm{CH_3F}$ carries $27\%$ greater partial charge $q$, yet the $28\%$ longer $\mathrm{C-Cl}$ distance pushes $\mu = q \cdot d$ higher in $\mathrm{CH_3Cl}$!`,
  },
  {
    id: 'nt-15-02',
    title: String.raw`All Structural Monobromide & Aromatic Isomers of $\mathrm{C_4H_9Br}$ & $\mathrm{C_7H_7Cl}$`,
    module: String.raw`Mod 01: Classification & IHD`,
    given: String.raw`Two molecular formulas: (A) $\mathrm{C_4H_9Br}$ (acyclic) and (B) aromatic $\mathrm{C_7H_7Cl}$.`,
    formula: String.raw`\mathrm{IHD} = C + 1 - \frac{H + X}{2}`,
    calculation: String.raw`\mathrm{IHD}(A) = 4+1-\frac{10}{2} = 0\implies 2\text{ from }n\text{-Bu} + 2\text{ from }i\text{-Bu} = 4;\qquad \mathrm{IHD}(B) = 7+1-\frac{8}{2} = 4\implies o,m,p\text{-Cl-toluene} + \mathrm{PhCH_2Cl} = 4`,
    result: String.raw`$\mathrm{C_4H_9Br}$: $4$ structural ($5$ stereoisomers); $\mathrm{C_7H_7Cl}$: $4$ aromatic isomers`,
    unit: String.raw`\text{isomers}`,
    keyTakeaway:
      String.raw`Among the $4$ structural isomers of $\mathrm{C_4H_9Br}$, only 2-bromobutane is chiral ($d$ and $l$), raising total isomers including enantiomers to $5$; in $\mathrm{C_7H_7Cl}$, include $\mathrm{PhCH_2Cl}$!`,
  },
  {
    id: 'nt-15-03',
    title: String.raw`Free-Radical Monochlorination Isomer Product Ratio for 2-Methylbutane`,
    module: String.raw`Mod 03: Radical Selectivity`,
    given: String.raw`Relative abstraction rates at $298\text{ K}$ for $\mathrm{Cl\cdot}$: $3^\circ : 2^\circ : 1^\circ = 5.0 : 3.8 : 1.0$. Monochlorinate 2-methylbutane $\mathrm{(CH_3)_2CH-CH_2-CH_3}$.`,
    formula: String.raw`\%\,\text{Isomer}_i = \frac{N_i \cdot r_i}{\sum_j N_j \cdot r_j} \times 100\%`,
    calculation: String.raw`\text{Total weight} = (9\times 1.0)\;[1^\circ] + (2\times 3.8)\;[2^\circ] + (1\times 5.0)\;[3^\circ] = 9.0 + 7.6 + 5.0 = 21.6;\quad \%\text{ 2-Cl-2-Me-butane } (3^\circ) = \frac{5.0}{21.6} = 23.1\%`,
    result: String.raw`1-Cl-2-Me ($6H$): $27.8\%$, 1-Cl-3-Me ($3H$): $13.9\%$, 2-Cl-3-Me ($2H$): $35.2\%$, $3^\circ$: $23.1\%$`,
    unit: String.raw`\%\text{ yield}`,
    keyTakeaway:
      String.raw`Because $\mathrm{Cl\cdot}$ has low selectivity ($5 : 3.8 : 1$), the nine $1^\circ$ hydrogens + two $2^\circ$ hydrogens beat the single $3^\circ$ hydrogen -- $2$-chloro-$3$-methylbutane ($35.2\%$) is the statistical major product (racemic $\pm$ pair)!`,
  },
  {
    id: 'nt-15-04',
    title: String.raw`Stoichiometry & Molar Mass Ratio: $\mathrm{PCl_3}$ vs $\mathrm{PCl_5}$ vs $\mathrm{SOCl_2}$ on $13.8\text{ g}$ Ethanol`,
    module: String.raw`Mod 03: Alcohol Conversions`,
    given: String.raw`$13.8\text{ g}$ ethanol ($M = 46\text{ g/mol}$, $n = 0.30\text{ mol}$) reacted completely in three separate flasks with $\mathrm{PCl_3}$, $\mathrm{PCl_5}$, and $\mathrm{SOCl_2}$.`,
    formula: String.raw`n(\mathrm{PCl_3}) = \frac{n(\mathrm{ROH})}{3};\qquad n(\mathrm{PCl_5}) = n(\mathrm{SOCl_2}) = n(\mathrm{ROH})`,
    calculation: String.raw`n_{\mathrm{PCl_3}} = 0.10\text{ mol}\ (13.75\text{ g});\quad n_{\mathrm{PCl_5}} = 0.30\text{ mol}\ (62.55\text{ g});\quad n_{\mathrm{SOCl_2}} = 0.30\text{ mol}\;\Rightarrow\;0.30\text{ mol }\mathrm{C_2H_5Cl} = 19.35\text{ g}`,
    result: String.raw`Reagent moles $= 0.10 : 0.30 : 0.30$ generating $19.35\text{ g}$ $\mathrm{C_2H_5Cl}$ in all three`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`$\mathrm{PCl_3}$ transfers all three chlorines stoichiometrically ($3:1$), whereas $\mathrm{PCl_5}$ and $\mathrm{SOCl_2}$ transfer only one chlorine ($1:1$).`,
  },
  {
    id: 'nt-15-05',
    title: String.raw`Specific Rotation Calculation & Tube Length Unit Conversion ($20\text{ cm}$)`,
    module: String.raw`Mod 05: Polarimetry`,
    given: String.raw`$2.50\text{ g}$ of pure $(+)$-2-bromopentane dissolved in $50\text{ mL}$ ethanol exhibits $\alpha_{\text{obs}} = +1.74^\circ$ in a $20\text{ cm}$ polarimeter tube at $298\text{ K}$.`,
    formula: String.raw`[\alpha]^T_\lambda = \frac{\alpha_{\mathrm{obs}}}{l_{\mathrm{dm}} \times c_{\mathrm{g/mL}}}`,
    calculation: String.raw`l = \frac{20}{10} = 2.0\text{ dm};\quad c = \frac{2.50\text{ g}}{50\text{ mL}} = 0.050\text{ g/mL};\quad [\alpha] = \frac{+1.74^\circ}{2.0 \times 0.050} = \frac{+1.74}{0.10} = +17.4^\circ`,
    result: String.raw`$[\alpha]^{298}_D = +17.4^\circ$`,
    unit: String.raw`\text{deg}\cdot\text{dm}^{-1}\text{g}^{-1}\text{mL}`,
    keyTakeaway:
      String.raw`Always verify tube length in decimetres ($20\text{ cm} = 2\text{ dm}$) and concentration in $\mathrm{g/mL}$; ignoring the $\text{cm}\to\text{dm}$ division understates $[\alpha]$ by $10\times$.`,
  },
  {
    id: 'nt-15-06',
    title: String.raw`Computing Enantiomeric Composition & Mechanism Split from Observed Rotation`,
    module: String.raw`Mod 05: Enantiomeric Excess`,
    given: String.raw`Optically pure $(R)$-2-iodobutane has $[\alpha] = -15.9^\circ$. Reacting pure $(S)$-2-bromobutane with $\mathrm{NaI}$ yields 2-iodobutane with $[\alpha]_{\text{mix}} = -12.72^\circ$ (pure $S_N2$ from $(S)$ gives $(R)$ = $-15.9^\circ$).`,
    formula: String.raw`\%\,\text{ee} = \frac{|[\alpha]_{\mathrm{mix}}|}{[\alpha]_{\mathrm{pure}}} \times 100\%;\qquad \%\,\text{Major} = 50 + \frac{\%\,\text{ee}}{2}`,
    calculation: String.raw`\%\,\text{ee} = \frac{12.72}{15.90} \times 100\% = 80\%;\qquad \%\,(R)\text{-inverted} = 50 + 40 = 90\%,\qquad \%\,(S)\text{-retained} = 10\%`,
    result: String.raw`$80\%\ \mathrm{ee} \implies 90\%$ inverted $(R)$-isomer $+ 10\%$ retained $(S)$-isomer`,
    unit: String.raw`\%`,
    keyTakeaway:
      String.raw`$80\%\ \text{ee}$ corresponds to $80\%$ pure inversion plus $20\%$ racemised ($10\%$ $(R) + 10\%$ $(S)$), summing to $90\%$ $(R)$ and $10\%$ $(S)$ total!`,
  },
  {
    id: 'nt-15-07',
    title: String.raw`Competitive $S_N2$ vs $S_N1$ Rate Multiplier on Concentration Changes`,
    module: String.raw`Mod 04: Rate Laws`,
    given: String.raw`In an $S_N2$ experiment ($[\mathrm{RBr}] = 0.20\text{ M}$, $[\mathrm{CN^-}] = 0.50\text{ M}$, rate $= 1.0 \times 10^{-4}\text{ M s}^{-1}$), both $[\mathrm{RBr}]$ is tripled and $[\mathrm{CN^-}]$ is halved (total volume held constant). Compare vs an $S_N1$ reaction.`,
    formula: String.raw`\mathrm{Rate}_{S_N2} = k[\mathrm{RBr}][\mathrm{CN^-}];\qquad \mathrm{Rate}_{S_N1} = k'[\mathrm{RBr}]`,
    calculation: String.raw`\text{Factor}_{S_N2} = 3 \times \frac{1}{2} = 1.5\implies 1.5 \times 10^{-4}\text{ M s}^{-1};\qquad \text{Factor}_{S_N1} = 3\implies 3.0 \times 10^{-4}\text{ M s}^{-1}`,
    result: String.raw`$S_N2$ climbs $1.5\times$ ($1.5\times 10^{-4}$), whereas $S_N1$ climbs $3.0\times$ ($3.0\times 10^{-4}$)`,
    unit: String.raw`\text{mol L}^{-1}\text{s}^{-1}`,
    keyTakeaway:
      String.raw`$S_N1$ responds exclusively to substrate concentration $[\mathrm{RBr}]$ ($3\times$), completely ignoring the halving of $[\mathrm{CN^-}]$.`,
  },
  {
    id: 'nt-15-08',
    title: String.raw`Number of Stereoisomers for Symmetric vs Unsymmetric Dihalides`,
    module: String.raw`Mod 05: Meso & Enantiomers`,
    given: String.raw`Compare (A) 2,3-dibromobutane $\mathrm{CH_3CH(Br)CH(Br)CH_3}$ vs (B) 2-bromo-3-chlorobutane $\mathrm{CH_3CH(Br)CH(Cl)CH_3}$.`,
    formula: String.raw`\text{Unsymmetric (}n\text{)} = 2^n;\qquad \text{Symmetric even }n:\; 2^{n-1} + 2^{(n/2)-1}`,
    calculation: String.raw`n=2\text{ in both}:\quad \text{Count}(A) = 2^{1} + 2^{0} = 2\text{ (active } d,l\text{ pair)} + 1\text{ (meso)} = 3;\quad \text{Count}(B) = 2^2 = 4\text{ (all 4 active)}`,
    result: String.raw`A: $3$ stereoisomers ($2$ chiral + $1$ meso); B: $4$ chiral ($2\ dl$ pairs)`,
    unit: String.raw`\text{isomers}`,
    keyTakeaway:
      String.raw`Replacing one $-\mathrm{Br}$ with $-\mathrm{Cl}$ destroys end-to-end molecular symmetry, converting the single inactive meso form into an active pair of enantiomers!`,
  },
  {
    id: 'nt-15-09',
    title: String.raw`Two-Step Walden Inversion + Retention Sequence Stereochemistry`,
    module: String.raw`Mod 05: Multi-step Configuration`,
    given: String.raw`$(S)$-2-butanol reacts with: (Step 1) neat $\mathrm{SOCl_2}$ (no pyridine), (Step 2) $\mathrm{NaI}$ in dry acetone, (Step 3) $\mathrm{CH_3O^-Na^+}$ in dry $\mathrm{DMSO}$.`,
    formula: String.raw`S_Ni\ (\text{Retention}) \longrightarrow S_N2\ (\text{Inversion}) \longrightarrow S_N2\ (\text{Inversion})`,
    calculation: String.raw`(S)\text{-alcohol} \xrightarrow{S_Ni\text{ Ret}} (S)\text{-RCl} \xrightarrow{\text{Finkelstein Inv}} (R)\text{-RI} \xrightarrow{S_N2\text{ Inv}} (S)\text{-ether}`,
    result: String.raw`Final product has overall net retention back to $(S)$-2-methoxybutane`,
    unit: String.raw`\text{Stereo}`,
    keyTakeaway:
      String.raw`Two consecutive $S_N2$ inversions cancel cleanly back to original configuration; neat $\mathrm{SOCl_2}$ retains, then Finkelstein ($S_N2$) inverts, then Williamson ($S_N2$) inverts back!`,
  },
  {
    id: 'nt-15-10',
    title: String.raw`Total Halogenated Products from Finkelstein Equilibrium Stoichiometry`,
    module: String.raw`Mod 03: Halogen Exchange`,
    given: String.raw`$0.25\text{ mol}$ of 1-bromopropane ($M = 123\text{ g/mol}$) reacts with $0.30\text{ mol}$ $\mathrm{NaI}$ in dry acetone at $96\%$ isolated yield.`,
    formula: String.raw`m(\mathrm{C_3H_7I}) = n_{\mathrm{lim}} \times \eta \times M(\mathrm{C_3H_7I})`,
    calculation: String.raw`\text{Limiting } = 0.25\text{ mol } \mathrm{C_3H_7Br};\quad M(\mathrm{C_3H_7I}) = 36+7+127 = 170\text{ g/mol};\quad m = 0.25 \times 0.96 \times 170 = 40.8\text{ g}`,
    result: String.raw`$40.8\text{ g}$ of 1-iodopropane and $0.24\text{ mol}$ ($24.7\text{ g}$) precipitated $\mathrm{NaBr}$`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Insoluble $\mathrm{NaBr}$ drives near-quantitative conversion in dry acetone; swapping $\mathrm{Br}\ (80)$ for $\mathrm{I}\ (127)$ increases product molar mass by $+47\text{ g/mol}$.`,
  },
  {
    id: 'nt-15-11',
    title: String.raw`Zaitsev vs Hofmann Regioselectivity Ratio on 2-Bromopentane`,
    module: String.raw`Mod 06: E2 Regioselectivity`,
    given: String.raw`$30.2\text{ g}$ of 2-bromopentane ($M = 151\text{ g/mol}$, $0.20\text{ mol}$) is heated with alcoholic $\mathrm{KOH}$ giving an $81\% : 19\%$ pent-2-ene : pent-1-ene mixture at $100\%$ conversion.`,
    formula: String.raw`m_{\mathrm{major}} = n \times 0.81 \times M(\mathrm{C_5H_{10}})`,
    calculation: String.raw`M(\mathrm{C_5H_{10}}) = 70\text{ g/mol};\quad m(\text{pent-2-ene}) = 0.20 \times 0.81 \times 70 = 11.34\text{ g};\quad m(\text{pent-1-ene}) = 0.20 \times 0.19 \times 70 = 2.66\text{ g}`,
    result: String.raw`$11.34\text{ g}$ pent-2-ene (major Zaitsev) $+ 2.66\text{ g}$ pent-1-ene`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Pent-2-ene carries two alkyl groups ($\alpha$-$\mathrm{CH_3}$ + $\alpha$-$\mathrm{C_2H_5}$ = 5 hyperconjugative H atoms) versus only 2 $\alpha$-H atoms in pent-1-ene, yielding the classic NCERT $81:19$ split.`,
  },
  {
    id: 'nt-15-12',
    title: String.raw`Zerewitinoff Active-Hydrogen Methane Volume from Grignard Quenching`,
    module: String.raw`Mod 06: Grignard Quench`,
    given: String.raw`$0.10\text{ mol}$ of 4-hydroxybenzoic acid ($\mathrm{HO-C_6H_4-COOH}$) reacts with excess $\mathrm{CH_3MgBr}$ in anhydrous ether at STP ($1\text{ mol gas} = 22.4\text{ L}$).`,
    formula: String.raw`V(\mathrm{CH_4}) = n(\text{active H}) \times V_m`,
    calculation: String.raw`\text{Active H per molecule} = 1\ (\text{phenolic }-\mathrm{OH}) + 1\ (\text{carboxylic }-\mathrm{COOH}) = 2;\quad V = 0.10 \times 2 \times 22.4 = 4.48\text{ L}`,
    result: String.raw`$0.20\text{ mol}$ $\mathrm{CH_4}$ ($4.48\text{ L}$ at STP)`,
    unit: String.raw`\text{L at STP}`,
    keyTakeaway:
      String.raw`Every acidic $\mathrm{O-H, N-H, S-H}$, or terminal alkyne $\equiv\mathrm{C-H}$ releases exactly $1\text{ mol}$ alkane ($\mathrm{CH_4}$) from excess $\mathrm{CH_3MgBr}$!`,
  },
  {
    id: 'nt-15-13',
    title: String.raw`Mixed Wurtz Synthesis Statistical Side-Product Stoichiometry`,
    module: String.raw`Mod 06: Metal Couplings`,
    given: String.raw`$1.0\text{ mol}$ $\mathrm{CH_3Br}$ + $1.0\text{ mol}$ $\mathrm{CH_3CH_2Br}$ are treated with $2.0\text{ mol}$ $\mathrm{Na}$ in dry ether assuming purely statistical radical/carbanion coupling ($1 : 2 : 1$ ratio).`,
    formula: String.raw`2\,\mathrm{RBr} + 2\,\mathrm{R'Br} + 4\,\mathrm{Na} \longrightarrow \underbrace{\mathrm{R-R}}_{1} + \underbrace{2\,\mathrm{R-R'}}_{2} + \underbrace{\mathrm{R'-R'}}_{1}`,
    calculation: String.raw`\text{Total alkane moles} = \frac{2.0\text{ mol } \mathrm{RX}}{2} = 1.0\text{ mol}\implies 0.25\text{ mol }\mathrm{C_2H_6} + 0.50\text{ mol }\mathrm{C_3H_8} + 0.25\text{ mol }\mathrm{C_4H_{10}}`,
    result: String.raw`$50\%$ $\mathrm{C_3H_8}$ ($22.0\text{ g}$) $+ 25\%$ $\mathrm{C_2H_6}$ ($7.5\text{ g}$) $+ 25\%$ $\mathrm{C_4H_{10}}$ ($14.5\text{ g}$)`,
    unit: String.raw`\text{mol / g}`,
    keyTakeaway:
      String.raw`Even under ideal statistics, mixed Wurtz wastes $50\%$ of starting material as symmetrical dimers ($\mathrm{C_2H_6}$ and $\mathrm{C_4H_{10}}$), explaining why Wurtz fails for unsymmetrical alkanes.`,
  },
  {
    id: 'nt-15-14',
    title: String.raw`Balz-Schiemann & Sandmeyer Sequence Mass Yield from Aniline`,
    module: String.raw`Mod 03: Haloarene Routes`,
    given: String.raw`$18.6\text{ g}$ aniline ($\mathrm{C_6H_5NH_2}$, $M = 93\text{ g/mol}$) undergoes diazotisation ($80\%$ yield) and Balz-Schiemann pyrolysis ($75\%$ step yield) to fluorobenzene ($\mathrm{C_6H_5F}$, $M = 96\text{ g/mol}$).`,
    formula: String.raw`m(\mathrm{C_6H_5F}) = n_{\mathrm{aniline}} \times \eta_1 \times \eta_2 \times M(\mathrm{C_6H_5F})`,
    calculation: String.raw`n_{\mathrm{aniline}} = \frac{18.6}{93} = 0.20\text{ mol};\quad n(\mathrm{PhF}) = 0.20 \times 0.80 \times 0.75 = 0.12\text{ mol};\quad m = 0.12 \times 96 = 11.52\text{ g}`,
    result: String.raw`$11.52\text{ g}$ fluorobenzene ($+ 0.12\text{ mol}$ $\mathrm{N_2}$ and $0.12\text{ mol}$ $\mathrm{BF_3}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Balz-Schiemann ($\mathrm{ArN_2^+BF_4^-} \xrightarrow{\Delta} \mathrm{ArF + BF_3 + N_2}$) is the universal quantitative aryl fluoride synthesis because $\mathrm{F_2}$ explodes directly.`,
  },
  {
    id: 'nt-15-15',
    title: String.raw`Ranking Haloarenes by $S_N\mathrm{Ar}$ Hydrolysis Threshold Temperature`,
    module: String.raw`Mod 06: SNAr Energetics`,
    given: String.raw`Predict order of minimum hydrolysis temperature in $\mathrm{aq.\ NaOH}$ across: (I) Chlorobenzene, (II) $m$-chloronitrobenzene, (III) $p$-chloronitrobenzene, (IV) $2,4$-dinitrochlorobenzene, (V) $2,4,6$-trinitrochlorobenzene.`,
    formula: String.raw`\Delta G^\ddagger_{S_N\mathrm{Ar}}\text{ drops steeply per } o/p\text{-}\mathrm{NO_2}\;(\text{NOT } m\text{-}\mathrm{NO_2})`,
    calculation: String.raw`\text{Temp (K)}:\quad \text{I}\ (623) \approx \text{II}\ (\text{high, no }-R) > \text{III}\ (443) > \text{IV}\ (368) > \text{V}\ (323,\text{ warm }\mathrm{H_2O})`,
    result: String.raw`Rate order: $\mathrm{V} > \mathrm{IV} > \mathrm{III} \gg \mathrm{II} > \mathrm{I}$`,
    unit: String.raw`\text{K}`,
    keyTakeaway:
      String.raw`$m$-Chloronitrobenzene reacts slightly faster than chlorobenzene only by weak $-I$, lagging orders of magnitude behind ortho/para nitro isomers.`,
  },
  {
    id: 'nt-15-16',
    title: String.raw`Liquid Layer Separation & Chloroform-to-Phosgene Oxidation Stoichiometry`,
    module: String.raw`Mod 07: Polyhalomethanes`,
    given: String.raw`$23.9\text{ g}$ of pure liquid $\mathrm{CHCl_3}$ ($M = 119.5\text{ g/mol}$, $\rho = 1.489\text{ g/mL}$) mixes with $20\text{ mL}$ water in a bottle, and $10\%$ subsequently photo-oxidises in air + UV light.`,
    formula: String.raw`\mathrm{2\,CHCl_3 + O_2} \xrightarrow{h\nu} \mathrm{2\,COCl_2 + 2\,HCl}`,
    calculation: String.raw`V(\mathrm{CHCl_3}) = \frac{23.9}{1.489} = 16.05\text{ mL (bottom!)};\quad n_{\mathrm{ox}} = 0.10 \times \frac{23.9}{119.5} = 0.020\text{ mol }\mathrm{COCl_2}\ (1.98\text{ g}) + 0.020\text{ mol }\mathrm{HCl}`,
    result: String.raw`$16.05\text{ mL}$ bottom $\mathrm{CHCl_3}$ layer; $1.98\text{ g}$ phosgene $+ 0.020\text{ mol}$ $\mathrm{HCl}$ scavenging $0.040\text{ mol}$ $\mathrm{EtOH}$`,
    unit: String.raw`\text{mL / g}`,
    keyTakeaway:
      String.raw`Because $\mathrm{COCl_2 + 2\,EtOH \to (EtO)_2CO + 2\,HCl}$, $1\text{ mol}$ phosgene consumes $2\text{ mol}$ ethanol scavenger while releasing $\mathrm{HCl}$ detectable by $\mathrm{AgNO_3}$.`,
  },
  {
    id: 'nt-15-17',
    title: String.raw`Silver Nitrate ($\mathrm{AgNO_3}$) Titration Equivalents Across Mixed-Halide Molecules`,
    module: String.raw`Mod 04: Ionisation Test`,
    given: String.raw`$0.10\text{ mol}$ of (A) 4-chlorobenzyl chloride ($\mathrm{Cl-C_6H_4-CH_2Cl}$) and (B) $(1\text{-bromoethyl})$-benzene vs bromobenzene ($\mathrm{PhBr}$) are warmed with excess aqueous $\mathrm{AgNO_3}$.`,
    formula: String.raw`n(\mathrm{AgX}\downarrow) = \text{Moles of labile } sp^3\text{ (benzylic/allylic/alkyl) halide ONLY}`,
    calculation: String.raw`\text{Aryl } -\mathrm{Cl}\text{ on ring of (A) stays inert } (sp^2,+R);\quad \text{benzylic } -\mathrm{CH_2Cl}\text{ ionises } 1:1 \implies 0.10\text{ mol }\mathrm{AgCl}\downarrow\ (14.35\text{ g});\quad \mathrm{PhBr}\implies 0\text{ g}`,
    result: String.raw`A gives $0.10\text{ mol}$ ($14.35\text{ g}$) $\mathrm{AgCl}\downarrow$; $\mathrm{PhBr}$ gives $0\text{ mol}$`,
    unit: String.raw`\text{mol / g}`,
    keyTakeaway:
      String.raw`Warm $\mathrm{AgNO_3}$ cleanly distinguishes aryl/vinylic halogens (zero precipitate) from alkyl/allylic/benzylic halogens ($1\text{ equiv}$ $\mathrm{AgX}\downarrow$ per labile $sp^3$ halogen).`,
  },
  {
    id: 'nt-15-18',
    title: String.raw`Freon-12 ($\mathrm{CCl_2F_2}$) Industrial Swarts Batch Stoichiometry`,
    module: String.raw`Mod 07: CFCs & Ozone`,
    given: String.raw`Prepare Freon-12 from $46.2\text{ g}$ $\mathrm{CCl_4}$ ($M = 154\text{ g/mol}$) and $35.8\text{ g}$ $\mathrm{SbF_3}$ ($M = 179\text{ g/mol}$) with $\mathrm{SbCl_5}$ catalyst.`,
    formula: String.raw`\mathrm{3\,CCl_4 + 2\,SbF_3} \xrightarrow{\mathrm{SbCl_5}} \mathrm{3\,CCl_2F_2 + 2\,SbCl_3}`,
    calculation: String.raw`n(\mathrm{CCl_4}) = \frac{46.2}{154} = 0.30\text{ mol};\quad n(\mathrm{SbF_3}) = \frac{35.8}{179} = 0.20\text{ mol}\;(\text{exact } 3:2\text{ match!})\implies n(\mathrm{CCl_2F_2}) = 0.30\text{ mol}\ (36.3\text{ g})`,
    result: String.raw`$0.30\text{ mol}$ ($36.3\text{ g}$) of $\mathrm{CCl_2F_2}$ plus $0.20\text{ mol}$ $\mathrm{SbCl_3}$`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Two moles of $\mathrm{SbF_3}$ ($6\text{ F}$) fluorinate three moles of $\mathrm{CCl_4}$ cleanly to $\mathrm{CCl_2F_2}$ ($6\text{ Cl}$ replaced), validating the Rule-of-90 formula $\mathrm{CCl_2F_2}$.`,
  },
  {
    id: 'nt-15-19',
    title: String.raw`p,p'-DDT Condensation Stoichiometry, Molar Mass & Chlorines Count`,
    module: String.raw`Mod 07: Pesticides & DDT`,
    given: String.raw`Condense $14.75\text{ g}$ chloral ($\mathrm{Cl_3CCHO}$, $M = 147.5\text{ g/mol}$) with $22.5\text{ g}$ chlorobenzene ($\mathrm{C_6H_5Cl}$, $M = 112.5\text{ g/mol}$) in $\mathrm{conc.\ H_2SO_4}$.`,
    formula: String.raw`\mathrm{Cl_3CCHO + 2\,C_6H_5Cl \xrightarrow{H_2SO_4} C_{14}H_9Cl_5 + H_2O}`,
    calculation: String.raw`n(\text{chloral}) = 0.10,\;n(\mathrm{PhCl}) = 0.20\;(\text{exact }1:2);\quad M(\mathrm{DDT}) = 14(12)+9(1)+5(35.5) = 354.5\text{ g/mol};\quad m = 0.10 \times 354.5 = 35.45\text{ g}`,
    result: String.raw`$35.45\text{ g}$ $p,p'$-DDT ($\mathrm{C_{14}H_9Cl_5}$, $5\text{ Cl}$ atoms, $sp^2\text{ C}=12$, $sp^3\text{ C}=2$)`,
    unit: String.raw`\text{g / count}`,
    keyTakeaway:
      String.raw`Memorise DDT's structural integers for IISER IAT: $14$ total carbons ($12$ aromatic $sp^2$ + $2$ bridge/trichloromethyl $sp^3$), $9\text{ H}$, and $5\text{ Cl}$ atoms ($M = 354.5\text{ g/mol}$).`,
  },
  {
    id: 'nt-15-20',
    title: String.raw`Mixed Multi-Step Synthesis Predictor: Propene $\to$ 1-Iodobutane Extension Trap`,
    module: String.raw`Mod 03 + Mod 04 + Mod 06 Integration`,
    given: String.raw`Transform $\mathrm{CH_3CH=CH_2}$ cleanly into pure $n$-butane vs $1$-iodopropane via NCERT Chapter 15 steps.`,
    formula: String.raw`\mathrm{CH_3CH=CH_2} \xrightarrow{\mathrm{HBr}/\text{peroxide}} \mathrm{CH_3CH_2CH_2Br} \begin{cases} \xrightarrow{\mathrm{NaI}/\text{dry acetone}} \mathrm{CH_3CH_2CH_2I}\;(1\text{-iodopropane}) \\ \xrightarrow{\mathrm{Na}/\text{dry ether}}\text{gives hexane},\ \text{NOT butane (use }\mathrm{Mg/CO_2}\text{ or }\mathrm{KCN}\text{ +1 C!)} \end{cases}`,
    calculation: String.raw`\text{For } +1\text{ C extension}: \mathrm{PrBr} \xrightarrow{\mathrm{KCN}} \mathrm{PrCN}\;(\text{4 C nitrile});\quad \text{For }\mathrm{PrI}: \mathrm{HBr/peroxide}\ (\text{Kharasch}) \to \mathrm{Finkelstein}\ \mathrm{NaI/acetone}`,
    result: String.raw`Kharasch $\mathrm{HBr}$ + Finkelstein $\mathrm{NaI}$ $\to$ 1-iodopropane cleanly in 2 steps`,
    unit: String.raw`\text{2-step route}`,
    keyTakeaway:
      String.raw`Combining Kharasch peroxide addition ($\mathrm{HBr/ROOR}$) with Finkelstein exchange ($\mathrm{NaI/acetone}$) provides a universal terminal-functionalisation bridge across organic synthesis.`,
  },
];

// =========================================================================
// PART E: QUICK JUMP SEARCH CHIPS (30 CHIPS)
// =========================================================================

export const SEARCH_CHIPS: string[] = [
  'Neopentyl',
  'Allylic',
  'Geminal',
  'Vicinal',
  'Dipole Moment',
  'CH3Cl vs CH3F',
  'Darzens SOCl2',
  'Lucas Test',
  'Finkelstein',
  'Swarts',
  'Sandmeyer',
  'Balz-Schiemann',
  'p-Dichlorobenzene',
  'SN2',
  'SN1',
  'Bridgehead',
  'KCN vs AgCN',
  'KNO2 vs AgNO2',
  'Polar Aprotic',
  'Specific Rotation',
  'Enantiomeric Excess',
  'Meso',
  'Walden Inversion',
  'Zaitsev',
  'Grignard',
  'Wurtz-Fittig',
  'SNAr',
  'Phosgene',
  'Freon-12',
  'DDT',
];
