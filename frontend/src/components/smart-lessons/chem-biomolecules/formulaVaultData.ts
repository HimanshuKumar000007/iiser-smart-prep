// =======================================================================
// IISER SmartPrep -- Biomolecules (Ch 19)
// Premium Formula Vault Data Repository
// Chemistry . NCERT Class 12 Unit 10 (Ch 14/19) . IISER IAT / JEE Advanced Syllabus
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
    title: 'Carbohydrate Classes, Reducing Criteria & Glucose Open vs Pyranose Proofs',
    shortTitle: 'Glucose & Anomers',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Fructose Enediol, Invert Sugar, Maltose/Lactose & Starch/Cellulose Polymers',
    shortTitle: 'Sugars & Polymers',
    cardCount: 5,
    icon: 'Flame',
    accent: 'amber',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Alpha-Amino Acids, 10 Essential List, Glycine Exception, Zwitterions & pI',
    shortTitle: 'Amino Acids & pI',
    cardCount: 5,
    icon: 'Scale',
    accent: 'emerald',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Peptide Planarity, Fibrous vs Globular Proteins, 1-4 deg Structure & Denaturation',
    shortTitle: 'Proteins & Folding',
    cardCount: 5,
    icon: 'Shield',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Enzyme Ea Catalysis (Sucrase) & Vitamins (ADEK vs B/C & B12 Liver Exception)',
    shortTitle: 'Enzymes & Vitamins',
    cardCount: 5,
    icon: 'Zap',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Nucleosides/Nucleotides, DNA Chargaff Law, H-Bonds, RNA Types & Fingerprinting',
    shortTitle: 'Nucleic Acids & DNA',
    cardCount: 5,
    icon: 'GitBranch',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Endocrine Hormones: Steroid, Polypeptide & Amine Classes + Gland Disorders',
    shortTitle: 'Hormones & Clinical',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: CARBOHYDRATE CLASSES, GLUCOSE PROOFS & MUTAROTATION
  // =====================================================================
  {
    id: 'bio-01',
    chapterId: 19,
    moduleId: 1,
    category: 'Carbohydrate Definition',
    title: String.raw`Modern Definition vs Legacy $\mathrm{C_x(H_2O)_y}$ Hydrate-of-Carbon Exceptions`,
    latex: String.raw`\text{Fails }\mathrm{C_x(H_2O)_y}:\;\underbrace{\mathrm{C_6H_{12}O_5}\;\text{(Rhamnose)}}_{\text{True Sugar!}}\quad\text{and}\quad \underbrace{\mathrm{C_5H_{10}O_4}\;\text{(2-Deoxyribose)}}_{\text{True DNA Sugar!}};\qquad \mathrm{CH_3COOH}\;(\mathrm{C_2(H_2O)_2}) \neq \text{Carbohydrate}`,
    description:
      String.raw`Carbohydrates are strictly defined as optically active polyhydroxy aldehydes or ketones, or larger substances yielding such units on hydrolysis. The archaic empirical formula $\mathrm{C_x(H_2O)_y}$ fails in BOTH directions: acetic acid and formaldehyde fit $\mathrm{C_x(H_2O)_y}$ yet are NOT sugars, whereas authentic sugars rhamnose ($\mathrm{C_6H_{12}O_5}$) and 2-deoxyribose ($\mathrm{C_5H_{10}O_4}$) violate it.`,
    variables: [
      { symbol: String.raw`\mathrm{C_6H_{12}O_5}`, meaning: String.raw`L-Rhamnose: a true natural 6-deoxy sugar whose O count breaks the 2:1 H:O rule`, unit: String.raw`\text{True sugar}` },
      { symbol: String.raw`\mathrm{CH_3COOH}`, meaning: String.raw`Acetic acid rewrites cleanly as $\mathrm{C_2(H_2O)_2}$ yet behaves solely as a carboxylic acid`, unit: String.raw`\text{Non-sugar}` },
      { symbol: String.raw`\text{Dihydroxyacetone?}`, meaning: String.raw`Note NCERT's modern criterion cites optically active polyhydroxy aldehydes/ketones (simple sugars like glyceraldehyde start at C-3)`, unit: String.raw`\text{Functional def.}` },
    ],
    validity: [
      String.raw`Remember also 2-deoxy-D-ribose ($\mathrm{C_5H_{10}O_4}$), which builds the entire DNA double-helix sugar backbone despite violating $\mathrm{C_x(H_2O)_y}$!`,
    ],
    examApplication:
      String.raw`True/False and Assertion-Reason checks asking for counterexamples against the empirical formula $\mathrm{C_x(H_2O)_y}$.`,
    iiserTips:
      String.raw`Keep the two canonical NCERT exceptions ready: Rhamnose ($\mathrm{C_6H_{12}O_5}$) IS a sugar; Acetic acid ($\mathrm{C_2H_4O_2}$) is NOT a sugar!`,
    commonTrap:
      String.raw`Ticking acetic acid ($\mathrm{C_2(H_2O)_2}$) as a carbohydrate or disqualifying rhamnose and DNA deoxyribose.`,
    crossRefs: ['bio-02', 'bio-26'],
    isHighYield: true,
  },
  {
    id: 'bio-02',
    chapterId: 19,
    moduleId: 1,
    category: 'Reducing Sugar Rule',
    title: String.raw`Hydrolysis Classification (Mono/Oligo/Poly) & Free Hemiacetal Reducing Gate`,
    latex: String.raw`\text{Reducing Sugar} \iff \text{Free }-\mathrm{CHO}\text{ or }\alpha\text{-OH ketone (hemiacetal/hemiketal)} \xrightarrow{\text{Tollens' / Fehling's}} \mathrm{Ag\downarrow\ /\ Cu_2O\downarrow}`,
    description:
      String.raw`Carbohydrates sort by hydrolysis yield into Monosaccharides ($1$ unit, ~20 natural), Oligosaccharides ($2-10$ units on hydrolysis, notably disaccharides), and Polysaccharides ($>10$ to thousands of units; non-sugars lacking sweet taste). Every sugar possessing an unlocked anomeric hemiacetal/hemiketal reduces Tollens' and Fehling's solutions cleanly.`,
    variables: [
      { symbol: String.raw`\text{Monosaccharides}`, meaning: String.raw`Aldoses (glucose, galactose, ribose) and ketoses (fructose): ALL common monosaccharides are reducing`, unit: String.raw`1\text{ unit}` },
      { symbol: String.raw`\text{Disaccharides}`, meaning: String.raw`Maltose ($\alpha$-1,4) & Lactose ($\beta$-1,4) are REDUCING; Sucrose ($\alpha$-C1 to $\beta$-C2) is NON-REDUCING!`, unit: String.raw`2\text{ units}` },
      { symbol: String.raw`\text{Polysaccharides}`, meaning: String.raw`Starch, Cellulose, Glycogen: tasteless, non-reducing polymers (only 1 negligible terminal end per chain)`, unit: String.raw`\gg 10\text{ units}` },
    ],
    validity: [
      String.raw`Alkyl glycosides such as methyl $\alpha$-D-glucopyranoside acetalise the C-1 $\mathrm{-OH}$, immediately extinguishing both Tollens' reduction AND mutarotation.`,
    ],
    examApplication:
      String.raw`Rapid classification screening of glucose, fructose, sucrose, maltose, lactose, starch, and methyl glucoside as reducing vs non-reducing.`,
    iiserTips:
      String.raw`In any NCERT multiple-choice reducing-sugar list, check ONLY TWO non-reducing suspects first: Sucrose (both anomeric C-1/C-2 locked) and Methyl glycosides / Polysaccharides!`,
    commonTrap:
      String.raw`Grouping fructose with sucrose as non-reducing, OR labeling maltose and lactose non-reducing disaccharides.`,
    crossRefs: ['bio-01', 'bio-06', 'bio-07', 'bio-08'],
    isHighYield: true,
  },
  {
    id: 'bio-03',
    chapterId: 19,
    moduleId: 1,
    category: 'Glucose Open-Chain Proofs',
    title: String.raw`Five Classical Chemical Proofs of D-Glucose Open-Chain Architecture`,
    latex: String.raw`\text{Glucose}\;\mathrm{(C_6H_{12}O_6)} \begin{cases} \xrightarrow{\mathrm{HI / red\ P,\ \Delta}} \mathrm{CH_3-(CH_2)_4-CH_3}\;\;(6\text{ linear C}) \\ \xrightarrow{\mathrm{Br_2 / H_2O\ (mild)}} \text{Gluconic acid }\mathrm{(C1\ CHO \to COOH)} \\ \xrightarrow{\mathrm{conc.\ HNO_3\ (strong)}} \text{Saccharic acid }\mathrm{(C1 + C6 \to COOH)} \\ \xrightarrow{\mathrm{5\,Ac_2O}} \text{Glucose pentaacetate }\mathrm{(5\ distinct -OH)} \end{cases}`,
    description:
      String.raw`Prolonged heating with HI gives hexane confirming 6 continuous carbons; $\mathrm{NH_2OH}$ oxime and $\mathrm{HCN}$ cyanohydrin prove one $\mathrm{C=O}$; mild bromine water stops at monocarboxylic gluconic acid proving C-1 is an aldehyde; strong conc. $\mathrm{HNO_3}$ oxidises both ends into dicarboxylic saccharic acid confirming a C-6 primary alcohol; $\mathrm{Ac_2O}$ forms stable pentaacetate confirming 5 distinct hydroxyl groups.`,
    variables: [
      { symbol: String.raw`\mathrm{Br_2 / H_2O}`, meaning: String.raw`Selective mild oxidant: oxidises $\mathrm{-CHO \to -COOH}$ leaving C-6 $\mathrm{-CH_2OH}$ untouched`, unit: String.raw`\text{Gluconic acid}` },
      { symbol: String.raw`\mathrm{conc.\ HNO_3}`, meaning: String.raw`Strong oxidant: oxidises BOTH glucose AND gluconic acid into dicarboxylic saccharic acid`, unit: String.raw`\text{Saccharic acid}` },
      { symbol: String.raw`\mathrm{NH_2OH\ /\ HCN}`, meaning: String.raw`Yields glucose oxime and glucose cyanohydrin verifying carbonyl reactivity`, unit: String.raw`\text{C=O confirmation}` },
    ],
    validity: [
      String.raw`Notice that having 5 stable $\mathrm{-OH}$ groups without spontaneous dehydration requires them to sit on 5 DIFFERENT carbon atoms (C-2, C-3, C-4, C-5, C-6 or anomeric C-1 in ring).`,
    ],
    examApplication:
      String.raw`Matching each of the 5 NCERT reagents (HI, HCN/NH2OH, Br2/H2O, conc. HNO3, Ac2O) to the exact structural feature deduced.`,
    iiserTips:
      String.raw`Contrast oxidants carefully: Mild $\mathrm{Br_2/H_2O}$ stops at monoacid Gluconic (proves 1 CHO); Strong $\mathrm{HNO_3}$ produces diacid Saccharic (proves terminal $1^\circ$ $\mathrm{-CH_2OH}$ at C-6)!`,
    commonTrap:
      String.raw`Writing saccharic acid for $\mathrm{Br_2/H_2O}$ or claiming $\mathrm{HI/P}$ gives 2-iodohexane only instead of full reduction to $n$-hexane.`,
    crossRefs: ['bio-04', 'bio-05'],
    isHighYield: true,
  },
  {
    id: 'bio-04',
    chapterId: 19,
    moduleId: 1,
    category: 'Cyclic Hemiacetal Proof',
    title: String.raw`Three Failures Proving the Closed 6-Membered Pyranose Hemiacetal Ring`,
    latex: String.raw`\text{D-Glucose}\;(<0.02\%\text{ open}) \begin{cases} +\ \text{Schiff's reagent} \longrightarrow \text{No pink colour!} \\ +\ \mathrm{NaHSO_3} \longrightarrow \text{No crystalline adduct!} \\ \text{Pentaacetate} + \mathrm{NH_2OH} \longrightarrow \text{NO oxime reaction!} \end{cases}`,
    description:
      String.raw`Despite showing aldehyde behaviour with Tollens', $\mathrm{Br_2/H_2O}$, and $\mathrm{NH_2OH}$ on free glucose, C-5 $\mathrm{-OH}$ stays intramolecularly cyclised onto C-1 $\mathrm{-CHO}$ as a 6-membered cyclic hemiacetal (pyranose). Hence free glucose fails weak electrophile-trap tests (Schiff and $\mathrm{NaHSO_3}$), and once all 5 OH groups are capped as glucose pentaacetate, the ring cannot open at all to meet $\mathrm{NH_2OH}$.`,
    variables: [
      { symbol: String.raw`\text{Pentaacetate lock}`, meaning: String.raw`C-1 $\mathrm{-OAc}$ acetal bond lacks acidic H, halting equilibrium ring-opening completely`, unit: String.raw`\text{Fails }\mathrm{NH_2OH}` },
      { symbol: String.raw`\text{Pyranose Name}`, meaning: String.raw`6-membered oxygen-containing ring named by analogy with heterocyclic pyran`, unit: String.raw`6\text{-ring}` },
    ],
    validity: [
      String.raw`Why does free glucose react with $\mathrm{NH_2OH}$ even at $<0.02\%$ open aldehyde? Because Le Chatelier continuously drains the tiny equilibrium open form forward as oxime forms -- whereas pentaacetate freezes equilibrium completely closed!`,
    ],
    examApplication:
      String.raw`Classic 2-mark/IAT reasoning: Why does glucose pentaacetate NOT react with hydroxylamine ($\mathrm{NH_2OH}$)?`,
    iiserTips:
      String.raw`Memorise ALL THREE cyclic ring proofs: Fails Schiff, fails $\mathrm{NaHSO_3}$, and Pentaacetate fails $\mathrm{NH_2OH}$ (proving zero free $\mathrm{-CHO}$)!`,
    commonTrap:
      String.raw`Claiming glucose pentaacetate gives a positive oxime test with $\mathrm{NH_2OH}$ or forms an adduct with $\mathrm{NaHSO_3}$.`,
    crossRefs: ['bio-03', 'bio-05'],
    isHighYield: true,
  },
  {
    id: 'bio-05',
    chapterId: 19,
    moduleId: 1,
    category: 'Anomers & Mutarotation',
    title: String.raw`D/L Config vs $(+)/(-)$ Sign, $\alpha/\beta$-Glucopyranose Anomers & Mutarotation ($+52.5^\circ$)`,
    latex: String.raw`\alpha\text{-D-(+)-Glc}\;(+112^\circ,\;36\%,\;\text{mp }419\text{ K}) \xrightleftharpoons[\mathrm{H_2O}]{\text{Mutarotation}} \text{Eq. Mix}\;(+52.5^\circ) \xrightleftharpoons[\mathrm{H_2O}]{\text{Mutarotation}} \beta\text{-D-(+)-Glc}\;(+19^\circ,\;64\%,\;\text{mp }423\text{ K})`,
    description:
      String.raw`D/L tracks the configuration of the lowest asymmetric carbon (C-5 $\mathrm{-OH}$ right in Fischer projection relative to D-(+)-glyceraldehyde), wholly unrelated to optical rotation sign $(+)/(-)$. Cyclisation splits C-1 into two diastereomeric anomers -- $\alpha$ ($+112^\circ$, $36\%$) and $\beta$ ($+19^\circ$, $64\%$, all-equatorial chair!) -- whose aqueous rotations drift to equilibrium $+52.5^\circ$.`,
    variables: [
      { symbol: String.raw`x_\alpha,\ x_\beta`, meaning: String.raw`Equilibrium aqueous split: $0.36(+112^\circ) + 0.64(+19^\circ) = 40.32 + 12.16 \approx +52.5^\circ$`, unit: String.raw`36\% : 64\%` },
      { symbol: String.raw`\text{Anomer vs Epimer}`, meaning: String.raw`Anomers ($\alpha/\beta$) differ solely at C-1 hemiacetal; D-Glucose vs D-Mannose = C-2 epimers; vs D-Galactose = C-4 epimers`, unit: String.raw`\text{Diastereomers}` },
    ],
    validity: [
      String.raw`Non-reducing glycosides (such as methyl $\alpha$-D-glucoside) lock C-1 chemically and NEVER undergo mutarotation in neutral water.`,
    ],
    examApplication:
      String.raw`Computing exact $\alpha:\beta$ equilibrium mole fraction ($x_\beta = \frac{112 - 52.5}{112 - 19} = 64\%$) from specific rotation and identifying C-1 anomers correctly.`,
    iiserTips:
      String.raw`Lock all three NCERT numbers: $\alpha = +112^\circ$ ($36\%$, mp $419\text{ K}$), $\beta = +19^\circ$ ($64\%$, mp $423\text{ K}$), equilibrium = $+52.5^\circ$! Notice $\beta$ dominates because C-1 $\mathrm{-OH}$ sits equatorial!`,
    commonTrap:
      String.raw`Saying $\alpha$- and $\beta$-D-glucose are enantiomers (mirror images!), or claiming D means dextrorotatory ($+$).`,
    crossRefs: ['bio-04', 'bio-06', 'bio-07'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: FRUCTOSE, DISACCHARIDES & POLYSACCHARIDES
  // =====================================================================
  {
    id: 'bio-06',
    chapterId: 19,
    moduleId: 2,
    category: 'Fructose & Enediol',
    title: String.raw`D-(-)-Fructose Furanose Ring ($-92.4^\circ$) & Alkaline Enediol Reducing Power`,
    latex: String.raw`\text{D-}(-)\text{-Fructose}\;(\text{C-2 Ketose},\;-92.4^\circ) \xrightleftharpoons[\text{1,2-Enediol}]{\mathrm{OH^-}\text{ (Tollens'/Fehling's)}} \text{D-(+)-Glucose} + \text{D-Mannose}\;\;(\text{Reducing!})`,
    description:
      String.raw`Fructose is a natural ketohexose (ketone at C-2) carrying D-configuration at C-5 despite rotating plane-polarised light strongly left ($-92.4^\circ$). Cyclisation of C-5 $\mathrm{-OH}$ onto C-2 forms a 5-membered fructofuranose ring. Though ketoses fail acidic/neutral oxidants, basic Tollens'/Fehling's induces Lobry de Bruyn--van Ekenstein 1,2-enediol tautomerisation into reducing aldoses.`,
    variables: [
      { symbol: String.raw`\text{Same Osazone Trio}`, meaning: String.raw`D-Glucose, D-Mannose, and D-Fructose share identical C-3, C-4, C-5 stereocentres $\implies$ form identical crystalline osazones ($\mathrm{3\,PhNHNH_2}$)!`, unit: String.raw`\text{Identical C3-C5}` },
      { symbol: String.raw`\text{Furanose Link}`, meaning: String.raw`Five-membered oxygen ring analog of furan (C-2 hemiketal bridged via O to C-5)`, unit: String.raw`5\text{-ring}` },
    ],
    validity: [
      String.raw`Mild bromine water ($\mathrm{Br_2/H_2O}$, acidic/neutral) oxidises glucose cleanly to gluconic acid yet leaves ketose fructose untouched -- cleanest reagent to separate aldose vs ketose!`,
    ],
    examApplication:
      String.raw`Explaining why laevorotatory D-(-)-fructose passes Tollens'/Fehling's tests yet fails $\mathrm{Br_2/H_2O}$, and identifying the Glucose/Mannose/Fructose identical-osazone trio.`,
    iiserTips:
      String.raw`Notice two classic proofs in one molecule: D-(-)-fructose breaks the "D = +" myth ($-92.4^\circ$) AND breaks the "ketones fail Tollens" rule (alkaline enediol)!`,
    commonTrap:
      String.raw`Ticking D-fructose as non-reducing because it is a ketohexose, or oxidising it with neutral $\mathrm{Br_2/H_2O}$.`,
    crossRefs: ['bio-02', 'bio-05', 'bio-07'],
    isHighYield: true,
  },
  {
    id: 'bio-07',
    chapterId: 19,
    moduleId: 2,
    category: 'Sucrose & Invert Sugar',
    title: String.raw`Sucrose ($\alpha$-C1 to $\beta$-C2 Non-Reducing Lock) & Invert Sugar Optical Flip ($+66.5^\circ \to -20^\circ$)`,
    latex: String.raw`\text{Sucrose}\;(+66.5^\circ,\;\text{Non-Reducing}) + \mathrm{H_2O} \xrightarrow{\mathrm{H^+}\text{ or }\text{Invertase}} \mathrm{D\text{-}(+)\text{-Glc}}\;(+52.5^\circ) + \mathrm{D\text{-}(-)\text{-Fru}}\;(-92.4^\circ) \implies \text{Net } -20^\circ`,
    description:
      String.raw`Sucrose welds the reducing anomeric C-1 of $\alpha$-D-glucopyranose directly through glycosidic oxygen to the reducing anomeric C-2 of $\beta$-D-fructofuranose. Lacking any free hemiacetal/hemiketal, sucrose stays strictly non-reducing and shows zero mutarotation. Hydrolysis unmasks dextrorotatory glucose ($+52.5^\circ$) and stronger laevorotatory fructose ($-92.4^\circ$), flipping rotation from $+66.5^\circ$ to $-20^\circ$ (invert sugar).`,
    variables: [
      { symbol: String.raw`\mathrm{C1}(\alpha)\text{--O--}\mathrm{C2}(\beta)`, meaning: String.raw`Both anomeric carbons locked simultaneously $\implies$ fails Tollens', Fehling's, osazone & mutarotation`, unit: String.raw`\text{Non-reducing}` },
      { symbol: String.raw`\text{Invert Flip}`, meaning: String.raw`Dextro sucrose ($+66.5^\circ$) averages to laevo invert sugar: $(+52.5 - 92.4)/2 = -19.95^\circ \approx -20^\circ$`, unit: String.raw`+66.5^\circ \to -20^\circ` },
    ],
    validity: [
      String.raw`After acid hydrolysis of sucrose, the resulting glucose + fructose invert-sugar solution reduces Tollens' and Fehling's vigorously!`,
    ],
    examApplication:
      String.raw`Identifying sucrose as the sole non-reducing disaccharide among common NCERT sugars and computing the optical inversion sign flip.`,
    iiserTips:
      String.raw`Remember BOTH components of sucrose invertase hydrolysis: $\alpha$-D-Glucose ($+52.5^\circ$) + $\beta$-D-Fructose ($-92.4^\circ$) $\implies$ net $-20^\circ$ laevorotatory invert sugar!`,
    commonTrap:
      String.raw`Listing $\alpha$-1,4 linkage for sucrose or saying sucrose hydrolysis reverses rotation from $-$ to $+$.`,
    crossRefs: ['bio-02', 'bio-06', 'bio-08'],
    isHighYield: true,
  },
  {
    id: 'bio-08',
    chapterId: 19,
    moduleId: 2,
    category: 'Maltose vs Lactose',
    title: String.raw`Maltose ($\alpha$-1,4 Glc--Glc) & Lactose ($\beta$-1,4 Gal--Glc): Reducing Disaccharides`,
    latex: String.raw`\text{Maltose}:\;\alpha\text{-D-Glc}(\text{C1}) \xrightarrow{\alpha\text{-1,4}} \alpha\text{-D-Glc}(\text{C4, free C1});\qquad \text{Lactose}:\;\beta\text{-D-Gal}(\text{C1}) \xrightarrow{\beta\text{-1,4}} \beta\text{-D-Glc}(\text{C4, free C1})`,
    description:
      String.raw`In both maltose (malt sugar) and lactose (milk sugar), only ONE anomeric C-1 enters the glycosidic bond (onto C-4 of the partner hexose), leaving the second sugar unit carrying a free C-1 hemiacetal. Consequently, BOTH maltose and lactose undergo mutarotation, form osazones, and cleanly reduce Tollens' & Fehling's solutions.`,
    variables: [
      { symbol: String.raw`\text{Maltose } \xrightarrow{\text{Maltase}}`, meaning: String.raw`Splits cleanly into 2 equivalents of $\alpha$-D-(+)-Glucose ($\alpha$-1,4 glycosidic bond)`, unit: String.raw`2\;\mathrm{Glc}` },
      { symbol: String.raw`\text{Lactose } \xrightarrow{\text{Lactase}}`, meaning: String.raw`Splits into $\beta$-D-Galactose (C-1 locked!) + $\beta$-D-Glucose (free C-1 hemiacetal!)`, unit: String.raw`\mathrm{Gal + Glc}` },
    ],
    validity: [
      String.raw`In lactose, galactose occupies the non-reducing C-1 position while GLUCOSE carries the free reducing hemiacetal C-1 (so C-4 epimer galactose cannot mutarotate freely in intact lactose).`,
    ],
    examApplication:
      String.raw`Spotting hydrolysis products, bond stereochemistry ($\alpha$-1,4 vs $\beta$-1,4), and which sugar unit retains the free hemiacetal carbon in lactose.`,
    iiserTips:
      String.raw`Compare all 3 disaccharides side-by-side: Sucrose ($\alpha$-C1 to $\beta$-C2, NO), Maltose ($\alpha$-1,4 Glc-Glc, YES), Lactose ($\beta$-1,4 Gal-Glc, YES)!`,
    commonTrap:
      String.raw`Reversing lactose's bond so galactose holds the free C-1 instead of glucose, or marking lactose non-reducing.`,
    crossRefs: ['bio-02', 'bio-07', 'bio-09'],
    isHighYield: true,
  },
  {
    id: 'bio-09',
    chapterId: 19,
    moduleId: 2,
    category: 'Starch & Glycogen',
    title: String.raw`Starch Split: Amylose ($15\text{--}20\%$, Soluble, $\mathrm{I_2}$ Blue) vs Amylopectin ($80\text{--}85\%$, Branched) & Glycogen`,
    latex: String.raw`\text{Starch } (\alpha\text{-D-Glc}) = \underbrace{15\text{--}20\%\text{ Amylose}}_{\text{Soluble, linear }\alpha\text{-1,4 (I}_2\text{ blue)}} + \underbrace{80\text{--}85\%\text{ Amylopectin}}_{\text{Insoluble, }\alpha\text{-1,4 + }\alpha\text{-1,6 (25--30 units)}}`,
    description:
      String.raw`Plant storage starch blends two $\alpha$-D-glucose polymers: water-soluble linear $\alpha$-1,4 amylose (whose helical coils trap polyiodide chains producing a classic deep blue colour) and water-insoluble branched amylopectin containing $\alpha$-1,4 backbones plus $\alpha$-1,6 branches every 25-30 glucose units. Animal starch (glycogen) uses identical $\alpha$-1,4 / $\alpha$-1,6 links with much denser branching.`,
    variables: [
      { symbol: String.raw`\text{Amylose }(15\text{--}20\%)`, meaning: String.raw`Linear long unbranched chain of 200-1000 $\alpha$-D-(+)-glucose units; dissolves in hot water`, unit: String.raw`\mathrm{I_2}\text{ Blue / Soluble}` },
      { symbol: String.raw`\text{Amylopectin }(80\text{--}85\%)`, meaning: String.raw`Insoluble branched $\alpha$-1,4 / $\alpha$-1,6 architecture forming bulk starch granules`, unit: String.raw`\text{Insoluble}` },
      { symbol: String.raw`\text{Glycogen}`, meaning: String.raw`Animal liver, muscle & brain reserve; hyper-branched every ~8-12 residues for rapid hydrolysis`, unit: String.raw`\text{Animal starch}` },
    ],
    validity: [
      String.raw`Starch, glycogen, and cellulose all act clinically as non-reducing carbohydrates (yielding glucose exclusively on complete acid hydrolysis).`,
    ],
    examApplication:
      String.raw`Contrasting amylose vs amylopectin water solubility, composition percentages ($15-20\%$ vs $80-85\%$), and $\alpha$-1,4 vs $\alpha$-1,6 branching geometry.`,
    iiserTips:
      String.raw`Memory cue: Amylose is shorter name $\implies$ smaller share ($15-20\%$), linear ($\alpha$-1,4), water-soluble, blue iodine helix; Amylopectin is larger share ($80-85\%$), insoluble, $\alpha$-1,6 branched!`,
    commonTrap:
      String.raw`Calling amylopectin water-soluble or thinking amylose contains $\alpha$-1,6 crosslinks.`,
    crossRefs: ['bio-08', 'bio-10'],
    isHighYield: true,
  },
  {
    id: 'bio-10',
    chapterId: 19,
    moduleId: 2,
    category: 'Cellulose Structure',
    title: String.raw`Cellulose ($\beta$-1,4 Linear $\beta$-D-Glucose Polymer) vs Human Digestibility`,
    latex: String.raw`n\;\beta\text{-D-(+)-Glucose} \xrightarrow{-(n-1)\,\mathrm{H_2O}} \text{Cellulose}\;\;(\text{Linear }\beta\text{-1,4 glycosidic sheets;\ Human }\alpha\text{-amylase inert!})`,
    description:
      String.raw`Cellulose is the single most abundant organic biomolecule in the plant kingdom, forming rigid cell walls from strictly linear unbranched chains of $\beta$-D-(+)-glucose joined by $\beta$-1,4 glycosidic bonds. Strong inter-chain H-bonding packs adjacent flat ribbons into tough insoluble fibres impervious to human $\alpha$-amylase enzymes (only ruminants harbour cellulase microbes).`,
    variables: [
      { symbol: String.raw`\beta\text{-1,4 Geometry}`, meaning: String.raw`Flips every alternate glucose ring $180^\circ$ producing stretched linear ribbons vs $\alpha$-1,4's helical coil`, unit: String.raw`\text{Linear sheet}` },
      { symbol: String.raw`\text{Monomer Check}`, meaning: String.raw`Complete acid hydrolysis of cellulose gives $\beta$-D-glucose ($\alpha$-D-glucose from starch/glycogen)`, unit: String.raw`\beta\text{-D-Glucose}` },
    ],
    validity: [
      String.raw`Note that cotton fibres are nearly pure cellulose (~90%), and cellulose nitrate/acetate remain industrial semisynthetic derivatives.`,
    ],
    examApplication:
      String.raw`Explaining why humans digest potato starch yet cannot digest grass/paper cellulose despite identical $\mathrm{C_6H_{10}O_5}$ empirical formulas.`,
    iiserTips:
      String.raw`Three-polymer summary lock: Amylose ($\alpha$-1,4 coil), Amylopectin/Glycogen ($\alpha$-1,4 + $\alpha$-1,6 branch), Cellulose ($\beta$-1,4 sheet, indigestible!).`,
    commonTrap:
      String.raw`Reporting $\alpha$-D-glucose as cellulose's monomer or listing $\beta$-1,6 branching in cellulose.`,
    crossRefs: ['bio-08', 'bio-09'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 3: AMINO ACIDS, ESSENTIAL LIST, ZWITTERIONS & pI
  // =====================================================================
  {
    id: 'bio-11',
    chapterId: 19,
    moduleId: 3,
    category: 'Amino Acid Classification',
    title: String.raw`Neutral, Acidic & Basic $\alpha$-Amino Acids + 10 Essential Amino Acids`,
    latex: String.raw`\mathrm{R-CH(NH_2)-COOH}:\quad \text{Acidic}\;(\mathrm{Asp, Glu}) \;\;|\;\; \text{Basic}\;(\mathrm{Lys, Arg, His}) \;\;|\;\; 10\text{ Essential: PVT TIM HALL}`,
    description:
      String.raw`Natural proteins hydrolyse cleanly to $\alpha$-amino acids classified by $-\mathrm{NH_2}$ vs $-\mathrm{COOH}$ balance into Neutral ($1:1$: Gly, Ala, Val), Acidic (extra $-\mathrm{COOH}$: Aspartic & Glutamic acid), and Basic (extra amine/guanidine/imidazole: Lysine, Arginine, Histidine). Ten Essential amino acids cannot be synthesised endogenously and must be ingested in diet.`,
    variables: [
      { symbol: String.raw`\text{PVT TIM HALL}`, meaning: String.raw`Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys -- exact 10 dietary essential amino acids in NCERT`, unit: String.raw`10\text{ Essential}` },
      { symbol: String.raw`\text{Selenocysteine/Proline}`, meaning: String.raw`Proline is a secondary cyclic $\alpha$-imino acid ($\mathrm{-NH-}$ inside pyrrolidine ring); cysteine/methionine carry S`, unit: String.raw`\text{Special chains}` },
    ],
    validity: [
      String.raw`Carefully distinguish: Glutamic acid & Aspartic acid are BOTH non-essential acidic amino acids, whereas ALL three classic basic amino acids (Lysine, Arginine, Histidine) belong to the 10 dietary essential list!`,
    ],
    examApplication:
      String.raw`Sorting mixed MCQ options to spot which amino acid is basic/acidic or which list holds strictly essential vs non-essential residues.`,
    iiserTips:
      String.raw`All 3 NCERT Basic amino acids (Lys, Arg, His) are essential ("HAL" in PVT TIM HALL!), while Gly, Ala, Glu, Asp, Tyr, Ser, Cys are non-essential!`,
    commonTrap:
      String.raw`Listing Alanine, Glycine, or Glutamic acid among the 10 dietary essential amino acids, or classifying Lysine as neutral.`,
    crossRefs: ['bio-12', 'bio-14', 'bio-16'],
    isHighYield: true,
  },
  {
    id: 'bio-12',
    chapterId: 19,
    moduleId: 3,
    category: 'Amino Acid Chirality',
    title: String.raw`Stereochemistry Invariant: Glycine Achiral Exception vs $19$ Natural L-Series Acids`,
    latex: String.raw`\text{Glycine}:\;\mathrm{H_2N-CH_2-COOH}\;\;(\text{Achiral!})\qquad\text{vs}\qquad 19\text{ Natural Amino Acids}:\;\mathbf{\text{L-Configuration}}\;\;(-\mathrm{NH_2}\text{ left in Fischer})`,
    description:
      String.raw`Nineteen of the 20 standard proteinogenic amino acids carry four distinct groups around the alpha-carbon and share the uniform L-configuration ($-\mathrm{NH_2}$ written on the LEFT in standard Fischer convention, matching L-glyceraldehyde). Glycine ($\mathrm{R = H}$) has two identical H atoms on $\alpha$-C, making it the ONLY achiral, optically inactive protein amino acid.`,
    variables: [
      { symbol: String.raw`\text{Cysteine (R)-CIP Trap}`, meaning: String.raw`L-Cysteine holds L-configuration sterically yet reads $(R)$ under CIP rules due to sulfur's high atomic priority`, unit: String.raw`\text{L-Series } (R)` },
      { symbol: String.raw`\text{Two chiral centres}`, meaning: String.raw`Isoleucine and Threonine hold TWO chiral centres (total 4 stereoisomers), yet biology selects one L-isomer`, unit: String.raw`2\text{ Chiral C}` },
    ],
    validity: [
      String.raw`Synthetic Strecker reaction on ethanal or formaldehyde always yields racemic ($d,l$) mixtures when chiral, whereas Glycine gives an optically inactive single compound directly.`,
    ],
    examApplication:
      String.raw`Single-option elimination questions asking which amino acid shows zero optical activity or which absolute L/D family dominates human proteins.`,
    iiserTips:
      String.raw`Two words beat 90% of chirality traps in biomolecules: Sugars are D-series; Protein amino acids are L-series (except achiral Glycine)!`,
    commonTrap:
      String.raw`Counting 20 optically active protein amino acids instead of 19 (forgetting Glycine is achiral!), or picking D-amino acids for mammalian proteins.`,
    crossRefs: ['bio-05', 'bio-11', 'bio-13'],
    isHighYield: true,
  },
  {
    id: 'bio-13',
    chapterId: 19,
    moduleId: 3,
    category: 'Zwitterion Salt',
    title: String.raw`Dipolar Zwitterion Equilibrium ($\mathrm{^+H_3N-CHR-COO^-}$): High mp, Solubility & Amphotericity`,
    latex: String.raw`\underset{\text{Cation (low pH)}}{\mathrm{^+H_3N-CHR-COOH}} \xrightleftharpoons[\mathrm{H^+}]{\mathrm{OH^-}} \underset{\text{Dipolar Zwitterion (neutral)}}{\mathrm{^+H_3N-CHR-COO^-}} \xrightleftharpoons[\mathrm{H^+}]{\mathrm{OH^-}} \underset{\text{Anion (high pH)}}{\mathrm{H_2N-CHR-COO^-}}`,
    description:
      String.raw`In crystalline solids and neutral water, carboxylic acid transfers a proton internally onto the basic amine group producing a dipolar internal salt (zwitterion) carrying simultaneous $+1$ and $-1$ charges. Strong electrostatic lattice forces give amino acids surprisingly high melting points (often decomposing before melting), water solubility, non-volatility, and amphoteric reactivity with both acids and bases.`,
    variables: [
      { symbol: String.raw`\mathrm{-NH_3^+\ \text{acid role}}`, meaning: String.raw`Donates $\mathrm{H^+}$ to strong bases like $\mathrm{NaOH}$, shifting left to soluble anion`, unit: String.raw`\mathrm{p}K_{a2} \approx 9\text{--}10` },
      { symbol: String.raw`\mathrm{-COO^-\ \text{base role}}`, meaning: String.raw`Accepts $\mathrm{H^+}$ from strong acids like $\mathrm{HCl}$, shifting to ammonium cation`, unit: String.raw`\mathrm{p}K_{a1} \approx 2` },
    ],
    validity: [
      String.raw`Careful: In a zwitterion titration, adding alkali ($\mathrm{OH^-}$) deprotonates $\mathrm{-NH_3^+}$ (NOT $\mathrm{-COOH}$, which is already $\mathrm{-COO^-}$!); adding $\mathrm{H^+}$ protonates $\mathrm{-COO^-}$ back into $\mathrm{-COOH}$!`,
    ],
    examApplication:
      String.raw`Justifying why glycine melts at ~$290^\circ\mathrm{C}$ (decomposition) with higher water solubility than chloroacetic acid or propylamine, and matching Ch 18 Sulfanilic acid.`,
    iiserTips:
      String.raw`Memorise the two classic NCERT organic zwitterions side by side: $\alpha$-Amino acids ($\mathrm{^+H_3N-CHR-COO^-}$) and Ch 18 Sulfanilic acid ($\mathrm{^+H_3N-C_6H_4-SO_3^-}$)!`,
    commonTrap:
      String.raw`Saying adding $\mathrm{NaOH}$ to glycine removes $\mathrm{H^+}$ from $\mathrm{-COOH}$, or claiming neutral solid glycine exists primarily uncharged ($\mathrm{H_2N-CH_2-COOH}$).`,
    crossRefs: ['bio-12', 'bio-14', 'bio-15'],
    isHighYield: true,
  },
  {
    id: 'bio-14',
    chapterId: 19,
    moduleId: 3,
    category: 'Isoelectric Point pI',
    title: String.raw`Exact Isoelectric Point ($\mathrm{pI}$) Formula for Neutral, Acidic & Basic Amino Acids`,
    latex: String.raw`\mathrm{pI}_{\text{neutral}} = \frac{\mathrm{p}K_{a1}+\mathrm{p}K_{a2}}{2};\qquad \mathrm{pI}_{\text{acidic}} = \frac{\mathrm{p}K_{a1}+\mathrm{p}K_R}{2};\qquad \mathrm{pI}_{\text{basic}} = \frac{\mathrm{p}K_R+\mathrm{p}K_{a2}}{2}`,
    description:
      String.raw`The isoelectric point ($\mathrm{pI}$) is the exact solution pH at which the amino acid bears zero average net electric charge and exhibits minimum water solubility. Compute $\mathrm{pI}$ by averaging strictly the TWO $\mathrm{p}K_a$ values straddling the zero-charge neutral zwitterion: lower pair ($\mathrm{p}K_{a1}, \mathrm{p}K_R$) for acidic residues; upper pair ($\mathrm{p}K_{a2}, \mathrm{p}K_R$) for basic residues.`,
    variables: [
      { symbol: String.raw`\text{Glycine }\mathrm{pI}`, meaning: String.raw`Neutral ($\mathrm{p}K_{a1}=2.34, \mathrm{p}K_{a2}=9.60$) $\implies \mathrm{pI} = (2.34 + 9.60)/2 = 5.97$`, unit: String.raw`5.97` },
      { symbol: String.raw`\text{Glutamic Acid }\mathrm{pI}`, meaning: String.raw`Acidic ($\mathrm{p}K_{a1}=2.19, \mathrm{p}K_R=4.25, \mathrm{p}K_{a2}=9.67$) $\implies (2.19+4.25)/2 = 3.22$`, unit: String.raw`3.22` },
      { symbol: String.raw`\text{Lysine }\mathrm{pI}`, meaning: String.raw`Basic ($\mathrm{p}K_{a1}=2.18, \mathrm{p}K_{a2}=8.95, \mathrm{p}K_R=10.53$) $\implies (8.95+10.53)/2 = 9.74$`, unit: String.raw`9.74` },
    ],
    validity: [
      String.raw`Note that Histidine (imidazole $\mathrm{p}K_R = 6.0$, $\mathrm{p}K_{a2} = 9.17$) gives $\mathrm{pI} = (6.0 + 9.17)/2 = 7.59$, cleanly above 7.`,
    ],
    examApplication:
      String.raw`Numerical IISER IAT / JEE questions providing three $\mathrm{p}K_a$ constants for Asp, Glu, His, or Lys and asking the exact isoelectric point.`,
    iiserTips:
      String.raw`Never divide three numbers by 3! Write the $+1 \to 0 \to -1 \to -2$ (or $+2 \to +1 \to 0 \to -1$) ladder quickly and average ONLY the two transitions flanking state "0"!`,
    commonTrap:
      String.raw`Computing $(\mathrm{p}K_{a1}+\mathrm{p}K_{a2}+\mathrm{p}K_R)/3$, or averaging $\mathrm{p}K_{a1}+\mathrm{p}K_{a2}$ while ignoring an ionisable $\mathrm{p}K_R$ side chain.`,
    crossRefs: ['bio-11', 'bio-13', 'bio-15'],
    isHighYield: true,
  },
  {
    id: 'bio-15',
    chapterId: 19,
    moduleId: 3,
    category: 'Electrophoresis Drift',
    title: String.raw`Electrophoretic Migration Rule Around $\mathrm{pI}$ ($\mathrm{pH < pI}$ Cathode vs $\mathrm{pH > pI}$ Anode)`,
    latex: String.raw`\mathrm{pH < pI} \implies +\text{ Cation} \longrightarrow \text{Cathode}\;(-);\qquad \mathrm{pH = pI} \implies \text{Zero drift};\qquad \mathrm{pH > pI} \implies -\text{ Anion} \longrightarrow \text{Anode}\;(+)`,
    description:
      String.raw`At any ambient buffer $\mathrm{pH}$ more acidic than $\mathrm{pI}$, excess protons push the amino acid into a net positively charged cation migrating toward the negative cathode; above $\mathrm{pI}$, base deprotonates the molecule into a net anion migrating toward the positive anode. Mixing Glu ($\mathrm{pI}\ 3.22$), Gly ($\mathrm{pI}\ 5.97$), and Lys ($\mathrm{pI}\ 9.74$) at $\mathrm{pH}\ 6.0$ separates all three cleanly!`,
    variables: [
      { symbol: String.raw`\text{At Buffer }\mathrm{pH}\ 6.0`, meaning: String.raw`Glu ($\mathrm{pI}\ 3.2 < 6 \implies -$ Anode), Gly ($\mathrm{pI}\ 5.97 \approx 6 \implies$ stays centre!), Lys ($\mathrm{pI}\ 9.7 > 6 \implies +$ Cathode)`, unit: String.raw`3\text{-way split}` },
      { symbol: String.raw`\text{Solubility Minimum}`, meaning: String.raw`Neutral zero-charge state aggregates most easily: proteins/amino acids precipitate sharply at $\mathrm{pH = pI}$`, unit: String.raw`\text{Isoelectric ppt}` },
    ],
    validity: [
      String.raw`Remember the electrolytic sign convention here: an external DC voltage puts negative potential on the Cathode (attracting $+$ cations) and positive potential on the Anode (attracting $-$ anions).`,
    ],
    examApplication:
      String.raw`Classic paper-electrophoresis questions: Given $\mathrm{pH} = 6.0$, predict which direction Alanine ($\mathrm{pI}\ 6.0$), Glutamic acid ($3.2$), and Arginine ($10.8$) move.`,
    iiserTips:
      String.raw`Simple check: compare Buffer $\mathrm{pH}$ vs AA's $\mathrm{pI}$! Acidic bath ($\mathrm{pH < pI}$) = positive ion $\to$ Cathode! Alkaline bath ($\mathrm{pH > pI}$) = negative ion $\to$ Anode!`,
    commonTrap:
      String.raw`Swapping electrode directions (sending cations to the anode) or thinking Glu moves to cathode at neutral $\mathrm{pH}\ 6.0$.`,
    crossRefs: ['bio-13', 'bio-14'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 4: PEPTIDES, FIBROUS/GLOBULAR PROTEINS & DENATURATION
  // =====================================================================
  {
    id: 'bio-16',
    chapterId: 19,
    moduleId: 4,
    category: 'Peptide Linkage Math',
    title: String.raw`Planar Resonance Peptide Bond ($-\mathrm{CO-NH}-$) & $(k-1)$ Linkage Count Rule`,
    latex: String.raw`k\text{ }\alpha\text{-Amino acids} \xrightarrow{-(k-1)\,\mathrm{H_2O}} \underbrace{k\text{-Peptide containing }(k-1)\text{ planar }-\mathrm{CO-NH-}\text{ bonds}}_{\text{Dipeptide: }1\text{ bond; Tripeptide: }2\text{ bonds; Polypeptide } >100\text{ AA }\to\text{ Protein}}`,
    description:
      String.raw`Peptide condensation links the $\alpha$-$\mathrm{COOH}$ of one residue to the $\alpha$-$\mathrm{NH_2}$ of the next with release of $\mathrm{H_2O}$, creating an amide $-\mathrm{CO-NH}-$ bond whose $\mathrm{C-N}$ lone-pair delocalisation gives partial double-bond planarity. Any $k$-peptide contains $k$ amino-acid units bridged by $(k-1)$ peptide linkages; by convention proteins exceed $100$ residues ($M > 10,000\text{ u}$), with $51$-residue insulin as NCERT's famous exception.`,
    variables: [
      { symbol: String.raw`\text{Gly-Ala vs Ala-Gly}`, meaning: String.raw`Switching N-terminus vs C-terminus yields two DIFFERENT constitutional dipeptide isomers (each has 1 peptide bond!)`, unit: String.raw`2\text{ isomers}` },
      { symbol: String.raw`\text{Insulin }(51\text{ AA})`, meaning: String.raw`Holds 51 amino acids ($49$ peptide bonds across two chains + $3$ S-S bridges) yet classifies functionally as a protein`, unit: String.raw`\text{NCERT exception}` },
    ],
    validity: [
      String.raw`A cyclic $k$-peptide (head-to-tail ring closure) uses $k$ peptide bonds with $k$ water molecules lost, whereas a linear $k$-peptide uses $k-1$ bonds.`,
    ],
    examApplication:
      String.raw`Counting peptide bonds in a tripeptide/tetrapeptide, computing water mass lost during polypeptide synthesis, and finding isomer counts ($n^k$).`,
    iiserTips:
      String.raw`Exam naming check: "Tripeptide" means THREE amino acids (held by TWO peptide bonds), NOT three peptide bonds! Always subtract 1!`,
    commonTrap:
      String.raw`Counting 3 peptide bonds in a tripeptide or treating Gly-Ala and Ala-Gly as the same chemical compound.`,
    crossRefs: ['bio-11', 'bio-17', 'bio-18'],
    isHighYield: true,
  },
  {
    id: 'bio-17',
    chapterId: 19,
    moduleId: 4,
    category: 'Fibrous vs Globular',
    title: String.raw`Macroscopic Shape Split: Fibrous (Keratin, Myosin) vs Globular (Insulin, Albumin)`,
    latex: String.raw`\text{Fibrous Proteins}\;\;(\text{Parallel H/S--S sheets, water-insoluble})\quad\text{vs}\quad \text{Globular Proteins}\;\;(\text{Spherical folds, water-soluble})`,
    description:
      String.raw`Based on molecular shape, proteins split cleanly into two broad architectural families. Fibrous proteins arrange polypeptide chains side-by-side into extended ropes or sheets fastened by hydrogen and disulfide bonds, remaining completely water-insoluble (keratin in hair, wool, silk; myosin in muscle). Globular proteins fold chains tightly into compact spheroidal bundles soluble in water (insulin, egg albumins, enzymes).`,
    variables: [
      { symbol: String.raw`\text{Keratin \& Myosin}`, meaning: String.raw`Canonical NCERT fibrous proteins supplying hair/skin/nail durability and muscle contraction`, unit: String.raw`\text{Insoluble}` },
      { symbol: String.raw`\text{Insulin \& Albumin}`, meaning: String.raw`Canonical NCERT globular water-soluble proteins circulating in blood / egg white`, unit: String.raw`\text{Water-soluble}` },
    ],
    validity: [
      String.raw`Practically EVERY known biological enzyme belongs strictly to the water-soluble globular protein class.`,
    ],
    examApplication:
      String.raw`Matching protein pairs (Keratin/Myosin vs Insulin/Albumin/Enzymes) to solubility, chain arrangement, and structural class.`,
    iiserTips:
      String.raw`Short word association: Fibrous = Fibres (hair Keratin, muscle Myosin $\implies$ insoluble ropes); Globular = Globes (Insulin, Albumin, Enzymes $\implies$ soluble spheres)!`,
    commonTrap:
      String.raw`Listing haemoglobin, enzymes, or insulin as fibrous proteins, or claiming keratin dissolves in cold water.`,
    crossRefs: ['bio-16', 'bio-18', 'bio-21'],
    isHighYield: false,
  },
  {
    id: 'bio-18',
    chapterId: 19,
    moduleId: 4,
    category: 'Secondary Structure',
    title: String.raw`Secondary Fold Contrast: Right-Handed $\alpha$-Helix (Intra-H) vs $\beta$-Pleated Sheet (Inter-H)`,
    latex: String.raw`\alpha\text{-Helix}:\;\mathrm{C=O\;(i)\cdots H-N\;(i+4)}\;\;(\mathbf{\text{Intramolecular H-bond}})\qquad\text{vs}\qquad \beta\text{-Pleated Sheet}:\;\mathbf{\text{Intermolecular H-bonds}}\text{ across chains}`,
    description:
      String.raw`Regular local folding of the polypeptide backbone creates secondary ($2^\circ$) structure stabilised purely by amide $\mathrm{N-H \cdots O=C}$ hydrogen bonds. The $\alpha$-helix twists a single chain into a right-handed spiral fastened by intramolecular H-bonds between turns, whereas $\beta$-pleated sheets align nearly extended polypeptide strands side-by-side through intermolecular H-bonds resembling pleated drapery.`,
    variables: [
      { symbol: String.raw`\alpha\text{-Helix H-Bond}`, meaning: String.raw`Intramolecular H-bond between $\mathrm{-NH-}$ of one turn and $\mathrm{-C=O}$ of the next (side chains face outward)`, unit: String.raw`\text{Intramolecular}` },
      { symbol: String.raw`\beta\text{-Sheet H-Bond}`, meaning: String.raw`Intermolecular H-bonds bridging neighbouring extended chains (parallel or antiparallel, silk fibroin)`, unit: String.raw`\text{Intermolecular}` },
    ],
    validity: [
      String.raw`Notice secondary H-bonding uses ONLY backbone amide $\mathrm{-C(=O)NH-}$ atoms; side-chain interactions enter at the tertiary ($3^\circ$) level!`,
    ],
    examApplication:
      String.raw`Direct IISER IAT favourite: Which hydrogen-bond type stabilises an $\alpha$-helix vs a $\beta$-pleated sheet?`,
    iiserTips:
      String.raw`Lock this cleanly: $\alpha$-Helix curls ONE chain on itself $\implies$ INTRAMOLECULAR H-bonds; $\beta$-Sheet zips SEPARATE strands side-by-side $\implies$ INTERMOLECULAR H-bonds!`,
    commonTrap:
      String.raw`Reversing intra- vs intermolecular H-bonds between $\alpha$-helix and $\beta$-pleated sheet, or blaming peptide bonds for secondary coiling.`,
    crossRefs: ['bio-17', 'bio-19', 'bio-20'],
    isHighYield: true,
  },
  {
    id: 'bio-19',
    chapterId: 19,
    moduleId: 4,
    category: '1 to 4 deg Hierarchy',
    title: String.raw`Protein $1^\circ / 2^\circ / 3^\circ / 4^\circ$ Structural Hierarchy & Stabilising Interaction Map`,
    latex: String.raw`1^\circ\;\text{Covalent AA Sequence} \longrightarrow 2^\circ\;\text{Backbone H-Bonds} \longrightarrow 3^\circ\;\text{H, S--S, Ionic, vdW} \longrightarrow 4^\circ\;\text{Subunit Assembly}\;(\mathrm{Hb}\;\alpha_2\beta_2)`,
    description:
      String.raw`Four nested structural tiers govern protein function: Primary ($1^\circ$) fixes the exact N-to-C amino-acid sequence (changing a single residue causes sickle-cell anaemia!); Secondary ($2^\circ$) covers local $\alpha$-helix / $\beta$-sheet backbone H-bonds; Tertiary ($3^\circ$) folds the full chain in 3D via side-chain H-bonds, covalent disulfide ($-\mathrm{S-S}-$) crosslinks, electrostatic salt bridges, and van der Waals forces; Quaternary ($4^\circ$) packs multiple folded subunits ($\ge 2$ chains, e.g. haemoglobin).`,
    variables: [
      { symbol: String.raw`\mathrm{-S-S-}\text{ Disulfide}`, meaning: String.raw`Covalent bond formed by oxidising two cysteine thiol ($\mathrm{-SH}$) side chains stabilizing $3^\circ$ fold`, unit: String.raw`\text{Covalent 3}^\circ` },
      { symbol: String.raw`\text{Haemoglobin }\alpha_2\beta_2`, meaning: String.raw`Classic NCERT $4^\circ$ protein uniting four polypeptide subunits (two $\alpha$ + two $\beta$)`, unit: String.raw`4\text{ subunits}` },
    ],
    validity: [
      String.raw`A protein composed of only ONE single polypeptide chain (e.g. myoglobin or lysozyme) stops at $3^\circ$ structure and possesses ZERO quaternary level!`,
    ],
    examApplication:
      String.raw`Assigning specific interactions (disulfide bridge, peptide bond, subunit spatial packing, amide H-bond) to their exact $1^\circ, 2^\circ, 3^\circ$, or $4^\circ$ level.`,
    iiserTips:
      String.raw`Remember: ONLY $1^\circ$ is amide backbone sequence, ONLY $3^\circ$ houses cysteine $-\mathrm{S-S}-$ folds/ionic bridges inside one chain, and ONLY multi-chain complexes exhibit $4^\circ$!`,
    commonTrap:
      String.raw`Assigning disulfide ($-\mathrm{S-S}-$) linkages to secondary structure or thinking every single-chain protein possesses $4^\circ$ structure.`,
    crossRefs: ['bio-16', 'bio-18', 'bio-20'],
    isHighYield: true,
  },
  {
    id: 'bio-20',
    chapterId: 19,
    moduleId: 4,
    category: 'Protein Denaturation',
    title: String.raw`Irreversible Denaturation (Boiled Egg / Curdled Milk): Destroys $2^\circ/3^\circ$, Keeps $1^\circ$ Intact`,
    latex: String.raw`\text{Native Protein } (1^\circ + 2^\circ + 3^\circ) \xrightarrow{\Delta\text{ (Heat) or Acid/Base pH}} \text{Coagulated Precipitate}\;(\mathbf{2^\circ, 3^\circ\text{ Destroyed; }} \mathbf{1^\circ\text{ Sequence Intact!}})`,
    description:
      String.raw`Exposing a native protein to elevated temperature or pH extremes disturbs delicate hydrogen bonds and tertiary forces, causing water-soluble globules to uncoil and coagulate into random insoluble aggregates with total loss of biological/enzymatic activity. Crucially, mild thermal/pH denaturation leaves all strong covalent peptide linkages ($1^\circ$ sequence) 100% intact!`,
    variables: [
      { symbol: String.raw`\text{Boiled Egg White}`, meaning: String.raw`Soluble ovalbumin unfolds thermally into opaque solid coagulum (classic irreversible NCERT demo)`, unit: String.raw`\Delta\text{ Coagulation}` },
      { symbol: String.raw`\text{Curdling of Milk}`, meaning: String.raw`Lactic acid generated by bacteria lowers milk pH, denaturing casein protein into curds`, unit: String.raw`\text{pH Shift}` },
    ],
    validity: [
      String.raw`Breaking the $1^\circ$ peptide backbone requires harsh prolonged boiling with concentrated $\mathrm{6\,M\ HCl}$ or proteolytic enzymes (peptide hydrolysis), NEVER simple kitchen cooking or mild acid.`,
    ],
    examApplication:
      String.raw`Highest-frequency protein MCQ in NCERT/IAT: Which structural level remains intact during denaturation of a protein? (Answer: Primary $1^\circ$ structure!)`,
    iiserTips:
      String.raw`Memorise both classic examples together: Coagulation of egg white on boiling (heat) + Curdling of milk (lactic acid pH shift) -- BOTH destroy $2^\circ/3^\circ$ while sparing $1^\circ$!`,
    commonTrap:
      String.raw`Claiming boiling an egg or acid curdling breaks primary peptide bonds ($1^\circ$ hydrolysis).`,
    crossRefs: ['bio-18', 'bio-19', 'bio-22'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 5: ENZYMES (Ea REDUCTION) & VITAMINS (B12 EXCEPTION)
  // =====================================================================
  {
    id: 'bio-21',
    chapterId: 19,
    moduleId: 5,
    category: 'Enzyme Specificity',
    title: String.raw`Globular Protein Enzymes (-ase Suffix): Substrate Selectivity & Cofactors`,
    latex: String.raw`\text{Maltase}:\;\text{Maltose} \to 2\,\mathrm{Glc};\qquad \text{Invertase}:\;\text{Sucrose} \to \mathrm{Glc+Fru};\qquad \text{Urease}:\;\mathrm{NH_2CONH_2} \to 2\,\mathrm{NH_3+CO_2}`,
    description:
      String.raw`Nearly all enzymes are water-soluble globular proteins (exceptions: catalytic ribozymes) named with the -ase suffix after either their exact substrate (maltase, invertase, urease) or catalysed reaction class (oxidoreductases). Chiral 3D active sites confer extraordinary substrate specificity -- maltase cleaves $\alpha$-1,4 maltose cleanly yet rejects $\beta$-1,4 cellulose and sucrose.`,
    variables: [
      { symbol: String.raw`\text{Oxidoreductases}`, meaning: String.raw`Enzyme class catalysing simultaneous oxidation of one substrate alongside reduction of another`, unit: String.raw`\text{Class named}` },
      { symbol: String.raw`\text{Cofactors / Coenzymes}`, meaning: String.raw`Non-protein metal ions ($\mathrm{Zn^{2+}, Mg^{2+}}$) or B-vitamin organic helpers required for active-site chemistry`, unit: String.raw`\text{Holoenzyme}` },
    ],
    validity: [
      String.raw`Notice biological coenzymes connect Module 5 directly: many B-complex vitamins act inside cells specifically as precursors to enzyme cofactors!`,
    ],
    examApplication:
      String.raw`Matching classic NCERT enzymes (maltase, invertase/sucrase, urease, oxidoreductases) to substrates, products, and globular protein nature.`,
    iiserTips:
      String.raw`Check two quick facts: Enzymes are structurally GLOBULAR proteins (water-soluble, heat-denatured!) and exhibit lock-and-key active-site chirality!`,
    commonTrap:
      String.raw`Saying enzymes are fibrous proteins or asserting that a hydrolase like maltase can also split lactose or cellulose.`,
    crossRefs: ['bio-17', 'bio-22', 'bio-24'],
    isHighYield: false,
  },
  {
    id: 'bio-22',
    chapterId: 19,
    moduleId: 5,
    category: 'Enzyme Ea & Optima',
    title: String.raw`Activation Energy ($E_a$) Drop (Sucrase $6.22 \to 2.15\text{ kJ/mol}$), $K_{\text{eq}}$ & Denaturation Curve`,
    latex: String.raw`E_a(\text{Acid }\mathrm{H^+}) = 6.22\text{ kJ/mol} \xrightarrow{\text{Sucrase (Invertase)}} E_a(\text{Enzyme}) = 2.15\text{ kJ/mol};\qquad \Delta G, K_{\text{eq}}\text{ unchanged}`,
    description:
      String.raw`By steering reactants through a stabilised Enzyme-Substrate (ES) intermediate, enzymes slash the kinetic activation energy barrier $E_a$ drastically (in NCERT, sucrose hydrolysis drops from $6.22\text{ kJ mol}^{-1}$ with mineral acid down to $2.15\text{ kJ mol}^{-1}$ with sucrase) without shifting thermodynamics ($\Delta H, \Delta G, K$). Rate peaks near $310\text{ K}$ ($37^\circ\mathrm{C}$) and $\mathrm{pH}\ 5-7$ before collapsing from denaturation.`,
    variables: [
      { symbol: String.raw`310\text{ K}\;(37^\circ\mathrm{C})`, meaning: String.raw`Physiological human optimum temperature balancing Arrhenius collision boost against $3^\circ$ unfolding`, unit: String.raw`\text{Optimum T}` },
      { symbol: String.raw`\text{pH }5\text{--}7`, meaning: String.raw`Optimum protonation band keeping catalytic active-site side chains active (bell-shaped rate curve)`, unit: String.raw`\text{Optimum pH}` },
    ],
    validity: [
      String.raw`Just like inorganic catalysts (Ch 12), an enzyme speeds up both forward and reverse steps equally and cannot drive an unfavourable non-spontaneous reaction ($\Delta G > 0$).`,
    ],
    examApplication:
      String.raw`Quoting NCERT activation energies ($6.22 \to 2.15\text{ kJ/mol}$) and interpreting bell-shaped rate vs temperature/pH enzyme plots.`,
    iiserTips:
      String.raw`Do NOT apply pure Arrhenius monotonic rise above $320\text{ K}$ to enzymes: heating past ~$330\text{ K}$ destroys the 3D active site via denaturation and crashes rate to zero!`,
    commonTrap:
      String.raw`Claiming enzymes increase equilibrium product yield ($K_{\mathrm{eq}}$) or accelerate indefinitely up to $373\text{ K}$.`,
    crossRefs: ['bio-20', 'bio-21'],
    isHighYield: true,
  },
  {
    id: 'bio-23',
    chapterId: 19,
    moduleId: 5,
    category: 'Vitamin Storage Split',
    title: String.raw`Fat-Soluble (ADEK, Liver Stored) vs Water-Soluble (B, C) & Cobalt $\mathrm{B_{12}}$ Exception`,
    latex: String.raw`\text{Stored in Body (Liver/Adipose)}:\;\{\mathrm{A, D, E, K}\} \cup \{\mathbf{\mathrm{B_{12}}\;\text{(Cobalt Co!)}}\};\qquad \text{Daily Excreted in Urine}:\;\mathrm{B_1, B_2, B_6, C}`,
    description:
      String.raw`Organic micronutrients fall into two solubility brackets: Fat-soluble vitamins (A, D, E, K -- lipophilic, stored long-term in liver and adipose tissues) and Water-soluble vitamins (B-group and C -- flushed continuously in urine so regular dietary supply is vital). Vitamin $\mathrm{B_{12}}$ (cyanocobalamin) is NCERT's iconic exception: despite being water-soluble, its Cobalt-coordinated complex IS stored cleanly in liver!`,
    variables: [
      { symbol: String.raw`\mathrm{B_{12}}\;\text{(Co ion)}`, meaning: String.raw`Cyanocobalamin coordinates transition metal Cobalt ($\mathrm{Co}$): the ONLY B/C water-soluble vitamin stored in body`, unit: String.raw`\text{Liver stored}` },
      { symbol: String.raw`\text{Hypervitaminosis}`, meaning: String.raw`Excess intake of fat-soluble A or D accumulates in liver fat reaching toxic levels, unlike urine-excreted Vit C`, unit: String.raw`\text{ADEK risk}` },
    ],
    validity: [
      String.raw`Two NCERT lifestyle applications: boiling Vitamin C rich vegetables in open water leaks/oxidises ascorbic acid; Vitamin D is synthesised internally in human skin under UV sunlight.`,
    ],
    examApplication:
      String.raw`Direct IISER IAT / JEE / NEET favourite: Identify the single water-soluble vitamin stored in human liver ($\mathrm{B_{12}}$) and name its central metal ion (Cobalt!).`,
    iiserTips:
      String.raw`Link three concepts to $\mathrm{B_{12}}$ permanently: Water-soluble + Stored in liver + Contains Cobalt ($\mathrm{Co}$) $\to$ deficiency = Pernicious anaemia!`,
    commonTrap:
      String.raw`Asserting ALL water-soluble vitamins pass out completely in urine with zero liver retention, or naming Iron ($\mathrm{Fe}$) instead of Cobalt inside Vitamin $\mathrm{B_{12}}$.`,
    crossRefs: ['bio-24', 'bio-25'],
    isHighYield: true,
  },
  {
    id: 'bio-24',
    chapterId: 19,
    moduleId: 5,
    category: 'Water-Soluble Vitamins',
    title: String.raw`Water-Soluble Vitamins ($\mathrm{B_1, B_2, B_6, B_{12}, C}$): Names & NCERT Deficiency Table`,
    latex: String.raw`\mathrm{B_1}\;\text{(Beri-beri)} \;\;|\;\; \mathrm{B_2}\;\text{(Cheilosis)} \;\;|\;\; \mathrm{B_6}\;\text{(Convulsions)} \;\;|\;\; \mathrm{B_{12}}\;\text{(Pernicious Anaemia)} \;\;|\;\; \mathrm{C}\;\text{(Scurvy)}`,
    description:
      String.raw`Every water-soluble vitamin maps directly onto a signature clinical pathology in NCERT: $\mathrm{B_1}$ (Thiamine) prevents Beri-beri; $\mathrm{B_2}$ (Riboflavin) prevents Cheilosis (cracking lip corners) & digestive upset; $\mathrm{B_6}$ (Pyridoxine) prevents Convulsions; $\mathrm{B_{12}}$ (Cyanocobalamin) prevents Pernicious anaemia; and Vitamin C (L-Ascorbic acid) prevents Scurvy (bleeding gums).`,
    variables: [
      { symbol: String.raw`\text{Thiamine vs Thymine}`, meaning: String.raw`Thiamine ($\mathrm{B_1}$, Vitamin) prevents Beri-beri; Thymine (DNA base T) pairs with Adenine -- totally distinct molecules!`, unit: String.raw`\text{Spelling trap}` },
      { symbol: String.raw`\text{Cheilosis }\mathrm{(B_2)}`, meaning: String.raw`Fissuring at corners of mouth and lips accompanied by burning sensation in eyes`, unit: String.raw`\text{Riboflavin}` },
    ],
    validity: [
      String.raw`Notice pernicious anaemia ($\mathrm{B_{12}}$, RBC haemoglobin deficiency/megaloblastic maturation failure) differs from pure dietary iron deficiency anaemia.`,
    ],
    examApplication:
      String.raw`4-pair Match-the-Following questions connecting chemical names (Pyridoxine, Riboflavin, Thiamine, Ascorbic acid) with Beri-beri, Cheilosis, Convulsions, Scurvy.`,
    iiserTips:
      String.raw`Quick memory chain: B1-BeriBeri, B2-Cheilosis (2 corners of mouth!), B6-Convulsions ("six-seizures"), B12-Pernicious Anaemia, C-Scurvy (citrus)!`,
    commonTrap:
      String.raw`Swapping Beri-beri ($\mathrm{B_1}$) with Cheilosis ($\mathrm{B_2}$) or confusing Pyridoxine ($\mathrm{B_6}$) with Riboflavin ($\mathrm{B_2}$).`,
    crossRefs: ['bio-23', 'bio-25', 'bio-26'],
    isHighYield: true,
  },
  {
    id: 'bio-25',
    chapterId: 19,
    moduleId: 5,
    category: 'Fat-Soluble Vitamins',
    title: String.raw`Fat-Soluble Vitamins ($\mathrm{A, D, E, K}$): Chemical Names, Sources & Clinical Deficiencies`,
    latex: String.raw`\mathrm{A}\;\text{(Xerophthalmia)} \;\;|\;\; \mathrm{D}\;\text{(Rickets/Osteomalacia)} \;\;|\;\; \mathrm{E}\;\text{(RBC Fragility)} \;\;|\;\; \mathrm{K}\;\text{(Clotting Delay)}`,
    description:
      String.raw`Lipophilic vitamins store safely inside hepatic and adipose lipids: Vitamin A (Retinol) sustains retinal vision and epithelia (deficit $\to$ Xerophthalmia hardening of cornea & night blindness); Vitamin D (Calciferol, sunlight-synthesised) drives calcium bone mineralisation (deficit $\to$ Rickets in children, Osteomalacia soft bones in adults); Vitamin E (Tocopherol) shields RBC membranes (deficit $\to$ RBC fragility & muscle weakness); Vitamin K (Phylloquinone) drives prothrombin blood clotting (deficit $\to$ increased clotting time).`,
    variables: [
      { symbol: String.raw`\text{Calciferol (Vit D)}`, meaning: String.raw`Deficiency impairs Ca absorption causing bent child legs (Rickets) & adult joint bone softening (Osteomalacia)`, unit: String.raw`\text{UV skin path}` },
      { symbol: String.raw`\text{Phylloquinone (Vit K)}`, meaning: String.raw`Essential cofactor for clotting factors: low Vit K dangerously prolongs blood coagulation time`, unit: String.raw`\text{Coagulation}` },
    ],
    validity: [
      String.raw`Plant precursors such as $\beta$-carotene cleave in liver/gut into active Vitamin A (Retinol), while UV-B rays convert skin 7-dehydrocholesterol into Vitamin D3.`,
    ],
    examApplication:
      String.raw`Matching Retinol, Calciferol, Tocopherol, and Phylloquinone to Xerophthalmia, Rickets/Osteomalacia, RBC fragility, and Delayed clotting.`,
    iiserTips:
      String.raw`Easy clinical anchors: A = Eye (Xerophthalmia), D = Bones (Rickets/Osteomalacia), E = Erythrocyte (RBC membrane fragility), K = Koagulation (Clotting time)!`,
    commonTrap:
      String.raw`Swapping Vitamin A (corneal Xerophthalmia) with E (RBC fragility), or linking Osteomalacia exclusively to Vitamin C.`,
    crossRefs: ['bio-23', 'bio-24'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: NUCLEIC ACIDS, NUCLEOTIDES, CHARGAFF & DNA/RNA
  // =====================================================================
  {
    id: 'bio-26',
    chapterId: 19,
    moduleId: 6,
    category: 'Pentoses & Bases',
    title: String.raw`DNA vs RNA Architecture: C-2' Pentose Sugar, Purines ($\mathrm{A,G}$) & Pyrimidines ($\mathrm{C,T/U}$)`,
    latex: String.raw`\text{DNA}:\;\beta\text{-D-2-Deoxyribose}\;(2^\prime\text{-H}) + \{\mathrm{A, G, C, \mathbf{T}}\}\qquad\text{vs}\qquad \text{RNA}:\;\beta\text{-D-Ribose}\;(2^\prime\text{-OH}) + \{\mathrm{A, G, C, \mathbf{U}}\}`,
    description:
      String.raw`Complete hydrolysis of nucleic acids releases phosphoric acid ($\mathrm{H_3PO_4}$), a 5-carbon furanose pentose, and heterocyclic bases. RNA uses $\beta$-D-ribose ($-\mathrm{OH}$ at C-2'), whereas DNA removes that oxygen giving $\beta$-D-2-deoxyribose ($-\mathrm{H}$ at C-2'). Five bases split between bicyclic 2-ring Purines (Adenine A, Guanine G) and monocyclic 1-ring Pyrimidines (Cytosine C, Thymine T in DNA ONLY, Uracil U in RNA ONLY).`,
    variables: [
      { symbol: String.raw`\text{Thymine = 5-Me-Uracil}`, meaning: String.raw`DNA replaces RNA's Uracil with methylated Thymine (C-5 $\mathrm{-CH_3}$) resisting oxidative damage & deamination errors`, unit: String.raw`\text{DNA stability}` },
      { symbol: String.raw`\text{Purines (2 rings)}`, meaning: String.raw`Fused 6-membered pyrimidine + 5-membered imidazole heterocycle: Adenine and Guanine in BOTH DNA & RNA`, unit: String.raw`\mathrm{A, G}` },
      { symbol: String.raw`\text{Pyrimidines (1 ring)}`, meaning: String.raw`Single 6-membered diazine ring: "CUT the Py" = Cytosine, Uracil (RNA), Thymine (DNA)`, unit: String.raw`\mathrm{C, U, T}` },
    ],
    validity: [
      String.raw`Why is DNA chemically far more stable in alkaline hydrolytic conditions than RNA? Because DNA lacks the reactive $2^\prime$-$\mathrm{OH}$ nucleophile adjacent to the phosphodiester bridge!`,
    ],
    examApplication:
      String.raw`Sorting bases into Purine vs Pyrimidine, flagging DNA-only Thymine vs RNA-only Uracil, and pinpointing the C-2' oxygen difference.`,
    iiserTips:
      String.raw`Two instant mnemonics: "PURe As Gold" = Purines (A, G, 2 rings); "CUT the Py" = Pyrimidines (C, U, T, 1 ring); DNA = 2-Deoxy at C-2' (not C-3')!`,
    commonTrap:
      String.raw`Removing oxygen from C-3' instead of C-2' in deoxyribose, or classifying Cytosine/Thymine as Purines.`,
    crossRefs: ['bio-01', 'bio-27', 'bio-28'],
    isHighYield: true,
  },
  {
    id: 'bio-27',
    chapterId: 19,
    moduleId: 6,
    category: 'Nucleoside vs Nucleotide',
    title: String.raw`Nucleoside ($\mathrm{C1^\prime\text{-Base}}$) vs Nucleotide ($\mathrm{+5^\prime\text{-PO}_4}$) & $3^\prime \to 5^\prime$ Phosphodiester Link`,
    latex: String.raw`\text{Nucleoside} = \text{Pentose (C1}^\prime\text{)} + \text{Base};\qquad \text{Nucleotide} = \text{Nucleoside} + 5^\prime\text{-}\mathrm{PO_4^{3-}};\qquad \text{Chain Link} = \mathbf{3^\prime \to 5^\prime\text{ Phosphodiester}}`,
    description:
      String.raw`Connecting a purine/pyrimidine base via an $N$-glycosidic bond onto pentose C-1' generates a Nucleoside (e.g., Adenosine, Guanosine). Esterifying phosphoric acid onto C-5'-OH adds the acidic group creating a Nucleotide (e.g., AMP, GMP -- the true polymer monomer). Consecutive nucleotides condense via $3^\prime \to 5^\prime$ phosphodiester bridges joining $5^\prime$-phosphate of one unit to $3^\prime$-OH of the next.`,
    variables: [
      { symbol: String.raw`\text{Why Primed Numbers?}`, meaning: String.raw`Primes ($1^\prime, 2^\prime, 3^\prime, 5^\prime$) identify sugar carbons cleanly without clashing with heterocyclic base ring positions $1\text{--}9$`, unit: String.raw`\text{IUPAC primes}` },
      { symbol: String.raw`\text{Primary Sequence}`, meaning: String.raw`Ordered linear sequence of bases along the sugar-phosphate backbone defines the $1^\circ$ genetic message ($5^\prime \to 3^\prime$)`, unit: String.raw`5^\prime \to 3^\prime` },
    ],
    validity: [
      String.raw`Upon complete neutral/alkaline hydrolysis of a DNA/RNA polymer vs enzymatic cleavage: Phosphodiesterase releases Mononucleotides; Alkaline + phosphatase strips phosphate leaving Nucleosides.`,
    ],
    examApplication:
      String.raw`Direct definitions distinguishing nucleoside vs nucleotide, identifying exact pentose carbons bridged in the DNA backbone ($3^\prime$ and $5^\prime$), and spotting monomer components.`,
    iiserTips:
      String.raw`Memory lock: NucleoTide includes phosphaTe ("T"); NucleoSide holds ONLY Sugar + base (zero P); polymer backbone ALWAYS bridges $3^\prime$ and $5^\prime$!`,
    commonTrap:
      String.raw`Claiming nucleotides link $1^\prime \to 4^\prime$ or $2^\prime \to 5^\prime$, or thinking nucleosides contain phosphoric acid.`,
    crossRefs: ['bio-26', 'bio-28', 'bio-29'],
    isHighYield: true,
  },
  {
    id: 'bio-28',
    chapterId: 19,
    moduleId: 6,
    category: 'DNA Double Helix',
    title: String.raw`Watson-Crick Antiparallel DNA Duplex & Complementary H-Bond Pairing ($\mathrm{A=T}, \mathrm{G\equiv C}$)`,
    latex: String.raw`5^\prime\text{--}\mathrm{A}\text{--}\mathrm{G}\text{--}\mathrm{C}\text{--}\mathrm{T}\text{--}3^\prime \;\;+\;\; 3^\prime\text{--}\mathrm{T}\text{--}\mathrm{C}\text{--}\mathrm{G}\text{--}\mathrm{A}\text{--}5^\prime:\qquad \mathbf{\mathrm{A = T}\;(2\text{ H-bonds})};\qquad \mathbf{\mathrm{G \equiv C}\;(3\text{ H-bonds})}`,
    description:
      String.raw`Watson and Crick's double-stranded DNA helix winds two sugar-phosphate strands on the outside running strictly ANTIPARALLEL ($5^\prime \to 3^\prime$ opposite $3^\prime \to 5^\prime$). Complementary hydrogen bonding projects flat bases inward pairing one bicyclic purine directly with one monocyclic pyrimidine to keep helix diameter uniform: Adenine pairs exclusively with Thymine via 2 H-bonds; Guanine pairs exclusively with Cytosine via 3 H-bonds.`,
    variables: [
      { symbol: String.raw`\text{Purine-Pyrimidine Width}`, meaning: String.raw`2-ring purine + 1-ring pyrimidine yields constant ~2.0 nm duplex width (A-G too wide; T-C too narrow!)`, unit: String.raw`\text{Uniform pitch}` },
      { symbol: String.raw`10\text{ bp/turn (3.4 nm)}`, meaning: String.raw`Standard B-DNA completes one helical turn every 10 base pairs (3.4 nm rise, 0.34 nm stacking step)`, unit: String.raw`0.34\text{ nm/bp}` },
    ],
    validity: [
      String.raw`Remember RNA hairpins pair $\mathrm{A = U}$ via 2 H-bonds and $\mathrm{G \equiv C}$ via 3 H-bonds, NEVER thymine unless post-modified (like tRNA ribothymidine).`,
    ],
    examApplication:
      String.raw`Writing the antiparallel complementary DNA strand (carefully matching $3^\prime \to 5^\prime$ vs reversed $5^\prime \to 3^\prime$ readout!) and counting total base-pair H-bonds.`,
    iiserTips:
      String.raw`Direction Trap Alert: Complement of $5^\prime$-ATGC-$3^\prime$ is $3^\prime$-TACG-$5^\prime$, which reads $5^\prime \to 3^\prime$ as GCAT -- always check arrow polarity in MCQ choices!`,
    commonTrap:
      String.raw`Pairing A with C or G with T, assigning 2 H-bonds to G-C, or writing a parallel $5^\prime \to 3^\prime$ opposite $5^\prime \to 3^\prime$ helix.`,
    crossRefs: ['bio-27', 'bio-29', 'bio-30'],
    isHighYield: true,
  },
  {
    id: 'bio-29',
    chapterId: 19,
    moduleId: 6,
    category: 'Chargaff Quantitative Law',
    title: String.raw`Chargaff Stoichiometry ($[\mathrm{A}]=[\mathrm{T}], [\mathrm{G}]=[\mathrm{C}]$), H-Bond Sum & GC Melting Point ($T_m$)`,
    latex: String.raw`\%\mathrm{A}=\%\mathrm{T},\;\; \%\mathrm{G}=\%\mathrm{C} \implies \frac{\mathrm{A}+\mathrm{G}}{\mathrm{T}+\mathrm{C}}=1;\qquad N_{\mathrm{H}} = 2\,n_{\mathrm{AT}} + 3\,n_{\mathrm{GC}};\qquad \uparrow\%(\mathrm{G}+\mathrm{C}) \implies \uparrow T_m`,
    description:
      String.raw`Because antiparallel double-stranded DNA enforces strict $\mathrm{A=T}$ and $\mathrm{G\equiv C}$ pairing, Chargaff's Law guarantees $[\mathrm{A}]=[\mathrm{T}]$, $[\mathrm{G}]=[\mathrm{C}]$, and $(\mathrm{A}+\mathrm{G})/(\mathrm{T}+\mathrm{C}) = 1$ across all dsDNA species (while $(\mathrm{A}+\mathrm{T})/(\mathrm{G}+\mathrm{C})$ remains a species-specific constant). Higher $(\mathrm{G}+\mathrm{C})$ content supplies more triple-H-bonded steps, increasing thermal denaturation point $T_m$.`,
    variables: [
      { symbol: String.raw`100\%\text{ Sum Closure}`, meaning: String.raw`Given $\%G = x$, immediately $\%C = x$ and $\%A = \%T = (100 - 2x)/2 = 50 - x$!`, unit: String.raw`\mathrm{mol\%}` },
      { symbol: String.raw`\text{Total H-Bonds}`, meaning: String.raw`Every A-T base pair contributes 2 H-bonds; every G-C base pair contributes 3 H-bonds`, unit: String.raw`2\,n_{\mathrm{AT}}+3\,n_{\mathrm{GC}}` },
    ],
    validity: [
      String.raw`Single-stranded RNA (and rare ssDNA viruses) break Chargaff equalities cleanly: in cellular mRNA, $\%A \neq \%U$ and $\%G \neq \%C$.`,
    ],
    examApplication:
      String.raw`Rapid IISER IAT calculations: Find missing base percentages from one value, rank duplexes by melting temperature $T_m$, and count total H-bonds in an oligomer.`,
    iiserTips:
      String.raw`Instant percentage solver: $\%A + \%G = 50\%$ ALWAYS in dsDNA! So if Adenine = $22\%$, Guanine = $50 - 22 = 28\%$, Thymine = $22\%$, Cytosine = $28\%$ in 3 seconds flat!`,
    commonTrap:
      String.raw`Setting $(\mathrm{A}+\mathrm{T})/(\mathrm{G}+\mathrm{C}) = 1$ (NO -- only $(\mathrm{A}+\mathrm{G})/(\mathrm{T}+\mathrm{C}) = 1$!), or ranking AT-rich DNA higher in melting point than GC-rich DNA.`,
    crossRefs: ['bio-26', 'bio-28', 'bio-30'],
    isHighYield: true,
  },
  {
    id: 'bio-30',
    chapterId: 19,
    moduleId: 6,
    category: 'RNA Types & Fingerprinting',
    title: String.raw`mRNA, rRNA & tRNA Roles, DNA Replication & Forensic DNA Fingerprinting`,
    latex: String.raw`\text{DNA}\xrightarrow{\text{Replication}} 2\text{ DNA (Heredity)};\qquad \text{DNA} \xrightarrow{\text{Transcription}} \mathrm{mRNA}+\mathrm{rRNA}+\mathrm{tRNA} \xrightarrow{\text{Translation}} \text{Protein}`,
    description:
      String.raw`Nucleic acids drive two core functions: DNA acts as chemical heredity replicating complementary daughter strands identically during cell division, while all three single-stranded RNAs execute protein biosynthesis -- mRNA carries codon instructions, rRNA builds catalytic ribosomes, and tRNA brings matched amino acids. Individual non-coding repeat sequences yield permanent tissue-identical DNA fingerprints.`,
    variables: [
      { symbol: String.raw`\text{mRNA / rRNA / tRNA}`, meaning: String.raw`Messenger (codons), Ribosomal (ribosome structural/peptidyl core), Transfer (adaptor carrying specific AA)`, unit: String.raw`3\text{ RNA classes}` },
      { symbol: String.raw`\text{DNA Fingerprinting}`, meaning: String.raw`Identical across every somatic cell (blood, hair root, saliva, skin) and unalterable by any surgery/treatment`, unit: String.raw`\text{Forensic ID}` },
    ],
    validity: [
      String.raw`Identical monozygotic twins share identical nuclear DNA fingerprints; every unrelated individual exhibits a distinct repeat pattern.`,
    ],
    examApplication:
      String.raw`Identifying biological roles of mRNA/rRNA/tRNA vs DNA replication, and contrasting forensic DNA fingerprinting against surgically alterable dermal skin prints.`,
    iiserTips:
      String.raw`NCERT distinction: DNA stores the genetic blueprint, whereas cellular RNAs (mRNA, rRNA, tRNA) actually synthesise polypeptides inside ribosomes!`,
    commonTrap:
      String.raw`Thinking liver cells vs hair-root cells of the same individual have different DNA fingerprints, or saying DNA directly assembles polypeptides without mRNA/tRNA/rRNA.`,
    crossRefs: ['bio-26', 'bio-28', 'bio-29'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 7: ENDOCRINE HORMONES & CLINICAL PATHOLOGY
  // =====================================================================
  {
    id: 'bio-31',
    chapterId: 19,
    moduleId: 7,
    category: 'Hormone Classification',
    title: String.raw`Trace Endocrine Messengers: Steroid, Polypeptide & Amino-Acid Hormone Classes`,
    latex: String.raw`\text{Hormones}:\;\; \text{Steroids}\;(\text{Sex, Corticoids}) \;\;|\;\; \text{Polypeptides}\;(\text{Insulin, Glucagon}) \;\;|\;\; \text{Amine/AA}\;(\text{Thyroxine, Adrenaline})`,
    description:
      String.raw`Hormones are organic trace molecules secreted by ductless endocrine glands directly into the bloodstream to transmit physiological signals to distant target organs. NCERT divides human hormones cleanly into three chemical structural classes: Steroids (cholesterol tetracyclic core), Polypeptides (peptide/protein chains), and Amino-Acid Derivatives (modified L-tyrosine molecules).`,
    variables: [
      { symbol: String.raw`\text{Steroid List}`, meaning: String.raw`Estrogens (Estradiol), Androgens (Testosterone), Progesterone, Glucocorticoids, Mineralocorticoids`, unit: String.raw`\text{Lipid-soluble}` },
      { symbol: String.raw`\text{Polypeptide List}`, meaning: String.raw`Insulin ($51$ AA), Glucagon, Endorphins, Pituitary hormones (Oxytocin/Vasopressin)`, unit: String.raw`\text{Peptide chain}` },
      { symbol: String.raw`\text{AA Derivatives}`, meaning: String.raw`Epinephrine (Adrenaline), Norepinephrine, and iodinated Thyroxine ($T_4$)`, unit: String.raw`\text{Tyrosine base}` },
    ],
    validity: [
      String.raw`Unlike dietary enzymes or vitamins, hormones act strictly as regulatory chemical messengers, never supplying bulk energy or acting directly as structural tissue building blocks.`,
    ],
    examApplication:
      String.raw`Classification questions grouping mixed names (Insulin, Testosterone, Thyroxine, Adrenaline, Cortisol, Glucagon) into their exact NCERT chemical class.`,
    iiserTips:
      String.raw`Most-tested misclassification trap: Insulin = Polypeptide (NOT steroid!); Thyroxine & Adrenaline = Amino-acid derivatives (NOT polypeptides!)!`,
    commonTrap:
      String.raw`Classifying insulin as a steroid hormone, or categorizing thyroxine as a peptide hormone.`,
    crossRefs: ['bio-16', 'bio-32', 'bio-33', 'bio-34'],
    isHighYield: true,
  },
  {
    id: 'bio-32',
    chapterId: 19,
    moduleId: 7,
    category: 'Glucose Homeostasis',
    title: String.raw`Pancreatic Glucose Balance: Insulin ($\downarrow$ Sugar / Diabetes) vs Glucagon ($\uparrow$ Sugar)`,
    latex: String.raw`\text{Insulin}\;(\text{Polypeptide, }\beta\text{-cells}) \xrightarrow{\text{Glucose }\downarrow} \text{Glycogenesis};\qquad \text{Glucagon}\;(\text{Polypeptide}) \xrightarrow{\text{Glucose }\uparrow} \text{Glycogenolysis}`,
    description:
      String.raw`Insulin and glucagon -- both polypeptide hormones secreted by pancreatic islets -- act as physiological antagonists keeping blood glucose tightly regulated. Insulin accelerates cellular glucose uptake and glycogen synthesis, rapidly lowering elevated blood sugar (chronic deficiency triggers hyperglycaemia and Diabetes mellitus), whereas glucagon elevates blood glucose during fasting.`,
    variables: [
      { symbol: String.raw`\text{Diabetes Mellitus}`, meaning: String.raw`Failure to secrete sufficient active insulin leads to chronic hyperglycaemia and urinary glucose excretion`, unit: String.raw`\text{Insulin deficit}` },
      { symbol: String.raw`\text{Dual Antagonism}`, meaning: String.raw`Post-meal blood glucose spikes activate Insulin; fasting blood sugar dips activate Glucagon`, unit: String.raw`\text{Homeostasis}` },
    ],
    validity: [
      String.raw`Insulin contains 51 amino acids arranged across two polypeptide chains linked by two inter-chain and one intra-chain disulfide ($-\mathrm{S-S}-$) bridge.`,
    ],
    examApplication:
      String.raw`Matching opposing roles of insulin vs glucagon and identifying insulin's structural peptide class and diabetes pathology.`,
    iiserTips:
      String.raw`Connect Ch 19 modules smoothly: Insulin acts simultaneously as NCERT's famous exception protein ($51$ AA!), a globular water-soluble hormone, AND a polypeptide regulating Diabetes!`,
    commonTrap:
      String.raw`Confusing glucagon (elevates blood glucose) with glycogen (animal storage polysaccharide!).`,
    crossRefs: ['bio-09', 'bio-16', 'bio-31'],
    isHighYield: true,
  },
  {
    id: 'bio-33',
    chapterId: 19,
    moduleId: 7,
    category: 'Adrenal Hormones',
    title: String.raw`Adrenal Split: Cortex Corticoids ($\text{Addison's Disease}$) vs Medulla Epinephrine`,
    latex: String.raw`\text{Adrenal Cortex}\;\;(\text{Gluco/Mineralocorticoids, Steroids}) \xrightarrow{\text{Hypofunction}} \mathbf{\text{Addison's Disease}};\qquad \text{Medulla} \to \text{Epinephrine}\;(\text{Stress Amine})`,
    description:
      String.raw`The adrenal gland comprises two chemically distinct endocrine regions: the outer Adrenal Cortex secretes steroid Glucocorticoids (glucose metabolism, inflammation/stress control) and Mineralocorticoids (kidney $\mathrm{Na^+/H_2O}$ salt-water retention), whose failure causes life-threatening Addison's disease; the inner Adrenal Medulla releases amine Epinephrine (Adrenaline) & Norepinephrine mediating fight-or-flight bursts.`,
    variables: [
      { symbol: String.raw`\text{Addison's Disease}`, meaning: String.raw`Adrenal cortex hypofunction featuring severe hypoglycaemia, extreme muscular weakness & stress sensitivity`, unit: String.raw`\text{Cortex steroid loss}` },
      { symbol: String.raw`\text{Epinephrine / Adrenaline}`, meaning: String.raw`Amino-acid derivative preparing cardiovascular pulse, airway & rapid glycogen breakdown under crisis`, unit: String.raw`\text{Medulla amine}` },
    ],
    validity: [
      String.raw`Note chemical class divergence inside the SAME adrenal organ: Cortex hormones are Steroids; Medulla hormones (epinephrine/norepinephrine) are Amino-acid derivatives.`,
    ],
    examApplication:
      String.raw`Identifying Addison's disease as adrenal cortex steroid deficiency and separating cortex corticoids from medullary adrenaline.`,
    iiserTips:
      String.raw`Cortex = Corticoids (Steroids) $\implies$ deficit causes Addison's disease! Medulla = Adrenaline (Amine) $\implies$ stress emergency response!`,
    commonTrap:
      String.raw`Attributing Addison's disease to thyroid/thyroxine shortage or classifying adrenaline as a cortical steroid.`,
    crossRefs: ['bio-31', 'bio-34', 'bio-35'],
    isHighYield: false,
  },
  {
    id: 'bio-34',
    chapterId: 19,
    moduleId: 7,
    category: 'Thyroid & Iodine',
    title: String.raw`Thyroxine ($T_4$, Iodinated Tyrosine), Basal Metabolism, Hypothyroidism & Simple Goitre`,
    latex: String.raw`\text{L-Tyrosine} + 4\,\mathrm{I^-} \xrightarrow{\text{Thyroid Gland}} \text{Thyroxine}\;(\mathrm{T_4},\text{ AA derivative}):\qquad \downarrow \mathrm{I^-} \implies \downarrow \mathrm{T_4} \implies \text{Hypothyroidism / Goitre}`,
    description:
      String.raw`Produced by the thyroid gland, thyroxine ($T_4$) is an iodinated amino-acid derivative of tyrosine governing growth, development, and basal metabolic rate (BMR). Dietary iodide scarcity lowers thyroxine synthesis producing lethargy, obesity, and compensatory thyroid swelling (simple goitre, prevented via iodised table salt); excessive thyroxine causes hyperthyroidism.`,
    variables: [
      { symbol: String.raw`\text{Iodine Requirement}`, meaning: String.raw`Thyroxine molecule incorporates 4 covalently bound iodine atoms onto two linked tyrosine rings`, unit: String.raw`\mathrm{I^-}\text{ essential}` },
      { symbol: String.raw`\text{Hypo vs Hyperthyroidism}`, meaning: String.raw`Low $T_4$ = lethargy & obesity (goitre); High $T_4$ = restlessness, weight loss & elevated BMR`, unit: String.raw`\text{BMR control}` },
    ],
    validity: [
      String.raw`Notice both essential non-iron trace heteroatoms in Ch 19 NCERT: Cobalt ($\mathrm{Co}$) in Vitamin $\mathrm{B_{12}}$ and Iodine ($\mathrm{I}$) in Thyroxine!`,
    ],
    examApplication:
      String.raw`Connecting iodised salt prophylaxis to goitre prevention, classifying thyroxine as an amino-acid derivative, and separating hypo- vs hyperthyroidism.`,
    iiserTips:
      String.raw`Check heteroatom match in 1 second: Vitamin $\mathrm{B_{12}} = \mathrm{Co}$; Chlorophyll $= \mathrm{Mg}$; Haemoglobin $= \mathrm{Fe}$; Thyroxine $= \mathrm{I}$!`,
    commonTrap:
      String.raw`Labeling thyroxine a polypeptide or blaming simple goitre on excess Vitamin D / calcium deficiency rather than low iodine.`,
    crossRefs: ['bio-23', 'bio-31', 'bio-33'],
    isHighYield: true,
  },
  {
    id: 'bio-35',
    chapterId: 19,
    moduleId: 7,
    category: 'Sex Steroids & Recap',
    title: String.raw`Gonadal Sex Steroids (Testosterone, Estradiol, Progesterone) & Biomolecule Master Axis`,
    latex: String.raw`\text{Gonadal Steroids}:\;\text{Testosterone}\;(\text{male})\;\;|\;\;\text{Estradiol}\;(\text{female cycle})\;\;|\;\;\text{Progesterone}\;(\text{implantation/pregnancy})`,
    description:
      String.raw`Gonads secrete steroid sex hormones controlling secondary sexual development and reproductive cycles: testosterone drives male secondary sex traits; estradiol directs female secondary sex characteristics and menstrual cycle regulation; progesterone prepares the uterine lining specifically for implantation of the fertilised egg.`,
    variables: [
      { symbol: String.raw`\text{Estradiol vs Progesterone}`, meaning: String.raw`Estradiol builds female traits & cycle phases; Progesterone sustains uterine receptivity & gestation`, unit: String.raw`\text{Female steroids}` },
      { symbol: String.raw`\text{Progesterone Name}`, meaning: String.raw`Pro-gestation steroid: missing or low progesterone destabilises fertilised-egg uterine implantation`, unit: String.raw`\text{Pregnancy maintenance}` },
    ],
    validity: [
      String.raw`Master Ch 19 diagnostic synthesis: Reducing sugars reduce Tollens' (all monosaccharides + maltose/lactose); $\mathrm{pI}$ resolves zwitterions; $1^\circ$ survives denaturation; $\mathrm{B_{12}}$ stores in liver; Chargaff fixes dsDNA $[A]=[T], [G]=[C]$; endocrine classes divide peptide/steroid/amine.`,
    ],
    examApplication:
      String.raw`Distinguishing specific physiological roles of estradiol vs progesterone vs testosterone and integrating multi-topic biomolecule identification panels.`,
    iiserTips:
      String.raw`For any mixed NCERT Chapter 19 assertion set, isolate the molecule's exact polymer/monomer link ($1\text{-}4$ vs $1\text{-}2$ vs $3^\prime\text{-}5^\prime$), optical rotation sign, metal cofactor, and chemical class before eliminating distractors!`,
    commonTrap:
      String.raw`Assigning progesterone to male androgen traits or confusing estradiol vs progesterone implantation roles.`,
    crossRefs: ['bio-07', 'bio-14', 'bio-20', 'bio-23', 'bio-29', 'bio-31'],
    isHighYield: true,
  },
];

// =========================================================================
// PART B: MASTER REFERENCE DATA MATRICES (8 TABLES)
// =========================================================================

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 'tbl-19-1',
    title: String.raw`D-Glucose Proof Matrix: Open-Chain Reagents vs Cyclic Ring Failures`,
    subtitle: String.raw`Experimental reactions establishing $\mathrm{C_6H_{12}O_6}$ linear skeleton, $\mathrm{-CHO}$, $5\ \mathrm{-OH}$ & C1-C5 pyranose hemiacetal`,
    headers: ['Reagent / Test Condition', 'Observed Experimental Product', 'Exact Structural Conclusion Proven'],
    rows: [
      ['HI + Red P (prolonged heat)', String.raw`n\text{-Hexane }\mathrm{(C_6H_{14})}`, 'All 6 carbon atoms sit in an unbranched straight chain'],
      ['NH2OH or HCN addition', 'Glucose oxime / cyanohydrin', 'Presence of one reactive C=O carbonyl functionality'],
      ['Br2 / H2O (mild oxidant)', 'Gluconic acid (C-1 monocarboxylic)', 'Carbonyl group is specifically an ALDEHYDE (-CHO) at C-1'],
      ['conc. HNO3 (strong oxidant)', 'Saccharic acid (dicarboxylic)', 'Confirms a terminal primary alcohol (-CH2OH) at C-6 too!'],
      ['Acetic anhydride (Ac2O)', 'Glucose pentaacetate (stable)', 'Five distinct -OH groups sit on 5 separate carbons'],
      ['Schiff / NaHSO3 / Pentaacetate + NH2OH', 'ALL THREE FAIL (Negative!)', 'C-1 -CHO is locked internally inside 6-ring pyranose hemiacetal'],
    ],
    keyTakeaway:
      String.raw`Mild $\mathrm{Br_2/H_2O}$ stops at Gluconic acid, whereas strong $\mathrm{conc.\ HNO_3}$ oxidises both C-1 and C-6 to Saccharic acid; negative Schiff, $\mathrm{NaHSO_3}$, and pentaacetate $+\ \mathrm{NH_2OH}$ prove the cyclic hemiacetal ring!`,
  },
  {
    id: 'tbl-19-2',
    title: String.raw`NCERT Sugars, Linkages, Specific Rotations & Reducing Verdict`,
    subtitle: String.raw`Optical mutarotation ($+52.5^\circ$), invert sugar sign flip ($+66.5^\circ \to -20^\circ$), disaccharides & polysaccharides`,
    headers: ['Carbohydrate', 'Monomers / Linkages', 'Specific Rotation [alpha]D', 'Reducing?', 'Key Exam Signature'],
    rows: [
      ['alpha-D-(+)-Glucose', 'Cyclic pyranose (36% eq.)', '+112 deg -> +52.5 deg', 'YES', 'C-1 hemiacetal OH right/down (mp 419 K)'],
      ['beta-D-(+)-Glucose', 'Cyclic pyranose (64% eq.)', '+19 deg -> +52.5 deg', 'YES', 'All-equatorial chair major anomer (mp 423 K)'],
      ['D-(-)-Fructose', 'C-2 ketohexose (furanose)', '-92.4 deg', 'YES!', 'Alkaline 1,2-enediol reduces Tollens & Fehling!'],
      ['Sucrose', 'alpha-D-Glc (C1) -- beta-D-Fru (C2)', '+66.5 deg -> -20 deg (hydrol.)', 'NO (Non-Red.)', 'Both C-1 & C-2 locked; Invert Sugar after hydrolysis'],
      ['Maltose', 'alpha-D-Glc (C1->C4) alpha-D-Glc', '+136 deg (mutarotates)', 'YES', 'Free C-1 on second glucose; split by maltase'],
      ['Lactose', 'beta-D-Gal (C1->C4) beta-D-Glc', '+52.5 deg (mutarotates)', 'YES', 'Galactose C-1 locked; Glucose keeps free C-1!'],
      ['Amylose / Amylopectin', 'alpha-1,4 (soluble) / +alpha-1,6 (insol.)', 'Plant Starch (15-20% / 80-85%)', 'Non-Red.', 'Amylose traps I2 deep blue; Glycogen hyper-branched'],
      ['Cellulose', 'beta-1,4 of beta-D-Glucose', 'Insoluble linear sheets', 'Non-Red.', 'Indigestible by human alpha-amylases'],
    ],
    keyTakeaway:
      String.raw`ONLY Sucrose (C1--C2 locked) and Methyl glycosides / Polysaccharides fail Tollens' & Fehling's; D-(-)-fructose ($-92.4^\circ$) stays strongly reducing in alkaline reagent via 1,2-enediol tautomerism!`,
  },
  {
    id: 'tbl-19-3',
    title: String.raw`Amino Acid Properties, Isoelectric Points ($\mathrm{pI}$) & 10 Essential Roster`,
    subtitle: String.raw`Neutral, acidic, basic $\alpha$-amino acids, chirality rules & electrophoresis drift`,
    headers: ['Amino Acid', 'Side-Chain Class', 'Dietary Essential?', 'pKa Constants (1 / 2 / R)', 'Exact pI & Chirality Note'],
    rows: [
      ['Glycine (Gly, G)', 'Neutral (-H)', 'No', '2.34 / 9.60', 'pI = 5.97; ONLY ACHIRAL natural AA!'],
      ['Alanine (Ala, A)', 'Neutral (-CH3)', 'No', '2.34 / 9.69', 'pI = 6.02; Chiral L-configuration'],
      ['Valine (Val, V)', 'Neutral (-iPr)', 'YES (Essential)', '2.32 / 9.62', 'pI = 5.97; Chiral L-configuration'],
      ['Glutamic acid (Glu, E)', 'Acidic (2 -COOH)', 'No', '2.19 / 9.67 / pKR = 4.25', 'pI = 3.22 (average 2.19 + 4.25 ONLY!)'],
      ['Lysine (Lys, K)', 'Basic (2 -NH2)', 'YES (Essential)', '2.18 / 8.95 / pKR = 10.53', 'pI = 9.74 (average 8.95 + 10.53 ONLY!)'],
      ['10 Essential List', 'PVT TIM HALL', 'All 10 Dietary Must', 'Phe Val Thr Trp Ile Met His Arg Leu Lys', 'All 3 Basic AA (Lys, Arg, His) are essential!'],
    ],
    keyTakeaway:
      String.raw`Never divide three $\mathrm{p}K_a$ numbers by 3: average the two lower values for acidic Glu ($\mathrm{pI}\ 3.22$), the two upper values for basic Lys ($\mathrm{pI}\ 9.74$), and recall Glycine is the ONLY achiral protein amino acid!`,
  },
  {
    id: 'tbl-19-4',
    title: String.raw`Protein Structural Architecture ($1^\circ$ to $4^\circ$), Fibrous/Globular & Denaturation`,
    subtitle: String.raw`Stabilising bonds at each structural tier and what survives boiling/curdling`,
    headers: ['Protein Feature / Level', 'Primary Chemical / Spatial Basis', 'Representative Examples', 'Thermal/Acid Denaturation Effect'],
    rows: [
      ['1 deg Primary Structure', 'Covalent N->C AA sequence (-CONH- planar)', 'Insulin (51 AA), all peptides', 'SURVIVES 100% INTACT during denaturation!'],
      ['2 deg alpha-Helix', 'INTRAMOLECULAR backbone N-H...O=C H-bonds', 'alpha-Keratin (wool, hair)', 'Unfolded/destroyed by heat or extreme pH'],
      ['2 deg beta-Pleated Sheet', 'INTERMOLECULAR backbone H-bonds across chains', 'Silk fibroin', 'Unfolded/disrupted into random coils'],
      ['3 deg Tertiary Structure', 'Disulfide (-S-S-), H-bonds, ionic & vdW 3D folds', 'Myoglobin, globular enzymes', 'Destroyed completely; abolishes bio-activity'],
      ['4 deg Quaternary Assembly', 'Non-covalent packing of >=2 polypeptide chains', 'Haemoglobin (2 alpha + 2 beta)', 'Subunits dissociate and coagulate'],
      ['Fibrous vs Globular', 'Parallel insoluble ropes vs soluble spheres', 'Keratin/Myosin vs Insulin/Albumin', 'Egg white boil & milk curdling coagulate globules'],
    ],
    keyTakeaway:
      String.raw`Denaturation destroys secondary ($2^\circ$) and tertiary ($3^\circ$) folds plus biological function while preserving covalent primary ($1^\circ$) sequence intact; $\alpha$-helix uses intramolecular H-bonds whereas $\beta$-sheets use intermolecular H-bonds!`,
  },
  {
    id: 'tbl-19-5',
    title: String.raw`NCERT Enzymes, Biocatalytic Specificity & $E_a$ Kinetic Barrier Drop`,
    subtitle: String.raw`Water-soluble globular catalysts operating around $310\text{ K}$ ($\mathrm{pH}\ 5-7$)`,
    headers: ['Enzyme / Mechanism', 'Substrate Acted Upon', 'Product / Kinetic Metric', 'Key Exam Concept'],
    rows: [
      ['Maltase', 'Maltose (alpha-1,4)', '2 x alpha-D-(+)-Glucose', 'Rejects beta-1,4 cellulose & sucrose (substrate specific!)'],
      ['Invertase (Sucrase)', 'Sucrose (+66.5 deg)', 'Glucose + Fructose (-20 deg)', 'Drops Ea from 6.22 (H+) down to 2.15 kJ/mol (NCERT)!'],
      ['Urease', 'Urea (NH2CONH2)', '2 NH3 + CO2', 'Zero activity even toward substituted N-methylurea'],
      ['Oxidoreductases', 'Coupled redox substrates', 'Simultaneous oxid. & red.', 'Class-named by catalysed reaction mechanism'],
      ['T & pH Optima', '~310 K (37 C), pH 5-7', 'Bell-shaped activity maximum', 'Drops sharply above ~330 K due to enzyme denaturation'],
    ],
    keyTakeaway:
      String.raw`Globular enzymes lower $E_a$ via temporary ES complex (sucrose: $6.22 \to 2.15\text{ kJ mol}^{-1}$ NCERT) without shifting $K_{\mathrm{eq}}$ or $\Delta G$, peaking near $310\text{ K}$ before thermal denaturation collapses rate!`,
  },
  {
    id: 'tbl-19-6',
    title: String.raw`Complete NCERT Vitamins Table: Chemical Names, Storage & Deficiency Pathologies`,
    subtitle: String.raw`Lipophilic liver reserves ($\mathrm{A, D, E, K}$) vs urine-excreted ($\mathrm{B, C}$) and Cobalt-bearing $\mathrm{B_{12}}$ exception`,
    headers: ['Vitamin', 'Chemical Name', 'Solubility / Body Storage', 'NCERT Deficiency Disease'],
    rows: [
      ['Vitamin A', 'Retinol', 'Fat-Soluble (Liver stored)', 'Xerophthalmia (cornea hardening) & Night blindness'],
      ['Vitamin B1', 'Thiamine', 'Water-Soluble (Excreted daily)', 'Beri-beri (loss of appetite, retarded growth)'],
      ['Vitamin B2', 'Riboflavin', 'Water-Soluble (Excreted daily)', 'Cheilosis (fissuring at lip corners), burning eyes'],
      ['Vitamin B6', 'Pyridoxine', 'Water-Soluble (Excreted daily)', 'Convulsions'],
      ['Vitamin B12', 'Cyanocobalamin (Co)', 'Water-Soluble (STORED IN LIVER!)', 'Pernicious anaemia (RBC deficiency in haemoglobin)'],
      ['Vitamin C', 'Ascorbic acid (heat-labile)', 'Water-Soluble (Excreted daily)', 'Scurvy (bleeding gums)'],
      ['Vitamin D', 'Calciferol (UV-B skin)', 'Fat-Soluble (Liver/Adipose)', 'Rickets (child bone bend) & Osteomalacia (adult soft bone)'],
      ['Vitamin E', 'Tocopherol', 'Fat-Soluble (Adipose)', 'Increased fragility of RBCs & muscular weakness'],
      ['Vitamin K', 'Phylloquinone', 'Fat-Soluble (Liver stored)', 'Increased blood clotting time'],
    ],
    keyTakeaway:
      String.raw`Vitamins $\mathrm{A, D, E, K}$ store in liver/adipose tissue while B-complex & C excrete in urine daily -- EXCEPT Cobalt-coordinated Vitamin $\mathrm{B_{12}}$ (pernicious anaemia), which stores in human liver!`,
  },
  {
    id: 'tbl-19-7',
    title: String.raw`DNA vs RNA Molecular Inventory, Chargaff Law & Cellular RNAs`,
    subtitle: String.raw`Pentose C-2' split, Purines/Pyrimidines, $3^\prime \to 5^\prime$ phosphodiester bonds & $2\text{ vs }3$ H-bonds`,
    headers: ['Property / Component', 'DNA (Double-Stranded Helix)', 'RNA (Single-Stranded Polymer)', 'Critical Diagnostic / Quantitative Rule'],
    rows: [
      ['Pentose Sugar (C-2)', 'beta-D-2-Deoxyribose (C-2 has -H)', 'beta-D-Ribose (C-2 has -OH)', 'C-2 hydroxyl makes RNA alkaline-labile vs stable DNA'],
      ['Purine Bases (2 rings)', 'Adenine (A), Guanine (G)', 'Adenine (A), Guanine (G)', '2-ring bicyclic purines always pair with 1-ring pyrimidines'],
      ['Pyrimidine Bases (1 ring)', 'Cytosine (C), THYMINE (T)', 'Cytosine (C), URACIL (U)', 'T lacks in RNA; U lacks in DNA (T = 5-methyluracil)'],
      ['Monomer & Backbone Link', String.raw`\text{Nucleotide } (+5^\prime\text{-PO}_4)`, String.raw`3^\prime \to 5^\prime\text{ Phosphodiester}`, 'Nucleoside = Sugar + Base ONLY (zero phosphate!)'],
      ['Chargaff & H-Bonds', 'A=T (2 H), G===C (3 H); [A+G]=[T+C]', 'NO Chargaff molar equalities', 'Higher %(G+C) gives higher helix melting temperature Tm'],
      ['Biological Role / Types', 'Heredity replication; DNA fingerprinting', 'mRNA (codon), rRNA (ribosome), tRNA (AA)', 'Every somatic human cell holds identical DNA repeat print'],
    ],
    keyTakeaway:
      String.raw`Remember NucleoSide (no P) vs NucleoTide ($5^\prime$-P) bridged via $3^\prime \to 5^\prime$ phosphodiester chains, antiparallel DNA pairing $\mathrm{A=T}$ (2 H) vs $\mathrm{G\equiv C}$ (3 H), and zero Chargaff restriction on single-stranded RNA!`,
  },
  {
    id: 'tbl-19-8',
    title: String.raw`Endocrine Hormones Matrix: Chemical Classes, Glands & Clinical Disorders`,
    subtitle: String.raw`Trace blood-borne intercellular messengers across pancreas, thyroid, adrenals & gonads`,
    headers: ['Hormone Name', 'NCERT Chemical Class', 'Origin Gland', 'Primary Physiological Action & Deficiency Disorder'],
    rows: [
      ['Insulin / Glucagon', 'Polypeptides', 'Pancreas (Islets)', 'Insulin lowers glucose (deficit -> Diabetes mellitus); Glucagon raises'],
      ['Thyroxine (T4)', 'Amino-Acid Derivative (I2)', 'Thyroid Gland', 'Maintains BMR & growth; low dietary I- -> Hypothyroidism & Goitre'],
      ['Epinephrine (Adrenaline)', 'Amino-Acid Derivative', 'Adrenal Medulla', 'Emergency fight-or-flight: boosts pulse, BP & glycogenolysis'],
      ['Gluco / Mineralocorticoids', 'Steroids (Cholesterol core)', 'Adrenal Cortex', 'Carb/salt homeostasis; cortex failure -> Addison disease (fatal!)'],
      ['Testosterone / Estradiol / Progesterone', 'Steroids (Sex hormones)', 'Gonads (Testes / Ovaries)', 'Secondary sex traits; Progesterone primes uterus for implantation'],
    ],
    keyTakeaway:
      String.raw`Memorise all three structural splits cleanly: Polypeptides (Insulin, Glucagon), Amino-Acid Derivatives (iodinated Thyroxine, Adrenaline), and Steroids (Sex hormones + Adrenal Cortex corticoids $\implies$ Addison's)!`,
  },
];

// =========================================================================
// PART C: 25 HIGH-RISK EXAM TRAPS (EXAMINER MISCONCEPTIONS)
// =========================================================================

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'tr-19-01',
    category: 'Carbohydrate Definition Trap',
    severity: 'critical',
    title: String.raw`Treating $\mathrm{C_x(H_2O)_y}$ as Universal Test for Carbohydrates`,
    description:
      String.raw`Both biological sugars violating 2:1 H:O and simple non-sugar organics obeying $\mathrm{C_x(H_2O)_y}$ expose the outdated definition.`,
    wrongAssumption:
      String.raw`Ticking acetic acid ($\mathrm{C_2(H_2O)_2}$) as a sugar, or rejecting rhamnose ($\mathrm{C_6H_{12}O_5}$) / deoxyribose ($\mathrm{C_5H_{10}O_4}$).`,
    correctRule:
      String.raw`Carbohydrates are optically active polyhydroxy aldehydes or ketones (or hydrolysates thereof): rhamnose and 2-deoxyribose ARE true carbohydrates while acetic acid and formaldehyde are NOT.`,
    trapScenario:
      String.raw`Q: Which compound satisfies $\mathrm{C_x(H_2O)_y}$ yet is NOT a carbohydrate? Acetic acid ($\mathrm{CH_3COOH}$)!`,
  },
  {
    id: 'tr-19-02',
    category: 'Br2/H2O vs HNO3 Glucose Oxidation',
    severity: 'critical',
    title: String.raw`Confusing Mild Bromine Water ($\to$ Gluconic) with Conc. $\mathrm{HNO_3}$ ($\to$ Saccharic)`,
    description:
      String.raw`Both reagents oxidise D-glucose cleanly in NCERT, establishing two distinct terminal functional groups.`,
    wrongAssumption:
      String.raw`Writing dicarboxylic saccharic acid from $\mathrm{Br_2/H_2O}$, or monocarboxylic gluconic acid from hot $\mathrm{conc.\ HNO_3}$.`,
    correctRule:
      String.raw`Mild $\mathrm{Br_2/H_2O}$ oxidises ONLY C-1 ($\mathrm{-CHO \to -COOH}$) giving Gluconic acid; strong $\mathrm{conc.\ HNO_3}$ oxidises BOTH C-1 and C-6 ($\mathrm{-CH_2OH}$) giving dicarboxylic Saccharic acid!`,
    trapScenario:
      String.raw`Q: Treating gluconic acid further with conc. $\mathrm{HNO_3}$ proves which structural feature of glucose? Presence of a terminal primary alcohol ($\mathrm{-CH_2OH}$) at C-6!`,
  },
  {
    id: 'tr-19-03',
    category: 'Pentaacetate & Cyclic Proof',
    severity: 'critical',
    title: String.raw`Expecting Glucose Pentaacetate to React with Hydroxylamine ($\mathrm{NH_2OH}$)`,
    description:
      String.raw`Since free D-glucose yields an oxime with $\mathrm{NH_2OH}$, students extend that behaviour to acetylated glucose.`,
    wrongAssumption:
      String.raw`Claiming glucose pentaacetate condenses with $\mathrm{NH_2OH}$ into pentaacetyl glucoxime.`,
    correctRule:
      String.raw`Acetylating C-1 hemiacetal locks the 6-membered pyranose ring permanently closed (no free $\mathrm{-CHO}$ left!), so glucose pentaacetate completely FAILS to react with $\mathrm{NH_2OH}$!`,
    trapScenario:
      String.raw`Q: List the three experimental observations that disproved an open-chain glucose aldehyde structure: Negative Schiff test, no $\mathrm{NaHSO_3}$ adduct, and Pentaacetate failing $\mathrm{NH_2OH}$!`,
  },
  {
    id: 'tr-19-04',
    category: 'D/L vs Optical Rotation (+)/(-)',
    severity: 'high',
    title: String.raw`Assuming "D" Means Dextrorotatory ($+$) and "L" Means Laevorotatory ($-$)`,
    description:
      String.raw`Capital D/L notation designates Fischer stereochemistry whereas $(+)/(-)$ records optical rotation experiment.`,
    wrongAssumption:
      String.raw`Predicting D-fructose must rotate plane-polarised light to the right ($+$) because its prefix is D.`,
    correctRule:
      String.raw`D/L tracks only whether the lowest chiral carbon (C-5 $\mathrm{-OH}$) matches D-(+)-glyceraldehyde; D-(-)-fructose is strongly laevorotatory ($-92.4^\circ$) yet still belongs to D-series!`,
    trapScenario:
      String.raw`Q: Hydrolysis of D-(+)-sucrose gives D-(+)-glucose and which natural isomer of fructose? D-(-)-fructose!`,
  },
  {
    id: 'tr-19-05',
    category: 'Anomers vs Enantiomers vs Epimers',
    severity: 'critical',
    title: String.raw`Calling $\alpha$-D-Glucose and $\beta$-D-Glucose Enantiomers Instead of Anomers`,
    description:
      String.raw`Opposite $\alpha$ and $\beta$ labels mislead students into treating mutarotating pairs as mirror images.`,
    wrongAssumption:
      String.raw`Defining $\alpha$- and $\beta$-D-(+)-glucopyranose as an enantiomeric ($d/l$) pair.`,
    correctRule:
      String.raw`C-2, C-3, C-4, and C-5 stay identical -- $\alpha$ ($+112^\circ$) and $\beta$ ($+19^\circ$) differ strictly at the new C-1 hemiacetal carbon $\implies$ Anomers (a special class of diastereomers)!`,
    trapScenario:
      String.raw`Q: What stereochemical relationship links D-Glucose and D-Mannose vs $\alpha$-D-Glucose and $\beta$-D-Glucose? C-2 Epimers vs C-1 Anomers!`,
  },
  {
    id: 'tr-19-06',
    category: 'Fructose Reducing Sugar Trap',
    severity: 'critical',
    title: String.raw`Marking D-(-)-Fructose Non-Reducing Because Its Open Chain Has a Ketone`,
    description:
      String.raw`Textbook rules teach simple ketones resist Tollens' and Fehling's mild oxidation, prompting students to misclassify fructose.`,
    wrongAssumption:
      String.raw`Choosing fructose alongside sucrose as a non-reducing sugar in Tollens' reagent.`,
    correctRule:
      String.raw`Fructose is an $\alpha$-hydroxy ketone that undergoes rapid Lobry de Bruyn--van Ekenstein 1,2-enediol tautomerism in alkaline Tollens'/Fehling's reagent into glucose/mannose $\implies$ STRONGLY REDUCING!`,
    trapScenario:
      String.raw`Q: Which reagent differentiates Glucose and Fructose cleanly without alkaline isomerisation? Mild acidic/neutral Bromine water ($\mathrm{Br_2/H_2O}$ oxidises ONLY glucose)!`,
  },
  {
    id: 'tr-19-07',
    category: 'Disaccharide Reducing Matrix',
    severity: 'critical',
    title: String.raw`Marking Maltose or Lactose Non-Reducing Alongside Sucrose`,
    description:
      String.raw`Students over-generalise sucrose's behaviour onto all disaccharides, forgetting to check which carbons form the glycosidic link.`,
    wrongAssumption:
      String.raw`Stating all disaccharides fail Fehling's solution before acid hydrolysis.`,
    correctRule:
      String.raw`Sucrose links C-1 (glucose) straight to C-2 (fructose) leaving ZERO free anomeric carbon (non-reducing!); Maltose ($\alpha$-1,4) and Lactose ($\beta$-1,4 Gal-Glc) preserve a free C-1 hemiacetal on glucose (BOTH reducing!).`,
    trapScenario:
      String.raw`Q: In lactose ($\beta$-1,4), hydrolysis gives galactose and glucose -- which sugar ring provides the free reducing C-1 before hydrolysis? Glucose!`,
  },
  {
    id: 'tr-19-08',
    category: 'Invert Sugar Rotation Math',
    severity: 'high',
    title: String.raw`Swapping Sucrose Invert Sugar Optical Rotation Numbers or Sign`,
    description:
      String.raw`Positive glucose rotation ($+52.5^\circ$) vs negative fructose rotation ($-92.4^\circ$) flips the overall sign after hydrolysis.`,
    wrongAssumption:
      String.raw`Thinking invert sugar shifts from negative to positive, or staying dextrorotatory after hydrolysis.`,
    correctRule:
      String.raw`Intact dextrorotatory sucrose ($+66.5^\circ$) splits into equimolar D-(+)-glucose ($+52.5^\circ$) + stronger laevo D-(-)-fructose ($-92.4^\circ$), yielding net laevorotatory $-20^\circ$ invert sugar!`,
    trapScenario:
      String.raw`Q: Why does sucrose hydrolysis by invertase produce an "invert sugar" mixture? Because optical rotation sign flips from $+66.5^\circ$ (dextro) to $-20^\circ$ (laevo)!`,
  },
  {
    id: 'tr-19-09',
    category: 'Amylose vs Amylopectin',
    severity: 'high',
    title: String.raw`Reversing Water Solubility & Share Between Amylose and Amylopectin`,
    description:
      String.raw`Because amylopectin forms the majority ($80-85\%$) of starch, students guess it is the soluble iodine-testing fraction.`,
    wrongAssumption:
      String.raw`Calling amylopectin water-soluble and claiming amylose makes up $80\%$ of starch.`,
    correctRule:
      String.raw`Amylose ($15-20\%$) is linear ($\alpha$-1,4), water-SOLUBLE, and forms the deep blue helix complex with $\mathrm{I_2}$; Amylopectin ($80-85\%$) is $\alpha$-1,4 + $\alpha$-1,6 branched and water-INSOLUBLE!`,
    trapScenario:
      String.raw`Q: Compare glycogen and amylopectin structurally: Both are branched $\alpha$-1,4 / $\alpha$-1,6 polymers of $\alpha$-D-glucose, with animal glycogen being more densely branched!`,
  },
  {
    id: 'tr-19-10',
    category: 'Cellulose Anomer & Digestion',
    severity: 'medium',
    title: String.raw`Saying Cellulose Uses $\alpha$-D-Glucose or Digests via Salivary Amylase`,
    description:
      String.raw`Starch and cellulose both give solely D-glucose upon acid hydrolysis, hiding the critical $\alpha$ vs $\beta$ bond flip.`,
    wrongAssumption:
      String.raw`Writing $\alpha$-1,4 links for cellulose or assuming human $\alpha$-amylase cleaves plant cell walls.`,
    correctRule:
      String.raw`Cellulose links $\beta$-D-(+)-glucose via linear $\beta$-1,4 glycosidic bonds into tightly H-bonded ribbons; human $\alpha$-amylases are stereochemically inert toward $\beta$-1,4 links!`,
    trapScenario:
      String.raw`Q: Which structural polymer is the most abundant organic substance in plants yet resists digestion in human GI tract? Cellulose!`,
  },
  {
    id: 'tr-19-11',
    category: 'Glycine Achiral Exception',
    severity: 'critical',
    title: String.raw`Counting Glycine as Optically Active Among Natural Amino Acids`,
    description:
      String.raw`Remembering "all amino acids are chiral L-isomers" forgets the simplest amino acid ($R = H$).`,
    wrongAssumption:
      String.raw`Selecting L-glycine as an optically active chiral crystal showing specific rotation.`,
    correctRule:
      String.raw`Glycine ($\mathrm{H_2N-CH_2-COOH}$) carries two identical hydrogens on $\alpha$-C and is the ONLY optically inactive (achiral) proteinogenic amino acid! All 19 chiral others belong to L-series.`,
    trapScenario:
      String.raw`Q: Out of Alanine, Glycine, Valine, Glutamic acid, and Lysine, how many rotate plane-polarised light? Four (all except Glycine)!`,
  },
  {
    id: 'tr-19-12',
    category: 'Isoelectric Point pI Formula',
    severity: 'critical',
    title: String.raw`Averaging All Three $\mathrm{p}K_a$ Values ($\div 3$) When Computing $\mathrm{pI}$ for Glu/Lys`,
    description:
      String.raw`Trifunctional amino acids print three $\mathrm{p}K_a$ constants ($\mathrm{p}K_{a1}, \mathrm{p}K_{a2}, \mathrm{p}K_R$), baiting students into taking an arithmetic mean of all three.`,
    wrongAssumption:
      String.raw`Calculating Lysine $\mathrm{pI} = (2.18 + 8.95 + 10.53)/3 = 7.22$.`,
    correctRule:
      String.raw`ALWAYS discard the extreme step and average strictly the two transitions straddling the neutral zwitterion: Acidic Glu $\to (2.19+4.25)/2 = 3.22$; Basic Lys $\to (8.95+10.53)/2 = 9.74$!`,
    trapScenario:
      String.raw`Q: At $\mathrm{pH} = 6.0$, where do Lys ($\mathrm{pI}\ 9.74$) and Glu ($\mathrm{pI}\ 3.22$) drift in electrophoresis? Lys (+ve cation) goes to Cathode ($-$); Glu (-ve anion) goes to Anode ($+$)!`,
  },
  {
    id: 'tr-19-13',
    category: 'Peptide Bond Counting',
    severity: 'medium',
    title: String.raw`Saying a Tripeptide Contains 3 Peptide Bonds Instead of 2 Bonds`,
    description:
      String.raw`Greek prefixes tri-, tetra-, and penta- label the amino acid count, NOT the amide link count.`,
    wrongAssumption:
      String.raw`Writing 3 peptide bonds for tripeptide Gly-Ala-Val or treating Gly-Ala = Ala-Gly.`,
    correctRule:
      String.raw`A linear $k$-peptide contains $k$ amino-acid residues linked by $k-1$ planar $-\mathrm{CO-NH}-$ peptide bonds (tripeptide = 3 residues, 2 peptide bonds!). Also Gly-Ala $\neq$ Ala-Gly!`,
    trapScenario:
      String.raw`Q: How many water molecules eliminate when synthesizing one linear polypeptide chain of Insulin ($51$ amino acids, $2$ separate chains)? Total peptide bonds = $51 - 2 = 49$ bonds!`,
  },
  {
    id: 'tr-19-14',
    category: 'Alpha-Helix vs Beta-Sheet H-Bonds',
    severity: 'critical',
    title: String.raw`Swapping Intramolecular vs Intermolecular H-Bonds Between $\alpha$-Helix & $\beta$-Sheet`,
    description:
      String.raw`Both $2^\circ$ structures rely exclusively on amide hydrogen bonds, differing purely in intra-chain vs inter-chain topology.`,
    wrongAssumption:
      String.raw`Attributing intermolecular H-bonds to $\alpha$-helix or intramolecular H-bonds to $\beta$-pleated sheets.`,
    correctRule:
      String.raw`Right-handed $\alpha$-helix spirals via INTRAMOLECULAR H-bonds along one chain ($\mathrm{NH \to O=C}$); $\beta$-pleated sheets zip parallel/antiparallel adjacent chains via INTERMOLECULAR H-bonds!`,
    trapScenario:
      String.raw`Q: Identify the secondary protein motif present in wool/keratin ($\alpha$-helix, intramolecular H) vs silk fibroin ($\beta$-pleated sheet, intermolecular H)!`,
  },
  {
    id: 'tr-19-15',
    category: 'Denaturation Survival Law',
    severity: 'critical',
    title: String.raw`Claiming Boiled Egg / Acid Milk Denaturation Breaks $1^\circ$ Peptide Bonds`,
    description:
      String.raw`Visible physical coagulation of soluble egg white looks drastic, tempting students to report total covalent bond rupture.`,
    wrongAssumption:
      String.raw`Stating denaturation disrupts primary, secondary, and tertiary structures equally.`,
    correctRule:
      String.raw`Denaturation destroys secondary ($2^\circ$) and tertiary ($3^\circ$) globule folding and kills biological activity while leaving covalent primary ($1^\circ$) sequence 100% INTACT!`,
    trapScenario:
      String.raw`Q: During coagulation of egg white on heating, which protein level escapes rupture? Primary ($1^\circ$) structure!`,
  },
  {
    id: 'tr-19-16',
    category: 'Enzyme Equilibrium & Thermal Fall',
    severity: 'high',
    title: String.raw`Saying Enzymes Shift Chemical Equilibrium ($K_{\mathrm{eq}}$) or Never Denature at $350\text{ K}$`,
    description:
      String.raw`Applying pure non-protein catalysis intuition or Arrhenius scaling overlooks enzymes' globular tertiary sensitivity.`,
    wrongAssumption:
      String.raw`Claiming sucrase increases equilibrium yield of invert sugar or runs faster at $373\text{ K}$ than $310\text{ K}$.`,
    correctRule:
      String.raw`Enzymes lower activation energy $E_a$ (sucrose: $6.22 \to 2.15\text{ kJ/mol}$) keeping $\Delta G$ & $K_{\mathrm{eq}}$ unchanged, peaking near $310\text{ K}$ before thermal denaturation destroys the active site!`,
    trapScenario:
      String.raw`Q: Compare hydrolysis of urea by urease vs N-methylurea by urease: Urease fails methylurea completely (extreme substrate specificity)!`,
  },
  {
    id: 'tr-19-17',
    category: 'Vitamin B12 Liver Exception',
    severity: 'critical',
    title: String.raw`Stating ZERO Water-Soluble Vitamins Can Be Stored Inside the Human Body`,
    description:
      String.raw`Textbook rules stress daily replenishment of water-soluble B/C vitamins, setting up NCERT's single major exception.`,
    wrongAssumption:
      String.raw`Treating Vitamin $\mathrm{B_{12}}$ identically to Vitamin C as completely non-storable and urine-flushed.`,
    correctRule:
      String.raw`Vitamins A, D, E, K store in liver/adipose; B-complex & C excrete in urine daily EXCEPT water-soluble Vitamin $\mathrm{B_{12}}$ (Cobalt-bearing cyanocobalamin), which IS stored in human liver!`,
    trapScenario:
      String.raw`Q: Name the single water-soluble vitamin stored in our liver, its transition metal atom, and its deficiency disease: Vitamin $\mathrm{B_{12}}$, Cobalt ($\mathrm{Co}$), Pernicious anaemia!`,
  },
  {
    id: 'tr-19-18',
    category: 'B-Vitamin Disease Mix-up',
    severity: 'high',
    title: String.raw`Swapping Deficiencies Across $\mathrm{B_1}$, $\mathrm{B_2}$, $\mathrm{B_6}$, $\mathrm{B_{12}}$, and Vitamin C`,
    description:
      String.raw`B-complex indices cluster tightly in NCERT tables and are regularly shuffled in four-row matching questions.`,
    wrongAssumption:
      String.raw`Matching $\mathrm{B_1}$ with Cheilosis, $\mathrm{B_2}$ with Convulsions, or $\mathrm{B_6}$ with Beri-beri.`,
    correctRule:
      String.raw`NCERT exact key: $\mathrm{B_1}$ (Thiamine) $\to$ Beri-beri; $\mathrm{B_2}$ (Riboflavin) $\to$ Cheilosis; $\mathrm{B_6}$ (Pyridoxine) $\to$ Convulsions; $\mathrm{B_{12}}$ $\to$ Pernicious anaemia; C (Ascorbic acid) $\to$ Scurvy.`,
    trapScenario:
      String.raw`Q: Cheilosis (cracking lip corners) stems from deficiency of which vitamin? Riboflavin (Vitamin $\mathrm{B_2}$)!`,
  },
  {
    id: 'tr-19-19',
    category: 'Thymine vs Thiamine Homophone',
    severity: 'high',
    title: String.raw`Confusing DNA Pyrimidine Thymine with Vitamin $\mathrm{B_1}$ Thiamine`,
    description:
      String.raw`Identical sound and single-letter spelling divergence trap hurried readers in nucleic vs vitamin questions.`,
    wrongAssumption:
      String.raw`Writing Thiamine inside DNA base pairing, or listing Thymine as anti-beri-beri vitamin.`,
    correctRule:
      String.raw`Thymine (5-methyluracil, ZERO sulfur!) is the DNA-exclusive pyrimidine base; Thiamine (contains sulfur thiazole ring!) is Vitamin $\mathrm{B_1}$!`,
    trapScenario:
      String.raw`Q: Identify the heterocyclic nitrogen base exclusive to DNA (Thymine) vs the vitamin preventing Beri-beri (Thiamine)!`,
  },
  {
    id: 'tr-19-20',
    category: 'Nucleoside vs Nucleotide',
    severity: 'critical',
    title: String.raw`Mixing Up Nucleoside (No Phosphate) vs Nucleotide ($+5^\prime\text{-PO}_4$) or $3^\prime \to 5^\prime$ Link`,
    description:
      String.raw`One-letter difference ("s" vs "t") and polysaccharide $1 \to 4$ memory trap students cleanly on polynucleotide geometry.`,
    wrongAssumption:
      String.raw`Defining nucleoside as Sugar + Base + Phosphate, or linking DNA nucleotides at C-1' to C-4'.`,
    correctRule:
      String.raw`Nucleoside = Base at C-1' + Pentose (NO phosphate); Nucleotide = Nucleoside + $5^\prime$-phosphate ester; polymer backbone runs strictly along $3^\prime \to 5^\prime$ phosphodiester bridges!`,
    trapScenario:
      String.raw`Q: Complete hydrolysis of ATP / DNA yields pentose, nitrogen base, and what third inorganic acid? Phosphoric acid ($\mathrm{H_3PO_4}$)!`,
  },
  {
    id: 'tr-19-21',
    category: 'RNA Base & Chargaff Error',
    severity: 'high',
    title: String.raw`Placing Thymine in RNA or Enforcing Chargaff $[A]=[U], [G]=[C]$ on Single-Stranded RNA`,
    description:
      String.raw`Students import double-stranded DNA base-ratio constraints automatically onto RNA molecules.`,
    wrongAssumption:
      String.raw`Calculating RNA $[U] = [A]$ and $[G] = [C]$, or naming 2-deoxyribose inside mRNA.`,
    correctRule:
      String.raw`RNA carries $\beta$-D-ribose ($2^\prime$-OH) and Uracil ($\mathrm{U}$, zero Thymine) and is single-stranded -- so Chargaff molar equalities ($[A]=[T], [G]=[C]$) apply ONLY to double-stranded DNA!`,
    trapScenario:
      String.raw`Q: Two nucleic acid bases absent from RNA vs DNA respectively? Thymine is absent from RNA; Uracil is absent from DNA!`,
  },
  {
    id: 'tr-19-22',
    category: 'Antiparallel Polarity Flip',
    severity: 'high',
    title: String.raw`Forgetting Antiparallel Strand Reversal ($5^\prime \to 3^\prime$ vs $3^\prime \to 5^\prime$)`,
    description:
      String.raw`Transcribing A->T and G->C letter-by-letter gives the $3^\prime \to 5^\prime$ complement, whereas MCQ answers often list $5^\prime \to 3^\prime$!`,
    wrongAssumption:
      String.raw`Writing DNA strands parallel ($5^\prime \to 3^\prime$ beside $5^\prime \to 3^\prime$) or forgetting to reverse direction when requested $5^\prime \to 3^\prime$.`,
    correctRule:
      String.raw`Duplex DNA strands run strictly antiparallel: complementary to $5^\prime$-ATGCCG-$3^\prime$ is $3^\prime$-TACGGC-$5^\prime$, which reads from $5^\prime \to 3^\prime$ as CGGCAT!`,
    trapScenario:
      String.raw`Q: Check BOTH $3^\prime \to 5^\prime$ and $5^\prime \to 3^\prime$ polarity labels carefully before choosing the complementary strand in exam options!`,
  },
  {
    id: 'tr-19-23',
    category: 'G=C vs A=T H-Bonds & Tm',
    severity: 'high',
    title: String.raw`Assigning Equal H-Bonds to A=T and G$\equiv$C or Misapplying Chargaff Ratios`,
    description:
      String.raw`Total H-bonds and helix denaturation stability depend directly on G-C triple-H-bond density.`,
    wrongAssumption:
      String.raw`Thinking $(\mathrm{A}+\mathrm{T})/(\mathrm{G}+\mathrm{C}) = 1$ holds universally, or giving G-C only 2 H-bonds.`,
    correctRule:
      String.raw`$\mathrm{A=T}$ forms 2 H-bonds while $\mathrm{G\equiv C}$ forms 3 H-bonds: $(\mathrm{A}+\mathrm{G})/(\mathrm{T}+\mathrm{C}) = 1$ always, whereas high $\%(\mathrm{G}+\mathrm{C})$ dramatically raises melting point $T_m$!`,
    trapScenario:
      String.raw`Q: Which 100-bp DNA melts at the highest $T_m$: Sample X ($30\%$ A) or Sample Y ($15\%$ A)? Sample Y holds $35\%$ G+C each ($70\%$ G+C vs $40\%$ in X) $\implies$ far higher $T_m$!`,
  },
  {
    id: 'tr-19-24',
    category: 'Hormone Chemical Class Trap',
    severity: 'critical',
    title: String.raw`Classifying Insulin as a Steroid or Thyroxine/Adrenaline as Polypeptides`,
    description:
      String.raw`NCERT highlights three structural classes of hormones whose physiological names hide their chemical skeletons.`,
    wrongAssumption:
      String.raw`Grouping Insulin under steroids (or Adrenaline and Thyroxine under proteins/peptides).`,
    correctRule:
      String.raw`Insulin & Glucagon = Polypeptides; Epinephrine (Adrenaline), Norepinephrine & Thyroxine (iodinated!) = Amino-Acid Derivatives (tyrosine); Sex hormones & Corticoids = Steroids!`,
    trapScenario:
      String.raw`Q: Classify Testosterone, Glucagon, Epinephrine, Progesterone, and Thyroxine accurately into NCERT's 3 structural hormone classes!`,
  },
  {
    id: 'tr-19-25',
    category: 'Cortex vs Medulla & Goitre',
    severity: 'medium',
    title: String.raw`Confusing Adrenal Cortex Failure (Addison's) with Thyroid Iodine Goitre or Medulla Stress`,
    description:
      String.raw`Adjacent adrenal regions and overlapping endocrine symptoms often confuse clinical disease associations.`,
    wrongAssumption:
      String.raw`Linking Addison's disease to adrenaline excess or blaming simple goitre on pancreatic insulin deficiency.`,
    correctRule:
      String.raw`Low dietary iodine ($\mathrm{I^-}$) drops Thyroxine ($T_4$) causing hypothyroidism & simple goitre; low Adrenal Cortex corticoid steroids causes Addison's disease; low Insulin causes Diabetes mellitus!`,
    trapScenario:
      String.raw`Q: Which trace halogen prevents thyroid simple goitre (Iodide $\mathrm{I^-}$ in table salt), and which gland layer fails in Addison's disease (Adrenal cortex)?`,
  },
];

// =========================================================================
// PART D: 20 WORKED NUMERICAL & PREDICTIVE BENCHMARKS
// =========================================================================

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'nt-19-01',
    title: String.raw`Mutarotation Equilibrium Split of $\alpha$ and $\beta$-D-(+)-Glucopyranose`,
    module: String.raw`Mod 01: Glucose Mutarotation`,
    given: String.raw`Freshly dissolved $\alpha$-D-glucose exhibits $[\alpha]_D = +112^\circ$ and $\beta$-D-glucose exhibits $[\alpha]_D = +19^\circ$; aqueous equilibrium settles at $+52.5^\circ$. Calculate exact equilibrium $\%$.`,
    formula: String.raw`112\,x_\alpha + 19\,(1 - x_\alpha) = 52.5`,
    calculation: String.raw`93\,x_\alpha = 52.5 - 19 = 33.5 \implies x_\alpha = \frac{33.5}{93} = 0.3602\;(36\%);\qquad x_\beta = 1 - 0.36 = 0.64\;(64\%)`,
    result: String.raw`Equilibrium mixture contains $36\%\ \alpha$-D-(+)-glucopyranose and $64\%\ \beta$-D-(+)-glucopyranose`,
    unit: String.raw`\text{mol \%}`,
    keyTakeaway:
      String.raw`Equatorial orientation of ALL five bulky substituents (including C-1 $\mathrm{-OH}$) in $\beta$-D-glucopyranose makes it ~$1.8\times$ more stable in water than the axial $\alpha$-anomer!`,
  },
  {
    id: 'nt-19-02',
    title: String.raw`Invert Sugar Hydrolysis Optical Sign Reversal & Specific Rotation Calculation`,
    module: String.raw`Mod 02: Sucrose & Invert Sugar`,
    given: String.raw`Pure cane sugar (Sucrose, $+66.5^\circ$) undergoes complete invertase hydrolysis giving $1:1$ molar D-(+)-glucose ($+52.5^\circ$, $M=180$) and D-(-)-fructose ($-92.4^\circ$, $M=180$).`,
    formula: String.raw`[\alpha]_{\text{net}} = \frac{[\alpha]_{\text{Glc}} + [\alpha]_{\text{Fru}}}{2};\qquad m_{\text{hexose each}} = m_{\text{sucrose}} \times \frac{180}{342}`,
    calculation: String.raw`[\alpha]_{\text{net}} = \frac{+52.5 + (-92.4)}{2} = \frac{-39.9}{2} = -19.95^\circ \approx -20^\circ\;\;(\text{from } +66.5^\circ \text{ dextro!})`,
    result: String.raw`Optical rotation flips dramatically from $+66.5^\circ$ (dextro) to $-20^\circ$ (laevo invert sugar), turning Tollens' test positive!`,
    unit: String.raw`\mathrm{^\circ}`,
    keyTakeaway:
      String.raw`Because $342\text{ g}$ sucrose consumes $18\text{ g}\ \mathrm{H_2O}$ yielding $180 + 180 = 360\text{ g}$ invert sugar ($105.26\%$ mass gain!), optical sign flips from $+66.5^\circ$ to $-20^\circ$ cleanly.`,
  },
  {
    id: 'nt-19-03',
    title: String.raw`Glucose Pentaacetate Stoichiometry ($\mathrm{Ac_2O}$ Mass Gain Assay)`,
    module: String.raw`Mod 01: Glucose Functional Proofs`,
    given: String.raw`$18.0\text{ g}$ pure D-(+)-glucose ($M = 180\text{ g/mol}$, $0.10\text{ mol}$) acetylated completely with excess acetic anhydride + pyridine at $90\%$ isolated yield.`,
    formula: String.raw`\mathrm{C_6H_7O(OH)_5 + 5\,(CH_3CO)_2O} \longrightarrow \mathrm{C_6H_7O(OCOCH_3)_5 + 5\,CH_3COOH}`,
    calculation: String.raw`M_{\text{pentaacetate}} = 180 + 5(42) = 390\text{ g/mol};\qquad m = 0.10 \times 0.90 \times 390 = 35.1\text{ g}\;(+0.50\text{ mol }\mathrm{Ac_2O}\text{ consumed})`,
    result: String.raw`$35.1\text{ g}$ glucose pentaacetate ($\Delta M = +210\text{ g/mol}$); product fails $\mathrm{NH_2OH}$ oxime formation completely!`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Replacing each $\mathrm{H}$ ($1$) with $\mathrm{CH_3CO}$ ($43$) adds exactly $+42\text{ g/mol}$ per $\mathrm{-OH}$ group: total $+210\text{ g/mol}$ confirms $5$ free hydroxyls in glucose.`,
  },
  {
    id: 'nt-19-04',
    title: String.raw`Lactose ($\beta$-1,4 Gal--Glc) & Maltose Hydrolysis Molar Mass & $\mathrm{Cu_2O}$ Reduction Budget`,
    module: String.raw`Mod 02: Disaccharide Hydrolysis`,
    given: String.raw`Compare $34.2\text{ g}$ ($0.10\text{ mol}$) aqueous Maltose vs $34.2\text{ g}$ ($0.10\text{ mol}$) Sucrose treated with warm Fehling's solution BEFORE and AFTER complete $\mathrm{HCl}$ hydrolysis.`,
    formula: String.raw`1\text{ Free Hemiacetal Reducing End} \xrightarrow{\text{Fehling's}} 1\text{ mol }\mathrm{Cu_2O}\downarrow\;(\text{red ppt},\ M=143\text{ g/mol})`,
    calculation: String.raw`\text{Before hydrol.}:\; \text{Sucrose} = 0\text{ g},\; \text{Maltose} = 0.10 \times 143 = 14.3\text{ g }\mathrm{Cu_2O};\qquad \text{After hydrol.}:\; 0.20\text{ mol sugars}\to 28.6\text{ g each!}`,
    result: String.raw`Before hydrolysis: Sucrose yields $0\text{ g}$ $\mathrm{Cu_2O}$ while Maltose yields $14.3\text{ g}$; after acid hydrolysis BOTH liberate $0.20\text{ mol}$ ($28.6\text{ g}$) $\mathrm{Cu_2O}$!`,
    unit: String.raw`\text{g}\;\mathrm{Cu_2O}`,
    keyTakeaway:
      String.raw`Intact Maltose/Lactose hold 1 free reducing end per disaccharide ($0.10\text{ mol}$), doubling to $0.20\text{ mol}$ after hydrolytic cleavage -- whereas Sucrose jumps from $0 \to 0.20\text{ mol}$!`,
  },
  {
    id: 'nt-19-05',
    title: String.raw`Starch vs Cellulose Complete Acid Hydrolysis Glucose Yield`,
    module: String.raw`Mod 02: Polysaccharides`,
    given: String.raw`$162\text{ g}$ dry starch ($(\mathrm{C_6H_{10}O_5})_n$, anhydroglucose residue $M = 162\text{ g/mol}$, $n = 1.00\text{ mol}$ units) boiled with $\mathrm{dil.\ H_2SO_4}$ at $393\text{ K}$ ($95\%$ yield).`,
    formula: String.raw`\mathrm{(C_6H_{10}O_5)_n + n\,H_2O} \longrightarrow n\;\mathrm{C_6H_{12}O_6}\quad(\text{Glucose } M = 180\text{ g/mol})`,
    calculation: String.raw`m_{\text{theoretical}} = \frac{162}{162}\times 180 = 180\text{ g};\qquad m_{\text{actual}} = 180 \times 0.95 = 171.0\text{ g }\alpha\text{-D-(+)-Glucose}`,
    result: String.raw`$171.0\text{ g}$ D-(+)-glucose ($162\text{ g}$ polysaccharide polymer gains $18\text{ g}$ added water stoichiometrically!)`,
    unit: String.raw`\text{g}`,
    keyTakeaway:
      String.raw`Every polymerised hexose unit sheds $1\;\mathrm{H_2O}$ ($180 - 18 = 162\text{ g/mol}$), so $100\text{ g}$ starch/cellulose theoretically yields $111.1\text{ g}$ free glucose upon full hydrolysis!`,
  },
  {
    id: 'nt-19-06',
    title: String.raw`Neutral & Acidic Amino Acid Isoelectric Point ($\mathrm{pI}$) Calculation (Gly & Glu)`,
    module: String.raw`Mod 03: Isoelectric Point pI`,
    given: String.raw`Compute exact $\mathrm{pI}$ values using engine benchmarks: Glycine ($\mathrm{p}K_{a1}=2.34, \mathrm{p}K_{a2}=9.60$) and Glutamic acid ($\mathrm{p}K_{a1}=2.19, \mathrm{p}K_R=4.25, \mathrm{p}K_{a2}=9.67$).`,
    formula: String.raw`\mathrm{pI}_{\text{Gly}} = \frac{\mathrm{p}K_{a1}+\mathrm{p}K_{a2}}{2};\qquad \mathrm{pI}_{\text{Glu}} = \frac{\mathrm{p}K_{a1}+\mathrm{p}K_R}{2}`,
    calculation: String.raw`\mathrm{pI}_{\text{Gly}} = \frac{2.34 + 9.60}{2} = 5.97;\qquad \mathrm{pI}_{\text{Glu}} = \frac{2.19 + 4.25}{2} = \frac{6.44}{2} = 3.22`,
    result: String.raw`Glycine $\mathrm{pI} = 5.97$; Glutamic acid $\mathrm{pI} = 3.22$ (confirming acidic character far below $\mathrm{pH}\ 7$!)`,
    unit: String.raw`\text{pH units}`,
    keyTakeaway:
      String.raw`For Glutamic/Aspartic acid, the neutral zwitterion sits between $+1 \leftrightarrow 0$ ($\mathrm{p}K_{a1}$) and $0 \leftrightarrow -1$ ($\mathrm{p}K_R$), completely ignoring the side-chain amine $\mathrm{p}K_{a2}=9.67$!`,
  },
  {
    id: 'nt-19-07',
    title: String.raw`Basic Amino Acid Isoelectric Point Calculation (Lysine $\mathrm{pI}$ & Electrophoresis Split)`,
    module: String.raw`Mod 03: Basic AA & Electrophoresis`,
    given: String.raw`Lysine holds $\mathrm{p}K_{a1} = 2.18$, $\mathrm{p}K_{a2} = 8.95$, $\mathrm{p}K_R = 10.53$; Valine holds $\mathrm{pI} = 5.97$; Glu holds $\mathrm{pI} = 3.22$. Run paper electrophoresis at $\mathrm{pH} = 6.0$.`,
    formula: String.raw`\mathrm{pI}_{\text{Lys}} = \frac{\mathrm{p}K_{a2}+\mathrm{p}K_R}{2}`,
    calculation: String.raw`\mathrm{pI}_{\text{Lys}} = \frac{8.95 + 10.53}{2} = \frac{19.48}{2} = 9.74;\qquad \text{At }\mathrm{pH}\ 6.0:\; \text{Glu }(-),\; \text{Val }(0),\; \text{Lys }(+)`,
    result: String.raw`Lysine $\mathrm{pI} = 9.74$; at $\mathrm{pH}\ 6.0$, Glu migrates to Anode ($+$), Valine stays stationary at centre, Lysine migrates to Cathode ($-$)!`,
    unit: String.raw`\text{pI / pole}`,
    keyTakeaway:
      String.raw`A single $\mathrm{pH}\ 6.0$ buffer cleanly separates acidic ($\mathrm{pI}\sim 3$), neutral ($\mathrm{pI}\sim 6$), and basic ($\mathrm{pI}\sim 9.7$) amino acids across all three electrophoretic zones!`,
  },
  {
    id: 'nt-19-08',
    title: String.raw`Peptide Bond Count, Molar Mass & Constitutional Tripeptide Combinatorics`,
    module: String.raw`Mod 04: Peptides & Combinatorics`,
    given: String.raw`Condense three distinct amino acids Gly ($M=75$), Ala ($M=89$), and Val ($M=117$) into a linear tripeptide ($\mathrm{C_xH_yN_3O_4}$). Calculate product molar mass, peptide link count & distinct sequence isomers.`,
    formula: String.raw`N_{\text{links}} = k - 1;\qquad M_{\text{peptide}} = \sum M_i - 18\,(k-1);\qquad N_{\text{unique isomers}} = k!`,
    calculation: String.raw`N_{\text{links}} = 3 - 1 = 2\text{ bonds};\quad M = (75+89+117) - 2(18) = 281 - 36 = 245\text{ g/mol};\quad \text{Isomers} = 3! = 6`,
    result: String.raw`$2$ planar peptide bonds, tripeptide molar mass $= 245\text{ g/mol}$ ($2\;\mathrm{H_2O}$ lost), forming $6$ distinct linear sequences!`,
    unit: String.raw`\text{g/mol / isomers}`,
    keyTakeaway:
      String.raw`With $k$ distinct residues used once each, total sequence isomers $= k!$; with repetition allowed from $n$ amino acids over $k$ slots, count rises to $n^k$!`,
  },
  {
    id: 'nt-19-09',
    title: String.raw`Van Slyke Nitrous Acid Assay on Di- vs Tripeptide vs Glycine ($1^\circ$ Free $\mathrm{-NH_2}$ Count)`,
    module: String.raw`Mod 04: Peptide N-Terminus`,
    given: String.raw`$0.10\text{ mol}$ pure tripeptide Gly-Ala-Gly dissolved in cold excess $\mathrm{HNO_2}$ (or treated by Van Slyke $\mathrm{NaNO_2/HCl}$) at STP. How much $\mathrm{N_2}$ gas evolves?`,
    formula: String.raw`\text{Only terminal free }\mathrm{-NH_2}\text{ reacts with }\mathrm{HNO_2} \to 1\text{ mol }\mathrm{N_2\uparrow}\;\;(\text{internal }\mathrm{-CONH-}\text{ amide resists!})`,
    calculation: String.raw`n_{\text{free NH2}} = 0.10\text{ mol};\qquad V_{\mathrm{N_2}} = 0.10 \times 22.4 = 2.24\text{ L STP}\quad(\text{Proline N-terminus would give }0\text{ L } \mathrm{N_2}!)`,
    result: String.raw`Exactly $2.24\text{ L}$ ($0.10\text{ mol}$) $\mathrm{N_2}$ gas STP evolves ONLY from the single N-terminal Glycine $-\mathrm{NH_2}$ group!`,
    unit: String.raw`\text{L STP}`,
    keyTakeaway:
      String.raw`Cross-chapter bridge with Ch 18 ($\mathrm{HNO_2}$): amides ($-\mathrm{CO-NH}-$) inside peptide chains do NOT release $\mathrm{N_2}$ gas like $1^\circ$ amine N-termini unless first completely hydrolysed!`,
  },
  {
    id: 'nt-19-10',
    title: String.raw`Insulin Polypeptide Structural Balance: Peptide Bonds vs Disulfide Crosslinks`,
    module: String.raw`Mod 04: Insulin Protein Architecture`,
    given: String.raw`Human Insulin comprises $51$ amino acids divided into two polypeptide chains: Chain A ($21$ residues) and Chain B ($30$ residues), bridged by $2$ inter-chain and $1$ intra-chain disulfide ($-\mathrm{S-S}-$) bonds.`,
    formula: String.raw`N_{\text{peptide bonds}} = (n_A - 1) + (n_B - 1) = n_{\text{total}} - N_{\text{chains}}`,
    calculation: String.raw`N_{\text{links}} = (21-1) + (30-1) = 20 + 29 = 49\text{ peptide bonds};\qquad N_{\text{cysteine residues}} = 2 \times 3\text{ (-S-S-)} = 6\text{ Cys}`,
    result: String.raw`$49$ peptide bonds ($51 - 2$ chains), $3$ disulfide bridges requiring $6$ Cysteine residues; Insulin's $51$ AA breaks the $>100$ AA protein cutoff!`,
    unit: String.raw`\text{bonds / residues}`,
    keyTakeaway:
      String.raw`Watch how multi-chain proteins count peptide bonds as $(N_{\text{AA}} - N_{\text{chains}})$! Note Insulin's molecular weight ~$5,808\text{ u}$ makes it NCERT's textbook polypeptide protein exception.`,
  },
  {
    id: 'nt-19-11',
    title: String.raw`Protein Denaturation Verification: Heat Coagulation + Mild Proteolysis Check`,
    module: String.raw`Mod 04: Denaturation Integrity`,
    given: String.raw`$1.0\text{ mmol}$ native globular enzyme ($M = 25,000\text{ g/mol}$, $220$ residues in $1$ chain) is boiled at $373\text{ K}$ in water causing insoluble coagulation ($0\%$ catalytic activity). Compare $1^\circ$ vs $2^\circ/3^\circ$ state.`,
    formula: String.raw`N_{\text{peptide bonds before}} = N_{\text{peptide bonds after}} = 219;\qquad E_{\text{catalytic activity}} \to 0\%`,
    calculation: String.raw`\text{Mass intact} = 25.0\text{ g};\quad \text{Peptide hydrolysis} = 0\text{ bonds broken};\quad \text{Lost: } \alpha\text{-helix / }\beta\text{-sheet / }3^\circ\text{ fold}`,
    result: String.raw`Biological activity drops from $100\% \to 0\%$ as $2^\circ/3^\circ$ folds unfold, while ALL $219$ covalent peptide bonds ($1^\circ$ sequence) remain $100\%$ intact!`,
    unit: String.raw`\text{bonds intact}`,
    keyTakeaway:
      String.raw`Always separate physical denaturation (unfolding $2^\circ/3^\circ$ in boiling egg or curdling milk, $1^\circ$ untouched) from acidic enzymatic digestion (hydrolysing $1^\circ$ amide links)!`,
  },
  {
    id: 'nt-19-12',
    title: String.raw`Enzyme Biocatalysis Arrhenius Factor: Sucrase ($2.15$) vs Acid ($6.22\text{ kJ/mol}$)`,
    module: String.raw`Mod 05: Enzyme Ea Drop`,
    given: String.raw`Using NCERT activation energies for sucrose hydrolysis at $310\text{ K}$ ($RT = 2.577\text{ kJ/mol}$): $E_a(\mathrm{H^+}) = 6.22\text{ kJ/mol}$ vs $E_a(\text{Sucrase}) = 2.15\text{ kJ/mol}$ (equal pre-exponential $A$).`,
    formula: String.raw`\frac{k_{\text{enzyme}}}{k_{\text{acid}}} = \exp\!\left(\frac{\Delta E_a}{RT}\right) = \exp\!\left(\frac{E_{a,\text{acid}} - E_{a,\text{enz}}}{RT}\right)`,
    calculation: String.raw`\Delta E_a = 6.22 - 2.15 = 4.07\text{ kJ/mol};\qquad \frac{\Delta E_a}{RT} = \frac{4.07}{2.577} = 1.579 \implies \frac{k_{\text{enz}}}{k_{\text{acid}}} = e^{1.579} \approx 4.85\text{ (exponential drop!)}`,
    result: String.raw`Barrier shrinks by $\Delta E_a = 4.07\text{ kJ/mol}$ ($65\%$ drop!), multiplying Boltzmann factor by $4.85\times$ while keeping equilibrium constant $K$ identical!`,
    unit: String.raw`\text{kJ/mol / ratio}`,
    keyTakeaway:
      String.raw`Connect Ch 12 Kinetics directly to Ch 19 Enzymes: notice NCERT prints $6.22$ and $2.15\text{ kJ mol}^{-1}$ in Biomolecules -- quote those exact unit values in NCERT/IAT!`,
  },
  {
    id: 'nt-19-13',
    title: String.raw`Vitamin Solubility Classification & Liver Storage Audit (9 NCERT Vitamins)`,
    module: String.raw`Mod 05: Vitamin Audit`,
    given: String.raw`Classify NCERT's 9 essential vitamins ($\mathrm{A, B_1, B_2, B_6, B_{12}, C, D, E, K}$) by water/fat solubility and body storage capacity.`,
    formula: String.raw`N_{\text{liver stored}} = N_{\text{fat-soluble}} + 1\;(\mathrm{B_{12}\text{ Co exception}})`,
    calculation: String.raw`\text{Fat-Soluble (4)} = \{\mathrm{A, D, E, K}\};\quad \text{Water-Soluble (5)} = \{\mathrm{B_1, B_2, B_6, B_{12}, C}\};\quad \text{Stored Total} = 4 + 1 = 5\text{ vitamins!}`,
    result: String.raw`$4$ fat-soluble stored + $1$ Cobalt-bearing water-soluble ($\mathrm{B_{12}}$ stored!) = $5$ stored vitamins; $4$ ($\mathrm{B_1, B_2, B_6, C}$) require continuous dietary intake!`,
    unit: String.raw`\text{vitamins}`,
    keyTakeaway:
      String.raw`Two classic IIT/IAT trick counts: Number of fat-soluble NCERT vitamins = $4$; Number of vitamins stored in human liver/body = $5$ (because of $\mathrm{B_{12}}$)!`,
  },
  {
    id: 'nt-19-14',
    title: String.raw`Vitamin C Cooking Oxidation Loss & Vitamin $\mathrm{B_{12}}$ Cobalt Stoichiometry`,
    module: String.raw`Mod 05: Vitamin B12 Cobalt`,
    given: String.raw`Cyanocobalamin (Vitamin $\mathrm{B_{12}}$, $M \approx 1355\text{ g/mol}$) contains $1\text{ mol}$ Cobalt ($M_{\mathrm{Co}} = 58.93\text{ g/mol}$) per mole complex. Estimate Cobalt mass percentage.`,
    formula: String.raw`\%\mathrm{Co} = \frac{M_{\mathrm{Co}}}{M_{\mathrm{B12}}} \times 100\%`,
    calculation: String.raw`\%\mathrm{Co} = \frac{58.93}{1355} \times 100 = 4.35\%\;\mathrm{Co\ (w/w)};\qquad 100\text{ }\mu\text{g }\mathrm{B_{12}} \text{ holds } 4.35\text{ }\mu\text{g Co}`,
    result: String.raw`Cobalt makes up $4.35\%$ by mass of Vitamin $\mathrm{B_{12}}$ -- matching its coordination-chemistry name cyanocobalamin!`,
    unit: String.raw`\text{\% Co}`,
    keyTakeaway:
      String.raw`Coordination chemistry (Ch 3/9) meets Biomolecules (Ch 19): Vitamin $\mathrm{B_{12}}$ = Cobalt ($\mathrm{Co^{3+}}$ corrin complex), Chlorophyll = $\mathrm{Mg^{2+}}$, Haemoglobin = $\mathrm{Fe^{2+}}$, Cisplatin = $\mathrm{Pt}$!`,
  },
  {
    id: 'nt-19-15',
    title: String.raw`Chargaff Double-Stranded DNA Base Percentage Calculation & Ratio Audit`,
    module: String.raw`Mod 06: Chargaff Base Ratios`,
    given: String.raw`Analysis of a bacterial dsDNA genome yields $18\%$ Adenine ($\mathrm{A}$). Determine exact $\%T, \%G, \%C$, $(\mathrm{A+G})/(\mathrm{T+C})$, and species ratio $(\mathrm{A+T})/(\mathrm{G+C})$.`,
    formula: String.raw`\%T = \%A;\qquad \%G = \%C = 50 - \%A`,
    calculation: String.raw`\%T = 18\%;\quad \%G = \%C = 50 - 18 = 32\%;\quad \frac{\mathrm{A+G}}{\mathrm{T+C}} = \frac{50}{50} = 1.00;\quad \frac{\mathrm{A+T}}{\mathrm{G+C}} = \frac{36}{64} = 0.5625`,
    result: String.raw`$\mathrm{T}=18\%,\;\mathrm{G}=32\%,\;\mathrm{C}=32\%$; universal ratio $\frac{\mathrm{A+G}}{\mathrm{T+C}} = 1.00$, GC-rich ratio $\frac{\mathrm{A+T}}{\mathrm{G+C}} = 0.5625$`,
    unit: String.raw`\text{\% / ratio}`,
    keyTakeaway:
      String.raw`Instant check: Notice $\%A + \%G = 50\%$ holds in EVERY dsDNA duplex regardless of species, while GC-rich organisms ($\mathrm{G+C} = 64\%$) carry elevated heat resistance!`,
  },
  {
    id: 'nt-19-16',
    title: String.raw`Exact Complement Strand & Hydrogen-Bond Sum (DNA Helix Benchmark)`,
    module: String.raw`Mod 06: DNA Sequence & H-Bonds`,
    given: String.raw`Single template DNA strand reads $5^\prime$-ATGCGGCATTAA-$3^\prime$ ($12$ nucleotides). Find antiparallel complement, GC$\%$, and total H-bonds.`,
    formula: String.raw`N_{\text{H}} = 2\,n_{\mathrm{A=T}} + 3\,n_{\mathrm{G\equiv C}}`,
    calculation: String.raw`3^\prime\text{-TACGCCGTAATT-}5^\prime;\quad \mathrm{A+T} = 7\;(\text{steps}\times 2 = 14\text{ H});\quad \mathrm{G+C} = 5\;(\text{steps}\times 3 = 15\text{ H});\quad \text{Total} = 29`,
    result: String.raw`Antiparallel complement $3^\prime$-TACGCCGTAATT-$5^\prime$ ($5^\prime \to 3^\prime$: TTAATGCCGCAT), $41.7\%$ GC content, and exactly $29$ H-bonds!`,
    unit: String.raw`\text{H-bonds / \%}`,
    keyTakeaway:
      String.raw`Also verify $6$-bp motif $5^\prime$-ATGCGC-$3^\prime$ from Notes: $2(\mathrm{AT})\times 2 + 4(\mathrm{GC})\times 3 = 4 + 12 = 16$ H-bonds -- verify both polarity directions every single time!`,
  },
  {
    id: 'nt-19-17',
    title: String.raw`DNA Double-Helix Physical Length, Molecular Weight & Total Phosphodiester Bridges`,
    module: String.raw`Mod 06: DNA Polymer Dimensions`,
    given: String.raw`A linear B-DNA duplex fragment contains $1000$ base pairs ($2000$ nucleotides; $30\%$ Guanine; average residue $M \approx 330\text{ g/mol/nt}$). Find physical length, turns, total H-bonds, and phosphodiester links.`,
    formula: String.raw`L = N_{\text{bp}} \times 0.34\text{ nm};\quad \text{Turns} = \frac{N_{\text{bp}}}{10};\quad N_{\text{PD}} = 2\,(N_{\text{bp}} - 1)`,
    calculation: String.raw`L = 340\text{ nm};\quad 100\text{ turns};\quad N_{\text{GC}} = 600\text{ bp},\; N_{\text{AT}} = 400\text{ bp}\implies \text{H-bonds} = 600(3)+400(2) = 2600;\quad N_{\text{PD}} = 1998`,
    result: String.raw`Length $340\text{ nm}$ ($100$ turns), $2600$ H-bonds, and $1998$ $3^\prime \to 5^\prime$ phosphodiester bridges ($999$ per strand!)`,
    unit: String.raw`\text{nm / bonds}`,
    keyTakeaway:
      String.raw`Two chains of $N$ nucleotides each require $2(N-1)$ phosphodiester bridges in linear dsDNA (vs $2N$ in a closed circular plasmid!).`,
  },
  {
    id: 'nt-19-18',
    title: String.raw`Helix Thermal Denaturation ($T_m$) Ordering via $\%(G+C)$ Density`,
    module: String.raw`Mod 06: Helix Melting Tm`,
    given: String.raw`Compare three 500-bp DNA duplexes: Strand I ($15\%$ Cytosine), Strand II ($32\%$ Thymine), and Strand III ($68\%$ $\mathrm{G+C}$). Rank melting temperatures $T_m$.`,
    formula: String.raw`\%(\mathrm{G+C}) = 2(\%C) = 100 - 2(\%T) \implies \text{higher }\%(\mathrm{G+C}) \implies \text{higher }T_m`,
    calculation: String.raw`\text{I}: 2(15) = 30\%\text{ GC};\qquad \text{II}: 100 - 2(32) = 36\%\text{ GC};\qquad \text{III}: 68\%\text{ GC}`,
    result: String.raw`Melting temperature order: $\text{Strand III }(68\%\text{ GC}) > \text{Strand II }(36\%\text{ GC}) > \text{Strand I }(30\%\text{ GC})$`,
    unit: String.raw`\%(\mathrm{G+C})`,
    keyTakeaway:
      String.raw`Translate ANY single given base percentage immediately into $\%(\mathrm{G+C})$: every extra $\%(\mathrm{G+C})$ replaces $2$-H-bond steps with $3$-H-bond triple stacks!`,
  },
  {
    id: 'nt-19-19',
    title: String.raw`mRNA Codon Length vs Translated Polypeptide Chain Stoichiometry`,
    module: String.raw`Mod 06: RNA Protein Translation`,
    given: String.raw`A bacterial gene mRNA coding sequence spans $303$ bases (triplet codons including $1$ terminal STOP codon that inserts zero amino acid). Determine polypeptide amino-acid length & peptide bonds.`,
    formula: String.raw`N_{\text{codons}} = \frac{N_{\text{bases}}}{3};\qquad k_{\text{AA}} = N_{\text{codons}} - 1\;\text{(excluding STOP)}`,
    calculation: String.raw`N_{\text{codons}} = \frac{303}{3} = 101;\qquad k_{\text{AA}} = 101 - 1 = 100\text{ amino acids}\implies 100 - 1 = 99\text{ peptide bonds}`,
    result: String.raw`Synthesises a $100$-residue protein linked by $99$ planar $-\mathrm{CO-NH}-$ peptide bonds (decoded by mRNA, rRNA & tRNA)!`,
    unit: String.raw`\text{residues / bonds}`,
    keyTakeaway:
      String.raw`While genetic triplet code resides on DNA/mRNA ($3$ bases per residue), actual cytoplasmic peptide assembly requires concerted mRNA, rRNA, and tRNA action.`,
  },
  {
    id: 'nt-19-20',
    title: String.raw`Endocrine Hormone Chemical Class, Heteroatom & Clinical Pathology Diagnostic`,
    module: String.raw`Mod 07: Endocrine Diagnostics`,
    given: String.raw`Sort 6 NCERT molecules -- Insulin ($5.8\text{ kDa}$), Thyroxine ($T_4$), Cortisol, Adrenaline, Glucagon, Progesterone -- by chemical class, signature heteroatom (if any), and deficit pathology.`,
    formula: String.raw`\text{Classes}:\;\text{Polypeptide}\;|\;\text{Steroid}\;|\;\text{Amino-Acid Derivative}`,
    calculation: String.raw`\text{Peptide}:\;\text{Insulin (Diabetes)},\ \text{Glucagon};\quad \text{Amine}:\;\text{T}_4\text{ (4 I atoms, Goitre)},\ \text{Adrenaline};\quad \text{Steroid}:\;\text{Cortisol (Addison's)},\ \text{Progesterone}`,
    result: String.raw`$2$ Polypeptides (Insulin, Glucagon), $2$ Tyrosine Amines ($T_4$ w/ Iodine, Adrenaline), and $2$ Steroids (Cortisol, Progesterone) mapped cleanly!`,
    unit: String.raw`\text{3 classes}`,
    keyTakeaway:
      String.raw`Endocrine exam checks reward rapid separation of organ vs chemical class: Thyroid $T_4$ (4 Iodine atoms, amine), Pancreas Insulin (polypeptide), Adrenal Cortex Cortisol (steroid $\implies$ Addison's)!`,
  },
];

// =========================================================================
// PART E: QUICK JUMP SEARCH CHIPS (30 CHIPS)
// =========================================================================

export const SEARCH_CHIPS: string[] = [
  'Rhamnose Cx(H2O)y',
  'Reducing Sugar Rule',
  'Br2 vs conc. HNO3',
  'Pentaacetate Fails NH2OH',
  'Mutarotation +52.5',
  'Fructose Enediol',
  'Sucrose Invert Sugar',
  'Maltose vs Lactose',
  'Amylose I2 Blue',
  'Cellulose beta-1,4',
  '10 Essential PVT TIM HALL',
  'Glycine Achiral',
  'Zwitterion Dipolar',
  'Isoelectric Point pI',
  'Electrophoresis pH < pI',
  'Peptide Bonds (k-1)',
  'Fibrous vs Globular',
  'alpha-Helix vs beta-Sheet',
  'Denaturation 1 deg Intact',
  'Sucrase Ea 6.22 to 2.15',
  'Vitamin B12 Cobalt',
  'Vitamins B1 B2 B6 C',
  'Vitamins A D E K',
  'Deoxyribose C-2 vs Ribose',
  'Nucleoside vs Nucleotide',
  'Chargaff [A]=[T] [G]=[C]',
  'GC Melting Tm',
  'mRNA rRNA tRNA',
  'Insulin vs Thyroxine',
  'Addison Disease Goitre',
];
