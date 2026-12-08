export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  formula?: string;
  keyTrap?: string;
  isHighYield?: boolean;
  readTabSection?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  streamId: 'stream-a' | 'stream-b';
  streamTitle: string;
  streamColor: string;
  iconName: 'atom' | 'scale' | 'filter' | 'shield' | 'sparkles' | 'palette';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH18_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'AmineBasicityAndPrepVisualizer'
    | 'HinsbergAndTestsVisualizer'
    | 'AnilineEasProtectionVisualizer'
    | 'DiazoniumConverterAndAzoVisualizer';
  subConcepts: ConceptMapSubConcept[];
  pitfalls: string[];
  prerequisites: string[];
  enables: string[];
  position?: { x: number; y: number };
}

export interface MasterFormula {
  id: string;
  name: string;
  category: string;
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream-a' as const,
    title: 'Stream A: Amines — Structure, Preparations, Basicity & Separation Tests',
    shortDesc: 'Pyramidal sp³ amines, Gabriel & Hoffmann syntheses, gas vs aqueous methyl/ethyl pKb flips, Carbylamine, HNO₂ & Hinsberg tests',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Aniline EAS Traps & Arenediazonium Synthetic Conversions',
    shortDesc: 'Tribromination, 47% meta-nitroaniline & acetanilide masking, 273 K diazotisation, Sandmeyer/Balz–Schiemann/deamination, and azo dyes',
    accentColor: '#A855F7',
    bgColor: 'rgba(168, 85, 247, 0.08)',
    borderColor: 'rgba(168, 85, 247, 0.25)',
    modules: ['m4', 'm5', 'm6'],
  },
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Amine Structure, Naming & Pure 1° Preparations (Gabriel & Hoffmann)',
    shortTitle: 'Structure, Gabriel & Hoffmann',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Amines Foundations & Tests',
    streamColor: '#38BDF8',
    iconName: 'atom',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: 'R\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow R\\text{NH}_2\\ (-1\\text{ C}) + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}',
    description:
      'Covers pyramidal sp³ nitrogen geometry (~108°), IUPAC N-alkyl/propanamine naming, Fe/HCl industrial nitro reduction, ammonolysis polyalkylation limits, Gabriel pure 1° alkyl synthesis, and Hoffmann −1 carbon amide degradation.',
    visualizerKey: 'AmineBasicityAndPrepVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Pyramidal sp³ Nitrogen & Chiral Inversion',
        shortCue: 'Lone pair compresses C–N–C in Me₃N to 108°; rapid umbrella inversion interconverts unsymmetrical NR₁R₂R₃ enantiomers unless locked in rigid quaternary R₄N⁺X⁻ salts.',
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Gabriel Phthalimide (Strictly Pure 1° Aliphatic!)',
        shortCue: 'Phthalimide + KOH + 1° R–X (SN2!) followed by aq. NaOH hydrolysis gives contamination-free 1° aliphatic amine without 2°/3°/4° mixtures.',
        keyTrap: 'Gabriel synthesis CANNOT prepare Aniline (aryl halides fail SN2 on potassium phthalimide!) or 3° alkyl amines (E2 elimination)!',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s3',
        title: 'Hoffmann Bromamide Degradation (-1 Carbon Step-Down)',
        shortCue: 'Amide loses its C=O carbon as carbonate when treated with Br₂ + 4 aq. NaOH, migrating R cleanly to N with retention of stereochemistry!',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s4',
        title: 'Fe/HCl vs Sn/HCl Nitro Reduction',
        shortCue: 'Reduction of nitrobenzene with Fe scrap + HCl is preferred commercially because FeCl₂ hydrolyses to regenerate HCl gas, needing only a tiny catalytic amount of HCl.',
        readTabSection: 'Module 02',
      },
    ],
    pitfalls: [
      'Direct ammonolysis (R–X + NH₃) produces 1°, 2°, 3° amines + R₄N⁺X⁻ salt together unless large excess NH₃ is used (only stops at 1° reasonably; still poor vs Gabriel/reduction).',
      'Nitrile reduction (R–CN + H₂/Ni or LiAlH₄) adds the nitrile carbon (+1 C vs R–X when coupled with NaCN!), whereas Hoffmann removes 1 carbon from RCONH₂.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Boiling Points & Basicity Paradox — Gas Phase vs Aqueous Solvation pKb',
    shortTitle: 'Basicity & pKb Solvation',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Amines Foundations & Tests',
    streamColor: '#38BDF8',
    iconName: 'scale',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\text{Ethyl (aq): } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3;\\qquad \\text{Methyl (aq): } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3\\ (\\text{Gas: } 3^\\circ > 2^\\circ > 1^\\circ)',
    description:
      'Explains H-bonding boiling order (RCOOH > ROH > 1° > 2° > 3° amines), contrasts pure gas-phase +I basicity against hydrated ammonium RNH₃⁺ stability in water, and quantifies arylamine resonance depression.',
    visualizerKey: 'AmineBasicityAndPrepVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Methyl vs Ethyl Aqueous Basicity Flips',
        shortCue: 'In water, +I inductive boost opposes steric/solvation drop (3° has only one H-bond site in R₃NH⁺!). Small methyl favours hydration → 2° > 1° > 3°, whereas bulky +I ethyl keeps 2° > 3° > 1°!',
        formula: '\\text{p}K_b\\ (\\text{H}_2\\text{O}):\\ \\text{Et}_2\\text{NH } (3.00) < \\text{Me}_2\\text{NH } (3.27) < \\text{MeNH}_2\\ (3.38) < \\text{Me}_3\\text{N } (4.22) < \\text{NH}_3\\ (4.75)',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s2',
        title: 'Aniline Weak Basicity (pKb 9.38) & Ring Substituents',
        shortCue: 'Nitrogen lone pair delocalises into the benzene ring across 5 resonance forms while C₆H₅NH₃⁺ has only 2, making aniline ~10⁴× weaker than NH₃; −NO₂ drops basicity further while −OCH₃/CH₃ raises it.',
        keyTrap: 'pKb of N-methylaniline/aniline is far higher (weaker base!) than cyclohexylamine because cyclohexyl sp³ C cannot delocalise the lone pair!',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s3',
        title: 'Boiling Point Hydrogen-Bonding Order',
        shortCue: '1° amine (2 N–H) > 2° amine (1 N–H) > 3° amine (0 N–H! Cannot H-bond with self!). Yet alcohols beat 1° amines due to higher O–H electronegativity.',
        readTabSection: 'Module 03',
      },
    ],
    pitfalls: [
      'Always read whether the exam asks for GAS PHASE basicity (always 3° > 2° > 1° > NH₃!) or AQUEOUS SOLUTION basicity (check R = CH₃ vs R = C₂H₅!).',
      'Alkylamines are stronger bases than ammonia (pKb 3–4 < 4.75), while arylamines are MUCH weaker bases than ammonia (pKb ~9.4 >> 4.75).',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Carbylamine Test, Nitrous Acid & Hinsberg Separation Reagent',
    shortTitle: 'Carbylamine, HNO₂ & Hinsberg',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Amines Foundations & Tests',
    streamColor: '#38BDF8',
    iconName: 'filter',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: 'R\\text{NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} R\\text{–NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O};\\qquad \\text{PhSO}_2\\text{Cl} + 1^\\circ\\text{ Amine} \\rightarrow \\text{KOH-soluble}',
    description:
      'Separates and distinguishes 1°, 2°, and 3° amines (both aliphatic and aromatic) cleanly using Carbylamine isocyanide formation, quantitative/colour-coded HNO₂ reactions, acylation, and Hinsberg’s benzenesulfonyl chloride.',
    visualizerKey: 'HinsbergAndTestsVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Hinsberg Reagent (C₆H₅SO₂Cl + aq. KOH)',
        shortCue: '1° amine gives N-alkylbenzenesulfonamide with an acidic N–H proton (DISSOLVES in aq. KOH); 2° gives N,N-dialkylsulfonamide lacking N–H (INSOLUBLE in KOH); 3° does NOT react with Hinsberg reagent!',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm3-s2',
        title: 'Carbylamine Isocyanide Test (Strictly 1° Amines)',
        shortCue: 'Warming ANY 1° amine (aliphatic RNH₂ OR aromatic PhNH₂) with CHCl₃ + alc. KOH gives intolerably foul isocyanide (R–NC); 2° and 3° amines remain negative.',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s3',
        title: 'Nitrous Acid (NaNO₂ + HCl at 273–278 K)',
        shortCue: '1° aliphatic → alcohol + quantitative N₂↑ bubbles; 1° aromatic → stable diazonium salt ArN₂⁺Cl⁻; 2° → yellow oily N-nitrosamine; 3° → soluble ammonium nitrite (or p-nitroso on PhNMe₂).',
        keyTrap: 'Why does the modern Hinsberg reagent swap benzenesulfonyl chloride for p-toluenesulfonyl chloride (TsCl)? Both operate identically — check if sulfonamide has an acidic N–H hydrogen to dissolve in KOH!',
        readTabSection: 'Module 04',
      },
    ],
    pitfalls: [
      'A tertiary amine dissolves easily in dil. HCl as R₃NH⁺Cl⁻ after failing Hinsberg/KOH — allowing easy physical filtration of all three amine degrees from a single mixture!',
      'Carbylamine test detects BOTH methylamine AND aniline (both are 1° amines); use cold HNO₂ (N₂↑ vs stable diazonium) or Azo Dye Coupling to distinguish aliphatic 1° from aromatic 1°!',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m5'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Aniline EAS Traps — Tribromination, 47% Meta Nitration & Acetanilide Masking',
    shortTitle: 'Aniline EAS Traps',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Aniline EAS & Diazonium Salts',
    streamColor: '#A855F7',
    iconName: 'shield',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\text{Aniline} \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4} 51\\%\\ p\\text{-NO}_2 + 47\\%\\ m\\text{-NO}_2\\ (\\text{via } \\text{PhNH}_3^+) + 2\\%\\ o\\text{-NO}_2',
    description:
      'Explains hyper-reactive white 2,4,6-tribromoaniline formation, why nitrating free aniline yields 47% meta-nitroaniline via anilinium protonation, how acetylation ((CH₃CO)₂O) restores selective para EAS, and why Friedel–Crafts fails.',
    visualizerKey: 'AnilineEasProtectionVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Acetanilide Protection Strategy (→ Pure p-Bromo / p-Nitro)',
        shortCue: 'Acylating –NH₂ into –NHCOCH₃ puts amide lone pair resonance toward C=O, moderating ring activation so Br₂/AcOH or HNO₃/H₂SO₄ yields >90% para isomer prior to H⁺/OH⁻ deprotection!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
      {
        id: 'm4-s2',
        title: '47% Meta-Nitroaniline Anilinium Trap',
        shortCue: 'In strongly acidic nitration medium, most aniline converts into anilinium ion (C₆H₅NH₃⁺), where −NH₃⁺ is strongly electron-withdrawing and META-directing!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
      {
        id: 'm4-s3',
        title: 'Why Aniline Fails Friedel–Crafts Alkylation/Acylation',
        shortCue: 'Basic –NH₂ reacts directly with Lewis acid AlCl₃ catalyst to form C₆H₅NH₂⁺–AlCl₃⁻ salt, positively charging nitrogen and deactivating the ring completely.',
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'Bromine water reacts cleanly with aniline without FeBr₃ giving instantaneous white precipitate of 2,4,6-tribromoaniline — identical behaviour to phenol!',
      'To make p-nitroaniline or p-bromoaniline in high yield, ALWAYS run: (1) (CH₃CO)₂O/pyridine → (2) Electrophile → (3) H₃O⁺ or OH⁻ hydrolysis.',
    ],
    prerequisites: ['m2'],
    enables: ['m5', 'm6'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Diazotisation (273–278 K) & N₂⁺ Displacement (Sandmeyer, Balz–Schiemann, H₃PO₂)',
    shortTitle: 'Diazonium & N₂⁺ Replacement',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Aniline EAS & Diazonium Salts',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 6,
    keyFormula: '\\text{ArNH}_2 \\xrightarrow{\\text{NaNO}_2 + 2\\text{HCl},\\ 273{-}278\\text{ K}} \\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}} \\text{ArH} + \\text{N}_2\\uparrow + \\text{H}_3\\text{PO}_3',
    description:
      'Details 0–5 °C diazotisation, resonance stabilisation of ArN₂⁺ vs aliphatic instability, and the full suite of N₂↑ expulsion substitutions: Sandmeyer, Gattermann, KI, Balz–Schiemann (Ar–F), warm H₂O (Ar–OH), and H₃PO₂/EtOH reduction.',
    visualizerKey: 'DiazoniumConverterAndAzoVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Why Arenediazonium Survives at 273–278 K',
        shortCue: 'C–N bond shares π-delocalisation with the phenyl ring, stabilising Ar–N≡N⁺ briefly in cold aqueous solution (always kept ice-cold to prevent spontaneous Ar–OH hydrolysis!).',
        readTabSection: 'Module 07',
      },
      {
        id: 'm5-s2',
        title: 'Sandmeyer (Cu₂X₂) vs Gattermann (Cu/HX) & KI',
        shortCue: 'CuCl/HCl, CuBr/HBr, CuCN/KCN (Sandmeyer) or Cu/HX (Gattermann) cleanly install –Cl, –Br, –CN; gentle warming with aqueous KI installs –I with zero copper catalyst.',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm5-s3',
        title: 'Balz–Schiemann (→ ArF) & Mild Reductive Deamination (H₃PO₂)',
        shortCue: 'HBF₄ precipitates dry ArN₂⁺BF₄⁻ which decomposes cleanly on heating to Fluorobenzene; H₃PO₂/H₂O (or CH₃CH₂OH) strips –N₂⁺ off completely back to –H!',
        keyTrap: 'Fluorobenzene is NEVER made by direct F₂ fluorination — Balz–Schiemann (ArN₂⁺BF₄⁻ + Δ) is the standard clean route (and Cu/NaNO₂ on ArN₂⁺BF₄⁻ yields Nitrobenzene!).',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
    ],
    pitfalls: [
      'Notice reducing agents H₃PO₂ or C₂H₅OH oxidise themselves to H₃PO₃ or CH₃CHO while replacing –N₂⁺ completely with –H (essential for removing a temporary directing –NH₂ group!).',
      'Sandmeyer cyanide (CuCN/KCN → Ar–CN) provides an indirect aromatic route to benzoic acid (H₃O⁺) and benzylamine (LiAlH₄) where direct Friedel–Crafts fails.',
    ],
    prerequisites: ['m3', 'm4'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Azo Dye Coupling (pH 9–10 vs 4–5) & Multi-Step Aromatic Retro-Synthesis',
    shortTitle: 'Azo Dyes & Ar-Synthesis',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Aniline EAS & Diazonium Salts',
    streamColor: '#A855F7',
    iconName: 'palette',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'High',
    readTabConceptIndex: 8,
    keyFormula: '\\text{ArN}_2^+ + \\text{PhO}^-\\ (\\text{pH } 9{-}10) \\rightarrow \\text{Orange } p\\text{-HO-Ar-N=N-Ar};\\qquad + \\text{PhNH}_2\\ (\\text{pH } 4{-}5) \\rightarrow \\text{Yellow Dye}',
    description:
      'Preserves the extended conjugated –N=N– azo bridge via pH-controlled coupling onto activated phenoxide/aniline rings, and builds indirect aromatic substitution sequences impossible by direct EAS.',
    visualizerKey: 'DiazoniumConverterAndAzoVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'pH-Controlled Azo Coupling (Phenol vs Aniline)',
        shortCue: 'ArN₂⁺ is a weak electrophile requiring highly activated rings: Phenol must be deprotonated to PhO⁻ in alkaline pH 9–10 (orange dye); Aniline needs mild acid pH 4–5 so PhNH₂ remains unprotonated (yellow dye)!',
        keyTrap: 'Coupling phenol at pH 3 fails (neutral PhOH too weak); coupling aniline at pH 1 fails (protonated PhNH₃⁺ blocks EAS); coupling above pH 11 turns ArN₂⁺ into inactive Ar–N=N–O⁻!',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s2',
        title: 'Signature Synthesis: 1,3,5-Tribromobenzene & m-Bromophenol',
        shortCue: 'Aniline + Br₂/H₂O → 2,4,6-tribromoaniline → NaNO₂/HCl + H₃PO₂ gives pure 1,3,5-tribromobenzene! Nitrobenzene → Br₂/Fe → Sn/HCl → Diazo/warm H₂O yields m-bromophenol cleanly!',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Why can’t you brominate benzene directly to 1,3,5-tribromobenzene? Because –Br is ortho/para directing! Using temporary –NH₂ (o/p-directing) followed by H₃PO₂ removal circumvents that completely.',
      'Extended π conjugation spanning BOTH benzene rings across –N=N– narrows HOMO–LUMO energy gap into the visible spectrum — explaining brilliant orange & yellow azo dyes.',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Amine Aqueous Basicity Order (Methyl vs Ethyl vs Aniline)',
    category: 'Basicity',
    latex: '\\text{Et}_2\\text{NH } (3.00) > \\text{Et}_3\\text{N } (3.25) > \\text{EtNH}_2\\ (3.29) > \\text{NH}_3\\ (4.75) \\gg \\text{PhNH}_2\\ (9.38)',
    variables: 'pKb in water reflects combined +I induction, conjugate-acid N–H⁺ hydration, and steric hindrance',
    conditions: 'Methyl flips to 2° (3.27) > 1° (3.38) > 3° (4.22) in water, while GAS PHASE is always 3° > 2° > 1° > NH₃',
    trap: 'Never apply gas-phase 3° > 2° > 1° blindly to aqueous solutions!',
  },
  {
    id: 'mf2',
    name: 'Gabriel Phthalimide Pure 1° Amine Synthesis',
    category: 'Preparations',
    latex: '\\text{Phthalimide} \\xrightarrow{\\text{KOH}} \\text{K}^+\\text{Phth}^- \\xrightarrow{R{-}\\text{X }(1^\\circ)} R{-}\\text{Phth} \\xrightarrow{\\text{aq. NaOH}} R{-}\\text{NH}_2 + \\text{Phthalate}^{2-}',
    variables: 'Step 2 is a concerted SN2 displacement on primary alkyl halide',
    conditions: 'Cleanly isolates 1° aliphatic amines free of 2°/3° over-alkylation',
    trap: 'Fails completely for aromatic amines (Aniline, Ar–X resists SN2) and 3° alkyl halides (E2 elimination)!',
  },
  {
    id: 'mf3',
    name: 'Hoffmann Bromamide Degradation (-1 Carbon)',
    category: 'Preparations',
    latex: 'R{-}\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow R{-}\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}',
    variables: '1 mol amide consumes 1 mol Br₂ and 4 mol NaOH to shorten chain by one carbon',
    conditions: 'Chiral alkyl group R migrates from C to N with 100% RETENTION of configuration',
    trap: 'Amide carbon becomes carbonate (Na₂CO₃), NOT a functional side-chain — always count carbons carefully!',
  },
  {
    id: 'mf4',
    name: 'Carbylamine Isocyanide Test (1° Amine Specific)',
    category: 'Diagnostic Tests',
    latex: 'R{-}\\text{NH}_2 + \\text{CHCl}_3 + 3\\text{KOH}_{\\text{alc}} \\xrightarrow{\\Delta} R{-}\\text{N}\\!\\equiv\\!\\text{C} + 3\\text{KCl} + 3\\text{H}_2\\text{O}',
    variables: 'R = alkyl OR aryl (detects BOTH ethylamine and aniline!)',
    conditions: 'Positive exclusively for PRIMARY (1°) amines',
    trap: '2° and 3° amines give ZERO foul isocyanide smell in the carbylamine test.',
  },
  {
    id: 'mf5',
    name: 'Hinsberg Amine Differentiation (C₆H₅SO₂Cl + KOH)',
    category: 'Diagnostic Tests',
    latex: '1^\\circ\\ R\\text{NH}_2 \\rightarrow R\\text{NHSO}_2\\text{Ph}\\ (\\text{soluble in KOH});\\quad 2^\\circ\\ \\rightarrow R_2\\text{NSO}_2\\text{Ph}\\ (\\text{insoluble});\\quad 3^\\circ\\ \\rightarrow \\text{No Reaction}',
    variables: 'Acidity of remaining N–H hydrogen adjacent to electron-withdrawing –SO₂– dissolves 1° adduct as potassium salt',
    conditions: 'Sequential treatment with C₆H₅SO₂Cl then aq. KOH then acidification',
    trap: '2° sulfonamide lacks an N–H proton so it precipitates even in strong aqueous KOH.',
  },
  {
    id: 'mf6',
    name: 'Aniline Nitration & Acetanilide Masking Route',
    category: 'Aniline EAS',
    latex: '\\text{PhNH}_2 \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4} 51\\%\\ p\\text{-} + 47\\%\\ m\\text{-} + 2\\%\\ o\\text{-Nitroaniline}',
    variables: 'Strong acid protonates PhNH₂ into meta-directing anilinium ion PhNH₃⁺ (~47% meta yield)',
    conditions: 'Protect first with (CH₃CO)₂O/pyridine → Acetanilide → nitrate → hydrolyse for clean p-nitroaniline',
    trap: 'Free aniline also forms a white ppt of 2,4,6-tribromoaniline in Br₂/H₂O AND fails Friedel–Crafts with AlCl₃.',
  },
  {
    id: 'mf7',
    name: 'Diazotisation of Aromatic Amines (273–278 K)',
    category: 'Diazonium Salts',
    latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273{-}278\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}',
    variables: 'Temperature MUST stay at 0–5 °C (ice bath)',
    conditions: 'Resonance stabilises ArN₂⁺ temporarily, whereas R–NH₂ + HNO₂ releases N₂↑ immediately to give ROH',
    trap: 'Warming aqueous ArN₂⁺ above ~283 K hydrolyses it smoothly into Phenol + N₂↑!',
  },
  {
    id: 'mf8',
    name: 'Sandmeyer, Balz–Schiemann & H₃PO₂ Deamination',
    category: 'Diazonium Salts',
    latex: '\\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{HBF}_4,\\ \\Delta} \\text{ArF};\\qquad \\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}} \\text{ArH} + \\text{N}_2 + \\text{H}_3\\text{PO}_3',
    variables: 'Cu₂Cl₂/Cu₂Br₂/CuCN = Sandmeyer; Cu/HX = Gattermann; KI = ArI; H₃PO₂ or EtOH = full N₂⁺ removal',
    conditions: 'H₃PO₂ oxidises to H₃PO₃ (phosphorous acid) while restoring aromatic C–H bond',
    trap: 'Use H₃PO₂ deamination right after aniline 2,4,6-tribromination to synthesise 1,3,5-tribromobenzene cleanly!',
  },
  {
    id: 'mf9',
    name: 'Azo Coupling Synthesis of Coloured Dyes',
    category: 'Azo Coupling',
    latex: '\\text{PhN}_2^+\\text{Cl}^- + \\text{PhOH} \\xrightarrow{\\text{OH}^-\\ (\\text{pH } 9{-}10)} p\\text{-HO-Ar-N=N-Ph}\\ (\\text{Orange});\\qquad + \\text{PhNH}_2\\xrightarrow{\\text{H}^+\\ (\\text{pH } 4{-}5)} \\text{Yellow Dye}',
    variables: 'Conjugated –N=N– azo chromophore remains intact',
    conditions: 'Ice-cold solution tuned strictly to phenoxide (alkaline pH 9–10) vs free aniline (weakly acidic pH 4–5)',
    trap: 'Over-alkalising converts ArN₂⁺ to unreactive diazoate Ar–N=N–O⁻; over-acidifying deactivates aniline to ArNH₃⁺!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M1 • Gabriel & Hoffmann Step-Down',
    targetChapter: 'Aldehydes, Ketones & Carboxylic Acids (Ch 17)',
    relationship: 'Amides (RCONH₂) & nitriles (RCN) link –COOH derivatives straight into 1° amines',
    takeaway: 'Use Hoffmann bromamide (RCONH₂ → RNH₂) to step down 1 carbon or R–X + NaCN → LiAlH₄ to step up 1 carbon cleanly.',
  },
  {
    id: 'cb2',
    sourceModule: 'M2 • Amine pKb & Conjugate Acid Hydrolysis',
    targetChapter: 'Ionic Equilibrium (Ch 8)',
    relationship: 'Weak base Kb equilibria & buffer calculations for RNH₂ / RNH₃⁺',
    takeaway: 'Compute pOH and % ionisation directly from Kb = 10⁻ᵖᴷᵇ, explaining why alkylamines give alkaline aqueous pH (~11).',
  },
  {
    id: 'cb3',
    sourceModule: 'M4 • Acetanilide EAS & Protection',
    targetChapter: 'Hydrocarbons & Haloarenes (Ch 14–15)',
    relationship: 'Modulating +R activating strength of –NH₂ cleanly without breaking the aromatic ring',
    takeaway: 'Comparing –NH₂ vs –NHCOCH₃ vs –OCH₃ vs –Cl gives a complete hierarchy of aromatic EAS reactivity & directing power.',
  },
  {
    id: 'cb4',
    sourceModule: 'M5 • Sandmeyer & Balz–Schiemann Converters',
    targetChapter: 'Haloalkanes & Phenols (Ch 15–16)',
    relationship: 'Turns –NH₂ cleanly into –Cl, –Br, –I, –F, –OH, –CN, –NO₂, or –H',
    takeaway: 'Arenediazonium salts serve as the master crossroads of synthetic aromatic chemistry.',
  },
  {
    id: 'cb5',
    sourceModule: 'M6 • Azo Coupling & Conjugated Chromophores',
    targetChapter: 'Coordination & Visible Spectroscopy / Dyes',
    relationship: 'Extended π conjugation across –N=N– shifts absorption into visible orange/yellow wavelengths',
    takeaway: 'Visual proof of how HOMO–LUMO energy narrowing creates vivid colour in organic azo dyes.',
  },
  {
    id: 'cb6',
    sourceModule: 'M3 • Amide / Peptide Solubility & Hinsberg',
    targetChapter: 'Biomolecules (Proteins & Zwitterions, Ch 19)',
    relationship: 'Amine –NH₂ reactivity and basicity form peptide bonds and amino acid zwitterions',
    takeaway: 'Contrast basic aliphatic R–NH₂ against weakly basic amide/peptide nitrogen delocalised into C=O.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Gabriel Phthalimide Scope Limit',
    question: 'Which amine CANNOT be prepared directly using Gabriel phthalimide synthesis?',
    options: [
      'Ethanamine (CH₃CH₂NH₂)',
      'Benzylamine (C₆H₅CH₂NH₂)',
      'Aniline (C₆H₅NH₂) and tert-Butylamine ((CH₃)₃CNH₂)',
      'Propan-1-amine (CH₃CH₂CH₂NH₂)',
    ],
    correctIndex: 2,
    explanation: 'Potassium phthalimide acts as an SN2 nucleophile — so sp² aryl halides (to make aniline) resist nucleophilic displacement completely and hindered 3° alkyl halides undergo E2 elimination instead!',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Aqueous vs Gas-Phase Amine Basicity',
    question: 'In aqueous solution at 298 K, arrange NH₃, CH₃NH₂, (CH₃)₂NH, and (CH₃)₃N in DECREASING order of basic strength (lowest pKb first):',
    options: [
      '(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃',
      '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃',
      'NH₃ > CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N',
      '(CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃',
    ],
    correctIndex: 1,
    explanation: 'While gas-phase basicity follows 3° > 2° > 1° > NH₃, aqueous solvation flips the methyl series so (CH₃)₂NH (pKb 3.27) > CH₃NH₂ (3.38) > (CH₃)₃N (4.22) > NH₃ (4.75) because MeNH₃⁺ forms 3 strong hydrogen bonds vs only 1 in Me₃NH⁺.',
  },
  {
    id: 'mc3',
    topicTag: 'M3 • Hinsberg Reagent & KOH Solubility',
    question: 'An unknown amine reacts with benzenesulfonyl chloride (C₆H₅SO₂Cl) to yield a product that is completely INSOLUBLE in aqueous KOH. The amine is:',
    options: [
      'A primary (1°) amine (e.g. ethylamine)',
      'A secondary (2°) amine (e.g. diethylamine)',
      'A tertiary (3°) amine (does not form any sulfonamide)',
      'Aniline (aromatic 1° amine)',
    ],
    correctIndex: 1,
    explanation: '2° amines form N,N-dialkylbenzenesulfonamides (PhSO₂NR₂) which lack an acidic N–H proton and therefore cannot dissolve in aqueous KOH (unlike 1° sulfonamides PhSO₂NHR, which dissolve!).',
  },
  {
    id: 'mc4',
    topicTag: 'M4 • Direct Nitration of Aniline Anomaly',
    question: 'Why does direct nitration of aniline with conc. HNO₃ + conc. H₂SO₄ produce an unexpectedly large (~47%) yield of m-nitroaniline alongside p-nitroaniline?',
    options: [
      '–NH₂ itself is inherently meta-directing via −R resonance',
      'Strong acid protonates most aniline molecules into the meta-directing anilinium ion (C₆H₅NH₃⁺)',
      'Sulfuric acid converts nitronium ion NO₂⁺ into nucleophilic NH₂⁻',
      'Ortho and para positions are completely blocked by steric bulk of hydrogen',
    ],
    correctIndex: 1,
    explanation: 'In concentrated H₂SO₄/HNO₃, a large equilibrium fraction of aniline is protonated to PhNH₃⁺, whose positive nitrogen withdraws electron density strongly and directs meta.',
  },
  {
    id: 'mc5',
    topicTag: 'M5–M6 • Diazonium Deamination & Tribromobenzene Route',
    question: 'To convert 2,4,6-tribromoaniline into 1,3,5-tribromobenzene in the fewest clean steps, treat the amine with:',
    options: [
      'NaNO₂/HCl (273–278 K) followed by hypophosphorous acid (H₃PO₂ + H₂O) or ethanol',
      'Warm aqueous KOH directly',
      'Conc. HNO₃ + H₂SO₄ followed by Br₂/FeBr₃',
      'Lucas reagent followed by Wurtz coupling',
    ],
    correctIndex: 0,
    explanation: 'Diazotising 2,4,6-tribromoaniline to the arenediazonium salt followed by mild reduction with H₃PO₂ + H₂O cleanly strips –N₂⁺ off and replaces it with –H, leaving pure 1,3,5-tribromobenzene!',
  },
];
