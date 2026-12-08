// =======================================================================
// IISER SmartPrep -- Alcohols, Phenols, and Ethers (Ch 16)
// Premium Formula Vault Data Repository
// Chemistry . NCERT Class 12 Unit 7 (Ch 11/16) . IISER IAT / JEE Advanced Syllabus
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
    title: 'Classification, Nomenclature, Group Geometry & Hydrogen Bonding',
    shortTitle: 'Struct & Naming',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Alcohol & Phenol Syntheses: Hydroboration, Reductions, Grignards & Cumene',
    shortTitle: 'Preps & Cumene',
    cardCount: 5,
    icon: 'Flame',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Bronsted Acidity (pKa), Phenoxide Resonance & o-Nitrophenol Volatility',
    shortTitle: 'Acidity & pKa',
    cardCount: 5,
    icon: 'Scale',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Alcohol Discrimination: Esterification, Lucas, Dehydration, PCC & Cu/573 K',
    shortTitle: 'Alcohol Reactions',
    cardCount: 5,
    icon: 'Zap',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Phenol Named Reactions: Kolbe, Reimer-Tiemann, Bromination & Quinones',
    shortTitle: 'Phenol Reactions',
    cardCount: 5,
    icon: 'GitBranch',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Ethers (Williamson SN2 & Physical Trends) + Commercial MeOH / EtOH',
    shortTitle: 'Williamson & MeOH',
    cardCount: 5,
    icon: 'Shield',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Hot Concentrated HI Ether Cleavage Triad & Anisole Electrophilic Substitution',
    shortTitle: 'Ether HI & Anisole',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: CLASSIFICATION, NOMENCLATURE, GEOMETRY & H-BONDING
  // =====================================================================
  {
    id: 'alc-01',
    chapterId: 16,
    moduleId: 1,
    category: 'Classification',
    title: String.raw`Aliphatic ($sp^3$) Alcohols, Allylic/Benzylic vs Phenols ($sp^2$ Ar-OH)`,
    latex: String.raw`\underbrace{\mathrm{R-OH},\;\mathrm{C=C-CH_2OH},\;\mathrm{Ph-CH_2OH}}_{\text{True Alcohols }(sp^3\text{ C--O})}\qquad vs\qquad \underbrace{\mathrm{C_6H_5-OH},\;o\text{-}\mathrm{CH_3C_6H_4OH}}_{\text{Phenols }(sp^2\text{ C--O, }\mathrm{p}K_a\approx 10)}`,
    description:
      String.raw`True alcohols attach $-\mathrm{OH}$ to an $sp^3$ carbon (even in benzyl alcohol $\mathrm{PhCH_2OH}$), whereas phenols attach $-\mathrm{OH}$ directly onto an aromatic $sp^2$ ring carbon (including cresols $\mathrm{CH_3C_6H_4OH}$), creating drastically higher acidity and $+R$ ring activation.`,
    variables: [
      { symbol: String.raw`1^\circ, 2^\circ, 3^\circ\text{ alc}`, meaning: String.raw`Count of carbons directly attached to the $\mathrm{C-OH}$ carbon`, unit: String.raw`sp^3\text{ C}` },
      { symbol: String.raw`\mathrm{PhCH_2OH}`, meaning: String.raw`Benzyl alcohol: $1^\circ$ benzylic alcohol (neutral, fails $\mathrm{NaOH}/\mathrm{FeCl_3}$)`, unit: String.raw`\text{Alcohol}` },
      { symbol: String.raw`\mathrm{CH_3C_6H_4OH}`, meaning: String.raw`$o/m/p$-Cresol: true phenol (dissolves in $\mathrm{NaOH}$, violet with $\mathrm{FeCl_3}$)`, unit: String.raw`\text{Phenol}` },
    ],
    validity: [
      String.raw`Vinylic alcohols ($\mathrm{CH_2=CH-OH}$) rapidly tautomerise to carbonyls ($\mathrm{CH_3CHO}$).`,
      String.raw`Carboxylic acids, esters, and alcohols are separated cleanly by solubility across water, $\mathrm{NaOH}$, and $\mathrm{NaHCO_3}$.`,
    ],
    examApplication:
      String.raw`Distinguishing benzyl alcohol from $o$-cresol chemically ($\mathrm{NaOH}$ or neutral $\mathrm{FeCl_3}$), or identifying $2^\circ$ allylic cyclohex-2-en-1-ol.`,
    iiserTips:
      String.raw`Isomeric $\mathrm{C_7H_8O}$ gives five aromatic structural isomers: $o/m/p$-cresol ($3$ phenols), benzyl alcohol ($1$ alcohol), and anisole ($1$ ether)!`,
    commonTrap:
      String.raw`Calling benzyl alcohol a phenol just because it contains a benzene ring, or calling $p$-cresol an aromatic alcohol.`,
    crossRefs: ['alc-02', 'alc-12', 'alc-14'],
    isHighYield: true,
  },
  {
    id: 'alc-02',
    chapterId: 16,
    moduleId: 1,
    category: 'Nomenclature',
    title: String.raw`Polyhydric Phenols (Catechol, Resorcinol, Quinol) & Glycerol / Glycol`,
    latex: String.raw`1,2\text{-Benzenediol (Catechol)};\qquad 1,3\text{-Benzenediol (Resorcinol)};\qquad 1,4\text{-Benzenediol (Hydroquinone / Quinol)}`,
    description:
      String.raw`Dihydric phenols follow alphabetical trivial progression C-R-H around the benzene ring (Catechol $1,2$; Resorcinol $1,3$; Hydroquinone $1,4$), while aliphatic diols and triols like ethylene glycol ($\mathrm{HOCH_2CH_2OH}$) and glycerol ($\mathrm{HOCH_2CH(OH)CH_2OH}$) retain final -e before -diol/-triol.`,
    variables: [
      { symbol: String.raw`\text{Glycol}`, meaning: String.raw`Ethane-1,2-diol (antifreeze; higher viscosity/bp than ethanol)`, unit: String.raw`\text{Dihydric}` },
      { symbol: String.raw`\text{Glycerol}`, meaning: String.raw`Propane-1,2,3-triol (hydrogen-bonded viscous liquid)`, unit: String.raw`\text{Trihydric}` },
      { symbol: String.raw`\text{Catechol } (1,2)`, meaning: String.raw`Exhibits strong intramolecular H-bonding lowering volatility gap`, unit: String.raw`\mathrm{C_6H_6O_2}` },
    ],
    validity: [
      String.raw`Because diol / triol begins with a consonant, IUPAC retains the trailing -e of the alkane root: ethane-1,2-diol, NOT ethan-1,2-diol.`,
      String.raw`In unsaturated alcohols (e.g. prop-2-en-1-ol), the $-\mathrm{OH}$ suffix outranks $\mathrm{C=C}$ and takes C-1.`,
    ],
    examApplication:
      String.raw`Matching trivial names (quinol, resorcinol, cresol, picric acid) to IUPAC structures and ordering glycerol $>$ glycol $>$ ethanol by boiling point/viscosity.`,
    iiserTips:
      String.raw`Mnemonic for 1,2 / 1,3 / 1,4 dihydroxybenzenes: alphabet order Catechol ($1,2$) $\to$ Resorcinol ($1,3$) $\to$ Quinol ($1,4$).`,
    commonTrap:
      String.raw`Swapping 1,3-resorcinol with 1,2-catechol, or numbering allyl alcohol $\mathrm{CH_2=CHCH_2OH}$ from the alkene end as prop-1-en-3-ol.`,
    crossRefs: ['alc-01', 'alc-03', 'alc-05'],
    isHighYield: false,
  },
  {
    id: 'alc-03',
    chapterId: 16,
    moduleId: 1,
    category: 'Nomenclature',
    title: String.raw`Ether Classification (Simple vs Mixed) & IUPAC Alkoxyalkane Naming`,
    latex: String.raw`\underbrace{\mathrm{R-O-R}}_{\text{Simple / Symmetrical}}\quad vs\quad \underbrace{\mathrm{R-O-R'}}_{\text{Mixed } (R \neq R')};\qquad \mathrm{IUPAC}:\;\text{Shorter }\mathrm{R'O}\text{- prefix} + \text{Longer Parent Alkane}`,
    description:
      String.raw`Ethers contain an $sp^3$ oxygen bridging two hydrocarbyl groups. Symmetrical ethers carry identical groups ($\mathrm{C_2H_5OC_2H_5}$), whereas unsymmetrical (mixed) ethers put the -oxy prefix strictly on the SHORTER alkyl group attached to the longer parent chain.`,
    variables: [
      { symbol: String.raw`\mathrm{CH_3OC_3H_7}`, meaning: String.raw`1-Methoxypropane (NEVER 1-propoxymethane)`, unit: String.raw`\text{IUPAC}` },
      { symbol: String.raw`\mathrm{C_6H_5OCH_3}`, meaning: String.raw`Methoxybenzene (trivial: Anisole)`, unit: String.raw`\text{Aryl-alkyl}` },
      { symbol: String.raw`\mathrm{C_6H_5OC_2H_5}`, meaning: String.raw`Ethoxybenzene (trivial: Phenetole)`, unit: String.raw`\text{Aryl-alkyl}` },
    ],
    validity: [
      String.raw`Alcohols and ethers with the same saturated carbon count ($\mathrm{C_nH_{2n+2}O}$) are functional isomers (e.g. ethanol and methoxymethane).`,
      String.raw`When $\mathrm{-OH}$ is present alongside $\mathrm{-OR}$, hydroxyl wins suffix priority (2-methoxyethanol).`,
    ],
    examApplication:
      String.raw`Naming $\mathrm{C_6H_5-O-CH_2CH_2CH(CH_3)_2}$ cleanly as (3-methylbutoxy)benzene or identifying functional isomers of $\mathrm{C_4H_{10}O}$ ($4$ alcohols + $3$ ethers = $7$ total!).`,
    iiserTips:
      String.raw`Memorise NCERT's three common aromatic ether trivial names: Anisole ($\mathrm{PhOCH_3}$), Phenetole ($\mathrm{PhOC_2H_5}$), and Diphenyl ether ($\mathrm{PhOPh}$).`,
    commonTrap:
      String.raw`Attaching -oxy to the larger alkyl chain (e.g. calling ethoxyethane's homologue ethoxymethane instead of methoxyethane).`,
    crossRefs: ['alc-04', 'alc-27', 'alc-31'],
    isHighYield: false,
  },
  {
    id: 'alc-04',
    chapterId: 16,
    moduleId: 1,
    category: 'Functional Geometry',
    title: String.raw`Functional Group Bond Angles & Phenol $\mathrm{C-O}$ Shortening ($136\text{ pm}$)`,
    latex: String.raw`\theta:\;108.9^\circ\;(\mathrm{CH_3OH}) < 109.0^\circ\;(\mathrm{PhOH}) < 109.5^\circ < 111.7^\circ\;(\mathrm{CH_3OCH_3});\qquad d_{\mathrm{C-O}}:\;136\text{ pm}\;(\mathrm{PhOH}) < 142\text{ pm}\;(\mathrm{CH_3OH})`,
    description:
      String.raw`Oxygen is $sp^3$ hybridised in alcohols, phenols, and ethers. Lone-pair--lone-pair repulsion slightly compresses methanol's $\mathrm{C-O-H}$ angle ($108.9^\circ < 109.5^\circ$), steric clash of two bulky alkyl groups opens ether $\mathrm{C-O-C}$ to $111.7^\circ$, and $+R$ conjugation shrinks phenol's $\mathrm{C-O}$ bond to $136\text{ pm}$.`,
    variables: [
      { symbol: String.raw`d(\mathrm{Ph-OH})`, meaning: String.raw`Partial $\mathrm{C=O^+}$ double-bond character + $sp^2$ C shrinks length to $136\text{ pm}$`, unit: String.raw`136\text{ pm}` },
      { symbol: String.raw`d(\mathrm{CH_3-OH})`, meaning: String.raw`Pure $sp^3-sp^3$ $\sigma$ single bond ($142\text{ pm}$); ether is $141\text{ pm}$`, unit: String.raw`142\text{ pm}` },
      { symbol: String.raw`\angle\mathrm{C-O-C}`, meaning: String.raw`Repulsion between two $-\mathrm{CH_3}$ groups opens tetrahedral angle to $111.7^\circ$`, unit: String.raw`111.7^\circ` },
    ],
    validity: [
      String.raw`All three functional groups remain bent at oxygen; dimethyl ether carries a permanent net dipole moment ($\mu \approx 1.18\text{ D}$).`,
    ],
    examApplication:
      String.raw`Explaining both NCERT structural anomalies: why phenol's $\mathrm{C-O}$ is shorter/stronger than methanol's (resisting $\mathrm{SOCl_2/HBr}$) and why ether's angle exceeds $109.5^\circ$.`,
    iiserTips:
      String.raw`Compare $\mu$: Methanol ($1.71\text{ D}$) $>$ Ethanol $>$ Dimethyl ether ($1.18\text{ D}$) because larger $\mathrm{C-O-C}$ angle ($111.7^\circ$) produces greater vector cancellation.`,
    commonTrap:
      String.raw`Expecting dimethyl ether $\mathrm{C-O-C}$ to be $< 109.5^\circ$ (like $\mathrm{H_2O}$ $104.5^\circ$) or linear ($180^\circ$, $\mu = 0$).`,
    crossRefs: ['alc-01', 'alc-29', 'alc-33'],
    isHighYield: true,
  },
  {
    id: 'alc-05',
    chapterId: 16,
    moduleId: 1,
    category: 'Physical Trends',
    title: String.raw`Intermolecular H-Bonding: Alcohol Boiling Point & Ether Solubility Paradox`,
    latex: String.raw`\text{bp:}\;\mathrm{C_4H_9OH}\;(390\text{ K}) \gg \mathrm{C_2H_5OC_2H_5}\;(307.6\text{ K}) \approx \mathrm{C_5H_{12}}\;(309\text{ K});\qquad \mathrm{Sol}_{\mathrm{H_2O}}(\mathrm{BuOH} \approx \mathrm{Et_2O} \approx 7.5\text{ g/100 mL})`,
    description:
      String.raw`Alcohols associate tightly through intermolecular $\mathrm{O-H\cdots O}$ hydrogen bonds, elevating boiling points far above isomeric ethers and hydrocarbons. Yet ethers match isomeric alcohols in aqueous solubility because ether $\mathrm{O}$ lone pairs readily accept H-bonds from water.`,
    variables: [
      { symbol: String.raw`\text{Self H-bond}`, meaning: String.raw`Requires BOTH an acidic $\mathrm{H}$ donor and an $\mathrm{O}$ acceptor (present in $\mathrm{ROH}$, absent in $\mathrm{R_2O}$)`, unit: String.raw`\text{Alcohol only}` },
      { symbol: String.raw`\text{H-bond to }\mathrm{H_2O}`, meaning: String.raw`Water provides the $\mathrm{O-H}$ donor to ether's $\mathrm{O:}$ acceptor`, unit: String.raw`7.5\text{ g/100 mL}` },
      { symbol: String.raw`\text{Branching trend}`, meaning: String.raw`Lower surface area drops bp: Butan-1-ol ($391\text{ K}$) $>$ tert-Butanol ($356\text{ K}$)`, unit: String.raw`1^\circ > 2^\circ > 3^\circ` },
    ],
    validity: [
      String.raw`As nonpolar alkyl chain exceeds $\mathrm{C_4}$, hydrophobic dispersion blocks alcohol and ether water miscibility equally.`,
    ],
    examApplication:
      String.raw`Ranking boiling points across comparable molar mass series: Ethanoic acid $>$ Propan-1-ol $>$ Propanone $>$ Methoxyethane $>$ Butane.`,
    iiserTips:
      String.raw`Remember: boiling point tracks PURE-phase self-association ($\mathrm{ROH}$ wins cleanly over $\mathrm{R_2O}$); aqueous solubility tracks WATER-solute H-bonding (where $\mathrm{Et_2O}$ ties $n\text{-BuOH}$!).`,
    commonTrap:
      String.raw`Predicting that diethyl ether is completely insoluble in water simply because its boiling point matches pentane.`,
    crossRefs: ['alc-03', 'alc-15', 'alc-29'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: ALCOHOL & PHENOL PREPARATIONS
  // =====================================================================
  {
    id: 'alc-06',
    chapterId: 16,
    moduleId: 2,
    category: 'Alkene Hydration',
    title: String.raw`Acid-Catalysed Hydration vs Hydroboration-Oxidation ($\mathrm{BH_3/THF}$)`,
    latex: String.raw`\mathrm{RCH=CH_2} \xrightarrow{\mathrm{H_2O/H^+}} \mathrm{RCH(OH)CH_3}\;\;(\text{Markovnikov, shifts!});\qquad \mathrm{RCH=CH_2} \xrightarrow[\text{2. }\mathrm{H_2O_2/OH^-}]{\text{1. }\mathrm{BH_3/THF}} \mathrm{RCH_2CH_2OH}\;\;(\text{Syn Anti-M})`,
    description:
      String.raw`Dilute $\mathrm{H_2SO_4}$ hydrates alkenes via carbocations (Markovnikov regioselectivity plus $1,2$-hydride/methyl shifts). Hydroboration-oxidation avoids carbocations completely: $\mathrm{BH_3}$ adds H and $\mathrm{BH_2}$ in a concerted syn step placing boron at the less crowded terminal carbon, oxidised with retention.`,
    variables: [
      { symbol: String.raw`\mathrm{BH_3/THF}`, meaning: String.raw`Trialkylborane $\mathrm{(RCH_2CH_2)_3B}$ intermediate forms cleanly at $3:1$ stoichiometry`, unit: String.raw`\text{Syn add}` },
      { symbol: String.raw`\mathrm{H_2O_2/OH^-}`, meaning: String.raw`Replaces $\mathrm{C-B}$ bond with $\mathrm{C-OH}$ with $100\%$ configuration retention`, unit: String.raw`\text{Retained}` },
      { symbol: String.raw`\text{3-Methylbut-1-ene}`, meaning: String.raw`Gives 2-methylbutan-2-ol under $\mathrm{H^+/H_2O}$ vs 3-methylbutan-1-ol via $\mathrm{BH_3}$`, unit: String.raw`\text{Benchmark}` },
    ],
    validity: [
      String.raw`Three-step acid hydration mechanism: (1) Protonation $\to R^+$, (2) Nucleophilic $\mathrm{H_2O}$ attack, (3) Deprotonation.`,
      String.raw`Oxymercuration-demercuration ($\mathrm{Hg(OAc)_2/H_2O}$, then $\mathrm{NaBH_4}$) also performs Markovnikov hydration WITHOUT rearrangements.`,
    ],
    examApplication:
      String.raw`Converting 1-methylcyclopentene to trans-2-methylcyclopentan-1-ol (since $\mathrm{H}$ and $\mathrm{OH}$ enter syn on the same face, placing $\mathrm{H}$ and $\mathrm{CH_3}$ opposite $\mathrm{OH}$!).`,
    iiserTips:
      String.raw`Any time an unsymmetrical terminal alkene has $\beta$-branching ($\mathrm{R_2CH-CH=CH_2}$), $\mathrm{H_3O^+}$ undergoes $1,2$-shift whereas $\mathrm{BH_3/THF}$ preserves the carbon skeleton!`,
    commonTrap:
      String.raw`Drawing 3-methylbutan-2-ol (ignoring $1,2$-hydride shift) under dil. $\mathrm{H_2SO_4}$, or omitting stereochemical syn relationship in cyclic hydroboration.`,
    crossRefs: ['alc-07', 'alc-08', 'alc-18'],
    isHighYield: true,
  },
  {
    id: 'alc-07',
    chapterId: 16,
    moduleId: 2,
    category: 'Carbonyl Reduction',
    title: String.raw`Hydride Chemoselectivity: $\mathrm{NaBH_4}$ vs $\mathrm{LiAlH_4}$ vs Catalytic $\mathrm{H_2}$`,
    latex: String.raw`\mathrm{RCHO/R_2CO} \xrightarrow{\mathrm{NaBH_4}\text{ or }\mathrm{LiAlH_4}} \mathrm{RCH_2OH/R_2CHOH};\qquad \mathrm{RCOOH / RCOOR'} \xrightarrow{\text{1. }\mathrm{LiAlH_4},\;2.\ \mathrm{H_3O^+}} \mathrm{RCH_2OH}\;\;(\mathrm{NaBH_4}\text{ FAILS})`,
    description:
      String.raw`Sodium borohydride ($\mathrm{NaBH_4}$) is a mild selective hydride donor reducing ONLY aldehydes, ketones, and acyl chlorides while preserving carboxylic acids, esters, amides, and alkenes. Lithium aluminium hydride ($\mathrm{LiAlH_4}$) reduces ALL carbonyl derivatives cleanly (and reacts violently with water!).`,
    variables: [
      { symbol: String.raw`\mathrm{NaBH_4}`, meaning: String.raw`Soluble/usable in ethanol or $\mathrm{H_2O}$; leaves $-\mathrm{COOH}$, $-\mathrm{COOR'}$, $-\mathrm{NO_2}$, $\mathrm{C=C}$ intact`, unit: String.raw`\text{Mild}` },
      { symbol: String.raw`\mathrm{LiAlH_4}`, meaning: String.raw`Requires strictly anhydrous $\mathrm{Et_2O/THF}$; converts acids and esters to $1^\circ$ alcohols`, unit: String.raw`\text{Strong}` },
      { symbol: String.raw`\mathrm{H_2 / Catalyst}`, meaning: String.raw`Industrial ester/acid conversion via esterification route ($\mathrm{RCOOH \to RCOOR' \xrightarrow{H_2/CuCr_2O_4} 2\ alcohols}$)`, unit: String.raw`\text{Commercial}` },
    ],
    validity: [
      String.raw`Isolated $\mathrm{C=C}$ double bonds resist both $\mathrm{NaBH_4}$ and $\mathrm{LiAlH_4}$ (exception: cinnamaldehyde $\mathrm{PhCH=CHCHO}$ reduces $\mathrm{C=O}$ selectively with $\mathrm{NaBH_4}$ or $\mathrm{LiAlH_4}$ -- watch conjugation rules!).`,
      String.raw`Because $\mathrm{LiAlH_4}$ is expensive commercially, industry converts carboxylic acids into methyl/ethyl esters first, then runs catalytic $\mathrm{H_2}$ over $\mathrm{CuO-CuCr_2O_4}$.`,
    ],
    examApplication:
      String.raw`Predicting $\mathrm{CH_3COCH_2COOC_2H_5}$ + $\mathrm{NaBH_4}$ $\to$ ethyl 3-hydroxybutanoate (ketone reduces, ester survives!), vs + $\mathrm{LiAlH_4}$ $\to$ butane-1,3-diol + ethanol.`,
    iiserTips:
      String.raw`Memorise NCERT's commercial workaround: $\mathrm{LiAlH_4}$ is too costly for bulk acid reduction, so acids are esterified then hydrogenolysed ($\mathrm{H_2/catalyst}$) to alcohols.`,
    commonTrap:
      String.raw`Using $\mathrm{NaBH_4}$ to reduce ethyl acetate to ethanol, or running $\mathrm{LiAlH_4}$ in aqueous/methanolic solvent (vigorous $\mathrm{H_2}$ explosion!).`,
    crossRefs: ['alc-06', 'alc-08', 'alc-19'],
    isHighYield: true,
  },
  {
    id: 'alc-08',
    chapterId: 16,
    moduleId: 2,
    category: 'Grignard Synthesis',
    title: String.raw`Grignard ($\mathrm{RMgX}$) + Carbonyls: $1^\circ$, $2^\circ$, and $3^\circ$ Alcohol Architect`,
    latex: String.raw`\mathrm{RMgX} \xrightarrow{\mathrm{H_3O^+}} \begin{cases} +\ \mathrm{HCHO} \longrightarrow \mathrm{RCH_2OH}\;(1^\circ) \\ +\ \mathrm{R'CHO} \longrightarrow \mathrm{R'CH(OH)R}\;(2^\circ) \\ +\ \mathrm{R'_2CO\ or\ R'COOR''\ (2\ equiv)} \longrightarrow \text{tertiary alcohol}\;(3^\circ) \end{cases}`,
    description:
      String.raw`Nucleophilic addition of Grignard reagents ($\mathrm{R^{\delta-}-Mg^{\delta+}X}$) in dry ether followed by acidic workup constructs carbon-carbon bonds directly into primary (from formaldehyde), secondary (from any other aldehyde or ethyl formate), or tertiary alcohols (from ketones or esters with $2\text{ equiv}$).`,
    variables: [
      { symbol: String.raw`\mathrm{HCHO + RMgX}`, meaning: String.raw`Sole aldehyde route giving $1^\circ$ alcohol ($+1\text{ C}$ chain homologation)`, unit: String.raw`1^\circ\text{ alcohol}` },
      { symbol: String.raw`\mathrm{R'COOR'' + 2\ RMgX}`, meaning: String.raw`Intermediate ketone $\mathrm{R'COR}$ reacts faster than ester, stopping at $3^\circ$ $\mathrm{R'C(OH)R_2}$`, unit: String.raw`2:1\text{ mol}` },
      { symbol: String.raw`\text{Epoxide route}`, meaning: String.raw`$\mathrm{RMgX}$ + ethylene oxide $\xrightarrow{\mathrm{H_3O^+}} \mathrm{RCH_2CH_2OH}$ ($+2\text{ C}$ $1^\circ$ alcohol)`, unit: String.raw`+2\text{ C}\;1^\circ` },
    ],
    validity: [
      String.raw`To make $2^\circ$ symmetrical alcohol $\mathrm{R_2CHOH}$, pair $2\text{ equiv}$ $\mathrm{RMgX}$ with ethyl formate ($\mathrm{HCOOC_2H_5}$).`,
      String.raw`Multiple retrosynthetic routes exist for asymmetric $3^\circ$ alcohols $\mathrm{R_1R_2R_3COH}$ (choose any two groups on ketone + third on $\mathrm{RMgX}$).`,
    ],
    examApplication:
      String.raw`Proposing the cleanest Grignard pair to make 2-phenylpropan-2-ol ($\mathrm{PhCOCH_3 + CH_3MgBr}$ or $\mathrm{CH_3COCH_3 + PhMgBr}$).`,
    iiserTips:
      String.raw`Always pick the less hindered $\mathrm{RMgX}$ + ketone pair so competing enolisation or steric $E2$ elimination does not lower yield!`,
    commonTrap:
      String.raw`Stopping $\mathrm{CH_3COOC_2H_5 + CH_3MgBr}$ ($2\text{ equiv}$) at acetone instead of proceeding rapidly to tert-butyl alcohol.`,
    crossRefs: ['alc-06', 'alc-07', 'alc-17'],
    isHighYield: true,
  },
  {
    id: 'alc-09',
    chapterId: 16,
    moduleId: 2,
    category: 'Phenol Synthesis',
    title: String.raw`Laboratory Phenol Preps: Dow, Sulfonate Fusion & Diazonium Hydrolysis`,
    latex: String.raw`\mathrm{PhCl} \xrightarrow[\text{2. }\mathrm{H^+}]{\text{1. }\mathrm{NaOH},\;623\text{ K}} \mathrm{PhOH};\qquad \mathrm{PhSO_3H} \xrightarrow[\text{2. }\mathrm{H^+}]{\text{1. molten NaOH}} \mathrm{PhOH};\qquad \mathrm{PhN_2^+Cl^-} \xrightarrow{\mathrm{H_2O},\;283-310\text{ K}} \mathrm{PhOH + N_2\uparrow + HCl}`,
    description:
      String.raw`Three classic NCERT phenol syntheses bypass direct $S_N2$ resistance of benzene: high-temperature Dow alkali displacement on chlorobenzene, alkali fusion of benzenesulfonic acid ($\mathrm{PhH + oleum \to PhSO_3H}$), and warming cold aqueous benzene diazonium chloride.`,
    variables: [
      { symbol: String.raw`\text{Oleum fusion}`, meaning: String.raw`$\mathrm{C_6H_6 \xrightarrow{H_2S_2O_7} C_6H_5SO_3H \xrightarrow{NaOH, 573 K} C_6H_5ONa \xrightarrow{H^+} C_6H_5OH}$`, unit: String.raw`\text{2-step }` },
      { symbol: String.raw`\mathrm{ArN_2^+Cl^- + H_2O}`, meaning: String.raw`Gentle warming ($> 283\text{ K}$) hydrolyses diazonium salt cleanly via phenyl cation + $\mathrm{N_2}$`, unit: String.raw`\text{Diazonium}` },
      { symbol: String.raw`\text{Acidification } \mathrm{H^+}`, meaning: String.raw`Dow and sulfonate routes initially isolate $\mathrm{PhO^-Na^+}$ and require $\mathrm{HCl/CO_2}$ workup`, unit: String.raw`\text{Mandatory}` },
    ],
    validity: [
      String.raw`Note that Dow process ($623\text{ K}, 300\text{ atm}$) needs acid workup because product sits in basic medium as sodium phenoxide.`,
    ],
    examApplication:
      String.raw`Filling missing intermediates in sequence: $\mathrm{C_6H_6 \xrightarrow{HNO_3/H_2SO_4} A \xrightarrow{Sn/HCl} B \xrightarrow{NaNO_2/HCl,\ 273 K} C \xrightarrow{warm\ H_2O} Phenol}$.`,
    iiserTips:
      String.raw`Remember: boiling $\mathrm{ArN_2^+Cl^-}$ with dil. $\mathrm{H_2SO_4}$ helps avoid competing $\mathrm{ArCl}$ Sandmeyer chlorination from chloride anions.`,
    commonTrap:
      String.raw`Stopping Dow or alkali sulfonate fusion at sodium phenoxide ($\mathrm{PhO^-Na^+}$) without final acidification to $\mathrm{PhOH}$.`,
    crossRefs: ['alc-10', 'alc-12', 'alc-21'],
    isHighYield: false,
  },
  {
    id: 'alc-10',
    chapterId: 16,
    moduleId: 2,
    category: 'Industrial Process',
    title: String.raw`Cumene Hydroperoxide Process: Dual Industrial Phenol + Acetone`,
    latex: String.raw`\mathrm{C_6H_6 + CH_3CH=CH_2} \xrightarrow{\mathrm{H_3PO_4}} \mathrm{C_6H_5CH(CH_3)_2} \xrightarrow{\mathrm{O_2\;(air)}} \mathrm{C_6H_5C(CH_3)_2-O-OH} \xrightarrow{\mathrm{H_3O^+}} \mathrm{C_6H_5OH + CH_3COCH_3}`,
    description:
      String.raw`The vast majority of global phenol is manufactured from cumene (isopropylbenzene). Air autoxidation inserts $\mathrm{O_2}$ at the weak $3^\circ$ benzylic $\mathrm{C-H}$ bond to form cumene hydroperoxide, which acid-catalyses a 1,2-phenyl migration releasing equimolar Phenol and Propanone (Acetone).`,
    variables: [
      { symbol: String.raw`\text{Cumene}`, meaning: String.raw`Isopropylbenzene (2-phenylpropane), via Friedel-Crafts of benzene + propene`, unit: String.raw`\mathrm{C_9H_{12}}` },
      { symbol: String.raw`\text{Hydroperoxide}`, meaning: String.raw`$\mathrm{Ph-C(CH_3)_2-O-OH}$ formed cleanly by free-radical $\mathrm{O_2}$ insertion`, unit: String.raw`\text{Key int.}` },
      { symbol: String.raw`\text{Co-product}`, meaning: String.raw`Equimolar Acetone ($\mathrm{CH_3COCH_3}$): huge industrial economic bonus`, unit: String.raw`1:1\text{ mol}` },
    ],
    validity: [
      String.raw`Using $^{18}\mathrm{O}$-labelled peroxide confirms the hydroxyl oxygen of phenol originates directly from molecular $\mathrm{O_2}$ air via phenyl shift onto electron-deficient oxygen.`,
    ],
    examApplication:
      String.raw`Identifying acetone ($\mathrm{CH_3COCH_3}$, iodoform-positive ketone co-product) and cumene structure from NCERT commercial flowcharts.`,
    iiserTips:
      String.raw`Migratory aptitude in the Hock rearrangement prefers Phenyl ($-\mathrm{Ph}$) over Methyl ($-\mathrm{CH_3}$), so $\mathrm{Ph}$ always hops onto oxygen yielding Phenol + Acetone rather than Acetophenone + Methanol!`,
    commonTrap:
      String.raw`Drawing acetophenone ($\mathrm{PhCOCH_3}$) + methanol instead of phenol + acetone, or forgetting acetone completely as a byproduct.`,
    crossRefs: ['alc-09', 'alc-21', 'alc-25'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 3: BRONSTED ACIDITY, PHENOXIDE & O-NITROPHENOL VOLATILITY
  // =====================================================================
  {
    id: 'alc-11',
    chapterId: 16,
    moduleId: 3,
    category: 'Alcohol Acidity',
    title: String.raw`Alcohol Acidity ($\mathrm{CH_3OH > H_2O > 1^\circ > 2^\circ > 3^\circ}$) & Alkoxide Base Power`,
    latex: String.raw`\text{Acid Strength:}\;\mathrm{CH_3OH}\;(15.5) > \mathrm{H_2O}\;(15.7) > 1^\circ\;\mathrm{EtOH}\;(15.9) > 2^\circ > 3^\circ\;t\text{-BuOH}\;(18.0)`,
    description:
      String.raw`Electron-donating $+I$ alkyl groups push electron density onto oxygen, raising polarity reluctance to lose $\mathrm{H^+}$ and destabilising the conjugate alkoxide ($\mathrm{RO^-}$) + hindering water solvation. Only $\mathrm{CH_3OH}$ edges water in aqueous $\mathrm{p}K_a$; all higher alcohols are WEAKER acids than water.`,
    variables: [
      { symbol: String.raw`\mathrm{RO^- + H_2O}`, meaning: String.raw`$\mathrm{EtO^-}$ quantitatively strips a proton from water ($\mathrm{EtO^- + H_2O \to EtOH + OH^-}$)`, unit: String.raw`\text{Stronger base}` },
      { symbol: String.raw`t\text{-BuONa}`, meaning: String.raw`Conjugate base of weakest alcohol ($18.0$) is the strongest alkoxide base`, unit: String.raw`\text{Base ladder}` },
      { symbol: String.raw`\mathrm{Na,\ K,\ Al}`, meaning: String.raw`Active metals displace $\mathrm{H_2}\uparrow$ cleanly ($2\mathrm{ROH + 2Na \to 2RONa + H_2\uparrow}$); alcohols are inert to aq. $\mathrm{NaOH}$`, unit: String.raw`\text{Metal reaction}` },
    ],
    validity: [
      String.raw`Remember the gas-phase reversal: in pure gas phase (zero solvation!), polarisability stabilises larger anions, reversing order to $t\text{-BuOH} > i\text{-PrOH} > \mathrm{EtOH} > \mathrm{CH_3OH} > \mathrm{H_2O}$! Always default to AQUEOUS unless "gas phase" is stated.`,
    ],
    examApplication:
      String.raw`Explaining why $\mathrm{C_2H_5ONa + H_2O}$ spontaneously goes left-to-right to form $\mathrm{C_2H_5OH + NaOH}$ (because water $\mathrm{p}K_a\ 15.7$ is stronger acid than ethanol $\mathrm{p}K_a\ 15.9$).`,
    iiserTips:
      String.raw`Keep BOTH ladders straight in your head: Aqueous: $\mathrm{MeOH > H_2O > 1^\circ > 2^\circ > 3^\circ}$; Gas-phase (polarisability): $3^\circ > 2^\circ > 1^\circ > \mathrm{MeOH}$.`,
    commonTrap:
      String.raw`Ranking ethanol more acidic than water, or expecting an aliphatic alcohol like propanol to dissolve cleanly in aqueous $\mathrm{NaOH}$ like phenol.`,
    crossRefs: ['alc-12', 'alc-13', 'alc-14'],
    isHighYield: true,
  },
  {
    id: 'alc-12',
    chapterId: 16,
    moduleId: 3,
    category: 'Phenol Acidity',
    title: String.raw`Phenol ($\mathrm{p}K_a = 10.0$) vs Ethanol ($15.9$): Phenoxide Charge Delocalisation`,
    latex: String.raw`K_a(\mathrm{PhOH}) \approx 10^{-10}\quad vs\quad K_a(\mathrm{EtOH}) \approx 10^{-16};\qquad \mathrm{C_6H_5O^-}\text{ spreads charge to } C_2, C_4, C_6\;(o, p)`,
    description:
      String.raw`Phenol is roughly one million times more acidic than aliphatic alcohols because: (1) $sp^2$ carbon withdraws electrons more strongly ($-\mathrm{O-H}$ is more polar), and critically (2) the conjugate phenoxide ion delocalises negative charge cleanly onto electronegative $\mathrm{O}$ and three $o/p$ ring carbons without charge separation.`,
    variables: [
      { symbol: String.raw`\text{Phenol neutral}`, meaning: String.raw`Resonance creates charge separation ($\mathrm{C^{\delta-}=O^+}$), offering weaker stabilisation than phenoxide`, unit: String.raw`\mathrm{p}K_a = 10.0` },
      { symbol: String.raw`\text{Phenoxide }\mathrm{ArO^-}`, meaning: String.raw`Pure negative charge delocalisation with ZERO charge separation stabilizes anion enormously`, unit: String.raw`\text{Uncharged shift}` },
      { symbol: String.raw`\mathrm{aq.\ NaOH}`, meaning: String.raw`Phenols dissolve cleanly in dil. $\mathrm{NaOH}$ ($\mathrm{PhOH + NaOH \to PhONa + H_2O}$)`, unit: String.raw`\text{Soluble}` },
    ],
    validity: [
      String.raw`Carboxylic acids ($\mathrm{p}K_a \approx 4.7$) beat phenol ($10.0$) because their two resonance structures spread negative charge across two EQUIVALENT electronegative oxygens rather than carbon atoms.`,
    ],
    examApplication:
      String.raw`NCERT key reasoning question: explain why phenoxide is better stabilised by resonance than neutral phenol itself (absence of positive/negative charge separation in phenoxide).`,
    iiserTips:
      String.raw`Notice that negative charge in phenoxide lands ONLY on O and carbons $2, 4, 6$ (ortho and para) -- explaining why o/p $-\mathrm{NO_2}$ drops $\mathrm{p}K_a$ sharply while meta barely moves it via $-I$!`,
    commonTrap:
      String.raw`Claiming neutral phenol has no resonance at all, OR failing to distinguish charge-separated neutral resonance vs charge-delocalised anion resonance.`,
    crossRefs: ['alc-11', 'alc-13', 'alc-14'],
    isHighYield: true,
  },
  {
    id: 'alc-13',
    chapterId: 16,
    moduleId: 3,
    category: 'Substituent Effects',
    title: String.raw`Substituted Phenol $\mathrm{p}K_a$ Hierarchy: Picric, Nitrophenols & Cresols`,
    latex: String.raw`\text{Picric }(0.38) > 2,4\text{-DNP }(4.0) > p\text{-NO}_2\;(7.15) > o\text{-NO}_2\;(7.23) > m\text{-NO}_2\;(8.35) > \mathrm{PhOH}\;(10.0) > p\text{-Me}\;(10.26) > p\text{-OMe}\;(10.21)`,
    description:
      String.raw`Electron-withdrawing groups ($-\mathrm{NO_2}$, $-\mathrm{CN}$, $-\mathrm{X}$) at ortho/para positions stabilise phenoxide by $-R$ and $-I$, boosting acidity; electron-donating groups ($-\mathrm{CH_3}$ cresols, $-\mathrm{OCH_3}$) intensify negative charge at $o/p$ and weaken acidity.`,
    variables: [
      { symbol: String.raw`2,4,6\text{-Trinitrophenol}`, meaning: String.raw`Picric acid ($\mathrm{p}K_a = 0.38$): three $-R$ nitro groups rival $\mathrm{H_3PO_4}$ / mineral acids`, unit: String.raw`0.38` },
      { symbol: String.raw`p\text{- vs }o\text{-NO}_2`, meaning: String.raw`Chelation slightly holds $\mathrm{H^+}$ in $o$-nitrophenol ($7.23$), leaving $p$-nitrophenol ($7.15$) marginally stronger`, unit: String.raw`7.15 < 7.23` },
      { symbol: String.raw`m\text{-NO}_2\text{ vs }m\text{-OH/OMe}`, meaning: String.raw`At meta, $-\mathrm{NO_2}$ and $-\mathrm{OMe}$ exert ONLY $-I$ (so $m$-methoxyphenol $\mathrm{p}K_a\ 9.65$ is stronger than phenol!)`, unit: String.raw`\text{Meta }-I\text{ only}` },
    ],
    validity: [
      String.raw`Remember the subtle $m$-methoxyphenol exception: $-I$ of oxygen from meta strengthens acidity ($9.65 < 10.0$), whereas $+R$ from para weakens acidity ($10.21 > 10.0$)!`,
    ],
    examApplication:
      String.raw`Ranking Propan-1-ol, 2,4,6-trinitrophenol, 3-nitrophenol, 3,5-dinitrophenol, phenol, and 4-methylphenol in increasing acid strength.`,
    iiserTips:
      String.raw`Remember: $o$-nitrophenol ($7.23$) and $p$-nitrophenol ($7.15$) BOTH beat $m$-nitrophenol ($8.35$), while $p$-nitrophenol barely beats $o$-nitrophenol because intramolecular H-bonding stabilises the neutral reactant in $o$-nitrophenol.`,
    commonTrap:
      String.raw`Ranking $o$-nitrophenol stronger than $p$-nitrophenol, or treating $m$-methoxyphenol as weaker than phenol by blindly calling $-\mathrm{OCH_3}$ an activator.`,
    crossRefs: ['alc-12', 'alc-14', 'alc-15'],
    isHighYield: true,
  },
  {
    id: 'alc-14',
    chapterId: 16,
    moduleId: 3,
    category: 'Acidity Diagnostics',
    title: String.raw`$\mathrm{NaHCO_3}$ Bicarbonate Discrimination Threshold ($\mathrm{p}K_a < 6.35$) & $\mathrm{FeCl_3}$`,
    latex: String.raw`\mathrm{HA + NaHCO_3 \longrightarrow NaA + H_2O + CO_2\uparrow}\iff \mathrm{p}K_a(\mathrm{HA}) < \mathrm{p}K_{a1}(\mathrm{H_2CO_3}) = 6.35`,
    description:
      String.raw`Aqueous sodium bicarbonate distinguishes phenols from carboxylic acids cleanly: ordinary phenols ($\mathrm{p}K_a = 10.0$, even $p$-nitrophenol $7.15$) are WEAKER acids than carbonic acid ($\mathrm{p}K_a = 6.35$) and produce zero $\mathrm{CO_2}$ bubbles, while $\mathrm{RCOOH}$ ($4.8$), $2,4$-DNP ($4.0$), and Picric acid ($0.38$) fizz vigorously.`,
    variables: [
      { symbol: String.raw`\mathrm{NaHCO_3\ Pass}`, meaning: String.raw`$\mathrm{RCOOH}$, $\mathrm{ArSO_3H}$, $2,4$-dinitrophenol, and Picric acid liberate $\mathrm{CO_2}\uparrow$`, unit: String.raw`\mathrm{p}K_a < 6.35` },
      { symbol: String.raw`\mathrm{NaOH\ Pass / NaHCO_3\ Fail}`, meaning: String.raw`Phenol, cresols, and mono-nitrophenols dissolve in $\mathrm{NaOH}$ without $\mathrm{CO_2}$`, unit: String.raw`6.35 < \mathrm{p}K_a < 13` },
      { symbol: String.raw`\text{Neutral }\mathrm{FeCl_3}`, meaning: String.raw`Phenols and enols yield coloured (violet/purple/blue) $\mathrm{Fe(OAr)_3}$ complexes`, unit: String.raw`\text{Violet}` },
    ],
    validity: [
      String.raw`Enols ($\beta$-diketones like acetylacetone) also give colour with neutral $\mathrm{FeCl_3}$; simple aliphatic alcohols give zero reaction.`,
      String.raw`Adding $2,4,6$-tribromophenol ($\mathrm{p}K_a \approx 6.0$) or $2,4$-dinitrophenol does effervesce $\mathrm{NaHCO_3}$ because multiple EWG push $\mathrm{p}K_a$ below $6.35$!`,
    ],
    examApplication:
      String.raw`Chemical separation of a 3-component organic mixture (Benzoic acid + Phenol + Naphthalene) using $\mathrm{NaHCO_3}$ first, then $\mathrm{NaOH}$.`,
    iiserTips:
      String.raw`Isomeric acid vs phenol test: Aspirin (has $-\mathrm{COOH}$) fizzes with $\mathrm{NaHCO_3}$ and FAILS $\mathrm{FeCl_3}$; Salicylic acid passes BOTH (has $-\mathrm{COOH}$ AND free phenolic $-\mathrm{OH}$)!`,
    commonTrap:
      String.raw`Predicting ordinary phenol evolves $\mathrm{CO_2}$ with baking soda ($\mathrm{NaHCO_3}$), or calling picric acid insoluble in bicarbonate.`,
    crossRefs: ['alc-12', 'alc-13', 'alc-23'],
    isHighYield: true,
  },
  {
    id: 'alc-15',
    chapterId: 16,
    moduleId: 3,
    category: 'H-Bond Isomerism',
    title: String.raw`o-Nitrophenol Steam Volatility (Intramolecular) vs p-Nitrophenol (Intermolecular)`,
    latex: String.raw`\underbrace{o\text{-}\mathrm{O_2N-C_6H_4-OH}}_{\text{6-membered chelate ring}\implies \text{Steam volatile}};\qquad \underbrace{p\text{-}\mathrm{O_2N-C_6H_4-OH}}_{\text{Infinite polymeric H-bond chains}\implies \text{High bp}}`,
    description:
      String.raw`Nitrating phenol with dilute $\mathrm{HNO_3}$ at $298\text{ K}$ yields a mixture of $o$- and $p$-nitrophenol that separates cleanly by steam distillation: $o$-nitrophenol forms an internal 6-membered chelated H-bond closing off external association (low bp, volatile), whereas $p$-nitrophenol forms intermolecular H-bond chains.`,
    variables: [
      { symbol: String.raw`\text{Intramolecular}`, meaning: String.raw`6-membered H-bond between ortho $-\mathrm{OH}$ and $-\mathrm{NO_2}$ within ONE molecule`, unit: String.raw`\text{bp } 489\text{ K}` },
      { symbol: String.raw`\text{Intermolecular}`, meaning: String.raw`Molecules link head-to-tail in $p$-nitrophenol ($\text{mp } 387\text{ K}$, non-volatile with steam)`, unit: String.raw`\text{High }\Delta H_{\text{vap}}` },
    ],
    validity: [
      String.raw`Same steam-volatility rule applies to salicylaldehyde ($o$-hydroxybenzaldehyde) vs $p$-hydroxybenzaldehyde, and salicylic acid vs $p$-hydroxybenzoic acid.`,
    ],
    examApplication:
      String.raw`Explaining NCERT industrial separation method of $o$- and $p$-nitrophenol without chromatography.`,
    iiserTips:
      String.raw`Notice that intramolecular chelation causes THREE simultaneous effects in $o$-nitrophenol: (1) lower bp / steam-volatile, (2) lower water solubility, (3) slightly higher $\mathrm{p}K_a$ ($7.23$ vs $7.15$ for para).`,
    commonTrap:
      String.raw`Saying $p$-nitrophenol distils with steam first, or assigning higher boiling point to $o$-nitrophenol.`,
    crossRefs: ['alc-05', 'alc-13', 'alc-21'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 4: ALCOHOL REACTIONS (ESTERIFICATION, LUCAS, DEHYDRATION, OXIDATION)
  // =====================================================================
  {
    id: 'alc-16',
    chapterId: 16,
    moduleId: 4,
    category: 'O-H Bond Cleavage',
    title: String.raw`Fischer Esterification ($\mathrm{O-H}$ Cleavage $^{18}\mathrm{O}$ Proof; $1^\circ > 2^\circ > 3^\circ$) & Acetylation`,
    latex: String.raw`\mathrm{RCOOH + H-^{18}OR'} \xrightarrow{\mathrm{H_2SO_4\ (cat)}} \mathrm{R-CO-^{18}OR' + H_2O};\qquad \text{Esterification Rate:}\;\mathrm{CH_3OH} > 1^\circ > 2^\circ > 3^\circ`,
    description:
      String.raw`Reactions cleaving the alcohol $\mathrm{O-H}$ bond (acidity and nucleophilic Fischer esterification / acetylation) follow steric ease $1^\circ > 2^\circ > 3^\circ$. Isotopic $^{18}\mathrm{O}$ labelling proves the ester alkoxy oxygen comes from the alcohol, while the eliminated $-\mathrm{OH}$ leaves from the carboxylic acid.`,
    variables: [
      { symbol: String.raw`\mathrm{O-H}\text{ cleavage}`, meaning: String.raw`Rate slows down with branching ($3^\circ$ esterifies sluggishly due to steric hindrance)`, unit: String.raw`1^\circ > 2^\circ > 3^\circ` },
      { symbol: String.raw`\mathrm{Ac_2O / Pyridine}`, meaning: String.raw`Irreversible acetylation of alcohols and phenols ($\mathrm{PhOH + Ac_2O \to PhOAc + AcOH}$)`, unit: String.raw`\text{Aspirin step}` },
      { symbol: String.raw`\text{Salicylic + Ac}_2\mathrm{O}`, meaning: String.raw`Selective $O$-acetylation yields Aspirin (2-acetoxybenzoic acid)`, unit: String.raw`\mathrm{C_9H_8O_4}` },
    ],
    validity: [
      String.raw`In the reverse equilibrium, adding excess alcohol OR removing $\mathrm{H_2O}$ pushes Fischer equilibrium right (Le Chatelier).`,
      String.raw`Acyl chlorides ($\mathrm{RCOCl + ROH}$) react irreversibly in the presence of pyridine to neutralise $\mathrm{HCl}$ gas.`,
    ],
    examApplication:
      String.raw`Tracing $^{18}\mathrm{O}$ atom location in $\mathrm{CH_3COOH + CH_3CH_2^{18}OH}$ (lands cleanly in ethyl ethanoate, NOT water!) and contrasting $1^\circ > 2^\circ > 3^\circ$ esterification vs $3^\circ > 2^\circ > 1^\circ$ Lucas.`,
    iiserTips:
      String.raw`Always remember: $\mathrm{O-H}$ breaking $\implies 1^\circ$ fastest (esterification, $\mathrm{Na}$ reaction); $\mathrm{C-O}$ breaking $\implies 3^\circ$ fastest (Lucas, $\mathrm{HX}$, acid dehydration)!`,
    commonTrap:
      String.raw`Breaking the $\mathrm{C-O}$ bond of ethanol during Fischer esterification or tracing $^{18}\mathrm{O}$ into byproduct water.`,
    crossRefs: ['alc-11', 'alc-17', 'alc-23'],
    isHighYield: true,
  },
  {
    id: 'alc-17',
    chapterId: 16,
    moduleId: 4,
    category: 'C-O Bond Cleavage',
    title: String.raw`Lucas Test ($\mathrm{HCl/ZnCl_2}$) Discrimination Clock & Benzyl/Allyl $1^\circ$ Trap`,
    latex: String.raw`\mathrm{R-OH + HCl \xrightarrow{\mathrm{anhyd.\ ZnCl_2},\;298\text{ K}} R-Cl\downarrow + H_2O};\qquad \text{Speed:}\;3^\circ\ (\text{0 s}) \approx \text{Allyl/Benzyl} > 2^\circ\ (\sim 5\text{ min}) \gg 1^\circ\ (\text{clear})`,
    description:
      String.raw`Alcohols dissolve in Lucas reagent ($\mathrm{conc.\ HCl + anhyd.\ ZnCl_2}$) while the alkyl chloride formed separates out as an insoluble oily emulsion (turbidity). Because $\mathrm{C-O}$ cleaves via an $S_N1$ carbocation intermediate, turbidity timing cleanly identifies $3^\circ$, $2^\circ$, and $1^\circ$ alcohols.`,
    variables: [
      { symbol: String.raw`3^\circ\text{ Alcohol}`, meaning: String.raw`Immediate white cloudiness ($< 5\text{ s}$) at room temperature`, unit: String.raw`\text{Instant}` },
      { symbol: String.raw`2^\circ\text{ Alcohol}`, meaning: String.raw`Turbidity develops cleanly after $\sim 5\text{ minutes}$ at $298\text{ K}$`, unit: String.raw`\sim 5\text{ min}` },
      { symbol: String.raw`1^\circ\text{ Alkyl alcohol}`, meaning: String.raw`Solution remains transparent at $298\text{ K}$ (cloudiness only on strong heating)`, unit: String.raw`\text{No cold ppt}` },
    ],
    validity: [
      String.raw`Benzyl alcohol ($\mathrm{PhCH_2OH}$) and allyl alcohol ($\mathrm{CH_2=CHCH_2OH}$) react instantaneously despite being $1^\circ$, because resonance makes their carbocations as stable as $3^\circ$!`,
      String.raw`Lucas test applies only to low-molecular-weight water-soluble alcohols ($\le \mathrm{C_5}$).`,
    ],
    examApplication:
      String.raw`Distinguishing butan-1-ol (no turbidity), butan-2-ol (5 min turbidity), and 2-methylpropan-2-ol (instant turbidity).`,
    iiserTips:
      String.raw`When $\mathrm{ZnCl_2}$ coordinates $-\mathrm{OH}$, it converts a poor leaving group into good leaving $-\mathrm{OHZnCl_2^-}$; for $3^\circ$ alcohols, cold $\mathrm{conc.\ HCl}$ alone already reacts fast.`,
    commonTrap:
      String.raw`Answering "no cold turbidity" for benzyl alcohol simply because it is structurally a $1^\circ$ alcohol.`,
    crossRefs: ['alc-01', 'alc-16', 'alc-18'],
    isHighYield: true,
  },
  {
    id: 'alc-18',
    chapterId: 16,
    moduleId: 4,
    category: 'Dehydration Switch',
    title: String.raw`Acid Dehydration Ease ($3^\circ > 2^\circ > 1^\circ$) & Ethanol $413\text{ K}$ vs $443\text{ K}$ Switch`,
    latex: String.raw`\mathrm{C_2H_5OH} \xrightarrow{\mathrm{conc.\ H_2SO_4}} \begin{cases} 413\text{ K},\;\text{excess EtOH}\;(S_N2) \longrightarrow \mathrm{C_2H_5-O-C_2H_5 + H_2O} \\ 443\text{ K}\;(E1/E2) \longrightarrow \mathrm{CH_2=CH_2 + H_2O} \end{cases}`,
    description:
      String.raw`Protic acid dehydration of alcohols speeds dramatically with carbocation stability ($3^\circ\ 20\%\ \mathrm{H_3PO_4,\ 358 K} > 2^\circ\ 85\%\ \mathrm{H_3PO_4,\ 440 K} > 1^\circ\ \mathrm{conc.\ H_2SO_4,\ 443 K}$), obeying Zaitsev's rule and undergoing carbocation rearrangement. On $1^\circ$ ethanol, temperature cleanly toggles ether ($413\text{ K}$) vs alkene ($443\text{ K}$).`,
    variables: [
      { symbol: String.raw`413\text{ K}\;(140^\circ\mathrm{C})`, meaning: String.raw`Lower temp + excess ethanol favours bimolecular $S_N2$ nucleophilic attack giving diethyl ether`, unit: String.raw`\text{Ether}` },
      { symbol: String.raw`443\text{ K}\;(170^\circ\mathrm{C})`, meaning: String.raw`Entropy-favoured high temperature drives unimolecular elimination to ethene`, unit: String.raw`\text{Alkene}` },
      { symbol: String.raw`\text{Rearrangement}`, meaning: String.raw`3,3-dimethylbutan-2-ol $\xrightarrow{H^+}$ shifts $-\mathrm{CH_3}$ yielding 2,3-dimethylbut-2-ene (major!)`, unit: String.raw`\text{E1 shift}` },
    ],
    validity: [
      String.raw`Dehydration of $2^\circ$ or $3^\circ$ alcohols with $\mathrm{H_2SO_4}$ NEVER cleanly yields ethers -- $E1$ alkene formation always dominates!`,
    ],
    examApplication:
      String.raw`Choosing conditions to get propene vs dipropyl ether, and predicting 2,3-dimethylbut-2-ene from pinacolyl alcohol dehydration.`,
    iiserTips:
      String.raw`Three elementary steps of ethanol dehydration at $443\text{ K}$: fast $\mathrm{EtOH_2^+}$ formation $\to$ slow RDS loss of $\mathrm{H_2O}$ forming $\mathrm{CH_3CH_2^+}$ $\to$ fast deprotonation to ethene.`,
    commonTrap:
      String.raw`Preparing di-tert-butyl ether by heating $t$-butanol in $\mathrm{H_2SO_4}$ at $413\text{ K}$ (gives 2-methylpropene quantitatively!).`,
    crossRefs: ['alc-06', 'alc-17', 'alc-20', 'alc-26'],
    isHighYield: true,
  },
  {
    id: 'alc-19',
    chapterId: 16,
    moduleId: 4,
    category: 'Selective Oxidation',
    title: String.raw`Chemoselective Oxidation: PCC ($\mathrm{CH_2Cl_2}$) vs $\mathrm{KMnO_4}$ / Jones ($\mathrm{CrO_3}$)`,
    latex: String.raw`\mathrm{RCH_2OH} \xrightarrow{\mathrm{PCC\ /\ CH_2Cl_2}} \mathrm{RCHO}\;\;(\text{stops clean!});\qquad \mathrm{RCH_2OH} \xrightarrow{\mathrm{KMnO_4}\text{ or }\mathrm{CrO_3/H_2SO_4}} \mathrm{RCOOH}`,
    description:
      String.raw`Strong aqueous oxidants ($\mathrm{KMnO_4}$, $\mathrm{K_2Cr_2O_7/H^+}$, Jones reagent $\mathrm{CrO_3/H_2SO_4}$) over-oxidise $1^\circ$ alcohols through their hydrated gem-diols straight into carboxylic acids. Anhydrous Pyridinium Chlorochromate ($\mathrm{PCC}$ in $\mathrm{CH_2Cl_2}$) excludes water and cleanly halts $1^\circ$ alcohols at aldehydes while protecting $\mathrm{C=C}$.`,
    variables: [
      { symbol: String.raw`\mathrm{PCC}`, meaning: String.raw`Complex of $\mathrm{CrO_3}$ + Pyridine + $\mathrm{HCl}$ ($1:1:1$) in dry $\mathrm{CH_2Cl_2}$`, unit: String.raw`1^\circ \to \mathrm{RCHO}` },
      { symbol: String.raw`2^\circ\text{ Alcohol}`, meaning: String.raw`Both $\mathrm{CrO_3}$ and $\mathrm{PCC}$ oxidise $2^\circ$ alcohols cleanly to ketones ($\mathrm{R_2CO}$)`, unit: String.raw`\text{Ketone}` },
      { symbol: String.raw`3^\circ\text{ Alcohol}`, meaning: String.raw`Zero $\alpha$-H atom: resists neutral/alkaline oxidation (drastic hot acid cleaves $\mathrm{C-C}$!)`, unit: String.raw`\text{No mild ox}` },
    ],
    validity: [
      String.raw`$\mathrm{CrO_3}$ anhydrous (without acid/water) also halts $1^\circ$ alcohols at aldehydes, though $\mathrm{PCC/CH_2Cl_2}$ gives superior yield on acid/alkene-sensitive substrates.`,
      String.raw`$\mathrm{MnO_2}$ selectively oxidises ONLY allylic and benzylic alcohols to $\alpha,\beta$-unsaturated aldehydes/ketones.`,
    ],
    examApplication:
      String.raw`Converting $\mathrm{CH_3CH=CH-CH_2OH}$ cleanly to but-2-enal using $\mathrm{PCC/CH_2Cl_2}$ (never acidic dichromate or $\mathrm{KMnO_4}$ which cleave $\mathrm{C=C}$!).`,
    iiserTips:
      String.raw`Mechanism clue: Why does water push $\mathrm{RCHO} \to \mathrm{RCOOH}$ under Jones reagent? Because aldehydes hydrate reversibly in water to $\mathrm{RCH(OH)_2}$, which $\mathrm{H_2CrO_4}$ oxidises just like an alcohol.`,
    commonTrap:
      String.raw`Writing $\mathrm{RCOOH}$ for $\mathrm{1^\circ\ ROH + PCC}$, or expecting $\mathrm{CH_3CH=CHCH_2OH + KMnO_4}$ to preserve the double bond.`,
    crossRefs: ['alc-07', 'alc-20', 'alc-25'],
    isHighYield: true,
  },
  {
    id: 'alc-20',
    chapterId: 16,
    moduleId: 4,
    category: 'Copper 573 K',
    title: String.raw`Heated Copper ($573\text{ K}$): $1^\circ/2^\circ$ Dehydrogenation vs $3^\circ$ Dehydration`,
    latex: String.raw`1^\circ\;\mathrm{RCH_2OH} \xrightarrow{\mathrm{Cu},\;573\text{ K}} \mathrm{RCHO + H_2};\qquad 2^\circ \longrightarrow \mathrm{R_2CO + H_2};\qquad 3^\circ\;\mathrm{(CH_3)_3COH} \xrightarrow{\mathrm{Cu},\;573\text{ K}} \mathrm{(CH_3)_2C=CH_2 + H_2O}`,
    description:
      String.raw`Passing alcohol vapours over reduced copper at $573\text{ K}$ discriminates all three alcohol degrees cleanly: $1^\circ$ and $2^\circ$ alcohols undergo dehydrogenation (losing $\mathrm{H_2}$ to aldehydes and ketones), whereas $3^\circ$ alcohols possess no $\alpha$-hydrogen and instead undergo DEHYDRATION to alkenes!`,
    variables: [
      { symbol: String.raw`\alpha\text{-H requirement}`, meaning: String.raw`Dehydrogenation eliminates $\mathrm{H}$ from oxygen and $\alpha$-carbon simultaneously`, unit: String.raw`\text{-\ }\mathrm{H_2}` },
      { symbol: String.raw`3^\circ\text{ Alternative}`, meaning: String.raw`No $\alpha$-H forces $\beta$-H elimination yielding 2-methylpropene $+\ \mathrm{H_2O}$`, unit: String.raw`\text{Alkene + H}_2\text{O}` },
    ],
    validity: [
      String.raw`Hot $\mathrm{Cu}$ at $573\text{ K}$ is thus a true industrial non-waste alternative to $\mathrm{PCC}$ for making methanal/ethanal from methanol/ethanol.`,
    ],
    examApplication:
      String.raw`Classic NEET/IAT trap question: what product forms when 2-methylpropan-2-ol vapour is passed over heated Cu at $573\text{ K}$? Answer: 2-methylpropene + $\mathrm{H_2O}$ (NOT "no reaction"!).`,
    iiserTips:
      String.raw`Pair $\mathrm{Cu / 573 K}$ cleanly with $3^\circ$ alcohols whenever an exam asks "which reaction gives an alkene while $1^\circ/2^\circ$ give carbonyls?"`,
    commonTrap:
      String.raw`Answering "No reaction" for a $3^\circ$ alcohol over $\mathrm{Cu}$ at $573\text{ K}$ (missing dehydration!).`,
    crossRefs: ['alc-18', 'alc-19'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 5: PHENOL NAMED REACTIONS, SOLVENT FLIP & QUINONES
  // =====================================================================
  {
    id: 'alc-21',
    chapterId: 16,
    moduleId: 5,
    category: 'Phenol Nitration',
    title: String.raw`Phenol Nitration: Dilute $\mathrm{HNO_3}$ ($298\text{ K}$) vs Sulfonation-Guarded Picric Acid`,
    latex: String.raw`\mathrm{PhOH} \xrightarrow{\text{dil. }\mathrm{HNO_3},\;298\text{ K}} o\text{-} + p\text{-nitrophenol};\qquad \mathrm{PhOH} \xrightarrow{\text{1. }\mathrm{H_2SO_4},\;\text{2. }\mathrm{conc.\ HNO_3}} 2,4,6\text{-trinitrophenol}\;(\text{High yield})`,
    description:
      String.raw`Because $-\mathrm{OH}$ activates the benzene ring strongly ($+R$), dilute $\mathrm{HNO_3}$ at room temperature nitrates phenol directly to $o$- and $p$-nitrophenol (separable by steam distillation). Direct conc. $\mathrm{HNO_3}$ causes destructive ring oxidation; high-yield picric acid sulfonates first to 2,4-disulfonic acid before nitration.`,
    variables: [
      { symbol: String.raw`\text{Dil. }\mathrm{HNO_3}`, meaning: String.raw`Gives $o$-nitrophenol ($30-40\%$) + $p$-nitrophenol ($15\%$); zero catalyst needed`, unit: String.raw`298\text{ K}` },
      { symbol: String.raw`\text{Sulfonation route}`, meaning: String.raw`$-\mathrm{SO_3H}$ groups tame the hyper-reactive ring against $\mathrm{HNO_3}$ oxidation, then ipso-swap out cleanly`, unit: String.raw`\text{Picric prep}` },
    ],
    validity: [
      String.raw`Even though $p$-nitrophenol forms slightly less than $o$-nitrophenol in dilute $\mathrm{HNO_3}$ due to statistical $2:1$ $o:p$ sites and H-bond stabilisation, both are isolated via steam distillation.`,
    ],
    examApplication:
      String.raw`Explaining why modern textbook syntheses make picric acid via phenol-2,4-disulfonic acid rather than pouring fuming $\mathrm{HNO_3}$ straight onto phenol ($< 25\%$ yield due to quinone/oxalic oxidation!).`,
    iiserTips:
      String.raw`Picric acid ($\mathrm{p}K_a = 0.38$) is named from Greek 'pikros' (bitter) and is yellow, explosive, and uniquely dissolves in aq. $\mathrm{NaHCO_3}$ with brisk $\mathrm{CO_2}$ effervescence!`,
    commonTrap:
      String.raw`Claiming conc. $\mathrm{HNO_3 + H_2SO_4}$ directly on phenol is the cleanest high-yield route to picric acid.`,
    crossRefs: ['alc-13', 'alc-15', 'alc-22'],
    isHighYield: true,
  },
  {
    id: 'alc-22',
    chapterId: 16,
    moduleId: 5,
    category: 'Phenol Bromination',
    title: String.raw`Solvent Polarity Control: $\mathrm{Br_2 / CS_2}$ (Mono $p$-Major) vs $\mathrm{Br_2 / H_2O}$ ($2,4,6$-Tribromo)`,
    latex: String.raw`\mathrm{PhOH} \xrightarrow{\mathrm{Br_2\ /\ CS_2\ or\ CHCl_3},\;273\text{ K}} p\text{-}\mathrm{BrC_6H_4OH}\;(\text{major}) + o\text{-isomer};\qquad \mathrm{PhOH} \xrightarrow{3\,\mathrm{Br_2\ /\ H_2O}} 2,4,6\text{-tribromophenol}\downarrow\;(\text{white ppt})`,
    description:
      String.raw`Solvent polarity flips phenol bromination cleanly from mono- to tri-substitution without any $\mathrm{FeBr_3}$ catalyst: apolar $\mathrm{CS_2/CHCl_3}$ keeps neutral phenol intact giving mainly $p$-bromophenol, whereas water ionises phenol partly to phenoxide ($\mathrm{ArO^-}$), an ultra-powerful activator giving insoluble white $2,4,6$-tribromophenol.`,
    variables: [
      { symbol: String.raw`\mathrm{CS_2 / CHCl_3}`, meaning: String.raw`Non-ionising solvent ($\varepsilon \approx 2.6$): suppresses $\mathrm{ArO^-}$, giving gentle $p$-monobromination`, unit: String.raw`273\text{ K}` },
      { symbol: String.raw`\mathrm{Br_2 / H_2O}`, meaning: String.raw`Polar protic water stabilises ions ($\mathrm{PhO^-}$), driving instantaneous exhaustive 2,4,6-tribromination`, unit: String.raw`\text{White ppt}` },
    ],
    validity: [
      String.raw`Note a subtle NCERT twist: 2,4,6-tribromophenol ($\mathrm{p}K_a \approx 6.0$) is acidic enough to dissolve cleanly in $\mathrm{NaHCO_3}$ and also triggers ipso-bromination on salicylic acid ($-\mathrm{COOH}$ gets kicked out as $\mathrm{CO_2}$!).`,
    ],
    examApplication:
      String.raw`Diagnostic chemical test for phenol AND aniline: both decolourise bromine water immediately yielding white crystalline 2,4,6-tribromo precipitates.`,
    iiserTips:
      String.raw`Watch salicylic acid + excess $\mathrm{Br_2/H_2O}$: it undergoes decarboxylative bromination yielding 2,4,6-tribromophenol + $\mathrm{CO_2}$!`,
    commonTrap:
      String.raw`Requiring $\mathrm{FeBr_3}$ Lewis acid catalyst for phenol bromination, OR predicting monobromination in aqueous bromine water.`,
    crossRefs: ['alc-12', 'alc-21', 'alc-35'],
    isHighYield: true,
  },
  {
    id: 'alc-23',
    chapterId: 16,
    moduleId: 5,
    category: 'Kolbe Synthesis',
    title: String.raw`Kolbe Reaction ($\mathrm{NaOH + CO_2}$ $\to$ Salicylic Acid), Aspirin & Methyl Salicylate`,
    latex: String.raw`\mathrm{C_6H_5ONa^+} \xrightarrow[\text{2. }\mathrm{H^+}]{\text{1. }\mathrm{CO_2},\;400\text{ K},\;4-7\text{ atm}} \underbrace{o\text{-}\mathrm{HOC_6H_4COOH}}_{\text{Salicylic acid}} \xrightarrow{\mathrm{(CH_3CO)_2O / H^+}} \underbrace{2\text{-acetoxybenzoic acid}}_{\text{Aspirin}}`,
    description:
      String.raw`Heating sodium phenoxide ($\mathrm{PhONa}$) with weak electrophile $\mathrm{CO_2}$ at $400\text{ K}$ and $4-7\text{ atm}$ performs ortho-selective electrophilic carboxylation (chelated via $\mathrm{Na^+}$), producing 2-hydroxybenzoic acid (salicylic acid) -- the direct precursor of Aspirin and Oil of Wintergreen.`,
    variables: [
      { symbol: String.raw`\mathrm{PhO^-Na^+}`, meaning: String.raw`Phenoxide ion is far stronger nucleophile than neutral phenol, enabling reaction with weak $\mathrm{CO_2}$`, unit: String.raw`400\text{ K}` },
      { symbol: String.raw`\text{KOH exception}`, meaning: String.raw`Replacing $\mathrm{NaOH}$ with larger $\mathrm{KOH}$ at higher temp tilts Kolbe toward p-hydroxybenzoic acid`, unit: String.raw`\text{Cation effect}` },
      { symbol: String.raw`\text{Esters of Salicylic}`, meaning: String.raw`$+\ \mathrm{Ac_2O} \to$ Aspirin; $+\ \mathrm{CH_3OH/H^+} \to$ Methyl salicylate (wintergreen); $+\ \mathrm{PhOH} \to$ Salol`, unit: String.raw`\text{Pharmaceuticals}` },
    ],
    validity: [
      String.raw`Because aspirin carries a free $-\mathrm{COOH}$ and NO free phenolic $-\mathrm{OH}$, it fizzes with $\mathrm{NaHCO_3}$ yet fails neutral $\mathrm{FeCl_3}$ violet test.`,
      String.raw`Conversely, methyl salicylate (Oil of Wintergreen) keeps phenolic $-\mathrm{OH}$ free, giving violet $\mathrm{FeCl_3}$ and failing $\mathrm{NaHCO_3}$!`,
    ],
    examApplication:
      String.raw`Comparing structure and diagnostic tests across Salicylic acid, Aspirin, Salol (phenyl salicylate), and Oil of Wintergreen.`,
    iiserTips:
      String.raw`Remember the two-step logic: Kolbe attacks phenoxide ortho with $\mathrm{CO_2}$ forming $-\mathrm{COOH}$ ($\mathrm{H_2CO_3}$ derivative); Aspirin acetylates the remaining $-\mathrm{OH}$ with acetic anhydride.`,
    commonTrap:
      String.raw`Drawing p-hydroxybenzoic acid as major NCERT Kolbe product with $\mathrm{NaOH}$ at $400\text{ K}$, or asserting Aspirin gives a positive $\mathrm{FeCl_3}$ colour test.`,
    crossRefs: ['alc-14', 'alc-16', 'alc-24'],
    isHighYield: true,
  },
  {
    id: 'alc-24',
    chapterId: 16,
    moduleId: 5,
    category: 'Reimer-Tiemann',
    title: String.raw`Reimer-Tiemann Reaction ($\mathrm{CHCl_3 / NaOH}$ via $: \mathrm{CCl_2}$ $\to$ Salicylaldehyde)`,
    latex: String.raw`\mathrm{CHCl_3 + OH^-} \longrightarrow \mathrm{:CCl_2} + \mathrm{Cl^- + H_2O};\qquad \mathrm{PhOH} \xrightarrow[\text{2. }\mathrm{H^+}]{\text{1. }\mathrm{CHCl_3 + aq.\ NaOH},\;340\text{ K}} o\text{-}\mathrm{HOC_6H_4CHO}\;(\text{Salicylaldehyde})`,
    description:
      String.raw`Treating phenol with chloroform and aqueous $\mathrm{NaOH}$ generates neutral electrophilic dichlorocarbene ($:\mathrm{CCl_2}$, singlet carbene with $6$ valence electrons) by $\alpha$-elimination, installing a $-\mathrm{CHO}$ formyl group ortho to phenol to yield Salicylaldehyde.`,
    variables: [
      { symbol: String.raw`\mathrm{:CCl_2}`, meaning: String.raw`Neutral electron-deficient electrophile (bent singlet carbene, empty $p$-orbital)`, unit: String.raw`\text{Electrophile}` },
      { symbol: String.raw`\mathrm{CHCl_3}\text{ vs }\mathrm{CCl_4}`, meaning: String.raw`Swapping chloroform for $\mathrm{CCl_4}$ in $\mathrm{aq.\ NaOH}$ yields Salicylic acid ($-\mathrm{COOH}$) instead!`, unit: String.raw`\text{Switch}` },
    ],
    validity: [
      String.raw`When BOTH ortho positions are already blocked (e.g. 2,6-dimethylphenol), Reimer-Tiemann attacks para giving $p$-hydroxybenzaldehyde or non-hydrolysable cyclohexadienone trap (abnormal R-T).`,
      String.raw`Just like Kolbe, final acidification ($\mathrm{H^+}$) is required to protonate sodium salicylaldehydate back to Salicylaldehyde.`,
    ],
    examApplication:
      String.raw`Multiple-choice mechanism benchmark: identify the true attacking intermediate in Reimer-Tiemann ($\mathrm{:CCl_2}$ dichlorocarbene, NOT $\mathrm{CCl_3^-}$ carbanion).`,
    iiserTips:
      String.raw`Notice both Kolbe ($400\text{ K}$) and Reimer-Tiemann ($340\text{ K}$) install ortho substituents cleanly (Salicylic Acid from $\mathrm{CO_2}$ vs Salicylaldehyde from $\mathrm{CHCl_3}$).`,
    commonTrap:
      String.raw`Selecting trichloromethide ion ($\mathrm{CCl_3^-}$) instead of neutral dichlorocarbene ($\mathrm{:CCl_2}$) as the electrophile attacking phenoxide.`,
    crossRefs: ['alc-15', 'alc-23', 'alc-25'],
    isHighYield: true,
  },
  {
    id: 'alc-25',
    chapterId: 16,
    moduleId: 5,
    category: 'Redox & Deoxygenation',
    title: String.raw`Phenol With Zn Dust ($\to$ Benzene) & Chromic Acid ($\to p$-Benzoquinone)`,
    latex: String.raw`\mathrm{C_6H_5OH + Zn} \xrightarrow{\Delta} \mathrm{C_6H_6 + ZnO};\qquad \mathrm{C_6H_5OH} \xrightarrow{\mathrm{Na_2Cr_2O_7 / H_2SO_4}} \mathrm{O=C_6H_4=O}\;(p\text{-Benzoquinone})`,
    description:
      String.raw`Heating phenol with zinc dust cleanly cleaves the $\mathrm{C-OH}$ bond to regenerate benzene ($\mathrm{C_6H_6 + ZnO}$). Conversely, strong acidic dichromate oxidises phenol into the conjugated diketone $p$-benzoquinone (exploited quantitatively even on pink air-oxidised lab phenol).`,
    variables: [
      { symbol: String.raw`\mathrm{Zn\ dust / }\Delta`, meaning: String.raw`Classic aromatic deoxygenation reducing $\mathrm{Ar-OH}$ back to parent $\mathrm{Ar-H}$`, unit: String.raw`\text{Reduction}` },
      { symbol: String.raw`\mathrm{Na_2Cr_2O_7/H^+}`, meaning: String.raw`Oxidises phenol to dark yellow/conjugated $p$-benzoquinone (cyclohexa-2,5-diene-1,4-dione)`, unit: String.raw`\text{Oxidation}` },
    ],
    validity: [
      String.raw`Also works on substituted phenols (e.g. $p$-cresol $+\ \mathrm{Zn} \to$ toluene!).`,
    ],
    examApplication:
      String.raw`Multi-step synthetic turnaround: Phenol $\xrightarrow{\mathrm{Zn},\Delta}$ Benzene $\xrightarrow{\mathrm{CH_3Cl/AlCl_3}}$ Toluene (and back via chlorination/Dow or cumene).`,
    iiserTips:
      String.raw`In the lab, pure phenol is colourless crystal but turns pink on standing due to slow atmospheric surface oxidation forming trace phenoquinone / $p$-benzoquinone.`,
    commonTrap:
      String.raw`Writing cyclohexanol ($\mathrm{C_6H_{11}OH}$) instead of benzene ($\mathrm{C_6H_6}$) when heating phenol with $\mathrm{Zn}$ dust.`,
    crossRefs: ['alc-09', 'alc-19', 'alc-24'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 6: ETHERS (WILLIAMSON, PHYSICAL PROPS) & COMMERCIAL ALCOHOLS
  // =====================================================================
  {
    id: 'alc-26',
    chapterId: 16,
    moduleId: 6,
    category: 'Ether Synthesis',
    title: String.raw`Acid Dehydration Ether Prep ($1^\circ$ Symmetrical Only) vs $2^\circ/3^\circ$ $E1$ Failure`,
    latex: String.raw`2\,\mathrm{RCH_2OH} \xrightarrow{\mathrm{conc.\ H_2SO_4},\;413\text{ K}} \mathrm{RCH_2-O-CH_2R + H_2O}\;\;(S_N2,\;1^\circ\text{ only!});\qquad 2^\circ/3^\circ\;\mathrm{ROH} \xrightarrow{\mathrm{H^+}} \text{Alkene}\;(E1)`,
    description:
      String.raw`Intermolecular dehydration of alcohols with conc. $\mathrm{H_2SO_4}$ at $413\text{ K}$ works strictly for unbranched primary ($1^\circ$) alcohols making SYMMETRICAL ethers via $S_N2$. Secondary and tertiary alcohols form stable carbocations that eliminate rapidly via $E1$ into alkenes instead of ethers.`,
    variables: [
      { symbol: String.raw`1^\circ\text{ RCH}_2\text{OH}`, meaning: String.raw`Unhindered protonated alcohol acts as substrate for second alcohol $S_N2$ attack`, unit: String.raw`S_N2` },
      { symbol: String.raw`2^\circ / 3^\circ\text{ ROH}`, meaning: String.raw`Steric hindrance blocks backside $S_N2$ while $R^+$ rapidly deprotonates to alkene`, unit: String.raw`E1\text{ dominates}` },
    ],
    validity: [
      String.raw`Mixing two different $1^\circ$ alcohols ($\mathrm{ROH + R'OH}$) produces a statistical 3-ether mixture ($\mathrm{ROR + ROR' + R'OR'}$) unsuitable for targeted mixed-ether synthesis.`,
    ],
    examApplication:
      String.raw`Explaining why dehydration of $(CH_3)_3\mathrm{COH}$ or propan-2-ol in acid fails to yield ethers and requiring Williamson synthesis instead.`,
    iiserTips:
      String.raw`Three-step $S_N2$ ether mechanism at $413\text{ K}$: protonation of $\mathrm{EtOH}$ $\to$ nucleophilic $\mathrm{EtOH}$ attack kicking off $\mathrm{H_2O}$ $\to$ deprotonation yielding diethyl ether.`,
    commonTrap:
      String.raw`Trying to prepare ethyl methyl ether cleanly by heating $\mathrm{CH_3OH + C_2H_5OH}$ with $\mathrm{H_2SO_4}$ at $413\text{ K}$.`,
    crossRefs: ['alc-18', 'alc-27', 'alc-28'],
    isHighYield: true,
  },
  {
    id: 'alc-27',
    chapterId: 16,
    moduleId: 6,
    category: 'Williamson Synthesis',
    title: String.raw`Williamson Ether Synthesis: $S_N2$ Rule & Optimal Alkoxide/Halide Pairing`,
    latex: String.raw`\mathrm{R-O^-Na^+} + \mathrm{R'-X} \xrightarrow{S_N2} \mathrm{R-O-R' + NaX};\qquad \text{Substrate } \mathrm{R'-X}\text{ MUST be }\mathrm{CH_3X}\text{ or unhindered }1^\circ\text{ halide!}`,
    description:
      String.raw`Williamson synthesis reacts sodium alkoxide or phenoxide with an alkyl halide via concerted backside $S_N2$ substitution, cleanly generating both symmetrical and unsymmetrical (mixed) ethers -- provided the ALKYL HALIDE partner is unhindered (methyl or $1^\circ$).`,
    variables: [
      { symbol: String.raw`\mathrm{R-ONa}`, meaning: String.raw`Bulky $3^\circ$, $2^\circ$, or aryl groups ALWAYS belong on the alkoxide/phenoxide side`, unit: String.raw`\text{Nucleophile}` },
      { symbol: String.raw`\mathrm{R'-X}`, meaning: String.raw`Halide side MUST be methyl or $1^\circ$ alkyl ($\mathrm{X = I > Br > Cl}$) for clean $S_N2$`, unit: String.raw`\text{Electrophile}` },
    ],
    validity: [
      String.raw`Works excellently for synthesizing aromatic ethers: $\mathrm{Ar-O^-Na^+ + R-X \to Ar-O-R}$ (e.g. sodium phenoxide + methyl iodide $\to$ anisole).`,
    ],
    examApplication:
      String.raw`Choosing the sole valid reagent pair to make tert-butyl methyl ether ($t\text{-}\mathrm{BuONa + CH_3Br}$) or anisole ($\mathrm{PhONa + CH_3I}$).`,
    iiserTips:
      String.raw`Two-second decision heuristic: split target ether $\mathrm{R-O-R'}$ around oxygen; attach $-\mathrm{ONa}$ to the MORE branched (or aryl) half and $-\mathrm{Br/I}$ to the LESS branched methyl/$1^\circ$ half!`,
    commonTrap:
      String.raw`Choosing the bulkier $3^\circ$ half as the alkyl halide just to keep the alkoxide smaller ($\mathrm{CH_3ONa}$).`,
    crossRefs: ['alc-26', 'alc-28', 'alc-31'],
    isHighYield: true,
  },
  {
    id: 'alc-28',
    chapterId: 16,
    moduleId: 6,
    category: 'Williamson Limitation',
    title: String.raw`Williamson $E2$ Collapse ($3^\circ\ \mathrm{RX}$ $\to$ Alkene) & Aryl Halide Inertia`,
    latex: String.raw`\underbrace{\mathrm{(CH_3)_3C-Br + CH_3O^-Na^+}}_{E2\text{ Elimination}} \longrightarrow \mathrm{(CH_3)_2C=CH_2} + \mathrm{CH_3OH + NaBr};\qquad \underbrace{\mathrm{PhBr + CH_3O^-Na^+}}_{\text{No reaction}}`,
    description:
      String.raw`Reversing the correct Williamson pair into a hindered $3^\circ$ alkyl halide + strong basic alkoxide triggers nearly $100\%$ $\beta$-elimination ($E2$) to an alkene instead of substitution. Likewise, aryl/vinylic halides cannot undergo backside $S_N2$ attack under Williamson conditions.`,
    variables: [
      { symbol: String.raw`t\text{-BuBr + EtONa}`, meaning: String.raw`Ethoxide acts as base, eliminating $\mathrm{HBr}$ to form 2-methylpropene quantitatively`, unit: String.raw`E2\text{ alkene}` },
      { symbol: String.raw`\mathrm{Ph-Cl + MeONa}`, meaning: String.raw`Partial $\mathrm{C=Cl^+}$ bond + $sp^2$ carbon prevents $S_N2$ ether formation`, unit: String.raw`\text{No reaction}` },
    ],
    validity: [
      String.raw`Even $2^\circ$ halides + bulky $2^\circ/3^\circ$ alkoxides tilt strongly toward alkene elimination; pair $2^\circ$ alkoxide with methyl/$1^\circ$ halide whenever possible.`,
    ],
    examApplication:
      String.raw`Predicting the true organic product when $(CH_3)_3\mathrm{CCl}$ is heated with sodium ethoxide in ethanol (Answer: 2-methylpropene + ethanol, NOT ethyl $t$-butyl ether!).`,
    iiserTips:
      String.raw`Remember: alkoxides ($\mathrm{RO^-}$) are simultaneously good nucleophiles AND strong Bronsted bases ($\mathrm{p}K_a$ of $\mathrm{ROH} \approx 16-18$), so any steric hindrance on $\mathrm{R'-X}$ flips them immediately into $E2$ bases.`,
    commonTrap:
      String.raw`Ignoring alkene formation when sodium methoxide is mixed with 2-bromo-2-methylpropane.`,
    crossRefs: ['alc-26', 'alc-27'],
    isHighYield: true,
  },
  {
    id: 'alc-29',
    chapterId: 16,
    moduleId: 6,
    category: 'Commercial Alcohols',
    title: String.raw`Wood Spirit Methanol ($\mathrm{CO+2H_2}$) & Blindness Metabolism`,
    latex: String.raw`\mathrm{CO + 2\,H_2} \xrightarrow[\text{573--673 K,\ 200--300 atm}]{\mathrm{ZnO-Cr_2O_3}} \mathrm{CH_3OH};\qquad \mathrm{CH_3OH} \xrightarrow{\text{ADH / Liver}} \mathrm{HCHO \to HCOOH}\;(\text{optic nerve toxicity})`,
    description:
      String.raw`Methanol (historically "wood spirit" from destructive wood distillation) is manufactured by catalytic hydrogenation of carbon monoxide (syngas) over $\mathrm{ZnO-Cr_2O_3}$. Ingestion is violently toxic: tiny amounts cause blindness (via enzymatic oxidation to formaldehyde and formic acid), and larger doses are fatal.`,
    variables: [
      { symbol: String.raw`\mathrm{ZnO-Cr_2O_3}`, meaning: String.raw`High-pressure mixed-oxide catalyst operating at $200-300\text{ atm}$, $573-673\text{ K}$`, unit: String.raw`\text{Catalyst}` },
      { symbol: String.raw`\text{Toxicity mechanism}`, meaning: String.raw`Formaldehyde ($\mathrm{HCHO}$) + Formate ($\mathrm{HCOO^-}$) coagulate retinal/cellular protoplasm`, unit: String.raw`\text{Blindness}` },
    ],
    validity: [
      String.raw`Ironically, hospital emergency antidote for acute methanol poisoning is intravenous ethanol (competitive substrate saturation of alcohol dehydrogenase!).`,
    ],
    examApplication:
      String.raw`Recalling exact syngas pressure/temperature/catalyst ($\mathrm{ZnO-Cr_2O_3}$) and biological blindness toxin names ($\mathrm{HCHO/HCOOH}$) in NCERT MCQs.`,
    iiserTips:
      String.raw`Do NOT confuse Methanol syngas catalyst ($\mathrm{ZnO-Cr_2O_3}$) with Haber Ammonia catalyst ($\mathrm{Fe/Mo}$).`,
    commonTrap:
      String.raw`Attributing methanol blindness simply to methanol intact rather than its toxic oxidation metabolites methanal and methanoic acid.`,
    crossRefs: ['alc-11', 'alc-30'],
    isHighYield: false,
  },
  {
    id: 'alc-30',
    chapterId: 16,
    moduleId: 6,
    category: 'Commercial Ethanol',
    title: String.raw`Molasses Fermentation (Invertase / Zymase), $14\%$ Limit, Azeotrope & Denaturation`,
    latex: String.raw`\mathrm{C_{12}H_{22}O_{11} + H_2O} \xrightarrow{\text{Invertase}} \mathrm{C_6H_{12}O_6 + C_6H_{12}O_6} \xrightarrow{\text{Zymase (anaerobic)}} 4\,\mathrm{C_2H_5OH + 4\,CO_2\uparrow}`,
    description:
      String.raw`Ethanol is fermented from molasses or starch in two yeast enzyme steps: Invertase hydrolyses sucrose into glucose + fructose, then Zymase anaerobically ferments them into ethanol ($\le 14\%$, where alcohol kills yeast). Fractional distillation stops at the $95\%$ ethanol azeotrope ("rectified spirit").`,
    variables: [
      { symbol: String.raw`\text{Invertase / Zymase}`, meaning: String.raw`Both biological enzymes reside in yeast (Saccharomyces cerevisiae)`, unit: String.raw`\text{Enzymes}` },
      { symbol: String.raw`14\%\text{ cap}`, meaning: String.raw`Above $\sim 14\%$ ethanol concentration, yeast growth halts (requires distillation to concentrate)`, unit: String.raw`\text{Biological limit}` },
      { symbol: String.raw`\text{Denatured spirit}`, meaning: String.raw`Ethanol spiked with $\mathrm{CuSO_4}$ (blue colour) + Pyridine (foul odour) (+ optional MeOH) to prevent drinking`, unit: String.raw`\text{Unfit}` },
    ],
    validity: [
      String.raw`Fermentation must exclude oxygen air; aerobic exposure oxidises generated ethanol to acetic acid (sour vinegar taste).`,
      String.raw`Azeotropic distillation with benzene (or $\mathrm{CaO}$) is required to remove the final $5\%$ water from $95\%$ rectified spirit to reach $100\%$ absolute ethanol.`,
    ],
    examApplication:
      String.raw`Identifying Invertase vs Zymase roles, why air ruins fermentation, and which additives produce denatured alcohol ($\mathrm{CuSO_4 + pyridine}$).`,
    iiserTips:
      String.raw`Mnemonic: Invertase Initiates cleavage of 12-C sucrose; Zymase finishes anaerobic conversion of hexose into Ethanol + $\mathrm{CO_2}$.`,
    commonTrap:
      String.raw`Swapping Invertase and Zymase roles, or claiming ordinary fractional distillation yields $100\%$ pure ethanol without azeotropic separation.`,
    crossRefs: ['alc-05', 'alc-29'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 7: HOT CONCENTRATED HI ETHER CLEAVAGE & ANISOLE EAS
  // =====================================================================
  {
    id: 'alc-31',
    chapterId: 16,
    moduleId: 7,
    category: 'Ether Cleavage SN2',
    title: String.raw`$1^\circ / 2^\circ$ Unsymmetrical Ethers + $\mathrm{HI}$: $S_N2$ Attack on Smaller Alkyl Group`,
    latex: String.raw`\mathrm{CH_3-O-CH_2CH_2CH_3 + HI} \xrightarrow[\Delta]{S_N2} \mathrm{CH_3-I + CH_3CH_2CH_2-OH}\;\;(\text{Smaller R gets }\mathrm{I^-})`,
    description:
      String.raw`Ethers are inert to bases, dilute acids, and $\mathrm{Na}$, requiring vigorous hot conc. $\mathrm{HI}$ or $\mathrm{HBr}$ to cleave. When both alkyl groups are $1^\circ$ or $2^\circ$, protonation gives an oxonium ion attacked by $\mathrm{I^-}$ via $S_N2$ preferentially at the LESS sterically hindered alkyl carbon.`,
    variables: [
      { symbol: String.raw`S_N2\text{ preference}`, meaning: String.raw`Methyl $>$ $1^\circ$ $>$ $2^\circ$: iodide bonds to the smaller carbon chain`, unit: String.raw`\text{Steric control}` },
      { symbol: String.raw`\mathrm{HI > HBr > HCl}`, meaning: String.raw`Cleavage speed tracks both acid strength and nucleophilicity of $\mathrm{X^-}$`, unit: String.raw`\text{Reactivity}` },
    ],
    validity: [
      String.raw`Check substrate class first! If EITHER side is $3^\circ$, benzylic, or allylic, mechanism switches to $S_N1$ and reverses regioselectivity completely (see next card).`,
    ],
    examApplication:
      String.raw`Predicting equimolar products of ethyl methyl ether + $\mathrm{HI}$ ($\mathrm{CH_3I + C_2H_5OH}$) or ethyl isopropyl ether + $\mathrm{HI}$ ($\mathrm{C_2H_5I + (CH_3)_2CHOH}$).`,
    iiserTips:
      String.raw`Why did $\mathrm{HI}$ protonate first? Neutral $-\mathrm{OR}$ is an impossibly bad leaving group ($\mathrm{p}K_a > 16$), whereas protonated $-\mathrm{O^+(H)R}$ becomes neutral leaving alcohol $\mathrm{ROH}$!`,
    commonTrap:
      String.raw`Putting iodine onto the larger $2^\circ$ isopropyl group in ethyl isopropyl ether + equimolar $\mathrm{HI}$.`,
    crossRefs: ['alc-32', 'alc-33', 'alc-34'],
    isHighYield: true,
  },
  {
    id: 'alc-32',
    chapterId: 16,
    moduleId: 7,
    category: 'Ether Cleavage SN1',
    title: String.raw`$3^\circ$, Benzylic & Allylic Ethers + $\mathrm{HI}$: $S_N1$ Carbocation Reversal!`,
    latex: String.raw`\mathrm{(CH_3)_3C-O-CH_3 + HI} \xrightarrow[\Delta]{S_N1} \mathrm{(CH_3)_3C-I + CH_3OH};\qquad \mathrm{PhCH_2-O-C_2H_5 + HI} \xrightarrow{S_N1} \mathrm{PhCH_2-I + C_2H_5OH}`,
    description:
      String.raw`Whenever an ether holds a $3^\circ$, benzylic, or allylic carbon on oxygen, cleavage switches from steric $S_N2$ to carbocation-controlled $S_N1$! The protonated ether ionises immediately into the resonance/inductively stabilised $3^\circ$ or benzylic carbocation, which $\mathrm{I^-}$ captures as the major iodide.`,
    variables: [
      { symbol: String.raw`t\text{-Bu}^+,\;\mathrm{PhCH_2^+},\;\text{Allyl}^+`, meaning: String.raw`Carbocation formation step leaves the less branched group behind as neutral $\mathrm{CH_3OH}$ or $\mathrm{EtOH}$`, unit: String.raw`S_N1\text{ pathway}` },
      { symbol: String.raw`\text{Note chirality}`, meaning: String.raw`Because $S_N1$ passes through a planar carbocation, chiral benzylic/$3^\circ$ ether centres racemise`, unit: String.raw`\text{Racemic}` },
    ],
    validity: [
      String.raw`Exception guard: this NCERT rule holds cleanly across aqueous/polar conc. $\mathrm{HI}$! Do NOT let $3^\circ$ steric hindrance trick you into $S_N2$ on tert-butyl methyl ether.`,
    ],
    examApplication:
      String.raw`The highest-frequency IISER/JEE ether cleavage trap: contrasting $\mathrm{CH_3-O-CH_2CH_3}$ ($\to \mathrm{CH_3I + EtOH}$) vs $\mathrm{CH_3-O-C(CH_3)_3}$ ($\to \mathrm{CH_3OH + t\text{-}BuI}$).`,
    iiserTips:
      String.raw`Golden decision sequence for $\mathrm{R-O-R'} + \mathrm{HI}$: First check Aryl (stays Phenol ALWAYS); Second check $3^\circ$/benzyl/allyl (goes $S_N1 \to$ forms THAT iodide); Third check pure $1^\circ/2^\circ$ (goes $S_N2 \to$ smaller carbon gets I).`,
    commonTrap:
      String.raw`Applying the "smaller alkyl gets iodine" $S_N2$ rule to tert-butyl methyl ether or benzyl ethyl ether.`,
    crossRefs: ['alc-31', 'alc-33', 'alc-34'],
    isHighYield: true,
  },
  {
    id: 'alc-33',
    chapterId: 16,
    moduleId: 7,
    category: 'Aryl Ether Cleavage',
    title: String.raw`Anisole ($\mathrm{Ar-O-R}$) + Hot Conc. $\mathrm{HI}$: Unbreakable $sp^2$ $\mathrm{Ar-O}$ Bond`,
    latex: String.raw`\mathrm{C_6H_5-O-CH_3 + HI} \xrightarrow{\Delta} \mathrm{C_6H_5-OH + CH_3-I};\qquad \mathrm{C_6H_5-O-C_6H_5 + HI} \longrightarrow \text{No Reaction}\;(\text{both } sp^2)`,
    description:
      String.raw`In alkyl aryl ethers (such as anisole $\mathrm{PhOCH_3}$ or phenetole $\mathrm{PhOC_2H_5}$), lone-pair $+R$ resonance gives the aryl $\mathrm{C(sp^2)-O}$ bond partial double-bond character ($136\text{ pm}$), making it far stronger than the alkyl $\mathrm{O-R}$ single bond. Consequently, $\mathrm{HI}$ ALWAYS cleaves $\mathrm{O-R}$ yielding Phenol + Alkyl Iodide.`,
    variables: [
      { symbol: String.raw`\mathrm{Ar-O}\text{ untouched}`, meaning: String.raw`Phenyl cation is hopelessly unstable and $sp^2$ carbon resists backside attack`, unit: String.raw`\text{Phenol ALWAYS}` },
      { symbol: String.raw`\mathrm{PhCH_2-O-Ph + HI}`, meaning: String.raw`Produces phenol ($\mathrm{PhOH}$) + benzyl iodide ($\mathrm{PhCH_2I}$)`, unit: String.raw`\text{Ar intact}` },
    ],
    validity: [
      String.raw`Even under EXCESS boiling $\mathrm{HI}$, phenol NEVER converts into iodobenzene ($\mathrm{PhI}$) because $\mathrm{Ar-OH}$ does not undergo nucleophilic displacement.`,
      String.raw`Diphenyl ether ($\mathrm{Ph-O-Ph}$) resists conc. $\mathrm{HI}$ completely.`,
    ],
    examApplication:
      String.raw`Determining cleavage products of complex aryl ethers (such as $p$-methoxyphenol or benzyl phenyl ether) treated with excess boiling $\mathrm{HI}$ (Zeisel methoxyl analysis).`,
    iiserTips:
      String.raw`Classical analytical Zeisel method quantifies $-\mathrm{OCH_3}$ groups in alkaloids/carbohydrates by boiling with excess $\mathrm{HI}$, trapping volatile $\mathrm{CH_3I}$ into $\mathrm{AgNO_3}$ to weigh $\mathrm{AgI}\downarrow$!`,
    commonTrap:
      String.raw`Writing iodobenzene ($\mathrm{C_6H_5I}$) + methanol ($\mathrm{CH_3OH}$) when anisole reacts with $\mathrm{HI}$, or converting phenol further to $\mathrm{PhI}$ in excess $\mathrm{HI}$.`,
    crossRefs: ['alc-04', 'alc-31', 'alc-32', 'alc-34'],
    isHighYield: true,
  },
  {
    id: 'alc-34',
    chapterId: 16,
    moduleId: 7,
    category: 'Excess HI & Peroxides',
    title: String.raw`Excess Hot $\mathrm{HI}$ Conversion ($2:1$) & Ether Auto-Oxidation Peroxide Hazard`,
    latex: String.raw`\mathrm{R-O-R' + 2\,HI}\;(\text{excess},\;\Delta) \longrightarrow \mathrm{R-I + R'-I + H_2O};\qquad \text{Cyclic ethers (THF) / }\mathrm{Et_2O} + \mathrm{O_2} \xrightarrow{h\nu} \text{Explosive Hydroperoxides}`,
    description:
      String.raw`While equimolar $\mathrm{HI}$ stops at 1 alkyl iodide + 1 alcohol, excess hot $\mathrm{HI}$ converts the aliphatic alcohol cleanly into a second alkyl iodide + $\mathrm{H_2O}$ (unless it is a phenol!). Stored ethers exposed to air and light slowly form shock-sensitive hydroperoxides testable via $\mathrm{Fe^{2+}/KSCN}$.`,
    variables: [
      { symbol: String.raw`\text{Excess }\mathrm{HI}\ (2:1)`, meaning: String.raw`$\mathrm{Et_2O + 2HI \to 2\,EtI + H_2O}$; Anisole consumes ONLY $1\text{ mol}$ $\mathrm{HI}$ ($\to \mathrm{PhOH + MeI}$)`, unit: String.raw`\text{Stoichiometry}` },
      { symbol: String.raw`\mathrm{FeSO_4 + KSCN}`, meaning: String.raw`Peroxide oxidises $\mathrm{Fe^{2+} \to Fe^{3+}}$, producing blood-red $[\mathrm{Fe(SCN)_6}]^{3-}$ warning colour`, unit: String.raw`\text{Safety test}` },
    ],
    validity: [
      String.raw`Never distil old open bottles of diethyl ether or THF to dryness: concentrated non-volatile peroxides detonate violently; wash first with aq. $\mathrm{FeSO_4}$ or $\mathrm{Na_2SO_3}$!`,
    ],
    examApplication:
      String.raw`Calculating moles of $\mathrm{HI}$ consumed by $1\text{ mol}$ of $\mathrm{HO-CH_2CH_2-O-C_6H_4-OCH_3}$ under boiling excess $\mathrm{HI}$: aliphatic $\mathrm{CH_2OH}$ ($1$) + aliphatic ether arm ($1$) + aryl methoxyl ($1$) = $3\text{ mol}\ \mathrm{HI}$!`,
    iiserTips:
      String.raw`Count aliphatic $\mathrm{C-O}$ bonds cleavable to iodide: every aliphatic $-\mathrm{OH}$ uses $1\ \mathrm{HI}$, every dialkyl ether $-\mathrm{O}-$ uses $2\ \mathrm{HI}$, and every aryl $-\mathrm{OR}$ uses $1\ \mathrm{HI}$ (keeping $\mathrm{ArOH}$ untouched).`,
    commonTrap:
      String.raw`Adding an extra mole of $\mathrm{HI}$ to convert generated phenol into iodobenzene in excess-acid stoichiometry problems.`,
    crossRefs: ['alc-31', 'alc-32', 'alc-33'],
    isHighYield: true,
  },
  {
    id: 'alc-35',
    chapterId: 16,
    moduleId: 7,
    category: 'Anisole EAS',
    title: String.raw`Anisole $+R$ Ring Activation ($o/p$, p-Major): $\mathrm{Br_2/AcOH}$, Nitration & Friedel-Crafts`,
    latex: String.raw`\mathrm{C_6H_5OCH_3} \begin{cases} \xrightarrow{\mathrm{Br_2\ /\ CH_3COOH}} \sim 90\%\ p\text{-bromoanisole}\;\;(\text{NO }\mathrm{FeBr_3}\text{ needed!}) \\ \xrightarrow{\mathrm{HNO_3 / H_2SO_4}} p\text{-nitroanisole}\;(\text{major}) + o\text{-isomer} \\ \xrightarrow{\mathrm{CH_3Cl / CH_3COCl\ +\ AlCl_3}} p\text{-methoxy derivative}\;(\text{major}) \end{cases}`,
    description:
      String.raw`The alkoxy group ($-\mathrm{OCH_3}$) acts as a strong $+R > -I$ activator, dramatically accelerating electrophilic aromatic substitution relative to benzene and directing electrophiles strictly ortho and para (para strongly major due to steric crowding next to $-\mathrm{OCH_3}$).`,
    variables: [
      { symbol: String.raw`\mathrm{Br_2 / CH_3COOH}`, meaning: String.raw`Ethanoic acid polarises $\mathrm{Br_2}$ enough on activated anisole that zero $\mathrm{FeBr_3}$ catalyst is required`, unit: String.raw`\sim 90\%\text{ para}` },
      { symbol: String.raw`\text{Friedel-Crafts}`, meaning: String.raw`Unlike phenol (which complexes/poisons $\mathrm{AlCl_3}$ badly), anisole undergoes clean F-C alkylation & acylation`, unit: String.raw`\text{Anhyd. }\mathrm{AlCl_3}` },
    ],
    validity: [
      String.raw`All four textbook EAS pathways (bromination, nitration, Friedel-Crafts alkylation, Friedel-Crafts acylation) place major product at C-4 (para).`,
    ],
    examApplication:
      String.raw`Predicting step sequence: $\mathrm{PhOH \xrightarrow{NaOH, CH_3I} A \xrightarrow{CH_3COCl/AlCl_3} B \xrightarrow{conc.\ HI,\ \Delta} C}$ (Yields $p$-hydroxyacetophenone + $\mathrm{CH_3I}$, solving Friedel-Crafts poisoning on free phenol!).`,
    iiserTips:
      String.raw`Notice that synthetic trick: protecting phenol as anisole ($\mathrm{PhOMe}$) allows smooth Friedel-Crafts acylation without $\mathrm{AlCl_3}$ coordination ruining yield, after which hot $\mathrm{HI}$ cleanly restores phenol!`,
    commonTrap:
      String.raw`Directing anisole EAS to the meta position due to oxygen's $-I$ electronegativity, or forgetting that $\mathrm{Br_2/CH_3COOH}$ needs NO $\mathrm{FeBr_3}$.`,
    crossRefs: ['alc-03', 'alc-22', 'alc-33'],
    isHighYield: true,
  },
];

// =========================================================================
// PART B: MASTER REFERENCE DATA MATRICES (8 TABLES)
// =========================================================================

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 'tbl-16-1',
    title: String.raw`Functional Group Structural Geometry & Physical Trends`,
    subtitle: String.raw`Comparing Methanol, Phenol, Dimethyl Ether, and Isomeric Boiling Points vs Aqueous Solubility`,
    headers: ['Compound', 'C--O Length (pm)', 'Bond Angle', 'Boiling Point (K)', 'Key Structural Explanation'],
    rows: [
      [String.raw`\mathrm{CH_3-OH}`, '142', String.raw`108.9^\circ`, '338', 'Lone-pair compression < 109.5 deg; strong self H-bonds'],
      [String.raw`\mathrm{C_6H_5-OH}`, '136', String.raw`109.0^\circ`, '455', String.raw`$+R$ partial $\mathrm{C=O}$ double bond + $sp^2$ C contraction`],
      [String.raw`\mathrm{CH_3-O-CH_3}`, '141', String.raw`111.7^\circ`, '248', 'Steric methyl clash > 109.5 deg; zero self H-bonds'],
      [String.raw`\mathrm{CH_3CH_2CH_2CH_2OH}`, '142', String.raw`109^\circ`, '390', 'Highest linear contact + self H-bond network'],
      [String.raw`\mathrm{C_2H_5-O-C_2H_5}`, '141', String.raw`111.7^\circ`, '307.6', 'Matches pentane bp (309 K) yet miscible 7.5 g/100 mL via H2O H-bond'],
    ],
    keyTakeaway:
      String.raw`Phenol possesses the shortest, hardest-to-cleave $\mathrm{C-O}$ bond ($136\text{ pm}$); dimethyl ether expands $\mathrm{C-O-C}$ to $111.7^\circ$ via steric methyl repulsion; ethers cannot self H-bond yet still accept H-bonds from water.`,
  },
  {
    id: 'tbl-16-2',
    title: String.raw`Bronsted Acidity Ladder ($\mathrm{p}K_a$ at $298\text{ K}$) & Diagnostic Test Matrix`,
    subtitle: String.raw`Distinguishing alcohols, phenols, nitrophenols, picric acid, and carboxylic acids quantitatively`,
    headers: ['Acidic Compound', String.raw`$\mathrm{p}K_a$ ($298\text{ K}$)`, String.raw`$\mathrm{aq.\ NaOH}$`, String.raw`$\mathrm{aq.\ NaHCO_3}$`, String.raw`$\text{Neutral }\mathrm{FeCl_3}$`, 'Stability Driver'],
    rows: [
      ['2,4,6-Trinitrophenol (Picric)', '0.38', 'Dissolves', String.raw`$\mathrm{CO_2}$ Fizz`, 'No/faint', String.raw`\text{Three }o,p\text{-}\mathrm{NO_2}\ (-R/-I)\text{ match mineral acids}`],
      [String.raw`\mathrm{CH_3COOH}\text{ (Acetic Acid)}`, '4.76', 'Dissolves', String.raw`$\mathrm{CO_2}$ Fizz`, 'Red ppt (basic)', String.raw`\text{Two equivalent oxygen atoms share } e^-`],
      [String.raw`p\text{-Nitrophenol}`, '7.15', 'Dissolves', 'No fizz', 'Violet', String.raw`$-R$ and $-I$ para nitro stabilises $\mathrm{ArO^-}$`],
      [String.raw`o\text{-Nitrophenol}`, '7.23', 'Dissolves', 'No fizz', 'Violet', String.raw`\text{Intramolecular chelate makes it slightly weaker + steam-volatile}`],
      [String.raw`m\text{-Nitrophenol}`, '8.35', 'Dissolves', 'No fizz', 'Violet', String.raw`\text{Only }-I\text{ operates from meta position}`],
      ['Phenol', '10.0', 'Dissolves', 'No fizz', 'Violet-purple', String.raw`\text{Resonance charge delocalisation (}10^6\times\text{ > ethanol)}`],
      [String.raw`p\text{-Cresol}`, '10.26', 'Dissolves', 'No fizz', 'Violet', String.raw`+I/\text{hyperconjugation methyl weakens phenol}`],
      [String.raw`\mathrm{CH_3OH / H_2O / C_2H_5OH}`, '15.5 / 15.7 / 15.9', 'Insoluble/no rxn', 'No fizz', 'Negative', String.raw`\mathrm{MeOH}\text{ slightly beats }\mathrm{H_2O}\text{; }+I\text{ EtOH weaker}`],
      [String.raw`t\text{-BuOH}\ (3^\circ)`, '18.0', 'No rxn', 'No fizz', 'Negative', String.raw`\text{Weakest aqueous acid, strongest alkoxide base } t\text{-}\mathrm{BuO^-}`],
    ],
    keyTakeaway:
      String.raw`Only acids stronger than $\mathrm{H_2CO_3}$ ($\mathrm{p}K_a < 6.35$: $\mathrm{RCOOH}$, $2,4$-DNP, Picric acid) liberate $\mathrm{CO_2}$ from $\mathrm{NaHCO_3}$; $p$-nitrophenol ($7.15$) edges chelated $o$-nitrophenol ($7.23$); methanol ($15.5$) is the sole simple alcohol more acidic than water ($15.7$).`,
  },
  {
    id: 'tbl-16-3',
    title: String.raw`Alcohol & Phenol Syntheses: Reagents, Regioselectivity & Scope`,
    subtitle: String.raw`Hydration, Hydroboration, Reduction chemoselectivity, Grignards & Cumene`,
    headers: ['Synthetic Route', 'Reagent & Conditions', 'Product Type / Regioselectivity', 'Rearrangements?', 'Signature Exam Caveat'],
    rows: [
      ['Acid Alkene Hydration', String.raw`\mathrm{dil.\ H_2SO_4\ /\ H_2O}`, 'Markovnikov alcohol', 'Yes (1,2-H/Me shifts)', 'Fails clean terminal synthesis on branched alkenes'],
      ['Hydroboration-Oxidation', String.raw`\text{1. }\mathrm{BH_3/THF},\;\text{2. }\mathrm{H_2O_2/OH^-}`, 'Anti-Markovnikov syn addition', 'ZERO rearrangements', 'Preserves intact chiral/skeletal syn geometry'],
      ['Mild Carbonyl Reduction', String.raw`\mathrm{NaBH_4\ /\ EtOH}`, 'RCHO -> 1 deg; R2CO -> 2 deg', 'None', 'Leaves -COOH, -COOR, and C=C untouched!'],
      ['Strong Hydride Reduction', String.raw`\text{1. }\mathrm{LiAlH_4/Et_2O},\;\text{2. }\mathrm{H_3O^+}`, 'Reduces acids/esters -> 1 deg ROH', 'None', 'Reacts violently with H2O/MeOH; costly industrially'],
      ['Grignard Addition', String.raw`\mathrm{RMgX / dry\ ether} \to \mathrm{H_3O^+}`, 'HCHO -> 1; RCHO -> 2; R2CO/ester -> 3', 'None', '2 equiv RMgX needed for esters; active-H kills RMgX'],
      ['Cumene Process', String.raw`\mathrm{Ar-CHMe_2 + O_2} \to \mathrm{H_3O^+}`, 'Equimolar Phenol + Acetone', '1,2-Ph migration on O', 'Supplies bulk industrial phenol + acetone together'],
    ],
    keyTakeaway:
      String.raw`Use Hydroboration for rearrangement-free anti-Markovnikov syn alcohols; use $\mathrm{NaBH_4}$ when esters/acids must survive; remember Cumene hydroperoxide always co-produces Acetone alongside Phenol.`,
  },
  {
    id: 'tbl-16-4',
    title: String.raw`Alcohol $1^\circ, 2^\circ, 3^\circ$ Discrimination & Oxidation Matrix`,
    subtitle: String.raw`Contrasting $\mathrm{O-H}$ cleavage, $\mathrm{C-O}$ carbocation rates, PCC, dehydration, and Cu/$573\text{ K}$`,
    headers: ['Test / Reagent', 'Bond Cleaved / Mech', String.raw`$1^\circ$ Alcohol`, String.raw`$2^\circ$ Alcohol`, String.raw`$3^\circ$ Alcohol`],
    rows: [
      [String.raw`\text{Lucas (}\mathrm{HCl/ZnCl_2}\text{)}`, String.raw`\mathrm{C-O}\;(S_N1)`, 'No cold cloudiness (except Benzyl/Allyl)', 'Turbid in ~5 min', 'Instant white cloudiness (0 s)'],
      [String.raw`\text{Heated Cu / }573\text{ K}`, 'Vapour catalysis', String.raw`\mathrm{RCHO + H_2}`, String.raw`\mathrm{R_2CO + H_2}`, String.raw`\text{Alkene + }\mathrm{H_2O}\text{ (Dehydration!)}`],
      [String.raw`\mathrm{PCC / CH_2Cl_2}`, 'Anhydrous Cr(VI)', String.raw`\mathrm{RCHO}\text{ (stops!)}`, String.raw`\mathrm{R_2CO}`, 'No mild reaction'],
      [String.raw`\mathrm{KMnO_4}\text{ or }\mathrm{CrO_3/H^+}`, 'Strong aqueous Ox', String.raw`\mathrm{RCOOH}`, String.raw`\mathrm{R_2CO}`, 'Resists mild; C-C cleaves if hot acid'],
      [String.raw`\text{Fischer Esterification}`, String.raw`\mathrm{O-H}\text{ cleavage}`, 'Fastest rate', 'Moderate', 'Slowest (steric hindrance)'],
      [String.raw`\mathrm{H_2SO_4}\text{ Dehydration}`, String.raw`\mathrm{C-O}\;(E1/S_N2)`, String.raw`413\text{ K}\to\text{Ether};\ 443\text{ K}\to\text{Alkene}`, '440 K -> Alkene (85% H3PO4)', '358 K -> Alkene fastest (20% H3PO4)'],
    ],
    keyTakeaway:
      String.raw`Always watch the two classic traps: $1^\circ$ benzyl/allyl alcohols yield instant Lucas turbidity ($*$), and $3^\circ$ alcohols dehydrate to alkenes over heated $\mathrm{Cu / 573\text{ K}}$ rather than giving "no reaction" or ketones.`,
  },
  {
    id: 'tbl-16-5',
    title: String.raw`Phenol Ring Reactions: Reagents, Solvents & Named Outcomes`,
    subtitle: String.raw`High-yield EAS solvent control, Kolbe, Reimer-Tiemann, Zn distillation & Aspirin/Salol derivatives`,
    headers: ['Reaction / Reagent', 'Intermediate / Active Species', 'Major Product(s)', 'Condition / Solvents', 'Critical Exam Note'],
    rows: [
      [String.raw`\mathrm{Br_2 / CS_2\ (273 K)}`, 'Neutral PhOH mono-EAS', 'p-Bromophenol (major) + o-', 'Low-polarity apolar', 'No FeBr3 needed due to +R OH'],
      [String.raw`\mathrm{Br_2 / H_2O}`, String.raw`Ionised $\mathrm{ArO^-}$ (phenoxide)`, '2,4,6-Tribromophenol (white ppt)', 'Aqueous bromine', 'Acidic enough to fizz with NaHCO3'],
      [String.raw`\text{dil. }\mathrm{HNO_3}\ (298\text{ K})`, 'Nitronium + ring EAS', 'o- + p-Nitrophenol', 'Aqueous dil. acid', 'Separate via steam distillation (o volatile)'],
      [String.raw`\mathrm{H_2SO_4}\text{ then }\mathrm{conc.\ HNO_3}`, 'Phenol-2,4-disulfonic', 'Picric acid (high yield)', 'Two-step protection', 'Direct conc. HNO3 destroys yield via oxidation'],
      ['Kolbe Reaction', String.raw`\mathrm{Na^+}-chelated phenoxide`, 'Salicylic acid (2-HO-PhCOOH)', 'NaOH + CO2, 400 K, 4-7 atm', 'Acetylate + Ac2O -> Aspirin'],
      ['Reimer-Tiemann', String.raw`\mathrm{:CCl_2}\text{ dichlorocarbene}`, 'Salicylaldehyde (o-HO-PhCHO)', String.raw`$\mathrm{CHCl_3 + aq.\ NaOH} \to \mathrm{H^+}$`, String.raw`With $\mathrm{CCl_4/NaOH}$ gives Salicylic acid`],
      [String.raw`\mathrm{Zn\ dust}/\Delta\text{ vs }\mathrm{Na_2Cr_2O_7}`, 'Deoxygenation vs ring Ox', 'Benzene vs p-Benzoquinone', 'Heat vs acidic dichromate', String.raw`$\mathrm{Zn}$ removes phenol O back to $\mathrm{C_6H_6}$`],
    ],
    keyTakeaway:
      String.raw`Kolbe ($\mathrm{CO_2}$) produces salicylic ACID; Reimer-Tiemann ($\mathrm{CHCl_3}$ via neutral $:\mathrm{CCl_2}$) produces salicylALDEHYDE; changing $\mathrm{Br_2}$ solvent from $\mathrm{CS_2}$ to water switches mono-$p$-bromo to $2,4,6$-tribromo.`,
  },
  {
    id: 'tbl-16-6',
    title: String.raw`Commercial Alcohols (Methanol & Ethanol) Synthesis & Benchmarks`,
    subtitle: String.raw`Industrial catalytic parameters, yeast enzymes, azeotropic composition, and denaturation`,
    headers: ['Alcohol', 'Industrial Feedstock', 'Catalyst / Enzyme & Conditions', 'Key Metrics / Limits', 'Toxicity / Additives'],
    rows: [
      ['Methanol (Wood Spirit)', String.raw`\mathrm{CO + 2\,H_2}\text{ (Syngas)}`, String.raw`\mathrm{ZnO-Cr_2O_3},\;573-673\text{ K},\;200-300\text{ atm}`, 'Clear toxic solvent', 'Metabolises to HCHO + HCOOH -> Blindness'],
      ['Ethanol Step 1', String.raw`\mathrm{C_{12}H_{22}O_{11} + H_2O}\text{ (Molasses)}`, 'Invertase (yeast)', 'Equimolar Glucose + Fructose', 'Requires anaerobic conditions (air -> vinegar)'],
      ['Ethanol Step 2', String.raw`\mathrm{C_6H_{12}O_6}\text{ (Hexoses)}`, 'Zymase (yeast)', String.raw`4\,\mathrm{EtOH + 4CO_2};\ \text{stops at } 14\%`, 'Above 14% ethanol kills yeast'],
      ['Rectified / Denatured', 'Fermentation distillate', 'Fractional distillation', '95% Ethanol / 5% H2O azeotrope', 'Add CuSO4 (blue) + Pyridine (+ MeOH) to denature'],
    ],
    keyTakeaway:
      String.raw`Methanol relies on syngas + $\mathrm{ZnO-Cr_2O_3}$ and blinds via $\mathrm{HCHO/HCOOH}$; molasses fermentation runs Invertase then Zymase anaerobically until $14\%$ ethanol halts yeast, then distils to the $95\%$ azeotrope.`,
  },
  {
    id: 'tbl-16-7',
    title: String.raw`Williamson Ether Synthesis Pairing & Hot $\mathrm{HI}$ Cleavage Rule Matrix`,
    subtitle: String.raw`Predicting $S_N2$ success vs $E2$ collapse in Williamson and $S_N2/S_N1/\mathrm{Ar-O}$ pathways in $\mathrm{HI}$`,
    headers: ['Target Ether / Substrate', 'Valid Williamson Pair', 'Invalid Williamson Result', String.raw`$+\ 1\text{ eq.\ }\mathrm{HI}\ (\Delta)$`, 'Governing Mechanism'],
    rows: [
      [String.raw`\mathrm{CH_3-O-C_2H_5}`, String.raw`\mathrm{EtONa + CH_3Br}`, 'Either pair works cleanly', String.raw`\mathrm{CH_3I + C_2H_5OH}`, String.raw`Both $1^\circ$ give $S_N2$ onto smaller $\mathrm{CH_3}$`],
      [String.raw`\mathrm{t\text{-}Bu-O-CH_3}`, String.raw`t\text{-}\mathrm{BuONa + CH_3I}`, String.raw`\mathrm{MeONa + t\text{-}BuBr} \to \text{Isobutene}`, String.raw`t\text{-}\mathrm{BuI + CH_3OH}`, String.raw`Williamson $S_N2$; HI cleavage $S_N1$ via $t\text{-}\mathrm{Bu^+}$`],
      [String.raw`\mathrm{Ph-O-CH_3}\text{ (Anisole)}`, String.raw`\mathrm{PhONa + CH_3I}`, String.raw`\mathrm{PhBr + MeONa} \to \text{No rxn}`, String.raw`\mathrm{PhOH + CH_3I}`, String.raw`$sp^2$ $\mathrm{Ar-O}$ never breaks in Williamson or HI`],
      [String.raw`\mathrm{PhCH_2-O-C_2H_5}`, String.raw`\mathrm{EtONa + PhCH_2Br}`, 'Both routes viable (fast benzyl)', String.raw`\mathrm{PhCH_2I + C_2H_5OH}`, String.raw`Benzylic $S_N1$ cleavage beats $1^\circ$ $\mathrm{C_2H_5}$`],
      [String.raw`\mathrm{Ph-O-Ph}\text{ (Diphenyl)}`, 'Requires Ullmann/Cu high heat', 'Fails Williamson completely', 'No cleavage (resists)', String.raw`Both $\mathrm{C}(sp^2)-\mathrm{O}$ bonds fortified by $+R$`],
    ],
    keyTakeaway:
      String.raw`Williamson requires the halide to be methyl or $1^\circ$ (keeping $3^\circ$/aryl on alkoxide); hot $\mathrm{HI}$ always preserves Phenol on aryl ethers, sends iodine to $3^\circ$/benzyl via $S_N1$, and sends iodine to the smaller alkyl via $S_N2$.`,
  },
  {
    id: 'tbl-16-8',
    title: String.raw`Anisole ($\mathrm{PhOCH_3}$) Electrophilic Aromatic Substitution Summary`,
    subtitle: String.raw`High $+R$ activation ($o/p$-directing, p-major) without FeBr3 in bromination`,
    headers: ['Reaction Type', 'Reagents & Catalyst', 'Major Product (~yield)', 'Minor Product', 'Special Advantage vs Phenol'],
    rows: [
      ['Bromination', String.raw`\mathrm{Br_2 / CH_3COOH}`, '4-Bromoanisole (~90%)', '2-Bromoanisole (~10%)', 'Proceeds cleanly WITHOUT FeBr3'],
      ['Nitration', String.raw`\mathrm{conc.\ HNO_3 + H_2SO_4}`, '4-Nitroanisole (major)', '2-Nitroanisole', 'Clean nitration without oxidative tar!'],
      ['Friedel-Crafts Alkylation', String.raw`\mathrm{CH_3Cl / anhyd.\ AlCl_3}`, '4-Methoxytoluene (major)', '2-Methoxytoluene', 'Protects -OH from AlCl3 salt precipitation'],
      ['Friedel-Crafts Acylation', String.raw`\mathrm{CH_3COCl / anhyd.\ AlCl_3}`, '4-Methoxyacetophenone', '2-Methoxyacetophenone', 'Cleaves cleanly + HI -> p-HO-acetophenone'],
    ],
    keyTakeaway:
      String.raw`Methoxy ($-\mathrm{OCH_3}$) behaves as a strong $+R$ activator (o/p-directing, p-major) while resisting the severe $\mathrm{HNO_3}$ ring oxidation and $\mathrm{AlCl_3}$ coordination poisoning of unprotected phenol.`,
  },
];

// =========================================================================
// PART C: 25 HIGH-RISK EXAM TRAPS (EXAMINER MISCONCEPTIONS)
// =========================================================================

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'tr-16-01',
    category: 'Classification Trap',
    severity: 'critical',
    title: String.raw`Mistaking Benzyl Alcohol for a Phenol or Cresols for Alcohols`,
    description:
      String.raw`An aromatic ring next to $-\mathrm{OH}$ does not automatically define a phenol; the carbon directly bonded to oxygen determines hybridisation and acidity.`,
    wrongAssumption:
      String.raw`Grouping benzyl alcohol ($\mathrm{C_6H_5CH_2OH}$) as a phenol or classifying $o$-cresol ($\mathrm{CH_3C_6H_4OH}$) as a $1^\circ$ alcohol.`,
    correctRule:
      String.raw`Benzyl alcohol places $-\mathrm{OH}$ on $sp^3$ carbon (neutral alcohol: insoluble in $\mathrm{NaOH}$, negative $\mathrm{FeCl_3}$); cresols place $-\mathrm{OH}$ directly on the $sp^2$ benzene ring (true acidic phenols).`,
    trapScenario:
      String.raw`Q: Distinguish benzyl alcohol from $p$-cresol ($\mathrm{C_7H_8O}$ isomer) with one test. Answer: neutral $\mathrm{FeCl_3}$ (violet only with $p$-cresol) or aqueous $\mathrm{NaOH}$ solubility.`,
  },
  {
    id: 'tr-16-02',
    category: 'Nomenclature Trap',
    severity: 'medium',
    title: String.raw`IUPAC Alkoxyalkane Chain Assignment & Diol Consonant '-e'`,
    description:
      String.raw`Small naming rules regularly appear in IISER IAT Section-A quick eliminations.`,
    wrongAssumption:
      String.raw`Naming $\mathrm{CH_3OC_3H_7}$ as "1-propoxymethane" or dropping 'e' in "ethan-1,2-diol".`,
    correctRule:
      String.raw`The smaller alkyl forms the -oxy substituent on the longer alkane (1-methoxypropane); when the suffix starts with a consonant (-diol / -triol), retain the trailing -e (ethane-1,2-diol).`,
    trapScenario:
      String.raw`Q: Strict IUPAC name of ethylene glycol + $\mathrm{CH_3CH_2OCH_3}$? Ethane-1,2-diol and methoxyethane.`,
  },
  {
    id: 'tr-16-03',
    category: 'Bond Angle & Length',
    severity: 'high',
    title: String.raw`Expecting Dimethyl Ether Angle $\le 109.5^\circ$ & Phenol $\mathrm{C-O}$ Longer`,
    description:
      String.raw`Because water compresses to $104.5^\circ$ via lone-pair repulsion, students force dimethyl ether below $109.5^\circ$ as well.`,
    wrongAssumption:
      String.raw`Saying $\mathrm{C-O-C}$ in $\mathrm{CH_3OCH_3}$ is $104.5^\circ$ (or linear $180^\circ$) and phenol's $\mathrm{C-O}$ matches ethanol ($142\text{ pm}$).`,
    correctRule:
      String.raw`Repulsion between two bulky methyl groups opens $\mathrm{CH_3-O-CH_3}$ ABOVE tetrahedral to $111.7^\circ$ (leaving it polar $\mu \approx 1.18\text{ D}$), while $+R$ and $sp^2$ contract phenol $\mathrm{C-O}$ to $136\text{ pm}$.`,
    trapScenario:
      String.raw`Q: Order $\mathrm{C-O-H / C-O-C}$ bond angles cleanly: Water ($104.5^\circ$) $<$ Methanol ($108.9^\circ$) $<$ Phenol ($109.0^\circ$) $<$ Dimethyl ether ($111.7^\circ$).`,
  },
  {
    id: 'tr-16-04',
    category: 'Physical Properties',
    severity: 'medium',
    title: String.raw`Equating Low Ether Boiling Point With Aqueous Insolubility`,
    description:
      String.raw`Diethyl ether boils $82\text{ K}$ lower than $1$-butanol, tempting students to assume it behaves just like pentane in water.`,
    wrongAssumption:
      String.raw`Predicting diethyl ether is completely insoluble in water like $n$-pentane.`,
    correctRule:
      String.raw`Ethers lack $-\mathrm{OH}$ hydrogen donors so they cannot self H-bond ($\text{bp } 307.6\text{ K}$), YET ether oxygen lone pairs accept H-bonds FROM water ($\text{solubility } 7.5\text{ g}/100\text{ mL}$, matching $1$-butanol!).`,
    trapScenario:
      String.raw`Q: Compare bp and water solubility of butan-1-ol vs ethoxyethane ($\mathrm{C_4H_{10}O}$ isomers). Huge bp gap ($390\text{ vs }307.6\text{ K}$), nearly identical solubility!`,
  },
  {
    id: 'tr-16-05',
    category: 'Alkene Hydration Shifts',
    severity: 'critical',
    title: String.raw`Missing Carbocation Shifts in Dilute Acid Hydration vs $\mathrm{BH_3/THF}$`,
    description:
      String.raw`Both acid hydration ($\mathrm{H_2O/H^+}$) and hydroboration-oxidation add $\mathrm{H_2O}$ across $\mathrm{C=C}$, yet regioselectivity AND skeletal integrity diverge dramatically.`,
    wrongAssumption:
      String.raw`Writing 3-methylbutan-2-ol from 3-methylbut-1-ene + dil. $\mathrm{H_2SO_4}$ without rearrangement, or ignoring syn stereochemistry in hydroboration.`,
    correctRule:
      String.raw`Dilute acid generates a $2^\circ$ carbocation that shifts ($1,2$-$\mathrm{H^-}$) into $3^\circ$ 2-methylbutan-2-ol; hydroboration ($\mathrm{BH_3/THF}$ then $\mathrm{H_2O_2/OH^-}$) is strictly concerted anti-Markovnikov syn with ZERO rearrangements.`,
    trapScenario:
      String.raw`Q: Major product from 3-methylbut-1-ene with (a) $\mathrm{H_2O/H_2SO_4}$ vs (b) $\mathrm{B_2H_6/THF + H_2O_2/OH^-}$? (a) 2-methylbutan-2-ol; (b) 3-methylbutan-1-ol.`,
  },
  {
    id: 'tr-16-06',
    category: 'Hydride Chemoselectivity',
    severity: 'critical',
    title: String.raw`Attempting Acid or Ester Reduction Using Mild $\mathrm{NaBH_4}$`,
    description:
      String.raw`On bifunctional keto-esters or aldehyde-carboxylic acids, reagent choice cleanly cuts one carbonyl or both.`,
    wrongAssumption:
      String.raw`Using $\mathrm{NaBH_4}$ to reduce ethyl benzoate or ethanoic acid into alcohols.`,
    correctRule:
      String.raw`$\mathrm{NaBH_4}$ reduces ONLY aldehydes, ketones, and acyl chlorides (leaving $-\mathrm{COOH}$, $-\mathrm{COOR}$, and $-\mathrm{NO_2}$ untouched); reducing acids or esters requires anhydrous $\mathrm{LiAlH_4}$.`,
    trapScenario:
      String.raw`Q: $\mathrm{CH_3COCH_2CH_2COOC_2H_5}$ $+\ \mathrm{NaBH_4/EtOH}$ yields ethyl 4-hydroxypentanoate (ester survives!), whereas $\mathrm{LiAlH_4}$ yields pentane-1,4-diol + ethanol.`,
  },
  {
    id: 'tr-16-07',
    category: 'Grignard Carbonyl Trap',
    severity: 'critical',
    title: String.raw`$\mathrm{RMgX + HCHO}$ Product Degree & Acid Protonolysis Trap`,
    description:
      String.raw`One missed carbon count or active $-\mathrm{OH}$ turns Grignard reactions completely upside down.`,
    wrongAssumption:
      String.raw`Claiming $\mathrm{RMgX + HCHO}$ makes a $2^\circ$ alcohol, or mixing $\mathrm{CH_3MgBr + CH_3COOH}$ expecting tert-butanol.`,
    correctRule:
      String.raw`Formaldehyde ($\mathrm{HCHO}$) gives $1^\circ$ $\mathrm{RCH_2OH}$; higher aldehydes give $2^\circ$; ketones and esters ($2\text{ equiv}$) give $3^\circ$. Free carboxylic acids/phenols/alcohols immediately protonate $\mathrm{RMgX}$ into alkane ($\mathrm{CH_4}$)!`,
    trapScenario:
      String.raw`Q: Product of $\mathrm{CH_3CH_2MgBr}$ + excess $\mathrm{HCOOCH_3}$? Ethyl formate ($\mathrm{H-COOR}$) reacts twice with $\mathrm{EtMgBr}$ giving $2^\circ$ pentan-3-ol!`,
  },
  {
    id: 'tr-16-08',
    category: 'Cumene Process',
    severity: 'high',
    title: String.raw`Missing Acetone Co-Product or Drawing Acetophenone from Cumene`,
    description:
      String.raw`NCERT highlights the Cumene hydroperoxide process precisely because it solves industrial waste by generating two premier chemicals.`,
    wrongAssumption:
      String.raw`Guessing benzene hydroperoxide gives methanol + acetophenone or forgetting the ketone byproduct.`,
    correctRule:
      String.raw`Acid-catalysed Hock cleavage migrates phenyl ($-\mathrm{C_6H_5}$) onto oxygen cleanly co-producing equimolar Phenol and Acetone ($\mathrm{CH_3COCH_3}$).`,
    trapScenario:
      String.raw`Q: Compound X ($\mathrm{C_9H_{12}}$) undergoes air autoxidation then acid hydrolysis giving Phenol and a ketone giving a positive Iodoform test. Identify X = Cumene and ketone = Acetone.`,
  },
  {
    id: 'tr-16-09',
    category: 'Alcohol vs Water Acidity',
    severity: 'critical',
    title: String.raw`Ranking Ethanol More Acidic Than Water ($\mathrm{p}K_a$ Inversion Error)`,
    description:
      String.raw`Knowing ethanol reacts violently with sodium metal leads students to rank alcohols ahead of water or misapply gas-phase ordering to aqueous solution.`,
    wrongAssumption:
      String.raw`Ranking acid strength in water as $3^\circ > 2^\circ > 1^\circ > \mathrm{H_2O}$ or claiming $\mathrm{EtOH}$ beats $\mathrm{H_2O}$.`,
    correctRule:
      String.raw`Electron-donating $+I$ ethyl/alkyl groups destabilise $\mathrm{RO^-}$ and hurt solvation: aqueous acid strength is $\mathrm{CH_3OH}\ (15.5) > \mathrm{H_2O}\ (15.7) > \mathrm{EtOH}\ (15.9) > 2^\circ > t\text{-BuOH}\ (18.0)$. Gas phase reverses ($3^\circ > 2^\circ > 1^\circ$).`,
    trapScenario:
      String.raw`Q: Explain why $\mathrm{C_2H_5ONa + H_2O}$ regenerates ethanol quantitatively: water is a stronger Bronsted acid than ethanol, so hydroxide is a weaker base than ethoxide.`,
  },
  {
    id: 'tr-16-10',
    category: 'Nitrophenol Comparison',
    severity: 'high',
    title: String.raw`o-Nitrophenol vs p-Nitrophenol: Acidity and Steam Volatility`,
    description:
      String.raw`Intramolecular H-bonding simultaneously controls boiling point AND reverses the naive proximity acidity guess.`,
    wrongAssumption:
      String.raw`Ranking $o$-nitrophenol more acidic than $p$-nitrophenol AND higher boiling than $p$-nitrophenol.`,
    correctRule:
      String.raw`Intramolecular chelation in $o$-nitrophenol weakens intermolecular attraction (making it steam-volatile, low bp) AND stabilises the neutral reactant $\mathrm{O-H}$ bond slightly, making $p$-nitrophenol ($\mathrm{p}K_a\ 7.15$) marginally stronger than $o$-nitrophenol ($7.23$). Both easily beat $m$-nitrophenol ($8.35$).`,
    trapScenario:
      String.raw`Q: How are $o$- and $p$-nitrophenol separated cleanly after dil. $\mathrm{HNO_3}$ nitration, and which distils over first? By steam distillation; $o$-nitrophenol distils first!`,
  },
  {
    id: 'tr-16-11',
    category: 'NaHCO3 Solubility Threshold',
    severity: 'critical',
    title: String.raw`Expecting Unsubstituted Phenol to Effervesce $\mathrm{CO_2}$ in $\mathrm{NaHCO_3}$`,
    description:
      String.raw`Knowing phenol is strongly acidic vs alcohols misleads students into assuming it passes the standard carboxylic acid bicarbonate test.`,
    wrongAssumption:
      String.raw`Claiming phenol releases $\mathrm{CO_2}$ with $\mathrm{NaHCO_3}$ or that picric acid cannot dissolve in $\mathrm{NaHCO_3}$.`,
    correctRule:
      String.raw`Effervescence requires $\mathrm{p}K_a < \mathrm{p}K_{a1}(\mathrm{H_2CO_3}) = 6.35$: phenol ($10.0$) and mononitrophenols ($7.15$) dissolve in $\mathrm{NaOH}$ ONLY and fail $\mathrm{NaHCO_3}$, while carboxylic acids ($4.76$), $2,4$-DNP ($4.0$), and Picric acid ($0.38$) release $\mathrm{CO_2}$!`,
    trapScenario:
      String.raw`Q: Among phenol, $p$-nitrophenol, picric acid, and benzoic acid, how many evolve $\mathrm{CO_2}$ with aq. $\mathrm{NaHCO_3}$? Answer: ONLY 2 (picric acid and benzoic acid)!`,
  },
  {
    id: 'tr-16-12',
    category: 'Meta Methoxy Phenomenon',
    severity: 'high',
    title: String.raw`Treating $m$-Methoxyphenol as Weaker Than Phenol`,
    description:
      String.raw`Resonance ($+R$) acts only at ortho/para positions, leaving pure inductive effects operative from meta.`,
    wrongAssumption:
      String.raw`Calling $-\mathrm{OCH_3}$ an electron-donating substituent at ALL ring positions.`,
    correctRule:
      String.raw`At para, $+R > -I$ weakens acidity ($p$-methoxyphenol $\mathrm{p}K_a = 10.21 > 10.0$); at meta, resonance cannot reach the phenoxide oxygen, so $-I$ of oxygen wins alone making $m$-methoxyphenol ($\mathrm{p}K_a = 9.65$) MORE acidic than phenol!`,
    trapScenario:
      String.raw`Q: Arrange phenol, $p$-methoxyphenol, and $m$-methoxyphenol by acidity: $p$-OMe ($10.21$) $<$ Phenol ($10.0$) $<$ $m$-OMe ($9.65$).`,
  },
  {
    id: 'tr-16-13',
    category: 'Esterification vs Lucas',
    severity: 'high',
    title: String.raw`Reversing Alcohol Degree Reactivity Across $\mathrm{O-H}$ vs $\mathrm{C-O}$ Reactions`,
    description:
      String.raw`Students blur $1^\circ > 2^\circ > 3^\circ$ (esterification) with $3^\circ > 2^\circ > 1^\circ$ (Lucas / HX).`,
    wrongAssumption:
      String.raw`Claiming tert-butanol esterifies fastest with acetic acid or thinking Lucas breaks the $\mathrm{O-H}$ bond.`,
    correctRule:
      String.raw`Esterification breaks $\mathrm{O-H}$ (nucleophilic attack by alcohol on acid $\implies$ hindered $3^\circ$ slowest, $1^\circ$ fastest); Lucas breaks $\mathrm{C-O}$ ($S_N1$ carbocation $\implies 3^\circ$ instantaneous, $1^\circ$ cold negative).`,
    trapScenario:
      String.raw`Q: Isotopic $\mathrm{CH_3COOH + CH_3^{18}OH \xrightarrow{H^+}}$ locates $^{18}\mathrm{O}$ in which product? Methyl ethanoate ($\mathrm{CH_3CO^{18}OCH_3}$), confirming $\mathrm{O-H}$ cleavage of alcohol.`,
  },
  {
    id: 'tr-16-14',
    category: 'Lucas SN1 Exemption',
    severity: 'critical',
    title: String.raw`Predicting Benzyl & Allyl Alcohols Fail Cold Lucas Reagent`,
    description:
      String.raw`Textbook summaries state "$1^\circ$ alcohols give zero cold turbidity", hiding the resonance-stabilised primary cases.`,
    wrongAssumption:
      String.raw`Waiting forever for benzyl alcohol ($\mathrm{PhCH_2OH}$) to turn cloudy in $\mathrm{HCl/ZnCl_2}$.`,
    correctRule:
      String.raw`Because $\mathrm{PhCH_2^+}$ and $\mathrm{CH_2=CH-CH_2^+}$ match $3^\circ$ carbocations in resonance stability, BOTH $1^\circ$ benzyl alcohol and $1^\circ$ allyl alcohol turn cloudy IMMEDIATELY with cold Lucas reagent!`,
    trapScenario:
      String.raw`Q: How can you verify whether an unknown instant-Lucas alcohol ($\mathrm{C_7H_8O}$) is a $3^\circ$ alcohol vs benzyl alcohol? $1^\circ$ benzyl alcohol reduces $\mathrm{PCC}$ cleanly to benzaldehyde!`,
  },
  {
    id: 'tr-16-15',
    category: 'Dehydration & Cu 573 K',
    severity: 'critical',
    title: String.raw`Hot Cu ($573\text{ K}$) $3^\circ$ Alkene Trap & $\mathrm{H_2SO_4}$ $413/443\text{ K}$ Flip`,
    description:
      String.raw`Copper vapours behave identically to mild oxidation for $1^\circ/2^\circ$ alcohols, then suddenly shift reaction class completely on $3^\circ$.`,
    wrongAssumption:
      String.raw`Writing "No reaction" for tert-butanol + $\mathrm{Cu / 573 K}$, or trying to dehydrate $2$-butanol to di-sec-butyl ether at $413\text{ K}$.`,
    correctRule:
      String.raw`Over $\mathrm{Cu / 573 K}$: $1^\circ \to \mathrm{RCHO}$, $2^\circ \to \mathrm{R_2CO}$, $3^\circ \to$ Alkene + $\mathrm{H_2O}$ (dehydration!). In $\mathrm{H_2SO_4}$ at $413\text{ K}$, ONLY excess $1^\circ$ ethanol yields ether; $2^\circ/3^\circ$ dehydrate strictly to alkenes.`,
    trapScenario:
      String.raw`Q: Compare reagents turning $(CH_3)_3\mathrm{COH}$ into 2-methylpropene: dil. $20\%\ \mathrm{H_3PO_4}$ ($358\text{ K}$) AND heated $\mathrm{Cu}$ at $573\text{ K}$ BOTH give 2-methylpropene!`,
  },
  {
    id: 'tr-16-16',
    category: 'PCC vs Aqueous Cr(VI)',
    severity: 'high',
    title: String.raw`Over-Oxidising Allylic Alcohols With $\mathrm{KMnO_4}$ Instead of $\mathrm{PCC}$`,
    description:
      String.raw`$\mathrm{KMnO_4}$ and hot acidic dichromate aggressively cleave $\mathrm{C=C}$ bonds and hydrate aldehydes to carboxylic acids.`,
    wrongAssumption:
      String.raw`Using acidic $\mathrm{KMnO_4}$ to prepare propenal from prop-2-en-1-ol or hexanal from hexan-1-ol.`,
    correctRule:
      String.raw`Anhydrous $\mathrm{PCC}$ in dry $\mathrm{CH_2Cl_2}$ preserves $\mathrm{C=C}$ and prevents aldehyde hydration, yielding $\alpha,\beta$-unsaturated or saturated aldehydes cleanly in high yield.`,
    trapScenario:
      String.raw`Q: Reagent of choice for $\mathrm{CH_3CH=CH-CH_2OH \to CH_3CH=CH-CHO}$? Only $\mathrm{PCC}$ (or $\mathrm{MnO_2}$)!`,
  },
  {
    id: 'tr-16-17',
    category: 'Phenol Bromination Solvents',
    severity: 'critical',
    title: String.raw`Reversing $\mathrm{Br_2 / CS_2}$ vs $\mathrm{Br_2 / H_2O}$ on Phenol`,
    description:
      String.raw`Unlike benzene (which needs $\mathrm{FeBr_3}$), phenol brominates spontaneously, with solvent polarity strictly setting the mono vs trisubstitution stop.`,
    wrongAssumption:
      String.raw`Expecting monobromophenol in water or 2,4,6-tribromophenol in $\mathrm{CS_2}$, or demanding $\mathrm{FeBr_3}$ catalyst.`,
    correctRule:
      String.raw`In apolar $\mathrm{CS_2/CHCl_3}$ ($273\text{ K}$), unionised phenol gives mainly $p$-bromophenol; in polar water, ionised phenoxide gives an immediate white ppt of $2,4,6$-tribromophenol.`,
    trapScenario:
      String.raw`Q: Product when salicylic acid reacts with excess bromine water? Decarboxylative bromination gives $2,4,6$-tribromophenol + $\mathrm{CO_2}\uparrow$!`,
  },
  {
    id: 'tr-16-18',
    category: 'Picric Synthesis Guard',
    severity: 'medium',
    title: String.raw`Direct Conc. $\mathrm{HNO_3}$ Oxidation Trap in Picric Acid Prep`,
    description:
      String.raw`Writing the single-step arrow in notebooks omits the severe oxidative destruction caused by hot $\mathrm{HNO_3}$ on an unprotected phenol ring.`,
    wrongAssumption:
      String.raw`Saying heating phenol directly with conc. $\mathrm{HNO_3 + H_2SO_4}$ gives $> 90\%$ picric acid.`,
    correctRule:
      String.raw`Warming phenol first with $\mathrm{conc.\ H_2SO_4}$ creates phenol-$2,4$-disulfonic acid (deactivating the ring against $\mathrm{HNO_3}$ oxidation), followed by $\mathrm{conc.\ HNO_3}$ ipso-replacing $-\mathrm{SO_3H}$ in high yield.`,
    trapScenario:
      String.raw`Q: Why is phenol sulfonated prior to industrial nitration to picric acid? To prevent oxidative ring cleavage by hot conc. $\mathrm{HNO_3}$.`,
  },
  {
    id: 'tr-16-19',
    category: 'Kolbe & Reimer-Tiemann',
    severity: 'critical',
    title: String.raw`Swapping Kolbe vs Reimer-Tiemann Products or Picking $\mathrm{CCl_3^-}$`,
    description:
      String.raw`One electrophile gives an acid, the other gives an aldehyde -- and the active carbene carries NO charge!`,
    wrongAssumption:
      String.raw`Calling $\mathrm{CCl_3^-}$ the attacking intermediate in Reimer-Tiemann, or writing salicylaldehyde from Kolbe ($\mathrm{NaOH + CO_2}$).`,
    correctRule:
      String.raw`Kolbe ($\mathrm{NaOH + CO_2}$, $400\text{ K}$) $\to$ Salicylic acid; Reimer-Tiemann ($\mathrm{CHCl_3 + NaOH}$) attacks via neutral singlet $\mathrm{:CCl_2}$ (dichlorocarbene) $\to$ Salicylaldehyde (while $\mathrm{CCl_4 + NaOH} \to$ Salicylic acid).`,
    trapScenario:
      String.raw`Q: What species acts as the true electrophile in Reimer-Tiemann reaction? Neutral dichlorocarbene ($\mathrm{:CCl_2}$, $6$ valence $e^-$).`,
  },
  {
    id: 'tr-16-20',
    category: 'Aspirin vs Wintergreen vs Zn',
    severity: 'high',
    title: String.raw`Acetylating vs Esterifying Salicylic Acid & Phenol + Zn Dust`,
    description:
      String.raw`Salicylic acid holds BOTH a phenolic $-\mathrm{OH}$ and a carboxylic $-\mathrm{COOH}$, yielding distinct drugs depending on which group reacts.`,
    wrongAssumption:
      String.raw`Thinking Aspirin tests positive with neutral $\mathrm{FeCl_3}$, or phenol + $\mathrm{Zn}$ dust gives cyclohexanol.`,
    correctRule:
      String.raw`$\mathrm{Ac_2O}$ masks phenolic $-\mathrm{OH}$ giving Aspirin (positive $\mathrm{NaHCO_3}$, negative $\mathrm{FeCl_3}$); $\mathrm{CH_3OH/H^+}$ masks $-\mathrm{COOH}$ giving methyl salicylate (positive $\mathrm{FeCl_3}$, negative $\mathrm{NaHCO_3}$). Phenol + $\mathrm{Zn}/\Delta \to$ Benzene.`,
    trapScenario:
      String.raw`Q: Which pairs give effervescence with $\mathrm{NaHCO_3}$ AND purple $\mathrm{FeCl_3}$ colour simultaneously? Salicylic acid passes both; Aspirin passes only bicarbonate!`,
  },
  {
    id: 'tr-16-21',
    category: 'Commercial Alcohol Limits',
    severity: 'medium',
    title: String.raw`Invertase vs Zymase Enzymes & $95\%$ Rectified Azeotrope`,
    description:
      String.raw`Distinguishing fermentation limits ($14\%$), constant-boiling azeotropes ($95\%$), and blindness chemistry.`,
    wrongAssumption:
      String.raw`Saying yeast makes $95\%$ ethanol directly or that fractional distillation gives $100\%$ absolute ethanol.`,
    correctRule:
      String.raw`Invertase hydrolyses sucrose $\to$ hexoses; anaerobic Zymase ferments to max $14\%$ ethanol; simple fractional distillation stops at $95\%$ rectified spirit azeotrope ($78.1^\circ\mathrm{C}$). Methanol causes blindness via metabolic $\mathrm{HCHO/HCOOH}$.`,
    trapScenario:
      String.raw`Q: What three additives create classic industrial denatured spirit? Ethanol + copper sulfate (colour) + pyridine (foul odour) (+ optional methanol).`,
  },
  {
    id: 'tr-16-22',
    category: 'Williamson E2 Collapse',
    severity: 'critical',
    title: String.raw`Picking $3^\circ$ Alkyl Halide + Alkoxide in Williamson Synthesis`,
    description:
      String.raw`Even after checking stoichiometric formulas, choosing the wrong leaving-group partner completely wipes out ether formation.`,
    wrongAssumption:
      String.raw`Synthesising $t$-butyl ethyl ether via $(CH_3)_3\mathrm{C-Br} + \mathrm{C_2H_5ONa}$ or anisole via $\mathrm{C_6H_5Cl + CH_3ONa}$.`,
    correctRule:
      String.raw`Because alkoxides are strongly basic, $3^\circ$-RX undergoes $100\%$ $E2$ elimination to 2-methylpropene while aryl halides refuse $S_N2$. Always put the $3^\circ$ or aryl partner on oxygen ($\mathrm{t\text{-}BuONa + EtBr}$; $\mathrm{PhONa + MeI}$).`,
    trapScenario:
      String.raw`Q: Organic product formed upon refluxing 2-chloro-2-methylpropane with sodium ethoxide? Answer: 2-methylpropene + ethanol + $\mathrm{NaCl}$ (zero ether!).`,
  },
  {
    id: 'tr-16-23',
    category: 'HI Ether SN1 vs SN2 Switch',
    severity: 'critical',
    title: String.raw`Applying $S_N2$ "Smaller R-I" Rule to tert-Butyl or Benzyl Ethers`,
    description:
      String.raw`Students correctly memorise "Iodide takes the smaller alkyl group" for ethyl methyl ether and mistakenly apply it blindly to EVERY mixed ether.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{CH_3I + (CH_3)_3COH}$ from tert-butyl methyl ether + $\mathrm{HI}$, or $\mathrm{C_2H_5I + PhCH_2OH}$ from benzyl ethyl ether.`,
    correctRule:
      String.raw`Any $3^\circ$, benzylic, or allylic partner switches hot $\mathrm{HI}$ cleavage cleanly to carbocation $S_N1$: tert-butyl methyl ether gives $(\mathrm{CH_3)_3C-I} + \mathrm{CH_3OH}$, and benzyl ethyl ether gives $\mathrm{PhCH_2I + EtOH}$!`,
    trapScenario:
      String.raw`Q: Equimolar products of $\mathrm{CH_3-O-CH(CH_3)_2 + HI}$ ($S_N2$: $\mathrm{CH_3I + i\text{-}PrOH}$) vs $\mathrm{CH_3-O-C(CH_3)_3 + HI}$ ($S_N1$: $t\text{-}\mathrm{BuI + CH_3OH}$). Notice $2^\circ$ stays $S_N2$ while $3^\circ$ flips to $S_N1$!`,
  },
  {
    id: 'tr-16-24',
    category: 'Anisole HI Non-Cleavage',
    severity: 'critical',
    title: String.raw`Predicting Iodobenzene + Methanol from Anisole + Conc. $\mathrm{HI}$`,
    description:
      String.raw`The high-strength $sp^2$ $\mathrm{C-O}$ bond in phenols and aryl ethers holds fast even in boiling concentrated hydriodic acid.`,
    wrongAssumption:
      String.raw`Claiming anisole yields iodobenzene + methanol (or 2 equivalents of iodide in excess $\mathrm{HI}$).`,
    correctRule:
      String.raw`Anisole + $\mathrm{HI}$ ALWAYS cleaves only the aliphatic $\mathrm{O-CH_3}$ bond leaving Phenol + $\mathrm{CH_3I}$, even with vast excess of hot $\mathrm{HI}$!`,
    trapScenario:
      String.raw`Q: Number of moles of $\mathrm{HI}$ consumed at boiling by $1\text{ mol}$ of resorcinol dimethyl ether ($\mathrm{1,3\text{-}C_6H_4(OCH_3)_2}$)? Strictly $2\text{ mol}\ \mathrm{HI}$ giving resorcinol $+ 2\text{ mol}\ \mathrm{CH_3I}$.`,
  },
  {
    id: 'tr-16-25',
    category: 'Anisole EAS & Peroxides',
    severity: 'high',
    title: String.raw`Anisole Methoxy Orientation (p-Major) & Stored Ether Peroxides`,
    description:
      String.raw`Electronically, methoxy mirrors phenol's o/p-activation while solving Friedel-Crafts catalyst poisoning.`,
    wrongAssumption:
      String.raw`Predicting m-bromoanisole, demanding $\mathrm{FeBr_3}$ in $\mathrm{Br_2/AcOH}$, or distilling old ether samples straight to dryness.`,
    correctRule:
      String.raw`$-\mathrm{OCH_3}$ activates by $+R > -I$ directing para-major (~90% $p$-bromoanisole with $\mathrm{Br_2/CH_3COOH}$ alone without $\mathrm{FeBr_3}$). Old air-exposed ethers hold explosive peroxides detected by $\mathrm{FeSO_4/KSCN}$ (blood-red $\mathrm{Fe^{3+}}$ complex).`,
    trapScenario:
      String.raw`Q: Why do industrial chemists convert phenol $\to$ anisole before Friedel-Crafts acylation? Because free phenolic $-\mathrm{OH}$ forms insoluble salts with $\mathrm{AlCl_3}$ blocking EAS!`,
  },
];

// =========================================================================
// PART D: 20 WORKED NUMERICAL & PREDICTIVE BENCHMARKS
// =========================================================================

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'nt-16-01',
    title: String.raw`Enumerating All Structural Isomers (Alcohols + Ethers) of $\mathrm{C_4H_{10}O}$`,
    module: String.raw`Mod 01: Isomer Enumeration`,
    given: String.raw`Molecular formula $\mathrm{C_4H_{10}O}$ ($\mathrm{IHD} = 0$).`,
    formula: String.raw`\text{Total Structural Isomers} = N_{\mathrm{alcohol}} + N_{\mathrm{ether}}`,
    calculation: String.raw`\text{Alcohols (4)}:\ \text{Butan-1-ol }(1^\circ),\;\text{Butan-2-ol }(2^\circ\text{ chiral}),\;\text{2-Me-propan-1-ol }(1^\circ),\;\text{2-Me-propan-2-ol }(3^\circ);\quad \text{Ethers (3)}:\ \mathrm{EtOEt},\;\mathrm{MeO}n\text{-Pr},\;\mathrm{MeO}i\text{-Pr}`,
    result: String.raw`$7$ structural isomers ($4$ alcohols + $3$ ethers); $8$ total including $(d/l)$ enantiomers of butan-2-ol`,
    unit: String.raw`\text{isomers}`,
    keyTakeaway:
      String.raw`$\mathrm{C_4H_{10}O}$ exhibits chain isomerism, position isomerism, functional isomerism, metamerism ($\mathrm{EtOEt}$ vs $\mathrm{MeOPr}$), and optical isomerism (butan-2-ol)!`,
  },
  {
    id: 'nt-16-02',
    title: String.raw`Phenol $\mathrm{p}K_a = 10.0$ Solution $[\mathrm{H^+}]$ & Percent Ionisation`,
    module: String.raw`Mod 03: Bronsted Acidity`,
    given: String.raw`$0.10\text{ M}$ aqueous phenol ($\mathrm{C_6H_5OH}$, $K_a = 1.0 \times 10^{-10}$) vs $0.10\text{ M}$ $p$-nitrophenol ($K_a = 7.08 \times 10^{-8}$) at $298\text{ K}$.`,
    formula: String.raw`[\mathrm{H^+}] \approx \sqrt{K_a \cdot C};\qquad \alpha = \sqrt{\frac{K_a}{C}}`,
    calculation: String.raw`[\mathrm{H^+}]_{\mathrm{PhOH}} = \sqrt{10^{-10}\times 0.1} = 3.16\times 10^{-6}\text{ M}\;(\text{pH } 5.50,\;\alpha=0.0032\%);\qquad [\mathrm{H^+}]_{p\text{-NO}_2} = \sqrt{7.08\times 10^{-9}} = 8.41\times 10^{-5}\text{ M}\;(\text{pH } 4.08)`,
    result: String.raw`Phenol $\mathrm{pH} = 5.50$ ($0.0032\%$ ionised) vs $p\text{-}\mathrm{NO_2PhOH}$ $\mathrm{pH} = 4.08$ ($0.084\%$ ionised)`,
    unit: String.raw`\text{pH / }\%`,
    keyTakeaway:
      String.raw`A single $p$-nitro group shifts $\mathrm{p}K_a$ down by $2.85$ units ($708\times$ stronger $K_a$), raising free $[\mathrm{H^+}]$ by $\sqrt{708} \approx 26.6\times$.`,
  },
  {
    id: 'nt-16-03',
    title: String.raw`Freezing Ethanol-Water vs Sodium Phenoxide $\mathrm{H_2O}$ Competition Equilibrium`,
    module: String.raw`Mod 03: Conjugate Base Equilibrium`,
    given: String.raw`Compare standard equilibrium constants for: (A) $\mathrm{EtO^- + H_2O \rightleftharpoons EtOH + OH^-}$ ($\mathrm{p}K_a$: $15.7$ vs $15.9$) and (B) $\mathrm{PhO^- + H_2CO_3 \rightleftharpoons PhOH + HCO_3^-}$ ($6.35$ vs $10.0$).`,
    formula: String.raw`\log K_{\mathrm{eq}} = \mathrm{p}K_a(\text{product acid}) - \mathrm{p}K_a(\text{reactant acid})`,
    calculation: String.raw`\log K_A = 15.9 - 15.7 = +0.2\implies K_A = 1.58\ (\text{shifts right; EtOH weaker acid than }\mathrm{H_2O});\qquad \log K_B = 10.0 - 6.35 = +3.65\implies K_B = 4.47 \times 10^3`,
    result: String.raw`$K_A = 1.58$ ($\mathrm{EtO^-}$ hydrolyses in $\mathrm{H_2O}$) and $K_B = 4.47 \times 10^3$ (carbonic acid protonates $\mathrm{PhO^-}$!)`,
    unit: String.raw`\text{dimensionless}`,
    keyTakeaway:
      String.raw`Notice $K_B \approx 4500$: bubbling $\mathrm{CO_2}$ gas through aqueous sodium phenoxide precipitates neutral phenol cleanly (reverse fails: phenol cannot push out $\mathrm{CO_2}$ from $\mathrm{NaHCO_3}$!).`,
  },
  {
    id: 'nt-16-04',
    title: String.raw`Active-Hydrogen Gas Stoichiometry of Dihydric & Trihydric Alcohols With Na`,
    module: String.raw`Mod 03: Metal Displacement`,
    given: String.raw`$9.20\text{ g}$ pure glycerol ($\mathrm{C_3H_5(OH)_3}$, $M = 92\text{ g/mol}$) reacts completely with excess sodium metal at STP ($22.4\text{ L/mol}$).`,
    formula: String.raw`\mathrm{R(OH)_3 + 3\,Na \longrightarrow R(ONa)_3 + \frac{3}{2}\,H_2\uparrow}`,
    calculation: String.raw`n(\text{glycerol}) = \frac{9.20}{92} = 0.10\text{ mol};\quad n(\mathrm{H_2}) = 0.10 \times 1.5 = 0.15\text{ mol};\quad V(\mathrm{H_2}) = 0.15 \times 22.4 = 3.36\text{ L}`,
    result: String.raw`$0.15\text{ mol}\ \mathrm{H_2}$ gas ($3.36\text{ L}$ at STP)`,
    unit: String.raw`\text{mol / L}`,
    keyTakeaway:
      String.raw`Each alcoholic $-\mathrm{OH}$ group generates exactly $0.5\text{ mol}$ $\mathrm{H_2}$ with $\mathrm{Na}$, whereas $1\text{ mol}$ of $\mathrm{CH_3MgBr}$ produces $1.0\text{ mol}$ $\mathrm{CH_4}$ ($3.36\text{ L}\ \mathrm{H_2}$ vs $6.72\text{ L}\ \mathrm{CH_4}$!).`,
  },
  {
    id: 'nt-16-05',
    title: String.raw`Hydroboration-Oxidation Trialkylborane Stoichiometry on Propene`,
    module: String.raw`Mod 02: Hydroboration`,
    given: String.raw`$0.60\text{ mol}$ propene reacts quantitatively with $\mathrm{BH_3/THF}$ followed by alkaline $\mathrm{H_2O_2}$.`,
    formula: String.raw`\mathrm{3\,CH_3CH=CH_2 + BH_3 \longrightarrow (CH_3CH_2CH_2)_3B \xrightarrow{3\,H_2O_2,\;OH^-} 3\,CH_3CH_2CH_2OH + H_3BO_3}`,
    calculation: String.raw`n_{\min}(\mathrm{BH_3}) = \frac{0.60}{3} = 0.20\text{ mol};\quad n(\mathrm{H_2O_2}) = 0.60\text{ mol};\quad m(\text{propan-1-ol}) = 0.60 \times 60 = 36.0\text{ g}`,
    result: String.raw`$0.20\text{ mol}$ $\mathrm{BH_3}$ ($0.10\text{ mol}$ $\mathrm{B_2H_6}$) + $0.60\text{ mol}$ $\mathrm{H_2O_2}$ produces $36.0\text{ g}$ propan-1-ol`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Because boron carries three hydrides, $1\text{ mol}$ $\mathrm{B_2H_6}$ ($2\text{ mol}$ $\mathrm{BH_3}$) converts $6\text{ mol}$ alkene completely into $6\text{ mol}$ alcohol!`,
  },
  {
    id: 'nt-16-06',
    title: String.raw`Dual Reduction Mass Selectivity: $\mathrm{NaBH_4}$ vs $\mathrm{LiAlH_4}$ on Ethyl Acetoacetate`,
    module: String.raw`Mod 02: Reduction Selectivity`,
    given: String.raw`$13.0\text{ g}$ ethyl 3-oxobutanoate ($\mathrm{CH_3COCH_2COOC_2H_5}$, $M = 130\text{ g/mol}$, $0.10\text{ mol}$) treated separately with excess $\mathrm{NaBH_4}$ vs excess $\mathrm{LiAlH_4}$.`,
    formula: String.raw`\mathrm{NaBH_4}:\;\Delta M = +2\text{ g/mol};\qquad \mathrm{LiAlH_4}:\;\mathrm{C_6H_{10}O_3 \to C_4H_{10}O_2 + C_2H_5OH}`,
    calculation: String.raw`\text{Flask 1 (}\mathrm{NaBH_4}\text{)}:\;0.10\times 132 = 13.2\text{ g ethyl 3-hydroxybutanoate};\qquad \text{Flask 2 (}\mathrm{LiAlH_4}\text{)}:\;0.10\times 90 = 9.0\text{ g butane-1,3-diol} + 4.6\text{ g EtOH}`,
    result: String.raw`$\mathrm{NaBH_4}$ gives $13.2\text{ g}$ hydroxyester (ester kept); $\mathrm{LiAlH_4}$ gives $9.0\text{ g}$ diol + $4.6\text{ g}$ ethanol`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`$\mathrm{NaBH_4}$ adds 2 H across the ketone alone, preserving the $\mathrm{C_2H_5O-}$ alkoxy fragment; $\mathrm{LiAlH_4}$ splits out $\mathrm{C_2H_5OH}$ ($46\text{ g/mol}$) completely.`,
  },
  {
    id: 'nt-16-07',
    title: String.raw`Two-Equivalent Grignard Stoichiometry on Ethyl Acetate`,
    module: String.raw`Mod 02: Grignard Esters`,
    given: String.raw`$8.80\text{ g}$ ethyl ethanoate ($\mathrm{CH_3COOC_2H_5}$, $M = 88\text{ g/mol}$, $0.10\text{ mol}$) reacts with $0.25\text{ mol}$ $\mathrm{CH_3MgBr}$ in dry ether, then $\mathrm{H_3O^+}$.`,
    formula: String.raw`\mathrm{CH_3COOC_2H_5 + 2\,CH_3MgBr \xrightarrow{H_3O^+} (CH_3)_3C-OH + C_2H_5OH}`,
    calculation: String.raw`n_{\text{Grignard used}} = 0.20\text{ mol};\quad n(t\text{-BuOH}) = 0.10\text{ mol};\quad m = 0.10 \times 74 = 7.40\text{ g}\ (+ 4.60\text{ g ethanol co-product})`,
    result: String.raw`$7.40\text{ g}$ 2-methylpropan-2-ol ($t$-BuOH) + $4.60\text{ g}$ ethanol ($0.05\text{ mol}$ excess $\mathrm{RMgX}$ hydrolysed to $\mathrm{CH_4}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Always budget $2\text{ mol}$ Grignard per mole ester (exception: $2\text{ mol}$ + formate $\to 2^\circ$ alcohol; other esters $\to 3^\circ$ alcohol).`,
  },
  {
    id: 'nt-16-08',
    title: String.raw`Industrial Cumene Hydroperoxide Yield: Phenol vs Acetone Mass Ratio`,
    module: String.raw`Mod 02: Cumene Process`,
    given: String.raw`$120\text{ kg}$ cumene ($M = 120\text{ g/mol}$, $1.00\text{ kmol}$) oxidises with $85\%$ overall conversion efficiency to phenol ($M = 94\text{ g/mol}$) and acetone ($M = 58\text{ g/mol}$).`,
    formula: String.raw`m_{\mathrm{PhOH}} = n \cdot \eta \cdot 94;\qquad m_{\mathrm{acetone}} = n \cdot \eta \cdot 58`,
    calculation: String.raw`n_{\text{prod}} = 0.85\text{ kmol};\quad m_{\mathrm{PhOH}} = 0.85 \times 94 = 79.9\text{ kg};\quad m_{\mathrm{acetone}} = 0.85 \times 58 = 49.3\text{ kg}`,
    result: String.raw`$79.9\text{ kg}$ phenol + $49.3\text{ kg}$ propanone (total co-product mass $129.2\text{ kg}$, net $+9.2\text{ kg}$ from absorbed $\mathrm{O}$!)`,
    unit: String.raw`\text{kg}`,
    keyTakeaway:
      String.raw`Check atom conservation cleanly: $1\text{ mol}$ $\mathrm{C_9H_{12}}\ (120)$ + $1\text{ mol}$ $\mathrm{O_2}\ (32) \to 1\text{ mol}$ $\mathrm{PhOH}\ (94)$ + $1\text{ mol}$ $\mathrm{Me_2CO}\ (58)$, exact sum $152 = 152$!`,
  },
  {
    id: 'nt-16-09',
    title: String.raw`Isotopic $^{18}\mathrm{O}$ Balance & Mass Shift in Fischer Esterification`,
    module: String.raw`Mod 04: Fischer Esterification`,
    given: String.raw`$1.0\text{ mol}$ $\mathrm{CH_3COOH}$ reacts with $1.0\text{ mol}$ isotopically pure $^{18}\mathrm{O}$-ethanol ($\mathrm{CH_3CH_2^{18}OH}$, $M = 48\text{ g/mol}$) giving $67\%$ equilibrium conversion.`,
    formula: String.raw`\mathrm{CH_3COOH + CH_3CH_2^{18}OH \rightleftharpoons CH_3CO^{18}OCH_2CH_3 + H_2^{16}O}`,
    calculation: String.raw`M(\text{ester}^{18}\mathrm{O}) = 88 + 2 = 90\text{ g/mol};\quad m(\text{ester}) = 0.67 \times 90 = 60.3\text{ g};\quad m(\mathrm{H_2^{16}O}) = 0.67 \times 18 = 12.06\text{ g}`,
    result: String.raw`$60.3\text{ g}$ heavy $^{18}\mathrm{O}$-ethyl ethanoate ($M = 90$) + $12.06\text{ g}$ ordinary $\mathrm{H_2^{16}O}$ ($M = 18$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Oxygen-18 never crosses into byproduct water during Fischer esterification -- proving unambiguously that alcohol $\mathrm{O-H}$ (NOT $\mathrm{C-O}$) breaks!`,
  },
  {
    id: 'nt-16-10',
    title: String.raw`Ethanol Conc. $\mathrm{H_2SO_4}$ Thermal Switch Mass Balance ($413\text{ K}$ vs $443\text{ K}$)`,
    module: String.raw`Mod 04 + Mod 06: Temperature Switch`,
    given: String.raw`$92.0\text{ g}$ pure ethanol ($M = 46\text{ g/mol}$, $2.00\text{ mol}$) reacts completely: Case A at $413\text{ K}$ (ether path); Case B at $443\text{ K}$ (alkene path).`,
    formula: String.raw`m_{\mathrm{Et_2O}} = \frac{n_{\mathrm{EtOH}}}{2}\cdot 74;\qquad m_{\mathrm{C_2H_4}} = n_{\mathrm{EtOH}} \cdot 28`,
    calculation: String.raw`\text{Case A (413 K)}:\; 1.00\times 74 = 74.0\text{ g }\mathrm{Et_2O} + 18.0\text{ g }\mathrm{H_2O};\qquad \text{Case B (443 K)}:\; 2.00\times 28 = 56.0\text{ g }\mathrm{C_2H_4} + 36.0\text{ g }\mathrm{H_2O}`,
    result: String.raw`413 K gives $74.0\text{ g}$ diethyl ether ($1\text{ mol}\ \mathrm{H_2O}$); 443 K gives $56.0\text{ g}$ ethene gas ($2\text{ mol}\ \mathrm{H_2O}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`At $443\text{ K}$, $2\times$ as much water is released ($2\text{ mol}$ vs $1\text{ mol}$) giving huge positive entropy ($\Delta S^\circ \gg 0$) driving elimination.`,
  },
  {
    id: 'nt-16-11',
    title: String.raw`Pinacolyl Alcohol (3,3-Dimethylbutan-2-ol) Acid Dehydration Shift`,
    module: String.raw`Mod 04: Carbocation Shift`,
    given: String.raw`Heat $10.2\text{ g}$ 3,3-dimethylbutan-2-ol ($M = 102\text{ g/mol}$, $0.10\text{ mol}$) with conc. $\mathrm{H_2SO_4}$ at $80\%$ yield.`,
    formula: String.raw`\mathrm{(CH_3)_3C-CH(OH)CH_3 \xrightarrow{-H_2O} (CH_3)_3C-\overset{+}{C}HCH_3 \xrightarrow{1,2\text{-Me}} (CH_3)_2\overset{+}{C}-CH(CH_3)_2 \to (CH_3)_2C=C(CH_3)_2}`,
    calculation: String.raw`\text{Rearranged major Zaitsev alkene} = \text{2,3-dimethylbut-2-ene}\;(M=84\text{ g/mol});\quad m = 0.10\times 0.80\times 84 = 6.72\text{ g}`,
    result: String.raw`$6.72\text{ g}$ of tetrasubstituted 2,3-dimethylbut-2-ene (NOT 3,3-dimethylbut-1-ene!)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Because $1,2$-methyl shift upgrades a $2^\circ$ cation to a $3^\circ$ cation, the rearranged tetrasubstituted alkene dominates over unrearranged 3,3-dimethylbut-1-ene!`,
  },
  {
    id: 'nt-16-12',
    title: String.raw`Hot Copper ($573\text{ K}$) Hydrogen vs Water Stoichiometry Across Alcohol Isomers`,
    module: String.raw`Mod 04: Copper Catalysis`,
    given: String.raw`Pass $0.50\text{ mol}$ each of (A) propan-1-ol ($1^\circ$), (B) propan-2-ol ($2^\circ$), and (C) 2-methylpropan-2-ol ($3^\circ$) over Cu at $573\text{ K}$.`,
    formula: String.raw`1^\circ/2^\circ \to \text{Carbonyl} + \mathrm{H_2}\uparrow;\qquad 3^\circ \to \text{Alkene} + \mathrm{H_2O}\uparrow`,
    calculation: String.raw`\text{Total }\mathrm{H_2}\text{ from A+B} = 0.50 + 0.50 = 1.00\text{ mol}\ (22.4\text{ L STP});\quad \text{C yields } 0.50\text{ mol }(28.0\text{ g})\text{ 2-methylpropene} + 9.0\text{ g }\mathrm{H_2O}`,
    result: String.raw`A $\to$ propanal, B $\to$ propanone ($1.00\text{ mol }\mathrm{H_2}$ total), C $\to$ $28.0\text{ g}$ isobutene + $9.0\text{ g}$ $\mathrm{H_2O}$`,
    unit: String.raw`\text{mol / g}`,
    keyTakeaway:
      String.raw`Only $1^\circ$ and $2^\circ$ alcohols evolve combustible $\mathrm{H_2}$ gas over $\mathrm{Cu / 573\text{ K}}$; $3^\circ$ evolves steam ($\mathrm{H_2O}$) + alkene.`,
  },
  {
    id: 'nt-16-13',
    title: String.raw`Phenol $\mathrm{Br_2 / H_2O}$ Precipitation Assay Stoichiometry`,
    module: String.raw`Mod 05: Bromine Water Test`,
    given: String.raw`An aqueous phenol sample consumes $0.060\text{ mol}$ $\mathrm{Br_2}$ in bromine water completely forming a dry white precipitate of 2,4,6-tribromophenol ($M = 330.7\text{ g/mol}$).`,
    formula: String.raw`\mathrm{C_6H_5OH + 3\,Br_2\,(aq) \longrightarrow C_6H_2Br_3OH\downarrow + 3\,HBr}`,
    calculation: String.raw`n(\mathrm{PhOH}) = \frac{0.060}{3} = 0.020\text{ mol}\;(1.88\text{ g});\quad m(\text{ppt}) = 0.020 \times 330.7 = 6.614\text{ g}`,
    result: String.raw`$1.88\text{ g}$ phenol in sample yielding $6.61\text{ g}$ white 2,4,6-tribromophenol precipitate`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Each mole of phenol titrates $3\text{ mol}$ $\mathrm{Br_2}$ (giving $3\text{ mol}$ $\mathrm{HBr}$ acidic byproduct!) when run in aqueous medium vs $1:1$ in $\mathrm{CS_2}$.`,
  },
  {
    id: 'nt-16-14',
    title: String.raw`Kolbe Carboxylation + Aspirin Synthesis Multi-Step Mass Calculation`,
    module: String.raw`Mod 05: Kolbe & Aspirin`,
    given: String.raw`$18.8\text{ g}$ phenol ($M = 94\text{ g/mol}$, $0.20\text{ mol}$) undergoes Kolbe synthesis ($75\%$ yield) to salicylic acid, then acetylation with excess $\mathrm{Ac_2O}$ ($80\%$ step yield) to Aspirin ($M = 180\text{ g/mol}$).`,
    formula: String.raw`m_{\mathrm{aspirin}} = n_{\mathrm{PhOH}} \times \eta_1 \times \eta_2 \times 180`,
    calculation: String.raw`n_{\mathrm{salicylic}} = 0.20 \times 0.75 = 0.15\text{ mol};\quad n_{\mathrm{aspirin}} = 0.15 \times 0.80 = 0.12\text{ mol};\quad m = 0.12 \times 180 = 21.6\text{ g}`,
    result: String.raw`$21.6\text{ g}$ pure aspirin ($0.12\text{ mol}$ acetic acid liberated as acetyl co-product)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Aspirin synthesis adds a net $+42\text{ g/mol}$ acetyl mass onto salicylic acid ($138 + 42 = 180\text{ g/mol}$), exchanging $-\mathrm{H}$ for $-\mathrm{COCH_3}$.`,
  },
  {
    id: 'nt-16-15',
    title: String.raw`Reimer-Tiemann Base Stoichiometry ($\mathrm{NaOH}$ Consumed Per Mole Phenol)`,
    module: String.raw`Mod 05: Reimer-Tiemann`,
    given: String.raw`Balance the complete ionic stoichiometry for $1.0\text{ mol}$ phenol + $1.0\text{ mol}$ $\mathrm{CHCl_3}$ in excess aqueous $\mathrm{NaOH}$ to form sodium salicylaldehydate before final acid workup.`,
    formula: String.raw`\mathrm{PhOH + CHCl_3 + 4\,NaOH \longrightarrow o\text{-}Na^+O^--C_6H_4-CHO + 3\,NaCl + 3\,H_2O}`,
    calculation: String.raw`\mathrm{NaOH}\text{ split}:\;1\text{ mol converts }\mathrm{PhOH \to PhONa},\;1\text{ mol makes }\mathrm{:CCl_2},\;2\text{ mol hydrolyse }\mathrm{-CHCl_2 \to -CHO}`,
    result: String.raw`Strictly $4\text{ mol}$ $\mathrm{NaOH}$ per mole phenol/chloroform converted ($3\text{ NaCl}$ formed)`,
    unit: String.raw`\text{mol NaOH}`,
    keyTakeaway:
      String.raw`Knowing the exact $1:1:4$ Reimer-Tiemann base budget solves stoichiometry MCQs instantly (1 for phenoxide + 3 to dechlorinate all 3 Cl atoms from $\mathrm{CHCl_3}$ to $3\ \mathrm{NaCl}$!).`,
  },
  {
    id: 'nt-16-16',
    title: String.raw`Fermentation Ethanol Mass & $\mathrm{CO_2}$ Volume Balance from Sucrose`,
    module: String.raw`Mod 06: Commercial Fermentation`,
    given: String.raw`$342\text{ g}$ sucrose ($\mathrm{C_{12}H_{22}O_{11}}$, $M = 342\text{ g/mol}$, $1.00\text{ mol}$) undergoes complete Invertase + anaerobic Zymase fermentation ($100\%$ theoretical conversion).`,
    formula: String.raw`\mathrm{C_{12}H_{22}O_{11} + H_2O} \longrightarrow 4\,\mathrm{C_2H_5OH + 4\,CO_2\uparrow}`,
    calculation: String.raw`m(\mathrm{C_2H_5OH}) = 4 \times 46 = 184\text{ g};\qquad V(\mathrm{CO_2\ STP}) = 4 \times 22.4 = 89.6\text{ L}`,
    result: String.raw`$184\text{ g}$ ethanol ($4.00\text{ mol}$) + $176\text{ g}$ ($89.6\text{ L}$) $\mathrm{CO_2}$ evolved`,
    unit: String.raw`\text{g / L}`,
    keyTakeaway:
      String.raw`Each mole of sucrose yields $2\text{ mol}$ hexose, which ferments into $4\text{ mol}$ ethanol ($184\text{ g}$) + $4\text{ mol}$ $\mathrm{CO_2}$ (accounting for exact conservation $342+18 = 184+176 = 360\text{ g}$).`,
  },
  {
    id: 'nt-16-17',
    title: String.raw`Williamson Yield vs $E2$ Elimination Split on $t$-Butyl vs Methyl Halide`,
    module: String.raw`Mod 06: Williamson Rules`,
    given: String.raw`Compare mixing $0.20\text{ mol}$ $(CH_3)_3\mathrm{CONa}$ + $0.20\text{ mol}$ $\mathrm{CH_3I}$ (Route 1) vs $0.20\text{ mol}$ $\mathrm{CH_3ONa}$ + $0.20\text{ mol}$ $(CH_3)_3\mathrm{CBr}$ (Route 2) at $95\%$ reaction.`,
    formula: String.raw`\text{Route 1 }(S_N2):\;m(\text{MTBE}) = 0.20 \cdot 0.95 \cdot 88;\qquad \text{Route 2 }(E2):\;m(\text{Isobutene}) = 0.20 \cdot 0.95 \cdot 56`,
    calculation: String.raw`\text{Route 1}: 0.19 \times 88 = 16.72\text{ g tert-butyl methyl ether};\qquad \text{Route 2}: 0.19 \times 56 = 10.64\text{ g 2-methylpropene gas (0 g ether!)}`,
    result: String.raw`Route 1 delivers $16.72\text{ g}$ ether cleanly; Route 2 wastes reactants producing $10.64\text{ g}$ alkene`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Both routes weigh cleanly if tracked stoichiometrically: swapped halide puts all $0.19\text{ mol}$ straight into $\mathrm{C_4H_8}$ olefin + $\mathrm{CH_3OH}$.`,
  },
  {
    id: 'nt-16-18',
    title: String.raw`Three-Case Hot $\mathrm{HI}$ Cleavage Benchmark Matrix`,
    module: String.raw`Mod 07: Ether HI Cleavage`,
    given: String.raw`React $1.0\text{ mol}$ each of (I) $\mathrm{CH_3OC_3H_7}$, (II) $t\text{-}\mathrm{Bu-O-C_2H_5}$, and (III) $\mathrm{C_6H_5-O-CH_2CH_3}$ with $1.0\text{ mol}$ boiling $\mathrm{HI}$ ($1:1$).`,
    formula: String.raw`\text{I: }S_N2\text{ (smaller R)};\qquad \text{II: }S_N1\;(3^\circ\ R^+);\qquad \text{III: }\mathrm{Ar-O}\text{ kept ALWAYS}`,
    calculation: String.raw`\text{I}\to \mathrm{CH_3I} + \mathrm{C_3H_7OH};\qquad \text{II}\to t\text{-}\mathrm{Bu-I} + \mathrm{C_2H_5OH};\qquad \text{III}\to \mathrm{C_6H_5OH} + \mathrm{C_2H_5I}`,
    result: String.raw`I gives $\mathrm{CH_3I}$ ($S_N2$); II gives $t\text{-}\mathrm{BuI}$ ($S_N1$); III gives $\mathrm{PhOH + EtI}$`,
    unit: String.raw`\text{Products}`,
    keyTakeaway:
      String.raw`Contrast all three pathways side-by-side: steric control ($\mathrm{CH_3I}$) vs carbocation stability ($t\text{-BuI}$) vs aromatic partial double-bond protection ($\mathrm{PhOH}$).`,
  },
  {
    id: 'nt-16-19',
    title: String.raw`Zeisel Method Methoxyl Quantification & Excess Boiling $\mathrm{HI}$ Budget`,
    module: String.raw`Mod 07: Excess HI Assay`,
    given: String.raw`$0.050\text{ mol}$ of an aromatic hydroxy-ether $\mathrm{HO-C_6H_3(OCH_3)-CH_2-O-CH_2CH_3}$ boils with excess conc. $\mathrm{HI}$, precipitating all volatile alkyl iodides via alcoholic $\mathrm{AgNO_3}$ ($M_{\mathrm{AgI}} = 234.8\text{ g/mol}$).`,
    formula: String.raw`\text{Excess }\mathrm{HI}\text{ cleaves all aliphatic C--O into R--I; phenolic Ar--OH resists } (0\text{ RI})`,
    calculation: String.raw`\text{Aryl }-\mathrm{OCH_3}\to 1\ \mathrm{CH_3I};\quad \text{Benzylic }-\mathrm{CH_2OCH_2CH_3}\to 1\ \mathrm{PhCH_2I}\text{ (non-volatile) + } 1\ \mathrm{C_2H_5I};\quad n(\mathrm{HI}) = 0.05\times 3 = 0.15\text{ mol};\quad n(\mathrm{AgI})_{\text{volatile RI}} = 0.10\text{ mol}\;(23.48\text{ g})`,
    result: String.raw`$0.15\text{ mol}$ $\mathrm{HI}$ consumed total ($1\ \mathrm{CH_3I} + 1\ \mathrm{EtI}$ volatile $\to 23.48\text{ g}\ \mathrm{AgI}\downarrow$; benzylic $\mathrm{CH_2I}$ stays solid!)`,
    unit: String.raw`\text{mol / g}`,
    keyTakeaway:
      String.raw`Count HI stoichiometry carefully: free $-\mathrm{OH}$ phenolic takes $0\ \mathrm{HI}$, aryl $-\mathrm{OCH_3}$ takes $1\ \mathrm{HI}$ ($\to \mathrm{CH_3I}$), and aliphatic/benzylic dialkyl $-\mathrm{O}-$ takes $2\ \mathrm{HI}$ (cleaving BOTH $\mathrm{C-O}$ bonds into iodides)!`,
  },
  {
    id: 'nt-16-20',
    title: String.raw`Phenol-to-Anisole Friedel-Crafts Protection Sequence Yield`,
    module: String.raw`Mod 07: Anisole EAS Strategy`,
    given: String.raw`$9.40\text{ g}$ phenol ($M = 94\text{ g/mol}$, $0.10\text{ mol}$) reacts via: (1) $\mathrm{NaOH/CH_3I}$ ($90\%$), (2) $\mathrm{CH_3COCl/AlCl_3}$ ($80\%$ to $p$-isomer), (3) excess $\mathrm{HI}, \Delta$ ($90\%$) to 4-hydroxyacetophenone ($M = 136\text{ g/mol}$).`,
    formula: String.raw`m_{\mathrm{prod}} = n_{\mathrm{PhOH}} \times \eta_1 \times \eta_2 \times \eta_3 \times 136`,
    calculation: String.raw`n_{\mathrm{prod}} = 0.10 \times 0.90 \times 0.80 \times 0.90 = 0.0648\text{ mol};\qquad m = 0.0648 \times 136 = 8.81\text{ g}`,
    result: String.raw`$8.81\text{ g}$ of 4-hydroxyacetophenone (+ $0.0648\text{ mol}$ recovered $\mathrm{CH_3I}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Protecting phenol cleanly as anisole enables high-yield Friedel-Crafts acylation, after which boiling $\mathrm{HI}$ deprotects $-\mathrm{OCH_3} \to -\mathrm{OH}$ without disturbing the ring ketone!`,
  },
];

// =========================================================================
// PART E: QUICK JUMP SEARCH CHIPS (30 CHIPS)
// =========================================================================

export const SEARCH_CHIPS: string[] = [
  'Phenol 136 pm',
  '111.7',
  'Catechol',
  'Resorcinol',
  'Hydroboration',
  'NaBH4 vs LiAlH4',
  'Grignard',
  'Cumene',
  'pKa',
  'Picric acid',
  'o-Nitrophenol',
  'NaHCO3',
  'FeCl3',
  'Fischer 18O',
  'Lucas Test',
  '413 K vs 443 K',
  'PCC',
  'Cu 573 K',
  'Br2 / CS2',
  'Kolbe',
  'Aspirin',
  'Reimer-Tiemann',
  'Dichlorocarbene',
  'p-Benzoquinone',
  'Wood Spirit',
  'Invertase',
  'Williamson',
  'Ether HI',
  'Anisole',
  'Zeisel',
];
