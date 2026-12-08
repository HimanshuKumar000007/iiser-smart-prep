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
  iconName: 'shapes' | 'flame' | 'rotate' | 'merge' | 'zap' | 'shield';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH14_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'HalogenationAndClassificationVisualizer'
    | 'NewmanConformationVisualizer'
    | 'AlkeneAlkynePathwayVisualizer'
    | 'HuckelEasAndToxicityVisualizer';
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
    title: 'Stream A: Hydrocarbon Classification, Alkanes & Conformations',
    shortDesc: 'Saturated/unsaturated/aromatic families, Wurtz & Kolbe syntheses, radical halogenation selectivity, and Newman torsional barriers',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Alkenes, Alkynes, Hückel Aromaticity & PAH Toxicity',
    shortDesc: 'cis/trans & Markovnikov/Kharasch addition, ozonolysis, terminal alkyne acidity & Kucherov hydration, EAS directing, and PAH carcinogenicity',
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
    title: 'Classification, Alkane Preparations & Physical Trends',
    shortTitle: 'Classification & Alkane Prep',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Classification & Alkanes',
    streamColor: '#38BDF8',
    iconName: 'shapes',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: '\\text{IHD} = C + 1 - \\frac{H + X - N}{2},\\qquad \\text{Alkanes: } \\text{C}_n\\text{H}_{2n+2}',
    description:
      'Classifies open-chain (alkanes/alkenes/alkynes), alicyclic rings, and benzenoid/non-benzenoid aromatics; synthesises alkanes via hydrogenation, Wurtz, decarboxylation, and Kolbe electrolysis; and links surface area and symmetry to bp/mp.',
    visualizerKey: 'HalogenationAndClassificationVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Hydrocarbon Families & IHD',
        shortCue: 'Each ring or π bond adds +1 to IHD: alkanes = 0, alkenes/cycloalkanes = 1, alkynes/dienes = 2, benzene = 4.',
        formula: '\\text{IHD} = \\frac{2C + 2 - H - X + N}{2}',
        isHighYield: true,
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Wurtz & Kolbe C–C Doubling',
        shortCue: 'Wurtz (R–X + Na/dry ether) and Kolbe electrolysis double alkyl groups symmetrically; Kolbe liberates CO₂ at anode and H₂ at cathode.',
        formula: '2R\\text{COONa} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{elec.}} R{-}R + 2\\text{CO}_2\\uparrow\\ (\\text{anode}) + \\text{H}_2\\uparrow\\ (\\text{cathode})',
        keyTrap: 'Neither Wurtz nor Kolbe electrolysis can prepare methane (CH₄), and unsymmetrical R–X + R′–X in Wurtz produces an inseparable mixture of R–R, R′–R′, and R–R′.',
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s3',
        title: 'Soda-Lime Decarboxylation (-1 C)',
        shortCue: 'Heating RCOONa with NaOH + CaO (3:1) removes one carbon as Na₂CO₃ via a carbanion intermediate.',
        formula: 'R\\text{COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\ \\Delta} R\\text{H} + \\text{Na}_2\\text{CO}_3',
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s4',
        title: 'Boiling vs Melting Trends',
        shortCue: 'Branching shrinks surface area and weakens van der Waals forces (bp drops: n-pentane > isopentane > neopentane), while even-C alkanes pack tighter (higher mp).',
        keyTrap: 'Neopentane has a lower boiling point (282.5 K) than n-pentane (309.1 K) yet a MUCH higher melting point due to spherical crystal lattice symmetry.',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
    ],
    pitfalls: [
      'Even vs odd carbon melting-point alternation: even alkanes align terminal CH₃ groups oppositely in the crystal lattice, giving steeper melting points than the adjacent odd alkane.',
      'CaO in soda-lime acts as a dehydrating/fluxing agent to keep NaOH dry and prevent glass corrosion — NaOH does the actual decarboxylation.',
      'Tertiary alkyl halides (3° R–X) undergo dehydrohalogenation (elimination) rather than Wurtz coupling with Na in dry ether.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Alkane Reactions: Radical Halogenation, Cracking & Aromatisation',
    shortTitle: 'Alkane Reactions & Selectivity',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Classification & Alkanes',
    streamColor: '#38BDF8',
    iconName: 'flame',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\text{Rel. Reactivity: } \\text{Cl}_2\\ (1 : 3.8 : 5.0)\\quad vs\\quad \\text{Br}_2\\ (1 : 82 : 1600)',
    description:
      'Examines free-radical chain halogenation (initiation, propagation, termination), reactivity–selectivity contrast between Cl₂ and Br₂, oxidising removal of HI in iodination, isomerisation, and reforming.',
    visualizerKey: 'HalogenationAndClassificationVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Reactivity vs Selectivity (Cl₂ vs Br₂)',
        shortCue: 'Br₂ is endothermic in H-abstraction (late product-like TS via Hammond postulate), selectively forming the 3° radical even when 1° H outnumber 3° H.',
        formula: '\\%\\text{Product}_i = \\frac{n_i \\cdot r_i}{\\sum_j n_j \\cdot r_j} \\times 100\\%',
        keyTrap: 'For isobutane ((CH₃)₃CH, 9 × 1° H vs 1 × 3° H): chlorination gives ~64% 1° isobutyl chloride vs only 36% tert-butyl chloride because 9×1 > 1×5.0, whereas bromination gives >99% tert-butyl bromide!',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s2',
        title: 'Direct Fluorination & Iodination Limits',
        shortCue: 'F₂ reacts explosively (bonds break); I₂ is reversible/endothermic because HI reduces R–I back to alkane unless trapped by HIO₃ or HNO₃.',
        formula: '\\text{CH}_4 + \\text{I}_2 \\rightleftharpoons \\text{CH}_3\\text{I} + \\text{HI};\\qquad 5\\text{HI} + \\text{HIO}_3 \\rightarrow 3\\text{I}_2 + 3\\text{H}_2\\text{O}',
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s3',
        title: 'Isomerisation, Aromatisation & Controlled Oxidation',
        shortCue: 'Anhydrous AlCl₃/HCl branches n-alkanes; Cr₂O₃/V₂O₅/Mo₂O₃ on Al₂O₃ at 773 K cyclises C₆+ alkanes into benzene/toluene; Cu (523 K) gives CH₃OH.',
        formula: '\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3 \\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3,\\ 773\\text{ K}} \\text{C}_6\\text{H}_6 + 4\\text{H}_2',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s4',
        title: 'Steam Reaction & Pyrolysis (Cracking)',
        shortCue: 'CH₄ + H₂O over Ni at 1273 K yields syn-gas (CO + 3 H₂); thermal pyrolysis breaks higher alkanes into lower alkenes + alkanes.',
        formula: '\\text{CH}_4 + \\text{H}_2\\text{O} \\xrightarrow{\\text{Ni},\\ 1273\\text{ K}} \\text{CO} + 3\\text{H}_2',
        readTabSection: 'Module 03',
      },
    ],
    pitfalls: [
      'Controlled oxidation with KMnO₄ does NOT oxidise primary or secondary alkanes easily, ONLY alkanes containing a tertiary C–H bond (gives 3° alcohol, e.g. 2-methylpropane → 2-methylpropan-2-ol).',
      'Always multiply the relative abstraction rate (1 : 3.8 : 5 for Cl₂) by the EXACT number of equivalent H atoms (n_i) before comparing major products.',
    ],
    prerequisites: ['m1'],
    enables: ['m4', 'm6'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Conformations of Ethane & n-Butane — Newman & Strain Analysis',
    shortTitle: 'Conformations & Newman Plots',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Classification & Alkanes',
    streamColor: '#38BDF8',
    iconName: 'rotate',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'High',
    readTabConceptIndex: 3,
    keyFormula: 'E_{\\text{anti}}(0) < E_{\\text{gauche}}(3.8) < E_{\\text{CH}_3{-}\\text{H}}\\ (16) < E_{\\text{syn}}(19)\\text{ kJ mol}^{-1}',
    description:
      'Maps C–C single-bond rotation via Sawhorse and Newman projections, quantifying torsional strain (eclipsed bonding electron repulsion) and van der Waals steric strain in ethane and n-butane.',
    visualizerKey: 'NewmanConformationVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Ethane Rotational Barrier (12.5 kJ/mol)',
        shortCue: 'Each H/H eclipsed pair adds ~4.2 kJ/mol torsional strain (3 pairs = 12.5 kJ/mol); hyperconjugative σ(C–H) → σ*(C–H) stabilises staggered.',
        formula: 'V(\\theta) = 6.25\\left(1 + \\cos 3\\theta\\right)\\text{ kJ mol}^{-1}',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s2',
        title: 'n-Butane Dihedral Landscape',
        shortCue: 'Anti (180°) has zero steric clash; Gauche (60°/300°) suffers ~3.8 kJ/mol CH₃/CH₃ steric crowding; Syn eclipsed (0°) peaks at ~19 kJ/mol.',
        formula: '\\text{Stability: Anti } (180^\\circ) > \\text{Gauche } (\\pm 60^\\circ) > \\text{Skew} > \\text{CH}_3{-}\\text{H Eclipsed} > \\text{Syn } (0^\\circ)',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s3',
        title: 'Gauche-Preferred Exceptions (H-Bond)',
        shortCue: 'In ethane-1,2-diol (HO–CH₂–CH₂–OH) and 2-fluoroethanol, intramolecular H-bonding or gauche stereoelectronic effects make gauche MORE stable than anti.',
        keyTrap: 'Never assume anti > gauche blindly when –OH, –NH₂, or –F sit on adjacent carbons capable of 5-membered intramolecular H-bonding.',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
    ],
    pitfalls: [
      'Conformations interconvert rapidly at room temperature (barrier ~12–19 kJ/mol vs kT thermal collisions) and CANNOT be isolated at 298 K — unlike cis/trans configurational isomers.',
      'Dihedral (torsional) angle is measured between the two C1–C4 methyl bonds viewed down C2–C3 in Newman projection, NOT the tetrahedral H–C–C bond angle (109.5°).',
    ],
    prerequisites: ['m1'],
    enables: ['m4'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Alkenes — Geometrical Isomerism, Markovnikov, Peroxide & Ozonolysis',
    shortTitle: 'Alkenes & Addition Rules',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Alkenes, Alkynes & Aromatics',
    streamColor: '#A855F7',
    iconName: 'merge',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: 'R\\text{CH}=\\text{CH}_2 \\xrightarrow{\\text{HBr (ionic)}} R\\text{CH(Br)CH}_3\\quad vs\\quad \\xrightarrow{\\text{HBr, ROOR}} R\\text{CH}_2\\text{CH}_2\\text{Br}',
    description:
      'Covers cis/trans physical contrast, Lindlar (cis) vs Birch (trans) partial alkyne reductions, E2 Saytzeff eliminations, carbocation Markovnikov vs radical Kharasch additions, Baeyer test, and ozonolysis cleavage.',
    visualizerKey: 'AlkeneAlkynePathwayVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'cis vs trans Dipole, Boiling & Melting Points',
        shortCue: 'cis-but-2-ene is polar (μ = 0.33 D, higher bp) whereas symmetrical trans-but-2-ene has near-zero dipole yet packs tighter (much higher mp).',
        keyTrap: 'Trans isomer normally has LOWER boiling point than cis, EXCEPT when comparing lattice stability where trans ALWAYS melts higher due to crystal symmetry.',
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s2',
        title: 'Lindlar vs Na/liq. NH₃ Partial Reduction',
        shortCue: 'Pd/C partially poisoned with S or quinoline (Lindlar) gives syn cis-alkenes; Na in liquid NH₃ proceeds via radical anion to anti trans-alkenes.',
        formula: 'R\\text{C}\\!\\equiv\\!\\text{C}R \\xrightarrow{\\text{Pd/CaCO}_3,\\ \\text{quinoline}} \\text{cis},\\qquad \\xrightarrow{\\text{Na / liq. NH}_3} \\text{trans}',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s3',
        title: 'Markovnikov (Ionic) vs Kharasch (HBr + Peroxide)',
        shortCue: 'Ionic HX passes through the more stable carbocation (Watch for 1,2-H⁻/Me⁻ shifts!); ROOR triggers radical chain Anti-Markovnikov ONLY with HBr.',
        keyTrap: 'Kharasch Peroxide Effect operates ONLY with HBr: H–Cl is too strong (431 kJ/mol, making H-abstraction endothermic), while I· from HI dimerises to I₂ rather than adding to the π bond.',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
      {
        id: 'm4-s4',
        title: "Unsaturation Tests (Br₂/CCl₄, Baeyer's) & Ozonolysis",
        shortCue: 'Decolourisation of reddish-brown Br₂/CCl₄ (anti dibromide) or purple cold 1% KMnO₄ (syn diol); O₃ followed by Zn/H₂O cleaves C=C into C=O fragments.',
        formula: 'R_1R_2\\text{C}=\\text{C}R_3R_4 \\xrightarrow{\\text{O}_3,\\ \\text{Zn}/\\text{H}_2\\text{O}} R_1R_2\\text{C}=\\text{O} + \\text{O}=\\text{C}R_3R_4',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'Hot acidic KMnO₄ oxidises alkenes further past the diol straight to carboxylic acids / ketones / CO₂ — only COLD, DILUTE alkaline KMnO₄ (Baeyer’s reagent) stops at the vicinal diol.',
      'Always reconstruct the parent alkene from reductive ozonolysis products simply by erasing the two =O oxygens and joining those carbonyl carbons back with a double bond.',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m5', 'm6'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Alkynes — Terminal Acidity, Kucherov Hydration & Cyclic Trimerisation',
    shortTitle: 'Alkynes & sp Acidity',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Alkenes, Alkynes & Aromatics',
    streamColor: '#A855F7',
    iconName: 'zap',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'High',
    readTabConceptIndex: 6,
    keyFormula: '\\text{HC}\\!\\equiv\\!\\text{CH}\\ (50\\% s)\\ >\\ \\text{H}_2\\text{C}=\\text{CH}_2\\ (33.3\\% s)\\ >\\ \\text{H}_3\\text{C}{-}\\text{CH}_3\\ (25\\% s)',
    description:
      'Explains why sp-hybridised terminal alkynes deprotonate with Na or NaNH₂ to yield acetylide nucleophiles, covers CaC₂ + H₂O synthesis, Hg²⁺/H₂SO₄ keto–enol hydration, and cyclic polymerisation to benzene.',
    visualizerKey: 'AlkeneAlkynePathwayVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'sp 50% s-Character & Terminal Alkyne Acidity',
        shortCue: 'High electronegativity of sp carbon (χ ≈ 3.25) stabilises RC≡C:⁻ anion, reacting with Na, NaNH₂, or ammoniacal AgNO₃/Cu₂Cl₂ (precipitate test).',
        formula: 'R{-}\\text{C}\\!\\equiv\\!\\text{C}{-}\\text{H} + \\text{NaNH}_2 \\rightarrow R{-}\\text{C}\\!\\equiv\\!\\text{C}^-\\text{Na}^+ + \\text{NH}_3',
        keyTrap: 'Internal alkynes (R–C≡C–R) have NO acidic acetylenic proton and give NEGATIVE Na, Tollens (Ag⁺), and Fehling/Cu₂Cl₂ tests!',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
      {
        id: 'm5-s2',
        title: 'Kucherov Hydration (Hg²⁺ / H₂SO₄ at 333 K)',
        shortCue: 'Water adds Markovnikov across C≡C to form an unstable enol that tautomerises into ethanal (from ethyne) or a ketone (all other alkynes).',
        formula: '\\text{HC}\\!\\equiv\\!\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+},\\ \\text{H}^+} \\text{CH}_3\\text{CHO};\\qquad R\\text{C}\\!\\equiv\\!\\text{CH} \\rightarrow R\\text{COCH}_3',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
      {
        id: 'm5-s3',
        title: 'Red-Hot Iron Tube Polymerisation → Benzene',
        shortCue: 'Passing three moles of ethyne (or propyne → mesitylene) through red-hot iron at 873 K triggers [2+2+2] aromatic cyclotrimerisation.',
        formula: '3\\,\\text{HC}\\!\\equiv\\!\\text{CH} \\xrightarrow{\\text{Red-hot Fe},\\ 873\\text{ K}} \\text{C}_6\\text{H}_6',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
    ],
    pitfalls: [
      'Acidity comparison trap: H₂O (pKa 15.7) and NH₃ (pKa ~38) bracket terminal alkynes (pKa ~25); thus NaNH₂ deprotonates HC≡CH quantitatively, whereas aqueous NaOH CANNOT!',
      'Vicinal dihalide double dehydrohalogenation requires Step 1 alcoholic KOH (vinyl halide) followed by harsher Step 2 NaNH₂ to reach the alkyne.',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Aromaticity (Hückel), EAS Directing Effects & PAH Toxicity',
    shortTitle: 'Aromatics, EAS & Toxicity',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Alkenes, Alkynes & Aromatics',
    streamColor: '#A855F7',
    iconName: 'shield',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\text{Hückel Aromatic: } (4n+2)\\pi\\ (n = 0,1,2\\dots)\\quad vs\\quad \\text{Anti-aromatic: } 4n\\pi\\text{ (cyclic planar conjugated)}',
    description:
      'Applies Hückel’s (4n+2)π rule to neutral/ionic/non-benzenoid rings, details the arenium σ-complex EAS mechanism & o/p vs meta directing rules, and explains PAH carcinogenic bioactivation and benzene toxicity.',
    visualizerKey: 'HuckelEasAndToxicityVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Hückel Aromatic vs Anti vs Non-Aromatic',
        shortCue: 'Must be cyclic, planar, continuously conjugated, and hold (4n+2)π electrons (2π cyclopropenyl⁺, 6π benzene/Cp⁻/tropylium⁺, 10π naphthalene).',
        formula: '4n + 2 = \\text{total delocalised } \\pi\\text{ electrons}\\quad (n = 0, 1, 2, 3\\dots)',
        keyTrap: 'Cyclooctatetraene (8π) avoids anti-aromatic destabilisation by puckering into a non-planar tub shape — therefore it is NON-aromatic, NOT anti-aromatic!',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm6-s2',
        title: 'EAS Mechanism & Arenium (σ) Complex',
        shortCue: 'Rate-determining slow step forms a resonance-stabilised carbocation (sp³ ring C); fast base-mediated deprotonation restores aromaticity rather than adding.',
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s3',
        title: 'Substituent Directing & Halogen Exception',
        shortCue: '+R/+I groups (–NH₂, –OH, –OR, –CH₃) activate o/p; –NO₂/–CHO/–SO₃H deactivate to meta; halogens (–Cl/–Br) DEACTIVATE (−I) yet direct ORTHO/PARA (+R).',
        keyTrap: 'Strongly deactivated rings (nitrobenzene) and basic rings that complex Lewis acid (aniline + AlCl₃) FAIL Friedel–Crafts alkylation & acylation; n-propyl chloride rearranges to isopropylbenzene!',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s4',
        title: 'PAH Carcinogenicity & Benzene Toxicity',
        shortCue: 'Fused polycyclic hydrocarbons from incomplete tobacco/coal/petroleum combustion (1,2-benzanthracene, benzo[a]pyrene, 3-methylcholanthrene) oxidise to epoxides that covalently damage DNA.',
        keyTrap: 'Benzo[a]pyrene itself is a pro-carcinogen: liver CYP450/epoxide hydrolase bioactivates it into a bay-region diol-epoxide that binds guanine bases.',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Friedel–Crafts acylation (RCOCl / AlCl₃ → Ar–COR) avoids BOTH polyalkylation and carbocation rearrangement, whereas R–Cl / AlCl₃ cleanly suffers both.',
      'Benzene adds Cl₂ in the presence of UV light and excess Cl₂ to give hexachlorocyclohexane (BHC / Gammaxene, C₆H₆Cl₆) via radical addition, NOT substitution!',
      'Only reversible EAS reaction at NCERT level is sulfonation (heating benzene-sulfonic acid with superheated steam reverses back to benzene — useful as a temporary blocking group).',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Index of Hydrogen Deficiency (IHD / DoU)',
    category: 'Classification',
    latex: '\\text{IHD} = C + 1 - \\frac{H + X - N}{2}',
    variables: 'C = carbons, H = hydrogens, X = halogens (F, Cl, Br, I), N = nitrogens (O & S ignored)',
    conditions: 'Valid for all neutral covalent organic molecules',
    trap: 'Every ring counts 1 IHD, every double bond counts 1 IHD, and every triple bond counts 2 IHD (benzene = 1 ring + 3 C=C = 4).',
  },
  {
    id: 'mf2',
    name: 'Alkane Free-Radical Halogenation Product Yield',
    category: 'Alkanes',
    latex: '\\%\\text{Product}_i = \\frac{n_i \\cdot r_i}{\\sum_j n_j \\cdot r_j} \\times 100\\%',
    variables: 'n_i = equivalent C–H hydrogens of type i; r_i = relative abstraction rate (Cl₂: 1 : 3.8 : 5.0; Br₂: 1 : 82 : 1600)',
    conditions: 'Monohalogenation with hν / Δ around 298–400 K',
    trap: 'Low selectivity of Cl· means statistical hydrogen count n_i frequently beats 3° rate factor (isobutane chlorination gives 64% 1° chloride).',
  },
  {
    id: 'mf3',
    name: 'Wurtz & Kolbe Electrolytic Synthesis',
    category: 'Alkanes',
    latex: '2R\\text{COONa} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{electrolysis}} R{-}R\\ (\\text{anode}) + 2\\text{CO}_2\\uparrow + 2\\text{NaOH} + \\text{H}_2\\uparrow\\ (\\text{cathode})',
    variables: 'R = alkyl radical from sodium carboxylate or alkyl halide (Wurtz)',
    conditions: 'Kolbe aqueous electrolysis; Wurtz in dry ether (free of moisture)',
    trap: 'Cathode gets alkaline (NaOH builds up) so solution pH rises steadily; methane CANNOT be produced by Kolbe or Wurtz.',
  },
  {
    id: 'mf4',
    name: 'Ethane & n-Butane Torsional Potential',
    category: 'Conformations',
    latex: 'V_{\\text{ethane}}(\\theta) = 6.25\\left(1 + \\cos 3\\theta\\right)\\text{ kJ mol}^{-1}',
    variables: 'θ = C–C dihedral angle (0° eclipsed = 12.5 kJ/mol; 60° staggered = 0 kJ/mol)',
    conditions: 'Free rotation barrier ~12.5 kJ/mol (ethane) and ~19 kJ/mol (n-butane syn peak)',
    trap: 'Butane Gauche–Anti difference is only ~3.8 kJ/mol, giving a sizeable gauche population at 298 K.',
  },
  {
    id: 'mf5',
    name: 'Alkyne Partial Stereoselective Reduction',
    category: 'Alkenes & Alkynes',
    latex: 'R\\text{C}\\!\\equiv\\!\\text{C}R \\xrightarrow{\\text{H}_2,\\ \\text{Pd/CaCO}_3} \\text{cis-alkene},\\qquad R\\text{C}\\!\\equiv\\!\\text{C}R \\xrightarrow{\\text{Na / liq. NH}_3} \\text{trans-alkene}',
    variables: 'Lindlar (Pd/CaCO₃ + quinoline/Pb(OAc)₂) vs dissolving metal Birch (Na / liq. NH₃)',
    conditions: 'Converts internal alkynes selectively to single geometrical stereoisomer',
    trap: 'cis-alkene has nonzero net dipole and higher bp; trans-alkene packs better in crystal lattice giving higher mp.',
  },
  {
    id: 'mf6',
    name: 'Kharasch Peroxide (Anti-Markovnikov) Addition',
    category: 'Alkenes',
    latex: 'R{-}\\text{CH}=\\text{CH}_2 + \\text{HBr} \\xrightarrow{\\text{ROOR},\\ h\\nu} R{-}\\text{CH}_2{-}\\text{CH}_2\\text{Br}',
    variables: 'Proceeds via secondary alkyl radical intermediate (more stable than 1° radical)',
    conditions: 'Requires organic peroxide (benzoyl peroxide) AND strictly HBr',
    trap: 'Does NOT work for HF, HCl, or HI (thermodynamics of radical propagation fail for both steps simultaneously).',
  },
  {
    id: 'mf7',
    name: 'Kucherov Hydration & Cyclic Trimerisation',
    category: 'Alkynes',
    latex: 'R{-}\\text{C}\\!\\equiv\\!\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\ \\text{H}_2\\text{SO}_4} R{-}\\text{CO}{-}\\text{CH}_3,\\qquad 3\\text{C}_2\\text{H}_2 \\xrightarrow{\\text{Fe},\\ 873\\text{ K}} \\text{C}_6\\text{H}_6',
    variables: 'Ethyne yields ethanal (CH₃CHO); all higher terminal alkynes give methyl ketones via tautomerism',
    conditions: '333 K aqueous Hg²⁺/H⁺ hydration; 873 K red-hot iron tube for benzene synthesis',
    trap: 'Uniquely, CH₃CHO is the ONLY aldehyde obtainable by Kucherov hydration of an alkyne.',
  },
  {
    id: 'mf8',
    name: 'Hückel Aromaticity Criterion',
    category: 'Aromatics',
    latex: 'N_{\\pi} = 4n + 2\\quad (n = 0, 1, 2, \\dots)\\quad \\text{(cyclic, planar, completely conjugated)}',
    variables: 'N_π = delocalised π electrons inside the ring loop (lone pairs/vacant p orbitals included if conjugated)',
    conditions: 'All four conditions (cyclic, planar, continuous conjugation, 4n+2) must hold simultaneously',
    trap: '4n π planar loops (like square cyclobutadiene 4π) are anti-aromatic (highly unstable), whereas non-planar loops (like tub COT 8π) are non-aromatic.',
  },
  {
    id: 'mf9',
    name: 'Nitration Mixture Electrophile Generation',
    category: 'EAS Reactions',
    latex: '\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightleftharpoons \\text{NO}_2^+ + 2\\text{HSO}_4^- + \\text{H}_3\\text{O}^+',
    variables: 'NO₂⁺ (nitronium ion) = linear active electrophile formed when H₂SO₄ protonates HNO₃ as an acid toward a base',
    conditions: '323–333 K conc. HNO₃ + conc. H₂SO₄ mixture',
    trap: 'Here HNO₃ behaves as a Brønsted BASE accepting H⁺ from the stronger acid H₂SO₄!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M1 • IHD & Hydrocarbon Families',
    targetChapter: 'Organic Basics (Ch 13)',
    relationship: 'Structure elucidation from molecular formulas & combustion data',
    takeaway: 'Combine Liebig/Dumas empirical formula with IHD immediately to pin down double bonds, triple bonds, and aromatic rings.',
  },
  {
    id: 'cb2',
    sourceModule: 'M2 • Free-Radical Halogenation',
    targetChapter: 'Haloalkanes & Haloarenes (Ch 15)',
    relationship: 'Turns unreactive alkanes into versatile C–X synthetic handles',
    takeaway: 'Selective bromination at 3° carbons provides clean synthetic entry into SN1/E1/E2 haloalkane pathways.',
  },
  {
    id: 'cb3',
    sourceModule: 'M3 • Newman Conformations',
    targetChapter: 'Stereochemistry & E2 Eliminations',
    relationship: 'Anti-periplanar alignment controls E2 geometry',
    takeaway: 'Seeing 180° anti vs 60° gauche groups down C–C predicts exactly which alkene isomer (E vs Z) forms during E2 dehydrohalogenation.',
  },
  {
    id: 'cb4',
    sourceModule: 'M4 • Ozonolysis & Hydration',
    targetChapter: 'Aldehydes, Ketones & Carboxylic Acids',
    relationship: 'Clean oxidative & hydrolytic synthesis of C=O groups',
    takeaway: 'Reductive ozonolysis (O₃, Zn/H₂O) maps alkene substituent positions straight to aldehydes and ketones on exam roadmaps.',
  },
  {
    id: 'cb5',
    sourceModule: 'M5 • Acetylide Anions & Trimerisation',
    targetChapter: 'C–C Bond Extension & Aromatic Feedstocks',
    relationship: 'Terminal alkynides build longer chains via SN2',
    takeaway: 'Deprotonating HC≡CH with NaNH₂ and reacting with 1° R–X extends carbon skeletons cleanly before Lindlar/Birch reduction.',
  },
  {
    id: 'cb6',
    sourceModule: 'M6 • Hückel, EAS & PAH Toxicity',
    targetChapter: 'Amines, Phenols & Environmental Chemistry',
    relationship: 'Resonance directing + metabolic epoxidation',
    takeaway: 'EAS directing rules govern multi-step aromatic syntheses, while CYP450 epoxidation connects PAH structure directly to DNA carcinogenicity.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Wurtz & Kolbe Synthesis Traps',
    question: 'Which alkane CANNOT be synthesised cleanly as a single major product by Kolbe’s electrolytic method from a single sodium carboxylate RCOONa?',
    options: [
      'Ethane (C₂H₆) from sodium acetate',
      'n-Butane (C₄H₁₀) from sodium propanoate',
      'Propane (C₃H₈) from a single RCOONa',
      'n-Hexane (C₆H₁₄) from sodium butanoate',
    ],
    correctIndex: 2,
    explanation: 'Kolbe electrolysis couples two R· radicals symmetrically (R–R), so a single salt always yields an alkane with an EVEN multiple of R’s carbons (and cannot form CH₄ at all). Attempting propane via RCOONa + R′COONa produces ethane, propane, and butane together.',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Chlorination vs Bromination Selectivity',
    question: 'Monochlorination of 2-methylpropane ((CH₃)₃CH) using Cl₂/hν (relative rates 1° : 3° = 1 : 5.0) yields approximately what fraction of 1-chloro-2-methylpropane (primary product)?',
    options: [
      '36% (minor because 3° radical is more stable)',
      '64% (major because 9 primary H × 1 = 9 beats 1 tertiary H × 5 = 5)',
      '10% (negligible)',
      '90%',
    ],
    correctIndex: 1,
    explanation: 'Statistical factor = 9 primary H vs 1 tertiary H. Relative yields: 1° = 9 × 1 = 9; 3° = 1 × 5.0 = 5.0. Percentage of 1° halide = 9 / (9 + 5) = 9/14 ≈ 64.3%!',
  },
  {
    id: 'mc3',
    topicTag: 'M3 • Conformations of Ethane-1,2-diol',
    question: 'For n-butane at 298 K the anti conformer (180°) is more stable than gauche (60°), yet for ethane-1,2-diol (HO–CH₂–CH₂–OH) the gauche conformer predominates. Why?',
    options: [
      'Eclipsing –OH groups lower torsional strain to zero',
      'Intramolecular hydrogen bonding between the two gauche –OH groups stabilises the 60° rotamer',
      'The oxygen lone pairs repel less at 0° syn angle',
      'Carbon–oxygen bonds cannot rotate past 90°',
    ],
    correctIndex: 1,
    explanation: 'At 60° (gauche), the two –OH groups come within H-bonding distance (~200 pm), forming a stabilising intramolecular O–H···O hydrogen bond that more than compensates for mild steric crowding.',
  },
  {
    id: 'mc4',
    topicTag: 'M4 • Kharasch Peroxide Regioselectivity',
    question: 'Addition of HCl to propene in the presence of benzoyl peroxide (ROOR) produces predominantly:',
    options: [
      '1-Chloropropane via free-radical Anti-Markovnikov addition',
      '2-Chloropropane via ionic Markovnikov carbocation intermediate',
      '1,2-Dichloropropane via radical coupling',
      'No reaction occurs below 500 K',
    ],
    correctIndex: 1,
    explanation: 'The Kharasch peroxide effect operates ONLY with HBr! With HCl + peroxide, the propagation steps are not simultaneously exothermic, so ionic Markovnikov addition dominates to give 2-chloropropane.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Hückel Aromaticity & EAS Directing',
    question: 'Which pair correctly identifies (i) a NON-aromatic 8π cyclic polyene and (ii) a group that is ring-DEACTIVATING yet ORTHO/PARA-directing in EAS?',
    options: [
      '(i) Cyclobutadiene (4π); (ii) –NO₂',
      '(i) Cyclooctatetraene (tub-shaped 8π); (ii) –Cl',
      '(i) Naphthalene (10π); (ii) –CH₃',
      '(i) Cyclopentadienyl anion (6π); (ii) –CHO',
    ],
    correctIndex: 1,
    explanation: 'Cyclooctatetraene (COT, 8π) adopts a non-planar tub conformation to escape anti-aromaticity, making it non-aromatic. Halogens (–Cl/–Br) deactivate the benzene ring by strong −I inductive pull yet still stabilise o/p arenium intermediates by +R lone-pair donation.',
  },
];
