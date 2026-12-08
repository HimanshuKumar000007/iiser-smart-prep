// =======================================================================
// IISER SmartPrep -- Aldehydes, Ketones, and Carboxylic Acids (Ch 17)
// Premium Formula Vault Data Repository
// Chemistry . NCERT Class 12 Unit 8 (Ch 12/17) . IISER IAT / JEE Advanced Syllabus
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
    title: 'Carbonyl Structure, Nomenclature, Boiling Points & Industrial Uses',
    shortTitle: 'Carbonyl & Uses',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Aldehyde & Ketone Preps: Rosenmund, DIBAL-H, Etard, Gattermann-Koch & R2Cd',
    shortTitle: 'Carbonyl Preps',
    cardCount: 5,
    icon: 'Flame',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Nucleophilic Addition Order, HCN, Bisulfite, Acetals & pH 3.5 Condensation',
    shortTitle: 'Additions & pH 3.5',
    cardCount: 5,
    icon: 'Zap',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Deoxygenation (Clemmensen vs Wolff-Kishner) & Diagnostic Tests Triad',
    shortTitle: 'Redox & Diagnostics',
    cardCount: 5,
    icon: 'Shield',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Alpha-Hydrogen Acidity: Aldol, Cross-Aldol, Cannizzaro & Ring Meta-EAS',
    shortTitle: 'Aldol & Cannizzaro',
    cardCount: 5,
    icon: 'GitBranch',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Carboxylic Acids: O-M-S-G-A, Cyclic Dimers, Preps & Substituent pKa',
    shortTitle: 'RCOOH Preps & pKa',
    cardCount: 5,
    icon: 'Scale',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Carboxylic Reactions: Diborane, Derivatives, Decarboxylation, HVZ & Benzoic EAS',
    shortTitle: 'RCOOH Rxns & HVZ',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: CARBONYL STRUCTURE, NOMENCLATURE, BOILING POINTS & USES
  // =====================================================================
  {
    id: 'ald-01',
    chapterId: 17,
    moduleId: 1,
    category: 'Carbonyl Polarity',
    title: String.raw`Planar $sp^2$ Carbonyl Bonding, Dipolar Resonance ($\mu \approx 2.3-2.8\text{ D}$) vs Alkene`,
    latex: String.raw`\underbrace{\mathrm{>C=O}}_{\text{120}^\circ\;sp^2\;\sigma+\pi} \longleftrightarrow \underbrace{\mathrm{>C^+-O^-}}_{\text{Electrophilic carbon}};\qquad \mu_{\mathrm{C=O}} \approx 2.3\text{--}2.8\text{ D} \gg \mu_{\text{ether}} \approx 1.18\text{ D}`,
    description:
      String.raw`Both $\mathrm{C}$ and $\mathrm{O}$ of the carbonyl group are $sp^2$ hybridised ($120^\circ$ bond angle), leaving an unhybridised $p$-orbital on each forming the $\pi$ bond. Oxygen's higher electronegativity polarises electron density into dipolar $\mathrm{>C^+-O^-}$, driving nucleophilic addition rather than the electrophilic addition seen in nonpolar alkenes.`,
    variables: [
      { symbol: String.raw`\text{Electrophilic C}`, meaning: String.raw`Partial positive charge attracts nucleophiles perpendicular to planar $sp^2$ face (Burgi-Dunitz angle $\sim 107^\circ$)`, unit: String.raw`sp^2 \to sp^3` },
      { symbol: String.raw`\text{Lewis Basic O}`, meaning: String.raw`Two non-bonding electron pairs accept protons in acid catalysis ($\mathrm{>C=OH^+}$)`, unit: String.raw`\text{Activated}` },
      { symbol: String.raw`\mu\ (\text{Debye})`, meaning: String.raw`Propanal ($2.52\text{ D}$) and Propanone ($2.88\text{ D}$) hold strong permanent dipoles`, unit: String.raw`\text{D}` },
    ],
    validity: [
      String.raw`Because neutral carbonyls lack acidic $\mathrm{O-H}$ protons, they form dipole-dipole associations in the pure liquid (boiling above ethers/alkanes) yet accept H-bonds from water.`,
    ],
    examApplication:
      String.raw`Justifying why aldehydes/ketones undergo nucleophilic addition whereas alkenes undergo electrophilic addition despite both holding one $\pi$ bond.`,
    iiserTips:
      String.raw`Remember the two faces of $\mathrm{C=O}$: $\mathrm{C}$ acts as electrophilic Lewis acid center, while $\mathrm{O}$ acts as basic/nucleophilic site.`,
    commonTrap:
      String.raw`Treating $\mathrm{C=O}$ as an electrophilic-addition substrate like $\mathrm{C=C}$, or writing $\mathrm{H-C(=O)-H}$ bond angle as $109.5^\circ$.`,
    crossRefs: ['ald-04', 'ald-11', 'ald-26'],
    isHighYield: true,
  },
  {
    id: 'ald-02',
    chapterId: 17,
    moduleId: 1,
    category: 'IUPAC Naming',
    title: String.raw`Carbonyl IUPAC Rules: -al, -carbaldehyde, formyl/oxo & Consonant -e Retention`,
    latex: String.raw`\text{Chain: } -\mathrm{CHO} \to \text{-al};\qquad \text{Ring-attached } -\mathrm{CHO} \to \text{-carbaldehyde};\qquad \text{Senior acid } (-\mathrm{COOH}) \implies \text{oxo- / formyl-}`,
    description:
      String.raw`Aldehydes use the suffix -al (always C-1) when in an open chain, or -carbaldehyde when directly bonded to a cyclic ring (e.g. cyclohexanecarbaldehyde, retaining -e before dial). When a higher-priority functional group such as $-\mathrm{COOH}$ is present, ketonic $\mathrm{C=O}$ becomes an oxo- prefix.`,
    variables: [
      { symbol: String.raw`\text{Acrolein}`, meaning: String.raw`$\mathrm{CH_2=CHCHO}$ = Prop-2-enal (vinyl aldehyde)`, unit: String.raw`\mathrm{C_3H_4O}` },
      { symbol: String.raw`\text{Crotonaldehyde}`, meaning: String.raw`$\mathrm{CH_3CH=CHCHO}$ = But-2-enal (product of ethanal Aldol)`, unit: String.raw`\mathrm{C_4H_6O}` },
      { symbol: String.raw`\text{Mesityl oxide}`, meaning: String.raw`$\mathrm{(CH_3)_2C=CHCOCH_3}$ = 4-Methylpent-3-en-2-one (from acetone Aldol)`, unit: String.raw`\mathrm{C_6H_{10}O}` },
    ],
    validity: [
      String.raw`Retain final -e in dialdehydes because the suffix starts with consonant d-: ethane-1,2-dial (glyoxal), propane-1,3-dial.`,
      String.raw`3-Oxobutanoic acid and 4-oxopentanoic acid treat internal carbonyls strictly as oxo- prefixes; terminal $-\mathrm{CHO}$ as prefix is formyl- (2-formylbenzoic acid) or oxo- if counted in main chain.`,
    ],
    examApplication:
      String.raw`Translating NCERT trivial names (acrolein, crotonaldehyde, cinnamaldehyde, mesityl oxide, vanillin, phthaldehyde) cleanly into IUPAC names.`,
    iiserTips:
      String.raw`Learn the benzene ring family: Phthaldehyde ($1,2$-dicarbaldehyde), Vanillin (4-hydroxy-3-methoxybenzaldehyde), Cinnamaldehyde (3-phenylprop-2-enal).`,
    commonTrap:
      String.raw`Calling cyclohexanecarbaldehyde "cyclohexylmethanal" or dropping the carbon of ketone C=O when numbering oxo-pentanoic acid.`,
    crossRefs: ['ald-03', 'ald-21', 'ald-26'],
    isHighYield: false,
  },
  {
    id: 'ald-03',
    chapterId: 17,
    moduleId: 1,
    category: 'Commercial Uses',
    title: String.raw`Formalin ($40\%$ $\mathrm{HCHO}$), Acetone/MEK & Flavour Aromatics`,
    latex: String.raw`\text{Formalin} = 40\%\text{ aq. }\mathrm{HCHO}\;(\text{biological specimens + Bakelite});\qquad \mathrm{CH_3CHO} \to \mathrm{CH_3COOH,\ Ethyl\ acetate}`,
    description:
      String.raw`Aldehydes and ketones anchor major polymer, solvent, and fragrance industries: Formalin ($40\%$ aqueous methanal) preserves tissues and builds Bakelite/urea-formaldehyde resins; acetone and butan-2-one serve as industrial solvents; benzaldehyde, vanillin, and butyric acid supply flavours.`,
    variables: [
      { symbol: String.raw`\text{Formalin}`, meaning: String.raw`$40\%$ aqueous methanal solution used to preserve biological specimens`, unit: String.raw`40\%\text{ w/v}` },
      { symbol: String.raw`\text{Bakelite}`, meaning: String.raw`Phenol-formaldehyde thermosetting polymer built from $\mathrm{HCHO + PhOH}$`, unit: String.raw`\text{Resin}` },
      { symbol: String.raw`\text{MEK / Acetone}`, meaning: String.raw`Propanone and butan-2-one act as miscible low-boiling paint/varnish solvents`, unit: String.raw`\text{Solvents}` },
    ],
    validity: [
      String.raw`Formaldehyde polymerises gently to solid trioxane or paraformaldehyde on evaporation and reacts with $\mathrm{NH_3}$ to yield hexamethylenetetramine (urotropine).`,
    ],
    examApplication:
      String.raw`Direct NCERT fact match questions on Formalin concentration ($40\%$), Bakelite aldehyde monomer, and Vanillin / Cinnamaldehyde / Acetophenone uses.`,
    iiserTips:
      String.raw`Also connect NCERT cross-chapter polymer link: Urea-formaldehyde + Phenol-formaldehyde (Bakelite) + Nylon-6,6 (Adipic acid) all draw from Ch 17.`,
    commonTrap:
      String.raw`Thinking Formalin is $100\%$ liquid formaldehyde or $10\%$ methanol rather than $40\%$ aqueous formaldehyde.`,
    crossRefs: ['ald-02', 'ald-24', 'ald-30'],
    isHighYield: false,
  },
  {
    id: 'ald-04',
    chapterId: 17,
    moduleId: 1,
    category: 'Boiling Point Ladder',
    title: String.raw`Comparable Molar Mass ($M \approx 58-60$) Boiling Point Hierarchy`,
    latex: String.raw`\text{bp:}\;\mathrm{C_4H_{10}}\;(273\text{ K}) < \mathrm{MeOEt}\;(281\text{ K}) < \mathrm{EtCHO}\;(322\text{ K}) < \mathrm{Me_2CO}\;(329\text{ K}) < n\text{-PrOH}\;(370\text{ K}) < \mathrm{AcOH}\;(391\text{ K})`,
    description:
      String.raw`Across organic families of near-equal molar mass ($58-60\text{ g/mol}$), boiling point rises cleanly with intermolecular attraction: weak London dispersion (butane) $<$ ether dipole (methoxyethane) $<$ polar $\mathrm{C=O}$ dipole (aldehydes/ketones) $<$ intermolecular H-bonding (alcohols) $<$ cyclic dimeric H-bonding (carboxylic acids).`,
    variables: [
      { symbol: String.raw`\text{Me}_2\text{CO vs EtCHO}`, meaning: String.raw`Ketones carry slightly higher dipole moment ($2.88\text{ D}$) than isomeric aldehydes ($2.52\text{ D}$), boiling marginally higher`, unit: String.raw`329 > 322\text{ K}` },
      { symbol: String.raw`\text{Alcohols > Carbonyls}`, meaning: String.raw`Intermolecular $\mathrm{O-H\cdots O}$ H-bonds outperform carbonyl dipole attractions by $\sim 40-50\text{ K}$`, unit: String.raw`370 > 329\text{ K}` },
      { symbol: String.raw`\text{Water Solubility}`, meaning: String.raw`Methanal, ethanal, and propanone are infinitely water-miscible via H-bonding from $\mathrm{H_2O}$`, unit: String.raw`\le \mathrm{C_4}` },
    ],
    validity: [
      String.raw`Aqueous solubility falls sharply beyond $\mathrm{C_4}$ as hydrophobic hydrocarbon tails outweigh single carbonyl H-bond acceptance.`,
    ],
    examApplication:
      String.raw`NCERT Intext ranking problem: arrange $\mathrm{CH_3CH_2CH_2CHO}$, $\mathrm{CH_3CH_2CH_2CH_2OH}$, $\mathrm{H_5C_2-O-C_2H_5}$, and $\mathrm{CH_3(CH_2)_3CH_3}$ in increasing boiling point.`,
    iiserTips:
      String.raw`Remember the golden ordering: Alkane $<$ Ether $<$ Aldehyde $\lesssim$ Ketone $<$ Alcohol $<$ Carboxylic Acid!`,
    commonTrap:
      String.raw`Placing propanone above propan-1-ol because of acetone's high dipole moment ($2.88\text{ D}$), forgetting alcohols possess true $\mathrm{O-H\cdots O}$ H-bonding.`,
    crossRefs: ['ald-01', 'ald-27'],
    isHighYield: true,
  },
  {
    id: 'ald-05',
    chapterId: 17,
    moduleId: 1,
    category: 'Preps Classification',
    title: String.raw`Alcohol & Hydrocarbon Routes to Carbonyls: $\mathrm{PCC}$, $\mathrm{Cu/573 K}$ & Ozonolysis`,
    latex: String.raw`1^\circ\;\mathrm{RCH_2OH} \xrightarrow{\mathrm{PCC}\text{ or }\mathrm{Cu/573 K}} \mathrm{RCHO};\qquad 2^\circ\;\mathrm{R_2CHOH} \xrightarrow{\mathrm{CrO_3 / Cu}} \mathrm{R_2CO};\qquad \mathrm{R_2C=CHR'} \xrightarrow[\text{2. }\mathrm{Zn/H_2O}]{\text{1. }\mathrm{O_3}} \mathrm{R_2CO + R'CHO}`,
    description:
      String.raw`Carbonyls arise reliably from two foundation routes: controlled oxidation/dehydrogenation of $1^\circ$ alcohols (yielding aldehydes via anhydrous $\mathrm{PCC}$ or $\mathrm{Cu/573 K}$) or $2^\circ$ alcohols (ketones), and reductive ozonolysis of alkenes ($\mathrm{O_3}$, then $\mathrm{Zn/H_2O}$) plus $\mathrm{Hg^{2+}/H_2SO_4}$ alkyne hydration.`,
    variables: [
      { symbol: String.raw`\mathrm{HC\equiv CH + H_2O}`, meaning: String.raw`Only ethyne yields ethanal ($\mathrm{CH_3CHO}$); all terminal/internal alkynes give ketones via $\mathrm{Hg^{2+}/H_2SO_4}$`, unit: String.raw`\text{Kucherov}` },
      { symbol: String.raw`\mathrm{Ca(RCOO)_2} \xrightarrow{\Delta}`, meaning: String.raw`Dry distillation of calcium formate gives $\mathrm{HCHO}$; calcium acetate gives acetone`, unit: String.raw`\text{Classical}` },
    ],
    validity: [
      String.raw`Acid-assisted $\mathrm{KMnO_4}$ or $\mathrm{K_2Cr_2O_7}$ over-oxidises $1^\circ$ alcohols straight past aldehydes into carboxylic acids unless volatile $\mathrm{RCHO}$ is immediately distilled out.`,
    ],
    examApplication:
      String.raw`Choosing $\mathrm{HgSO_4/H_2SO_4}$ on propyne (yields Propanone, NOT Propanal!) vs Hydroboration-oxidation ($\mathrm{Sia_2BH/H_2O_2}$, yielding Propanal).`,
    iiserTips:
      String.raw`Combine reductive ozonolysis ($\mathrm{O_3 + Zn/H_2O}$ or $\mathrm{Me_2S}$) with aldol condensation backward: cleave the $\mathrm{C=C}$ enone back into its constituent carbonyls!`,
    commonTrap:
      String.raw`Drawing propanal from propyne $+\ \mathrm{Hg^{2+}/H^+}$ hydration (Markovnikov enol always tautomerises to acetone!).`,
    crossRefs: ['ald-06', 'ald-07', 'ald-29'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 2: NAMED ALDEHYDE & KETONE SYNTHESES
  // =====================================================================
  {
    id: 'ald-06',
    chapterId: 17,
    moduleId: 2,
    category: 'Rosenmund Reduction',
    title: String.raw`Rosenmund Acyl Chloride Reduction ($\mathrm{H_2 / Pd-BaSO_4}$, S/Quinoline Poison)`,
    latex: String.raw`\mathrm{R-CO-Cl + H_2} \xrightarrow[\text{S or quinoline}]{\mathrm{Pd\ /\ BaSO_4}} \mathrm{R-CHO + HCl};\qquad \mathrm{HCOCl}\text{ unstable}\implies \text{FAILS for }\mathrm{HCHO}`,
    description:
      String.raw`Hydrogenating acid chlorides over palladium deposited on barium sulfate ($\mathrm{Pd-BaSO_4}$) partially poisoned with sulfur or quinoline cleanly arrests reduction at the aldehyde without over-reducing $\mathrm{RCHO}$ to a primary alcohol.`,
    variables: [
      { symbol: String.raw`\mathrm{BaSO_4 + S}`, meaning: String.raw`Moderates $\mathrm{Pd}$ catalytic activity so generated aldehyde is not attacked`, unit: String.raw`\text{Catalyst poison}` },
      { symbol: String.raw`\mathrm{C_6H_5COCl}`, meaning: String.raw`Benzoyl chloride cleanly reduces to benzaldehyde ($\mathrm{C_6H_5CHO}$)`, unit: String.raw`\text{Aromatic ok}` },
    ],
    validity: [
      String.raw`Methanal ($\mathrm{HCHO}$) CANNOT be made by Rosenmund reduction because formyl chloride ($\mathrm{HCOCl}$) decomposes spontaneously into $\mathrm{CO + HCl}$ at room temperature.`,
    ],
    examApplication:
      String.raw`Identifying the exact reagent/poison for $\mathrm{C_6H_5COCl \to C_6H_5CHO}$ or spotting which aldehyde fails Rosenmund synthesis ($\mathrm{HCHO}$).`,
    iiserTips:
      String.raw`Lindlar catalyst ($\mathrm{Pd/CaCO_3}$ + quinoline/Pb) slows alkyne $\to$ cis-alkene; Rosenmund catalyst ($\mathrm{Pd/BaSO_4}$ + S/quinoline) slows $\mathrm{RCOCl \to RCHO}$!`,
    commonTrap:
      String.raw`Omitting $\mathrm{BaSO_4/S}$ poison (free $\mathrm{Pd}$ yields $\mathrm{RCH_2OH}$), or trying to prepare methanal from $\mathrm{HCOCl}$.`,
    crossRefs: ['ald-07', 'ald-10', 'ald-32'],
    isHighYield: true,
  },
  {
    id: 'ald-07',
    chapterId: 17,
    moduleId: 2,
    category: 'Nitrile & Ester Reduction',
    title: String.raw`Stephen Reduction ($\mathrm{SnCl_2/HCl}$) & Cold DIBAL-H ($\mathrm{195\ K}$) on Nitriles / Esters`,
    latex: String.raw`\mathrm{R-CN} \xrightarrow[\text{2. }\mathrm{H_3O^+}]{\text{1. }\mathrm{SnCl_2/HCl}} \mathrm{RCHO};\qquad \mathrm{R-CN}\;\text{or}\;\mathrm{R-COOR'} \xrightarrow[\text{2. }\mathrm{H_2O}]{\text{1. }\mathrm{DIBAL-H}\;(195\text{ K})} \mathrm{R-CHO}`,
    description:
      String.raw`Stephen reaction reduces nitriles with stannous chloride in HCl to imine salts hydrolysed on boiling to aldehydes. Diisobutylaluminium hydride ($\mathrm{DIBAL-H}$, $\mathrm{AlH(i\text{-Bu})_2}$) at low temperature ($195\text{ K} = -78^\circ\mathrm{C}$) selectively reduces BOTH nitriles and esters to aldehydes cleanly preserving $\mathrm{C=C}$ bonds.`,
    variables: [
      { symbol: String.raw`\mathrm{DIBAL-H}\ (195\text{ K})`, meaning: String.raw`Bulky hydride limits delivery to one equivalent before hydrolysis ($\mathrm{-CN \to -CHO}$, $\mathrm{-COOR \to -CHO + R'OH}$)`, unit: String.raw`-78^\circ\mathrm{C}` },
      { symbol: String.raw`\mathrm{SnCl_2 / HCl}`, meaning: String.raw`Stephen's classical route via stannic chloride complex $[\mathrm{RCH=NH_2^+}]_{2}\mathrm{SnCl_6^{2-}}$`, unit: String.raw`\text{Stephen}` },
    ],
    validity: [
      String.raw`Strictly control temperature: if DIBAL-H is run warm or in excess on esters, it collapses cleanly over to $1^\circ$ alcohols; strictly $1\text{ equiv}$ at $195\text{ K}$ in toluene/hexane halts at aldehyde!`,
      String.raw`$\mathrm{LiAlH_4}$ cannot substitute here: it reduces nitriles $\to 1^\circ$ amines ($\mathrm{RCH_2NH_2}$) and esters $\to 1^\circ$ alcohols.`,
    ],
    examApplication:
      String.raw`Converting ethyl hex-4-enoate or $\mathrm{CH_3-CH=CH-CH_2CH_2CN}$ cleanly to the unsaturated aldehyde preserving the double bond.`,
    iiserTips:
      String.raw`Any time an NCERT multi-step sequence shows a nitrile $\mathrm{-CN}$ or ester $\mathrm{-COOR'}$ jumping cleanly to $\mathrm{-CHO}$ while keeping a double bond safe, pick DIBAL-H, $195\text{ K}$, then $\mathrm{H_2O}$!`,
    commonTrap:
      String.raw`Using $\mathrm{LiAlH_4}$ on an ester/nitrile to obtain an aldehyde, or expecting Stephen reduction to reduce esters.`,
    crossRefs: ['ald-06', 'ald-10', 'ald-31'],
    isHighYield: true,
  },
  {
    id: 'ald-08',
    chapterId: 17,
    moduleId: 2,
    category: 'Benzaldehyde from Toluene',
    title: String.raw`Toluene Side-Chain Partial Oxidation: Etard ($\mathrm{CrO_2Cl_2}$) & $\mathrm{CrO_3 / Ac_2O}$ Trap`,
    latex: String.raw`\mathrm{Ph-CH_3} \xrightarrow[\text{2. }\mathrm{H_3O^+}]{\text{1. }\mathrm{CrO_2Cl_2 / CS_2}} \mathrm{Ph-CHO}\;\;(\text{Etard});\qquad \mathrm{Ph-CH_3} \xrightarrow[\text{2. }\mathrm{H_3O^+}]{\text{1. }\mathrm{CrO_3 / (CH_3CO)_2O}} \mathrm{Ph-CH(OAc)_2} \to \mathrm{Ph-CHO}`,
    description:
      String.raw`Warming toluene with $\mathrm{KMnO_4}$ oxidises straight to benzoic acid. Both Etard reagent (chromyl chloride in $\mathrm{CS_2}$) and $\mathrm{CrO_3}$ in acetic anhydride arrest oxidation at the aldehyde state by precipitating an insoluble chromium complex or hydrolysis-protected benzylidene diacetate intermediate.`,
    variables: [
      { symbol: String.raw`\mathrm{CrO_2Cl_2}`, meaning: String.raw`Chromyl chloride ($\mathrm{Cr(VI)}$ orange liquid) forms brown chromium adduct with toluene in $\mathrm{CS_2}$`, unit: String.raw`\text{Etard}` },
      { symbol: String.raw`\mathrm{CrO_3 / Ac_2O}`, meaning: String.raw`Acetic anhydride traps nascent aldehyde immediately as geminal benzylidene diacetate at $273-283\text{ K}$`, unit: String.raw`\text{Protected}` },
      { symbol: String.raw`\mathrm{Cl_2/h\nu \to H_2O}`, meaning: String.raw`Commercial route: benzal chloride ($\mathrm{PhCHCl_2}$) hydrolyses with water at $373\text{ K}$ to benzaldehyde`, unit: String.raw`\text{Industrial}` },
    ],
    validity: [
      String.raw`In the $\mathrm{CrO_3 / Ac_2O}$ route, acetic anhydride is ESSENTIAL: $\mathrm{CrO_3}$ in aqueous acid alone pushes right over to benzoic acid.`,
    ],
    examApplication:
      String.raw`Distinguishing toluene $\to$ benzaldehyde (Etard $\mathrm{CrO_2Cl_2}$ or $\mathrm{CrO_3/Ac_2O}$) vs toluene $\to$ benzoic acid (alkaline $\mathrm{KMnO_4/\Delta}$).`,
    iiserTips:
      String.raw`Memorise all three commercial/lab Toluene $\to$ Benzaldehyde conditions from NCERT: (1) Etard $\mathrm{CrO_2Cl_2/CS_2}$, (2) $\mathrm{CrO_3 + Ac_2O}$, (3) $2\,\mathrm{Cl_2}/h\nu \to \mathrm{PhCHCl_2} \xrightarrow{\mathrm{H_2O, 373 K}} \mathrm{PhCHO}$.`,
    commonTrap:
      String.raw`Writing $\mathrm{PhCOOH}$ from Etard $\mathrm{CrO_2Cl_2}$, or missing why $\mathrm{Ac_2O}$ prevents over-oxidation with $\mathrm{CrO_3}$.`,
    crossRefs: ['ald-09', 'ald-29'],
    isHighYield: true,
  },
  {
    id: 'ald-09',
    chapterId: 17,
    moduleId: 2,
    category: 'Aromatic Formylation',
    title: String.raw`Gattermann-Koch Formylation ($\mathrm{CO + HCl / AlCl_3-CuCl}$): Benzene $\to \mathrm{PhCHO}$`,
    latex: String.raw`\mathrm{C_6H_6} + \mathrm{CO + HCl} \xrightarrow{\mathrm{anhyd.\ AlCl_3\ /\ CuCl}} \mathrm{C_6H_5-CHO}`,
    description:
      String.raw`Treating benzene or simple alkylbenzenes with carbon monoxide and dry hydrogen chloride in the presence of anhydrous $\mathrm{AlCl_3}$ and cuprous chloride generates the formyl cation equivalent ($\mathrm{[HC\equiv O^+]AlCl_4^-}$), installing a $-\mathrm{CHO}$ group cleanly onto the aromatic ring.`,
    variables: [
      { symbol: String.raw`\mathrm{CO + HCl}`, meaning: String.raw`Replaces unstable free formyl chloride ($\mathrm{HCOCl}$) in situ as electrophilic formylating mix`, unit: String.raw`\text{Gases}` },
      { symbol: String.raw`\mathrm{AlCl_3 / CuCl}`, meaning: String.raw`Lewis acid + $\mathrm{CuCl}$ $\pi$-complexes $\mathrm{CO}$ at moderate pressure`, unit: String.raw`\text{Catalyst}` },
    ],
    validity: [
      String.raw`Avoid mixing up Gattermann-Koch ($\mathrm{CO + HCl}$ on Benzene/Toluene) with Reimer-Tiemann ($\mathrm{CHCl_3 + NaOH}$ on Phenol) or Gattermann aldehyde synthesis ($\mathrm{HCN + HCl / AlCl_3}$ on Phenol/Phenolic ethers).`,
      String.raw`Because $\mathrm{AlCl_3}$ complexes basic nitro or amino/phenolic substrates badly, Gattermann-Koch fails on aniline or nitrobenzene.`,
    ],
    examApplication:
      String.raw`Single-step transformation Benzene $\to$ Benzaldehyde in NCERT conversions (often paired with toluene + $\mathrm{CrO_2Cl_2}$ for comparison!).`,
    iiserTips:
      String.raw`Recall both Koch clues: Koch adds CO + HCl cleanly to hydrocarbons ($\mathrm{C_6H_6 + CO + HCl \to PhCHO}$).`,
    commonTrap:
      String.raw`Listing $\mathrm{HCN + HCl}$ instead of $\mathrm{CO + HCl}$ for Gattermann-Koch, or applying Gattermann-Koch to nitrobenzene.`,
    crossRefs: ['ald-06', 'ald-08', 'ald-25'],
    isHighYield: true,
  },
  {
    id: 'ald-10',
    chapterId: 17,
    moduleId: 2,
    category: 'Ketone Preps',
    title: String.raw`Pure Ketones: Dialkylcadmium ($\mathrm{R_2Cd}$) & Grignard + Nitrile ($\mathrm{R'CN}$)`,
    latex: String.raw`\mathrm{2\,R'COCl + R_2Cd} \longrightarrow \mathrm{2\,R'COR + CdCl_2};\qquad \mathrm{R-CN + R'MgBr} \xrightarrow{\text{dry ether}} \mathrm{RR'C=NMgBr} \xrightarrow{\mathrm{H_3O^+}} \mathrm{R-CO-R'}`,
    description:
      String.raw`Two NCERT routes yield ketones reliably without over-addition: (1) reacting acyl chlorides with mildly nucleophilic dialkylcadmium ($\mathrm{2\,RMgX + CdCl_2 \to R_2Cd + 2\,MgXCl}$), which leaves ketones untouched; (2) reacting Grignards with nitriles via a stable negatively charged imine salt that refuses second nucleophilic attack until aqueous hydrolysis.`,
    variables: [
      { symbol: String.raw`\mathrm{R_2Cd}`, meaning: String.raw`More covalent, less polar than $\mathrm{RMgX}$: attacks reactive $\mathrm{RCOCl}$ once, stops cleanly at $\mathrm{RCOR'}$`, unit: String.raw`\text{Ketone stop}` },
      { symbol: String.raw`\mathrm{RR'C=N^-MgX^+}`, meaning: String.raw`Anionic ketimine salt resists second $\mathrm{R'MgX}$ addition before acidic hydrolysis`, unit: String.raw`\text{Intermediate}` },
      { symbol: String.raw`\mathrm{ArH + RCOCl}`, meaning: String.raw`Friedel-Crafts acylation ($\mathrm{anhyd.\ AlCl_3}$) constructs aryl ketones ($\mathrm{ArCOR}$) in 1 step`, unit: String.raw`\text{Acylation}` },
    ],
    validity: [
      String.raw`Mixing $\mathrm{RCOCl}$ directly with excess free $\mathrm{RMgX}$ skips past the ketone straight to a tertiary ($3^\circ$) alcohol ($\mathrm{R'C(OH)R_2}$).`,
    ],
    examApplication:
      String.raw`Synthesising Propiophenone ($\mathrm{PhCOCH_2CH_3}$) cleanly via three routes: (1) $\mathrm{PhH + EtCOCl/AlCl_3}$, (2) $\mathrm{PhCOCl + Et_2Cd}$, or (3) $\mathrm{PhCN + EtMgBr \to H_3O^+}$.`,
    iiserTips:
      String.raw`Notice both $\mathrm{R_2Cd + R'COCl}$ AND $\mathrm{RCN + R'MgX}$ make ANY unsymmetrical aliphatic or aromatic ketone cleanly without competing aldol or $3^\circ$-alcohol waste.`,
    commonTrap:
      String.raw`Predicting benzoyl chloride $+\ \mathrm{CH_3MgBr}$ ($2\text{ equiv}$) stops at acetophenone instead of 2-phenylpropan-2-ol.`,
    crossRefs: ['ald-06', 'ald-07'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 3: NUCLEOPHILIC ADDITION REACTIVITY, ADDUCTS & pH 3.5 CONDENSATION
  // =====================================================================
  {
    id: 'ald-11',
    chapterId: 17,
    moduleId: 3,
    category: 'Reactivity Kinetics',
    title: String.raw`Aldehyde > Ketone Reactivity: Steric Crowding & Electronic $+I/+R$ Stabilization`,
    latex: String.raw`\text{Nu Addition Rate}:\;\mathrm{HCHO} > \mathrm{CH_3CHO} > \mathrm{CH_3CH_2CHO} > \mathrm{CH_3COCH_3} > \mathrm{PhCOCH_3} > t\text{-}\mathrm{BuCO-}t\text{-Bu}`,
    description:
      String.raw`Aldehydes react orders of magnitude faster than ketones in nucleophilic additions for two reinforcing reasons: (1) Steric factor -- ketones crowd the $sp^2\,(120^\circ) \to sp^3\,(109.5^\circ)$ tetrahedral transition state with two flanking alkyl groups; (2) Electronic factor -- two $+I$ groups reduce carbonyl carbon $\delta+$ electrophilicity.`,
    variables: [
      { symbol: String.raw`\text{Steric crowding}`, meaning: String.raw`Small $\mathrm{H}$ allows easy Burgi-Dunitz $\mathrm{Nu^-}$ trajectory; two $\mathrm{R}$ groups collide in TS`, unit: String.raw`\text{TS penalty}` },
      { symbol: String.raw`\mathrm{PhCHO}\text{ vs }\mathrm{RCHO}`, meaning: String.raw`Benzaldehyde's $+R$ phenyl conjugation lowers ground-state $\delta+$ below aliphatic $\mathrm{RCHO}$, yet beats hindered aryl ketones`, unit: String.raw`\text{Conjugation}` },
    ],
    validity: [
      String.raw`Because resonance delocalisation in $\mathrm{Ar-CO-R}$ stabilises the $sp^2$ ground state strongly (lost on going $sp^3$), acetophenone is markedly less reactive than propanone!`,
    ],
    examApplication:
      String.raw`NCERT ranking question: arrange ethanal, propanal, propanone, butanone (or acetophenone, benzaldehyde, p-tolualdehyde, p-nitrobenzaldehyde) by HCN reactivity.`,
    iiserTips:
      String.raw`In substituted benzaldehydes: $-\mathrm{NO_2}$ ($-R/-I$, increases $\delta+$) $>$ Benzaldehyde $>$ $-\mathrm{CH_3}$ ($+I/+H$) $>$ $-\mathrm{OCH_3}$ ($+R$, slows nucleophilic attack cleanly!).`,
    commonTrap:
      String.raw`Ranking $p$-methoxybenzaldehyde faster than $p$-nitrobenzaldehyde in nucleophilic HCN addition (confusing EAS vs nucleophilic carbonyl rules!).`,
    crossRefs: ['ald-01', 'ald-12', 'ald-13'],
    isHighYield: true,
  },
  {
    id: 'ald-12',
    chapterId: 17,
    moduleId: 3,
    category: 'Cyanohydrin & Grignard',
    title: String.raw`HCN Cyanohydrin Synthesis ($\mathrm{OH^-}$ Catalysed) & $\alpha$-Hydroxy Acid Utility`,
    latex: String.raw`\mathrm{R_2C=O + CN^-} \xrightleftharpoons{\mathrm{trace\ OH^-}} \mathrm{R_2C(O^-)CN} \xrightarrow{\mathrm{H^+}} \underbrace{\mathrm{R_2C(OH)CN}}_{\text{Cyanohydrin}} \xrightarrow{\mathrm{H_3O^+}} \mathrm{R_2C(OH)COOH}`,
    description:
      String.raw`Pure liquid HCN is a weak acid ($K_a \approx 6 \times 10^{-10}$) and reacts negligibly alone; a trace base ($\mathrm{NaOH/NaCN}$) generates potent nucleophile $\mathrm{CN^-}$ that attacks carbonyl carbon reversibly to yield cyanohydrins -- key precursors to $\alpha$-hydroxy acids (e.g. lactic/mandelic) and $\beta$-amino alcohols.`,
    variables: [
      { symbol: String.raw`\mathrm{CN^-}\text{ role}`, meaning: String.raw`Base catalysis boosts free nucleophilic cyanide concentration without destroying $\mathrm{H^+}$ donor supply`, unit: String.raw`\text{RDS attack}` },
      { symbol: String.raw`\text{Chirality note}`, meaning: String.raw`Achiral unsymmetrical carbonyl ($\mathrm{CH_3CHO + HCN}$) forms a racemic $(50:50)$ DL-lactonitrile mixture`, unit: String.raw`d/l\text{ racemate}` },
    ],
    validity: [
      String.raw`Equilibrium favours cyanohydrin cleanly for aldehydes and aliphatic methyl ketones ($K_{\mathrm{eq}} > 10^4$), dropping sharply on hindered diisopropyl/di-tert-butyl ketones.`,
    ],
    examApplication:
      String.raw`Two-step conversion: Acetaldehyde $\xrightarrow{\mathrm{HCN}}$ Acetone/ethanal cyanohydrin $\xrightarrow{\mathrm{H_3O^+}}$ 2-Hydroxypropanoic acid (Lactic acid) or Propenoic acid upon $\mathrm{H_2SO_4/\Delta}$!`,
    iiserTips:
      String.raw`Combine Cyanohydrin hydrolysis ($\mathrm{-CN \to -COOH}$) with $\mathrm{LiAlH_4}$ reduction ($\mathrm{-CN \to -CH_2NH_2}$ yielding $2$-amino alcohols).`,
    commonTrap:
      String.raw`Using excess strong acid in HCN addition (suppresses ionisation to $\mathrm{CN^-}$ and stops cyanohydrin formation!).`,
    crossRefs: ['ald-11', 'ald-13', 'ald-29'],
    isHighYield: false,
  },
  {
    id: 'ald-13',
    chapterId: 17,
    moduleId: 3,
    category: 'Bisulfite Purification',
    title: String.raw`$\mathrm{NaHSO_3}$ Crystalline Adduct Separation of Aldehydes & Methyl Ketones`,
    latex: String.raw`\mathrm{R-CO-CH_3 + NaHSO_3} \rightleftharpoons \mathrm{R(CH_3)C(OH)SO_3^-Na^+}\downarrow\;(\text{white crystal}) \xrightarrow{\mathrm{dil.\ HCl\ or\ Na_2CO_3}} \mathrm{R-CO-CH_3}`,
    description:
      String.raw`Saturated aqueous sodium hydrogensulfite reversibly adds via nucleophilic sulfur (after proton transfer from sulfite oxygen) to yield white crystalline water-soluble adducts ONLY with aldehydes and unhindered methyl ketones ($\mathrm{CH_3COR}$), enabling clean purification from non-carbonyl mixtures.`,
    variables: [
      { symbol: String.raw`\text{Bulky Steric Cutoff}`, meaning: String.raw`Diethyl ketone ($\mathrm{Et_2CO}$), acetophenone ($\mathrm{PhCOCH_3}$), and benzophenone FAIL bisulfite crystallisation`, unit: String.raw`\text{S atom crowded}` },
      { symbol: String.raw`\text{Regeneration}`, meaning: String.raw`Treating washed adduct crystals with dilute acid ($\mathrm{HCl}$) or mild alkali ($\mathrm{Na_2CO_3}$) reverses equilibrium to pure carbonyl`, unit: String.raw`\text{Reversible}` },
    ],
    validity: [
      String.raw`Even though initial $\mathrm{SO_3^{2-}}$ attack forms a $\mathrm{C-S}$ sulfonate bond, NCERT tracks equilibrium simply via the final $-\mathrm{C(OH)(SO_3Na)}$ adduct formula.`,
    ],
    examApplication:
      String.raw`Separating Propanone ($\mathrm{CH_3COCH_3}$) from Pentan-3-one ($\mathrm{Et_2CO}$) or Benzaldehyde from Acetophenone using saturated $\mathrm{NaHSO_3}$.`,
    iiserTips:
      String.raw`Quick steric checklist for $\mathrm{NaHSO_3}$: ALL aldehydes (including $\mathrm{PhCHO}$) + methyl ketones ($\mathrm{CH_3COR}$, except huge $t$-Bu/Ar methyl ketones like acetophenone!).`,
    commonTrap:
      String.raw`Expecting acetophenone ($\mathrm{PhCOCH_3}$) or pentan-3-one to precipitate cleanly with $\mathrm{NaHSO_3}$, or thinking acid regeneration ruins the carbonyl.`,
    crossRefs: ['ald-11', 'ald-14', 'ald-19'],
    isHighYield: true,
  },
  {
    id: 'ald-14',
    chapterId: 17,
    moduleId: 3,
    category: 'Acetals & Protection',
    title: String.raw`Dry HCl Hemiacetals, Acetals & Cyclic Ketals: Base/Grignard/$\mathrm{LiAlH_4}$ Protecting Mask`,
    latex: String.raw`\mathrm{RCHO + R'OH} \xrightleftharpoons{\mathrm{dry\ HCl}} \underbrace{\mathrm{RCH(OH)OR'}}_{\text{Hemiacetal}} \xrightleftharpoons{\mathrm{R'OH / dry\ HCl}} \underbrace{\mathrm{RCH(OR')_2}}_{\text{Gem-dialkoxy Acetal}} + \mathrm{H_2O}`,
    description:
      String.raw`Monohydric alcohols with dry HCl gas (never aqueous acid!) convert aldehydes reversibly into unstable hemiacetals and stable geminal diethers called acetals; 1,2-diols (ethylene glycol) yield remarkably stable 5-membered cyclic ketals/acetals that shield carbonyls during basic Grignard or $\mathrm{LiAlH_4}$ steps.`,
    variables: [
      { symbol: String.raw`\mathrm{dry\ HCl}\text{ catalysis}`, meaning: String.raw`Protonates carbonyl $\mathrm{C=O}$ and expels $\mathrm{H_2O}$ via oxocarbenium intermediate $\mathrm{[RCH=OR']^+}$`, unit: String.raw`\text{Anhydrous}` },
      { symbol: String.raw`\text{Alkali Inertia}`, meaning: String.raw`Acetals/ketals are ethers -- 100\% stable to $\mathrm{aq.\ NaOH}$, $\mathrm{RMgX}$, $\mathrm{LiAlH_4}$; hydrolyse ONLY with dil. $\mathrm{H_3O^+}$`, unit: String.raw`\text{Base-proof}` },
    ],
    validity: [
      String.raw`Because ketones lie unfavoured in equilibrium with simple monohydric alcohols ($\mathrm{ROH}$), cyclic ketal formation with ethylene glycol ($\mathrm{HOCH_2CH_2OH}$ + water removal) is required for ketones.`,
    ],
    examApplication:
      String.raw`Chemoselective synthesis: converting ethyl 4-oxopentanoate into 4-oxopentan-1-ol by masking the ketone as a cyclic ketal before reducing the ester with $\mathrm{LiAlH_4}$, then un-masking with $\mathrm{H_3O^+}$!`,
    iiserTips:
      String.raw`Also remember Clemmensen conflict: never run strongly acidic Clemmensen on an acetal/ketal substrate -- acid breaks the cyclic ketal right back to $\mathrm{C=O}$!`,
    commonTrap:
      String.raw`Trying to hydrolyse an acetal with hot $\mathrm{NaOH}$, or forgetting why dry HCl (removing $\mathrm{H_2O}$) is needed to push hemiacetal $\to$ acetal.`,
    crossRefs: ['ald-12', 'ald-16'],
    isHighYield: true,
  },
  {
    id: 'ald-15',
    chapterId: 17,
    moduleId: 3,
    category: 'Ammonia Derivatives',
    title: String.raw`$\mathrm{NH_2-Z}$ Imine Derivatives, Peak $\mathrm{pH}\ \approx 3.5$ Window & Semicarbazide Coupling`,
    latex: String.raw`\mathrm{>C=O + H_2N-Z} \xrightleftharpoons{\mathrm{pH}\;3.5\text{--}4.5} \mathrm{>C=N-Z + H_2O};\qquad \text{Semicarbazide:}\;\underbrace{\mathrm{H_2N}}_{\text{Attacks}} - \mathrm{NH-CO-NH_2}`,
    description:
      String.raw`Ammonia derivatives ($\mathrm{H_2N-Z}$: hydroxylamine $\to$ oxime, hydrazine $\to$ hydrazone, 2,4-DNP $\to$ orange-red ppt, semicarbazide $\to$ semicarbazone) condense cleanly at optimum mild acidity ($\mathrm{pH} \approx 3.5$), striking a kinetic balance between carbonyl activation and keeping free unprotonated nucleophile.`,
    variables: [
      { symbol: String.raw`\mathrm{pH < 2.0}\text{ crash}`, meaning: String.raw`Over-protonates $\mathrm{NH_2-Z \to ^+NH_3-Z}$, destroying nitrogen lone-pair nucleophilicity`, unit: String.raw`\text{Too acidic}` },
      { symbol: String.raw`\mathrm{pH > 5.0}\text{ stall}`, meaning: String.raw`Lacks sufficient $\mathrm{H^+}$ to protonate carbonyl oxygen and drive slow step of carbinolamine dehydration`, unit: String.raw`\text{Too basic}` },
      { symbol: String.raw`\text{2,4-DNP test}`, meaning: String.raw`Brady reagent detects BOTH aldehydes and ketones cleanly as yellow/orange/red crystals`, unit: String.raw`\text{Universal C=O}` },
    ],
    validity: [
      String.raw`In semicarbazide ($\mathrm{H_2N-NH-CO-NH_2}$), the carbonyl-adjacent $-\mathrm{CO-NH_2}$ lone pair delocalises by amide resonance ($-\mathrm{CO^-=NH_2^+}$), leaving ONLY the distal hydrazinic $-\mathrm{NH_2}$ nucleophilic!`,
    ],
    examApplication:
      String.raw`Drawing the exact bell-shaped rate-vs-pH peak near $\mathrm{pH}\ 3.5$ and predicting the correct coupled nitrogen in semicarbazone formation.`,
    iiserTips:
      String.raw`Two classic stereochemical questions: unsymmetrical ketoximes/aldoximes ($\mathrm{RCH=NOH}$) exhibit syn/anti geometric isomerism ($E/Z$)!`,
    commonTrap:
      String.raw`Saying $\mathrm{H_2N-Z}$ reacts faster at $\mathrm{pH}\ 1$ ("more $\mathrm{H^+}$ is better") or attaching carbonyl to the resonance-inhibited amide nitrogen of semicarbazide.`,
    crossRefs: ['ald-11', 'ald-16', 'ald-20'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 4: DEOXYGENATION & DIAGNOSTIC OXIDATION TESTS
  // =====================================================================
  {
    id: 'ald-16',
    chapterId: 17,
    moduleId: 4,
    category: 'Deoxygenation Switch',
    title: String.raw`Chemoselective $\mathrm{>C=O \to >CH_2}$: Acidic Clemmensen vs Alkaline Wolff-Kishner`,
    latex: String.raw`\mathrm{>C=O} \begin{cases} \xrightarrow{\mathrm{Zn-Hg\ /\ conc.\ HCl,\ \Delta}} \mathrm{>CH_2 + H_2O}\;\;(\text{Clemmensen: keep esters/halides, KILLS }- \mathrm{OH}) \\ \xrightarrow{\text{1. }\mathrm{NH_2NH_2},\;\text{2. }\mathrm{KOH / glycol,\ \Delta}} \mathrm{>CH_2 + N_2\uparrow}\;\;(\text{Wolff-Kishner: keeps }-\mathrm{OH}\text{ / acetals!}) \end{cases}`,
    description:
      String.raw`Both Clemmensen and Wolff-Kishner cleanly strip carbonyl oxygen to methylene ($\mathrm{CH_2}$), yet require opposite reaction pH. Use Clemmensen ($\mathrm{Zn-Hg/conc.\ HCl}$) on base-sensitive esters/alkyl halides, and switch to Wolff-Kishner ($\mathrm{NH_2NH_2 + KOH/ethylene\ glycol}$) whenever acid-sensitive alcohols, alkenes, or acetals must survive.`,
    variables: [
      { symbol: String.raw`\text{Clemmensen trap}`, meaning: String.raw`Concentrated hot HCl dehydrates/chlorinates $2^\circ/3^\circ$ $-\mathrm{OH}$ alcohols and breaks cyclic acetals`, unit: String.raw`\text{Strongly acidic}` },
      { symbol: String.raw`\text{Wolff-Kishner trap}`, meaning: String.raw`Boiling $\mathrm{KOH}$ causes $E2$ elimination on $\mathrm{R-Br}$ halides and saponifies esters ($-\mathrm{COOR}$)`, unit: String.raw`\text{Strongly basic}` },
    ],
    validity: [
      String.raw`Mild neutral route alternative (for ultra-sensitive substrates): thioacetal ($\mathrm{HSCH_2CH_2SH/BF_3}$) followed by Raney Ni desulfurisation.`,
      String.raw`Red phosphorus + conc. $\mathrm{HI}$ at $423\text{ K}$ also pushes carbonyls to alkanes, yet wipes out alcohols/halides alongside.`,
    ],
    examApplication:
      String.raw`Choosing the sole safe reagent to turn 4-hydroxyacetophenone into 4-ethylphenol vs methyl 4-oxopentanoate into methyl pentanoate (must use Clemmensen to spare ester, or look carefully at phenolic vs aliphatic $-\mathrm{OH}$: aliphatic $2^\circ$ $\mathrm{ROH}$ REQUIRES Wolff-Kishner!).`,
    iiserTips:
      String.raw`Check spectator groups first: $-\mathrm{OH}$ / acetal / alkene present $\implies$ Wolff-Kishner; $-\mathrm{Cl/Br}$ / $-\mathrm{COOR}$ / lactone present $\implies$ Clemmensen!`,
    commonTrap:
      String.raw`Treating an aliphatic hydroxy-ketone like 4-hydroxybutan-2-one with boiling conc. HCl ($\mathrm{Zn-Hg}$), turning $-\mathrm{OH}$ into alkene/chloride.`,
    crossRefs: ['ald-14', 'ald-15', 'ald-17'],
    isHighYield: true,
  },
  {
    id: 'ald-17',
    chapterId: 17,
    moduleId: 4,
    category: 'Aldehyde Oxidation',
    title: String.raw`Aldehyde vs Ketone Oxidation Divide & Popoff Cleavage of Unsymmetrical Ketones`,
    latex: String.raw`\mathrm{RCHO} \xrightarrow{\mathrm{HNO_3/KMnO_4/K_2Cr_2O_7}} \mathrm{RCOOH}\;(\text{same C});\qquad \mathrm{R-CO-CH_2R'} \xrightarrow{\text{vigorous conc. }\mathrm{HNO_3,\ \Delta}} \mathrm{RCOOH + R'COOH}\;(\text{C=O stays with smaller R})`,
    description:
      String.raw`Because aldehydes hold an exposed carbonyl $\mathrm{C-H}$, even mild oxidants ($\mathrm{Ag^+}$, $\mathrm{Cu^{2+}}$) oxidise them cleanly without carbon cleavage. Ketones resist mild oxidants completely; vigorous hot nitric acid breaks $\mathrm{C-C}$ bonds via Popoff's rule, keeping $\mathrm{C=O}$ predominantly with the smaller alkyl chain.`,
    variables: [
      { symbol: String.raw`\text{Baeyer-Villiger / Popoff}`, meaning: String.raw`Hot conc. $\mathrm{HNO_3}$ cleaves $\mathrm{CH_3-CO-CH_2CH_2CH_3}$ majorly between $\mathrm{C2-C3}$ giving $\mathrm{CH_3COOH + CH_3CH_2COOH}$`, unit: String.raw`\text{Smaller R kept}` },
    ],
    validity: [
      String.raw`Remember nitric acid ($\mathrm{HNO_3}$) or permanganate oxidises aldehydes cleanly at room temperature to carboxylic acids with zero carbon loss.`,
    ],
    examApplication:
      String.raw`Explaining why propanal easily reduces mild oxidants to propanoic acid whereas propanone requires drastic acidic cleavage into acetic acid + $\mathrm{CO_2}$.`,
    iiserTips:
      String.raw`In unsymmetrical cyclic ketones like 2-methylcyclohexanone, oxidation breaks preferentially at the more substituted $\alpha$-carbon yielding keto-acids / dicarboxylic acids.`,
    commonTrap:
      String.raw`Breaking the wrong $\mathrm{C-C}$ bond during vigorous oxidation of pentan-2-one (giving $\mathrm{HCOOH + C_3H_7COOH}$ instead of acetic + propanoic acids!).`,
    crossRefs: ['ald-18', 'ald-19', 'ald-29'],
    isHighYield: false,
  },
  {
    id: 'ald-18',
    chapterId: 17,
    moduleId: 4,
    category: 'Tollens Test',
    title: String.raw`Tollens Silver Mirror ($\mathrm{[Ag(NH_3)_2]^+}$): Aliphatic + Aromatic Aldehydes + Formic Exceptions`,
    latex: String.raw`\mathrm{RCHO} + 2\,[\mathrm{Ag(NH_3)_2}]^+ + 3\,\mathrm{OH^-} \xrightarrow{\Delta} \mathrm{RCOO^- + 2\,Ag\downarrow\;(mirror) + 4\,NH_3 + 2\,H_2O}`,
    description:
      String.raw`Ammoniacal silver nitrate (Tollens' reagent) gently oxidises BOTH aliphatic ($\mathrm{RCHO}$) and aromatic aldehydes ($\mathrm{ArCHO}$, including benzaldehyde) in alkaline solution to carboxylate salts, depositing a brilliant metallic silver mirror along clean glass walls.`,
    variables: [
      { symbol: String.raw`\mathrm{ArCHO}\text{ pass}`, meaning: String.raw`Benzaldehyde ($\mathrm{PhCHO}$) gives a clean silver mirror despite failing Fehling's`, unit: String.raw`\text{Aromatic PASS}` },
      { symbol: String.raw`\text{Key non-aldehyde passes}`, meaning: String.raw`Formic acid ($\mathrm{HCOOH}$), reducing sugars/fructose (enolisation!), terminal $\alpha$-hydroxy ketones`, unit: String.raw`\text{Exceptions}` },
    ],
    validity: [
      String.raw`Aliphatic/aromatic simple ketones ($\mathrm{CH_3COCH_3}$, $\mathrm{PhCOCH_3}$, $\mathrm{Ph_2CO}$) completely FAIL Tollens' reagent.`,
      String.raw`Formic acid contains a formal $-\mathrm{CHO}$ substructure ($\mathrm{HO-CH=O}$), reducing Tollens' smoothly to $\mathrm{CO_2 + 2\,Ag\downarrow}$.`,
    ],
    examApplication:
      String.raw`Distinguishing Benzaldehyde (Tollens' positive!) cleanly from Acetophenone ($\mathrm{PhCOCH_3}$) and Nitrobenzene, or identifying Formic vs Acetic acid.`,
    iiserTips:
      String.raw`Always pair Tollens' ($[\mathrm{Ag(NH_3)_2}]^+$: RCHO + ArCHO) against Fehling's ($\mathrm{Cu^{2+}}$: aliphatic RCHO ONLY) to pinpoint benzaldehyde unambiguously!`,
    commonTrap:
      String.raw`Saying benzaldehyde fails Tollens' test, or forgetting that $\alpha$-hydroxy ketones (like fructose in base) isomerise via enediol to pass Tollens'.`,
    crossRefs: ['ald-17', 'ald-19', 'ald-20'],
    isHighYield: true,
  },
  {
    id: 'ald-19',
    chapterId: 17,
    moduleId: 4,
    category: 'Fehling vs Aromatic',
    title: String.raw`Fehling Test ($\mathrm{Cu^{2+}}$ Tartrate $\to$ Red $\mathrm{Cu_2O}$): Aliphatic RCHO Passes, Benzaldehyde Fails!`,
    latex: String.raw`\mathrm{RCHO} + 2\,\mathrm{Cu^{2+}} + 5\,\mathrm{OH^-} \xrightarrow{\Delta} \mathrm{RCOO^- + Cu_2O\downarrow\;(brick\text{-}red) + 3\,H_2O};\qquad \mathrm{C_6H_5CHO}\text{ FAILS!}`,
    description:
      String.raw`Fehling solution mixes alkaline $\mathrm{CuSO_4}$ (Fehling A) with sodium potassium tartrate / Rochelle salt (Fehling B, preventing $\mathrm{Cu(OH)_2}$ precipitation). Mild $\mathrm{Cu^{2+}}$ oxidises aliphatic aldehydes cleanly to reddish-brown $\mathrm{Cu_2O}$, YET fails completely on aromatic aldehydes like benzaldehyde due to ring conjugation.`,
    variables: [
      { symbol: String.raw`\text{Fehling A + B}`, meaning: String.raw`Deep blue tartrate-chelated $\mathrm{Cu^{2+}}$ complex provides a very gentle reduction potential`, unit: String.raw`E^\circ\text{ milder}` },
      { symbol: String.raw`\mathrm{PhCHO}\text{ fail}`, meaning: String.raw`Electron-donating $+R$ ring lowers reduction drive of $\mathrm{Ar-CHO}$, preventing $\mathrm{Cu_2O}$ precipitate`, unit: String.raw`\text{Benzaldehyde FAIL}` },
    ],
    validity: [
      String.raw`Benedict's solution (citrate complex of $\mathrm{Cu^{2+}}$) shares the identical reactivity rule: aliphatic $\mathrm{RCHO}$ (and $\mathrm{HCOOH}$/aldoses) pass; $\mathrm{ArCHO}$ and ketones fail.`,
    ],
    examApplication:
      String.raw`Separating Propanal ($\mathrm{CH_3CH_2CHO}$) from Benzaldehyde ($\mathrm{C_6H_5CHO}$) cleanly using ONE reagent: Fehling's (or Benedict's) solution!`,
    iiserTips:
      String.raw`Check the aromatic exception triangle: Schiff's + Tollens' BOTH turn positive on benzaldehyde, while Fehling's & Benedict's remain strictly NEGATIVE on $\mathrm{PhCHO}$!`,
    commonTrap:
      String.raw`Grouping benzaldehyde as Fehling-positive merely because it is an aldehyde.`,
    crossRefs: ['ald-18', 'ald-20'],
    isHighYield: true,
  },
  {
    id: 'ald-20',
    chapterId: 17,
    moduleId: 4,
    category: 'Iodoform & Diagnostics',
    title: String.raw`Haloform / Iodoform ($\mathrm{I_2 / NaOH}$): The $\mathrm{CH_3CO-}$ / $\mathrm{CH_3CH(OH)-}$ Assay & Ethanal Triple`,
    latex: String.raw`\mathrm{R-CO-CH_3 + 3\,I_2 + 4\,NaOH} \xrightarrow{\Delta} \mathrm{R-COO^-Na^+ + CHI_3\downarrow\;(yellow) + 3\,NaI + 3\,H_2O}`,
    description:
      String.raw`Hot alkaline iodine oxidises any methyl ketone ($\mathrm{CH_3CO-R/Ar/H}$) or $\mathrm{CH_3CH(OH)-}$ secondary alcohol (including ethanol!) into yellow antiseptic-smelling triiodomethane ($\mathrm{CHI_3\downarrow}$) + carboxylate with $1$ fewer carbon. Ethanal ($\mathrm{CH_3CHO}$) is the SOLE aldehyde positive in Tollens', Fehling's, AND Iodoform.`,
    variables: [
      { symbol: String.raw`\mathrm{CH_3CH(OH)-}`, meaning: String.raw`Secondary 2-alkanols (and ethanol!) are first oxidised by $\mathrm{NaOI}$ into $\mathrm{CH_3CO-}$ before cleavage`, unit: String.raw`\text{Also PASS}` },
      { symbol: String.raw`\mathrm{CH_3COOR / CH_3CONH_2}`, meaning: String.raw`Esters, amides, and acetic acid FAIL Iodoform ($+R$ slows $\alpha$-iodination)`, unit: String.raw`\text{FAIL despite }\mathrm{CH_3CO}` },
      { symbol: String.raw`\text{Stoichiometry}`, meaning: String.raw`$3\text{ mol }\mathrm{I_2} + 4\text{ mol }\mathrm{NaOH}$ per mole $\mathrm{CH_3COR}$ ($4\text{ I}_2 + 6\text{ NaOH}$ for $\mathrm{CH_3CH(OH)R}$)`, unit: String.raw`3:4\text{ vs }4:6` },
    ],
    validity: [
      String.raw`Notice Ethanal ($\mathrm{CH_3CHO}$): only aldehyde passing BOTH Tollens'/Fehling's AND yellow $\mathrm{CHI_3}$! Compare Acetophenone ($\mathrm{PhCOCH_3}$) vs Benzophenone ($\mathrm{Ph_2CO}$) and Pentan-2-one vs Pentan-3-one.`,
    ],
    examApplication:
      String.raw`Every IISER/JEE pair-differentiation test: Acetophenone vs Benzophenone ($\mathrm{I_2/NaOH}$); Ethanal vs Propanal ($\mathrm{I_2/NaOH}$); Ethanol vs Methanol ($\mathrm{I_2/NaOH}$).`,
    iiserTips:
      String.raw`Stoichiometry checkpoint: alcohol $\mathrm{CH_3CH_2OH \to CHI_3 + HCOONa}$ consumes $4\ \mathrm{I_2} + 6\ \mathrm{NaOH}$, whereas aldehyde/ketone $\mathrm{CH_3COR}$ consumes $3\ \mathrm{I_2} + 4\ \mathrm{NaOH}$!`,
    commonTrap:
      String.raw`Saying acetic acid ($\mathrm{CH_3COOH}$), ethyl acetate, or propanal ($\mathrm{CH_3CH_2CHO}$) passes Iodoform simply by counting a methyl group near oxygen.`,
    crossRefs: ['ald-13', 'ald-18', 'ald-19'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 5: ALPHA-HYDROGEN ACIDITY, ALDOL, CANNIZZARO & RING EAS
  // =====================================================================
  {
    id: 'ald-21',
    chapterId: 17,
    moduleId: 5,
    category: 'Enolate & Aldol',
    title: String.raw`$\alpha$-Hydrogen Acidity & Self-Aldol Condensation ($\ge 1\ \alpha$-H $\to$ $\alpha,\beta$-Enone)`,
    latex: String.raw`2\,\mathrm{CH_3CHO} \xrightarrow{\mathrm{dil.\ NaOH}} \underbrace{\mathrm{CH_3CH(OH)CH_2CHO}}_{\text{3-Hydroxybutanal (Aldol)}} \xrightarrow{\Delta} \underbrace{\mathrm{CH_3CH=CHCHO}}_{\text{But-2-enal}} + \mathrm{H_2O}`,
    description:
      String.raw`Carbons adjacent ($\alpha$) to $\mathrm{C=O}$ bear weakly acidic hydrogens ($\mathrm{p}K_a \approx 17-20$) due to electron-withdrawing $-I$ pull and enolate resonance ($\mathrm{C=C-O^-}$). With dilute alkali, aldehydes or ketones bearing $\ge 1\ \alpha$-H condense into $\beta$-hydroxy aldols/ketols that lose water cleanly on gentle warming to conjugated $\alpha,\beta$-unsaturated carbonyls.`,
    variables: [
      { symbol: String.raw`\text{Acetone Aldol}`, meaning: String.raw`$2\,\mathrm{CH_3COCH_3} \xrightarrow{\mathrm{Ba(OH)_2}} \text{Diacetone alcohol} \xrightarrow{\Delta} \mathrm{(CH_3)_2C=CHCOCH_3}$ (Mesityl oxide)`, unit: String.raw`\text{Ketol}` },
      { symbol: String.raw`\mathrm{p}K_a(\alpha\text{-H})`, meaning: String.raw`$\alpha$-H acidity ($\sim 17-20$) allows reversible trace enolate under dil. $\mathrm{OH^-}$`, unit: String.raw`\text{Enolate}` },
      { symbol: String.raw`\text{Driving force}`, meaning: String.raw`Extended $\pi$-conjugation across $\mathrm{C=C-C=O}$ makes dehydration overwhelmingly spontaneous on mild heating`, unit: String.raw`\Delta\to\text{Enone}` },
    ],
    validity: [
      String.raw`Intramolecular aldol cyclisation of 1,5- or 1,6-dicarbonyls selectively closes strain-free 5- or 6-membered conjugated enone rings.`,
    ],
    examApplication:
      String.raw`Tracing which carbon is the nucleophile ($\alpha$-carbon of enolate) and which is the electrophile ($\mathrm{C=O}$ carbon) -- and running retro-aldol cleavage across the $\mathrm{C_\alpha=C_\beta}$ double bond!`,
    iiserTips:
      String.raw`Instant Aldol product builder: place $\mathrm{C=O}$ of Acceptor facing the $\alpha$-$\mathrm{CH_2}$ of Donor, erase $\mathrm{O}$ and $2\text{ H}$, and snap the $\mathrm{C=C}$ double bond directly between them!`,
    commonTrap:
      String.raw`Condensing from the $\beta$-carbon instead of the $\alpha$-carbon, or applying aldol to benzaldehyde ($\mathrm{PhCHO}$, $0\ \alpha$-H!).`,
    crossRefs: ['ald-02', 'ald-22', 'ald-23'],
    isHighYield: true,
  },
  {
    id: 'ald-22',
    chapterId: 17,
    moduleId: 5,
    category: 'Cross-Aldol',
    title: String.raw`Cross-Aldol Combinatorics ($4$ Products) vs Directed Single-Product Enones`,
    latex: String.raw`\mathrm{RCH_2CHO + R'CH_2CHO} \xrightarrow[\Delta]{\mathrm{NaOH}} 2\text{ Self-Aldols} + 2\text{ Cross-Aldols}\;(4\text{ enones});\qquad \mathrm{PhCHO + PhCOCH_3} \xrightarrow{\mathrm{OH^-}} \mathrm{PhCH=CHCOPh}\;\;(\text{1 major!})`,
    description:
      String.raw`Mixing two different aldehydes/ketones that BOTH contain $\alpha$-hydrogens generates a complex 4-product mixture (two self-condensations + two crossed condensations). However, pairing a non-enolisable aromatic aldehyde ($\mathrm{PhCHO}$, $0\ \alpha$-H) with an enolisable partner ($\mathrm{CH_3CHO}$ or $\mathrm{PhCOCH_3}$) yields ONE clean Claisen-Schmidt enone.`,
    variables: [
      { symbol: String.raw`\text{4-Product trap}`, meaning: String.raw`Ethanal ($\mathrm{CH_3CHO}$) + Propanal ($\mathrm{CH_3CH_2CHO}$) gives But-2-enal, 2-Me-pent-2-enal, 2-Me-but-2-enal, and Pent-2-enal`, unit: String.raw`2+2 = 4` },
      { symbol: String.raw`\text{Cinnamaldehyde prep}`, meaning: String.raw`$\mathrm{PhCHO + CH_3CHO} \xrightarrow{\mathrm{NaOH/\Delta}} \mathrm{PhCH=CHCHO}$ (selective Claisen-Schmidt!)`, unit: String.raw`\text{1 Major}` },
    ],
    validity: [
      String.raw`Why did $\mathrm{PhCHO}$ behave purely as Acceptor in $\mathrm{PhCHO + CH_3CHO}$? Because it has zero $\alpha$-H to form an enolate, yet still adds faster or self-condenses poorly vs enolisable partners added slowly.`,
    ],
    examApplication:
      String.raw`Drawing all 4 structures of Ethanal + Propanal Cross-Aldol (NCERT textbook benchmark!) or synthesising dibenzylideneacetone from benzaldehyde + acetone.`,
    iiserTips:
      String.raw`Keep the Claisen-Schmidt synthesis trick handy: $\mathrm{PhCHO}$ ($0\ \alpha$-H) + methyl ketone/ethanal + dil. NaOH suppresses messy 4-way mixtures cleanly to a single conjugated enone!`,
    commonTrap:
      String.raw`Listing only two crossed products when ethanal and propanal are mixed without removing both self-aldol dimers.`,
    crossRefs: ['ald-21', 'ald-23', 'ald-24'],
    isHighYield: true,
  },
  {
    id: 'ald-23',
    chapterId: 17,
    moduleId: 5,
    category: 'Cannizzaro Reaction',
    title: String.raw`Cannizzaro Disproportionation ($0\ \alpha$-H + $50\%$ $\mathrm{KOH}$) & Ketone Exclusion`,
    latex: String.raw`2\,\mathrm{HCHO} \xrightarrow{\mathrm{conc.\ KOH}} \mathrm{CH_3OH + HCOO^-K^+};\qquad 2\,\mathrm{C_6H_5CHO} \xrightarrow{50\%\text{ }\mathrm{NaOH}} \mathrm{C_6H_5CH_2OH + C_6H_5COO^-Na^+}`,
    description:
      String.raw`Aldehydes lacking any $\alpha$-hydrogen ($\mathrm{HCHO}$, $\mathrm{PhCHO}$, $\mathrm{(CH_3)_3CCHO}$, $\mathrm{CCl_3CHO}$ -- haloform variant) cannot enolise; when heated with concentrated ($50\%$) alkali, they undergo intermolecular hydride ($\mathrm{H^-}$) transfer forming equimolar $1^\circ$ alcohol + carboxylic acid salt (Cannizzaro self-redox).`,
    variables: [
      { symbol: String.raw`\text{Rate-determining step}`, meaning: String.raw`Direct hydride ion ($\mathrm{H^-}$) transfer from tetrahedral dianion/monoanion adduct onto second $\mathrm{RCHO}$`, unit: String.raw`\text{RDS } \mathrm{H^-}\text{ shift}` },
      { symbol: String.raw`\mathrm{D_2O}\text{ isotope proof}`, meaning: String.raw`Running Cannizzaro in $\mathrm{D_2O}$ introduces NO $\mathrm{C-D}$ bond into $\mathrm{PhCH_2OH}$ -- proving direct intramolecular-like $\mathrm{H^-}$ shift`, unit: String.raw`\text{Zero }\mathrm{D}\text{ entry}` },
      { symbol: String.raw`\text{Ketones excluded!}`, meaning: String.raw`Benzophenone ($\mathrm{Ph_2CO}$) has $0\ \alpha$-H YET FAILS Cannizzaro completely -- ONLY aldehydes bear $-\mathrm{CHO}$ hydride donor`, unit: String.raw`\text{Aldehydes only}` },
    ],
    validity: [
      String.raw`Classic IISER surprise: 2-methylpropanal ($\mathrm{(CH_3)_2CHCHO}$) HAS $1\ \alpha$-H, yet with conc. KOH can undergo side-reactions -- remember NCERT cleanly locks Cannizzaro strictly to zero $\alpha$-H aldehydes ($\mathrm{HCHO}$, $\mathrm{ArCHO}$, $\mathrm{(CH_3)_3CCHO}$)!`,
    ],
    examApplication:
      String.raw`Distinguishing substrates undergoing Aldol vs Cannizzaro (e.g. acetophenone, benzaldehyde, 2,2-dimethylpropanal, cyclohexanone, ethanal) in one NCERT grid.`,
    iiserTips:
      String.raw`Kinetics varies by concentration: 3rd order ($[\mathrm{RCHO}]^2[\mathrm{OH^-}]$) at moderate base and 4th order ($[\mathrm{RCHO}]^2[\mathrm{OH^-}]^2$) at extreme base due to dianion hydride donor!`,
    commonTrap:
      String.raw`Putting benzophenone ($\mathrm{Ph_2CO}$) or 2,2-dimethylpropanal into the wrong bucket (benzophenone fails Cannizzaro; pivalaldehyde undergoes Cannizzaro, NOT aldol!).`,
    crossRefs: ['ald-21', 'ald-24'],
    isHighYield: true,
  },
  {
    id: 'ald-24',
    chapterId: 17,
    moduleId: 5,
    category: 'Cross-Cannizzaro',
    title: String.raw`Cross-Cannizzaro Rule ($\mathrm{HCHO + ArCHO}$ $\to$ Formate + Benzyl Alcohol)`,
    latex: String.raw`\mathrm{HCHO} + \mathrm{Ar-CHO} \xrightarrow{\mathrm{conc.\ NaOH,\ \Delta}} \underbrace{\mathrm{HCOO^-Na^+}}_{\text{More electrophilic }\mathrm{HCHO}\text{ oxidised!}} + \underbrace{\mathrm{Ar-CH_2OH}}_{\text{Aromatic aldehyde reduced!}}`,
    description:
      String.raw`In a Cross-Cannizzaro mixture of formaldehyde and an aromatic aldehyde (such as benzaldehyde or $p$-chlorobenzaldehyde), $\mathrm{HCHO}$ is far less hindered and far more electrophilic: hydroxide attacks $\mathrm{HCHO}$ almost exclusively first, forcing $\mathrm{HCHO}$ to donate hydride and oxidise strictly to Formate ($\mathrm{HCOO^-}$) while reducing $\mathrm{ArCHO}$ cleanly to $\mathrm{ArCH_2OH}$.`,
    variables: [
      { symbol: String.raw`\text{Oxidation partner}`, meaning: String.raw`Smaller, more electrophilic $\mathrm{HCHO}$ traps $\mathrm{OH^-}$ first $\implies$ always forms Sodium/Potassium Formate`, unit: String.raw`\mathrm{HCOO^-}` },
      { symbol: String.raw`\text{Reduction partner}`, meaning: String.raw`Benzaldehyde / $p$-substituted benzaldehydes receive $\mathrm{H^-}$ reducing cleanly to benzyl alcohols`, unit: String.raw`\mathrm{ArCH_2OH}` },
    ],
    validity: [
      String.raw`Also watch intramolecular Cannizzaro on glyoxal ($\mathrm{OHC-CHO} \to \mathrm{HOCH_2COO^-}$ glycolate) and phenylglyoxal ($\mathrm{PhCOCHO} \to \mathrm{PhCH(OH)COO^-}$ mandelate)!`,
    ],
    examApplication:
      String.raw`Predicting exact salt + alcohol pair from $\mathrm{HCHO + C_6H_5CHO + conc.\ KOH}$ (Answer: $\mathrm{HCOOK + C_6H_5CH_2OH}$, NEVER $\mathrm{CH_3OH + PhCOOK}$!).`,
    iiserTips:
      String.raw`Mnemonic: Formaldehyde ALWAYS sacrifices itself as the reducing agent in Cross-Cannizzaro $\implies \mathrm{HCHO \to Formate}$ ALWAYS!`,
    commonTrap:
      String.raw`Writing $\mathrm{CH_3OH + C_6H_5COONa}$ from Cross-Cannizzaro of $\mathrm{HCHO + PhCHO}$.`,
    crossRefs: ['ald-03', 'ald-22', 'ald-23'],
    isHighYield: true,
  },
  {
    id: 'ald-25',
    chapterId: 17,
    moduleId: 5,
    category: 'Carbonyl Ring EAS',
    title: String.raw`Aromatic Carbonyl Deactivation ($-R$ meta-Directing): Benzaldehyde & Acetophenone EAS`,
    latex: String.raw`\mathrm{C_6H_5CHO} \xrightarrow{\mathrm{HNO_3 / H_2SO_4},\;273-283\text{ K}} m\text{-Nitrobenzaldehyde}\;\;(\text{major});\qquad \mathrm{C_6H_5COR} \xrightarrow{\mathrm{Br_2 / FeBr_3}} m\text{-Bromo derivative}`,
    description:
      String.raw`A carbonyl group bonded directly to an aromatic ring ($-\mathrm{CHO}$, $-\mathrm{COR}$, $-\mathrm{COOH}$, $-\mathrm{COOR}$) withdraws $\pi$ electrons strongly by resonance ($-R$ and $-I$), putting partial positive charges at ortho and para carbons. Consequently, electrophilic nitration, bromination, or sulfonation attacks strictly at the meta position.`,
    variables: [
      { symbol: String.raw`-R\text{ Deactivation}`, meaning: String.raw`Ring reactivity drops well below benzene; nitration and bromination require warm/catalytic conditions`, unit: String.raw`\text{meta-Director}` },
      { symbol: String.raw`\text{F-C Failure}`, meaning: String.raw`Deactivated $-\mathrm{CHO / -COR / -COOH}$ rings coordinate $\mathrm{AlCl_3}$ and completely FAIL Friedel-Crafts reactions`, unit: String.raw`\text{Zero F-C}` },
    ],
    validity: [
      String.raw`Contrast Phenylacetaldehyde ($\mathrm{PhCH_2CHO}$): here $-\mathrm{CH_2-}$ breaks conjugation so $-\mathrm{CH_2CHO}$ becomes a weak o/p-director! Only directly ring-bound carbonyls direct meta.`,
    ],
    examApplication:
      String.raw`Predicting $3$-nitrobenzaldehyde from $\mathrm{PhCHO + HNO_3/H_2SO_4}$ and avoiding Friedel-Crafts alkylation/acylation on benzaldehyde/acetophenone/benzoic acid.`,
    iiserTips:
      String.raw`Any substituent with $\mathrm{C=O}$ (or $\mathrm{N=O}$ / $\mathrm{C\equiv N}$) directly touching the benzene ring ($-R$) is a meta-directing deactivator that shuts down Friedel-Crafts!`,
    commonTrap:
      String.raw`Directing $\mathrm{C_6H_5CHO}$ nitration to ortho/para, or writing $m$-acetylbenzaldehyde from $\mathrm{PhCHO + AcCl / AlCl_3}$.`,
    crossRefs: ['ald-09', 'ald-35'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 6: CARBOXYLIC STRUCTURE, DIMERS, PREPS & SUBSTITUENT pKa
  // =====================================================================
  {
    id: 'ald-26',
    chapterId: 17,
    moduleId: 6,
    category: 'Carboxylic Nomenclature',
    title: String.raw`Dicarboxylic O-M-S-G-A Series, Ring Naming & Non-Ketonic Carboxyl Resonance`,
    latex: String.raw`\text{C}_2\text{--C}_6\text{ Diacids}:\;\mathrm{HOOC-(CH_2)_n-COOH}\;\;(n=0,1,2,3,4:\;\text{Oxalic, Malonic, Succinic, Glutaric, Adipic})`,
    description:
      String.raw`Saturated dicarboxylic acids $\mathrm{C_2}$ to $\mathrm{C_6}$ follow NCERT's classic trivial sequence O-M-S-G-A (retaining -e in IUPAC before -dioic, e.g. ethanedioic acid; adipic acid = hexanedioic acid for Nylon-6,6). Inside $-\mathrm{COOH}$, lone-pair donation ($+R$) from $-\mathrm{OH}$ onto $\mathrm{C=O}$ diminishes carbonyl carbon $\delta+$, explaining why carboxylic acids resist 2,4-DNP and $\mathrm{NaHSO_3}$.`,
    variables: [
      { symbol: String.raw`\text{Cyclohexanecarboxylic}`, meaning: String.raw`When $-\mathrm{COOH}$ sits directly on a ring, retain full ring name and append -carboxylic acid`, unit: String.raw`\text{Ring rule}` },
      { symbol: String.raw`\text{Trivial fatty names}`, meaning: String.raw`Formic (1 C, red ants), Acetic (2 C, vinegar), Propionic (3 C), Butyric (4 C, rancid butter), Valeric (5 C)`, unit: String.raw`\text{Origin}` },
      { symbol: String.raw`\text{Phthalic vs Terephthalic}`, meaning: String.raw`Benzene-1,2-dicarboxylic acid (Phthalic) vs 1,4-isomer (Terephthalic, PET monomer)`, unit: String.raw`\text{Aromatic diacids}` },
    ],
    validity: [
      String.raw`Unlike aldehydes and ketones, planar $-\mathrm{COOH}$ fails Brady's 2,4-DNP test, Grignard additions (protonates $\mathrm{RMgX}$ to alkane!), and $\mathrm{NaHSO_3}$.`,
    ],
    examApplication:
      String.raw`Recalling Adipic ($n=4$, $\mathrm{C_6}$), Succinic ($n=2$, $\mathrm{C_4}$), and Malonic ($n=1$, $\mathrm{C_3}$) carbon counts instantly without miscounting the two terminal $-\mathrm{COOH}$ carbons.`,
    iiserTips:
      String.raw`Mnemonic O-M-S-G-A ("Oh My, Such Good Apples"): $n = 0, 1, 2, 3, 4$ $\mathrm{CH_2}$ spacers for Total Carbons = $2, 3, 4, 5, 6$!`,
    commonTrap:
      String.raw`Counting Adipic acid as $n=6$ spacers ($\mathrm{C_8}$ total) instead of $n=4$ spacers ($\mathrm{C_6}$ total, hexanedioic acid), or claiming $-\mathrm{COOH}$ turns 2,4-DNP orange.`,
    crossRefs: ['ald-02', 'ald-27', 'ald-30'],
    isHighYield: true,
  },
  {
    id: 'ald-27',
    chapterId: 17,
    moduleId: 6,
    category: 'Carboxylic Dimers',
    title: String.raw`Cyclic 8-Membered H-Bonded Dimers: Extreme bp ($391\text{ K}$) & Benzene van 't Hoff ($i = 0.5$)`,
    latex: String.raw`2\,\mathrm{R-COOH} \rightleftharpoons \mathrm{R-C\begin{pmatrix} \mathrm{O \cdots H-O} \\ \mathrm{O-H \cdots O} \end{pmatrix}C-R};\qquad M_{\text{obs}}(\mathrm{AcOH\ in\ C_6H_6}) \approx 120\text{ g/mol}\;\;(i \approx 0.5)`,
    description:
      String.raw`Carboxylic acids form remarkably stable cyclic 8-membered dimers interlocked by TWO symmetrical strong hydrogen bonds per pair. Even in aprotic nonpolar benzene or the vapour phase, dimers persist substantially -- raising boiling points above same-mass alcohols and halving the van 't Hoff colligative factor ($i \approx 0.5$, doubled apparent molar mass).`,
    variables: [
      { symbol: String.raw`391\text{ K vs }370\text{ K}`, meaning: String.raw`Ethanoic acid ($M=60$) boils $21\text{ K}$ higher than propan-1-ol ($M=60$) due to dual dimeric H-bonds`, unit: String.raw`\text{Vapor persistence}` },
      { symbol: String.raw`\alpha = 2(1 - i)`, meaning: String.raw`Association degree formula linking colligative lowering to dimer fraction in benzene/dioxane`, unit: String.raw`i \to 0.5` },
    ],
    validity: [
      String.raw`Melting points of straight-chain carboxylic acids up to $\mathrm{C_{10}}$ alternate (even C acids pack better than odd C acids!), whereas water solubility drops steeply above $\mathrm{C_4}$ (pentanoic acid barely soluble).`,
    ],
    examApplication:
      String.raw`Cross-chapter Numerical Bridge (Solutions Ch 10 + Acids Ch 17): calculating freezing point depression $\Delta T_f = i\,K_f\,m$ of acetic/benzoic acid dissolved in benzene using $i \approx 0.5$!`,
    iiserTips:
      String.raw`Always watch solvent in colligative problems with $\mathrm{PhCOOH}$ or $\mathrm{CH_3COOH}$: in Water $\implies$ partial ionisation ($i \gtrsim 1$); in Benzene $\implies$ H-bonded dimerisation ($i \approx 0.5$)!`,
    commonTrap:
      String.raw`Ranking alcohols above carboxylic acids in boiling point, or using $i = 1$ (neglecting dimerisation) for benzoic acid in benzene freezing-point calculations.`,
    crossRefs: ['ald-04', 'ald-26', 'ald-30'],
    isHighYield: true,
  },
  {
    id: 'ald-28',
    chapterId: 17,
    moduleId: 6,
    category: 'Carboxylic Synthesis',
    title: String.raw`Carboxylic Acid Syntheses: $1^\circ$ Alcohols, Nitriles, Amides, Esters & Dry-Ice Grignards`,
    latex: String.raw`\mathrm{RCH_2OH/RCHO} \xrightarrow{\mathrm{KMnO_4/H^+}} \mathrm{RCOOH};\qquad \mathrm{R-CN} \xrightarrow[\Delta]{\mathrm{H^+/H_2O}} \mathrm{RCONH_2} \xrightarrow{\mathrm{H_3O^+}} \mathrm{RCOOH};\qquad \mathrm{RMgX + CO_2} \xrightarrow{\mathrm{H_3O^+}} \mathrm{RCOOH}`,
    description:
      String.raw`Carboxylic acids assemble through three versatile chains: (1) Jones/permanganate oxidation of $1^\circ$ alcohols/aldehydes (same C); (2) acid/base hydrolysis of nitriles, amides, acyl halides, or esters (stepwise $+1\text{ C}$ via $\mathrm{RX + KCN}$ on unhindered $1^\circ/2^\circ$ halides); (3) Grignard carboxylation with solid dry ice ($\mathrm{CO_2}$), uniquely vital for $3^\circ$ and aryl halides.`,
    variables: [
      { symbol: String.raw`\mathrm{CrO_3 / H_2SO_4}`, meaning: String.raw`Jones reagent oxidises $1^\circ$ alcohols cleanly to carboxylic acids in acetone`, unit: String.raw`\text{Same C}` },
      { symbol: String.raw`\mathrm{RMgX + CO_2}`, meaning: String.raw`Adds $+1\text{ C}$ cleanly even for $t\text{-BuBr}$ or $\mathrm{PhBr}$ where $\mathrm{KCN}$ fails via $E2$/no-$S_N2$`, unit: String.raw`\text{Universal +1 C}` },
      { symbol: String.raw`\text{Acidic vs Basic Ester}`, meaning: String.raw`Acidic hydrolysis is reversible equilibrium ($\mathrm{RCOOH + ROH}$); alkaline saponification is irreversible ($\mathrm{RCOO^-}$) then $\mathrm{H^+}$`, unit: String.raw`\text{Hydrolysis}` },
    ],
    validity: [
      String.raw`Mild hydrolysis of nitriles ($\mathrm{RCN}$) at room temp with concentrated HCl / $\mathrm{H_2O_2/OH^-}$ halts cleanly at the intermediate Amide ($\mathrm{RCONH_2}$); vigorous boiling drives complete conversion to $\mathrm{RCOOH}$.`,
    ],
    examApplication:
      String.raw`Designing the two-step route from $(CH_3)_3\mathrm{CBr}$ to $(CH_3)_3\mathrm{CCOOH}$ ($\mathrm{Mg/Et_2O \to CO_2/H_3O^+}$; rejecting $\mathrm{KCN}$!) and from $\mathrm{PhCH_2Br}$ to $\mathrm{PhCH_2COOH}$ (both $\mathrm{KCN}$ and $\mathrm{Mg/CO_2}$ work!).`,
    iiserTips:
      String.raw`Keep the $+1\text{ C}$ Carbonation Split clear: $1^\circ$ halides accept BOTH $\mathrm{NaCN}$ and Grignard $+\ \mathrm{CO_2}$; $3^\circ$ & aryl halides MUST use Grignard $+\ \mathrm{CO_2}$!`,
    commonTrap:
      String.raw`Writing $\mathrm{(CH_3)_3CBr + KCN \to (CH_3)_3CCN}$ instead of 2-methylpropene alkene elimination ($E2$).`,
    crossRefs: ['ald-07', 'ald-29', 'ald-31'],
    isHighYield: true,
  },
  {
    id: 'ald-29',
    chapterId: 17,
    moduleId: 6,
    category: 'Side-Chain Oxidation',
    title: String.raw`Alkylbenzene Side-Chain Cleavage ($\mathrm{KMnO_4/KOH,\ \Delta}$): Benzylic $\alpha$-H Gate`,
    latex: String.raw`\mathrm{C_6H_5-CH_3,\;C_6H_5-CH_2CH_2CH_3,\;C_6H_5-CH(CH_3)_2} \xrightarrow[\text{2. }\mathrm{H_3O^+}]{\text{1. }\mathrm{KMnO_4 / KOH,\ \Delta}} \mathrm{C_6H_5-COOH};\qquad \mathrm{C_6H_5-C(CH_3)_3} \xrightarrow{\mathrm{KMnO_4}} \text{No Reaction}`,
    description:
      String.raw`Vigorous oxidation with hot alkaline $\mathrm{KMnO_4}$ oxidises ANY alkyl side chain attached to a benzene ring completely down to a single benzoic acid $-\mathrm{COOH}$ group regardless of carbon chain length -- PROVIDED the benzylic $\alpha$-carbon holds at least ONE hydrogen atom!`,
    variables: [
      { symbol: String.raw`\ge 1\;\text{Benzylic H}`, meaning: String.raw`Toluene ($3\ \alpha$-H), propylbenzene ($2\ \alpha$-H), cumene ($1\ \alpha$-H), ethylbenzene, styrene ALL yield Benzoic acid`, unit: String.raw`\text{Side-chain cleaved}` },
      { symbol: String.raw`\mathrm{Ph-C(CH_3)_3}\;(0\;\alpha\text{-H})`, meaning: String.raw`Quaternary benzylic carbon lacks $\mathrm{C-H}$, resisting $\mathrm{KMnO_4}$ side-chain cleavage completely`, unit: String.raw`\text{Inert}` },
    ],
    validity: [
      String.raw`Primary/secondary alcohols on benzylic carbon ($\mathrm{PhCH_2OH}$, $\mathrm{PhCH(OH)Me}$) and ketones ($\mathrm{PhCOCH_3}$) also cleave cleanly under hot alkaline $\mathrm{KMnO_4}$ to benzoate.`,
      String.raw`Note NCERT's $p$-xylene oxidation to terephthalic acid (benzene-1,4-dicarboxylic acid) via $2\times$ methyl oxidations.`,
    ],
    examApplication:
      String.raw`Determining why both Cumene and $n$-Butylbenzene give Benzoic acid with boiling $\mathrm{KMnO_4/KOH}$, whereas tert-butylbenzene stays unoxidised.`,
    iiserTips:
      String.raw`Every side-chain carbon past C-1 departs as $\mathrm{CO_2/HCO_3^-}$ in alkaline $\mathrm{KMnO_4}$: toluene loses 0 C, cumene loses 2 C, yielding the SAME 1-carboxyl ring product after $\mathrm{H_3O^+}$ workup!`,
    commonTrap:
      String.raw`Drawing phenylacetic acid ($\mathrm{PhCH_2COOH}$) or phenylpropanoic acid from propylbenzene $+\ \mathrm{KMnO_4/\Delta}$, or oxidising tert-butylbenzene.`,
    crossRefs: ['ald-08', 'ald-28', 'ald-34'],
    isHighYield: true,
  },
  {
    id: 'ald-30',
    chapterId: 17,
    moduleId: 6,
    category: 'Carboxylic Acidity',
    title: String.raw`Carboxylate Resonance, Inductive $\mathrm{p}K_a$ Ladder & Ortho Effect on Benzoic Acids`,
    latex: String.raw`\mathrm{CF_3COOH}\;(0.23) > \mathrm{CCl_3}\;(0.65) > \mathrm{FCH_2}\;(2.59) > \mathrm{ClCH_2}\;(2.86) > \mathrm{HCOOH}\;(3.75) > \mathrm{PhCOOH}\;(4.19) > \mathrm{CH_3COOH}\;(4.76)`,
    description:
      String.raw`Carboxylic acids ($\mathrm{p}K_a \approx 0.2-5$) outrank phenols ($\mathrm{p}K_a \approx 10$) by $\sim 10^5\times$ because carboxylate anions delocalise negative charge evenly across two EQUIVALENT electronegative oxygens (no high-energy ring-carbon negative charges). Electron-withdrawing $-I$ substituents dramatically boost acidity while $+I$ alkyls lower it.`,
    variables: [
      { symbol: String.raw`\mathrm{HCOOH > PhCOOH > AcOH}`, meaning: String.raw`Formic ($3.75$, $0\ +I$) beats Benzoic ($4.19$, $sp^2$ C $-I$ beats $+R$ resonance penalty slightly) beats Acetic ($4.76$, $+I$ $\mathrm{CH_3}$)`, unit: String.raw`\text{Classic trio}` },
      { symbol: String.raw`\text{Halogen }-I`, meaning: String.raw`Tracks electronegativity cleanly: $\mathrm{FCH_2 > ClCH_2 > BrCH_2 > ICH_2COOH}$ and fades fast with distance ($\alpha > \beta > \gamma$)`, unit: String.raw`F > Cl > Br > I` },
      { symbol: String.raw`\text{Ortho Effect}`, meaning: String.raw`Nearly ALL ortho-substituted benzoic acids ($o\text{-NO}_2\ 2.17$, $o\text{-OH}\ 2.98$, $o\text{-Cl}\ 2.94$, even $o\text{-CH}_3\ 3.91$) beat benzoic acid ($4.19$)!`, unit: String.raw`\text{SIR steric twist}` },
    ],
    validity: [
      String.raw`Compare substituted benzoic acids carefully: $p$-nitrobenzoic ($3.41$) $>$ Benzoic ($4.19$) $>$ $p$-toluic ($4.37$) $>$ $p$-methoxybenzoic ($4.47$ via $+R$), YET $o$-toluic ($3.91$) jumps ahead of benzoic acid ($4.19$)!`,
      String.raw`Phenols lack sufficient acidity to fizz $\mathrm{NaHCO_3}$; carboxylic acids dissolve completely releasing brisk $\mathrm{CO_2\uparrow}$ bubbles.`,
    ],
    examApplication:
      String.raw`Ranking $\mathrm{CF_3COOH, CCl_3COOH, FCH_2COOH, ClCH_2COOH, HCOOH, PhCOOH, CH_3COOH}$ or predicting $o$-toluic acid $>$ benzoic acid $>$ $p$-toluic acid.`,
    iiserTips:
      String.raw`Three must-know traps on one card: (1) $\mathrm{HCOOH}$ ($3.75$) $>$ $\mathrm{PhCOOH}$ ($4.19$); (2) $o$-toluic ($3.91$) $>$ Benzoic ($4.19$) $>$ $p$-toluic ($4.37$) via Ortho Effect; (3) $\mathrm{FCH_2COOH > ClCH_2COOH}$!`,
    commonTrap:
      String.raw`Claiming $\mathrm{PhCOOH}$ is stronger than $\mathrm{HCOOH}$ in water, or ranking $o$-toluic acid weaker than benzoic acid due to $+I$ of methyl.`,
    crossRefs: ['ald-26', 'ald-27', 'ald-31'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 7: CARBOXYLIC REACTIONS, HVZ, DECARBOXYLATION & BENZOIC EAS
  // =====================================================================
  {
    id: 'ald-31',
    chapterId: 17,
    moduleId: 7,
    category: 'Selective Acid Reduction',
    title: String.raw`$\mathrm{NaHCO_3}$ Bicarbonate Discrimination + $\mathrm{B_2H_6}$ vs $\mathrm{LiAlH_4}$ vs $\mathrm{NaBH_4}$ Selectivity`,
    latex: String.raw`\mathrm{RCOOH + NaHCO_3 \to RCOO^-Na^+ + CO_2\uparrow};\qquad \mathrm{O_2N-C_6H_4-COOH} \xrightarrow[\mathrm{NaBH_4\ fails!}]{\mathrm{B_2H_6 / ether,\ then\ H_3O^+}} \mathrm{O_2N-C_6H_4-CH_2OH}`,
    description:
      String.raw`Carboxylic acids fizz cleanly with aqueous $\mathrm{NaHCO_3}$ (the carbonic-acid carbon enters $\mathrm{CO_2}$!). Unlike aldehydes/ketones, $-\mathrm{COOH}$ completely resists $\mathrm{NaBH_4}$; reduction to $1^\circ$ alcohols requires either $\mathrm{LiAlH_4}$ (which reduces almost everything) or diborane ($\mathrm{B_2H_6}$), which reduces $-\mathrm{COOH}$ selectively while sparing nitro, halo, and ester groups.`,
    variables: [
      { symbol: String.raw`\mathrm{B_2H_6}\text{ selectivity}`, meaning: String.raw`Fastest toward electron-rich carboxylic oxygen: leaves $-\mathrm{NO_2}$, $-\mathrm{X}$, and $-\mathrm{COOR}$ untouched`, unit: String.raw`\text{Chemoselective}` },
      { symbol: String.raw`\mathrm{NaHCO_3\ ^{14}C}\text{ label}`, meaning: String.raw`$\mathrm{RCOOH + NaH^{14}CO_3}$ emits $\mathrm{^{14}CO_2}$ -- proving evolved $\mathrm{CO_2}$ originates from bicarbonate, NOT $-\mathrm{COOH}$!`, unit: String.raw`\text{Isotopic proof}` },
    ],
    validity: [
      String.raw`Because $\mathrm{LiAlH_4}$ also converts esters/ketones/nitriles/halides, choose $\mathrm{B_2H_6}$ whenever $p$-nitrobenzoic acid or an ester-acid must reduce solely at $-\mathrm{COOH}$.`,
    ],
    examApplication:
      String.raw`NCERT direct highlight: Diborane ($\mathrm{B_2H_6}$) does NOT easily reduce functional groups like ester, nitro, halo etc., and $\mathrm{NaBH_4}$ does NOT reduce the carboxyl group!`,
    iiserTips:
      String.raw`Memorise the isotopic $\mathrm{CO_2}$ origin in bicarbonate test: $\mathrm{NaH^{14}CO_3} \to \mathrm{^{14}CO_2}$ (bicarbonate furnishes the gas, NOT decarboxylation of the acid)!`,
    commonTrap:
      String.raw`Using $\mathrm{NaBH_4}$ to reduce ethanoic acid, or tracing the $\mathrm{CO_2}$ evolved during $\mathrm{RCOOH + NaHCO_3}$ back to the carboxylic $-\mathrm{COOH}$ carbon.`,
    crossRefs: ['ald-07', 'ald-28', 'ald-30'],
    isHighYield: true,
  },
  {
    id: 'ald-32',
    chapterId: 17,
    moduleId: 7,
    category: 'Acyl Derivatives',
    title: String.raw`Cleaving $\mathrm{C-OH}$: $\mathrm{P_2O_5}$ Anhydrides, Clean $\mathrm{SOCl_2}$ & Phthalic $\to$ Phthalimide`,
    latex: String.raw`2\,\mathrm{RCOOH} \xrightarrow{\mathrm{P_2O_5,\ \Delta}} \mathrm{(RCO)_2O};\qquad \mathrm{RCOOH + SOCl_2} \to \mathrm{RCOCl + SO_2\uparrow + HCl\uparrow};\qquad \text{Phthalamide} \xrightarrow{\text{strong }\Delta} \text{Phthalimide} + \mathrm{NH_3}`,
    description:
      String.raw`Replacing carboxylic $-\mathrm{OH}$ builds acyl derivatives: strong dehydrating $\mathrm{P_2O_5}$ (or mineral acid + heat) turns 2 acid moles into anhydrides (phthalic acid gives cyclic phthalic anhydride on heating alone!); thionyl chloride ($\mathrm{SOCl_2}$) is preferred for acyl chlorides since both byproducts escape cleanly as gases; heating ammonium phthalate past phthalamide closes into Phthalimide.`,
    variables: [
      { symbol: String.raw`\mathrm{SOCl_2}\text{ advantage}`, meaning: String.raw`Gaseous $\mathrm{SO_2 + HCl}$ escape spontaneously, avoiding liquid $\mathrm{POCl_3}$ contamination of $\mathrm{PCl_5}$`, unit: String.raw`\text{Cleanest}` },
      { symbol: String.raw`\text{Phthalimide}`, meaning: String.raw`Cyclic imide ($\mathrm{C_6H_4(CO)_2NH}$, acidic N-H!) formed by strongly heating ammonium phthalate losing $2\mathrm{H_2O} + \mathrm{NH_3}$`, unit: String.raw`\text{Gabriel prep}` },
    ],
    validity: [
      String.raw`Acyl substitution reactivity runs: Acyl halide ($\mathrm{RCOCl}$) $>$ Acid anhydride ($\mathrm{(RCO)_2O}$) $>$ Ester ($\mathrm{RCOOR'}$) $>$ Amide ($\mathrm{RCONH_2}$).`,
      String.raw`Esterification cleavage traces $^{18}\mathrm{O}$ of alcohol into ester, expelling carboxylic acid's $-\mathrm{OH}$ into water (except hindered $t\text{-BuOH}$).`,
    ],
    examApplication:
      String.raw`Tracing step sequence: Phthalic acid + $\mathrm{2\,NH_3} \xrightarrow{\text{mild }\Delta}$ Phthalamide $\xrightarrow{\text{strong }\Delta}$ Phthalimide (linking Ch 17 directly to Ch 18 Gabriel primary amine synthesis!).`,
    iiserTips:
      String.raw`Note that ammonium acetate simply yields acetamide ($\mathrm{CH_3CONH_2}$) on heating, whereas 1,2-dicarboxylic phthalamide drives off $\mathrm{NH_3}$ intramolecularly to form 5-membered Phthalimide!`,
    commonTrap:
      String.raw`Stopping Phthalic acid + excess $\mathrm{NH_3}$ + strong heating at diamide phthalamide instead of cyclic phthalimide, or picking $\mathrm{PCl_5}$ over $\mathrm{SOCl_2}$.`,
    crossRefs: ['ald-06', 'ald-26', 'ald-33'],
    isHighYield: false,
  },
  {
    id: 'ald-33',
    chapterId: 17,
    moduleId: 7,
    category: 'Decarboxylation Switch',
    title: String.raw`Soda-Lime ($\mathrm{NaOH/CaO}$, $-1\text{ C}$) vs Kolbe Electrolysis ($\mathrm{2\,RCOO^- \to R-R}$)`,
    latex: String.raw`\mathrm{RCOONa + NaOH} \xrightarrow[\Delta]{\mathrm{CaO}} \mathrm{R-H + Na_2CO_3}\;\;(-1\text{ C});\qquad \mathrm{2\,RCOO^-Na^+ + 2\,H_2O} \xrightarrow{\text{electrolysis}} \underbrace{\mathrm{R-R + 2\,CO_2\uparrow}}_{\text{Anode}} + \underbrace{\mathrm{H_2\uparrow + 2\,OH^-}}_{\text{Cathode}}`,
    description:
      String.raw`Two NCERT decarboxylations control carbon chain length cleanly: Soda-lime ($\mathrm{NaOH + CaO}$, where $\mathrm{CaO}$ keeps $\mathrm{NaOH}$ dry and shields glassware) removes $-\mathrm{COONa}$ as $\mathrm{Na_2CO_3}$, stepping down $-1\text{ C}$ to alkane/arene. Kolbe electrolysis dimerises alkyl radicals at the anode yielding doubled alkane $\mathrm{R-R}$ + $\mathrm{CO_2}$ while raising cathode pH via $\mathrm{H_2 + OH^-}$.`,
    variables: [
      { symbol: String.raw`\mathrm{CaO}\text{ function}`, meaning: String.raw`Prevents deliquescent $\mathrm{NaOH}$ from fusing/etching glass and moderates melt temperature`, unit: String.raw`\text{Flux / dryer}` },
      { symbol: String.raw`\mathrm{R-R}\text{ Anode}`, meaning: String.raw`Kolbe oxidises carboxylate at anode ($2\mathrm{CH_3COO^-} \to \mathrm{C_2H_6 + 2CO_2 + 2e^-}$)`, unit: String.raw`\text{Coupled}` },
      { symbol: String.raw`\beta\text{-Keto / Gem-diacid}`, meaning: String.raw`Carboxylic acids with $\beta$-$\mathrm{C=O}$ or two $-\mathrm{COOH}$ on same C (Malonic!) decarboxylate effortlessly on mild heating alone`, unit: String.raw`\text{Mild }\Delta` },
    ],
    validity: [
      String.raw`Soda-lime decarboxylation rate tracks carbanion stability ($\mathrm{R^-}$); methane CANNOT be prepared by Kolbe electrolysis ($\mathrm{CH_3COO^- \to CH_3-CH_3}$, ethane!), whereas soda-lime on sodium acetate yields methane!`,
    ],
    examApplication:
      String.raw`Contrasting products of Sodium propanoate with soda-lime (Ethane, $\mathrm{C_2H_6}$) vs Kolbe electrolysis ($n$-Butane, $\mathrm{C_4H_{10}}$), and explaining why aqueous $\mathrm{pH}$ rises during Kolbe.`,
    iiserTips:
      String.raw`Never miss the Kolbe gas count: at anode $2\text{ mol}\ \mathrm{CO_2} + 1\text{ mol}\ \mathrm{R-R}$ evolve simultaneously, while $1\text{ mol}\ \mathrm{H_2}$ evolves at cathode!`,
    commonTrap:
      String.raw`Writing methane from Kolbe electrolysis of sodium acetate, or writing butane from soda-lime decarboxylation of sodium propanoate.`,
    crossRefs: ['ald-28', 'ald-34'],
    isHighYield: true,
  },
  {
    id: 'ald-34',
    chapterId: 17,
    moduleId: 7,
    category: 'HVZ Alpha-Halogenation',
    title: String.raw`Hell-Volhard-Zelinsky ($\mathrm{X_2 / Red\ P}$): Strict $\alpha$-Carbon Halogenation ($\ge 1\ \alpha$-H)`,
    latex: String.raw`\mathrm{R-CH_2-COOH} \xrightarrow[\text{2. }\mathrm{H_2O}]{\text{1. }\mathrm{X_2 / Red\ P}\;(\mathrm{X = Cl,\ Br})} \mathrm{R-CH(X)-COOH};\qquad \mathrm{HCOOH,\ PhCOOH,\ Me_3CCOOH}\text{ FAIL HVZ!}`,
    description:
      String.raw`Carboxylic acids bearing at least ONE $\alpha$-hydrogen react with $\mathrm{Cl_2}$ or $\mathrm{Br_2}$ in the presence of a trace catalytic amount of red phosphorus, followed by hydrolysis, selectively substituting one $\alpha$-hydrogen with halogen via transient $\alpha$-halo acyl bromide enolisation.`,
    variables: [
      { symbol: String.raw`\text{Red P catalyst}`, meaning: String.raw`Converts trace $\mathrm{RCH_2COOH \to RCH_2COBr}$ (using $\mathrm{PBr_3}$), whose high enol content undergoes rapid $\alpha$-bromination`, unit: String.raw`\text{Trace }< 0.1\text{ eq}` },
      { symbol: String.raw`\text{Zero }\alpha\text{-H fails}`, meaning: String.raw`Formic ($\mathrm{HCOOH}$), Benzoic ($\mathrm{PhCOOH}$), and Trimethylacetic ($\mathrm{(CH_3)_3CCOOH}$) fail HVZ`, unit: String.raw`\ge 1\ \alpha\text{-H}` },
    ],
    validity: [
      String.raw`Note that HVZ ignores $\mathrm{I_2}$ and $\mathrm{F_2}$ in standard syllabus use ($\mathrm{X = Cl, Br}$ only), and treating formic acid with hot halogen/oxidant simply oxidises it to $\mathrm{CO_2 + HX}$.`,
      String.raw`Synthetic follow-on: $\alpha$-bromo acid $+\ \mathrm{excess\ NH_3} \to \alpha$-amino acid; $+\ \mathrm{aq.\ KOH} \to \alpha$-hydroxy acid!`,
    ],
    examApplication:
      String.raw`Synthesising Alanine ($\mathrm{CH_3CH(NH_2)COOH}$) from Propanoic acid via HVZ ($\mathrm{Br_2/Red\ P}$) then excess $\mathrm{NH_3}$, or spotting which acid refuses HVZ ($\mathrm{HCOOH, PhCOOH, Me_3CCOOH}$).`,
    iiserTips:
      String.raw`Note how much Red P is needed: catalytic trace only! Hydrolysis ($\mathrm{H_2O}$) works up the intermediate $\alpha$-halo acyl halide cleanly back to $-\mathrm{COOH}$.`,
    commonTrap:
      String.raw`Writing $\beta$-bromopropanoic acid from HVZ on propanoic acid, or expecting pivalic / benzoic acid to react with $\mathrm{Br_2/Red\ P}$.`,
    crossRefs: ['ald-29', 'ald-35'],
    isHighYield: true,
  },
  {
    id: 'ald-35',
    chapterId: 17,
    moduleId: 7,
    category: 'Benzoic Meta-EAS',
    title: String.raw`Benzoic Acid Ring EAS: Strict meta-Direction & Total Friedel-Crafts Poisoning`,
    latex: String.raw`\mathrm{C_6H_5COOH} \begin{cases} \xrightarrow{\mathrm{HNO_3 / H_2SO_4}} m\text{-Nitrobenzoic acid} \\ \xrightarrow{\mathrm{Br_2 / FeBr_3}} m\text{-Bromobenzoic acid} \\ \xrightarrow{\mathrm{RCl\ or\ RCOCl\ +\ AlCl_3}} \mathbf{No\ Reaction}\;(\mathrm{AlCl_3}\text{ locks }-\mathrm{COOH}) \end{cases}`,
    description:
      String.raw`The carboxylic $-\mathrm{COOH}$ substituent acts as a powerful $-R / -I$ deactivating meta-director during aromatic nitration and halogenation. Crucially, benzoic acid completely FAILS Friedel-Crafts alkylation and acylation because basic carbonyl oxygens tie up Lewis-acid $\mathrm{AlCl_3}$ in unreactive salts.`,
    variables: [
      { symbol: String.raw`\mathrm{C_6H_5COO^-AlCl_2}`, meaning: String.raw`Complexation between $-\mathrm{COOH}$ and $\mathrm{AlCl_3}$ intensifies ring deactivation and consumes catalyst`, unit: String.raw`\text{F-C Poisoned}` },
      { symbol: String.raw`\text{Synthetic reversal}`, meaning: String.raw`To make m- or p-toluic acid, run Friedel-Crafts BEFORE oxidising methyl/acyl side chain (never after $-\mathrm{COOH}$!)`, unit: String.raw`\text{Route order}` },
    ],
    validity: [
      String.raw`Compare with Aniline ($\mathrm{PhNH_2}$): both Benzoic acid ($-\mathrm{COOH}$ too deactivating) and Aniline ($-\mathrm{NH_2}$ forms salt with $\mathrm{AlCl_3}$) completely fail Friedel-Crafts reactions!`,
    ],
    examApplication:
      String.raw`NCERT reasoning question: Why does benzoic acid not undergo Friedel-Crafts reaction even though it smoothly undergoes bromination with $\mathrm{Br_2/FeBr_3}$?`,
    iiserTips:
      String.raw`Synthesis ordering trick: prepare $m$-bromobenzoic acid directly via Benzoic acid $+\ \mathrm{Br_2/FeBr_3}$, whereas $p$-bromobenzoic acid requires brominating Toluene FIRST ($\mathrm{Br_2/Fe} \to p\text{-Br-toluene}$) and THEN oxidising the methyl tail with $\mathrm{KMnO_4}$!`,
    commonTrap:
      String.raw`Attempting Friedel-Crafts methylation on benzoic acid to synthesise $m$-toluic acid.`,
    crossRefs: ['ald-25', 'ald-29', 'ald-34'],
    isHighYield: true,
  },
];

// =========================================================================
// PART B: MASTER REFERENCE DATA MATRICES (8 TABLES)
// =========================================================================

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 'tbl-17-1',
    title: String.raw`Comparable Molar Mass ($M \approx 58-60\text{ g/mol}$) Boiling Point & Solubility Matrix`,
    subtitle: String.raw`Comparing hydrocarbons, ethers, aldehydes, ketones, alcohols, and dimeric carboxylic acids`,
    headers: ['Compound', 'Molar Mass', 'Boiling Point (K)', 'Dominant Intermolecular Force', 'Water Solubility Trend'],
    rows: [
      [String.raw`\mathrm{CH_3CH_2CH_2CH_3}`, '58', '273', 'Weak London dispersion', 'Insoluble'],
      [String.raw`\mathrm{CH_3-O-C_2H_5}`, '60', '281', 'Weak C-O dipole (~1.18 D)', 'Moderate (H-bond acceptor)'],
      [String.raw`\mathrm{CH_3CH_2CHO}`, '58', '322', 'Strong >C=O dipole (~2.5 D)', 'Miscible / soluble (low C)'],
      [String.raw`\mathrm{CH_3COCH_3}`, '58', '329', 'Stronger ketone dipole (~2.9 D)', 'Completely miscible'],
      [String.raw`\mathrm{CH_3CH_2CH_2OH}`, '60', '370', 'Intermolecular O-H...O H-bonds', 'Completely miscible'],
      [String.raw`\mathrm{CH_3COOH}`, '60', '391', 'Cyclic 8-membered H-bonded DIMER', 'Miscible in H2O; dimer in C6H6'],
    ],
    keyTakeaway:
      String.raw`Aldehydes and ketones boil far above alkanes/ethers via $\mathrm{C=O}$ dipole attractions, below alcohols ($370\text{ K}$), while cyclic doubly H-bonded carboxylic dimers top all families ($391\text{ K}$).`,
  },
  {
    id: 'tbl-17-2',
    title: String.raw`Named Aldehyde & Ketone Preparations: Substrate, Catalyst & Limits`,
    subtitle: String.raw`Every high-yield synthetic conversion bridging Ch 16 halides/alcohols into Ch 17 carbonyls`,
    headers: ['Named Route', 'Substrate', 'Reagent / Condition', 'Target Product', 'Scope & Signature Trap'],
    rows: [
      ['Rosenmund Reduction', String.raw`\mathrm{RCOCl}`, String.raw`\mathrm{H_2,\ Pd-BaSO_4,\ S/quinoline}`, String.raw`\mathrm{RCHO}`, String.raw`NEVER makes $\mathrm{HCHO}$ ($\mathrm{HCOCl}$ unstable)`],
      ['Stephen Reaction', String.raw`\mathrm{RCN}`, String.raw`\text{1. }\mathrm{SnCl_2/HCl},\;\text{2. }\mathrm{H_3O^+}`, String.raw`\mathrm{RCHO}`, String.raw`Stops nitriles selectively at $\mathrm{RCHO}$`],
      ['DIBAL-H Reduction', String.raw`\mathrm{RCN\ or\ RCOOR'}`, String.raw`\mathrm{AlH}(i\text{-Bu})_2,\;195\text{ K}\to\mathrm{H_2O}`, String.raw`\mathrm{RCHO}`, String.raw`Preserves $\mathrm{C=C}$ double bonds cleanly`],
      ['Etard Reaction', String.raw`\mathrm{PhCH_3}`, String.raw`\mathrm{CrO_2Cl_2 / CS_2 \to H_3O^+}`, String.raw`\mathrm{PhCHO}`, 'Halts via brown adduct before PhCOOH'],
      ['Acetic Anhydride Chromate', String.raw`\mathrm{PhCH_3}`, String.raw`\mathrm{CrO_3 / Ac_2O}\;(273\text{--}283\text{ K})`, String.raw`\mathrm{PhCHO}`, String.raw`Traps aldehyde as $\mathrm{PhCH(OAc)_2}$`],
      ['Gattermann-Koch', String.raw`\mathrm{C_6H_6}`, String.raw`\mathrm{CO + HCl / AlCl_3-CuCl}`, String.raw`\mathrm{PhCHO}`, 'Direct ring formylation of arene'],
      ['Dialkylcadmium', String.raw`\mathrm{RCOCl}`, String.raw`\mathrm{R'_2Cd}\;(\text{from }\mathrm{R'MgX+CdCl_2})`, String.raw`\mathrm{RCOR'}`, String.raw`Stops at ketone (free $\mathrm{RMgX}$ gives $3^\circ\ \mathrm{ROH}$!)`],
    ],
    keyTakeaway:
      String.raw`Pick DIBAL-H ($195\text{ K}$) when converting nitriles OR esters cleanly to aldehydes without touching $\mathrm{C=C}$; pick $\mathrm{R_2Cd}$ on $\mathrm{RCOCl}$ when stopping at ketones instead of $3^\circ$ alcohols.`,
  },
  {
    id: 'tbl-17-3',
    title: String.raw`Nucleophilic Additions & Ammonia Condensation ($\mathrm{NH_2-Z}$) Regio-Rules`,
    subtitle: String.raw`Bisulfite cutoffs, dry HCl acetals, pH 3.5 optimum & derivative nomenclature`,
    headers: ['Reagent / Test', 'Active Electrophile Range', 'Product Name / Signal', 'Condition / Control', 'Primary Exam Caveat'],
    rows: [
      [String.raw`\mathrm{HCN / trace\ OH^-}`, 'RCHO & unhindered ketones', 'Cyanohydrin (alpha-HO-CN)', String.raw`Trace base supplies $\mathrm{CN^-}$`, 'Acid hydrolysis gives alpha-hydroxy acid'],
      [String.raw`\mathrm{sat.\ NaHSO_3}`, 'RCHO + methyl ketones', 'White crystalline adduct', 'Dil. acid/alkali regenerates', 'Fails acetophenone & pentan-3-one'],
      [String.raw`\mathrm{ROH\ or\ Glycol / dry\ HCl}`, 'Aldehydes (acetals); Diols (ketals)', 'Gem-diether (Acetal/Ketal)', 'Dry HCl removes H2O', '100% Base/Grignard/LiAlH4 proof'],
      [String.raw`\mathrm{H_2N-OH}`, 'Aldehydes & Ketones', 'Oxime (>C=N-OH)', 'Optimal pH 3.5-4.5', 'Unsymmetrical oximes show syn/anti'],
      [String.raw`\mathrm{2,4-DNP}\text{ (Brady)}`, 'ALL Aldehydes & Ketones', 'Yellow/Orange/Red ppt', 'pH ~3.5 (acidic EtOH)', 'Fails esters, amides & -COOH'],
      [String.raw`\mathrm{H_2N-NHCONH_2}`, 'Semicarbazide + C=O', 'Semicarbazone', 'Hydrazinic -NH2 attacks', 'Amide -NH2 blocked by C=O resonance'],
    ],
    keyTakeaway:
      String.raw`Every $\mathrm{NH_2-Z}$ addition-dehydration peaks near $\mathrm{pH}\ 3.5$; acetals resist all bases yet break in $\mathrm{H_3O^+}$; semicarbazide reacts strictly through its non-amide terminal nitrogen.`,
  },
  {
    id: 'tbl-17-4',
    title: String.raw`Carbonyl Discrimination Matrix (Tollens, Fehling, Iodoform & 2,4-DNP)`,
    subtitle: String.raw`Exact reagent responses across benchmark NCERT aldehydes, ketones, and acids`,
    headers: ['Substrate', '2,4-DNP', 'Tollens Mirror', 'Fehling Red Cu2O', 'Iodoform (CHI3)', 'Distinguishing Verdict'],
    rows: [
      [String.raw`\mathrm{HCHO}\text{ (Methanal)}`, 'PASS (Orange)', 'PASS (Mirror)', 'PASS (Red ppt)', 'FAIL', 'No CH3CO- group for CHI3'],
      [String.raw`\mathrm{CH_3CHO}\text{ (Ethanal)}`, 'PASS (Orange)', 'PASS (Mirror)', 'PASS (Red ppt)', 'PASS (Yellow)', 'SOLE aldehyde triple positive!'],
      [String.raw`\mathrm{CH_3CH_2CHO}\text{ (Propanal)}`, 'PASS (Orange)', 'PASS (Mirror)', 'PASS (Red ppt)', 'FAIL', 'Distinguished from ethanal by CHI3'],
      [String.raw`\mathrm{C_6H_5CHO}\text{ (Benzaldehyde)}`, 'PASS (Orange)', 'PASS (Mirror)', 'FAIL!', 'FAIL', 'Aromatic RCHO fails mild Fehling!'],
      [String.raw`\mathrm{CH_3COCH_3}\text{ (Acetone)}`, 'PASS (Orange)', 'FAIL', 'FAIL', 'PASS (Yellow)', 'Distinguished from pentan-3-one by CHI3'],
      [String.raw`\mathrm{CH_3CH_2COCH_2CH_3}`, 'PASS (Orange)', 'FAIL', 'FAIL', 'FAIL', 'Passes 2,4-DNP ONLY'],
      [String.raw`\mathrm{C_6H_5COCH_3}\text{ (Acetophenone)}`, 'PASS (Orange)', 'FAIL', 'FAIL', 'PASS (Yellow)', 'Distinguished from benzophenone by CHI3'],
      [String.raw`\mathrm{HCOOH}\text{ (Formic Acid)}`, 'FAIL', 'PASS!', 'PASS!', 'FAIL', 'Contains hidden -CHO fragment!'],
    ],
    keyTakeaway:
      String.raw`Ethanal is the lone aldehyde passing Tollens', Fehling's AND Iodoform; Benzaldehyde passes Tollens' while FAILING Fehling's; Formic acid uniquely reduces both Tollens' and Fehling's!`,
  },
  {
    id: 'tbl-17-5',
    title: String.raw`Clemmensen vs Wolff-Kishner & Aldol vs Cannizzaro Decision Matrix`,
    subtitle: String.raw`Functional-group tolerance during $\mathrm{>C=O \to >CH_2}$ and $\alpha$-H base fate`,
    headers: ['Pathway / Reagent', 'Conditions', 'Required / Tolerated Feature', 'Sensitive Group Destroyed', 'Canonical Example Outcome'],
    rows: [
      ['Clemmensen Reduction', String.raw`\mathrm{Zn-Hg / conc.\ HCl,\ \Delta}`, 'Survives esters, bromides, lactones', 'Dehydrates ROH; breaks acetals', 'Ethyl 4-oxopentanoate -> ethyl pentanoate'],
      ['Wolff-Kishner Reduction', String.raw`\mathrm{NH_2NH_2 / KOH-glycol,\ \Delta}`, 'Survives 2/3-OH, acetals, double bonds', 'Eliminates R-X; hydrolyses esters', '4-Hydroxycyclohexanone -> cyclohexanol'],
      ['Self / Cross Aldol', String.raw`\mathrm{dil.\ NaOH / Ba(OH)_2,\ \Delta}`, String.raw`$\ge 1\ \alpha$-hydrogen adjacent to $\mathrm{C=O}$`, String.raw`Avoid excess conc. $\mathrm{OH^-}$`, '2 Ethanal -> But-2-enal (crotonaldehyde)'],
      ['Self Cannizzaro', String.raw`50\%\;\mathrm{NaOH/KOH},\;\Delta`, String.raw`Aldehyde with ZERO $\alpha$-H`, 'Ketones like Ph2CO fail completely', '2 PhCHO -> PhCH2OH + PhCOO^-'],
      ['Cross-Cannizzaro', String.raw`\mathrm{HCHO + ArCHO + conc.\ KOH}`, 'One partner is HCHO (more electrophilic)', 'HCHO NEVER ends up as CH3OH', String.raw`\mathrm{HCOOK + ArCH_2OH}`],
    ],
    keyTakeaway:
      String.raw`Never confuse Aldol ($\ge 1\ \alpha$-H, dil. base) with Cannizzaro (aldehyde with $0\ \alpha$-H, $50\%$ KOH); in Cross-Cannizzaro, $\mathrm{HCHO}$ always oxidises to Formate ($\mathrm{HCOO^-}$)!`,
  },
  {
    id: 'tbl-17-6',
    title: String.raw`O-M-S-G-A Dicarboxylic Series & Aromatic Diacids Reference`,
    subtitle: String.raw`Structure, chain count, IUPAC name & industrial polymer importance`,
    headers: ['Trivial Name', 'Total C', 'Structure Formula', 'IUPAC Name', 'Major NCERT Polymer / Note'],
    rows: [
      ['Oxalic Acid', '2', String.raw`\mathrm{HOOC-COOH}`, 'Ethanedioic acid', 'Decolourises hot KMnO4 quantitatively'],
      ['Malonic Acid', '3', String.raw`\mathrm{HOOC-CH_2-COOH}`, 'Propanedioic acid', 'Decarboxylates on warming -> CH3COOH + CO2'],
      ['Succinic Acid', '4', String.raw`\mathrm{HOOC-(CH_2)_2-COOH}`, 'Butanedioic acid', 'Dehydrates intramolecularly to 5-ring anhydride'],
      ['Glutaric Acid', '5', String.raw`\mathrm{HOOC-(CH_2)_3-COOH}`, 'Pentanedioic acid', 'Dehydrates to 6-ring glutaric anhydride'],
      ['Adipic Acid', '6', String.raw`\mathrm{HOOC-(CH_2)_4-COOH}`, 'Hexanedioic acid', 'Nylon-6,6 monomer (+ hexamethylenediamine)'],
      ['Phthalic Acid', '8', String.raw`\text{1,2-}\mathrm{C_6H_4(COOH)_2}`, 'Benzene-1,2-dicarboxylic acid', 'Ammonium salt + strong heat -> Phthalimide'],
    ],
    keyTakeaway:
      String.raw`Remember O-M-S-G-A covers $2 \to 6$ total carbons cleanly ($n = 0 \to 4$ $\mathrm{CH_2}$ units); Adipic acid supplies the $\mathrm{C_6}$ diacid monomer of Nylon-6,6; Phthalic acid closes via $\mathrm{NH_3/\Delta}$ into Phthalimide.`,
  },
  {
    id: 'tbl-17-7',
    title: String.raw`Carboxylic Acidity ($\mathrm{p}K_a$ at $298\text{ K}$): Inductive, Hybridisation & Ortho Effects`,
    subtitle: String.raw`Quantitative acid hierarchy including Formic > Benzoic > Acetic and Halo-acetic series`,
    headers: ['Carboxylic Acid', 'Formula', String.raw`$\mathrm{p}K_a\ (298\text{ K})$`, 'Primary Electronic / Steric Driver'],
    rows: [
      ['Trifluoroacetic', String.raw`\mathrm{CF_3COOH}`, '0.23', 'Extreme 3x -I fluorine pull stabilises CF3COO^-'],
      ['Trichloroacetic', String.raw`\mathrm{CCl_3COOH}`, '0.65', 'Near mineral acid strength (3x -I chlorines)'],
      ['Fluoroacetic', String.raw`\mathrm{FCH_2COOH}`, '2.59', 'Strongest monohalo acid (F > Cl > Br > I)'],
      ['Chloroacetic', String.raw`\mathrm{ClCH_2COOH}`, '2.86', '~100x stronger than CH3COOH via single -I'],
      ['o-Toluic / Salicylic', String.raw`o\text{-}\mathrm{CH_3 / HO-C_6H_4COOH}`, '3.91 / 2.98', 'Ortho Effect (SIR twist beats unsubstituted PhCOOH 4.19!)'],
      ['Formic (Methanoic)', String.raw`\mathrm{HCOOH}`, '3.75', 'Zero +I alkyl push; beats BOTH PhCOOH and CH3COOH'],
      ['Benzoic Acid', String.raw`\mathrm{C_6H_5COOH}`, '4.19', String.raw`$-I$ of $sp^2$ ring C outweighs $+R$ conjugation cleanly vs $\mathrm{CH_3COOH}$`],
      ['Acetic (Ethanoic)', String.raw`\mathrm{CH_3COOH}`, '4.76', '+I methyl destabilises carboxylate relative to HCOOH'],
      ['p-Methoxybenzoic', String.raw`p\text{-}\mathrm{MeOC_6H_4COOH}`, '4.47', 'Strong +R methoxy donates electrons, raising pKa above 4.19'],
    ],
    keyTakeaway:
      String.raw`Always enforce two classic IAT inversions: Formic ($3.75$) $>$ Benzoic ($4.19$) $>$ Acetic ($4.76$) in water, and Ortho Effect puts ortho-toluic ($3.91$) ahead of Benzoic ($4.19$)!`,
  },
  {
    id: 'tbl-17-8',
    title: String.raw`Carboxylic Chemical Reactions: Cleavage Site, Selectivity & Named Transformations`,
    subtitle: String.raw`Distinguishing $\mathrm{O-H}$, $\mathrm{C-OH}$, $\mathrm{B_2H_6}$, Decarboxylations, HVZ, and Benzoic EAS`,
    headers: ['Reaction / Reagent', 'Site Touched', 'Major Organic Product', 'Chemoselectivity / Condition Note'],
    rows: [
      [String.raw`\mathrm{aq.\ NaHCO_3}`, 'O-H bond (acid-base)', String.raw`\mathrm{RCOO^-Na^+ + CO_2\uparrow}`, 'Distinguishes RCOOH (pKa < 6.35) from Phenol!'],
      [String.raw`\mathrm{SOCl_2}\text{ or }\mathrm{P_2O_5}`, 'C-OH acyl substitution', String.raw`\mathrm{RCOCl}\text{ or }\mathrm{(RCO)_2O}`, 'SOCl2 releases gaseous SO2 + HCl cleanly'],
      [String.raw`\mathrm{B_2H_6 / ether} \to \mathrm{H_3O^+}`, '-COOH -> -CH2OH (1 deg)', String.raw`\mathrm{RCH_2OH}`, 'Leaves -NO2, -Cl, -COOR intact; NaBH4 fails!'],
      ['Soda-Lime', '-COOH loss (-1 C)', String.raw`\mathrm{R-H + Na_2CO_3}`, 'NaOH + CaO heat; yields methane from acetate'],
      ['Kolbe Electrolysis', '-COOH anode dimerisation', String.raw`\mathrm{R-R + 2\,CO_2\uparrow}`, String.raw`Cathode forms $\mathrm{H_2 + OH^-}$; cannot make $\mathrm{CH_4}$`],
      ['HVZ Reaction', 'alpha-C-H halogenation', String.raw`\mathrm{RCH(X)COOH}`, 'X2 (Cl2/Br2) + trace Red P -> H2O; needs alpha-H'],
      ['Benzoic EAS', 'Meta ring C-3', String.raw`m\text{-Nitro / }m\text{-Bromo-PhCOOH}`, 'Totally FAILS Friedel-Crafts (AlCl3 locks -COOH)'],
    ],
    keyTakeaway:
      String.raw`Use $\mathrm{B_2H_6}$ when reducing $-\mathrm{COOH}$ in presence of $-\mathrm{NO_2}$/esters ($\mathrm{NaBH_4}$ does nothing!); Soda-lime loses 1 C whereas Kolbe doubles R; HVZ requires $\ge 1$ $\alpha$-H; Benzoic FAILS Friedel-Crafts.`,
  },
];

// =========================================================================
// PART C: 25 HIGH-RISK EXAM TRAPS (EXAMINER MISCONCEPTIONS)
// =========================================================================

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'tr-17-01',
    category: 'Carbonyl Polarity',
    severity: 'high',
    title: String.raw`Treating $\mathrm{C=O}$ as an Electrophilic Addition Substrate Like Alkenes`,
    description:
      String.raw`Because both $\mathrm{C=C}$ and $\mathrm{C=O}$ share one $\sigma$ and one $\pi$ bond, students mistakenly transfer alkene mechanisms directly onto aldehydes and ketones.`,
    wrongAssumption:
      String.raw`Saying aldehydes undergo electrophilic addition first ($\mathrm{C=O + Br_2 \to}$ vicinal dibromide).`,
    correctRule:
      String.raw`Strong electronegativity of oxygen creates dipolar $\mathrm{>C^+-O^-}$, rendering carbonyl carbon fiercely electrophilic so aldehydes and ketones undergo nucleophilic addition.`,
    trapScenario:
      String.raw`Q: Which hybridisation transition occurs at carbonyl carbon during nucleophilic addition? Answer: Planar $sp^2\ (120^\circ)$ converts to tetrahedral $sp^3\ (109.5^\circ)$ alkoxide intermediate.`,
  },
  {
    id: 'tr-17-02',
    category: 'Trivial Carbonyl Names',
    severity: 'medium',
    title: String.raw`Confusing Acrolein, Crotonaldehyde, Cinnamaldehyde & Mesityl Oxide`,
    description:
      String.raw`Unsaturated aldol products appear routinely under trivial names in IISER IAT reaction schemes.`,
    wrongAssumption:
      String.raw`Mixing up Crotonaldehyde ($\mathrm{C_4}$) with Acrolein ($\mathrm{C_3}$) or forgetting Mesityl oxide's structure.`,
    correctRule:
      String.raw`Acrolein = $\mathrm{CH_2=CHCHO}$ (prop-2-enal); Crotonaldehyde = $\mathrm{CH_3CH=CHCHO}$ (but-2-enal, from 2 ethanal); Cinnamaldehyde = $\mathrm{PhCH=CHCHO}$; Mesityl oxide = $\mathrm{(CH_3)_2C=CHCOCH_3}$ (from 2 acetone).`,
    trapScenario:
      String.raw`Q: Name the dehydrated self-aldol condensation product of ethanal ($\mathrm{CH_3CHO}$). But-2-enal (Crotonaldehyde)!`,
  },
  {
    id: 'tr-17-03',
    category: 'Boiling Point Rank',
    severity: 'high',
    title: String.raw`Placing Propanone Above Propan-1-ol by Dipole Moment`,
    description:
      String.raw`Propanone carries a hefty permanent dipole moment ($2.88\text{ D}$), yet pure acetone lacks $\mathrm{O-H}$ hydrogen-bond donors.`,
    wrongAssumption:
      String.raw`Ordering bp: Propan-1-ol $<$ Propanone $<$ Ethanoic acid.`,
    correctRule:
      String.raw`For comparable molar mass ($M \approx 58-60$): Butane ($273\text{ K}$) $<$ Methoxyethane ($281\text{ K}$) $<$ Propanal ($322\text{ K}$) $<$ Propanone ($329\text{ K}$) $<$ Propan-1-ol ($370\text{ K}$) $<$ Ethanoic acid ($391\text{ K}$).`,
    trapScenario:
      String.raw`Q: Identify the lowest and highest boiling isomer/analogue among pentane, 1-ethoxypropane, butanal, butanone, and butan-1-ol: Pentane lowest, Butan-1-ol highest.`,
  },
  {
    id: 'tr-17-04',
    category: 'Rosenmund Limits',
    severity: 'critical',
    title: String.raw`Attempting Rosenmund Synthesis of Methanal ($\mathrm{HCHO}$) or Dropping S Poison`,
    description:
      String.raw`Two subtle failures define NCERT's Rosenmund reduction box.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{HCOCl + H_2 \xrightarrow{Pd/BaSO_4} HCHO}$ or running $\mathrm{RCOCl + H_2/Pd}$ without sulfur/quinoline.`,
    correctRule:
      String.raw`Unpoisoned $\mathrm{Pd}$ over-reduces $\mathrm{RCOCl}$ down to $1^\circ$ alcohol; formyl chloride ($\mathrm{HCOCl}$) is too unstable to isolate, so Rosenmund cannot produce formaldehyde!`,
    trapScenario:
      String.raw`Q: Which single aliphatic aldehyde CANNOT be synthesised via Rosenmund reduction? Methanal ($\mathrm{HCHO}$)!`,
  },
  {
    id: 'tr-17-05',
    category: 'DIBAL-H Selectivity',
    severity: 'critical',
    title: String.raw`Using $\mathrm{LiAlH_4}$ on Alkenyl Esters/Nitriles Instead of Cold DIBAL-H`,
    description:
      String.raw`Whenever a multi-step sequence turns $\mathrm{-CN}$ or $\mathrm{-COOR'}$ cleanly into $\mathrm{-CHO}$ while keeping a double bond, $\mathrm{LiAlH_4}$ destroys both.`,
    wrongAssumption:
      String.raw`Treating $\mathrm{CH_3CH=CH-CH_2COOC_2H_5}$ with $\mathrm{LiAlH_4}$ expecting $\mathrm{CH_3CH=CH-CH_2CHO}$.`,
    correctRule:
      String.raw`Diisobutylaluminium hydride ($\mathrm{DIBAL-H}$) at $195\text{ K}$ followed by $\mathrm{H_2O}$ stops cleanly at aldehydes for BOTH nitriles ($\mathrm{-CN}$) and esters ($\mathrm{-COOR'}$) while keeping $\mathrm{C=C}$ intact.`,
    trapScenario:
      String.raw`Q: Product of $\mathrm{CH_3-CH=CH-CH_2-CH_2-CN}$ + (1) DIBAL-H, $195\text{ K}$, (2) $\mathrm{H_2O}$? Answer: Hex-4-enal (preserving $\mathrm{C=C}$ and nitrile carbon cleanly)!`,
  },
  {
    id: 'tr-17-06',
    category: 'Etard & Gattermann-Koch',
    severity: 'high',
    title: String.raw`Confusing Etard ($\mathrm{CrO_2Cl_2}$) With $\mathrm{CrO_3}$ Alone or Wrong Gattermann-Koch Gas`,
    description:
      String.raw`Toluene oxidation and benzene formylation rely on very narrow reagent pairings.`,
    wrongAssumption:
      String.raw`Expecting $\mathrm{CrO_3 / H_2SO_4}$ (without acetic anhydride) to halt toluene at benzaldehyde, or listing $\mathrm{HCN + HCl}$ for Gattermann-Koch.`,
    correctRule:
      String.raw`Etard uses $\mathrm{CrO_2Cl_2 / CS_2}$; the alternative uses $\mathrm{CrO_3}$ strictly inside acetic anhydride ($\mathrm{Ac_2O}$) to precipitate benzylidene diacetate; Gattermann-Koch specifically mixes $\mathrm{CO + HCl / AlCl_3-CuCl}$.`,
    trapScenario:
      String.raw`Q: Name the insoluble intermediate hydrolysed to benzaldehyde in the $\mathrm{CrO_3 / (CH_3CO)_2O}$ route. Benzylidene diacetate ($\mathrm{C_6H_5CH(OCOCH_3)_2}$).`,
  },
  {
    id: 'tr-17-07',
    category: 'Dialkylcadmium vs RMgX',
    severity: 'critical',
    title: String.raw`Using Grignard $\mathrm{RMgX}$ Directly on $\mathrm{R'COCl}$ Expecting Ketone`,
    description:
      String.raw`Because acyl chlorides are reactive and Grignards are easy, students stop the arrow prematurely at the ketone.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{CH_3COCl + CH_3MgBr \to CH_3COCH_3}$ as final clean product.`,
    correctRule:
      String.raw`Generated acetone reacts avidly with $\mathrm{CH_3MgBr}$ giving $3^\circ$ $t$-butanol! Stopping cleanly at the ketone demands mild dialkylcadmium ($\mathrm{R_2Cd}$) (or $\mathrm{RCN + R'MgX \to H_3O^+}$).`,
    trapScenario:
      String.raw`Q: Cleanly convert Ethanoyl chloride ($\mathrm{CH_3COCl}$) into Butan-2-one ($\mathrm{CH_3COCH_2CH_3}$). Reagent: Diethylcadmium, $\mathrm{(C_2H_5)_2Cd}$!`,
  },
  {
    id: 'tr-17-08',
    category: 'Reactivity & Substituents',
    severity: 'high',
    title: String.raw`Reversing $p$-Nitrobenzaldehyde vs $p$-Methoxybenzaldehyde in HCN Addition`,
    description:
      String.raw`Student instincts trained on electrophilic aromatic substitution accidentally invert nucleophilic carbonyl addition trends.`,
    wrongAssumption:
      String.raw`Predicting $+R$ $-\mathrm{OCH_3}$ speeds nucleophilic attack on $\mathrm{PhCHO}$ or ketones react faster than aldehydes.`,
    correctRule:
      String.raw`Nucleophilic addition needs a HIGH $\delta+$ carbonyl carbon: EWG ($-\mathrm{NO_2}$) accelerates while EDG ($-\mathrm{CH_3, -OCH_3}$) retards ($\mathrm{HCHO > RCHO > R_2CO}$; $p\text{-}\mathrm{NO_2\text{-}PhCHO} > \mathrm{PhCHO} > p\text{-}\mathrm{MeO\text{-}PhCHO}$).`,
    trapScenario:
      String.raw`Q: Arrange toward HCN addition: Propanone, Ethanal, $p$-Tolualdehyde, $p$-Nitrobenzaldehyde (note: aliphatic $\mathrm{CH_3CHO}$ fast, and among aryls $p\text{-}\mathrm{NO_2} > \mathrm{PhCHO} > p\text{-Me} > \mathrm{PhCOCH_3}$).`,
  },
  {
    id: 'tr-17-09',
    category: 'Bisulfite Sterics',
    severity: 'high',
    title: String.raw`Expecting Acetophenone or Pentan-3-one to Precipitate With $\mathrm{NaHSO_3}$`,
    description:
      String.raw`Unlike small hydrazine or 2,4-DNP nitrogen nucleophiles, the large hydrated sulfite ion is acutely sensitive to flanking bulk.`,
    wrongAssumption:
      String.raw`Saying ALL ketones form white crystalline adducts with saturated $\mathrm{NaHSO_3}$.`,
    correctRule:
      String.raw`Only aldehydes and unhindered aliphatic methyl ketones ($\mathrm{CH_3COR}$) crystallise cleanly with $\mathrm{NaHSO_3}$; higher ketones like diethyl ketone and acetophenone fail cleanly!`,
    trapScenario:
      String.raw`Q: Separate a liquid mixture of Acetone and Diethyl ketone (pentan-3-one) without distillation. Shake with saturated aq. $\mathrm{NaHSO_3}$ (only acetone precipitates!).`,
  },
  {
    id: 'tr-17-10',
    category: 'Condensation Optimal pH',
    severity: 'critical',
    title: String.raw`Running $\mathrm{NH_2-Z}$ Carbonyl Condensations in Strongly Acidic ($\mathrm{pH < 2}$) Medium`,
    description:
      String.raw`Acid catalysis helps dehydrate carbinolamines, tempting students to think lower pH always means faster hydrazone / oxime yields.`,
    wrongAssumption:
      String.raw`Running $2,4$-DNP or $\mathrm{NH_2OH}$ condensations at $\mathrm{pH}\ 0.5$ for maximum protonation.`,
    correctRule:
      String.raw`Reactivity peaks sharply around $\mathrm{pH}\ 3.5$: below $\mathrm{pH}\ 2.5$, $\mathrm{NH_2-Z}$ converts into non-nucleophilic $\mathrm{^+NH_3-Z}$ shutting off step 1; above $\mathrm{pH}\ 5$, dehydration of step 2 stalls!`,
    trapScenario:
      String.raw`Q: At $\mathrm{pH}\ 1.0$, which step of $\mathrm{R_2C=O + NH_2OH \to R_2C=NOH}$ stalls completely? Nucleophilic attack of hydroxylamine (all converted to $\mathrm{^+NH_3OH}$)!`,
  },
  {
    id: 'tr-17-11',
    category: 'Semicarbazide Coupling Site',
    severity: 'high',
    title: String.raw`Condensing Ketones Through the Amide $-\mathrm{NH_2}$ of Semicarbazide`,
    description:
      String.raw`Semicarbazide ($\mathrm{H_2N-NH-CO-NH_2}$) holds two terminal $-\mathrm{NH_2}$ groups, making its regioselectivity an all-time competitive exam favourite.`,
    wrongAssumption:
      String.raw`Forming $\mathrm{R_2C=N-CO-NH-NH_2}$ by condensing at the $\mathrm{-CO-NH_2}$ end.`,
    correctRule:
      String.raw`The amide nitrogen's lone pair is tied up in resonance with carbonyl $\mathrm{C=O}$ ($-\mathrm{C(O^-)=NH_2^+}$); ONLY the hydrazinic nitrogen ($\mathrm{H_2N-NH-}$) remains nucleophilic yielding $\mathrm{R_2C=N-NH-CO-NH_2}$.`,
    trapScenario:
      String.raw`Q: Explain why only ONE stereoisomeric family of semicarbazones forms even though semicarbazide contains two $-\mathrm{NH_2}$ termini.`,
  },
  {
    id: 'tr-17-12',
    category: 'Acetal Alkali Stability',
    severity: 'high',
    title: String.raw`Treating Acetals or Cyclic Ketals Like Esters With Hot Aqueous NaOH`,
    description:
      String.raw`Because acetals hold two oxygens on one carbon, students confuse their hydrolysis behaviour with esters.`,
    wrongAssumption:
      String.raw`Saponifying an acetal ($\mathrm{RCH(OEt)_2}$) back to aldehyde using aqueous NaOH.`,
    correctRule:
      String.raw`Acetals/ketals are geminal diethers -- completely inert to bases, Grignards, and $\mathrm{LiAlH_4}$, hydrolysing back to $\mathrm{C=O}$ exclusively in aqueous acid ($\mathrm{H_3O^+}$)!`,
    trapScenario:
      String.raw`Q: Can 2-methyl-1,3-dioxolane (cyclic ketal) survive reflux with $\mathrm{CH_3MgBr}$ in dry THF? YES -- zero reaction until aqueous acid workup!`,
  },
  {
    id: 'tr-17-13',
    category: 'Clemmensen vs Wolff Switch',
    severity: 'critical',
    title: String.raw`Using Clemmensen on $-\mathrm{OH}$ Substrates or Wolff-Kishner on Alkyl Halides/Esters`,
    description:
      String.raw`Choosing the wrong pH destroys spectator functional groups while reducing the ketone.`,
    wrongAssumption:
      String.raw`Claiming $\mathrm{Zn-Hg/conc.\ HCl}$ and $\mathrm{NH_2NH_2/KOH}$ are 100% interchangeable.`,
    correctRule:
      String.raw`Hot conc. HCl in Clemmensen eliminates/chlorinates $2^\circ/3^\circ$ alcohols and breaks acetals (use Wolff-Kishner!), whereas hot $\mathrm{KOH}$ in Wolff-Kishner runs $E2$ elimination on $\mathrm{R-Br}$ and saponifies esters (use Clemmensen!).`,
    trapScenario:
      String.raw`Q: Best reagent converting $4$-hydroxy-$4$-methylpentan-$2$-one to $2$-methylpentan-$2$-ol? Only Wolff-Kishner keeps the $3^\circ$ $-\mathrm{OH}$ alive!`,
  },
  {
    id: 'tr-17-14',
    category: 'Fehling Aromatic Failure',
    severity: 'critical',
    title: String.raw`Predicting Benzaldehyde Turns Fehling Solution Brick-Red ($\mathrm{Cu_2O}$)`,
    description:
      String.raw`Both Tollens' and Fehling's sit in the same NCERT subsection under "Oxidation of aldehydes", obscuring their crucial split on aromatics.`,
    wrongAssumption:
      String.raw`Claiming ALL aldehydes give red $\mathrm{Cu_2O}$ precipitates with Fehling's reagent.`,
    correctRule:
      String.raw`Aromatic aldehydes ($\mathrm{C_6H_5CHO}$) reduce Tollens' ($[\mathrm{Ag(NH_3)_2}]^+$) cleanly to a silver mirror YET completely FAIL mild Fehling's and Benedict's $\mathrm{Cu^{2+}}$ tests!`,
    trapScenario:
      String.raw`Q: Organic liquid X ($\mathrm{C_7H_6O}$) passes $2,4$-DNP and Tollens' silver mirror, yet leaves Fehling's deep blue solution unchanged. Identify X = Benzaldehyde.`,
  },
  {
    id: 'tr-17-15',
    category: 'Formic & Iodoform Traps',
    severity: 'critical',
    title: String.raw`Missing Formic Acid Reductions or Marking Propanal / Esters Positive in Iodoform`,
    description:
      String.raw`Three subtle molecules break crude functional-group shortcuts in diagnostic organic labs.`,
    wrongAssumption:
      String.raw`Saying $\mathrm{HCOOH}$ fails Tollens'/Fehling's, OR claiming ethyl acetate ($\mathrm{CH_3COOC_2H_5}$) and propanal pass Iodoform.`,
    correctRule:
      String.raw`Formic acid ($\mathrm{HO-CH=O}$) holds an aldehyde fragment so it reduces BOTH Tollens' & Fehling's to $\mathrm{CO_2}$. Only $\mathrm{CH_3CHO}$, methyl ketones, and $\mathrm{CH_3CH(OH)-}$ alcohols (incl. ethanol!) pass Iodoform; propanal, esters, and acetic acid fail!`,
    trapScenario:
      String.raw`Q: Distinguish between: (1) Formic acid & Acetic acid (Tollens' / $\mathrm{HgCl_2}$); (2) Ethanal & Propanal ($\mathrm{I_2/NaOH}$). Note too: ethanol ($\mathrm{EtOH}$) passes Iodoform directly whereas ethyl ethanoate fails unless saponified first!`,
  },
  {
    id: 'tr-17-16',
    category: 'Aldol vs Cannizzaro Gate',
    severity: 'critical',
    title: String.raw`Running Aldol on $2,2$-Dimethylpropanal or Cannizzaro on Benzophenone`,
    description:
      String.raw`Aldol vs Cannizzaro depends simultaneously on two criteria: $\alpha$-H count AND aldehyde identity.`,
    wrongAssumption:
      String.raw`Predicting $(CH_3)_3\mathrm{CCHO}$ gives Aldol because it carries 9 methyl H's, or $\mathrm{Ph_2CO}$ gives Cannizzaro because it has zero $\alpha$-H.`,
    correctRule:
      String.raw`Methyl H's on $(CH_3)_3\mathrm{CCHO}$ are $\beta$-hydrogens ($0\ \alpha$-H $\implies$ Cannizzaro!). Benzophenone lacks any aldehyde $\mathrm{H}$ to transfer as $\mathrm{H^-}$ ($0\ \alpha$-H ketone fails BOTH Aldol and Cannizzaro!).`,
    trapScenario:
      String.raw`Q: From Methanal, $2$-Methylpropanal, Benzaldehyde, Benzophenone, Propanone, Cyclohexanone: which gives NEITHER Aldol nor Cannizzaro? Benzophenone ($\mathrm{Ph_2CO}$)!`,
  },
  {
    id: 'tr-17-17',
    category: 'Cross-Cannizzaro Rule',
    severity: 'critical',
    title: String.raw`Oxidising Benzaldehyde Instead of Formaldehyde in Cross-Cannizzaro`,
    description:
      String.raw`Students assume the bulkier aromatic ring stabilises carboxylate better and therefore oxidises first.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{HCHO + PhCHO + conc.\ NaOH \to CH_3OH + PhCOONa}$.`,
    correctRule:
      String.raw`Rate control sits at step 1 ($\mathrm{OH^-}$ attack): $\mathrm{HCHO}$ is infinitely more electrophilic and unhindered, trapping $\mathrm{OH^-}$ selectively so $\mathrm{HCHO}$ ALWAYS oxidises to Formate ($\mathrm{HCOONa}$) while reducing $\mathrm{PhCHO}$ to Benzyl alcohol!`,
    trapScenario:
      String.raw`Q: Identify products of $p$-nitrobenzaldehyde + excess $\mathrm{HCHO}$ in $50\%$ $\mathrm{KOH}$. Answer: Potassium formate ($\mathrm{HCOOK}$) + $p$-nitrobenzyl alcohol!`,
  },
  {
    id: 'tr-17-18',
    category: 'Formalin & Carbonyl EAS',
    severity: 'medium',
    title: String.raw`Quoting Formalin at Wrong Strength or Directing Benzaldehyde EAS ortho/para`,
    description:
      String.raw`Simple facts that cost direct 4-mark MCQs in Section-A organic chemistry.`,
    wrongAssumption:
      String.raw`Thinking Formalin is $40\%$ methanol or nitrating benzaldehyde gives $o/p$-nitrobenzaldehyde.`,
    correctRule:
      String.raw`Formalin is $40\%$ aqueous methanal ($\mathrm{HCHO}$); aromatic $-\mathrm{CHO}$ and $-\mathrm{COR}$ are strong $-R$ meta-directors shutting down Friedel-Crafts completely.`,
    trapScenario:
      String.raw`Q: Major product of $\mathrm{C_6H_5CHO + HNO_3/H_2SO_4}$ at $273-283\text{ K}$? $3$-Nitrobenzaldehyde (meta)!`,
  },
  {
    id: 'tr-17-19',
    category: 'Adipic & Carboxyl Addition',
    severity: 'medium',
    title: String.raw`Miscounting O-M-S-G-A Carbons or Testing $\mathrm{RCOOH}$ With Brady's 2,4-DNP`,
    description:
      String.raw`Although $\mathrm{RCOOH}$ holds a visual $\mathrm{C=O}$ bond, $+R$ resonance transforms its carbonyl reactivity entirely.`,
    wrongAssumption:
      String.raw`Counting Adipic acid as $\mathrm{HOOC-(CH_2)_6-COOH}$ ($\mathrm{C_8}$) or expecting acetic acid to condense with $2,4$-DNP.`,
    correctRule:
      String.raw`Adipic acid = Hexanedioic acid ($\mathrm{HOOC-(CH_2)_4-COOH}$, $6$ total carbons). Because $-\mathrm{OH}$ lone pairs conjugate cleanly into $\mathrm{C=O}$, carboxylic acids do NOT undergo nucleophilic carbonyl additions (no $2,4$-DNP, no $\mathrm{NaHSO_3}$!).`,
    trapScenario:
      String.raw`Q: Which functional isomer of $\mathrm{C_3H_6O_2}$ fails $2,4$-DNP AND dissolves cleanly in $\mathrm{NaHCO_3}$ with $\mathrm{CO_2}$ bubbles? Propanoic acid!`,
  },
  {
    id: 'tr-17-20',
    category: 'Benzylic Alpha-H & Grignard CO2',
    severity: 'critical',
    title: String.raw`Oxidising tert-Butylbenzene With $\mathrm{KMnO_4}$ or Using KCN on $3^\circ$ Halides`,
    description:
      String.raw`Both chain degradation ($\mathrm{KMnO_4}$) and chain elongation ($\mathrm{+1\ C}$) have rigid structural gates.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{Ph-C(CH_3)_3 + KMnO_4 \to PhCOOH}$ or reacting $t$-$\mathrm{BuBr + KCN \to} t\text{-}\mathrm{BuCOOH}$.`,
    correctRule:
      String.raw`Hot alkaline $\mathrm{KMnO_4}$ requires $\ge 1$ benzylic $\alpha$-C-H (inert on $t$-butylbenzene!). Cyanide substitution ($S_N2$) fails $3^\circ$/aryl halides via $E2$; always switch to $\mathrm{RMgX + CO_2}$ (dry ice) $\to \mathrm{H_3O^+}$!`,
    trapScenario:
      String.raw`Q: Best 2-step synthesis of $2,2$-dimethylpropanoic acid from $2$-bromo-$2$-methylpropane? $\mathrm{Mg/dry\ Et_2O}$, then solid $\mathrm{CO_2} \to \mathrm{H_3O^+}$ (avoiding KCN!).`,
  },
  {
    id: 'tr-17-21',
    category: 'Carboxylic Dimer & Colligative',
    severity: 'high',
    title: String.raw`Ignoring van 't Hoff Factor $i \approx 0.5$ of Acids in Benzene Solutions`,
    description:
      String.raw`Dimeric hydrogen bonding links Solutions (Ch 10) directly to Carboxylic Acids (Ch 17).`,
    wrongAssumption:
      String.raw`Setting $i = 1$ (non-electrolyte) for benzoic acid dissolved in benzene or ranking propanol bp higher than acetic acid.`,
    correctRule:
      String.raw`Acetic and benzoic acids build doubly H-bonded cyclic 8-membered dimers surviving in benzene ($i \approx 0.5$, doubled apparent $M$) and vapour phase ($\text{bp } 391\text{ K} > 370\text{ K}$ for propan-1-ol).`,
    trapScenario:
      String.raw`Q: What happens to observed molar mass of ethanoic acid measured via cryoscopy in water ($\sim 60$) vs benzene ($\sim 120$)?`,
  },
  {
    id: 'tr-17-22',
    category: 'Formic > Benzoic > Acetic',
    severity: 'critical',
    title: String.raw`Ranking Benzoic Acid Stronger Than Formic Acid + Ortho Effect Inversion`,
    description:
      String.raw`Because phenyl is $sp^2$, students overestimate its power relative to bare $\mathrm{H-COOH}$, and forget ortho-steric inhibition of resonance.`,
    wrongAssumption:
      String.raw`Ordering $\mathrm{PhCOOH > HCOOH > CH_3COOH}$ or placing $o$-toluic acid weaker than benzoic acid.`,
    correctRule:
      String.raw`In water: Formic ($\mathrm{3.75}$) $>$ Benzoic ($\mathrm{4.19}$) $>$ Acetic ($\mathrm{4.76}$) (plus $\mathrm{FCH_2COOH}\ 2.59 > \mathrm{ClCH_2COOH}\ 2.86$). By the Ortho Effect, $o$-toluic ($3.91$) beats BOTH Benzoic ($4.19$) and $p$-toluic ($4.37$)!`,
    trapScenario:
      String.raw`Q: Arrange toluic acid isomers & benzoic acid in decreasing acidity: $o$-toluic ($3.91$) $>$ Benzoic ($4.19$) $>$ $m$-toluic ($4.27$) $>$ $p$-toluic ($4.37$)!`,
  },
  {
    id: 'tr-17-23',
    category: 'Selective Carboxylic Reduction',
    severity: 'critical',
    title: String.raw`Using $\mathrm{NaBH_4}$ on $-\mathrm{COOH}$ or $\mathrm{LiAlH_4}$ Next to $-\mathrm{NO_2}$ / Ester`,
    description:
      String.raw`Hydride selectivity across $-\mathrm{CHO / -COOR / -COOH / -NO_2}$ is a cornerstone organic logic filter.`,
    wrongAssumption:
      String.raw`Claiming $\mathrm{NaBH_4}$ reduces propanoic acid, or expecting $-\mathrm{NO_2}$ / $-\mathrm{COOCH_3}$ to survive $\mathrm{LiAlH_4}$.`,
    correctRule:
      String.raw`$\mathrm{NaBH_4}$ NEVER reduces carboxylic acids; $\mathrm{LiAlH_4}$ reduces acids alongside esters and nitro groups; Diborane ($\mathrm{B_2H_6}$) cleanly reduces $-\mathrm{COOH} \to -\mathrm{CH_2OH}$ sparing $-\mathrm{NO_2}$, halo, and esters!`,
    trapScenario:
      String.raw`Q: Pick the exact reagent converting $4$-nitrobenzoic acid into $4$-nitrobenzyl alcohol in one pot. Answer: Diborane ($\mathrm{B_2H_6/ether}$) then $\mathrm{H_3O^+}$!`,
  },
  {
    id: 'tr-17-24',
    category: 'Soda-Lime vs Kolbe Electrolysis',
    severity: 'critical',
    title: String.raw`Swapping Soda-Lime ($-1\text{ C}$) vs Kolbe Electrolysis ($\mathrm{R-R}$) Products`,
    description:
      String.raw`Both decarboxylate sodium carboxylates $\mathrm{RCOONa}$, yet one shrinks the chain while the other doubles it.`,
    wrongAssumption:
      String.raw`Making ethane from sodium acetate + soda-lime, or making methane via Kolbe electrolysis.`,
    correctRule:
      String.raw`Soda-lime ($\mathrm{NaOH/CaO},\Delta$) replaces $-\mathrm{COONa}$ with $-\mathrm{H}$ (acetate $\to$ methane); Kolbe electrolysis doubles anode radicals ($\mathrm{2\,CH_3COO^- \to C_2H_6 + 2\,CO_2}$, cannot make methane!) while cathode generates $\mathrm{H_2 + OH^-}$.`,
    trapScenario:
      String.raw`Q: What happens to solution pH during Kolbe electrolysis of aq. sodium acetate? pH INCREASES (alkaline $\mathrm{OH^-}$ generated cleanly at cathode)!`,
  },
  {
    id: 'tr-17-25',
    category: 'HVZ & Benzoic Friedel-Crafts',
    severity: 'critical',
    title: String.raw`Attempting HVZ Without $\alpha$-H or Friedel-Crafts on Benzoic Acid`,
    description:
      String.raw`Two classic non-reactions tested explicitly in NCERT back-of-chapter problems.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{ClCH_2COOH}$ or $\mathrm{PhCH(Br)COOH}$ from HVZ on formic/benzoic acid, or methylating benzoic acid with $\mathrm{CH_3Cl/AlCl_3}$.`,
    correctRule:
      String.raw`HVZ ($\mathrm{X_2/trace\ Red\ P \to H_2O}$) strictly replaces an $\alpha$-H (hence fails on $\mathrm{HCOOH, PhCOOH, (CH_3)_3CCOOH}$). Benzoic acid directs bromination/nitration meta, YET completely fails Friedel-Crafts as $\mathrm{AlCl_3}$ locks onto $-\mathrm{COOH}$!`,
    trapScenario:
      String.raw`Q: Cleanly prepare $p$-bromobenzoic acid from toluene (NEVER try brominating benzoic acid directly $\to m$-isomer!): Brominate toluene first ($\mathrm{Br_2/Fe} \to p\text{-Br-toluene}$), THEN oxidise with $\mathrm{KMnO_4}$!`,
  },
];

// =========================================================================
// PART D: 20 WORKED NUMERICAL & PREDICTIVE BENCHMARKS
// =========================================================================

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'nt-17-01',
    title: String.raw`Isomeric Carbonyl Count ($\mathrm{C_5H_{10}O}$): Aldehydes vs Ketones & Stereoisomers`,
    module: String.raw`Mod 01: Isomer Counting`,
    given: String.raw`Molecular formula $\mathrm{C_5H_{10}O}$ ($\mathrm{IHD} = 1$, acyclic carbonyls only).`,
    formula: String.raw`\text{Total Structural Carbonyls} = N_{\text{aldehydes}\ (\mathrm{C_4-CHO})} + N_{\text{ketones}\ (\mathrm{C_5\ internal\ CO})}`,
    calculation: String.raw`\text{Aldehydes (4)}:\;\text{Pentanal},\;\text{2-Me-butanal (*)},\;\text{3-Me-butanal},\;\text{2,2-diMe-propanal};\quad \text{Ketones (3)}:\;\text{Pentan-2-one},\;\text{Pentan-3-one},\;\text{3-Me-butan-2-one}`,
    result: String.raw`$7$ structural carbonyl isomers ($4$ aldehydes + $3$ ketones); $8$ stereoisomers including $(d/l)$ $2$-methylbutanal`,
    unit: String.raw`\text{isomers}`,
    keyTakeaway:
      String.raw`Among the 4 aldehydes, only $2,2$-dimethylpropanal lacks $\alpha$-H (giving Cannizzaro!), and among the 3 ketones, only pentan-3-one fails Iodoform!`,
  },
  {
    id: 'nt-17-02',
    title: String.raw`Rosenmund Reduction Yield & HCl Gas Titration Stoichiometry`,
    module: String.raw`Mod 02: Rosenmund`,
    given: String.raw`$14.05\text{ g}$ benzoyl chloride ($\mathrm{C_6H_5COCl}$, $M = 140.5\text{ g/mol}$, $0.10\text{ mol}$) hydrogenated over $\mathrm{Pd-BaSO_4}$ poisoned with S at $85\%$ conversion.`,
    formula: String.raw`\mathrm{C_6H_5COCl + H_2} \xrightarrow{\mathrm{Pd-BaSO_4,\ S}} \mathrm{C_6H_5CHO + HCl\uparrow}`,
    calculation: String.raw`n_{\text{benzaldehyde}} = 0.10 \times 0.85 = 0.085\text{ mol};\quad m = 0.085 \times 106 = 9.01\text{ g};\quad n(\mathrm{HCl}) = 0.085\text{ mol}`,
    result: String.raw`$9.01\text{ g}$ benzaldehyde ($M = 106$) + $0.085\text{ mol}$ $\mathrm{HCl}$ gas ($1.904\text{ L}$ STP)`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Tracking liberated $\mathrm{HCl}$ gas by alkaline absorption gives live kinetic reaction-progress readout during industrial Rosenmund hydrogenation!`,
  },
  {
    id: 'nt-17-03',
    title: String.raw`DIBAL-H ($195\text{ K}$) Ester vs $\mathrm{LiAlH_4}$ Product Mass Comparison`,
    module: String.raw`Mod 02: DIBAL-H Selectivity`,
    given: String.raw`$12.8\text{ g}$ methyl hex-4-enoate ($\mathrm{CH_3CH=CHCH_2CH_2COOCH_3}$, $\mathrm{C_7H_{12}O_2}$, $M = 128\text{ g/mol}$, $0.10\text{ mol}$) treated with (A) $\mathrm{DIBAL-H/195\ K \to H_2O}$ vs (B) excess $\mathrm{LiAlH_4}$.`,
    formula: String.raw`\mathrm{A:\ Ester \to Aldehyde + CH_3OH};\qquad \mathrm{B:\ Ester \to 1^\circ\ Alcohol + CH_3OH}`,
    calculation: String.raw`\text{A}:\;0.10\text{ mol Hex-4-enal } (M=98) = 9.80\text{ g};\qquad \text{B}:\;0.10\text{ mol Hex-4-en-1-ol } (M=100) = 10.00\text{ g}`,
    result: String.raw`DIBAL-H yields $9.80\text{ g}$ aldehyde ($+3.2\text{ g MeOH}$); $\mathrm{LiAlH_4}$ yields $10.00\text{ g}$ $1^\circ$ alcohol ($+3.2\text{ g MeOH}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Both keep the isolated internal $\mathrm{C=C}$ double bond intact, differing solely by $2\text{ H}$ ($+2\text{ g/mol}$) at the carbonyl stop!`,
  },
  {
    id: 'nt-17-04',
    title: String.raw`Dialkylcadmium ($\mathrm{R_2Cd}$) Acylation Stoichiometry vs Grignard Over-Addition`,
    module: String.raw`Mod 02: Dialkylcadmium`,
    given: String.raw`From $0.40\text{ mol}$ $\mathrm{CH_3MgBr}$ + excess $\mathrm{CdCl_2}$, form $\mathrm{(CH_3)_2Cd}$ and react completely with excess benzoyl chloride ($\mathrm{PhCOCl}$, $M = 140.5\text{ g/mol}$).`,
    formula: String.raw`2\,\mathrm{CH_3MgBr + CdCl_2 \to (CH_3)_2Cd};\qquad (CH_3)_2\mathrm{Cd} + 2\,\mathrm{PhCOCl} \to 2\,\mathrm{PhCOCH_3 + CdCl_2}`,
    calculation: String.raw`n(\mathrm{Me_2Cd}) = \frac{0.40}{2} = 0.20\text{ mol};\quad n(\mathrm{PhCOCH_3}) = 2 \times 0.20 = 0.40\text{ mol};\quad m = 0.40 \times 120 = 48.0\text{ g}`,
    result: String.raw`$48.0\text{ g}$ acetophenone ($\mathrm{PhCOCH_3}$, $1:1$ per original $\mathrm{CH_3MgBr}$ transfer!)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Because BOTH methyl groups on $\mathrm{R_2Cd}$ react with $2\text{ mol}$ acyl chloride, overall stoichiometry preserves $100\%$ alkyl transfer to pure ketone without $3^\circ$-alcohol loss.`,
  },
  {
    id: 'nt-17-05',
    title: String.raw`Ammonia Derivative ($\mathrm{NH_2-Z}$) Optimal pH Calculation: Protonation Balance`,
    module: String.raw`Mod 03: Optimal pH 3.5`,
    given: String.raw`Hydroxylamine ($\mathrm{NH_2OH}$, $\mathrm{p}K_a$ of $\mathrm{^+NH_3OH} = 6.0$) reacts with propanone across $\mathrm{pH}\ 1.0$, $3.5$, and $7.0$. Compute fraction of free unprotonated nucleophile $\mathrm{NH_2OH}$.`,
    formula: String.raw`f_{\text{free}} = \frac{1}{1 + 10^{\mathrm{p}K_a - \mathrm{pH}}}`,
    calculation: String.raw`f(\text{pH } 1.0) = \frac{1}{1+10^5} \approx 10^{-5};\qquad f(\text{pH } 3.5) = \frac{1}{1+10^{2.5}} \approx 0.315\%;\qquad f(\text{pH } 7.0) \approx 91\%\text{ (too little }\mathrm{H^+}\text{ for dehydration)}`,
    result: String.raw`Free nucleophile plunges to $0.001\%$ at $\mathrm{pH}\ 1$, stays usable ($0.32\%$) alongside acid activation at peak $\mathrm{pH}\ 3.5$, and dehydration stalls at $\mathrm{pH}\ 7$`,
    unit: String.raw`\text{fraction / \%}`,
    keyTakeaway:
      String.raw`Even at optimal $\mathrm{pH}\ 3.5$, enough free nucleophilic $\mathrm{NH_2OH}$ collides cleanly with protonated $\mathrm{R_2C=OH^+}$ because acid-base equilibrium constantly replenishes consumed amine.`,
  },
  {
    id: 'nt-17-06',
    title: String.raw`2,4-DNP Hydrazone Gravimetric Assay & Carbonyl Molar Mass Determination`,
    module: String.raw`Mod 03: 2,4-DNP Identification`,
    given: String.raw`$2.90\text{ g}$ of a neutral carbonyl compound ($\mathrm{R_2C=O}$) reacts quantitatively with Brady's 2,4-DNP ($M = 198\text{ g/mol}$) yielding $11.90\text{ g}$ orange hydrazone precipitate ($\mathrm{R_2C=NNHC_6H_3(NO_2)_2}$).`,
    formula: String.raw`M_{\text{hydrazone}} = M_{\text{carbonyl}} + M_{2,4\text{-DNP}} - M_{\mathrm{H_2O}} = M_{\text{carbonyl}} + 180`,
    calculation: String.raw`\frac{2.90}{M_c} = \frac{11.90}{M_c + 180} \implies 11.90 M_c = 2.90 M_c + 522 \implies 9.00 M_c = 522 \implies M_c = 58.0\text{ g/mol}`,
    result: String.raw`$M_c = 58.0\text{ g/mol}$ ($\mathrm{C_3H_6O}$: either Propanal or Acetone -- test Tollens/Iodoform to finish!)`,
    unit: String.raw`\text{g/mol}`,
    keyTakeaway:
      String.raw`Condensing with $2,4$-DNP adds a fixed $+180\text{ g/mol}$ derivative mass ($198 - 18$), letting gravimetry pin down unknown carbonyl molar mass instantly.`,
  },
  {
    id: 'nt-17-07',
    title: String.raw`Quantitative Tollens Silver Mirror Mass from Ethanal & Formaldehyde`,
    module: String.raw`Mod 04: Tollens Assay`,
    given: String.raw`$2.20\text{ g}$ ethanal ($M = 44\text{ g/mol}$, $0.050\text{ mol}$) + $1.50\text{ g}$ methanal ($M = 30\text{ g/mol}$, $0.050\text{ mol}$) heated completely with excess Tollens' reagent ($M_{\mathrm{Ag}} = 108\text{ g/mol}$).`,
    formula: String.raw`\mathrm{RCHO} + 2\,[\mathrm{Ag(NH_3)_2}]^+ \longrightarrow 2\,\mathrm{Ag}\downarrow;\qquad (\text{Note }\mathrm{HCHO}\text{ oxidises to formate or } \mathrm{CO_3^{2-}}\text{ if extreme excess } \mathrm{Ag^+})`,
    calculation: String.raw`\text{Standard stoichiometric base}:\; n_{\mathrm{Ag}} = 2\times(0.050 + 0.050) = 0.20\text{ mol};\quad m_{\mathrm{Ag}} = 0.20 \times 108 = 21.6\text{ g}\;(\text{note excess }\mathrm{Ag^+}\text{ can push formate }\to 4\,\mathrm{Ag}/\mathrm{HCHO})`,
    result: String.raw`$21.6\text{ g}$ metallic silver ($2\ \mathrm{Ag}$ per $-\mathrm{CHO}$; up to $32.4\text{ g}$ if excess Tollens further oxidises generated formate!)`,
    unit: String.raw`\text{g Ag}`,
    keyTakeaway:
      String.raw`Each mole of ordinary $-\mathrm{CHO}$ reduces exactly $2\text{ mol}$ $\mathrm{Ag^+}$ ($216\text{ g Ag}$), while formaldehyde can continue from $\mathrm{HCOO^-}$ to carbonate reducing $4\ \mathrm{Ag^+}$ on extended heating.`,
  },
  {
    id: 'nt-17-08',
    title: String.raw`Iodoform Mass Output & NaOH Budget: Acetone vs Ethanol`,
    module: String.raw`Mod 04: Iodoform Stoichiometry`,
    given: String.raw`Treat $0.050\text{ mol}$ propanone (Acetone, Flask A) and $0.050\text{ mol}$ ethanol (Flask B) separately with excess $\mathrm{I_2}$ and $\mathrm{NaOH}$ ($M_{\mathrm{CHI_3}} = 394\text{ g/mol}$).`,
    formula: String.raw`\text{A}:\;3\mathrm{I_2}+4\mathrm{NaOH};\qquad \text{B}:\;4\mathrm{I_2}+6\mathrm{NaOH} \longrightarrow \mathrm{CHI_3\downarrow + HCOONa}`,
    calculation: String.raw`m(\mathrm{CHI_3}) = 0.050 \times 394 = 19.7\text{ g each};\quad n_{\mathrm{I_2}}(\text{A}) = 0.15\text{ mol vs } n_{\mathrm{I_2}}(\text{B}) = 0.20\text{ mol};\quad n_{\mathrm{NaOH}} = 0.20\text{ vs } 0.30\text{ mol}`,
    result: String.raw`Both yield $19.7\text{ g}$ yellow $\mathrm{CHI_3}$, yet ethanol demands $0.20\text{ mol }\mathrm{I_2} + 0.30\text{ mol }\mathrm{NaOH}$ ($+1\ \mathrm{I_2} + 2\ \mathrm{NaOH}$ over acetone!)`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Notice why ethanol requires $4\ \mathrm{I_2}$ and $6\ \mathrm{NaOH}$: $1\ \mathrm{I_2} + 2\ \mathrm{NaOH}$ goes first into oxidising $\mathrm{EtOH \to CH_3CHO}$ before the classic $3\ \mathrm{I_2} + 4\ \mathrm{NaOH}$ haloform steps!`,
  },
  {
    id: 'nt-17-09',
    title: String.raw`Four-Component Unknown Carbonyl Differentiation ($\mathrm{C_3H_6O}$ & $\mathrm{C_7H_6O}$ Logic)`,
    module: String.raw`Mod 04: Analytical Matrix`,
    given: String.raw`Four bottles contain: W (Propanal), X (Benzaldehyde), Y (Propanone), Z (Pentan-3-one). Run sequential tests: $2,4$-DNP, Tollens', Fehling's, and Iodoform.`,
    formula: String.raw`\text{2,4-DNP (all 4)} \to \text{Tollens (W, X)} \to \text{Fehling (W only)} \to \text{Iodoform (Y only)}`,
    calculation: String.raw`\mathrm{W}:\;(+,+,+,-);\quad \mathrm{X}:\;(+,+,-,-);\quad \mathrm{Y}:\;(+,-,-,+);\quad \mathrm{Z}:\;(+,-,-,-)`,
    result: String.raw`Unique 4-bit fingerprints isolate all four: W = Propanal, X = Benzaldehyde, Y = Propanone, Z = Pentan-3-one`,
    unit: String.raw`\text{signatures}`,
    keyTakeaway:
      String.raw`Notice $2,4$-DNP proves presence of carbonyl, Tollens' + Fehling's divide aliphatic vs aromatic aldehydes, and Iodoform splits methyl ketones from non-methyl ketones.`,
  },
  {
    id: 'nt-17-10',
    title: String.raw`Clemmensen vs Wolff-Kishner Product Verification on Bifunctional Ketones`,
    module: String.raw`Mod 04: Chemoselective Deoxygenation`,
    given: String.raw`Take $0.10\text{ mol}$ of (A) ethyl $4$-oxopentanoate ($\mathrm{CH_3COCH_2CH_2COOC_2H_5}$, $M = 144$) with Clemmensen vs (B) $4$-hydroxybutan-$2$-one ($M = 88$) with Wolff-Kishner at $90\%$ yield.`,
    formula: String.raw`\mathrm{M_{\text{alkane}}} = M_{\text{ketone}} - 14\text{ g/mol}\;\;(-\mathrm{O} + 2\,\mathrm{H} = -16+2 = -14)`,
    calculation: String.raw`\text{A (Clemmensen)}:\; 0.09 \times (144-14) = 11.7\text{ g ethyl pentanoate};\qquad \text{B (Wolff-Kishner)}:\; 0.09 \times (88-14) = 6.66\text{ g butan-1-ol}`,
    result: String.raw`A gives $11.7\text{ g}$ ethyl pentanoate (ester kept); B gives $6.66\text{ g}$ butan-1-ol (alcohol kept)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Clean $\mathrm{C=O \to CH_2}$ deoxygenation always trims molar mass by strictly $14\text{ g/mol}$ ($-16\text{ O} + 2\text{ H}$); picking the right medium keeps spectators intact.`,
  },
  {
    id: 'nt-17-11',
    title: String.raw`Self-Aldol vs Cross-Aldol Mass Balance & Enone Product Identification`,
    module: String.raw`Mod 05: Aldol Condensation`,
    given: String.raw`$8.80\text{ g}$ ethanal ($\mathrm{CH_3CHO}$, $M = 44\text{ g/mol}$, $0.20\text{ mol}$) refluxed cleanly with dilute $\mathrm{NaOH}$ yielding But-2-enal ($\mathrm{C_4H_6O}$, $M = 70\text{ g/mol}$) at $80\%$ yield.`,
    formula: String.raw`2\,\mathrm{CH_3CHO} \longrightarrow \mathrm{CH_3CH=CHCHO + H_2O}`,
    calculation: String.raw`n_{\text{crotonaldehyde}} = \frac{0.20}{2}\times 0.80 = 0.080\text{ mol};\quad m = 0.080 \times 70 = 5.60\text{ g}\;(+ 1.44\text{ g eliminated }\mathrm{H_2O})`,
    result: String.raw`$5.60\text{ g}$ but-2-enal (crotonaldehyde) + $1.44\text{ g}$ eliminated $\mathrm{H_2O}$`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Confirm carbon/mass conservation: $2 \times 44 = 88\text{ g/mol} \to 70 + 18 = 88\text{ g/mol}$; always remember 2 moles aldehyde construct 1 mole dehydrated enone!`,
  },
  {
    id: 'nt-17-12',
    title: String.raw`Intramolecular Aldol Ring Size Selection: Heptane-2,6-dione ($1,5$-Diketone)`,
    module: String.raw`Mod 05: Intramolecular Aldol`,
    given: String.raw`Treat $1.0\text{ mol}$ heptane-2,6-dione ($\mathrm{CH_3COCH_2CH_2CH_2COCH_3}$) with dilute $\mathrm{NaOH}$, then heat gently.`,
    formula: String.raw`\text{Option A: }\mathrm{C1}\text{-enolate}\to\mathrm{C6}\;(6\text{-ring});\qquad \text{Option B: }\mathrm{C3}\text{-enolate}\to\mathrm{C6}\;(4\text{-ring})`,
    calculation: String.raw`\text{6-membered ring beats strained 4-ring}\implies \text{3-methylcyclohex-2-en-1-one}\;(M=110\text{ g/mol})`,
    result: String.raw`Exclusively 3-methylcyclohex-2-en-1-one (stable 6-membered conjugated enone ring; 0\% 4-ring!)`,
    unit: String.raw`\text{6-ring major}`,
    keyTakeaway:
      String.raw`Always draw ALL possible $\alpha$-enolates in dicarbonyls and pick the one closing an unstrained 5- or 6-membered enone ring cleanly!`,
  },
  {
    id: 'nt-17-13',
    title: String.raw`Cannizzaro & Cross-Cannizzaro Molar Balance ($\mathrm{HCHO + PhCHO}$)`,
    module: String.raw`Mod 05: Cross-Cannizzaro`,
    given: String.raw`$10.6\text{ g}$ benzaldehyde ($M = 106\text{ g/mol}$, $0.10\text{ mol}$) + $3.00\text{ g}$ methanal ($0.10\text{ mol}$) heated in $50\%$ aqueous $\mathrm{KOH}$ ($90\%$ yield).`,
    formula: String.raw`\mathrm{PhCHO + HCHO + KOH \longrightarrow PhCH_2OH + HCOOK}`,
    calculation: String.raw`n = 0.10 \times 0.90 = 0.090\text{ mol};\quad m(\mathrm{PhCH_2OH}) = 0.090 \times 108 = 9.72\text{ g};\quad m(\mathrm{HCOOK}) = 0.090 \times 84 = 7.56\text{ g}`,
    result: String.raw`$9.72\text{ g}$ benzyl alcohol (ether-soluble) + $7.56\text{ g}$ potassium formate (aqueous-soluble)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Compare with self-Cannizzaro of $0.10\text{ mol}$ $\mathrm{PhCHO}$ alone (gives only $0.05\text{ mol}$ alcohol!): adding cheap $\mathrm{HCHO}$ as sacrificial hydride source doubles benzyl alcohol yield cleanly!`,
  },
  {
    id: 'nt-17-14',
    title: String.raw`Cyclic Dimer Association & Freezing Point Depression of Benzoic Acid in Benzene`,
    module: String.raw`Mod 06: Dimer Colligative Bridge`,
    given: String.raw`$2.44\text{ g}$ benzoic acid ($M_{\text{true}} = 122\text{ g/mol}$, $0.020\text{ mol}$) in $100\text{ g}$ ($0.100\text{ kg}$) benzene ($K_f = 5.12\text{ K kg mol}^{-1}$); $90\%$ dimerisation ($\alpha = 0.90$).`,
    formula: String.raw`i = 1 - \frac{\alpha}{2};\qquad \Delta T_f = i\,K_f\,m`,
    calculation: String.raw`i = 1 - \frac{0.90}{2} = 0.55;\quad m = \frac{0.020}{0.100} = 0.20\text{ molal};\quad \Delta T_f = 0.55 \times 5.12 \times 0.20 = 0.563\text{ K}`,
    result: String.raw`$i = 0.55$ giving $\Delta T_f = 0.563\text{ K}$ ($M_{\text{obs}} = 122/0.55 = 221.8\text{ g/mol}$, nearly doubled!)`,
    unit: String.raw`\text{K / g/mol}`,
    keyTakeaway:
      String.raw`Remember $i = 1 - \alpha/2$ for dimerising carboxylic acids in benzene/cyclohexane vs $i = 1 + \alpha$ in dissociating water!`,
  },
  {
    id: 'nt-17-15',
    title: String.raw`Carboxylic $\mathrm{p}K_a$ Equilibrium $[\mathrm{H^+}]$ & $\mathrm{K_a}$ Ratio Calculation`,
    module: String.raw`Mod 06: Substituent Acidity`,
    given: String.raw`Compare $0.10\text{ M}$ aqueous Formic acid ($\mathrm{p}K_a = 3.75$) vs $0.10\text{ M}$ Acetic acid ($\mathrm{p}K_a = 4.76$) at $298\text{ K}$.`,
    formula: String.raw`\frac{K_a(\mathrm{HCOOH})}{K_a(\mathrm{AcOH})} = 10^{\Delta\mathrm{p}K_a};\qquad \mathrm{pH} \approx \frac{1}{2}(\mathrm{p}K_a - \log C)`,
    calculation: String.raw`\frac{K_{a1}}{K_{a2}} = 10^{4.76 - 3.75} = 10^{1.01} \approx 10.2\times;\quad \mathrm{pH}_{\mathrm{HCOOH}} = \frac{3.75+1}{2} = 2.38\;\text{vs}\;\mathrm{pH}_{\mathrm{AcOH}} = 2.88`,
    result: String.raw`Formic acid has $10.2\times$ larger $K_a$ ($3.2\times$ higher $[\mathrm{H^+}]$), giving $\mathrm{pH}\ 2.38$ vs $2.88$`,
    unit: String.raw`\text{ratio / pH}`,
    keyTakeaway:
      String.raw`Even without halogen atoms, removing one $+I$ methyl group ($\mathrm{CH_3COOH \to HCOOH}$) increases acid $K_a$ tenfold!`,
  },
  {
    id: 'nt-17-16',
    title: String.raw`Alkylbenzene Side-Chain Oxidation Stoichiometry ($\mathrm{KMnO_4}$ Yield on Ethylbenzene)`,
    module: String.raw`Mod 06: Benzylic Cleavage`,
    given: String.raw`$21.2\text{ g}$ ethylbenzene ($M = 106\text{ g/mol}$, $0.20\text{ mol}$) vs $26.8\text{ g}$ $t$-butylbenzene ($0.20\text{ mol}$) boiled with excess alkaline $\mathrm{KMnO_4}$, then $\mathrm{H_3O^+}$ ($90\%$ conversion on active substrate).`,
    formula: String.raw`\mathrm{PhCH_2CH_3} \xrightarrow[\mathrm{H_3O^+}]{\mathrm{KMnO_4/\Delta}} \mathrm{PhCOOH + CO_2};\qquad \mathrm{PhC(CH_3)_3} \to \text{0 g acid}`,
    calculation: String.raw`m(\mathrm{PhCOOH})_{\text{from EtPh}} = 0.20 \times 0.90 \times 122 = 21.96\text{ g};\quad m_{\text{from }t\text{-BuPh}} = 0\text{ g}`,
    result: String.raw`Ethylbenzene delivers $21.96\text{ g}$ benzoic acid ($M = 122$); $t$-butylbenzene yields $0\text{ g}$!`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Always inspect the benzylic C-1 hydrogen count BEFORE running formula weights: missing $\alpha$-H turns a whole 1-step side-chain oxidation to $0\%$ yield!`,
  },
  {
    id: 'nt-17-17',
    title: String.raw`Three-Component Mixture Separation + $\mathrm{NaH^{14}CO_3}$ Gas Effervescence Yield`,
    module: String.raw`Mod 07: Bicarbonate Extraction`,
    given: String.raw`An ether solution contains $6.10\text{ g}$ benzoic acid ($0.050\text{ mol}$), $4.70\text{ g}$ phenol ($0.050\text{ mol}$), and $5.30\text{ g}$ benzaldehyde ($0.050\text{ mol}$). Extract sequentially with excess aq. $\mathrm{NaHCO_3}$, then excess aq. $\mathrm{NaOH}$.`,
    formula: String.raw`\mathrm{PhCOOH + NaHCO_3 \to PhCOONa + H_2O + CO_2\uparrow}`,
    calculation: String.raw`n(\mathrm{CO_2\ from\ NaHCO_3}) = 0.050\text{ mol}\;(1.12\text{ L STP});\quad \text{Layer 1: }6.10\text{ g }\mathrm{PhCOOH};\quad \text{Layer 2 (}\mathrm{NaOH}\text{): }4.70\text{ g }\mathrm{PhOH};\quad \text{Ether: }\mathrm{PhCHO}`,
    result: String.raw`$\mathrm{NaHCO_3}$ evolves $1.12\text{ L}$ $\mathrm{CO_2}$ recovering $6.10\text{ g}$ benzoic acid; $\mathrm{NaOH}$ separates $4.70\text{ g}$ phenol; ether retains $5.30\text{ g}$ benzaldehyde`,
    unit: String.raw`\text{L / g}`,
    keyTakeaway:
      String.raw`Memorise this classical organic separation funnel order: $\mathrm{NaHCO_3}$ (pulls $\mathrm{RCOOH}$ first) $\to$ $\mathrm{NaOH}$ (pulls $\mathrm{ArOH}$ second) $\to$ $\mathrm{NaHSO_3}$ / evaporation (isolates $\mathrm{PhCHO}$)!`,
  },
  {
    id: 'nt-17-18',
    title: String.raw`Selective $\mathrm{B_2H_6}$ Reduction of $4$-Nitrobenzoic Acid vs $\mathrm{LiAlH_4}$`,
    module: String.raw`Mod 07: Diborane Chemoselectivity`,
    given: String.raw`$16.7\text{ g}$ $4$-nitrobenzoic acid ($M = 167\text{ g/mol}$, $0.10\text{ mol}$) reduced completely by $\mathrm{B_2H_6 / ether}$ then $\mathrm{H_3O^+}$ ($90\%$ isolated yield) to $4$-nitrobenzyl alcohol ($M = 153\text{ g/mol}$).`,
    formula: String.raw`3\,\mathrm{ArCOOH + B_2H_6} \longrightarrow \text{triacylborate} \xrightarrow{\mathrm{H_3O^+}} 3\,\mathrm{ArCH_2OH}`,
    calculation: String.raw`\Delta M_{\mathrm{-COOH \to -CH_2OH}} = -14\text{ g/mol}\;(167 \to 153);\quad m = 0.10 \times 0.90 \times 153 = 13.77\text{ g}`,
    result: String.raw`$13.77\text{ g}$ $4$-nitrobenzyl alcohol (leaving the $-\mathrm{NO_2}$ substituent $100\%$ intact!)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Replacing $-\mathrm{COOH}$ ($45\text{ g/mol}$) with $-\mathrm{CH_2OH}$ ($31\text{ g/mol}$) always changes molecular weight by $-14\text{ g/mol}$, and only $\mathrm{B_2H_6}$ leaves $-\mathrm{NO_2}$ unharmed.`,
  },
  {
    id: 'nt-17-19',
    title: String.raw`Soda-Lime vs Kolbe Electrolysis Gas & Alkane Balance on Sodium Propanoate`,
    module: String.raw`Mod 07: Decarboxylation`,
    given: String.raw`Compare $0.20\text{ mol}$ sodium propanoate ($\mathrm{C_2H_5COONa}$, $M = 96\text{ g/mol}$): (A) heated with Soda-lime ($\mathrm{NaOH/CaO}$); (B) electrolysed quantitatively via Kolbe ($100\%$).`,
    formula: String.raw`\mathrm{A:\ C_2H_5COONa \to C_2H_6 + Na_2CO_3};\qquad \mathrm{B:\ 2\,C_2H_5COO^- + 2\,H_2O \to C_4H_{10} + 2\,CO_2\uparrow + H_2\uparrow + 2\,OH^-}`,
    calculation: String.raw`\text{A}:\;0.20\text{ mol }(6.0\text{ g})\;\mathrm{C_2H_6};\qquad \text{B (Anode)}:\;0.10\text{ mol }(5.8\text{ g})\;\mathrm{C_4H_{10}} + 0.20\text{ mol }\mathrm{CO_2};\quad \text{(Cathode)}:\;0.10\text{ mol }\mathrm{H_2}`,
    result: String.raw`Soda-lime makes $6.0\text{ g}$ ethane ($0$ gas $\mathrm{CO_2}$); Kolbe makes $5.8\text{ g}$ $n$-butane + $0.30\text{ mol}$ total anode/cathode gases ($6.72\text{ L}$ STP)!`,
    unit: String.raw`\text{g / L}`,
    keyTakeaway:
      String.raw`Total STP gas produced per mole of sodium carboxylate in Kolbe electrolysis is $1.5\text{ mol}$ gas ($0.5\ \mathrm{R-R}$ if volatile + $1.0\ \mathrm{CO_2}$ at anode + $0.5\ \mathrm{H_2}$ at cathode)!`,
  },
  {
    id: 'nt-17-20',
    title: String.raw`HVZ + Excess Ammonia Synthesis of DL-Alanine from Propanoic Acid`,
    module: String.raw`Mod 07: HVZ Amino Acid`,
    given: String.raw`$7.40\text{ g}$ propanoic acid ($M = 74\text{ g/mol}$, $0.10\text{ mol}$) reacts via: (1) $\mathrm{Br_2 / trace\ Red\ P}$, $\mathrm{H_2O}$ ($85\%$); (2) excess $\mathrm{NH_3}$ ($80\%$) to DL-Alanine ($\mathrm{CH_3CH(NH_2)COOH}$, $M = 89\text{ g/mol}$).`,
    formula: String.raw`\mathrm{CH_3CH_2COOH} \xrightarrow{\mathrm{Br_2/Red\ P,\ H_2O}} \mathrm{CH_3CH(Br)COOH} \xrightarrow{\text{excess }\mathrm{NH_3}} \mathrm{CH_3CH(NH_2)COOH}`,
    calculation: String.raw`n_{\text{alanine}} = 0.10 \times 0.85 \times 0.80 = 0.068\text{ mol};\qquad m = 0.068 \times 89 = 6.05\text{ g}`,
    result: String.raw`$6.05\text{ g}$ racemic $(d/l)$ 2-aminopropanoic acid (Alanine)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`HVZ installs $\mathrm{Cl/Br}$ cleanly ONLY at the $\alpha$-carbon, creating the chiral centre that unlocks textbook synthesis of racemic $\alpha$-amino and $\alpha$-hydroxy acids!`,
  },
];

// =========================================================================
// PART E: QUICK JUMP SEARCH CHIPS (30 CHIPS)
// =========================================================================

export const SEARCH_CHIPS: string[] = [
  'Carbonyl Dipole',
  'Crotonaldehyde',
  'Formalin',
  'Boiling Point',
  'Rosenmund',
  'DIBAL-H',
  'Etard',
  'Gattermann-Koch',
  'Dialkylcadmium',
  'p-Nitrobenzaldehyde',
  'Cyanohydrin',
  'NaHSO3',
  'Acetal Protection',
  'pH 3.5',
  'Semicarbazide',
  'Clemmensen vs Wolff',
  'Tollens',
  'Fehling',
  'Ethanal',
  'Iodoform',
  'Aldol',
  'Cross-Aldol',
  'Cannizzaro',
  'Cross-Cannizzaro',
  'O-M-S-G-A',
  'Cyclic Dimer',
  'Ortho Effect',
  'Diborane B2H6',
  'Soda-Lime vs Kolbe',
  'HVZ Reaction',
];
