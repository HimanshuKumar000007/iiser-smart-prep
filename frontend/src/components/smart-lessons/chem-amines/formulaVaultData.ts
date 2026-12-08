// =======================================================================
// IISER SmartPrep -- Organic Compounds Containing Nitrogen (Ch 18)
// Premium Formula Vault Data Repository
// Chemistry . NCERT Class 12 Unit 9 (Ch 13/18) . IISER IAT / JEE Advanced Syllabus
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
    title: 'Pyramidal sp3 Nitrogen, Inversion, Classification & IUPAC Naming',
    shortTitle: 'Structure & Naming',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Amine Preps: Fe/HCl, Ammonolysis, Gabriel Phthalimide & Hoffmann (-1 C)',
    shortTitle: 'Amine Preps',
    cardCount: 5,
    icon: 'Flame',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Boiling Points, Gas vs Aqueous pKb Crossovers & Aniline Delocalisation',
    shortTitle: 'Basicity & pKb',
    cardCount: 5,
    icon: 'Scale',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Acylation, Carbylamine (1 deg Only), HNO2 & Hinsberg Separation Lab',
    shortTitle: 'Diagnostics & Hinsberg',
    cardCount: 5,
    icon: 'Shield',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Aniline EAS: Tribromination, 47% Meta-Nitration, Acetanilide & AlCl3 Trap',
    shortTitle: 'Aniline EAS Traps',
    cardCount: 5,
    icon: 'Zap',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Diazotisation (273-278 K), Sandmeyer, Gattermann, KI & Balz-Schiemann',
    shortTitle: 'Diazonium Toolkit',
    cardCount: 5,
    icon: 'GitBranch',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'H3PO2/EtOH Deamination, Azo Coupling pH Windows & Multi-Step Synthesis',
    shortTitle: 'Azo Dyes & Routes',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: PYRAMIDAL STRUCTURE, INVERSION, CLASSIFICATION & IUPAC
  // =====================================================================
  {
    id: 'amn-01',
    chapterId: 18,
    moduleId: 1,
    category: 'Pyramidal Inversion',
    title: String.raw`Pyramidal $sp^3$ Nitrogen ($\angle 108^\circ$), Rapid Umbrella Flip vs Chiral Quaternary Salts`,
    latex: String.raw`\mathrm{R_1R_2R_3N}\;\;(\text{pyramidal } sp^3,\; \angle_{\mathrm{Me_3N}} = 108^\circ) \xrightleftharpoons{\Delta E^\ddagger \approx 25\text{ kJ/mol}} \text{Enantiomer flip};\qquad \mathrm{R_1R_2R_3R_4N^+X^-}\;\;(\text{Resolvable chiral!})`,
    description:
      String.raw`Trivalent nitrogen carries three bonded orbitals plus one stereochemically active lone pair in an $sp^3$ pyramid ($\angle \mathrm{C-N-C} = 108^\circ$ in trimethylamine vs $107^\circ$ in ammonia). Because nitrogen rapidly flips inside-out through a planar $sp^2$ transition state (~$25\text{ kJ/mol}$), asymmetric $R_1R_2R_3N$ amines cannot be resolved at $298\text{ K}$, unlike tetrahedral quaternary salts $\mathrm{R_4N^+X^-}$.`,
    variables: [
      { symbol: String.raw`\angle(\mathrm{Me_3N})`, meaning: String.raw`Bulky methyl repulsions open $\mathrm{C-N-C}$ slightly beyond $\mathrm{NH_3}$ ($107^\circ$) toward $108^\circ$`, unit: String.raw`108^\circ` },
      { symbol: String.raw`\text{Umbrella Barrier}`, meaning: String.raw`Low inversion activation energy interconverts $d/l$ enantiomers millions of times per second`, unit: String.raw`25\text{ kJ/mol}` },
      { symbol: String.raw`\mathrm{R_1R_2R_3R_4N^+X^-}`, meaning: String.raw`Quaternisation removes the lone pair, freezing true tetrahedral chirality cleanly`, unit: String.raw`\text{Optically active}` },
    ],
    validity: [
      String.raw`Exceptions that lock nitrogen chirality at $298\text{ K}$: bridgehead bicyclic nitrogens (e.g. Troger's base) and strained 3-membered aziridine rings where $120^\circ$ planar TS is severely strained.`,
    ],
    examApplication:
      String.raw`Predicting whether an aqueous solution of ethylmethylpropylamine ($\mathrm{MeEtPrN}$) vs ethylmethylpropylammonium bromide can retain optical activity.`,
    iiserTips:
      String.raw`Remember BOTH NCERT geometry numbers: Trimethylamine angle = $108^\circ$, Ammonia = $107^\circ$, both less than regular $109.5^\circ$ due to lone-pair--bond-pair repulsion.`,
    commonTrap:
      String.raw`Declaring $\mathrm{N(CH_3)(C_2H_5)(C_3H_7)}$ isolable as pure $d$ and $l$ enantiomers at room temperature.`,
    crossRefs: ['amn-02', 'amn-16'],
    isHighYield: true,
  },
  {
    id: 'amn-02',
    chapterId: 18,
    moduleId: 1,
    category: 'Amine Classification',
    title: String.raw`Degree Gate ($1^\circ / 2^\circ / 3^\circ$): Counting Direct $\mathrm{C-N}$ Bonds ($t\text{-}\mathrm{BuNH_2}$ is $1^\circ$!)`,
    latex: String.raw`1^\circ:\;\mathrm{R-NH_2}\;\;(1\;\mathrm{C-N})\quad\text{vs}\quad 2^\circ:\;\mathrm{R-NH-R'}\;\;(2\;\mathrm{C-N})\quad\text{vs}\quad 3^\circ:\;\mathrm{R-NR'R''}\;\;(3\;\mathrm{C-N});\qquad (CH_3)_3\mathrm{C-NH_2} = \mathbf{1^\circ\text{ Amine}}`,
    description:
      String.raw`Unlike alcohols and alkyl halides (whose degree tracks substitutions on the alpha-carbon), amine degree counts the number of alkyl or aryl carbons directly bonded to the nitrogen atom. Hence tert-butylamine carries three methyls on carbon yet only ONE carbon attached to nitrogen, classifying strictly as a $1^\circ$ amine.`,
    variables: [
      { symbol: String.raw`\text{Simple vs Mixed}`, meaning: String.raw`Same alkyl groups ($\mathrm{Et_2NH}$) = simple; distinct alkyl/aryl groups ($\mathrm{PhNHMe}$) = mixed amine`, unit: String.raw`\text{Symmetry}` },
      { symbol: String.raw`\mathrm{PhNH_2\ vs\ PhCH_2NH_2}`, meaning: String.raw`Both hold 1 $\mathrm{C-N}$ bond ($1^\circ$); arylamine has N directly on benzene ring, aralkylamine on $\mathrm{CH_2}$`, unit: String.raw`\text{Aryl vs Aralkyl}` },
    ],
    validity: [
      String.raw`$\mathrm{CH_3NHCH(CH_3)_2}$ has two direct $\mathrm{C-N}$ bonds $\implies 2^\circ$ amine; $\mathrm{C_6H_5N(CH_3)_2}$ has three $\mathrm{C-N}$ bonds $\implies 3^\circ$ arylamine.`,
    ],
    examApplication:
      String.raw`Instant classification checks on tert-butylamine ($\mathrm{(CH_3)_3CNH_2}$, gives positive Carbylamine!), isopropylamine ($1^\circ$), and N-methylaniline ($2^\circ$).`,
    iiserTips:
      String.raw`Count hydrogens directly attached to Nitrogen: $2\text{ H} \implies 1^\circ$, $1\text{ H} \implies 2^\circ$, $0\text{ H} \implies 3^\circ$ (for neutral uncharged amines!).`,
    commonTrap:
      String.raw`Calling $(CH_3)_3\mathrm{C-NH_2}$ a tertiary ($3^\circ$) amine by analogy with $(CH_3)_3\mathrm{C-OH}$.`,
    crossRefs: ['amn-01', 'amn-03', 'amn-04', 'amn-17'],
    isHighYield: true,
  },
  {
    id: 'amn-03',
    chapterId: 18,
    moduleId: 1,
    category: 'IUPAC Naming',
    title: String.raw`IUPAC -amine Suffix, N-Alkyl Locants & Consonant -e Retention`,
    latex: String.raw`\mathrm{CH_3NHCH_2CH_3} \to N\text{-Methylethanamine};\qquad \mathrm{H_2N-(CH_2)_6-NH_2} \to \text{Hexane-1,6-diamine}\;\;(\text{keeps }-e!)`,
    description:
      String.raw`Select the longest carbon chain attached to nitrogen and replace terminal -e with -amine when one amino group is present, keeping terminal -e before consonant suffixes like -diamine (ethane-1,2-diamine, hexane-1,6-diamine). Extra alkyl groups bonded to N are prefixed alphabetically using italicised N- locants.`,
    variables: [
      { symbol: String.raw`\text{Benzenamine}`, meaning: String.raw`Official IUPAC name for Aniline ($\mathrm{C_6H_5NH_2}$, accepted equally alongside Benzenamine)`, unit: String.raw`\text{Aniline}` },
      { symbol: String.raw`\text{N,N-Dimethylaniline}`, meaning: String.raw`IUPAC name: N,N-Dimethylbenzenamine (substituents on N precede ring base)`, unit: String.raw`3^\circ\text{ Aryl}` },
      { symbol: String.raw`\text{Prop-2-en-1-amine}`, meaning: String.raw`Allylamine ($\mathrm{CH_2=CHCH_2NH_2}$): C-1 begins at $-\mathrm{NH_2}$ carbon (amine beats alkene!)`, unit: String.raw`\text{Priority}` },
    ],
    validity: [
      String.raw`When a higher-priority group ($-\mathrm{COOH, -CHO, -CO-, -OH}$) occupies the chain, $-\mathrm{NH_2}$ drops to the prefix amino- (e.g. 2-aminopropanoic acid = Alanine).`,
    ],
    examApplication:
      String.raw`Writing IUPAC names for NCERT examples: $(CH_3)_2\mathrm{CHNH_2}$ (Propan-2-amine), $\mathrm{CH_3NHCH_2CH_2CH_3}$ (N-Methylpropan-1-amine), and p-toluidine (4-Methylbenzenamine).`,
    iiserTips:
      String.raw`In secondary/tertiary amines like $\mathrm{(C_2H_5)_2NCH_3}$, pick the LONGEST chain as parent ($\mathrm{CH_3CH_2-N}$ $\to$ ethanamine), giving N-ethyl-N-methylethanamine!`,
    commonTrap:
      String.raw`Writing N-ethylmethanamine for $\mathrm{CH_3NHC_2H_5}$ instead of numbering from the longer ethyl parent (N-methylethanamine).`,
    crossRefs: ['amn-02', 'amn-04'],
    isHighYield: false,
  },
  {
    id: 'amn-04',
    chapterId: 18,
    moduleId: 1,
    category: 'Amine Isomerism',
    title: String.raw`Constitutional Isomers of $\mathrm{C_4H_{11}N}$ & $\mathrm{C_7H_9N}$ (Toluidines, N-Me-Aniline, Benzylamine)`,
    latex: String.raw`\mathrm{C_4H_{11}N}\;(\text{8 acyclic amines}) = 4\times 1^\circ + 3\times 2^\circ + 1\times 3^\circ;\qquad \mathrm{C_7H_9N}\;(\text{5 aromatic}) = 3\text{ Toluidines} + \mathrm{PhNHMe} + \mathrm{PhCH_2NH_2}`,
    description:
      String.raw`Amine classes ($1^\circ, 2^\circ, 3^\circ$) constitute distinct functional isomers rather than just position isomers: $\mathrm{C_4H_{11}N}$ produces 8 structural isomers (including chiral sec-butylamine), while $\mathrm{C_7H_9N}$ generates 5 aromatic isomers differing drastically in basicity and diazotisation behaviour.`,
    variables: [
      { symbol: String.raw`1^\circ\text{ } \mathrm{C_4H_{11}N}`, meaning: String.raw`Butan-1-amine, Butan-2-amine (chiral!), 2-Methylpropan-1-amine, 2-Methylpropan-2-amine`, unit: String.raw`4\text{ isomers}` },
      { symbol: String.raw`2^\circ\text{ / }3^\circ\text{ } \mathrm{C_4H_{11}N}`, meaning: String.raw`Three $2^\circ$ metamers (diethyl, Me-Pr, Me-iPr) + one $3^\circ$ ($\mathrm{EtNMe_2}$, N,N-dimethylethanamine)`, unit: String.raw`3 + 1\text{ isomers}` },
      { symbol: String.raw`\mathrm{C_7H_9N}\text{ split}`, meaning: String.raw`o/m/p-Toluidine ($1^\circ$ aryl), N-Methylaniline ($2^\circ$ aryl), Benzylamine ($1^\circ$ aliphatic!)`, unit: String.raw`5\text{ aromatics}` },
    ],
    validity: [
      String.raw`Notice how chemical tests cleanly resolve $\mathrm{C_7H_9N}$: $\mathrm{PhCH_2NH_2}$ gives $\mathrm{N_2\uparrow}$ in cold $\mathrm{HNO_2}$; Toluidines give stable diazonium salts ($\beta$-naphthol red-orange dye!); N-Methylaniline gives yellow nitrosamine oil.`,
    ],
    examApplication:
      String.raw`Classical IIT/IAT integer & structure elucidation questions asking the count of $\mathrm{C_4H_{11}N}$ isomers or distinguishing $\mathrm{C_7H_9N}$ isomers cleanly.`,
    iiserTips:
      String.raw`Memorise $\mathrm{C_3H_9N} \to 4$ amines ($2\times 1^\circ + 1\times 2^\circ + 1\times 3^\circ$) and $\mathrm{C_4H_{11}N} \to 8$ amines ($4 + 3 + 1$)!`,
    commonTrap:
      String.raw`Treating $1^\circ$ propylamine and $2^\circ$ ethylmethylamine as metamers (metamerism holds within the same functional class, whereas $1^\circ / 2^\circ / 3^\circ$ amines are functional isomers!).`,
    crossRefs: ['amn-02', 'amn-14', 'amn-18'],
    isHighYield: false,
  },
  {
    id: 'amn-05',
    chapterId: 18,
    moduleId: 1,
    category: 'Synthetic Carbon Map',
    title: String.raw`Amine Chain-Length Logic: $+1\text{ C}$ (Nitrile), Same $\text{C}$ ($\mathrm{NO_2}$ / Gabriel) vs $-1\text{ C}$ (Hoffmann)`,
    latex: String.raw`\mathrm{RX} \xrightarrow{\mathrm{KCN \to LiAlH_4}} \mathrm{RCH_2NH_2}\;\;(+1\text{ C});\qquad \mathrm{RX} \xrightarrow{\text{Gabriel}} \mathrm{RNH_2}\;\;(0\text{ C});\qquad \mathrm{RCONH_2} \xrightarrow{\mathrm{Br_2/4NaOH}} \mathrm{RNH_2}\;\;(-1\text{ C})`,
    description:
      String.raw`Every multi-step NCERT nitrogen synthesis hinges on tracking whether the amine nitrogen gains, retains, or loses a carbon atom relative to its precursor: cyanides + reduction add 1 C; Gabriel phthalimide & nitro reduction keep C count constant; Hoffmann bromamide cuts the amide carbonyl out ($-1\text{ C}$).`,
    variables: [
      { symbol: String.raw`+1\text{ C}\text{ Ascent}`, meaning: String.raw`$\mathrm{R-X \to R-CN \xrightarrow{LiAlH_4} R-CH_2NH_2}$ (e.g. Chloromethane $\to$ Ethanamine)`, unit: String.raw`+1\text{ C}` },
      { symbol: String.raw`0\text{ C}\text{ Direct}`, meaning: String.raw`$\mathrm{ArNO_2 \xrightarrow{Fe/HCl} ArNH_2}$, $\mathrm{RCONH_2 \xrightarrow{LiAlH_4} RCH_2NH_2}$, Gabriel on $1^\circ\ \mathrm{RX}$`, unit: String.raw`0\text{ C}` },
      { symbol: String.raw`-1\text{ C}\text{ Descent}`, meaning: String.raw`$\mathrm{R-CH_2-CONH_2 \xrightarrow{Br_2/4\,NaOH} R-CH_2-NH_2}$ (e.g. Benzamide $\to$ Aniline)`, unit: String.raw`-1\text{ C}` },
    ],
    validity: [
      String.raw`Also recall $\mathrm{R-OH + NH_3}$ over heated alumina ($\mathrm{Al_2O_3,\ 673 K}$) or oxime reduction ($\mathrm{R_2C=NOH + Na/EtOH}$) as clean auxiliary C-preserving methods.`,
    ],
    examApplication:
      String.raw`Converting Ethanoic acid to Methanamine ($-1\text{ C}$ via $\mathrm{SOCl_2/NH_3}$ + Hoffmann) vs Methanoic/Chloromethane to Ethanamine ($+1\text{ C}$ via $\mathrm{KCN/LiAlH_4}$).`,
    iiserTips:
      String.raw`Always draw an arrow labeled $+1$, $0$, or $-1\text{ C}$ above every exam conversion before picking reagents!`,
    commonTrap:
      String.raw`Applying $\mathrm{LiAlH_4}$ to propanamide expecting ethanamine instead of propan-1-amine ($\mathrm{LiAlH_4}$ reduces $\mathrm{C=O \to CH_2}$, keeping all 3 carbons!).`,
    crossRefs: ['amn-08', 'amn-09', 'amn-10'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: PREPARATIONS OF AMINES
  // =====================================================================
  {
    id: 'amn-06',
    chapterId: 18,
    moduleId: 2,
    category: 'Nitro Reduction',
    title: String.raw`Nitroarene Reduction: Industrial Scrap $\mathrm{Fe + HCl}$ Advantage Over $\mathrm{Sn + HCl}$`,
    latex: String.raw`\mathrm{Ar-NO_2 + 6\,[H]} \xrightarrow[\text{or }\mathrm{H_2/Pd,\ EtOH}]{\mathrm{Fe\ scrap + catalytic\ HCl}} \mathrm{Ar-NH_2 + 2\,H_2O};\qquad \mathrm{FeCl_2 + 2\,H_2O \rightleftharpoons Fe(OH)_2 + 2\,HCl\;(regenerated!)}`,
    description:
      String.raw`Nitro compounds reduce smoothly to primary amines via $\mathrm{H_2 / Pd}$ in ethanol or active metals ($\mathrm{Sn}$ or scrap $\mathrm{Fe}$) with hydrochloric acid. Industrially, scrap iron with HCl is strongly preferred over tin because produced ferrous chloride ($\mathrm{FeCl_2}$) hydrolyses continuously in steam, regenerating catalytic HCl.`,
    variables: [
      { symbol: String.raw`\mathrm{FeCl_2}\text{ Hydrolysis}`, meaning: String.raw`Regenerates $\mathrm{HCl}$ in situ, so only a tiny initial charge of hydrochloric acid is needed`, unit: String.raw`\text{Industrial win}` },
      { symbol: String.raw`\mathrm{Sn / HCl}\text{ contrast}`, meaning: String.raw`Tin forms stable chlorostannate salts requiring stoichiometric acid and extra alkali recovery`, unit: String.raw`\text{More costly}` },
    ],
    validity: [
      String.raw`Using mild selective sulfides ($\mathrm{Na_2S}$, $\mathrm{(NH_4)_2S}$) reduces ONLY ONE nitro group cleanly in $m$-dinitrobenzene to $m$-nitroaniline.`,
      String.raw`Using catalytic $\mathrm{H_2/Pd}$ also saturates vulnerable $\mathrm{C=C}$ bonds in the same molecule, whereas $\mathrm{Fe/HCl}$ leaves isolated alkenes untouched.`,
    ],
    examApplication:
      String.raw`NCERT reasoning favourite: Why is reduction of nitrobenzene by $\mathrm{Fe}$ scrap and $\mathrm{HCl}$ preferred over $\mathrm{Sn/HCl}$ in industry?`,
    iiserTips:
      String.raw`Pair Benzene $\xrightarrow{\mathrm{HNO_3/H_2SO_4}}$ Nitrobenzene $\xrightarrow{\mathrm{Fe/HCl}}$ Aniline as the universal aromatic nitrogen entry step!`,
    commonTrap:
      String.raw`Claiming $\mathrm{Fe/HCl}$ works faster solely because Fe is heavier or cheaper without mentioning $\mathrm{FeCl_2}$ hydrolysis regenerating HCl.`,
    crossRefs: ['amn-05', 'amn-10', 'amn-35'],
    isHighYield: true,
  },
  {
    id: 'amn-07',
    chapterId: 18,
    moduleId: 2,
    category: 'Ammonolysis',
    title: String.raw`Hofmann Ammonolysis ($\mathrm{R-X + NH_3,\ 373 K}$): Polyalkylation Trap & Halide Order`,
    latex: String.raw`\mathrm{R-X} \xrightarrow{\mathrm{NH_3,\ EtOH},\ 373\text{ K}} \mathrm{RNH_3^+X^-} \xrightarrow{\mathrm{NaOH}} \mathrm{RNH_2} \xrightarrow{\mathrm{RX}} \mathrm{R_2NH} \xrightarrow{\mathrm{RX}} \mathrm{R_3N} \xrightarrow{\mathrm{RX}} \mathrm{R_4N^+X^-}`,
    description:
      String.raw`Nucleophilic cleavage of the $\mathrm{C-X}$ bond by ethanolic ammonia in a sealed tube ($373\text{ K}$) forms a substituted ammonium salt converted to amine by strong base. However, because generated $1^\circ, 2^\circ, 3^\circ$ amines are stronger nucleophiles than $\mathrm{NH_3}$, sequential polyalkylation produces a complex mixture unless large excess $\mathrm{NH_3}$ is charged.`,
    variables: [
      { symbol: String.raw`\text{Halide Order}`, meaning: String.raw`Follows $S_N2$ leaving-group ease strictly: $\mathrm{R-I > R-Br > R-Cl}$`, unit: String.raw`I > Br > Cl` },
      { symbol: String.raw`\text{Excess }\mathrm{NH_3}\text{ fix}`, meaning: String.raw`Drives high probability of $\mathrm{NH_3}$ collision so $1^\circ$ amine predominates`, unit: String.raw`\text{Pure 1}^\circ\text{ tilt}` },
      { symbol: String.raw`\mathrm{R_4N^+X^-}`, meaning: String.raw`Quaternary ammonium salt stops cleanly as ionic phase-transfer surfactant`, unit: String.raw`\text{Final sink}` },
    ],
    validity: [
      String.raw`Aryl halides ($\mathrm{C_6H_5Cl/Br}$) FAIL ordinary ammonolysis completely unless forced at drastic $623\text{ K}$ / $300\text{ atm}$ ($\mathrm{Cu_2O}$) or activated by $o/p$-$\mathrm{NO_2}$ substituents.`,
      String.raw`Tertiary halides ($(CH_3)_3\mathrm{CBr}$) undergo elimination to alkenes instead of clean $S_N2$ substitution.`,
    ],
    examApplication:
      String.raw`Writing the full sequence $\mathrm{C_2H_5Br + NH_3 \to C_2H_5NH_2 \to (C_2H_5)_2NH \to (C_2H_5)_3N \to (C_2H_5)_4N^+Br^-}$ and explaining why ammonolysis yields mixtures.`,
    iiserTips:
      String.raw`Exam clue: Whenever a question asks how to get PURE $1^\circ$ amine WITHOUT $2^\circ/3^\circ/\mathrm{R_4N^+}$ contaminants from alkyl halides, reject ammonolysis and pick Gabriel phthalimide!`,
    commonTrap:
      String.raw`Reversing halide reactivity as $\mathrm{R-Cl > R-Br > R-I}$ or saying ammonolysis of bromoethane gives pure ethanamine cleanly with 1:1 stoichiometry.`,
    crossRefs: ['amn-05', 'amn-09', 'amn-16'],
    isHighYield: false,
  },
  {
    id: 'amn-08',
    chapterId: 18,
    moduleId: 2,
    category: 'Nitrile & Amide Reduction',
    title: String.raw`Mendius Nitrile Reduction ($\mathrm{LiAlH_4}$ / $\mathrm{Na(Hg)/EtOH}$) & Amide Reduction`,
    latex: String.raw`\mathrm{R-C\equiv N} \xrightarrow[\text{or }\mathrm{Na(Hg) / C_2H_5OH}]{\mathrm{LiAlH_4 / ether},\text{ then }\mathrm{H_2O}} \mathrm{R-CH_2-NH_2};\qquad \mathrm{R-CONH_2} \xrightarrow[\text{2. }\mathrm{H_2O}]{\text{1. }\mathrm{LiAlH_4}} \mathrm{R-CH_2-NH_2}`,
    description:
      String.raw`Catalytic $\mathrm{H_2/Ni}$, $\mathrm{LiAlH_4}$, or sodium-amalgam in ethanol smoothly reduce nitriles ($\mathrm{-CN}$) to primary amines containing one extra carbon relative to the parent alkyl halide ($\mathrm{RX \to RCN \to RCH_2NH_2}$). Acid amides reduce cleanly with $\mathrm{LiAlH_4}$ replacing $\mathrm{C=O}$ with $\mathrm{CH_2}$ at identical carbon count.`,
    variables: [
      { symbol: String.raw`\text{Ascent sequence}`, meaning: String.raw`$\mathrm{PhCH_2Cl \xrightarrow{KCN} PhCH_2CN \xrightarrow{H_2/Ni\text{ or }LiAlH_4} PhCH_2CH_2NH_2}$ ($2$-phenylethanamine)`, unit: String.raw`+1\text{ C}` },
      { symbol: String.raw`\mathrm{NaBH_4}\text{ failure}`, meaning: String.raw`Mild $\mathrm{NaBH_4}$ does NOT reduce nitriles or primary amides -- $\mathrm{LiAlH_4}$ or $\mathrm{H_2/catalyst}$ is mandatory`, unit: String.raw`\text{Strong hydride}` },
    ],
    validity: [
      String.raw`Secondary/tertiary amides ($\mathrm{RCONHR'}$, $\mathrm{RCONR'_2}$) reduce cleanly with $\mathrm{LiAlH_4}$ into $2^\circ$ and $3^\circ$ amines respectively without C-N cleavage.`,
    ],
    examApplication:
      String.raw`Two benchmark NCERT conversions: Benzyl chloride $\to$ 2-Phenylethanamine ($\mathrm{KCN \to LiAlH_4}$); Ethanamine from Chloromethane ($\mathrm{KCN \to Na/EtOH}$).`,
    iiserTips:
      String.raw`Compare two routes from the SAME amide $\mathrm{R-CONH_2}$: $\mathrm{LiAlH_4}$ preserves every carbon ($\to \mathrm{RCH_2NH_2}$); Hoffmann $\mathrm{Br_2/NaOH}$ deletes carbonyl $\mathrm{C}$ ($\to \mathrm{RNH_2}$)!`,
    commonTrap:
      String.raw`Dropping the nitrile $\mathrm{CH_2}$ carbon during $\mathrm{R-CN \xrightarrow{LiAlH_4}}$ (confusing Mendius with Hoffmann bromamide!), or using $\mathrm{NaBH_4}$ to reduce propanamide.`,
    crossRefs: ['amn-05', 'amn-09', 'amn-10'],
    isHighYield: true,
  },
  {
    id: 'amn-09',
    chapterId: 18,
    moduleId: 2,
    category: 'Gabriel Phthalimide',
    title: String.raw`Gabriel Phthalimide Synthesis: Pure $1^\circ$ Aliphatic Only (Fails Aniline & $3^\circ$ Halides)`,
    latex: String.raw`\text{Phthalimide} \xrightarrow{\mathrm{alc.\ KOH}} \mathrm{K^+\,N^-(CO)_2C_6H_4} \xrightarrow{1^\circ\;\mathrm{R-X}\;(S_N2)} N\text{-Alkylphthalimide} \xrightarrow[\text{or }\mathrm{NH_2NH_2}]{\mathrm{aq.\ NaOH}} \mathrm{R-NH_2}\;(1^\circ\text{ ONLY!})`,
    description:
      String.raw`Treating cyclic phthalimide with ethanolic KOH yields nucleophilic potassium phthalimide, which undergoes clean single $S_N2$ alkylation with $1^\circ$ aliphatic/benzylic halides followed by alkaline (or hydrazine) hydrolysis to isolate 100% pure $1^\circ$ amine completely free of $2^\circ, 3^\circ$, or quaternary contaminants.`,
    variables: [
      { symbol: String.raw`\text{Aryl }\mathrm{Ar-X}\text{ Fail}`, meaning: String.raw`Aryl halides lack backside $S_N2$ reactivity via partial double-bond $sp^2\ \mathrm{C-X}$ character -- Aniline CANNOT be made!`, unit: String.raw`\text{Fails Aniline}` },
      { symbol: String.raw`3^\circ\ \mathrm{R-X}\text{ Fail}`, meaning: String.raw`Potassium phthalimide acts as basic nucleophile on $t\text{-}\mathrm{BuBr}$, driving $E2$ alkene elimination instead`, unit: String.raw`\text{Fails }3^\circ\text{ R-X}` },
      { symbol: String.raw`\text{Acidic }\mathrm{N-H}`, meaning: String.raw`Flanking dual carbonyls stabilise phthalimide anion sharply ($\mathrm{p}K_a \approx 8.3$), permitting mild KOH deprotonation`, unit: String.raw`\text{Stabilised anion}` },
    ],
    validity: [
      String.raw`Also prepare pure Glycine / $\alpha$-amino acids (e.g. ethyl chloroacetate + K-phthalimide) and Benzylamine ($\mathrm{PhCH_2Cl}$ undergoes rapid benzylic $S_N2$)!`,
    ],
    examApplication:
      String.raw`Spotting which target amine (Aniline, N-methylaniline, tert-butylamine, Ethanamine, Benzylamine) CAN vs CANNOT be built via Gabriel synthesis!`,
    iiserTips:
      String.raw`Remember the Gabriel Trio: PASSES $1^\circ$ alkyl ($\mathrm{EtNH_2}$, Glycine) & benzylic ($\mathrm{PhCH_2NH_2}$); FAILS Aniline ($\mathrm{PhBr}$ inert to $S_N2$), $2^\circ/3^\circ$ amines, and $(CH_3)_3\mathrm{CNH_2}$!`,
    commonTrap:
      String.raw`Proposing Gabriel phthalimide synthesis to prepare pure Aniline from bromobenzene, or tert-butylamine from $(CH_3)_3\mathrm{CCl}$.`,
    crossRefs: ['amn-05', 'amn-07', 'amn-10'],
    isHighYield: true,
  },
  {
    id: 'amn-10',
    chapterId: 18,
    moduleId: 2,
    category: 'Hoffmann Bromamide',
    title: String.raw`Hoffmann Bromamide Degradation ($\mathrm{Br_2 + 4\,NaOH}$): $-1\text{ C}$ & $100\%$ Retention`,
    latex: String.raw`\mathrm{R-CO-NH_2 + Br_2 + 4\,NaOH} \longrightarrow \mathrm{R-NH_2 + Na_2CO_3 + 2\,NaBr + 2\,H_2O};\qquad \mathrm{PhCONH_2 \to PhNH_2}\;\;(\text{Retention!})`,
    description:
      String.raw`Heating any primary amide (aliphatic OR aromatic!) with bromine and aqueous/ethanolic NaOH induces concerted 1,2-alkyl migration to electron-deficient nitrene-like nitrogen via an isocyanate intermediate ($\mathrm{R-N=C=O}$), shedding the carbonyl carbon as carbonate to furnish a pure $1^\circ$ amine with one fewer carbon and 100% stereochemical retention.`,
    variables: [
      { symbol: String.raw`1:1:4\text{ Ratio}`, meaning: String.raw`Exact balanced stoichiometry demands $1\text{ mol}$ amide : $1\text{ mol }\mathrm{Br_2}$ : $4\text{ mol }\mathrm{NaOH}$`, unit: String.raw`\text{Exact mol}` },
      { symbol: String.raw`\mathrm{R-N=C=O}`, meaning: String.raw`Alkyl/aryl isocyanate key intermediate hydrolysed cleanly to carbamic acid $\to \mathrm{RNH_2 + CO_3^{2-}}$`, unit: String.raw`\text{Intermediate}` },
      { symbol: String.raw`\text{100\% Retention}`, meaning: String.raw`Chiral alpha-carbon migrates with its electron pair intact onto N: complete configuration retention!`, unit: String.raw`\text{No racemisation}` },
    ],
    validity: [
      String.raw`Carbonyl C leaves inside $\mathrm{Na_2CO_3}$; unlike Gabriel, Hoffmann works superbly on benzamide ($\mathrm{PhCONH_2 \to Aniline}$) and hindered neopentyl amides ($t\text{-}\mathrm{BuCONH_2 \to} t\text{-}\mathrm{BuNH_2}$!).`,
    ],
    examApplication:
      String.raw`Converting Benzamide $\to$ Aniline, Propanamide $\to$ Ethanamine, $(R)$-2-phenylpropanamide $\to (R)$-1-phenylethanamine, and counting NaOH equivalents ($4\text{ mol}$).`,
    iiserTips:
      String.raw`Notice how Hoffmann solves BOTH things Gabriel cannot do: it effortlessly synthesises Aniline ($\mathrm{PhCONH_2}$) AND tert-butylamine ($\mathrm{Me_3CCONH_2}$) cleanly!`,
    commonTrap:
      String.raw`Writing $2\text{ NaOH}$ instead of $4\text{ NaOH}$, inverting the stereocentre on chiral substrates, or keeping the carbonyl carbon inside the product chain.`,
    crossRefs: ['amn-05', 'amn-08', 'amn-09'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 3: PHYSICAL PROPERTIES, GAS VS AQUEOUS BASICITY & ANILINE
  // =====================================================================
  {
    id: 'amn-11',
    chapterId: 18,
    moduleId: 3,
    category: 'Boiling Points & H-Bonds',
    title: String.raw`Amine Boiling Hierarchy ($\mathrm{ROH} > 1^\circ > 2^\circ > 3^\circ$): $M \approx 73$ $\mathrm{C_4}$ Benchmark`,
    latex: String.raw`\text{bp:}\;\mathrm{C_4H_9OH}\;(391\text{ K}) > \underbrace{\mathrm{BuNH_2}\;(351\text{ K})}_{1^\circ\;(2\;\mathrm{N-H})} > \underbrace{\mathrm{Et_2NH}\;(329\text{ K})}_{2^\circ\;(1\;\mathrm{N-H})} > \underbrace{\mathrm{EtNMe_2}\;(310.5\text{ K})}_{3^\circ\;(0\;\mathrm{N-H})} > \text{Alkane}\;(309\text{ K})`,
    description:
      String.raw`Because oxygen ($\chi = 3.5$) is more electronegative than nitrogen ($\chi = 3.0$), alcohol $\mathrm{O-H\cdots O}$ H-bonds outperform amine $\mathrm{N-H\cdots N}$ bonds significantly. Among isomeric amines of identical mass ($\mathrm{C_4H_{11}N}$, $M = 73$), boiling point drops cleanly with available $\mathrm{N-H}$ bonds: $1^\circ\,(2\text{ H}) > 2^\circ\,(1\text{ H}) > 3^\circ\,(0\text{ H})$.`,
    variables: [
      { symbol: String.raw`3^\circ\text{ No H-Bond}`, meaning: String.raw`Tertiary amines ($\mathrm{R_3N}$) lack any $\mathrm{N-H}$ proton, failing self-association completely`, unit: String.raw`0\text{ H-donors}` },
      { symbol: String.raw`\text{Water Solubility}`, meaning: String.raw`Even $3^\circ$ amines dissolve in water up to $\sim \mathrm{C_5}$ by accepting H-bonds via N lone pair ($\mathrm{R_3N\cdots H-OH}$)`, unit: String.raw`\text{H-bond acceptor}` },
    ],
    validity: [
      String.raw`Aniline ($\mathrm{bp}\ 457\text{ K}$) and higher amines turn virtually water-insoluble yet dissolve cleanly in dilute mineral $\mathrm{HCl}$ by forming ionic ammonium salts ($\mathrm{RNH_3^+Cl^-}$).`,
    ],
    examApplication:
      String.raw`Ranking butan-1-ol, butan-1-amine, ethoxyethane/N-ethylethanamine, and N,N-dimethylethanamine by decreasing boiling point in NCERT exercises.`,
    iiserTips:
      String.raw`Never forget: $3^\circ$ amines CANNOT self-H-bond (low bp!), YET readily accept H-bonds FROM water (soluble for $\le \mathrm{C_4}$!).`,
    commonTrap:
      String.raw`Ordering $3^\circ > 2^\circ > 1^\circ$ for boiling point because of molecular branching or placing ethylamine above ethanol.`,
    crossRefs: ['amn-02', 'amn-12'],
    isHighYield: true,
  },
  {
    id: 'amn-12',
    chapterId: 18,
    moduleId: 3,
    category: 'Basicity Thermodynamics',
    title: String.raw`Amine Base Constant ($K_b, \mathrm{p}K_b$) & Gas-Phase $+I$ Order ($3^\circ > 2^\circ > 1^\circ > \mathrm{NH_3}$)`,
    latex: String.raw`\mathrm{R-NH_2 + H_2O} \rightleftharpoons \mathrm{R-NH_3^+ + OH^-};\qquad \mathrm{p}K_b = -\log K_b;\qquad \text{Gas Phase}:\; 3^\circ > 2^\circ > 1^\circ > \mathrm{NH_3}`,
    description:
      String.raw`Amines behave as Bronsted-Lowry bases accepting protons; smaller $\mathrm{p}K_b$ (larger $K_b$, or larger $\mathrm{p}K_a$ of the conjugate acid $\mathrm{RNH_3^+}$ since $\mathrm{p}K_a + \mathrm{p}K_b = 14$ at $298\text{ K}$) signifies a stronger base. In the gas phase without solvent, $+I$ electron release dominates alone, stacking $3^\circ > 2^\circ > 1^\circ > \mathrm{NH_3}$.`,
    variables: [
      { symbol: String.raw`\mathrm{p}K_b \downarrow`, meaning: String.raw`Lower $\mathrm{p}K_b$ = STRONGER base ($\mathrm{p}K_b\ 3.00 \gg \mathrm{p}K_b\ 9.38$)`, unit: String.raw`-\log K_b` },
      { symbol: String.raw`\text{Three Aqueous Forces}`, meaning: String.raw`(1) Alkyl $+I$ stabilisation of $\mathrm{RNH_3^+}$; (2) Water H-bond solvation ($1^\circ$ 3H $>$ $2^\circ$ 2H $>$ $3^\circ$ 1H); (3) Steric bulk hindrance`, unit: String.raw`\text{Solvent triad}` },
    ],
    validity: [
      String.raw`Warning on $\mathrm{p}K_a$ notation: modern exams often report conjugate-acid $\mathrm{p}K_a$ ($14 - \mathrm{p}K_b$)! Higher $\mathrm{p}K_a(\mathrm{BH^+})$ means STRONGER base (e.g. Anilinium $\mathrm{p}K_a = 4.62$, Ethylammonium $\mathrm{p}K_a = 10.71$).`,
    ],
    examApplication:
      String.raw`Distinguishing gas-phase trend ($3^\circ > 2^\circ > 1^\circ$) from aqueous trend and translating between $\mathrm{p}K_b$ and conjugate-acid $\mathrm{p}K_a$ smoothly.`,
    iiserTips:
      String.raw`Always verify whether an exam table lists amine $\mathrm{p}K_b$ (smaller = stronger) or ammonium ion $\mathrm{p}K_a$ (larger = stronger)!`,
    commonTrap:
      String.raw`Interpreting high $\mathrm{p}K_b$ ($9.38$) as a stronger base, or transferring gas-phase $3^\circ > 2^\circ > 1^\circ$ uncritically into aqueous solution.`,
    crossRefs: ['amn-11', 'amn-13', 'amn-14'],
    isHighYield: true,
  },
  {
    id: 'amn-13',
    chapterId: 18,
    moduleId: 3,
    category: 'Aqueous pKb Paradox',
    title: String.raw`Aqueous Methyl vs Ethyl $\mathrm{p}K_b$ Crossovers ($2^\circ$ First in Both Series!)`,
    latex: String.raw`\text{Methyl (aq)}:\;\underbrace{\mathrm{Me_2NH}}_{3.27} > \underbrace{\mathrm{MeNH_2}}_{3.38} > \underbrace{\mathrm{Me_3N}}_{4.22} > \mathrm{NH_3};\qquad \text{Ethyl (aq)}:\;\underbrace{\mathrm{Et_2NH}}_{3.00} > \underbrace{\mathrm{Et_3N}}_{3.25} > \underbrace{\mathrm{EtNH_2}}_{3.29} > \mathrm{NH_3}`,
    description:
      String.raw`In water at $298\text{ K}$, $+I$ induction (favouring $3^\circ$) clashes against ammonium hydration (favouring $1^\circ$ with three $\mathrm{N-H^+}$ H-bonds) and steric crowding. Both effects compromise cleanly placing the SECONDARY ($2^\circ$) amine at the top in BOTH series, while small methyl lets $1^\circ$ out-hydrate $3^\circ$ ($2>1>3$) and bulkier $+I$ ethyl keeps $3^\circ$ barely ahead of $1^\circ$ ($2>3>1$).`,
    variables: [
      { symbol: String.raw`\text{Methyl }2>1>3`, meaning: String.raw`$\mathrm{(CH_3)_2NH}\;(3.27) > \mathrm{CH_3NH_2}\;(3.38) > \mathrm{(CH_3)_3N}\;(4.22) > \mathrm{NH_3}\;(4.75)$`, unit: String.raw`\mathrm{p}K_b\;(298\text{ K})` },
      { symbol: String.raw`\text{Ethyl }2>3>1`, meaning: String.raw`$\mathrm{(C_2H_5)_2NH}\;(3.00) > \mathrm{(C_2H_5)_3N}\;(3.25) > \mathrm{C_2H_5NH_2}\;(3.29) > \mathrm{NH_3}\;(4.75)$`, unit: String.raw`\mathrm{p}K_b\;(298\text{ K})` },
    ],
    validity: [
      String.raw`Notice EVERY common alkylamine ($1^\circ, 2^\circ, 3^\circ$) beats Ammonia ($\mathrm{p}K_b = 4.75$) cleanly in water, and $\mathrm{NH_3}$ crushes Aniline ($\mathrm{p}K_b = 9.38$) by $4 \times 10^4\times$!`,
    ],
    examApplication:
      String.raw`One of IISER IAT's highest-probability MCQs: ordering $\mathrm{Me_2NH, MeNH_2, Me_3N, NH_3}$ vs $\mathrm{Et_2NH, Et_3N, EtNH_2, PhNH_2}$ in water vs gas phase!`,
    iiserTips:
      String.raw`Two-digit memory lock: Methyl = "2-1-3", Ethyl = "2-3-1" -- BOTH led by $2^\circ$, BOTH beating $\mathrm{NH_3}$ ($4.75$)!`,
    commonTrap:
      String.raw`Mixing up the two series (putting $\mathrm{Me_3N}$ above $\mathrm{MeNH_2}$, or placing $\mathrm{EtNH_2}$ above $\mathrm{Et_3N}$ in water).`,
    crossRefs: ['amn-12', 'amn-14', 'amn-15'],
    isHighYield: true,
  },
  {
    id: 'amn-14',
    chapterId: 18,
    moduleId: 3,
    category: 'Arylamine Resonance',
    title: String.raw`Why Aniline ($\mathrm{p}K_b\ 9.38$) Is Far Weaker Than Ammonia ($4.75$) & Benzylamine ($4.70$)`,
    latex: String.raw`\mathrm{C_6H_5NH_2}\;(\text{5 resonance forms}) + \mathrm{H^+} \rightleftharpoons \mathrm{C_6H_5NH_3^+}\;(\text{only 2 Kekule!});\qquad \mathrm{PhCH_2NH_2}\;(4.70) \gg \mathrm{PhNH_2}\;(9.38)`,
    description:
      String.raw`In aniline, nitrogen's lone pair conjugates strongly with the benzene $\pi$ cloud across five contributing structures, scattering negative density onto ortho/para ring carbons and making the lone pair far less available for $\mathrm{H^+}$. Protonation destroys that extra resonance (leaving only 2 Kekule forms in anilinium), shifting equilibrium steeply left ($\mathrm{p}K_b = 9.38$).`,
    variables: [
      { symbol: String.raw`\mathrm{PhCH_2NH_2}\;(4.70)`, meaning: String.raw`Benzylamine isolates N behind an $sp^3\ \mathrm{CH_2}$ insulator -- behaves as an aliphatic base, slightly beating $\mathrm{NH_3}$ ($4.75$)!`, unit: String.raw`\mathrm{p}K_b = 4.70` },
      { symbol: String.raw`\text{Cyclohexylamine}\;(3.3)`, meaning: String.raw`No aromatic $\pi$-cloud at all: matches strong aliphatic $1^\circ$ amines ($10^6\times$ stronger than aniline)`, unit: String.raw`\mathrm{p}K_b \approx 3.3` },
    ],
    validity: [
      String.raw`In NCERT's exact table: Benzylamine has $\mathrm{p}K_b = 4.70$, technically slightly stronger than Ammonia ($4.75$) though $\mathrm{PhCH_2}$ exerts mild $-I$ vs alkyl chains ($\sim 3.3$).`,
    ],
    examApplication:
      String.raw`Ranking $\mathrm{C_2H_5NH_2}$ ($3.29$) $>$ $\mathrm{C_6H_5CH_2NH_2}$ ($4.70$) $>$ $\mathrm{NH_3}$ ($4.75$) $>$ $\mathrm{C_6H_5NH_2}$ ($9.38$) $>$ $\mathrm{(C_6H_5)_2NH}$ ($13.2$).`,
    iiserTips:
      String.raw`Also watch $\mathrm{C_6H_5NHCH_3}$ ($\mathrm{p}K_b = 9.30$, slightly beats aniline via $+I$ methyl) and $(C_6H_5)_2NH$ (nearly neutral, fails dil. HCl salt formation!).`,
    commonTrap:
      String.raw`Treating benzylamine ($\mathrm{PhCH_2NH_2}$) like an aromatic arylamine of $\mathrm{p}K_b \approx 9$ instead of aliphatic-like $\mathrm{p}K_b = 4.70$.`,
    crossRefs: ['amn-04', 'amn-12', 'amn-15'],
    isHighYield: true,
  },
  {
    id: 'amn-15',
    chapterId: 18,
    moduleId: 3,
    category: 'Substituted Anilines',
    title: String.raw`Ring-Substituted Aniline $\mathrm{p}K_b$ Rules: EDG ($-\mathrm{OCH_3, -CH_3}$) Boost vs EWG ($-\mathrm{NO_2, -X}$)`,
    latex: String.raw`p\text{-Anisidine}\;(-\mathrm{OMe,\ +R}) > p\text{-Toluidine}\;(-\mathrm{Me,\ +I}) > \mathrm{PhNH_2}\;(9.38) > m\text{-NO}_2 > p\text{-Nitroaniline}\;(-R,\ 13.0)`,
    description:
      String.raw`Electron-donating substituents ($-\mathrm{OCH_3}$, $-\mathrm{CH_3}$) push electron density into the aromatic ring at the $para$ position, suppressing lone-pair leakage from nitrogen and increasing basicity. Electron-withdrawing groups ($-\mathrm{NO_2}$, $-\mathrm{CN}$, $-\mathrm{COOH}$, halogens) drain lone-pair density strongly -- especially $-R$ $-\mathrm{NO_2}$ at $para$ ($\mathrm{p}K_b \approx 13.0$).`,
    variables: [
      { symbol: String.raw`\text{Aniline Ortho Effect}`, meaning: String.raw`In substituted ANILINES, ortho-substituents (even $-\mathrm{CH_3}$ in $o$-toluidine, $\mathrm{p}K_b\ 9.6$!) WEAKEN basicity via SIP/hydration blockage (opposite of benzoic acid!)`, unit: String.raw`\text{SIP weakens base}` },
      { symbol: String.raw`p\text{- vs }m\text{-Anisidine}`, meaning: String.raw`$p\text{-MeO}$ ($+R$ beats $-I$) strengthens aniline, whereas $m\text{-MeO}$ (only $-I$, zero $+R$!) actually weakens it below aniline!`, unit: String.raw`\text{Position switch}` },
    ],
    validity: [
      String.raw`Notice the opposite Ortho Effect polarity: $o$-methylbenzoic acid is STRONGER than benzoic acid (steric twist destabilises acid/non-coplanar carboxyl), whereas $o$-toluidine ($\mathrm{p}K_b\ 9.56$) is WEAKER than aniline ($9.38$) and $p$-toluidine ($8.92$) due to Steric Inhibition of Protonation (SIP)!`,
    ],
    examApplication:
      String.raw`Ordering $p$-nitroaniline, aniline, $p$-toluidine, and $p$-anisidine, plus spotting why $p$-methoxyaniline ($+R$) beats aniline whereas $m$-methoxyaniline ($-I$) loses to aniline!`,
    iiserTips:
      String.raw`SIP vs SIR check: Benzoic acid ortho substituent $\implies$ stronger acid; Aniline ortho substituent $\implies$ weaker base!`,
    commonTrap:
      String.raw`Making $o$-toluidine more basic than $p$-toluidine or ranking $m$-methoxyaniline stronger than aniline.`,
    crossRefs: ['amn-13', 'amn-14', 'amn-22'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 4: ACYLATION, CARBYLAMINE, HNO2 & HINSBERG TESTS
  // =====================================================================
  {
    id: 'amn-16',
    chapterId: 18,
    moduleId: 4,
    category: 'Acylation & Pyridine Role',
    title: String.raw`Amine Acylation ($\mathrm{RCOCl/Ac_2O}$ + Pyridine Trap) vs Schotten-Baumann Benzoylation`,
    latex: String.raw`\mathrm{R-NH_2 + CH_3COCl} \xrightarrow{\text{Pyridine (HCl scavenger)}} \mathrm{R-NH-COCH_3} + \mathrm{C_5H_5NH^+Cl^-};\qquad 3^\circ\;\mathrm{R_3N + CH_3COCl} \to \text{No amide!}`,
    description:
      String.raw`Primary and secondary amines contain replaceable $\mathrm{N-H}$ bonds and undergo nucleophilic acyl substitution with acid chlorides, anhydrides, or esters to yield substituted amides ($\mathrm{N}$-acyl protection). Stronger base pyridine neutralises released HCl cleanly so unreacted amine is not tied up as unreactive $\mathrm{RNH_3^+Cl^-}$ salt.`,
    variables: [
      { symbol: String.raw`\text{Pyridine function}`, meaning: String.raw`Base ($\mathrm{p}K_b \approx 8.8$, sterically unhindered tertiary amine) scrubs $\mathrm{HCl}$ driving equilibrium forward`, unit: String.raw`\text{Acid trap}` },
      { symbol: String.raw`\text{Schotten-Baumann}`, meaning: String.raw`Acylating amines/phenols with Benzoyl chloride ($\mathrm{PhCOCl}$) in aqueous $\mathrm{NaOH}$ gives clean benzamide derivatives`, unit: String.raw`\mathrm{PhCOCl / OH^-}` },
      { symbol: String.raw`3^\circ\text{ Inactivity}`, meaning: String.raw`Tertiary amines ($\mathrm{R_3N}$) lack $\mathrm{N-H}$ to eliminate HCl cleanly, failing permanent amide formation`, unit: String.raw`\text{Needs N-H}` },
    ],
    validity: [
      String.raw`In the reaction of excess $\mathrm{CH_3I}$ with an amine (exhaustive alkylation / Hofmann methylation), even $3^\circ$ amines react into quaternary ammonium iodides $\mathrm{R_4N^+I^-}$.`,
    ],
    examApplication:
      String.raw`Explaining why pyridine must accompany acetyl chloride during ethanamine/aniline acetylation and identifying why triethylamine forms no stable amide.`,
    iiserTips:
      String.raw`Count replaceable hydrogens on N: $1^\circ$ amines can form amide only once cleanly under mild conditions (mono-acyl), $2^\circ$ forms $N,N$-dialkylamide, $3^\circ$ refuses acyl substitution!`,
    commonTrap:
      String.raw`Writing N,N-diethylbenzamide from triethylamine $+\ \mathrm{PhCOCl}$ or forgetting pyridine's HCl-scavenging role.`,
    crossRefs: ['amn-01', 'amn-07', 'amn-23'],
    isHighYield: false,
  },
  {
    id: 'amn-17',
    chapterId: 18,
    moduleId: 4,
    category: 'Carbylamine Test',
    title: String.raw`Carbylamine / Isocyanide Assay ($\mathrm{CHCl_3 + 3\,KOH}$): Strict $1^\circ$ Aliphatic + Aromatic Rule`,
    latex: String.raw`\mathrm{R-NH_2\;(or\ Ar-NH_2)} + \mathrm{CHCl_3 + 3\,KOH\;(alc.)} \xrightarrow{\Delta} \underbrace{\mathrm{R-N\equiv C\;\;(\text{Isocyanide})}}_{\text{Intolerable foul smell!}} + \mathrm{3\,KCl + 3\,H_2O}`,
    description:
      String.raw`Warming ANY primary amine -- whether aliphatic ($\mathrm{R-NH_2}$) OR aromatic ($\mathrm{Ar-NH_2}$, such as aniline and $p$-toluidine!) -- with chloroform and ethanolic potassium hydroxide generates dichlorocarbene ($\mathrm{:CCl_2}$), which converts $-\mathrm{NH_2}$ into an intolerably foul-smelling isocyanide (carbylamine). Secondary and tertiary amines test strictly NEGATIVE.`,
    variables: [
      { symbol: String.raw`\text{:CCl}_2\text{ Carbene}`, meaning: String.raw`Electrophilic singlet dichlorocarbene intermediate attacks primary $-\mathrm{NH_2}$ lone pair`, unit: String.raw`\text{Intermediate}` },
      { symbol: String.raw`\text{Both R \& Ar }1^\circ`, meaning: String.raw`Ethanamine, Aniline, Benzylamine, and tert-Butylamine ALL pass Carbylamine cleanly!`, unit: String.raw`1^\circ\text{ Universal}` },
    ],
    validity: [
      String.raw`Secondary amines ($N$-methylaniline, diethylamine) and tertiary amines ($N,N$-dimethylaniline, triethylamine) completely FAIL Carbylamine!`,
      String.raw`Remember the Reimer-Tiemann parallel (Ch 16): Phenol + $\mathrm{CHCl_3/KOH}$ ALSO uses dichlorocarbene $\mathrm{:CCl_2}$!`,
    ],
    examApplication:
      String.raw`Distinguishing Aniline ($1^\circ$, passes!) cleanly from N-Methylaniline ($2^\circ$, fails!) and N,N-Dimethylaniline ($3^\circ$, fails!) via chloroform + alc. KOH.`,
    iiserTips:
      String.raw`Test #1 Exam Trap Alert: Do NOT disqualify Aniline ($\mathrm{PhNH_2}$) or tert-Butylamine ($t\text{-}\mathrm{BuNH_2}$) -- both have $-\mathrm{NH_2}$ ($1^\circ$!) so both produce unbearable $\mathrm{-NC}$ odour!`,
    commonTrap:
      String.raw`Claiming aniline fails Carbylamine because it is an aromatic amine, or thinking diethylamine passes Carbylamine.`,
    crossRefs: ['amn-02', 'amn-18', 'amn-19'],
    isHighYield: true,
  },
  {
    id: 'amn-18',
    chapterId: 18,
    moduleId: 4,
    category: 'Nitrous Acid Test',
    title: String.raw`Cold $\mathrm{HNO_2}$ ($\mathrm{NaNO_2 + HCl}$, $273-278\text{ K}$) 4-Way Amine Differentiation`,
    latex: String.raw`\text{Cold }\mathrm{HNO_2} \begin{cases} 1^\circ\;\mathrm{RNH_2} \to \mathrm{[RN_2^+]} \xrightarrow{\mathrm{H_2O}} \mathrm{ROH + N_2\uparrow\;(quantitative)} \\ 1^\circ\;\mathrm{ArNH_2} \xrightarrow{273-278\text{ K}} \mathrm{ArN_2^+Cl^-}\;\;(\text{stable diazonium; }+\ \beta\text{-naphthol} \to \text{orange dye}) \\ 2^\circ\;\mathrm{R_2NH} \to \mathrm{R_2N-N=O\downarrow}\;\;(\text{yellow oily }N\text{-nitrosamine}) \\ 3^\circ\;\mathrm{R_3N} \to \mathrm{R_3NH^+NO_2^-}\;\;(\text{clear soluble salt}) \end{cases}`,
    description:
      String.raw`Freshly prepared nitrous acid ($\mathrm{NaNO_2 + dil.\ HCl}$ at $0-5^\circ\mathrm{C}$) splits primary aliphatic and primary aromatic amines decisively while catching secondary amines as yellow water-insoluble oily nitrosamines. Unlike arylamines, unstable $\mathrm{RN_2^+}$ alkyl diazonium ions decompose instantaneously with brisk $\mathrm{N_2}$ gas liberation.`,
    variables: [
      { symbol: String.raw`\mathrm{CH_3NH_2\ exception}`, meaning: String.raw`Cold $\mathrm{CH_3NH_2 + HNO_2}$ gives primarily dimethyl ether ($\mathrm{CH_3OCH_3}$) + methyl nitrite ($\mathrm{CH_3ONO}$) alongside methanol`, unit: String.raw`\text{Methyl special}` },
      { symbol: String.raw`\text{Van Slyke }\mathrm{N_2}`, meaning: String.raw`Quantitative nitrogen bubble volume measures $1^\circ$ aliphatic $-\mathrm{NH_2}$ groups (incl. amino acids)`, unit: String.raw`1\text{ mol }\mathrm{N_2}/\text{mol}` },
      { symbol: String.raw`3^\circ\text{ Aryl Contrast}`, meaning: String.raw`Unlike $3^\circ$ alkylamines (soluble salt), $N,N$-dimethylaniline undergoes $p$-ring nitrosation ($\to$ green $p$-nitroso derivative)!`, unit: String.raw`\text{Ring attack}` },
    ],
    validity: [
      String.raw`Liebermann nitroso test validates $2^\circ$ nitrosamine yellow oils: warming $\mathrm{R_2N-N=O}$ with phenol + $\mathrm{H_2SO_4}$ gives a green $\to$ red $\to$ deep blue colour shift on dilution and alkali.`,
    ],
    examApplication:
      String.raw`Crucial pair differentiation: Benzylamine ($\mathrm{PhCH_2NH_2} \to \mathrm{N_2\uparrow} + \mathrm{PhCH_2OH}$) vs Aniline ($\mathrm{PhNH_2} \to$ stable diazonium salt passing $\beta$-naphthol scarlet-orange dye test!).`,
    iiserTips:
      String.raw`Cold $\mathrm{NaNO_2 + HCl}$ followed by alkaline $\beta$-naphthol is THE official lab test distinguishing $1^\circ$ aromatic amine (brilliant dye, zero $\mathrm{N_2}$ cold) from benzylamine/ethanamine ($\mathrm{N_2}$ bubbles, no dye)!`,
    commonTrap:
      String.raw`Drawing ethanediazonium chloride ($\mathrm{CH_3CH_2N_2^+Cl^-}$) as an isolable stable salt at $275\text{ K}$, or missing yellow nitrosamine oils for $2^\circ$ amines.`,
    crossRefs: ['amn-04', 'amn-17', 'amn-26', 'amn-27'],
    isHighYield: true,
  },
  {
    id: 'amn-19',
    chapterId: 18,
    moduleId: 4,
    category: 'Hinsberg Reagent',
    title: String.raw`Hinsberg's Reagent ($\mathrm{C_6H_5SO_2Cl}$): Three-Way Reaction & $\mathrm{KOH}$ Solubility Gate`,
    latex: String.raw`\mathrm{PhSO_2Cl} \begin{cases} +\;1^\circ\;\mathrm{RNH_2} \to \mathrm{PhSO_2-NH-R}\;\;(\text{1 acidic }\mathrm{N-H}\implies \mathbf{\text{SOLUBLE in aq. KOH}}) \\ +\;2^\circ\;\mathrm{R_2NH} \to \mathrm{PhSO_2-NR_2}\;\;(\text{0 }\mathrm{N-H}\implies \mathbf{\text{INSOLUBLE ppt in KOH}}) \\ +\;3^\circ\;\mathrm{R_3N} \to \mathbf{\text{No Sulfonamide Reaction}}\;\;(\text{free amine dissolves in HCl}) \end{cases}`,
    description:
      String.raw`Benzenesulfonyl chloride (Hinsberg's reagent; modern NCERT replaced earlier $p$-toluenesulfonyl chloride) discriminates $1^\circ, 2^\circ$, and $3^\circ$ amines both chemically AND physically. The strongly electron-withdrawing sulfonyl group ($\mathrm{-SO_2-}$) renders the single remaining $\mathrm{N-H}$ on a $1^\circ$ sulfonamide acidic enough to dissolve as a salt in aqueous KOH.`,
    variables: [
      { symbol: String.raw`1^\circ\text{ Sulfonamide}`, meaning: String.raw`$\mathrm{N}$-Alkylbenzenesulfonamide ($\mathrm{PhSO_2NHR}$) forms soluble potassium salt $\mathrm{PhSO_2N^-K^+R}$; HCl reprecipitates it!`, unit: String.raw`\text{KOH Soluble}` },
      { symbol: String.raw`2^\circ\text{ Sulfonamide}`, meaning: String.raw`$\mathrm{N,N}$-Dialkylbenzenesulfonamide ($\mathrm{PhSO_2NR_2}$) carries ZERO acidic $\mathrm{N-H}$ hydrogens: precipitates insolubly even in $\mathrm{KOH}$`, unit: String.raw`\text{KOH Insoluble}` },
      { symbol: String.raw`3^\circ\text{ Inertia}`, meaning: String.raw`Lacks $\mathrm{N-H}$ bond to expel HCl: remains unchanged oily/insoluble layer in $\mathrm{KOH}$, dissolving in dil. $\mathrm{HCl}$`, unit: String.raw`\text{No reaction}` },
    ],
    validity: [
      String.raw`Notice both aliphatic AND aromatic $1^\circ$ amines (e.g. aniline) form $\mathrm{KOH}$-soluble sulfonamides! Also, acidifying the clear $\mathrm{KOH}$ filtrate precipitates pure $1^\circ$ sulfonamide before hydrolysis recovers free amine.`,
    ],
    examApplication:
      String.raw`NCERT Intext & IAT classic: Given a mixture of $\mathrm{EtNH_2, Et_2NH, Et_3N}$, state exact phases dissolving in $\mathrm{KOH}$ vs insoluble solid vs no reaction with $\mathrm{C_6H_5SO_2Cl}$.`,
    iiserTips:
      String.raw`Check proton count carefully: $1^\circ$ loses 1 H to HCl, leaving 1 acidic H $\implies$ dissolves in alkali! $2^\circ$ loses its lone H to HCl, leaving 0 H $\implies$ insoluble precipitate!`,
    commonTrap:
      String.raw`Thinking $2^\circ$ amine's sulfonamide ($\mathrm{PhSO_2NEt_2}$) dissolves in aqueous KOH, or saying $3^\circ$ amine forms an insoluble sulfonamide.`,
    crossRefs: ['amn-17', 'amn-18', 'amn-20'],
    isHighYield: true,
  },
  {
    id: 'amn-20',
    chapterId: 18,
    moduleId: 4,
    category: 'Amine Separation',
    title: String.raw`Three-Amine Separation Protocol: Hinsberg Extraction vs Distillation vs $\mathrm{NaHCO_3}$`,
    latex: String.raw`\text{Mix }(1^\circ+2^\circ+3^\circ) \xrightarrow{\mathrm{PhSO_2Cl / KOH}} \underbrace{\text{Aq. Filtrate } (1^\circ\text{ salt})}_{\xrightarrow{\mathrm{H^+/KOH\ \Delta}} 1^\circ\text{ RNH}_2} + \underbrace{\text{Solid (}2^\circ\text{)}}_{\xrightarrow{\mathrm{H_2SO_4/\Delta}} 2^\circ\text{ R}_2\mathrm{NH}} + \underbrace{\text{Ether Layer (}3^\circ\text{)}}_{\text{steam distill}}`,
    description:
      String.raw`Because amines differ only marginally in $\mathrm{p}K_b$, physical separation of a laboratory $1^\circ + 2^\circ + 3^\circ$ amine mixture relies on Hinsberg sulfonylation in excess KOH: steam-volatile $3^\circ$ distils untouched, insoluble $2^\circ$ sulfonamide filters off physically, and soluble $1^\circ$ potassium salt remains in aqueous filtrate ready for acid precipitation & hydrolysis.`,
    variables: [
      { symbol: String.raw`\text{Hinsberg Regeneration}`, meaning: String.raw`Acidifying clear aqueous $1^\circ$ filtrate recovers $\mathrm{RNHSO_2Ph}$; refluxing both $1^\circ$ and $2^\circ$ sulfonamides in $70\%\ \mathrm{H_2SO_4}$ liberates free amines`, unit: String.raw`\text{Full recovery}` },
      { symbol: String.raw`\text{Mix }\mathrm{PhCOOH / PhNH_2 / PhCHO}`, meaning: String.raw`In an organic neutral-acid-base mix: $\mathrm{NaHCO_3}$ extracts acid, $\mathrm{dil.\ HCl}$ extracts $\mathrm{PhNH_2}$ as $\mathrm{PhNH_3^+Cl^-}$, neutral $\mathrm{PhCHO}$ stays in ether!`, unit: String.raw`\text{Funnel order}` },
    ],
    validity: [
      String.raw`Remember modern NCERT stresses $\mathrm{C_6H_5SO_2Cl}$ (replacing earlier $p$-toluenesulfonyl chloride) and confirms $\mathrm{dil.\ HCl}$ cleanly pulls aniline out of ether/benzene solutions.`,
    ],
    examApplication:
      String.raw`Extracting aniline cleanly from a mixture of aniline, phenol, and nitrobenzene ($\mathrm{dil.\ HCl \to}$ aniline salt; $\mathrm{aq.\ NaOH \to}$ phenoxide; remaining ether $\to$ nitrobenzene!).`,
    iiserTips:
      String.raw`Extraction mantra for Organic Mixtures: Acidic ($\mathrm{RCOOH}$ + $\mathrm{NaHCO_3}$), Weakly acidic ($\mathrm{PhOH}$ + $\mathrm{NaOH}$), Basic ($\mathrm{PhNH_2}$ + $\mathrm{dil.\ HCl}$), Neutral ($\mathrm{PhNO_2/PhCHO}$ remains in organic layer)!`,
    commonTrap:
      String.raw`Trying to separate $1^\circ/2^\circ/3^\circ$ amines cleanly using aqueous $\mathrm{NaHCO_3}$ or $\mathrm{NaOH}$ without Hinsberg sulfonylation.`,
    crossRefs: ['amn-11', 'amn-19'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 5: ELECTROPHILIC AROMATIC SUBSTITUTION OF ANILINE
  // =====================================================================
  {
    id: 'amn-21',
    chapterId: 18,
    moduleId: 5,
    category: 'Aniline Bromination',
    title: String.raw`Aniline Over-Activation: $\mathrm{Br_2 / H_2O} \to 2,4,6$-Tribromoaniline White Precipitate`,
    latex: String.raw`\mathrm{C_6H_5NH_2 + 3\,Br_2} \xrightarrow{\mathrm{H_2O,\;298\text{ K}}} \underbrace{2,4,6\text{-Tribromoaniline}\downarrow\;(\text{white ppt})}_{\text{No FeBr}_3\text{ catalyst needed!}} + \mathrm{3\,HBr}`,
    description:
      String.raw`Aniline's unshared nitrogen lone pair feeds intense $+R$ electron density into the ortho and para carbons. In polar aqueous bromine water (polarising $\mathrm{Br_2}$ without any Lewis-acid $\mathrm{FeBr_3}$ catalyst!), all three activated positions ($2, 4, 6$) brominate immediately to deposit a heavy white solid of $2,4,6$-tribromoaniline.`,
    variables: [
      { symbol: String.raw`\text{Why water polarises }\mathrm{Br_2}`, meaning: String.raw`Water solvates bromide and enables easy formation of $\mathrm{PhNH_2}$ + partial phenoxide-like ring polarisation`, unit: String.raw`\text{Rapid }3\times\text{ Br}` },
      { symbol: String.raw`\text{Comparison w/ Phenol}`, meaning: String.raw`Phenol ($\mathrm{PhOH}$) gives an identical white ppt ($2,4,6$-tribromophenol) in $\mathrm{Br_2/H_2O}$!`, unit: String.raw`\text{Both }2,4,6\text{ ppt}` },
    ],
    validity: [
      String.raw`Even in nonpolar $\mathrm{Br_2 / CS_2}$ (unlike phenol which stops at monobromo $p$-bromophenol in $\mathrm{CS_2}$), unprotected aniline is so reactive that it still prefers trisubstitution unless protected first as acetanilide!`,
    ],
    examApplication:
      String.raw`Explaining the stoichiometry ($3\text{ mol }\mathrm{Br_2}$ per mol aniline) and combining this white precipitate step directly into $1,3,5$-tribromobenzene retrosynthesis!`,
    iiserTips:
      String.raw`Memorise this synthetic magic trick: Aniline $+\ 3\mathrm{Br_2/H_2O} \to 2,4,6$-Tribromoaniline $\xrightarrow{\mathrm{NaNO_2/HCl}} \xrightarrow{\mathrm{H_3PO_2}} \mathbf{1,3,5\text{-Tribromobenzene}}$!`,
    commonTrap:
      String.raw`Writing monobromo 4-bromoaniline directly from unprotected aniline + $\mathrm{Br_2/H_2O}$, or requiring $\mathrm{FeBr_3}$ catalyst.`,
    crossRefs: ['amn-22', 'amn-23', 'amn-34'],
    isHighYield: true,
  },
  {
    id: 'amn-22',
    chapterId: 18,
    moduleId: 5,
    category: 'Meta Nitration Anomaly',
    title: String.raw`Aniline Direct Nitration Trap ($\mathrm{HNO_3/H_2SO_4,\ 288 K}$): $51\%$ para + $47\%$ meta + $2\%$ ortho`,
    latex: String.raw`\mathrm{C_6H_5NH_2} \xrightarrow{\mathrm{conc.\ HNO_3 + conc.\ H_2SO_4,\ 288\ K}} 51\%\;p\text{-}\mathrm{NO_2} + \mathbf{47\%}\;m\text{-}\mathrm{NO_2}\;(\text{Anilinium }\mathrm{-NH_3^+}) + 2\%\;o\text{-}\mathrm{NO_2}`,
    description:
      String.raw`Even though $-\mathrm{NH_2}$ is strongly $o/p$-directing, treating bare aniline with strongly acidic nitrating mixture yields an astonishing $47\%$ meta-nitroaniline alongside $51\%$ para and oxidation tars. Concentrated $\mathrm{H_2SO_4}$ protonates basic aniline into anilinium ion ($\mathrm{C_6H_5NH_3^+}$), which lacks a lone pair and pulls electrons strictly via $-I$ as a meta-director.`,
    variables: [
      { symbol: String.raw`-\mathrm{NH_3^+}\text{ Anilinium}`, meaning: String.raw`Equilibrium puts major fraction in strongly deactivating meta-directing $-\mathrm{NH_3^+}$ form`, unit: String.raw`47\%\text{ meta!}` },
      { symbol: String.raw`51\%\text{ para remains}`, meaning: String.raw`Tiny free unprotonated $-\mathrm{NH_2}$ trace is so extraordinarily fast ($10^8\times$) it still feeds $51\%$ para!`, unit: String.raw`51\%\text{ para}` },
      { symbol: String.raw`2\%\text{ ortho}`, meaning: String.raw`Steric hindrance + protonated dipole repulsion suppress ortho attack sharply`, unit: String.raw`2\%\text{ ortho}` },
    ],
    validity: [
      String.raw`Additionally, strongly oxidising $\mathrm{HNO_3}$ destroys unprotected aniline partly into dark tarry quinonoid oxidation byproducts unless masked.`,
    ],
    examApplication:
      String.raw`Direct IISER/JEE/Board favourite: Account for the unexpectedly high $47\%$ yield of $m$-nitroaniline during nitration of aniline at $288\text{ K}$.`,
    iiserTips:
      String.raw`Quote ALL THREE exact NCERT percentages ($51\%\ p$-, $47\%\ m$-, $2\%\ o$-) and explicitly name the protonated anilinium cation ($\mathrm{C_6H_5NH_3^+}$)!`,
    commonTrap:
      String.raw`Listing purely $o/p$ products for unprotected aniline nitration, OR stating anilinium directs meta by $-R$ instead of pure $-I$ (nitrogen in $-\mathrm{NH_3^+}$ has zero empty orbitals for $\pi$-resonance!).`,
    crossRefs: ['amn-21', 'amn-23', 'amn-24'],
    isHighYield: true,
  },
  {
    id: 'amn-23',
    chapterId: 18,
    moduleId: 5,
    category: 'Acetanilide Protection',
    title: String.raw`Acetanilide Protection ($\mathrm{Ac_2O / Pyridine}$): Isolating Clean $p$-Bromo & $p$-Nitroaniline`,
    latex: String.raw`\mathrm{PhNH_2} \xrightarrow{\mathrm{(CH_3CO)_2O / Pyridine}} \underbrace{\mathrm{Ph-NH-COCH_3}}_{\text{Acetanilide (less +R, non-basic!)}} \xrightarrow[\text{or }\mathrm{Br_2 / CH_3COOH}]{\mathrm{HNO_3 / H_2SO_4,\ 288 K}} p\text{-Substituted acetanilide} \xrightarrow{\mathrm{H^+/OH^-}} p\text{-Aniline}`,
    description:
      String.raw`To achieve clean mono-substitution at the $para$ position without $47\%$ meta contamination or trisubstitution, protect aniline temporarily via acetylation ($\mathrm{Ac_2O/pyridine}$). Delocalisation of N's lone pair toward the amide carbonyl oxygen ($-\mathrm{NH-C(=O)CH_3}$) tones down ring activation and prevents acid protonation.`,
    variables: [
      { symbol: String.raw`\text{Why }+R\text{ drops}`, meaning: String.raw`Amide oxygen competes for N's lone pair ($-\mathrm{NH^+=C(O^-)CH_3}$), halving electron supply into benzene`, unit: String.raw`\text{Mild o/p dir.}` },
      { symbol: String.raw`\text{Why zero }\mathrm{NH_3^+}`, meaning: String.raw`Amides are nearly neutral ($\mathrm{p}K_b \approx 14$), refusing protonation in mixed nitrating acid`, unit: String.raw`\text{Stops meta}` },
      { symbol: String.raw`\text{Para dominance}`, meaning: String.raw`Bulky acetamido $-\mathrm{NHCOCH_3}$ shields ortho sites sterically, directing cleanly ($>90\%$) to para!`, unit: String.raw`\text{Mono-para}` },
    ],
    validity: [
      String.raw`Final acidic ($\mathrm{H_3O^+}$) or alkaline ($\mathrm{OH^-}$) amide hydrolysis smoothly cleaves the acetyl protecting mask back to free 4-bromoaniline or 4-nitroaniline.`,
    ],
    examApplication:
      String.raw`Writing the full 3-step sequence converting Aniline $\to$ 4-Bromoaniline or 4-Nitroaniline cleanly using $\mathrm{Ac_2O/Py} \to \text{EAS} \to \mathrm{H_3O^+/OH^-}$.`,
    iiserTips:
      String.raw`Compare both roles of acetylation: on bromination it prevents poly-substitution ($2,4,6 \to$ mono-$4$); on nitration it prevents protonation + oxidation ($47\%$ meta $\to$ pure $p$-)!`,
    commonTrap:
      String.raw`Forgetting the final hydrolysis step ($\mathrm{H_3O^+}$ or $\mathrm{OH^-}$) and stopping at $p$-nitroacetanilide when asked for $p$-nitroaniline.`,
    crossRefs: ['amn-16', 'amn-21', 'amn-22'],
    isHighYield: true,
  },
  {
    id: 'amn-24',
    chapterId: 18,
    moduleId: 5,
    category: 'Sulfanilic Zwitterion',
    title: String.raw`Aniline Sulfonation ($\mathrm{H_2SO_4,\ 453-473 K}$): Sulfanilic Acid Dipolar Zwitterion`,
    latex: String.raw`\mathrm{C_6H_5NH_2 + H_2SO_4} \longrightarrow \mathrm{PhNH_3^+HSO_4^-} \xrightarrow{453-473\text{ K}} \underbrace{\mathrm{^+H_3N-C_6H_4-SO_3^-}}_{\text{Sulfanilic acid Zwitterion}}\;\;(p\text{-major})`,
    description:
      String.raw`Heating anilinium hydrogensulfate strongly ($453-473\text{ K}$) rearranges cleanly to $p$-aminobenzenesulfonic acid (sulfanilic acid). Because strongly acidic $-\mathrm{SO_3H}$ transfers a proton internally to basic $-\mathrm{NH_2}$, sulfanilic acid exists permanently as a high-melting ionic zwitterion completely insoluble in water and organic solvents.`,
    variables: [
      { symbol: String.raw`\text{High mp / Insolubility}`, meaning: String.raw`Strong crystal lattice electrostatics between $+\mathrm{NH_3^+}$ and $-\mathrm{SO_3^-}$ repel benzene/water dissolution`, unit: String.raw`\text{Salt-like solid}` },
      { symbol: String.raw`\text{Alkali vs Acid Test}`, meaning: String.raw`Dissolves cleanly in aqueous $\mathrm{NaOH}$ (forming soluble sulfonate $-\mathrm{SO_3^-Na^+}$), yet FAILS dil. $\mathrm{HCl}$ & diazotisation? Careful: $\mathrm{ArSO_3^-}$ dissolves best in base; does NOT form salt readily with weak dil. HCl!`, unit: String.raw`\text{Amphoteric trap}` },
    ],
    validity: [
      String.raw`Note NCERT contrast: because $-\mathrm{NH_3^+}$ already exists protonated while $-\mathrm{SO_3^-}$ is a very weak conjugate base ($\mathrm{p}K_a$ of $\mathrm{RSO_3H} \approx -1$), sulfanilic acid dissolves in $\mathrm{NaOH}$ yet does NOT react cleanly with ordinary dilute acids!`,
    ],
    examApplication:
      String.raw`Explaining the zwitterionic structure of sulfanilic acid (same concept as $\alpha$-amino acids in Ch 19!) and predicting solubility in $\mathrm{aq.\ NaOH}$ vs $\mathrm{H_2O/Et_2O}$.`,
    iiserTips:
      String.raw`Two famous organic zwitterions in Class 12 NCERT: (1) Sulfanilic acid ($\mathrm{^+H_3N-C_6H_4-SO_3^-}$); (2) Neutral Amino acids ($\mathrm{^+H_3N-CHR-COO^-}$)!`,
    commonTrap:
      String.raw`Drawing sulfanilic acid uncharged as neutral $\mathrm{H_2N-C_6H_4-SO_3H}$ or claiming it dissolves easily in organic ether.`,
    crossRefs: ['amn-22', 'amn-25'],
    isHighYield: false,
  },
  {
    id: 'amn-25',
    chapterId: 18,
    moduleId: 5,
    category: 'Friedel-Crafts Poisoning',
    title: String.raw`Why Aniline Completely Fails Friedel-Crafts Alkylation & Acylation ($\mathrm{AlCl_3}$ Salt Trap)`,
    latex: String.raw`\mathrm{C_6H_5-\ddot{N}H_2} + \mathrm{AlCl_3}\;(\text{Lewis acid}) \longrightarrow \mathrm{C_6H_5-\overset{+}{N}H_2-\overset{-}{Al}Cl_3}\;\;\implies \mathbf{\text{No Friedel-Crafts Reaction!}}`,
    description:
      String.raw`Despite being fiercely ring-activating ($+R$), aniline NEVER undergoes Friedel-Crafts alkylation or acylation. Basic aniline donates its lone pair straight into the Lewis-acid catalyst $\mathrm{AlCl_3}$, forming an insoluble salt whose positively charged $-\mathrm{NH_2^+-AlCl_3^-}$ nitrogen exerts massive inductive deactivation across the ring.`,
    variables: [
      { symbol: String.raw`\text{Lewis Adduct}`, meaning: String.raw`Aniline binds stoichiometric $\mathrm{AlCl_3}$ tightly, turning nitrogen positively charged like $-\mathrm{NR_3^+}$`, unit: String.raw`\text{Deactivating }+\mathrm{N}` },
      { symbol: String.raw`\text{Ch 17 Parallel}`, meaning: String.raw`Both Aniline (basic $-\mathrm{NH_2}$) AND Nitrobenzene / Benzoic acid ($-\mathrm{NO_2 / -COOH}$) completely FAIL Friedel-Crafts!`, unit: String.raw`\text{Shared fail list}` },
    ],
    validity: [
      String.raw`Aniline also does not yield usable alkyl/acyl products cleanly with $\mathrm{RCOCl/AlCl_3}$ without turning $-\mathrm{NH_2}$ into an $N$-acylated/complexed amide first.`,
    ],
    examApplication:
      String.raw`Standard 2-mark/MCQ reasoning: Why does aniline not undergo Friedel-Crafts reaction? (Answer: salt formation between basic $-\mathrm{NH_2}$ and Lewis acid $\mathrm{AlCl_3}$ acquires $+ve$ charge on N turning it strongly deactivating!).`,
    iiserTips:
      String.raw`Exam Friedel-Crafts NO-GO shortlist: Nitrobenzene ($-R$ too weak), Benzoic Acid / Benzaldehyde ($-\mathrm{COOH/-CHO}$ bind $\mathrm{AlCl_3}$), and Aniline (basic $-\mathrm{NH_2}$ locks $\mathrm{AlCl_3}$)!`,
    commonTrap:
      String.raw`Writing $p$-methylaniline from $\mathrm{PhNH_2 + CH_3Cl / AlCl_3}$, or thinking aniline is simply "too deactivating" natively like nitrobenzene.`,
    crossRefs: ['amn-22', 'amn-24'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: DIAZOTISATION, STABILITY & ARENEDIAZONIUM DISPLACEMENTS
  // =====================================================================
  {
    id: 'amn-26',
    chapterId: 18,
    moduleId: 6,
    category: 'Diazotisation Conditions',
    title: String.raw`Ice-Cold Diazotisation ($273-278\text{ K}$): $\mathrm{NaNO_2 + 2\,HCl}$ & Why $>2\text{ eq HCl}$ Matters`,
    latex: String.raw`\mathrm{C_6H_5NH_2 + NaNO_2 + 2\,HCl} \xrightarrow{273-278\text{ K}\;(0-5^\circ\mathrm{C})} \mathrm{C_6H_5N_2^+Cl^- + NaCl + 2\,H_2O}`,
    description:
      String.raw`Primary aromatic amines convert cleanly into arenediazonium salts using freshly generated nitrous acid ($\mathrm{NaNO_2 + 2\,HCl}$) strictly maintained at $273-278\text{ K}$. Over $2$ moles of $\mathrm{HCl}$ per mole amine is essential: $1\text{ eq}$ converts amine to anilinium chloride, $1\text{ eq}$ releases $\mathrm{HNO_2}$ from $\mathrm{NaNO_2}$, and excess acid stops free aniline self-coupling.`,
    variables: [
      { symbol: String.raw`273-278\text{ K}`, meaning: String.raw`Above $283\text{ K}$ ($10^\circ\mathrm{C}$), $\mathrm{PhN_2^+}$ hydrolyses rapidly to Phenol ($\mathrm{PhOH}$) + $\mathrm{N_2\uparrow}$`, unit: String.raw`0-5^\circ\mathrm{C}` },
      { symbol: String.raw`\text{3rd eq excess HCl}`, meaning: String.raw`Suppresses free unprotonated $\mathrm{PhNH_2}$ so formed $\mathrm{PhN_2^+}$ cannot react prematurely to yellow diazoamino dye`, unit: String.raw`\text{Side-reaction shield}` },
    ],
    validity: [
      String.raw`Arenediazonium solutions are always prepared fresh in situ and reacted immediately while chilled in an ice-bath.`,
    ],
    examApplication:
      String.raw`Balanced stoichiometry ($2\text{ HCl}$ minimum, $>2\text{ HCl}$ practical) and predicting Phenol formation if ice-bath cooling fails ($>283\text{ K}$).`,
    iiserTips:
      String.raw`Never confuse Ch 18 Diazotisation ($\mathrm{PhNH_2 + NaNO_2 + HCl,\ 275 K}$) with Ch 17 Etard/Rosenmund -- remember "Ice-cold $0-5^\circ\mathrm{C}$ = Diazonium"!`,
    commonTrap:
      String.raw`Using only $1\text{ mol}$ $\mathrm{HCl}$ per mol aniline or running diazotisation under warm reflux (makes phenol instead!).`,
    crossRefs: ['amn-18', 'amn-27', 'amn-31'],
    isHighYield: true,
  },
  {
    id: 'amn-27',
    chapterId: 18,
    moduleId: 6,
    category: 'Diazonium Stability',
    title: String.raw`Resonance Stabilisation of $\mathrm{ArN_2^+}$ vs Explosive Breakdown of Alkyl $\mathrm{RN_2^+}$`,
    latex: String.raw`\mathrm{Ar-N^+\equiv N:} \longleftrightarrow \text{ortho/para quinonoid hybrids}\;\;(\text{C-N partial double bond});\qquad \mathrm{R-N_2^+}\;\;(\text{no resonance}\implies \text{instant }\mathrm{N_2\uparrow})`,
    description:
      String.raw`Alkyl diazonium salts ($\mathrm{R-N_2^+Cl^-}$) decompose instantaneously even at $273\text{ K}$ because aliphatic chains cannot delocalise the positive charge and $\mathrm{N_2}$ is an ultra-stable leaving group. Conversely, arenediazonium ions spread positive charge across the ortho/para benzene carbons via $\mathrm{C-N}$ resonance, remaining stable in ice-cold aqueous solution.`,
    variables: [
      { symbol: String.raw`\mathrm{Ar-N_2^+}\text{ C-N bond}`, meaning: String.raw`Partial $\pi$-conjugation strengthens aryl $\mathrm{C-N}$ bond briefly while cold ($273-278\text{ K}$)`, unit: String.raw`\text{Ice-bath stable}` },
      { symbol: String.raw`\text{EWG/EDG effect}`, meaning: String.raw`Electron-donating groups stabilise $\mathrm{ArN_2^+}$ slightly against thermal loss, whereas strong heat still drives $\mathrm{N_2\uparrow}$`, unit: String.raw`\Delta \to \mathrm{N_2\uparrow}` },
    ],
    validity: [
      String.raw`Important distinction: $\mathrm{ArN_2^+}$ acts strictly as a weak ELECTROPHILE (never nucleophilic) in azo coupling and undergoes unimolecular/radical displacements expelling inert $\mathrm{N_2}$ gas.`,
    ],
    examApplication:
      String.raw`Explaining why methanediazonium or ethanediazonium cannot be stored even at $273\text{ K}$ while benzenediazonium chloride persists cleanly until reacted.`,
    iiserTips:
      String.raw`Draw the 4 canonical structures spreading $+$ charge onto ortho and para ring carbons (notice the terminal $\mathrm{-N^+=N}$ double bond resonance form!).`,
    commonTrap:
      String.raw`Explaining arenediazonium stability purely via "$+I$ inductive effect of benzene ring" instead of $\pi$-resonance delocalisation dispersing $+ve$ charge across the ring.`,
    crossRefs: ['amn-18', 'amn-26', 'amn-28'],
    isHighYield: true,
  },
  {
    id: 'amn-28',
    chapterId: 18,
    moduleId: 6,
    category: 'Chloride vs Fluoroborate',
    title: String.raw`Diazonium Salts Physical Split: $\mathrm{ArN_2^+Cl^-}$ (Soluble, Explosive Dry) vs $\mathrm{ArN_2^+BF_4^-}$ (Stable Solid)`,
    latex: String.raw`\mathrm{ArN_2^+Cl^-}\;(\text{colourless crystalline, }\mathbf{\text{water-soluble}},\text{ explodes when dried}) \xrightarrow{\mathrm{HBF_4}} \mathrm{ArN_2^+BF_4^-}\;(\mathbf{\text{water-insoluble}},\text{ stable at }298\text{ K!})`,
    description:
      String.raw`Benzenediazonium chloride is a colourless crystalline ionic solid that dissolves freely in cold water, slowly decomposes in warm water, and detonates dangerously if dried completely. Exchanging chloride for tetrafluoroborate ($\mathrm{HBF_4}$) precipitates crystalline $\mathrm{ArN_2^+BF_4^-}$ which is water-insoluble and remarkably stable even when dried at room temperature.`,
    variables: [
      { symbol: String.raw`\mathrm{ArN_2^+Cl^-}`, meaning: String.raw`Ionises cleanly in cold water; handle strictly wet in solution -- unstable above $283\text{ K}$`, unit: String.raw`\text{Soluble / Shock-risk}` },
      { symbol: String.raw`\mathrm{ArN_2^+BF_4^-}`, meaning: String.raw`Isolable, weighable room-temperature salt; key gateway to Fluoroarenes ($\Delta$) and Nitroarenes ($\mathrm{NaNO_2/Cu}$)`, unit: String.raw`\text{Insoluble / Stable}` },
    ],
    validity: [
      String.raw`Notice both reactivity paths diverge cleanly from $\mathrm{ArN_2^+BF_4^-}$: dry pyrolysis yields Fluorobenzene; boiling with aqueous $\mathrm{NaNO_2 + Cu}$ gives Nitrobenzene!`,
    ],
    examApplication:
      String.raw`Direct NCERT physical-property comparison question contrasting $\mathrm{C_6H_5N_2^+Cl^-}$ and $\mathrm{C_6H_5N_2^+BF_4^-}$ solubility and room-temperature thermal stability.`,
    iiserTips:
      String.raw`Two properties flip together on switching $\mathrm{Cl^- \to BF_4^-}$: Water Solubility flips (Soluble $\to$ Insoluble!) AND Stability flips (Cold-only/Explosive dry $\to$ $298\text{ K}$ Stable solid!)`,
    commonTrap:
      String.raw`Claiming benzenediazonium fluoroborate is highly water-soluble or explodes instantaneously at $298\text{ K}$.`,
    crossRefs: ['amn-26', 'amn-27', 'amn-30'],
    isHighYield: false,
  },
  {
    id: 'amn-29',
    chapterId: 18,
    moduleId: 6,
    category: 'Sandmeyer vs Gattermann',
    title: String.raw`Sandmeyer ($\mathrm{Cu_2X_2 / CuCN}$) vs Gattermann ($\mathrm{Cu\ Powder / HX}$): Yield & Catalyst Switch`,
    latex: String.raw`\mathrm{ArN_2^+Cl^-} \begin{cases} \xrightarrow{\mathrm{Cu_2Cl_2/HCl},\;\mathrm{Cu_2Br_2/HBr},\;\text{or}\;\mathrm{CuCN/KCN}} \mathrm{Ar-Cl},\;\mathrm{Ar-Br},\;\text{or}\;\mathrm{Ar-CN + N_2\uparrow}\;\;(\text{Sandmeyer}) \\ \xrightarrow{\mathrm{Cu\ powder / HCl}\;\text{or}\;\mathrm{Cu / HBr}} \mathrm{Ar-Cl}\;\text{or}\;\mathrm{Ar-Br + N_2\uparrow + CuX}\;\;(\text{Gattermann}) \end{cases}`,
    description:
      String.raw`Copper(I) salts dissolved in the matching hydrohalic or cyanide acid (Sandmeyer) displace $-\mathrm{N_2^+}$ cleanly with $-\mathrm{Cl}, -\mathrm{Br}$, or $-\mathrm{CN}$ via radical-copper electron transfer in superior yields. Metallic copper powder + HX (Gattermann) accomplishes $-\mathrm{Cl}/-\mathrm{Br}$ exchange with simpler workup yet consistently lower yield than Sandmeyer.`,
    variables: [
      { symbol: String.raw`\text{Cuprous vs Cupric}`, meaning: String.raw`Sandmeyer uses $\mathrm{Cu(I)}$ salts ($\mathrm{Cu_2Cl_2 / CuCl / Cu_2Br_2 / CuCN}$) -- NOT cupric $\mathrm{CuCl_2}$!`, unit: String.raw`\mathrm{Cu(I)\ active}` },
      { symbol: String.raw`\mathrm{CuCN \to ArCN}`, meaning: String.raw`Installing $-\mathrm{CN}$ adds $+1\text{ C}$ onto benzene: hydrolyse to $\mathrm{ArCOOH}$ or reduce with $\mathrm{LiAlH_4}$ to $\mathrm{ArCH_2NH_2}$`, unit: String.raw`+1\text{ C}\text{ gateway}` },
    ],
    validity: [
      String.raw`Gattermann cannot cleanly replace $-\mathrm{N_2^+}$ with $-\mathrm{F}$ or $-\mathrm{I}$, and Sandmeyer generally beats Gattermann on yield!`,
    ],
    examApplication:
      String.raw`Converting Aniline $\to$ Benzonitrile $\to$ Benzoic acid (impossible via direct Friedel-Crafts carboxylation!), or contrasting Sandmeyer vs Gattermann catalysts.`,
    iiserTips:
      String.raw`Compare ALL THREE "Gattermann" reactions across NCERT Ch 16, 17, 18 cleanly: Phenol + $\mathrm{HCN/HCl}$ = Gattermann Aldehyde; Benzene + $\mathrm{CO/HCl}$ = Gattermann-Koch; $\mathrm{ArN_2^+}$ + $\mathrm{Cu/HCl}$ = Gattermann Diazonium!`,
    commonTrap:
      String.raw`Confusing Sandmeyer ($\mathrm{Cu_2Cl_2}$) with Gattermann ($\mathrm{Cu\ powder}$), or claiming Gattermann beats Sandmeyer in reaction yield.`,
    crossRefs: ['amn-26', 'amn-30', 'amn-35'],
    isHighYield: true,
  },
  {
    id: 'amn-30',
    chapterId: 18,
    moduleId: 6,
    category: 'Ar-I, Ar-F & Ar-NO2',
    title: String.raw`Copper-Free $\mathrm{KI}$ ($\to \mathrm{ArI}$), Balz-Schiemann ($\mathrm{HBF_4/\Delta \to ArF}$) & $\mathrm{NaNO_2/Cu \to ArNO_2}$`,
    latex: String.raw`\mathrm{ArN_2^+Cl^-} \begin{cases} \xrightarrow{\mathrm{aq.\ KI},\;\text{warm}} \mathrm{Ar-I + KCl + N_2\uparrow}\;\;(\text{NO Cu catalyst!}) \\ \xrightarrow{\mathrm{HBF_4}} \mathrm{ArN_2^+BF_4^-} \xrightarrow{\Delta} \mathrm{Ar-F + BF_3 + N_2\uparrow}\;\;(\text{Balz-Schiemann}) \\ \xrightarrow{\mathrm{HBF_4}} \mathrm{ArN_2^+BF_4^-} \xrightarrow{\mathrm{NaNO_2 / Cu,\ \Delta}} \mathrm{Ar-NO_2 + NaBF_4 + N_2\uparrow} \end{cases}`,
    description:
      String.raw`Direct ring iodination is reversible ($\mathrm{HI}$) and direct fluorination is explosively uncontrollable; diazonium chemistry cleanly solves both! Shaking $\mathrm{ArN_2^+Cl^-}$ with aqueous KI yields iodobenzene with zero copper needed, while precipitating fluoroborate ($\mathrm{ArN_2^+BF_4^-}$) enables safe pyrolysis to $\mathrm{Ar-F}$ or copper-promoted nitro substitution.`,
    variables: [
      { symbol: String.raw`\mathrm{KI}\text{ Zero Cu}`, meaning: String.raw`Iodide is a sufficiently powerful single-electron reductant to displace $\mathrm{N_2}$ directly on gentle warming`, unit: String.raw`\text{No Cu required}` },
      { symbol: String.raw`\text{Balz-Schiemann}`, meaning: String.raw`Strictly dry heating of isolated $\mathrm{ArN_2^+BF_4^-}$ delivers pure fluoroarenes ($+\mathrm{BF_3\uparrow + N_2\uparrow}$)`, unit: String.raw`\text{Clean }\mathrm{Ar-F}` },
      { symbol: String.raw`\mathrm{NaNO_2 / Cu,\ \Delta}`, meaning: String.raw`Converts $\mathrm{ArN_2^+BF_4^-}$ cleanly into nitroarenes (e.g. $p$-dinitrobenzene from $p$-nitroaniline!)`, unit: String.raw`\text{Aryl }-\mathrm{NO_2}` },
    ],
    validity: [
      String.raw`Never attempt $\mathrm{ArN_2^+Cl^- + HF}$ directly -- $\mathrm{HF}$ leaves aqueous solutions protonated and fails clean fluorination; solid $\mathrm{ArN_2^+BF_4^-}$ is required!`,
    ],
    examApplication:
      String.raw`NCERT classic routes impossible by direct EAS: Chlorobenzene/Aniline $\to$ Fluorobenzene ($\mathrm{HBF_4/\Delta}$), Aniline $\to$ Iodobenzene ($\mathrm{KI}$), and $p$-Nitroaniline $\to$ $1,4$-Dinitrobenzene!`,
    iiserTips:
      String.raw`Notice how every halogen on benzene enters uniquely cleanly via Diazonium: $\mathrm{Cl/Br}$ via Sandmeyer ($\mathrm{Cu_2X_2}$), $\mathrm{I}$ via warm $\mathrm{KI}$ (no Cu!), and $\mathrm{F}$ via Balz-Schiemann ($\mathrm{HBF_4/\Delta}$)!`,
    commonTrap:
      String.raw`Adding $\mathrm{Cu_2I_2}$ catalyst for $\mathrm{ArI}$ or attempting Balz-Schiemann directly with aqueous $\mathrm{NaF/HCl}$ instead of $\mathrm{HBF_4}$.`,
    crossRefs: ['amn-28', 'amn-29', 'amn-35'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 7: DEAMINATION, AZO COUPLING pH & MULTI-STEP SYNTHESIS
  // =====================================================================
  {
    id: 'amn-31',
    chapterId: 18,
    moduleId: 7,
    category: 'Deamination & Phenol',
    title: String.raw`Mild Reduction to Arene ($\mathrm{H_3PO_2}$ or $\mathrm{EtOH \to ArH}$) vs Warm $\mathrm{H_2O}$ Hydrolysis ($\mathrm{ArOH}$)`,
    latex: String.raw`\mathrm{ArN_2^+Cl^-} \begin{cases} \xrightarrow{\mathrm{H_3PO_2 + H_2O,\;(\text{Cu}^+)}} \mathrm{Ar-H + N_2\uparrow + H_3PO_3 + HCl}\;\;(\text{Erases }-\mathrm{N_2^+}\text{ cleanly!}) \\ \xrightarrow{\mathrm{CH_3CH_2OH}} \mathrm{Ar-H + CH_3CHO + N_2\uparrow + HCl}\;\;(\text{EtOH oxidises to Ethanal}) \\ \xrightarrow{\mathrm{H_2O},\;> 283\text{ K}} \mathrm{Ar-OH + N_2\uparrow + HCl}\;\;(\text{Phenol synthesis}) \end{cases}`,
    description:
      String.raw`Two gentle reductants -- hypophosphorous acid ($\mathrm{H_3PO_2 + H_2O}$) and ethanol -- strip $-\mathrm{N_2^+}$ completely off the aromatic ring, replacing it cleanly with hydrogen ($\mathrm{Ar-H}$) while oxidising respectively to phosphorous acid ($\mathrm{H_3PO_3}$) and ethanal. Simply warming the aqueous diazonium salt above $283\text{ K}$ produces phenol instead.`,
    variables: [
      { symbol: String.raw`\mathrm{H_3PO_2 \to H_3PO_3}`, meaning: String.raw`Phosphorus jumps oxidation state from $+1$ ($\mathrm{H_3PO_2}$) to $+3$ ($\mathrm{H_3PO_3}$) donating $2\text{e}^-$`, unit: String.raw`+1 \to +3` },
      { symbol: String.raw`\mathrm{EtOH \to CH_3CHO}`, meaning: String.raw`Ethanol acts as H-donor reductant giving Benzene + Ethanal (NOT ethoxybenzene in NCERT!)`, unit: String.raw`\text{Acetaldehyde side}` },
    ],
    validity: [
      String.raw`Remember Ch 15/16/18 cross-reaction: $\mathrm{ArN_2^+Cl^- + H_2O\ (285\text{ K})}$ is NCERT's standard laboratory synthesis of substituted Phenols ($\mathrm{ArOH}$), including $m$-bromophenol!`,
    ],
    examApplication:
      String.raw`Erasing an amino substituent after it finishes its $o/p$-directing job (e.g. turning 2,4,6-tribromoaniline into 1,3,5-tribromobenzene, or $p$-toluidine/3-bromo-4-aminotoluene into $m$-bromotoluene)!`,
    iiserTips:
      String.raw`Check reagent spelling trap closely: $\mathrm{H_3PO_2}$ (hypophosphorous acid, $2\text{ P-H}$ bonds) reduces $\mathrm{ArN_2^+ \to Ar-H}$, turning into $\mathrm{H_3PO_3}$ -- NOT phenylphosphonic acid!`,
    commonTrap:
      String.raw`Writing phenetole ($\mathrm{C_6H_5OC_2H_5}$) instead of benzene ($\mathrm{C_6H_6}$) from $\mathrm{PhN_2^+Cl^- + CH_3CH_2OH}$, or confusing $\mathrm{H_3PO_2}$ reduction with $\mathrm{H_3PO_4}$.`,
    crossRefs: ['amn-26', 'amn-34', 'amn-35'],
    isHighYield: true,
  },
  {
    id: 'amn-32',
    chapterId: 18,
    moduleId: 7,
    category: 'Azo Coupling (Phenol)',
    title: String.raw`Azo Coupling with Phenol (Alkaline $\mathrm{pH}\ 9-10$): $p$-Hydroxyazobenzene Orange Dye`,
    latex: String.raw`\mathrm{C_6H_5N_2^+Cl^-} + \mathrm{C_6H_5OH} \xrightarrow{\mathrm{NaOH},\;\mathrm{pH}\ 9\text{--}10,\;273\text{ K}} \underbrace{p\text{-}\mathrm{HO-C_6H_4-N=N-C_6H_5}}_{\text{Orange Dye } (-\mathrm{N=N-}\text{ retained!})} + \mathrm{Cl^- + H_2O}`,
    description:
      String.raw`Unlike Sandmeyer displacements that expel $\mathrm{N_2}$, azo coupling retains both nitrogens inside a conjugated $-\mathrm{N=N-}$ chromophore bridge! Because $\mathrm{ArN_2^+}$ is a very weak electrophile, phenol must be activated in mildly alkaline solution ($\mathrm{pH}\ 9-10$) into phenoxide ($\mathrm{ArO^-}$), coupling selectively at the unhindered $para$ position to yield bright orange $p$-hydroxyazobenzene.`,
    variables: [
      { symbol: String.raw`\mathrm{pH}\ 9\text{--}10\text{ Sweet Spot}`, meaning: String.raw`Generates rich nucleophilic phenoxide ($\mathrm{PhO^-}$) WITHOUT converting $\mathrm{PhN_2^+}$ into unreactive diazoate`, unit: String.raw`\text{Mildly alkaline}` },
      { symbol: String.raw`\text{If }\mathrm{pH > 11}\text{ Fail}`, meaning: String.raw`Excess $\mathrm{OH^-}$ attacks electrophilic $\mathrm{ArN_2^+ \to Ar-N=N-OH \to Ar-N=N-O^-}$ (unreactive syn/anti diazoate)`, unit: String.raw`\text{Over-alkali fails}` },
      { symbol: String.raw`\beta\text{-Naphthol Test}`, meaning: String.raw`Alkaline $\beta$-naphthol couples with $\mathrm{ArN_2^+}$ yielding a brilliant scarlet/orange-red solid precipitate (qualitative test for $\mathrm{ArNH_2}$!)`, unit: String.raw`\text{Aryl NH}_2\text{ proof}` },
    ],
    validity: [
      String.raw`If the $para$ position of phenol/naphthol is already blocked (e.g. $p$-cresol or $\beta$-naphthol where C-1 is ortho to C-2 $\mathrm{-OH}$), azo coupling attacks cleanly $ortho$!`,
    ],
    examApplication:
      String.raw`Predicting the colour (Orange!) and exact optimal pH ($9-10$, mildly alkaline) when coupling benzenediazonium chloride with phenol vs $\beta$-naphthol.`,
    iiserTips:
      String.raw`Remember colour + pH together: Phenol needs base ($\mathrm{pH}\ 9-10$) $\to$ Orange dye ($p$-hydroxyazobenzene)!`,
    commonTrap:
      String.raw`Running phenol azo coupling in acidic medium ($\mathrm{pH}\ 4$) where neutral $\mathrm{PhOH}$ is too weak to attack mild $\mathrm{ArN_2^+}$, or destroying $\mathrm{ArN_2^+}$ at $\mathrm{pH}\ 13$.`,
    crossRefs: ['amn-18', 'amn-33'],
    isHighYield: true,
  },
  {
    id: 'amn-33',
    chapterId: 18,
    moduleId: 7,
    category: 'Azo Coupling (Aniline)',
    title: String.raw`Azo Coupling with Aniline (Mildly Acidic $\mathrm{pH}\ 4-5$): $p$-Aminoazobenzene Yellow Dye`,
    latex: String.raw`\mathrm{C_6H_5N_2^+Cl^-} + \mathrm{C_6H_5NH_2} \xrightarrow{\mathrm{H^+/CH_3COONa},\;\mathrm{pH}\ 4\text{--}5,\;273\text{ K}} \underbrace{p\text{-}\mathrm{H_2N-C_6H_4-N=N-C_6H_5}}_{\text{Yellow Dye (Electrophilic para-EAS)}}`,
    description:
      String.raw`Pairing benzenediazonium chloride with aniline yields bright yellow $p$-aminoazobenzene ONLY inside a narrow mildly acidic pH window ($\mathrm{pH}\ 4-5$). Below $\mathrm{pH}\ 3$, aniline protonates completely into meta-directing inactive anilinium ($\mathrm{PhNH_3^+}$), while in alkaline conditions electrophilic $\mathrm{ArN_2^+}$ collapses to diazohydroxide/diazoate.`,
    variables: [
      { symbol: String.raw`\mathrm{pH}\ 4\text{--}5\text{ Sweet Spot}`, meaning: String.raw`Keeps free nucleophilic $\mathrm{PhNH_2}$ abundant while preventing diazoamino rearrangement / $\mathrm{ArN_2^+}$ destruction`, unit: String.raw`\text{Mildly acidic}` },
      { symbol: String.raw`\text{Both dyes are EAS}`, meaning: String.raw`Both Phenol ($9-10$, Orange) and Aniline ($4-5$, Yellow) reactions are Electrophilic Aromatic Substitutions by weak $\mathrm{ArN_2^+}$!`, unit: String.raw`\text{EAS Mechanism}` },
    ],
    validity: [
      String.raw`Coupling diazotised sulfanilic acid with $N,N$-dimethylaniline synthesises the classic acid-base indicator Methyl Orange ($\mathrm{pH}$ range $3.1-4.4$)!`,
    ],
    examApplication:
      String.raw`Swapped-pair MCQ trap: Identify the product colour and optimum coupling pH for Aniline (Yellow, $\mathrm{pH}\ 4-5$) vs Phenol (Orange, $\mathrm{pH}\ 9-10$).`,
    iiserTips:
      String.raw`Mnemonic: Phenol -> Orange at Base ($\mathrm{pH}\ 9-10$); Aniline -> Yellow at Acid ($\mathrm{pH}\ 4-5$)! Notice N=N chromophore connects para to $-\mathrm{OH}$ / $-\mathrm{NH_2}$!`,
    commonTrap:
      String.raw`Swapping the dye colours (saying phenol makes yellow or aniline makes orange) or running aniline coupling at $\mathrm{pH}\ 1$ or $\mathrm{pH}\ 10$.`,
    crossRefs: ['amn-26', 'amn-32'],
    isHighYield: true,
  },
  {
    id: 'amn-34',
    chapterId: 18,
    moduleId: 7,
    category: '1,3,5-Tribromobenzene',
    title: String.raw`Classic Indirect Route: Synthesis of $1,3,5$-Tribromobenzene via $\mathrm{Br_2/H_2O}$ & $\mathrm{H_3PO_2}$`,
    latex: String.raw`\mathrm{C_6H_5NH_2} \xrightarrow{\mathrm{3\,Br_2 / H_2O}} 2,4,6\text{-Tribromoaniline} \xrightarrow{\mathrm{NaNO_2 + HCl,\ 275 K}} \text{Diazonium salt} \xrightarrow{\mathrm{H_3PO_2 + H_2O}} \mathbf{1,3,5\text{-Tribromobenzene}}`,
    description:
      String.raw`Direct bromination of benzene with $\mathrm{Br_2/FeBr_3}$ places the first bromine ($o/p$-director!), driving second and third substitutions strictly to $1,2,4$-positions -- never $1,3,5$-. Using $-\mathrm{NH_2}$ as a temporary ultra-activating $o/p$-director installs all three bromines at symmetric $2,4,6$-sites cleanly before diazotisation + $\mathrm{H_3PO_2}$ erases $-\mathrm{N_2^+}$ leaving $1,3,5$-tribromobenzene.`,
    variables: [
      { symbol: String.raw`\text{Why direct Br fails}`, meaning: String.raw`Bromine is $o/p$-directing, so polybromination of $\mathrm{C_6H_5Br}$ stalls at $1,2,4$-tribromobenzene`, unit: String.raw`\text{1,2,4- vs 1,3,5-}` },
      { symbol: String.raw`\text{Temporary Director}`, meaning: String.raw`$-\mathrm{NH_2}$ holds $3\times$ stronger $o/p$ priority, forces $2,4,6$-trisubstitution, then departs via $\mathrm{H_3PO_2/EtOH}$`, unit: String.raw`\text{Clean 1,3,5-}` },
    ],
    validity: [
      String.raw`A parallel NCERT trick builds $m$-bromotoluene starting from $p$-toluidine ($\mathrm{4\text{-}Me-PhNH_2} \xrightarrow{\mathrm{Ac_2O} \to \mathrm{Br_2} \to \mathrm{H^+} \to \mathrm{HNO_2/H_3PO_2}}$ $3$-bromotoluene)!`,
    ],
    examApplication:
      String.raw`Designing the 3-step conversion of Aniline into 1,3,5-Tribromobenzene (or 4-Nitrotoluene $\to$ 3-Bromotoluene / 2-Bromo-4-methyl-...).`,
    iiserTips:
      String.raw`Whenever two or three ring substituents sit $meta$ to each other despite all being $o/p$-directors, ask: which temporary $-\mathrm{NH_2}$ or $-\mathrm{NO_2}$ group guided them into position and vanished via $\mathrm{H_3PO_2}$?`,
    commonTrap:
      String.raw`Trying to convert $1,3,5$-trinitrobenzene into $1,3,5$-tribromobenzene directly or brominating benzene directly with excess $\mathrm{Br_2/FeBr_3}$.`,
    crossRefs: ['amn-21', 'amn-31', 'amn-35'],
    isHighYield: true,
  },
  {
    id: 'amn-35',
    chapterId: 18,
    moduleId: 7,
    category: 'Aromatic Retrosynthesis',
    title: String.raw`Master Diazonium Conversion Chains: $m$-Bromophenol, $p$-Fluoroaniline & Benzoic Acid`,
    latex: String.raw`\mathrm{PhNO_2} \xrightarrow{\mathrm{Br_2/FeBr_3}} m\text{-BrC}_6\mathrm{H_4NO_2} \xrightarrow{\mathrm{Fe/HCl}} m\text{-BrC}_6\mathrm{H_4NH_2} \xrightarrow{\mathrm{HNO_2, 275 K}} \xrightarrow{\mathrm{H_2O,\ \Delta}} m\text{-Bromophenol}`,
    description:
      String.raw`Diazonium ions serve as the universal central hub linking nitro/amino rings cleanly to halides, phenols, nitriles, carboxylic acids, and symmetric arenes. For substituents sitting $meta$ to each other even though both final groups ($-\mathrm{OH}$ and $-\mathrm{Br}$) are $o/p$-directors, install the bromine FIRST while meta-directing $-\mathrm{NO_2}$ is on the ring, then reduce, diazotise, and hydrolyse.`,
    variables: [
      { symbol: String.raw`\text{Aniline }\to\text{ Benzoic Acid}`, meaning: String.raw`$\mathrm{PhNH_2 \xrightarrow{NaNO_2/HCl} PhN_2^+Cl^- \xrightarrow{CuCN/KCN} PhCN \xrightarrow{H_3O^+,\ \Delta} PhCOOH}$`, unit: String.raw`3\text{ steps}` },
      { symbol: String.raw`\text{Aniline }\to\text{ Benzylamine}`, meaning: String.raw`$\mathrm{PhNH_2 \to PhN_2^+ \xrightarrow{CuCN} PhCN \xrightarrow{LiAlH_4} PhCH_2NH_2}$ (homologation!)`, unit: String.raw`\text{Chain extend}` },
      { symbol: String.raw`\mathrm{PhNH_2 \to PhOH\ vs\ PhF}`, meaning: String.raw`Hydrolyse $\mathrm{PhN_2^+Cl^-}$ with warm $\mathrm{H_2O}$ ($\to \mathrm{PhOH}$); treat with $\mathrm{HBF_4/\Delta}$ ($\to \mathrm{PhF}$)`, unit: String.raw`\text{Branch point}` },
    ],
    validity: [
      String.raw`Remember sequence sensitivity in Benzene $\to m$-nitrobenzoic acid vs $m$-bromophenol: install meta-director FIRST, run EAS, then reduce/transform the director!`,
    ],
    examApplication:
      String.raw`Completing all NCERT Unit 13 multi-step aromatic conversions ($PhNO_2 \to PhCOOH$, $Aniline \to p\text{-Bromoaniline}$, $Aniline \to \text{Benzyl alcohol}$, $Aniline \to 1,3,5\text{-Tribromobenzene}$).`,
    iiserTips:
      String.raw`If you ever reach a roadblock converting $-\mathrm{NH_2}$ into ANY group ($-\mathrm{H, -F, -Cl, -Br, -I, -CN, -OH, -NO_2}$), write $\mathrm{NaNO_2/HCl,\ 273-278 K}$ over the very first arrow!`,
    commonTrap:
      String.raw`Reducing nitrobenzene to aniline BEFORE brominating when synthesising $m$-bromophenol (brominating aniline yields $2,4,6$- or $p$-bromo, NEVER $m$-bromo!).`,
    crossRefs: ['amn-06', 'amn-29', 'amn-30', 'amn-31', 'amn-34'],
    isHighYield: true,
  },
];

// =========================================================================
// PART B: MASTER REFERENCE DATA MATRICES (8 TABLES)
// =========================================================================

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 'tbl-18-1',
    title: String.raw`Isomeric Boiling Point ($M \approx 73$) & Classification Benchmarks`,
    subtitle: String.raw`Hydrogen-bonding capability vs $1^\circ, 2^\circ, 3^\circ$ amine degree & stereochemistry`,
    headers: ['Compound', 'Amine Degree', 'N-H Count', 'Boiling Point (K)', 'Key Structural / Optical Property'],
    rows: [
      ['Butan-1-ol (Ref)', 'Alcohol (O-H)', '1 O-H', '391', 'O-H...O H-bonds outrank N-H...N'],
      ['Butan-1-amine', String.raw`1^\circ\text{ Primary}`, '2 N-H', '351', 'Strongest isomeric amine H-bonding'],
      ['N-Ethylethanamine', String.raw`2^\circ\text{ Secondary}`, '1 N-H', '329', 'Intermediate dipole + single H-bond'],
      ['N,N-Dimethylethanamine', String.raw`3^\circ\text{ Tertiary}`, '0 N-H', '310.5', 'No intermolecular H-bond; soluble in H2O'],
      ['tert-Butylamine', String.raw`1^\circ\text{ Primary!}`, '2 N-H', '317', '3 C on alpha-C, yet only 1 C-N bond!'],
      ['MeEtPrN vs R4N+X-', String.raw`3^\circ\text{ vs }4^\circ\text{ Salt}`, '0 N-H', 'Racemic vs Chiral', 'Umbrella flip (~25 kJ/mol) vs locked 4 deg'],
    ],
    keyTakeaway:
      String.raw`Alcohols ($\mathrm{391\ K}$) outboil isomeric amines ($1^\circ\ \mathrm{351\ K} > 2^\circ\ \mathrm{329\ K} > 3^\circ\ \mathrm{310.5\ K}$), while tert-butylamine classifies strictly as $1^\circ$ amine.`,
  },
  {
    id: 'tbl-18-2',
    title: String.raw`Selective Amine Syntheses: Chain Length, Yield Purity & Scope Limits`,
    subtitle: String.raw`Choosing among Scrap $\mathrm{Fe/HCl}$, Ammonolysis, Mendius, Gabriel & Hoffmann Bromamide`,
    headers: ['Synthetic Route', 'Substrate', 'Reagent & Conditions', 'Chain Delta', 'Primary Scope & Critical Limitation'],
    rows: [
      ['Industrial Nitro Reduction', String.raw`\mathrm{ArNO_2}`, String.raw`\mathrm{Fe\ scrap + HCl}`, '0 C', 'FeCl2 hydrolysis regenerates catalytic HCl'],
      ['Hofmann Ammonolysis', String.raw`\mathrm{R-X}\;(\mathrm{RI>RBr>RCl})`, String.raw`\mathrm{alc.\ NH_3},\;373\text{ K}`, '0 C', 'Polyalkylates unless massive excess NH3'],
      ['Mendius / Nitrile Reduction', String.raw`\mathrm{R-CN}`, String.raw`\mathrm{LiAlH_4}\text{ or }\mathrm{Na(Hg)/EtOH}`, '+1 C vs RX', 'Chain-ascent bridge via R-X + KCN'],
      ['Amide LiAlH4 Reduction', String.raw`\mathrm{R-CONH_2}`, String.raw`1.\;\mathrm{LiAlH_4},\;2.\;\mathrm{H_2O}`, '0 C', 'Turns C=O into CH2; NaBH4 fails cleanly'],
      ['Gabriel Phthalimide', String.raw`1^\circ\;\mathrm{R-X}`, String.raw`\text{Phthalimide + KOH}\to \mathrm{R-X}\to\mathrm{NaOH}`, '0 C', 'Pure 1 deg ALIPHATIC only; fails ArBr & 3 deg RX'],
      ['Hoffmann Bromamide', String.raw`\mathrm{RCONH_2\ or\ ArCONH_2}`, String.raw`\mathrm{Br_2 + 4\,NaOH}`, '-1 C', 'Makes Aniline too! 100% stereoretention'],
    ],
    keyTakeaway:
      String.raw`Always pick Gabriel for pure $1^\circ$ alkyl amines from halides (zero $2^\circ/3^\circ$ waste), and Hoffmann Bromamide ($\mathrm{Br_2 + 4\,NaOH}$) for $-1\text{ C}$ step-downs of BOTH alkyl and aryl amides!`,
  },
  {
    id: 'tbl-18-3',
    title: String.raw`Official NCERT $\mathrm{p}K_b$ Ladder ($298\text{ K}$): Gas vs Aqueous Crossovers`,
    subtitle: String.raw`Lower $\mathrm{p}K_b$ denotes a stronger Bronsted-Lowry base ($\mathrm{p}K_a(\mathrm{BH^+}) = 14 - \mathrm{p}K_b$)`,
    headers: ['Amine', 'Formula', 'Degree', String.raw`$\mathrm{p}K_b\ (298\text{ K})$`, 'Aqueous Solvation & Electronic Verdict'],
    rows: [
      ['N-Ethylethanamine', String.raw`\mathrm{(C_2H_5)_2NH}`, String.raw`2^\circ`, '3.00', 'Strongest aqueous ethylamine (+I + hydration balance)'],
      ['N,N-Diethylethanamine', String.raw`\mathrm{(C_2H_5)_3N}`, String.raw`3^\circ`, '3.25', 'Beats EtNH2 cleanly (larger ethyl +I compensates)'],
      ['N-Methylmethanamine', String.raw`\mathrm{(CH_3)_2NH}`, String.raw`2^\circ`, '3.27', 'Strongest aqueous methylamine (2 deg beats ALL!)'],
      ['Ethanamine', String.raw`\mathrm{C_2H_5NH_2}`, String.raw`1^\circ`, '3.29', 'Lags behind Et3N slightly in ethyl aqueous series'],
      ['Methanamine', String.raw`\mathrm{CH_3NH_2}`, String.raw`1^\circ`, '3.38', 'Compact 3-H hydration BEATS Me3N (4.22) cleanly!'],
      ['N,N-Dimethylmethanamine', String.raw`\mathrm{(CH_3)_3N}`, String.raw`3^\circ`, '4.22', 'Strongest in GAS phase, drops to 3rd in methyl water!'],
      ['Phenylmethanamine', String.raw`\mathrm{C_6H_5CH_2NH_2}`, String.raw`1^\circ\text{ Aralkyl}`, '4.70', 'sp3 CH2 blocks +R delocalisation; beats NH3!'],
      ['Ammonia', String.raw`\mathrm{NH_3}`, 'Reference', '4.75', 'Weaker than ALL common aliphatic amines in water'],
      ['Benzenamine (Aniline)', String.raw`\mathrm{C_6H_5NH_2}`, String.raw`1^\circ\text{ Aryl}`, '9.38', '5-form +R lone-pair delocalisation crushes basicity'],
    ],
    keyTakeaway:
      String.raw`Gas phase orders $3^\circ > 2^\circ > 1^\circ > \mathrm{NH_3}$ strictly; in water $2^\circ$ tops BOTH series while Methyl places $2 > 1 > 3$ ($3.27, 3.38, 4.22$) and Ethyl places $2 > 3 > 1$ ($3.00, 3.25, 3.29$)!`,
  },
  {
    id: 'tbl-18-4',
    title: String.raw`Chemical Differentiation & Separation Matrix ($1^\circ, 2^\circ, 3^\circ$ & Aryl)`,
    subtitle: String.raw`Carbylamine ($\mathrm{CHCl_3/KOH}$), Cold $\mathrm{HNO_2}$ ($275\text{ K}$) & Hinsberg ($\mathrm{C_6H_5SO_2Cl}$)`,
    headers: ['Amine Class', 'Carbylamine (CHCl3/KOH)', 'Cold HNO2 (273-278 K)', 'Hinsberg + KOH Outcome'],
    rows: [
      [String.raw`1^\circ\text{ Aliphatic (RNH}_2\text{)}`, 'PASS (foul R-NC)', 'N2 gas bubbles + R-OH', 'Forms RNHSO2Ph -> SOLUBLE in KOH'],
      [String.raw`1^\circ\text{ Aromatic (ArNH}_2\text{)}`, 'PASS (foul Ar-NC!)', 'Stable ArN2+ (orange beta-naphthol)', 'Forms ArNHSO2Ph -> SOLUBLE in KOH'],
      [String.raw`2^\circ\text{ Secondary (R}_2\text{NH)}`, 'FAIL', 'Yellow oily N-nitrosamine (R2N-NO)', 'Forms R2NSO2Ph -> INSOLUBLE ppt in KOH'],
      [String.raw`3^\circ\text{ Aliphatic (R}_3\text{N)}`, 'FAIL', 'Soluble nitrite salt (clear)', 'NO reaction with PhSO2Cl (HCl soluble)'],
      [String.raw`3^\circ\text{ Aromatic (ArNMe}_2\text{)}`, 'FAIL', 'Green p-nitroso ring C-attack', 'Slow/no stable sulfonamide formation'],
    ],
    keyTakeaway:
      String.raw`Carbylamine spots BOTH $1^\circ$ aliphatic and $1^\circ$ aryl amines; $\mathrm{HNO_2}$ separates $1^\circ$ alkyl ($\mathrm{N_2\uparrow}$) from $1^\circ$ aryl (cold diazonium) and $2^\circ$ (yellow oil); Hinsberg isolates $1^\circ, 2^\circ, 3^\circ$ physically!`,
  },
  {
    id: 'tbl-18-5',
    title: String.raw`Aniline Electrophilic Substitution: Unprotected Traps vs Acetanilide Fix`,
    subtitle: String.raw`Product splits, catalyst traps & internal proton transfer`,
    headers: ['Reaction on Aniline', 'Reagent & Temperature', 'Observed Major Outcome', 'Mechanistic Driver / Protection Remedy'],
    rows: [
      ['Aqueous Bromination', String.raw`\mathrm{3\,Br_2 / H_2O},\;298\text{ K}`, '2,4,6-Tribromoaniline (white ppt)', 'Unmasked -NH2 hyper-activates all 3 o/p carbons'],
      ['Mono-Bromination Fix', String.raw`1.\;\mathrm{Ac_2O/Py},\;2.\;\mathrm{Br_2/AcOH},\;3.\;\mathrm{H_3O^+}`, '4-Bromoaniline (p-major)', 'Acetanilide C=O tones down N lone pair (+R cut)'],
      ['Direct Nitration', String.raw`\mathrm{conc.\ HNO_3/H_2SO_4},\;288\text{ K}`, '51% para + 47% META + 2% ortho', 'Acid protonates -NH2 -> meta-directing -NH3+!'],
      ['Clean Para-Nitration', String.raw`1.\;\mathrm{Ac_2O/Py},\;2.\;\mathrm{HNO_3/H_2SO_4},\;3.\;\mathrm{OH^-}`, 'p-Nitroaniline (~90%)', 'Acetanilide stays neutral in mixed acid (zero -NH3+)'],
      ['Sulfonation', String.raw`\mathrm{conc.\ H_2SO_4},\;453-473\text{ K}`, 'Sulfanilic acid Zwitterion', 'Internal H+ shift -> +H3N-C6H4-SO3- high-mp solid'],
      ['Friedel-Crafts Alk/Acyl', String.raw`\mathrm{RCl\ or\ RCOCl + AlCl_3}`, 'NO REACTION (Total Failure)', 'Aniline binds AlCl3 -> PhNH2+AlCl3- strong deactivator'],
    ],
    keyTakeaway:
      String.raw`Mask aniline first with $\mathrm{Ac_2O / Pyridine}$ whenever clean mono-$para$ nitration or bromination is needed, preventing the $47\%$ meta-nitroaniline anilinium trap and $2,4,6$-tribromination!`,
  },
  {
    id: 'tbl-18-6',
    title: String.raw`Arenediazonium Salt ($\mathrm{ArN_2^+X^-}$) Displacement Toolkit`,
    subtitle: String.raw`Replacing $-\mathrm{N_2^+}$ at $273-278\text{ K} \to \Delta$ (all liberate $1\text{ mol }\mathrm{N_2\uparrow}$)`,
    headers: ['Named / Reagent Route', 'Reagent & Conditions', 'Target Product', 'Side Products & Critical Selectivity'],
    rows: [
      ['Sandmeyer (Halo/Cyano)', String.raw`\mathrm{Cu_2Cl_2/HCl},\;\mathrm{Cu_2Br_2/HBr},\;\mathrm{CuCN/KCN}`, String.raw`\mathrm{Ar-Cl},\;\mathrm{Ar-Br},\;\mathrm{Ar-CN}`, 'Higher yields than Gattermann; CuCN adds +1 C'],
      ['Gattermann', String.raw`\mathrm{Cu\ powder / HCl}\;\text{or}\;\mathrm{HBr}`, String.raw`\mathrm{Ar-Cl}\;\text{or}\;\mathrm{Ar-Br}`, 'Simpler Cu metal catalyst; lower yield'],
      ['Iodination (Cu-Free)', String.raw`\mathrm{aq.\ KI}\;(\text{warm})`, String.raw`\mathrm{Ar-I}`, 'NO Cu required! Only viable general ArI route'],
      ['Balz-Schiemann', String.raw`1.\;\mathrm{HBF_4},\;2.\;\Delta\;(\text{dry})`, String.raw`\mathrm{Ar-F + BF_3}`, 'Isolated ArN2+BF4- is water-insoluble & 298 K stable'],
      ['Nitro Replacement', String.raw`\mathrm{HBF_4} \to \mathrm{aq.\ NaNO_2 / Cu,\ \Delta}`, String.raw`\mathrm{Ar-NO_2}`, 'Prepares p-dinitrobenzene from p-nitroaniline'],
      ['Warm Hydrolysis', String.raw`\mathrm{H_2O},\;> 283\text{ K}`, String.raw`\mathrm{Ar-OH}`, 'Converts m-bromoaniline into m-bromophenol'],
      ['Deamination (-H)', String.raw`\mathrm{H_3PO_2 + H_2O}\;\text{or}\;\mathrm{CH_3CH_2OH}`, String.raw`\mathrm{Ar-H}\;(\text{Arene})`, 'Oxidises to H3PO3 or Ethanal (CH3CHO)!'],
    ],
    keyTakeaway:
      String.raw`Every $-\mathrm{N_2^+}$ displacement expels $1\text{ mol }\mathrm{N_2\uparrow}$: use $\mathrm{KI}$ (no Cu!) for $\mathrm{ArI}$, $\mathrm{HBF_4/\Delta}$ for $\mathrm{ArF}$, and $\mathrm{H_3PO_2}$ or $\mathrm{EtOH}$ to erase $-\mathrm{N_2^+}$ completely to $\mathrm{Ar-H}$!`,
  },
  {
    id: 'tbl-18-7',
    title: String.raw`Electrophilic Azo Dye Coupling ($\mathrm{ArN_2^+Cl^-}$) pH & Colour Guide`,
    subtitle: String.raw`Retaining $-\mathrm{N=N-}$ without $\mathrm{N_2}$ loss strictly near $273-278\text{ K}$`,
    headers: ['Coupling Partner', 'Optimal pH Medium', 'Active Nucleophile Form', 'Azo Product IUPAC Name', 'Characteristic Dye Colour'],
    rows: [
      ['Phenol (C6H5OH)', 'Mildly Alkaline (pH 9-10)', String.raw`Phenoxide ion ($\mathrm{ArO^-}$)`, 'p-Hydroxyazobenzene', 'ORANGE dye!'],
      ['Aniline (C6H5NH2)', 'Mildly Acidic (pH 4-5)', 'Free neutral ArNH2', 'p-Aminoazobenzene', 'YELLOW dye!'],
      ['beta-Naphthol (NaOH)', 'Alkaline (pH 9-10)', '2-Naphthoxide ion', '1-Phenylazo-2-naphthol', 'Brilliant ORANGE-RED dye ppt'],
      ['N,N-Dimethylaniline', 'Mildly Acidic (pH 4-5)', 'p-C position of ArNMe2', 'p-(N,N-Dimethylamino)azobenzene', 'Butter-yellow / Methyl Orange base'],
    ],
    keyTakeaway:
      String.raw`Memorise the exact switch: Phenol demands alkaline $\mathrm{pH}\ 9-10$ giving Orange $p$-hydroxyazobenzene, whereas Aniline demands mildly acidic $\mathrm{pH}\ 4-5$ giving Yellow $p$-aminoazobenzene!`,
  },
  {
    id: 'tbl-18-8',
    title: String.raw`Aromatic Nitrogen & Diazonium Multi-Step Conversions Playbook`,
    subtitle: String.raw`Solving high-yield NCERT Unit 13 conversions using diazonium & protection steps`,
    headers: ['Transformation Target', 'Starting Material', 'Minimal Valid Reaction Sequence', 'Why Naive Direct Route Fails'],
    rows: [
      ['1,3,5-Tribromobenzene', 'Aniline (PhNH2)', String.raw`\mathrm{Br_2/H_2O} \to \mathrm{NaNO_2/HCl} \to \mathrm{H_3PO_2}`, 'C6H6 + Br2 gives 1,2,4-tribromobenzene!'],
      ['m-Bromophenol', 'Nitrobenzene (PhNO2)', String.raw`\mathrm{Br_2/Fe} \to \mathrm{Fe/HCl} \to \mathrm{HNO_2} \to \mathrm{H_2O/\Delta}`, 'PhOH + Br2 gives o/p-bromophenol only!'],
      ['4-Nitroaniline', 'Aniline (PhNH2)', String.raw`\mathrm{Ac_2O/Py} \to \mathrm{HNO_3/H_2SO_4} \to \mathrm{H_3O^+}`, 'Direct nitration gives 47% META-nitroaniline!'],
      ['Benzoic Acid (+1 C)', 'Aniline (PhNH2)', String.raw`\mathrm{HNO_2} \to \mathrm{CuCN/KCN} \to \mathrm{H_3O^+,\ \Delta}`, 'Aniline fails Friedel-Crafts completely!'],
      ['p-Nitrobenzene -> p-Dinitro', '4-Nitroaniline', String.raw`\mathrm{HNO_2} \to \mathrm{HBF_4} \to \mathrm{NaNO_2/Cu,\ \Delta}`, 'Direct nitration of PhNO2 goes cleanly META!'],
    ],
    keyTakeaway:
      String.raw`Notice how $\mathrm{PhN_2^+Cl^-}$ breaks $o/p$ vs $meta$ rules effortlessly: guide bromines with $-\mathrm{NO_2}$ ($meta$) or $-\mathrm{NH_2}$ ($2,4,6$-$o/p$) first, then swap or erase nitrogen via $\mathrm{H_2O}$ or $\mathrm{H_3PO_2}$!`,
  },
];

// =========================================================================
// PART C: 25 HIGH-RISK EXAM TRAPS (EXAMINER MISCONCEPTIONS)
// =========================================================================

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'tr-18-01',
    category: 'Degree Classification',
    severity: 'critical',
    title: String.raw`Calling $(CH_3)_3\mathrm{C-NH_2}$ (tert-Butylamine) a $3^\circ$ Amine`,
    description:
      String.raw`Students import the classification rule for alcohols ($\mathrm{C-OH}$) and halides directly onto nitrogen compounds.`,
    wrongAssumption:
      String.raw`Labeling $(CH_3)_3\mathrm{C-NH_2}$ as tertiary because the carbon attached to $-\mathrm{NH_2}$ is $3^\circ$.`,
    correctRule:
      String.raw`Amine classification counts ONLY carbons directly bonded to Nitrogen: $(CH_3)_3\mathrm{C-NH_2}$ has ONE $\mathrm{C-N}$ bond ($2\text{ N-H}$ bonds) $\implies$ strictly a $1^\circ$ amine!`,
    trapScenario:
      String.raw`Q: Does tert-butylamine pass the Carbylamine ($\mathrm{CHCl_3/KOH}$) test? YES -- it is a $1^\circ$ amine forming foul tert-butyl isocyanide!`,
  },
  {
    id: 'tr-18-02',
    category: 'Umbrella Inversion',
    severity: 'high',
    title: String.raw`Assuming Chiral Amine $\mathrm{N(Me)(Et)(Pr)}$ Is Optically Active at $298\text{ K}$`,
    description:
      String.raw`Because nitrogen carries four distinct groups (Me, Et, Pr, and one lone pair), it looks like a chiral tetrahedral carbon.`,
    wrongAssumption:
      String.raw`Saying pure (+)-ethylmethylpropylamine can be bottled and stored at room temperature.`,
    correctRule:
      String.raw`Pyramidal nitrogen undergoes ultra-fast umbrella inversion ($\Delta E^\ddagger \approx 25\text{ kJ/mol}$), racemising instantly; only quaternary ammonium salts ($\mathrm{R_1R_2R_3R_4N^+X^-}$) stay optically active!`,
    trapScenario:
      String.raw`Q: Which nitrogen compound shows isolable optical enantiomers at $298\text{ K}$? $[\mathrm{CH_3(C_2H_5)(C_3H_7)(C_6H_5)N}]^+\mathrm{Br^-}$, NOT neutral $\mathrm{MeEtPrN}$!`,
  },
  {
    id: 'tr-18-03',
    category: 'IUPAC Diamine & N-Locant',
    severity: 'medium',
    title: String.raw`Dropping -e in Diamines or Picking Wrong Parent Chain in Mixed Amines`,
    description:
      String.raw`Consonant vs vowel rules flip -e deletion, while unequal chains define parent -amine.`,
    wrongAssumption:
      String.raw`Writing ethanediamine without -e ("ethandiamine"), or naming $\mathrm{CH_3NHC_3H_7}$ as N-propylmethanamine.`,
    correctRule:
      String.raw`Keep -e before consonant suffixes (ethane-1,2-diamine, hexane-1,6-diamine); pick the longest chain as parent (N-methylpropan-1-amine).`,
    trapScenario:
      String.raw`Q: Correct IUPAC name of $\mathrm{CH_3CH_2N(CH_3)CH_2CH_2CH_3}$? N-Ethyl-N-methylpropan-1-amine!`,
  },
  {
    id: 'tr-18-04',
    category: 'Benzylamine vs Aniline',
    severity: 'critical',
    title: String.raw`Grouping Benzylamine ($\mathrm{PhCH_2NH_2}$) as a Weak Aromatic Arylamine`,
    description:
      String.raw`Seeing a phenyl ring tricks students into assigning aniline's tiny basicity ($\mathrm{p}K_b\ 9.38$) and stable diazonium salt to benzylamine.`,
    wrongAssumption:
      String.raw`Predicting $\mathrm{PhCH_2NH_2} \approx \mathrm{PhNH_2}$ in basicity and forming stable benzyldiazonium chloride in cold $\mathrm{HNO_2}$.`,
    correctRule:
      String.raw`The insulating $sp^3\ \mathrm{CH_2}$ prevents benzene resonance: Benzylamine ($\mathrm{p}K_b\ 4.70$) beats $\mathrm{NH_3}$ ($4.75$) and Aniline ($9.38$), and evolves $\mathrm{N_2\uparrow}$ + benzyl alcohol in cold $\mathrm{HNO_2}$!`,
    trapScenario:
      String.raw`Q: Chemical test separating Benzylamine from Aniline in 1 step? Cold $\mathrm{NaNO_2/HCl}$ + $\beta$-naphthol: Aniline gives orange-red dye, Benzylamine fizzes $\mathrm{N_2}$ gas!`,
  },
  {
    id: 'tr-18-05',
    category: 'Scrap Fe/HCl Economy',
    severity: 'high',
    title: String.raw`Missing Why Scrap $\mathrm{Fe + HCl}$ Beats $\mathrm{Sn + HCl}$ Industrially`,
    description:
      String.raw`Both metal/acid pairs give identical aromatic amine yields on paper, hiding the catalytic recycling step.`,
    wrongAssumption:
      String.raw`Thinking $\mathrm{Fe}$ simply transfers $6\text{e}^-$ while requiring $6\text{ HCl}$ stoichiometrically just like tin.`,
    correctRule:
      String.raw`Generated ferrous chloride ($\mathrm{FeCl_2}$) hydrolyses cleanly in steam ($\mathrm{FeCl_2 + 2\,H_2O \to Fe(OH)_2 + 2\,HCl}$), continuously regenerating HCl so minimal starter acid suffices!`,
    trapScenario:
      String.raw`Q: Why do industrial chemical plants pick $\mathrm{Fe\ scrap + HCl}$ over $\mathrm{Sn + HCl}$ for aniline manufacture? Hydrolysis of $\mathrm{FeCl_2}$ recycles $\mathrm{HCl}$!`,
  },
  {
    id: 'tr-18-06',
    category: 'Ammonolysis Halide Order',
    severity: 'medium',
    title: String.raw`Reversing Ammonolysis Halide Order or Ignoring Polyalkylation Mixtures`,
    description:
      String.raw`Electronegativity tricks students into ranking $\mathrm{R-Cl}$ faster than $\mathrm{R-I}$, while overlooking nucleophilic reactivity of generated amines.`,
    wrongAssumption:
      String.raw`Ranking $\mathrm{R-Cl > R-Br > R-I}$ with ethanolic $\mathrm{NH_3}$, or writing stoichiometric $1:1$ $\mathrm{EtBr + NH_3 \to}$ pure $\mathrm{EtNH_2}$.`,
    correctRule:
      String.raw`$S_N2$ halide cleavage tracks leaving-group stability ($\mathrm{R-I > R-Br > R-Cl}$); only large excess $\mathrm{NH_3}$ suppresses secondary/tertiary/quaternary over-alkylation.`,
    trapScenario:
      String.raw`Q: Which product accumulates if excess $\mathrm{C_2H_5Br}$ reacts with $1\text{ mol }\mathrm{NH_3}$? Quaternary tetraethylammonium bromide ($\mathrm{Et_4N^+Br^-}$)!`,
  },
  {
    id: 'tr-18-07',
    category: 'Gabriel Synthesis Limits',
    severity: 'critical',
    title: String.raw`Using Gabriel Phthalimide to Prepare Aniline or tert-Butylamine`,
    description:
      String.raw`Gabriel synthesis is famous for pure $1^\circ$ amines, seducing students into extending it to every $1^\circ$ structure.`,
    wrongAssumption:
      String.raw`Reacting potassium phthalimide with bromobenzene ($\mathrm{PhBr}$) to get aniline, or with $t$-$\mathrm{BuBr}$ for tert-butylamine.`,
    correctRule:
      String.raw`Gabriel strictly requires unhindered $1^\circ$ aliphatic/benzylic $S_N2$ halides! $\mathrm{C_6H_5Br}$ has partial double-bond $sp^2$ C-Br inert to $S_N2$ (Aniline fails!), and $t$-$\mathrm{BuBr}$ undergoes $E2$ alkene elimination!`,
    trapScenario:
      String.raw`Q: How do you convert phthalimide + benzyl bromide vs bromobenzene? Benzyl bromide gives pure Benzylamine; bromobenzene gives zero reaction!`,
  },
  {
    id: 'tr-18-08',
    category: 'Hoffmann -1 C vs LiAlH4',
    severity: 'critical',
    title: String.raw`Losing Track of Carbon Count Between Amide $+\ \mathrm{LiAlH_4}$ vs Hoffmann Bromamide`,
    description:
      String.raw`Both start from primary amides $\mathrm{R-CONH_2}$ and end at primary amines, differing by ONE crucial carbon!`,
    wrongAssumption:
      String.raw`Writing ethanamine from propanamide + $\mathrm{LiAlH_4}$, or writing propanamine from propanamide + $\mathrm{Br_2/NaOH}$, or thinking stereochemistry inverts in Hoffmann.`,
    correctRule:
      String.raw`$\mathrm{RCONH_2 + LiAlH_4 \to RCH_2NH_2}$ (keeps all carbons); Hoffmann ($\mathrm{Br_2 + 4\,NaOH}$) eliminates carbonyl C as $\mathrm{Na_2CO_3}$ yielding $\mathrm{R-NH_2}$ ($-1\text{ C}$) with 100% stereoretention!`,
    trapScenario:
      String.raw`Q: What happens to chiral $(R)$-2-methylbutanamide under $\mathrm{Br_2 + 4\,KOH}$? Clean migration gives $(R)$-butan-2-amine with complete retention!`,
  },
  {
    id: 'tr-18-09',
    category: 'Amine Boiling Points',
    severity: 'high',
    title: String.raw`Placing $3^\circ$ Amines Above $1^\circ$ or Isomeric Amines Above Alcohols in Boiling Point`,
    description:
      String.raw`Higher molecular symmetry or gas basicity leads students to swap boiling order of isomeric amines.`,
    wrongAssumption:
      String.raw`Ordering bp: $\mathrm{Me_2NEt > Et_2NH > BuNH_2}$ or $\mathrm{BuNH_2 > BuOH}$.`,
    correctRule:
      String.raw`$\mathrm{O-H}$ H-bonds outperform $\mathrm{N-H}$, and $3^\circ$ lacks any $\mathrm{N-H}$ bond: Butan-1-ol ($391\text{ K}$) $>$ Butan-1-amine ($351\text{ K}$) $>$ Diethylamine ($329\text{ K}$) $>$ $N,N$-Dimethylethanamine ($310.5\text{ K}$).`,
    trapScenario:
      String.raw`Q: Arrange isomeric $\mathrm{C_3H_9N}$ amines ($n$-PrNH2, EtNHMe, $\mathrm{Me_3N}$) in increasing bp: Trimethylamine $<$ N-Methylethanamine $<$ Propan-1-amine!`,
  },
  {
    id: 'tr-18-10',
    category: 'Aqueous pKb Crossovers',
    severity: 'critical',
    title: String.raw`Applying Gas-Phase $3^\circ > 2^\circ > 1^\circ$ to Water or Swapping Methyl vs Ethyl Order`,
    description:
      String.raw`Solvent hydration turns gas-phase basicity upside-down, and even changing Methyl to Ethyl alters $1^\circ$ vs $3^\circ$ rank!`,
    wrongAssumption:
      String.raw`Ranking $(CH_3)_3\mathrm{N > CH_3NH_2}$ in water, OR ranking $\mathrm{C_2H_5NH_2 > (C_2H_5)_3N}$ in water.`,
    correctRule:
      String.raw`Gas phase: $3^\circ > 2^\circ > 1^\circ > \mathrm{NH_3}$. Aqueous Methyl: $2^\circ\,(3.27) > 1^\circ\,(3.38) > 3^\circ\,(4.22) > \mathrm{NH_3}\,(4.75)$. Aqueous Ethyl: $2^\circ\,(3.00) > 3^\circ\,(3.25) > 1^\circ\,(3.29) > \mathrm{NH_3}\,(4.75)$.`,
    trapScenario:
      String.raw`Q: Which amine is strongest in water among $\mathrm{Et_2NH, Et_3N, EtNH_2}$, and which drops below $\mathrm{MeNH_2}$ in methyl water? $\mathrm{Et_2NH}$ is strongest; $\mathrm{Me_3N}$ drops below $\mathrm{MeNH_2}$!`,
  },
  {
    id: 'tr-18-11',
    category: 'Aniline & SIP Basicity',
    severity: 'high',
    title: String.raw`Misranking Ring-Substituted Anilines ($\mathrm{p}K_b$) or Flipping Ortho Effect Polarity`,
    description:
      String.raw`Students carry benzoic acid's ortho strength enhancement blindly into substituted anilines.`,
    wrongAssumption:
      String.raw`Claiming $o$-toluidine is stronger than $p$-toluidine/aniline, or $m$-anisidine beats aniline.`,
    correctRule:
      String.raw`Ortho substituents on aniline WEAKEN basicity via Steric Inhibition of Protonation (SIP: $p$-toluidine $8.9 >$ aniline $9.38 > o$-toluidine $9.56$). Also $p$-OMe ($+R$) boosts base, while $m$-OMe (solely $-I$) weakens it!`,
    trapScenario:
      String.raw`Q: Arrange in increasing $\mathrm{p}K_b$ (decreasing basicity): $p$-Anisidine $<$ Aniline $<$ $p$-Nitroaniline!`,
  },
  {
    id: 'tr-18-12',
    category: 'Pyridine & Triethylamine Acyl',
    severity: 'medium',
    title: String.raw`Forgetting Pyridine in Acylation or Reacting $3^\circ$ Amines with $\mathrm{RCOCl}$`,
    description:
      String.raw`HCl liberated during acylation salts half the precious starting amine if external base is omitted.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{Et_3N + CH_3COCl \to Et_2NCOCH_3}$, or running aniline acetylation with zero pyridine/base.`,
    correctRule:
      String.raw`Acylation requires replaceable $\mathrm{N-H}$ ($3^\circ$ amines give no stable amide); pyridine traps generated $\mathrm{HCl}$ driving $1^\circ/2^\circ$ acylation cleanly to completion.`,
    trapScenario:
      String.raw`Q: Why do we react ethanamine with excess ethanoyl chloride in presence of a stronger base than the formed amide (pyridine)? To remove $\mathrm{HCl}$ and shift equilibrium right!`,
  },
  {
    id: 'tr-18-13',
    category: 'Carbylamine Scope',
    severity: 'critical',
    title: String.raw`Disqualifying Aniline From Carbylamine Test ($\mathrm{CHCl_3 + KOH}$)`,
    description:
      String.raw`Because aniline fails several aliphatic reactivity norms (like basicity and stable diazonium), students wrongly assume it fails Carbylamine too.`,
    wrongAssumption:
      String.raw`Saying only primary aliphatic amines pass Carbylamine (claiming aniline tests negative).`,
    correctRule:
      String.raw`Carbylamine catches EVERY primary amine -- BOTH $1^\circ$ aliphatic ($\mathrm{RNH_2}$) AND $1^\circ$ aromatic ($\mathrm{PhNH_2}$) yield foul-smelling isocyanides ($\mathrm{Ph-NC}$)! Only $2^\circ$ & $3^\circ$ fail.`,
    trapScenario:
      String.raw`Q: Distinguish Aniline and N-Methylaniline using one qualitative sniff reagent: Heat with $\mathrm{CHCl_3 + alc.\ KOH}$ -- Aniline gives unbearable isocyanide odour, N-methylaniline does not!`,
  },
  {
    id: 'tr-18-14',
    category: 'HNO2 Test Pitfalls',
    severity: 'critical',
    title: String.raw`Predicting Stable Aliphatic Diazonium or Missing Yellow $2^\circ$ Nitrosamine Oil`,
    description:
      String.raw`Both $1^\circ$ classes and $2^\circ$ react distinctly with cold $\mathrm{HNO_2}$ ($\mathrm{NaNO_2 + HCl}$).`,
    wrongAssumption:
      String.raw`Isolating ethanediazonium chloride at $275\text{ K}$, or saying $2^\circ$ diethylamine shows no reaction with cold $\mathrm{HNO_2}$.`,
    correctRule:
      String.raw`$1^\circ$ alkyl $\to$ immediate $\mathrm{N_2\uparrow}$ + alcohol; $1^\circ$ aryl ($0-5^\circ\mathrm{C}$) $\to$ stable $\mathrm{ArN_2^+Cl^-}$ (dyes with $\beta$-naphthol); $2^\circ \to$ insoluble yellow oily $N$-nitrosamine ($\mathrm{R_2N-N=O}$)!`,
    trapScenario:
      String.raw`Q: Aqueous solution of an amine gives a yellow oily immiscible layer on treating with $\mathrm{NaNO_2 + HCl}$ at $275\text{ K}$: classify the amine. Secondary ($2^\circ$) amine!`,
  },
  {
    id: 'tr-18-15',
    category: 'Hinsberg Reagent Errors',
    severity: 'critical',
    title: String.raw`Confusing KOH Solubility of $1^\circ$ vs $2^\circ$ Hinsberg Sulfonamides`,
    description:
      String.raw`Every question on $\mathrm{C_6H_5SO_2Cl}$ tests whether you track the single acidic $\mathrm{N-H}$ proton!`,
    wrongAssumption:
      String.raw`Saying $2^\circ$ sulfonamide dissolves in KOH, OR saying $3^\circ$ amine precipitates as an alkali-insoluble sulfonamide.`,
    correctRule:
      String.raw`$1^\circ$ amine $\to \mathrm{RNHSO_2Ph}$ (1 acidic $\mathrm{N-H}$ $\implies$ SOLUBLE in aq. KOH); $2^\circ$ amine $\to \mathrm{R_2NSO_2Ph}$ (0 $\mathrm{N-H}$ $\implies$ INSOLUBLE solid in KOH); $3^\circ$ amine $\to$ NO sulfonamide reaction!`,
    trapScenario:
      String.raw`Q: A liquid $\mathrm{C_3H_9N}$ reacts with $\mathrm{PhSO_2Cl}$ giving a solid that refuses to dissolve in aqueous $\mathrm{KOH}$. Identify it: N-Methylethanamine ($2^\circ$ amine)!`,
  },
  {
    id: 'tr-18-16',
    category: 'Tribromoaniline ppt',
    severity: 'high',
    title: String.raw`Predicting Mono-Bromoaniline From Unprotected Aniline $+\ \mathrm{Br_2 / H_2O}$`,
    description:
      String.raw`Students draw monosubstitution analogous to benzene $+\ \mathrm{Br_2/FeBr_3}$, missing extreme $+R$ activation.`,
    wrongAssumption:
      String.raw`Writing 4-bromoaniline as the immediate product of aniline + bromine water.`,
    correctRule:
      String.raw`Unprotected aniline + $\mathrm{Br_2/H_2O}$ requires ZERO catalyst and precipitates 2,4,6-tribromoaniline white solid instantaneously; mono-para bromination requires acetanilide masking ($\mathrm{Ac_2O/Py \to Br_2/AcOH \to H_3O^+}$)!`,
    trapScenario:
      String.raw`Q: How many moles of $\mathrm{Br_2}$ react with $1\text{ mol}$ aniline in aqueous solution? Exactly $3\text{ mol}\ \mathrm{Br_2}$ forming 2,4,6-tribromoaniline!`,
  },
  {
    id: 'tr-18-17',
    category: '47% Meta-Nitroaniline',
    severity: 'critical',
    title: String.raw`Predicting Pure o/p Products During Direct Nitration of Aniline`,
    description:
      String.raw`Strong mineral acid chemistry overrides $-\mathrm{NH_2}$ resonance expectation completely.`,
    wrongAssumption:
      String.raw`Claiming aniline + $\mathrm{HNO_3/H_2SO_4}$ gives purely $o$- and $p$-nitroaniline ($0\%$ meta).`,
    correctRule:
      String.raw`Conc. $\mathrm{H_2SO_4}$ protonates basic aniline into meta-directing anilinium ($\mathrm{PhNH_3^+}$), producing $51\%$ para + a massive $47\%$ meta-nitroaniline + $2\%$ ortho! Protect with $\mathrm{Ac_2O/Py}$ first for clean para.`,
    trapScenario:
      String.raw`Q: Account for nearly half ($47\%$) of the product being $m$-nitroaniline on nitrating aniline at $288\text{ K}$: Equilibrium protonation yields strongly $-I$ meta-directing $\mathrm{PhNH_3^+}$!`,
  },
  {
    id: 'tr-18-18',
    category: 'Aniline Friedel-Crafts Fail',
    severity: 'critical',
    title: String.raw`Attempting Friedel-Crafts Alkylation / Acylation on Aniline`,
    description:
      String.raw`Since $-\mathrm{NH_2}$ is the strongest activating substituent, students assume Friedel-Crafts flies rapidly.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{PhNH_2 + CH_3COCl / anhyd.\ AlCl_3 \to p\text{-aminoacetophenone}}$.`,
    correctRule:
      String.raw`Basic $-\mathrm{NH_2}$ reacts with Lewis acid catalyst $\mathrm{AlCl_3}$ to form ionic complex $\mathrm{PhNH_2^+-AlCl_3^-}$, giving nitrogen a formal positive charge that violently deactivates the ring and halts Friedel-Crafts!`,
    trapScenario:
      String.raw`Q: Which set of aromatic compounds FAILS Friedel-Crafts alkylation completely? Aniline, Nitrobenzene, Benzoic acid, Benzaldehyde!`,
  },
  {
    id: 'tr-18-19',
    category: 'Sulfanilic Zwitterion Trap',
    severity: 'medium',
    title: String.raw`Treating Sulfanilic Acid as a Volatile Neutral Covalent Molecule`,
    description:
      String.raw`Sulfonation of aniline leads to an internal salt sharing properties with amino acids.`,
    wrongAssumption:
      String.raw`Expecting sulfanilic acid to melt cleanly at low temperature or dissolve easily in hexane/ether and water.`,
    correctRule:
      String.raw`Proton transfer produces an ionic dipolar zwitterion ($\mathrm{^+H_3N-C_6H_4-SO_3^-}$) that decomposes at very high temperature without melting, rejects water/organic solvents, and dissolves cleanly in aqueous $\mathrm{NaOH}$!`,
    trapScenario:
      String.raw`Q: Draw the predominant solid-state species obtained after heating anilinium hydrogensulfate at $460\text{ K}$: $p$-zwitterion $\mathrm{^+H_3N-C_6H_4-SO_3^-}$!`,
  },
  {
    id: 'tr-18-20',
    category: 'Diazonium Temp & BF4',
    severity: 'high',
    title: String.raw`Warming Diazotisation Above $283\text{ K}$ or Misstating $\mathrm{ArN_2^+BF_4^-}$ Stability`,
    description:
      String.raw`Ice-bath temperature control and counterion identity decide whether diazonium salts survive.`,
    wrongAssumption:
      String.raw`Running diazotisation at $310\text{ K}$, or assuming $\mathrm{PhN_2^+BF_4^-}$ explodes in water just like dry $\mathrm{PhN_2^+Cl^-}$.`,
    correctRule:
      String.raw`Keep $\mathrm{PhNH_2 + NaNO_2 + 2\,HCl}$ strictly at $273-278\text{ K}$ ($>283\text{ K}$ hydrolyses to Phenol!). $\mathrm{ArN_2^+BF_4^-}$ is water-insoluble and stable safely at $298\text{ K}$.`,
    trapScenario:
      String.raw`Q: Major organic product when aniline + $\mathrm{NaNO_2 + dil.\ HCl}$ is mixed at $300\text{ K}$ ($27^\circ\mathrm{C}$)? Phenol ($\mathrm{C_6H_5OH}$) + $\mathrm{N_2\uparrow}$!`,
  },
  {
    id: 'tr-18-21',
    category: 'Sandmeyer vs Gattermann vs KI',
    severity: 'high',
    title: String.raw`Using $\mathrm{CuCl_2}$ in Sandmeyer or Adding Copper to $\mathrm{ArN_2^+ + KI}$`,
    description:
      String.raw`Copper valence state and copper-free routes divide halobenzene prep.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{CuCl_2}$ (cupric!) for Sandmeyer or $\mathrm{CuI/HI}$ instead of simple warm $\mathrm{KI}$ for iodobenzene.`,
    correctRule:
      String.raw`Sandmeyer specifically requires cuprous ($\mathrm{Cu(I)}$) salts ($\mathrm{Cu_2Cl_2, Cu_2Br_2, CuCN}$) giving higher yields than Gattermann ($\mathrm{Cu\ powder/HX}$); warm aqueous $\mathrm{KI}$ converts $\mathrm{ArN_2^+}$ to $\mathrm{Ar-I}$ with zero Cu catalyst!`,
    trapScenario:
      String.raw`Q: Best laboratory reagent converting benzenediazonium chloride cleanly into Fluorobenzene vs Iodobenzene? $\mathrm{HBF_4/\Delta}$ for $\mathrm{ArF}$; warm aq. $\mathrm{KI}$ for $\mathrm{ArI}$!`,
  },
  {
    id: 'tr-18-22',
    category: 'H3PO2 & EtOH Deamination',
    severity: 'critical',
    title: String.raw`Misreading $\mathrm{ArN_2^+Cl^- + H_3PO_2}$ or Ethanol ($\mathrm{CH_3CH_2OH}$) Products`,
    description:
      String.raw`Both mild reducing agents strip $-\mathrm{N_2^+}$ completely off the ring, rather than attaching $-\mathrm{OPO_3H}$ or $-\mathrm{OEt}$.`,
    wrongAssumption:
      String.raw`Forming phenetole ($\mathrm{PhOEt}$) predominantly with ethanol, or phenyl phosphite with $\mathrm{H_3PO_2 + H_2O}$.`,
    correctRule:
      String.raw`Both $\mathrm{H_3PO_2 + H_2O}$ ($\to \mathrm{H_3PO_3}$) and ethanol ($\to \mathrm{CH_3CHO}$) cleanly replace $-\mathrm{N_2^+}$ with $-\mathrm{H}$ giving Benzene ($\mathrm{Ar-H}$) + $\mathrm{N_2\uparrow}$!`,
    trapScenario:
      String.raw`Q: Identify products A and B in $\mathrm{PhN_2^+Cl^- + CH_3CH_2OH \to A + B + N_2 + HCl}$: A = Benzene ($\mathrm{C_6H_6}$), B = Ethanal ($\mathrm{CH_3CHO}$)!`,
  },
  {
    id: 'tr-18-23',
    category: 'Azo Coupling pH & Colour',
    severity: 'critical',
    title: String.raw`Swapping Phenol ($\mathrm{pH}\ 9-10$, Orange) vs Aniline ($\mathrm{pH}\ 4-5$, Yellow) Coupling`,
    description:
      String.raw`Azo coupling pH windows lie on opposite sides of $\mathrm{pH}\ 7$ and yield distinct dye colours!`,
    wrongAssumption:
      String.raw`Coupling phenol with $\mathrm{ArN_2^+}$ at $\mathrm{pH}\ 4$ (or aniline at $\mathrm{pH}\ 10$), or swapping orange/yellow assignments.`,
    correctRule:
      String.raw`Phenol couples in mildly alkaline medium ($\mathrm{pH}\ 9-10$) via phenoxide $\mathrm{ArO^-}$ $\to$ ORANGE $p$-hydroxyazobenzene; Aniline couples in mildly acidic medium ($\mathrm{pH}\ 4-5$) $\to$ YELLOW $p$-aminoazobenzene!`,
    trapScenario:
      String.raw`Q: Why does phenol azo coupling fail if the solution is made $\mathrm{pH}\ 13$? Hydroxide converts electrophilic $\mathrm{ArN_2^+}$ into inactive diazoate ($\mathrm{Ar-N=N-O^-}$)!`,
  },
  {
    id: 'tr-18-24',
    category: '1,3,5-Tribromobenzene Route',
    severity: 'high',
    title: String.raw`Attempting Direct Tribromination of Benzene to Obtain $1,3,5$-Tribromobenzene`,
    description:
      String.raw`Because $-\mathrm{Br}$ is $o/p$-directing, direct bromination steers strictly away from symmetrical $1,3,5$-trisubstitution.`,
    wrongAssumption:
      String.raw`Writing $\mathrm{C_6H_6 + 3\,Br_2 / FeBr_3 \to 1,3,5\text{-tribromobenzene}}$.`,
    correctRule:
      String.raw`Use $-\mathrm{NH_2}$ as temporary guide: Aniline + $3\,\mathrm{Br_2/H_2O}$ $\to 2,4,6$-tribromoaniline $\xrightarrow{\mathrm{NaNO_2/HCl}} \xrightarrow{\mathrm{H_3PO_2 + H_2O}}$ $1,3,5$-Tribromobenzene!`,
    trapScenario:
      String.raw`Q: Which step deletes the nitrogen handle in the final stage of $1,3,5$-tribromobenzene prep? Hypophosphorous acid ($\mathrm{H_3PO_2 + H_2O}$) or Ethanol!`,
  },
  {
    id: 'tr-18-25',
    category: 'Multi-Step Nitration/Amine Order',
    severity: 'high',
    title: String.raw`Reversing Bromination and Reduction Steps When Synthesising $m$-Bromophenol`,
    description:
      String.raw`Installing two $o/p$-directing groups ($-\mathrm{OH}$ and $-\mathrm{Br}$) $meta$ to each other demands timing $-\mathrm{NO_2}$ meta-direction BEFORE reduction!`,
    wrongAssumption:
      String.raw`Reducing nitrobenzene to aniline first and then brominating ($\to 2,4,6$-tribromo) or converting $\mathrm{PhNO_2 \to PhOH}$ before brominating ($\to o/p$).`,
    correctRule:
      String.raw`Run $\mathrm{PhNO_2 \xrightarrow{Br_2/FeBr_3} m\text{-BrC}_6\mathrm{H_4NO_2}}$ FIRST while meta-director $-\mathrm{NO_2}$ rules, THEN reduce ($\mathrm{Fe/HCl}$), diazotise ($275\text{ K}$), and warm with $\mathrm{H_2O}$ $\to m$-bromophenol!`,
    trapScenario:
      String.raw`Q: Convert $p$-nitroaniline cleanly into $1,4$-dinitrobenzene without losing para orientation: Diazotise + $\mathrm{HBF_4} \to \mathrm{NaNO_2 / Cu,\ \Delta}$!`,
  },
];

// =========================================================================
// PART D: 20 WORKED NUMERICAL & PREDICTIVE BENCHMARKS
// =========================================================================

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'nt-18-01',
    title: String.raw`Isomeric Count of Acyclic $\mathrm{C_4H_{11}N}$ Amines vs Chiral Optical Stereoisomers`,
    module: String.raw`Mod 01: Isomer Counting`,
    given: String.raw`Molecular formula $\mathrm{C_4H_{11}N}$ ($\mathrm{IHD} = 0$, saturated aliphatic amines).`,
    formula: String.raw`N_{\text{total}} = N_{1^\circ} + N_{2^\circ} + N_{3^\circ}`,
    calculation: String.raw`1^\circ\;(4):\;\text{BuNH}_2,\;\text{sec-BuNH}_2\;(*),\;\text{i-BuNH}_2,\;t\text{-BuNH}_2;\quad 2^\circ\;(3):\;\mathrm{Et_2NH},\;\mathrm{MeNHPr},\;\mathrm{MeNHiPr};\quad 3^\circ\;(1):\;\mathrm{EtNMe_2}`,
    result: String.raw`$8$ constitutional isomers ($4$ primary + $3$ secondary + $1$ tertiary); $9$ stereoisomers ($d/l$ sec-butylamine!)`,
    unit: String.raw`\text{isomers}`,
    keyTakeaway:
      String.raw`Four isomers pass Carbylamine (incl. $t\text{-BuNH}_2$!), three give yellow $\mathrm{HNO_2}$ oils ($2^\circ$), and ONLY one ($3^\circ\ \mathrm{EtNMe_2}$) leaves Hinsberg $\mathrm{PhSO_2Cl}$ completely untouched!`,
  },
  {
    id: 'nt-18-02',
    title: String.raw`Scrap $\mathrm{Fe/HCl}$ vs $\mathrm{H_2/Pd}$ Nitrobenzene Reduction Mass Yield`,
    module: String.raw`Mod 02: Nitro Reduction`,
    given: String.raw`$24.6\text{ g}$ nitrobenzene ($\mathrm{C_6H_5NO_2}$, $M = 123\text{ g/mol}$, $0.20\text{ mol}$) reduced with $\mathrm{Fe}$ scrap + catalytic $\mathrm{HCl}$ to aniline ($\mathrm{C_6H_5NH_2}$, $M = 93\text{ g/mol}$) at $90\%$ yield.`,
    formula: String.raw`\mathrm{C_6H_5NO_2 + 3\,Fe + 6\,HCl} \longrightarrow \mathrm{C_6H_5NH_2 + 3\,FeCl_2 + 2\,H_2O}`,
    calculation: String.raw`n_{\text{aniline}} = 0.20 \times 0.90 = 0.18\text{ mol};\qquad m = 0.18 \times 93 = 16.74\text{ g}\;(\Delta M = -30\text{ g/mol}: -2\text{O}+2\text{H})`,
    result: String.raw`$16.74\text{ g}$ pure liquid aniline ($\mathrm{bp}\ 457\text{ K}$)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Turning $-\mathrm{NO_2}$ ($46\text{ g/mol}$) into $-\mathrm{NH_2}$ ($16\text{ g/mol}$) always changes molecular mass by $-30\text{ g/mol}$, and only tiny starter HCl is consumed because $\mathrm{FeCl_2}$ hydrolyses back to HCl!`,
  },
  {
    id: 'nt-18-03',
    title: String.raw`Exhaustive Methylation Stoichiometry: Converting $1^\circ$ Amine to Quaternary Iodide`,
    module: String.raw`Mod 02: Exhaustive Alkylation`,
    given: String.raw`$9.00\text{ g}$ ethanamine ($\mathrm{CH_3CH_2NH_2}$, $M = 45\text{ g/mol}$, $0.20\text{ mol}$) boiled with excess $\mathrm{CH_3I}$ ($M = 142\text{ g/mol}$) and $\mathrm{Na_2CO_3}$ until $\mathrm{C_2H_5N^+(CH_3)_3I^-}$ forms quantitatively.`,
    formula: String.raw`\mathrm{RNH_2 + 3\,CH_3I} \xrightarrow{\text{base}} \mathrm{R-N^+(CH_3)_3I^- + 2\,HI}`,
    calculation: String.raw`n_{\mathrm{CH_3I}} = 3 \times 0.20 = 0.60\text{ mol};\quad m_{\mathrm{CH_3I}} = 0.60 \times 142 = 85.2\text{ g};\quad M_{\text{quat}} = 45 + 3(14) + 128 = 215\text{ g/mol}`,
    result: String.raw`Consumes $0.60\text{ mol}$ ($85.2\text{ g}$) $\mathrm{CH_3I}$ yielding $43.0\text{ g}$ quaternary iodide ($\Delta M = +170\text{ g/mol}$)`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Exhaustive methylation demands $3\text{ mol}$ $\mathrm{CH_3I}$ per $1^\circ$ amine ($2\text{ mol}$ for $2^\circ$; $1\text{ mol}$ for $3^\circ$), increasing molecular mass by $+14$ per added $\mathrm{CH_2}$ + $128$ ($\mathrm{HI}$)!`,
  },
  {
    id: 'nt-18-04',
    title: String.raw`Gabriel Phthalimide vs Hoffmann Bromamide Product Yield & Chain Check`,
    module: String.raw`Mod 02: Pure 1 deg Preps`,
    given: String.raw`Compare $0.10\text{ mol}$ $1$-bromopropane ($M = 123\text{ g/mol}$) in Gabriel phthalimide synthesis ($80\%$ yield) vs $0.10\text{ mol}$ butanamide ($M = 87\text{ g/mol}$) in Hoffmann bromamide ($80\%$ yield).`,
    formula: String.raw`\text{Gabriel}: \mathrm{C_3H_7Br \to C_3H_7NH_2}\;(0\text{ C loss});\qquad \text{Hoffmann}: \mathrm{C_3H_7CONH_2 \to C_3H_7NH_2}\;(-1\text{ C loss})`,
    calculation: String.raw`n = 0.10 \times 0.80 = 0.080\text{ mol propan-1-amine}\;(M = 59\text{ g/mol});\quad m = 0.080 \times 59 = 4.72\text{ g each}`,
    result: String.raw`BOTH paths deliver identical pure Propan-1-amine ($4.72\text{ g}$): Gabriel keeps $3\text{ C}$ from $\mathrm{C_3H_7Br}$, whereas Hoffmann trims $4\text{ C} \to 3\text{ C}$ from butanamide!`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Notice both syntheses join cleanly onto the exact same $1^\circ$ amine target ($\mathrm{R-NH_2}$) when amide carries one carbon more than halide ($\mathrm{R-CONH_2}$ vs $\mathrm{R-Br}$)!`,
  },
  {
    id: 'nt-18-05',
    title: String.raw`Hoffmann Bromamide Reagent & $\mathrm{Na_2CO_3}$ Stoichiometry on Benzamide`,
    module: String.raw`Mod 02: Hoffmann Bromamide`,
    given: String.raw`$24.2\text{ g}$ benzamide ($\mathrm{C_6H_5CONH_2}$, $M = 121\text{ g/mol}$, $0.20\text{ mol}$) reacted quantitatively with $\mathrm{Br_2}$ and aq. $\mathrm{NaOH}$. Calculate minimum $\mathrm{NaOH}$ moles & $\mathrm{Na_2CO_3}$ mass.`,
    formula: String.raw`\mathrm{PhCONH_2 + Br_2 + 4\,NaOH} \longrightarrow \mathrm{PhNH_2 + Na_2CO_3 + 2\,NaBr + 2\,H_2O}`,
    calculation: String.raw`n_{\mathrm{NaOH}} = 4 \times 0.20 = 0.80\text{ mol}\;(32.0\text{ g});\quad n_{\mathrm{Br_2}} = 0.20\text{ mol};\quad m_{\mathrm{Na_2CO_3}} = 0.20 \times 106 = 21.2\text{ g}`,
    result: String.raw`Requires $0.80\text{ mol}$ ($32.0\text{ g}$) $\mathrm{NaOH}$ + $0.20\text{ mol}$ $\mathrm{Br_2}$, giving $18.6\text{ g}$ aniline + $21.2\text{ g}$ $\mathrm{Na_2CO_3}$`,
    unit: String.raw`\text{mol / g}`,
    keyTakeaway:
      String.raw`Always verify the $4\text{ mol}$ alkali coefficient: $2\text{ mol}$ consumes $\mathrm{2\,HBr}$ to form $2\text{ NaBr}$, and $2\text{ mol}$ traps eliminated $\mathrm{CO_2}$ as $\mathrm{Na_2CO_3}$!`,
  },
  {
    id: 'nt-18-06',
    title: String.raw`Aqueous Methylamine vs Ethylamine $K_b$ Ratio & $\mathrm{pH}$ Calculation ($0.10\text{ M}$)`,
    module: String.raw`Mod 03: Aqueous pKb`,
    given: String.raw`Compare $0.10\text{ M}$ aqueous Dimethylamine ($\mathrm{p}K_b = 3.27$) vs $0.10\text{ M}$ Trimethylamine ($\mathrm{p}K_b = 4.22$) vs $0.10\text{ M}$ Aniline ($\mathrm{p}K_b = 9.38$) at $298\text{ K}$.`,
    formula: String.raw`\mathrm{pOH} \approx \frac{1}{2}(\mathrm{p}K_b - \log C);\qquad \mathrm{pH} = 14 - \mathrm{pOH};\qquad \frac{K_{b1}}{K_{b2}} = 10^{\Delta\mathrm{p}K_b}`,
    calculation: String.raw`\text{Me}_2\text{NH}:\;\mathrm{pOH} = \frac{3.27+1}{2} = 2.14\implies \mathrm{pH} = 11.86;\quad \text{Aniline}:\;\mathrm{pOH} = \frac{9.38+1}{2} = 5.19\implies \mathrm{pH} = 8.81`,
    result: String.raw`Dimethylamine beats Trimethylamine by $10^{0.95} \approx 8.9\times$ ($K_b$) and crushes Aniline by $10^{6.11} \approx 1.3\times 10^6\times$ ($\mathrm{pH}\ 11.86$ vs $8.81$)!`,
    unit: String.raw`\text{pH / ratio}`,
    keyTakeaway:
      String.raw`Notice $\mathrm{pH}$ jump of $3.05$ units ($11.86 \to 8.81$) spans over six orders of magnitude in $K_b$ between aliphatic methylamines and resonance-stabilised aniline!`,
  },
  {
    id: 'nt-18-07',
    title: String.raw`Conjugate Acid $\mathrm{p}K_a(\mathrm{BH^+})$ Conversion from Amine $\mathrm{p}K_b$`,
    module: String.raw`Mod 03: pKa / pKb Dual`,
    given: String.raw`Diethylamine has $\mathrm{p}K_b = 3.00$, Ammonia has $\mathrm{p}K_b = 4.75$, and Aniline has $\mathrm{p}K_b = 9.38$ at $298\text{ K}$. Find exact $\mathrm{p}K_a$ of each conjugate ammonium ion.`,
    formula: String.raw`\mathrm{p}K_a(\mathrm{RNH_3^+}) + \mathrm{p}K_b(\mathrm{RNH_2}) = \mathrm{p}K_w = 14.00\;\;(298\text{ K})`,
    calculation: String.raw`\mathrm{p}K_a(\mathrm{Et_2NH_2^+}) = 14 - 3.00 = 11.00;\quad \mathrm{p}K_a(\mathrm{NH_4^+}) = 9.25;\quad \mathrm{p}K_a(\mathrm{PhNH_3^+}) = 4.62`,
    result: String.raw`Anilinium ion ($\mathrm{p}K_a = 4.62$) is nearly as acidic as acetic acid ($4.76$), whereas $\mathrm{Et_2NH_2^+}$ ($\mathrm{p}K_a = 11.00$) is $2.4\times 10^6\times$ weaker as acid!`,
    unit: String.raw`\mathrm{p}K_a`,
    keyTakeaway:
      String.raw`Remember how strongly acidic anilinium $\mathrm{PhNH_3^+}$ ($\mathrm{p}K_a = 4.62$) is -- strong enough to react mildly with $\mathrm{HCO_3^-}$ slowly or drop aniline cleanly out of benzene only in mineral acid!`,
  },
  {
    id: 'nt-18-08',
    title: String.raw`Van Slyke Nitrous Acid Gas Volume Measurement ($1^\circ$ Aliphatic Amino Assay)`,
    module: String.raw`Mod 04: HNO2 Quantification`,
    given: String.raw`$0.89\text{ g}$ of pure L-Alanine ($\mathrm{CH_3CH(NH_2)COOH}$, $M = 89\text{ g/mol}$) + excess cold $\mathrm{NaNO_2/HCl}$. Also compare $0.89\text{ g}$ Glycine amide vs Diethylamine.`,
    formula: String.raw`\mathrm{R-NH_2 + HNO_2} \longrightarrow \mathrm{R-OH + N_2\uparrow + H_2O}\quad(1\text{ mol }\mathrm{N_2} = 22.4\text{ L STP})`,
    calculation: String.raw`n_{\text{alanine}} = \frac{0.89}{89} = 0.010\text{ mol}\implies V_{\mathrm{N_2}} = 0.010 \times 22400 = 224\text{ mL STP}\;(\text{Diethylamine gives }0\text{ mL } \mathrm{N_2})`,
    result: String.raw`L-Alanine evolves exactly $224\text{ mL}$ $\mathrm{N_2}$ gas at STP; $2^\circ$ diethylamine forms yellow oily nitrosamine ($0\text{ mL}$ $\mathrm{N_2}$!)`,
    unit: String.raw`\text{mL STP}`,
    keyTakeaway:
      String.raw`Each primary aliphatic $-\mathrm{NH_2}$ yields 1 equivalent of $\mathrm{N_2}$ gas (Van Slyke volumetric bio-assay), distinguishing $1^\circ$ aliphatic cleanly from $2^\circ/3^\circ$ amines!`,
  },
  {
    id: 'nt-18-09',
    title: String.raw`Carbylamine Isocyanide Stoichiometry ($\mathrm{CHCl_3 + 3\,KOH}$ Alkali Consumption)`,
    module: String.raw`Mod 04: Carbylamine`,
    given: String.raw`$4.65\text{ g}$ pure aniline ($\mathrm{C_6H_5NH_2}$, $M = 93\text{ g/mol}$, $0.050\text{ mol}$) + $0.050\text{ mol}$ $\mathrm{CHCl_3}$ heated with $0.120\text{ mol}$ alcoholic $\mathrm{KOH}$. Identify limiting reactant.`,
    formula: String.raw`\mathrm{PhNH_2 + CHCl_3 + 3\,KOH} \longrightarrow \mathrm{Ph-NC + 3\,KCl + 3\,H_2O}`,
    calculation: String.raw`\text{Required KOH} = 3 \times 0.050 = 0.150\text{ mol};\quad \text{Available} = 0.120\text{ mol}\;(\text{Limiting!})\implies n_{\mathrm{PhNC}} = \frac{0.120}{3} = 0.040\text{ mol}\;(4.12\text{ g})`,
    result: String.raw`$\mathrm{KOH}$ is limiting ($0.120 < 0.150\text{ mol}$), capping phenyl isocyanide ($\mathrm{C_7H_5N}$, $M = 103$) at $4.12\text{ g}$`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Notice $3$ chloride ions depart per $\mathrm{CHCl_3}$, fixing exact $1 : 1 : 3$ Carbylamine stoichiometry between amine, chloroform, and KOH!`,
  },
  {
    id: 'nt-18-10',
    title: String.raw`Hinsberg Ternary Amine Mixture Quantitative Recovery Budget`,
    module: String.raw`Mod 04: Hinsberg Lab`,
    given: String.raw`Equimolar mixture ($0.10\text{ mol}$ each) of $\mathrm{EtNH_2}$ ($M=45$), $\mathrm{Et_2NH}$ ($M=73$), and $\mathrm{Et_3N}$ ($M=101$) shaken with $0.25\text{ mol}$ $\mathrm{C_6H_5SO_2Cl}$ ($M=176.5$) and excess aqueous $\mathrm{KOH}$.`,
    formula: String.raw`\mathrm{EtNH_2}: 1\text{ eq }\mathrm{PhSO_2Cl}\;(\text{Aq. KOH});\qquad \mathrm{Et_2NH}: 1\text{ eq }\mathrm{PhSO_2Cl}\;(\text{PPT});\qquad \mathrm{Et_3N}: 0\text{ eq}`,
    calculation: String.raw`n_{\text{PhSO2Cl consumed}} = 0.10 + 0.10 = 0.20\text{ mol};\quad \text{PPT mass } (\mathrm{PhSO_2NEt_2}, M=213) = 21.3\text{ g};\quad \text{KOH solution salt: }0.10\text{ mol }\mathrm{PhSO_2N^-K^+Et}`,
    result: String.raw`$21.3\text{ g}$ insoluble $2^\circ$ precipitate filtered, $0.10\text{ mol}$ $1^\circ$ sulfonamide in clear $\mathrm{KOH}$ layer, and $10.1\text{ g}$ unreacted $\mathrm{Et_3N}$ recovered`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Because $3^\circ$ consumes zero Hinsberg reagent, adding stoichiometric $\mathrm{PhSO_2Cl}$ cleanly partitions all three degrees into three separate physical phases!`,
  },
  {
    id: 'nt-18-11',
    title: String.raw`Aniline + Bromine Water ($\mathrm{Br_2/H_2O}$) Quantitative Tribromination Assay`,
    module: String.raw`Mod 05: Aniline Bromination`,
    given: String.raw`$1.86\text{ g}$ sample containing aniline + $N,N$-dimethylaniline dissolves in excess aqueous bromine water, precipitating $4.95\text{ g}$ dry $2,4,6$-tribromoaniline ($\mathrm{C_6H_4Br_3N}$, $M = 330\text{ g/mol}$). Find aniline $\%$.`,
    formula: String.raw`\mathrm{C_6H_5NH_2 + 3\,Br_2} \longrightarrow \mathrm{C_6H_2Br_3NH_2\downarrow + 3\,HBr}`,
    calculation: String.raw`n_{\text{ppt}} = \frac{4.95}{330} = 0.015\text{ mol};\quad m_{\text{aniline}} = 0.015 \times 93 = 1.395\text{ g};\quad \%\text{ purity} = \frac{1.395}{1.86}\times 100 = 75.0\%`,
    result: String.raw`$75.0\%$ aniline ($1.395\text{ g}$, consuming $0.045\text{ mol}$ $\mathrm{Br_2}$ for tribromination)`,
    unit: String.raw`\text{\% w/w}`,
    keyTakeaway:
      String.raw`Inserting three bromines adds $+3(79) = +237\text{ g/mol}$ (total $M = 330$), enabling highly sensitive gravimetric estimation of aniline via $2,4,6$-tribromoaniline precipitation!`,
  },
  {
    id: 'nt-18-12',
    title: String.raw`Direct Aniline Nitration Isomer Product Distribution ($51:47:2$ Split)`,
    module: String.raw`Mod 05: Meta Nitration Trap`,
    given: String.raw`$18.6\text{ g}$ pure aniline ($M = 93$, $0.20\text{ mol}$) treated directly with conc. $\mathrm{HNO_3/H_2SO_4}$ at $288\text{ K}$ ($80\%$ total isolated nitration efficiency; $M_{\text{nitroaniline}} = 138\text{ g/mol}$).`,
    formula: String.raw`m_{\text{isomer}} = n_{\text{total}} \times f_{\text{isomer}} \times 138\quad (f_p = 0.51,\; f_m = 0.47,\; f_o = 0.02)`,
    calculation: String.raw`n_{\text{nitrated}} = 0.20 \times 0.80 = 0.16\text{ mol}\;(22.08\text{ g});\quad m_{\text{meta}} = 0.47 \times 22.08 = 10.38\text{ g};\quad m_{\text{para}} = 11.26\text{ g}`,
    result: String.raw`$10.38\text{ g}$ undesired $m$-nitroaniline ($47\%$) alongside $11.26\text{ g}$ $p$-isomer and $0.44\text{ g}$ $o$-isomer`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Contrast protecting with $\mathrm{Ac_2O/Py}$ first: acetanilide drops meta contamination near $0\%$ and directs $>90\%$ selectively to $p$-nitroaniline!`,
  },
  {
    id: 'nt-18-13',
    title: String.raw`Acetanilide Protection Mass & Yield Budget ($4$-Bromoaniline Synthesis)`,
    module: String.raw`Mod 05: Acetanilide Mask`,
    given: String.raw`$9.30\text{ g}$ aniline ($0.10\text{ mol}$) acetylated with excess $\mathrm{Ac_2O}$ ($M=102$), brominated ($\mathrm{Br_2/AcOH}$), and hydrolysed ($\mathrm{H_3O^+}$) in $90\%, 80\%, 90\%$ step yields to 4-bromoaniline ($M = 172$).`,
    formula: String.raw`n_{\text{final}} = n_0 \times Y_1 \times Y_2 \times Y_3`,
    calculation: String.raw`Y_{\text{overall}} = 0.90 \times 0.80 \times 0.90 = 0.648;\quad n_{\text{product}} = 0.0648\text{ mol};\quad m = 0.0648 \times 172 = 11.15\text{ g}`,
    result: String.raw`Clean mono-para $4$-bromoaniline mass = $11.15\text{ g}$ ($64.8\%$ overall yield vs $0\%$ directly in water!)`,
    unit: String.raw`\text{g / \%}`,
    keyTakeaway:
      String.raw`Reversible protection consumes $1\text{ mol}$ $\mathrm{Ac_2O}$ (recovering $\mathrm{CH_3COOH}$ during acetylation and hydrolysis) to suppress polybromination completely.`,
  },
  {
    id: 'nt-18-14',
    title: String.raw`Cold Diazotisation Acid Requirement & Unintended Warm Hydrolysis Check`,
    module: String.raw`Mod 06: Diazotisation`,
    given: String.raw`$18.6\text{ g}$ aniline ($0.20\text{ mol}$) diazotised at $275\text{ K}$ with $0.20\text{ mol}$ $\mathrm{NaNO_2}$ and $\mathrm{HCl}$. What happens if (A) $0.20\text{ mol}\ \mathrm{HCl}$ vs (B) $0.50\text{ mol}\ \mathrm{HCl}$ is charged?`,
    formula: String.raw`\mathrm{PhNH_2 + NaNO_2 + 2\,HCl} \longrightarrow \mathrm{PhN_2^+Cl^- + NaCl + 2\,H_2O}`,
    calculation: String.raw`\text{Min stoichiometric HCl} = 2 \times 0.20 = 0.40\text{ mol};\quad \text{At }0.20\text{ mol HCl},\text{ free }\mathrm{PhNH_2}\text{ couples into diazoaminobenzene};\quad 0.50\text{ mol gives clean salt}`,
    result: String.raw`Requires minimum $0.40\text{ mol}$ $\mathrm{HCl}$ (practically $0.50\text{ mol}$ extra acid prevents self-coupling); warming to $300\text{ K}$ converts $0.20\text{ mol}$ into $18.8\text{ g}$ phenol + $4.48\text{ L}$ $\mathrm{N_2}$ STP!`,
    unit: String.raw`\text{mol / g / L}`,
    keyTakeaway:
      String.raw`Never skimp below $2\text{ eq HCl}$ in diazotisation ($>2.5\text{ eq}$ ideal) and keep an ice-salt thermometer below $278\text{ K}$ until the coupling step!`,
  },
  {
    id: 'nt-18-15',
    title: String.raw`Sandmeyer $\mathrm{CuCN}$ + Hydrolysis Chain Extension (Aniline $\to$ Benzoic Acid)`,
    module: String.raw`Mod 06: Sandmeyer CuCN`,
    given: String.raw`$9.30\text{ g}$ aniline ($0.10\text{ mol}$) diazotised, treated with $\mathrm{CuCN/KCN}$ ($75\%$ yield to $\mathrm{PhCN}$), and hydrolysed completely with $\mathrm{H_3O^+}$ ($80\%$ yield to $\mathrm{PhCOOH}$, $M = 122$).`,
    formula: String.raw`\mathrm{PhNH_2 \to PhN_2^+Cl^- \to Ph-CN \to Ph-COOH}`,
    calculation: String.raw`n_{\mathrm{PhCOOH}} = 0.10 \times 0.75 \times 0.80 = 0.060\text{ mol};\quad m = 0.060 \times 122 = 7.32\text{ g}\;(+ 0.075\text{ mol }\mathrm{N_2\uparrow}\text{ evolved at CuCN})`,
    result: String.raw`$7.32\text{ g}$ benzoic acid + $0.075\text{ mol}$ $\mathrm{N_2}$ gas liberated during Sandmeyer displacement`,
    unit: String.raw`\text{g / mol}`,
    keyTakeaway:
      String.raw`Replacing $-\mathrm{NH_2}$ via Sandmeyer cyanide ($\mathrm{CuCN}$) adds one carboxylic/aminomethyl carbon directly onto an aromatic ring where Friedel-Crafts fails!`,
  },
  {
    id: 'nt-18-16',
    title: String.raw`Balz-Schiemann ($\mathrm{HBF_4/\Delta}$) Fluorobenzene Yield & Evolved Gas Volume`,
    module: String.raw`Mod 06: Balz-Schiemann`,
    given: String.raw`$0.10\text{ mol}$ solid dry benzenediazonium tetrafluoroborate ($\mathrm{C_6H_5N_2^+BF_4^-}$, $M = 191.8\text{ g/mol}$) decomposed thermally at $85\%$ yield.`,
    formula: String.raw`\mathrm{C_6H_5N_2^+BF_4^-} \xrightarrow{\Delta} \mathrm{C_6H_5F + BF_3\uparrow + N_2\uparrow}`,
    calculation: String.raw`n_{\mathrm{PhF}} = 0.085\text{ mol}\;(m = 0.085 \times 96 = 8.16\text{ g});\quad n_{\text{total gases (BF}_3+\mathrm{N}_2)} = 2 \times 0.085 = 0.170\text{ mol}\;(3.81\text{ L STP})`,
    result: String.raw`$8.16\text{ g}$ fluorobenzene ($\mathrm{PhF}$, $M = 96$) + $0.170\text{ mol}$ combined $\mathrm{BF_3 + N_2}$ gas ($3.81\text{ L}$ STP)`,
    unit: String.raw`\text{g / L}`,
    keyTakeaway:
      String.raw`Notice $2\text{ mol}$ of gas ($\mathrm{BF_3 + N_2}$) evolve per mole of $\mathrm{ArN_2^+BF_4^-}$ pyrolysed, and $\mathrm{ArN_2^+BF_4^-}$ isolates stably before heating!`,
  },
  {
    id: 'nt-18-17',
    title: String.raw`Hypophosphorous Deamination ($\mathrm{H_3PO_2 + H_2O}$) Oxidation State & Gas Balance`,
    module: String.raw`Mod 07: H3PO2 Reduction`,
    given: String.raw`$0.25\text{ mol}$ $2,4,6$-tribromobenzenediazonium chloride boiled with excess $\mathrm{H_3PO_2 + H_2O}$ ($80\%$ yield) yielding $1,3,5$-tribromobenzene ($M = 315\text{ g/mol}$).`,
    formula: String.raw`\mathrm{ArN_2^+Cl^- + H_3PO_2 + H_2O} \longrightarrow \mathrm{Ar-H + N_2\uparrow + H_3PO_3 + HCl}`,
    calculation: String.raw`m_{\text{product}} = 0.25 \times 0.80 \times 315 = 63.0\text{ g};\quad n_{\mathrm{N_2}} = n_{\mathrm{H_3PO_3}} = 0.20\text{ mol};\quad \Delta\text{O.N.}(\mathrm{P}) = +3 - (+1) = +2`,
    result: String.raw`$63.0\text{ g}$ symmetrical $1,3,5$-tribromobenzene + $0.20\text{ mol}$ $\mathrm{H_3PO_3}$ (dibasic P(+3) acid!) + $4.48\text{ L}$ $\mathrm{N_2}$ STP`,
    unit: String.raw`\text{g / L}`,
    keyTakeaway:
      String.raw`P-block bridge! $\mathrm{H_3PO_2}$ holds TWO reducing $\mathrm{P-H}$ bonds (monobasic), losing one to become dibasic $\mathrm{H_3PO_3}$ while cleanly converting $\mathrm{ArN_2^+ \to Ar-H}$!`,
  },
  {
    id: 'nt-18-18',
    title: String.raw`Azo Coupling Dye Stoichiometry & Optimal pH Buffer Selection (Phenol vs Aniline)`,
    module: String.raw`Mod 07: Azo Dyes`,
    given: String.raw`Two $0.050\text{ mol}$ chilled portions of $\mathrm{PhN_2^+Cl^-}$ react cleanly with $0.050\text{ mol}$ Phenol (Flask 1, $\mathrm{pH}\ 9.5$) and $0.050\text{ mol}$ Aniline (Flask 2, $\mathrm{pH}\ 4.5$) at $90\%$ yield.`,
    formula: String.raw`\mathrm{PhN_2^+Cl^- + Ar-H} \longrightarrow p\text{-}\mathrm{Ph-N=N-Ar + HCl}`,
    calculation: String.raw`M_{\text{hydroxyazo}} = 198;\; m_1 = 0.045 \times 198 = 8.91\text{ g};\quad M_{\text{aminoazo}} = 197;\; m_2 = 0.045 \times 197 = 8.87\text{ g}\;(\text{0 mol }\mathrm{N_2\uparrow!})`,
    result: String.raw`Flask 1 ($\mathrm{pH}\ 9.5$): $8.91\text{ g}$ ORANGE $p$-hydroxyazobenzene; Flask 2 ($\mathrm{pH}\ 4.5$): $8.87\text{ g}$ YELLOW $p$-aminoazobenzene ($0\text{ mL}$ $\mathrm{N_2}$ gas!)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Unlike every replacement reaction in Module 6, azo coupling keeps BOTH nitrogens bonded ($\mathrm{N_2}$ gas evolved = $0\text{ mol}$!) to form intensely coloured conjugated azo dyes.`,
  },
  {
    id: 'nt-18-19',
    title: String.raw`Extracting Aniline + Phenol + Nitrobenzene Ternary Mixture Quantitatively`,
    module: String.raw`Mod 04/05: Funnel Extraction`,
    given: String.raw`An ether phase dissolves $4.65\text{ g}$ aniline ($0.050\text{ mol}$), $4.70\text{ g}$ phenol ($0.050\text{ mol}$), and $6.15\text{ g}$ nitrobenzene ($0.050\text{ mol}$). Shake sequentially with (1) $\mathrm{dil.\ HCl}$, then (2) $\mathrm{aq.\ NaOH}$.`,
    formula: String.raw`\mathrm{PhNH_2 + HCl \to PhNH_3^+Cl^-_{(aq)}};\qquad \mathrm{PhOH + NaOH \to PhO^-Na^+_{(aq)}};\qquad \mathrm{PhNO_2}\;\text{remains in ether!}`,
    calculation: String.raw`\text{Aq. Layer 1 } \xrightarrow{\mathrm{NaOH}} 4.65\text{ g }\mathrm{PhNH_2};\quad \text{Aq. Layer 2 } \xrightarrow{\mathrm{CO_2/H^+}} 4.70\text{ g }\mathrm{PhOH};\quad \text{Ether evap.} \to 6.15\text{ g }\mathrm{PhNO_2}`,
    result: String.raw`$100\%$ separation: dil. $\mathrm{HCl}$ strips basic aniline ($4.65\text{ g}$), $\mathrm{NaOH}$ strips acidic phenol ($4.70\text{ g}$), leaving neutral nitrobenzene ($6.15\text{ g}$)!`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`If benzoic acid were also present, run $\mathrm{NaHCO_3}$ BEFORE $\mathrm{NaOH}$ to separate $\mathrm{PhCOOH}$ ahead of $\mathrm{PhOH}$, with $\mathrm{dil.\ HCl}$ always selectively extracting basic $\mathrm{PhNH_2}$!`,
  },
  {
    id: 'nt-18-20',
    title: String.raw`Complete Multi-Step Retrosynthesis Audit: Aniline $\to$ $1,3,5$-Tribromobenzene & $p$-Dinitrobenzene`,
    module: String.raw`Mod 07: Multi-Step Chains`,
    given: String.raw`Convert $18.6\text{ g}$ aniline ($0.20\text{ mol}$) into $1,3,5$-tribromobenzene ($M = 315$) across 3 steps ($90\%, 85\%, 80\%$ step yields).`,
    formula: String.raw`\mathrm{PhNH_2} \xrightarrow{3\mathrm{Br_2/H_2O}} \mathrm{Br_3PhNH_2} \xrightarrow{\mathrm{HNO_2,\ 275 K}} \mathrm{Br_3PhN_2^+Cl^-} \xrightarrow{\mathrm{H_3PO_2/H_2O}} 1,3,5\text{-}\mathrm{C_6H_3Br_3}`,
    calculation: String.raw`Y = 0.90 \times 0.85 \times 0.80 = 0.612;\quad n = 0.20 \times 0.612 = 0.1224\text{ mol};\quad m = 0.1224 \times 315 = 38.56\text{ g}`,
    result: String.raw`$38.56\text{ g}$ $1,3,5$-tribromobenzene ($61.2\%$ cumulative yield across 3 clean NCERT steps)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Notice how total reagent stoichiometry uses $3\text{ eq }\mathrm{Br_2}$, $1\text{ eq }\mathrm{NaNO_2 + 2\,HCl}$, and $1\text{ eq }\mathrm{H_3PO_2}$ to achieve a meta-symmetrical trisubstitution impossible directly!`,
  },
];

// =========================================================================
// PART E: QUICK JUMP SEARCH CHIPS (30 CHIPS)
// =========================================================================

export const SEARCH_CHIPS: string[] = [
  'Pyramidal Inversion',
  'tert-Butylamine',
  'N-Locants',
  'C4H11N Isomers',
  'Scrap Fe/HCl',
  'Ammonolysis',
  'Mendius LiAlH4',
  'Gabriel Phthalimide',
  'Hoffmann Bromamide',
  'Boiling Point 1>2>3',
  'Methyl 2>1>3',
  'Ethyl 2>3>1',
  'Aniline pKb 9.38',
  'Benzylamine 4.70',
  'Ortho Effect SIP',
  'Acylation Pyridine',
  'Carbylamine 1 deg',
  'Cold HNO2 Test',
  'Hinsberg PhSO2Cl',
  '2,4,6-Tribromoaniline',
  '47% Meta-Nitration',
  'Acetanilide Shield',
  'Sulfanilic Zwitterion',
  'Friedel-Crafts Fail',
  'Diazotisation 275 K',
  'ArN2+BF4- Salt',
  'Sandmeyer vs Gattermann',
  'KI & Balz-Schiemann',
  'H3PO2 & EtOH',
  'Azo Dye pH 9 vs 4',
];
