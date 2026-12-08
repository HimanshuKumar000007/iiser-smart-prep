// =======================================================================
// IISER SmartPrep — Coordination Compounds
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 12 Unit 9 • IISER IAT / JEE Advanced Syllabus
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
    title: "Werner's Theory of Coordination Compounds",
    shortTitle: 'Werner Theory',
    cardCount: 5,
    icon: 'Shield',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Definitions & Fundamental Coordination Terms',
    shortTitle: 'Key Definitions',
    cardCount: 6,
    icon: 'Layers',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'IUPAC Nomenclature of Coordination Compounds',
    shortTitle: 'IUPAC Naming',
    cardCount: 5,
    icon: 'BookOpen',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Isomerism in Coordination Compounds',
    shortTitle: 'Isomerism',
    cardCount: 6,
    icon: 'GitBranch',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Bonding in Coordination Compounds (VBT & CFT)',
    shortTitle: 'VBT & CFT',
    cardCount: 7,
    icon: 'Orbit',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Bonding in Metal Carbonyls',
    shortTitle: 'Metal Carbonyls',
    cardCount: 4,
    icon: 'Atom',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Importance & Applications of Coordination Compounds',
    shortTitle: 'Applications',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Werner Theory',
  'AgCl',
  'van t Hoff',
  'CN',
  'Denticity',
  'Ambidentate',
  'Chelate',
  'EDTA',
  'IUPAC',
  'ammine',
  'ferrate',
  'Hydrate',
  'Linkage',
  'Mabcd',
  'Optical',
  'Fac Mer',
  'VBT',
  'Ni(CN)4',
  'CFSE',
  'Pairing Energy',
  'Delta_t',
  'Spectrochemical',
  'Jahn Teller',
  '18 Electron',
  'EAN',
  'Synergic',
  'nu_CO',
  'Mn2(CO)10',
  'Brown Ring',
  'Cisplatin',
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: WERNER'S THEORY OF COORDINATION COMPOUNDS (5 Cards)
  // =====================================================================
  {
    id: 'ch6-m01-01',
    chapterId: 6,
    moduleId: 1,
    category: "Werner's Theory",
    title: 'Primary vs Secondary Valency Matrix',
    latex: String.raw`1^\circ\text{ Valency} = \mathrm{Ox}(M)\text{ (ionisable, non-directional)} \quad\Big|\quad 2^\circ\text{ Valency} = \mathrm{CN}\text{ (non-ionisable, directional)}`,
    description:
      "Alfred Werner postulated that central transition metals exhibit two distinct linkages: primary valency (equal to oxidation number, satisfied strictly by negative ions outside or shared across the sphere) and secondary valency (equal to fixed coordination number, satisfied by neutral molecules or anions inside the coordination sphere).",
    variables: [
      { symbol: String.raw`1^\circ\text{ Valency}`, meaning: 'Ionisable valence determining metal oxidation state', unit: 'Dimensionless' },
      { symbol: String.raw`2^\circ\text{ Valency}`, meaning: 'Non-ionisable coordination number fixing 3D geometry', unit: 'Donor count' },
    ],
    validity: [
      'Secondary valencies project in fixed spatial directions ($T_d$, square planar, or $O_h$)',
      'Anions bound inside the coordination sphere satisfy BOTH $1^\\circ$ and $2^\\circ$ valencies simultaneously',
    ],
    examApplication:
      'Used to deduce modern square-bracket formulas $[\\mathrm{ML}_n\\mathrm{X}_m]\\mathrm{X}_k$ directly from precipitation titrations and stereoisomer counts.',
    iiserTips:
      'In Werner dot-dash diagrams, dashed lines denote ionisable primary valencies, solid lines denote secondary valencies, and combined solid+dashed lines mark coordinated anions.',
    commonTrap:
      'Never assume secondary valency only accepts neutral ligands—coordinated $\\mathrm{Cl}^-$ ions satisfy both $1^\\circ$ (charge balance) and $2^\\circ$ (spatial CN) valencies.',
    crossRefs: ['ch6-m02-02', 'ch6-m02-03'],
    isHighYield: true,
  },
  {
    id: 'ch6-m01-02',
    chapterId: 6,
    moduleId: 1,
    category: "Werner's Theory",
    title: 'Silver Chloride Precipitation Law (Cobalt-Ammine Series)',
    latex: String.raw`\mathrm{CoCl_3\cdot x\,NH_3} \xrightarrow{\text{excess }\mathrm{AgNO_3}} n_{\mathrm{AgCl}}\downarrow \quad \text{where } n_{\mathrm{AgCl}} = x - 3 \;\;(x = 6,5,4,3;\; \mathrm{CN}=6)`,
    description:
      "Treating 1 mol of classical Werner cobalt(III) ammine chlorides with excess cold $\\mathrm{AgNO_3}$ precipitates only the counter-ion chlorides residing outside the coordination bracket $[\\dots]$ while coordinated $\\mathrm{Cl}^-$ remains unprecipitated.",
    variables: [
      { symbol: String.raw`x`, meaning: 'Number of $\\mathrm{NH_3}$ molecules per $\\mathrm{CoCl_3}$ unit ($6, 5, 4, 3$)', unit: 'mol / formula' },
      { symbol: String.raw`n_{\mathrm{AgCl}}`, meaning: 'Moles of $\\mathrm{AgCl}$ precipitated per mole of complex ($3, 2, 1, 0$)', unit: 'mol' },
    ],
    validity: [
      '$\\mathrm{Co}^{3+}$ maintains fixed $\\mathrm{CN} = 6$ throughout the series',
      '$x = 3$ forms neutral $[\\mathrm{Co(NH_3)_3Cl_3}]$ with $0\\,\\mathrm{mol\\,AgCl}$ and zero molar conductivity',
    ],
    examApplication:
      'Determines coordination formulas from gravimetric $\\mathrm{AgCl}$ mass ($143.5\\text{ g mol}^{-1}$) or molar conductivity $\\Lambda_m$ magnitude.',
    iiserTips:
      'Memorise the classic colour-and-ratio sequence: Yellow $6\\,\\mathrm{NH_3}$ ($1:3$, $3\\,\\mathrm{AgCl}$), Purple $5\\,\\mathrm{NH_3}$ ($1:2$, $2\\,\\mathrm{AgCl}$), Green/Violet $4\\,\\mathrm{NH_3}$ ($1:1$, $1\\,\\mathrm{AgCl}$), Violet $3\\,\\mathrm{NH_3}$ (non-electrolyte, $0\\,\\mathrm{AgCl}$).',
    commonTrap:
      'Boiling with $\\mathrm{AgNO_3}$ or prolonged acid digestion can force aquation and precipitate inner-sphere chloride—Werner tests strictly refer to immediate cold precipitation.',
    crossRefs: ['ch6-m01-03', 'ch6-m01-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m01-03',
    chapterId: 6,
    moduleId: 1,
    category: "Werner's Theory",
    title: "van 't Hoff Factor (i) & Colligative Ion Count",
    latex: String.raw`i = 1 + n_{\text{counter}} \qquad \Delta T_f = i\,K_f\,m \qquad \Pi = i\,C\,R\,T`,
    description:
      'Assuming 100% dissociation of outer-sphere counter-ions and zero dissociation of the complex ion inside $[\\dots]$, one formula unit produces 1 complex ion plus $n_{\\text{counter}}$ counter-ions in aqueous solution.',
    variables: [
      { symbol: String.raw`i`, meaning: "van 't Hoff ion count ($4, 3, 2, 1$ for Werner $\\mathrm{CoCl_3}$ series)", unit: 'Ions / formula' },
      { symbol: String.raw`n_{\text{counter}}`, meaning: 'Number of ionisable counter-ions outside square brackets', unit: 'Count' },
      { symbol: String.raw`\Delta T_f,\,K_f,\,m`, meaning: 'Freezing-point depression, cryoscopic constant, molality', unit: '$\\text{K},\\;\\text{K kg mol}^{-1}$' },
    ],
    validity: [
      'Valid for dilute aqueous solutions with negligible ion-pairing',
      'Freezing-point depression ratio matches molar conductivity order $\\Lambda_m(i=4) > (i=3) > (i=2) \\gg (i=1) \\approx 0$',
    ],
    examApplication:
      'Standard IISER/JEE cross-chapter problem linking Solution colligative properties ($\\Delta T_f, \\Pi$) to Coordination formula assignment.',
    iiserTips:
      'Notice the offset: for complexes yielding $1$ complex cation and $k$ chloride counter-ions, $i = k + 1$, whereas $\\mathrm{AgCl}$ precipitated is only $k$ moles!',
    commonTrap:
      'Setting $i = n_{\\mathrm{AgCl}}$! For $[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$, $\\mathrm{AgCl}$ is $2\\text{ mol}$, but total ions $i = 1 + 2 = 3$.',
    crossRefs: ['ch6-m01-02', 'ch6-m02-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m01-04',
    chapterId: 6,
    moduleId: 1,
    category: "Werner's Theory",
    title: 'Directional Secondary Valency & Isomer Geometry Proof',
    latex: String.raw`\text{Octahedral }[\mathrm{MA_4B_2}] \implies 2\text{ isomers (cis, trans)} \quad\text{vs}\quad \text{Planar/Trigonal Prism} \implies 3\text{ isomers}`,
    description:
      'Werner proved that 6-coordinate complexes adopt regular octahedral ($O_h$) symmetry rather than planar hexagonal or trigonal prismatic shapes because every synthetic $[\\mathrm{MA_4B_2}]$ compound yielded strictly two geometrical isomers.',
    variables: [
      { symbol: String.raw`\mathrm{MA_4B_2}`, meaning: 'Prototype disubstituted 6-coordinate stoichiometry such as $[\\mathrm{Co(NH_3)_4Cl_2}]^+$', unit: 'Stoichiometry' },
    ],
    validity: [
      'Hexagonal planar gives 3 isomers ($1,2$; $1,3$; $1,4$) and trigonal prism gives 3 isomers ($2$ eclipsed, $1$ diagonal)',
      'Regular octahedron has only 2 unique B–B dispositions ($90^\\circ$ cis and $180^\\circ$ trans)',
    ],
    examApplication:
      'Classic conceptual proof question asking how isomer count experimentally distinguishes $O_h$ from $D_{6h}$ hexagonal or $D_{3h}$ prismatic geometries.',
    iiserTips:
      'For $[\\mathrm{MA_3B_3}]$, both $O_h$ (fac/mer) and planar hexagonal give 2 or 3 isomers (planar gives 3, $O_h$ gives 2, trigonal prism gives 3)—again confirming $O_h$ gives strictly 2!',
    commonTrap:
      'Thinking $90^\\circ$ cis and $180^\\circ$ trans exist in tetrahedral $\\mathrm{CN}=4$ complexes—every bond angle in $T_d$ is identical ($109.5^\\circ$).',
    crossRefs: ['ch6-m04-02', 'ch6-m04-03'],
    isHighYield: false,
  },
  {
    id: 'ch6-m01-05',
    chapterId: 6,
    moduleId: 1,
    category: "Werner's Theory",
    title: 'Palladium(II) & Platinum(IV) Ammine Chloride Series',
    latex: String.raw`\mathrm{PdCl_2\cdot 4NH_3} \equiv [\mathrm{Pd(NH_3)_4}]\mathrm{Cl_2}\;(\mathrm{CN}=4) \qquad \mathrm{PtCl_4\cdot x\,NH_3} \equiv [\mathrm{Pt(NH_3)_xCl_{6-x}}]\mathrm{Cl_{x-2}}\;(\mathrm{CN}=6)`,
    description:
      'Unlike $\\mathrm{Co}^{3+}$ and $\\mathrm{Pt}^{4+}$ ($d^6$, octahedral $\\mathrm{CN}=6$), divalent $\\mathrm{Pd}^{2+}$ and $\\mathrm{Pt}^{2+}$ ($d^8$) strongly adopt square planar $\\mathrm{CN}=4$, giving $2\\text{ mol AgCl}$ from $\\mathrm{PdCl_2\\cdot 4NH_3}$ and $0\\text{ mol AgCl}$ from $\\mathrm{PtCl_2\\cdot 2NH_3}$.',
    variables: [
      { symbol: String.raw`\mathrm{CN}(\mathrm{Pd}^{2+},\mathrm{Pt}^{2+})`, meaning: 'Square planar 4-coordination for $d^8$ heavier metals', unit: 'Count $= 4$' },
      { symbol: String.raw`x-2`, meaning: 'Ionisable $\\mathrm{Cl}^-$ in $\\mathrm{PtCl_4\\cdot xNH_3}$ for $x \\in \\{6,5,4,3,2\\}$ ($4,3,2,1,0\\,\\mathrm{AgCl}$)', unit: 'mol $\\mathrm{AgCl}$' },
    ],
    validity: [
      'In $\\mathrm{K_2[PtCl_6]}$, all 6 chlorides are inside the sphere ($0\\,\\mathrm{AgCl}$, $1:2$ electrolyte with $i=3$)',
      '$\\mathrm{PtCl_4\\cdot 2HCl}$ is $\\mathrm{H_2[PtCl_6]}$ ($1:2$ strong acid, $0\\,\\mathrm{AgCl}$)',
    ],
    examApplication:
      'Frequently paired in NCERT/JEE tables mixing $\\mathrm{PdCl_2\\cdot 4NH_3}$, $\\mathrm{NiCl_2\\cdot 6H_2O}$, and $\\mathrm{PtCl_4\\cdot 2HCl}$ to test variable $\\mathrm{CN}$ recognition.',
    iiserTips:
      'Whenever $\\mathrm{HCl}$ appears in an adduct like $\\mathrm{PtCl_4\\cdot 2HCl}$, treat $\\mathrm{H^+}$ as counter-cations ($\\mathrm{H_2[PtCl_6]}$) and count $i = 3$ ions with ZERO $\\mathrm{AgCl}$!',
    commonTrap:
      'Writing $\\mathrm{PdCl_2\\cdot 4NH_3}$ as $\\mathrm{CN}=6$ ($[\\mathrm{Pd(NH_3)_4Cl_2}]$) giving $0\\,\\mathrm{AgCl}$—because $\\mathrm{Pd}^{2+}$ uses $\\mathrm{CN}=4$, BOTH chlorides sit outside as counter-ions ($2\\,\\mathrm{AgCl}$)!',
    crossRefs: ['ch6-m01-02', 'ch6-m05-05'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: DEFINITIONS & FUNDAMENTAL COORDINATION TERMS (6 Cards)
  // =====================================================================
  {
    id: 'ch6-m02-01',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Double Salt vs Coordination Complex Identity',
    latex: String.raw`\text{Mohr: }\mathrm{FeSO_4\cdot(NH_4)_2SO_4\cdot 6H_2O} \xrightarrow{\mathrm{H_2O}} \mathrm{Fe^{2+} + 2NH_4^+ + 2SO_4^{2-}}\quad\text{vs}\quad\mathrm{K_4[Fe(CN)_6]} \xrightarrow{\mathrm{H_2O}} \mathrm{4K^+ + [Fe(CN)_6]^{4-}}`,
    description:
      'Double salts (Carnallite $\\mathrm{KCl\\cdot MgCl_2\\cdot 6H_2O}$, Mohr’s salt, Potash alum) exist only in the solid crystal lattice and dissociate completely into constituent simple ions in water; coordination compounds retain the complex ion intact inside $[\\dots]$ in both solid and solution.',
    variables: [
      { symbol: String.raw`[M\mathrm{L}_n]`, meaning: 'Coordination entity (sphere) that preserves M–L coordinate bonds in solution', unit: 'Complex ion' },
      { symbol: String.raw`i_{\text{Mohr}} = 5`, meaning: 'Complete ionic dissociation test ($\\mathrm{Fe}^{2+}, \\mathrm{NH_4^+}, \\mathrm{SO_4^{2-}}$ all test positive)', unit: 'Ions' },
    ],
    validity: [
      'Aqueous $\\mathrm{K_4[Fe(CN)_6]}$ gives negative tests for free $\\mathrm{Fe^{2+}}$ and $\\mathrm{CN^-}$',
      'Aqueous Carnallite yields $i = 4$ ($\\mathrm{K^+}, \\mathrm{Mg^{2+}}, 3\\mathrm{Cl^-}$); Potash alum $\\mathrm{KAl(SO_4)_2\\cdot 12H_2O}$ yields $i = 4$ ($\\mathrm{K^+}, \\mathrm{Al^{3+}}, 2\\mathrm{SO_4^{2-}}$)',
    ],
    examApplication:
      'Direct qualitative analysis question comparing positive ion tests and $i$-values between Mohr’s salt / Carnallite and ferrocyanide complexes.',
    iiserTips:
      'Potash alum written per formula unit $\\mathrm{K_2SO_4\\cdot Al_2(SO_4)_3\\cdot 24H_2O}$ gives $i=8$, or per empirical $\\mathrm{KAl(SO_4)_2\\cdot 12H_2O}$ gives $i=4$. Read the formula stoichiometry carefully!',
    commonTrap:
      'Confusing $\\mathrm{K_3[Fe(CN)_6]}$ ($i=4$ total ions) with a double salt—even though it contains two cations/components, $\\mathrm{CN^-}$ stays bound to $\\mathrm{Fe^{3+}}$.',
    crossRefs: ['ch6-m01-03', 'ch6-m02-02'],
    isHighYield: false,
  },
  {
    id: 'ch6-m02-02',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Exact Coordination Number (CN) Summation Rule',
    latex: String.raw`\mathrm{CN} = \sum_{i} n_i\,d_i \qquad \text{(strictly }\sigma\text{-donor atom pairs attached to central }M\text{)}`,
    description:
      'The coordination number of a metal equals the total number of ligand $\\sigma$-donor atoms directly coordinated to it inside the square brackets—calculated as the sum over each ligand type of its stoichiometric count $n_i$ times its denticity $d_i$.',
    variables: [
      { symbol: String.raw`n_i`, meaning: 'Number of ligands of type $i$ inside the coordination sphere', unit: 'Count' },
      { symbol: String.raw`d_i`, meaning: 'Denticity (number of active $\\sigma$-donor atoms per ligand molecule)', unit: 'Donors / ligand' },
    ],
    validity: [
      'Purely $\\pi$-backbonds (e.g. $M \\to \\mathrm{CO}\\,(\\pi^*)$) do NOT increase $\\mathrm{CN}$',
      'For $\\eta^5\\text{-}\\mathrm{C_5H_5}$ (cyclopentadienyl), electron count is $6e^-$ ($3$ electron pairs), often counted as $\\mathrm{CN}=3$ electron pairs (or $6$ in sandwich $[\\mathrm{Fe}(\\eta^5\\text{-}\\mathrm{C_5H_5})_2]$)',
    ],
    examApplication:
      'Essential first step before naming, assigning geometry, or counting stereoisomers in mixed polydentate complexes like $[\\mathrm{Co(en)_2Cl_2}]^+$ ($\\mathrm{CN}=2(2)+2(1)=6$) or $[\\mathrm{Cr(C_2O_4)_3}]^{3-}$ ($\\mathrm{CN}=6$).',
    iiserTips:
      'Check $[\\mathrm{Fe(EDTA)}]^-$ ($d=6 \\implies \\mathrm{CN}=6$), $[\\mathrm{Ca(EDTA)}]^{2-}$ ($\\mathrm{CN}=6$), and $[\\mathrm{Co(en)_2(NH_3)Cl}]^{2+}$ ($2\\times 2 + 1 + 1 = 6$).',
    commonTrap:
      'Counting ligand molecules instead of donor atoms! $[\\mathrm{Cr(C_2O_4)_3}]^{3-}$ has $3$ oxalate ligands, but its coordination number is $6$, NOT $3$.',
    crossRefs: ['ch6-m02-04', 'ch6-m01-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m02-03',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Central Metal Oxidation State & Non-Innocent Ligands',
    latex: String.raw`\mathrm{Ox}(M) = Q_{\text{sphere}} - \sum_{i} n_i\,q_i \qquad \text{with } Q_{\text{sphere}} = -Q_{\text{counter-ions}}`,
    description:
      'The oxidation number of the central metal equals the net charge on the coordination entity minus the algebraic sum of formal charges $q_i$ carried by all ligands when removed with their shared electron pairs.',
    variables: [
      { symbol: String.raw`Q_{\text{sphere}}`, meaning: 'Net electric charge on $[M\\mathrm{L}_n]$ complex ion', unit: 'Elementary charge $e$' },
      { symbol: String.raw`q_i`, meaning: 'Formal charge per ligand of type $i$ ($0$ for $\\mathrm{NH_3,H_2O,CO,en}$; $-1$ for $\\mathrm{X^-,CN^-,NO_2^-,gly^-,dmg^-}$; $-2$ for $\\mathrm{ox^{2-},S_2O_3^{2-}}$)', unit: '$e$' },
    ],
    validity: [
      'Counter-ion charge sum $+\\;Q_{\\text{sphere}} = 0$ for the neutral salt',
      '$\\mathrm{NO}$ acts as neutral $3e^-$ donor ($0$ charge in simple carbonyl nitrosyls) OR as nitrosonium $\\mathrm{NO}^+$ ($+1$ charge) in Brown Ring $[\\mathrm{Fe(H_2O)_5(NO)}]^{2+}$ and Nitroprusside $[\\mathrm{Fe(CN)_5(NO)}]^{2-}$',
    ],
    examApplication:
      'Required for Roman numeral Stock notation, $d^n$ electron count in VBT/CFT, and magnetic moment calculations.',
    iiserTips:
      'Three legendary exam oxidation states: Brown Ring $[\\mathrm{Fe(H_2O)_5(NO)}]^{2+}$ has $\\mathrm{Fe(+I)}$ (since $\\mathrm{NO^+}$ is $+1$, $\\mu = 3.87\\text{ BM}$), Sodium nitroprusside $\\mathrm{Na_2[Fe(CN)_5(NO)]}$ has $\\mathrm{Fe(+II)}$ (diamagnetic, $\\mathrm{NO^+}$), and $\\mathrm{K_3[Co(NO_2)_6]}$ has $\\mathrm{Co(+III)}$.',
    commonTrap:
      'Treating $\\mathrm{NO}$ as neutral ($0$) in Brown Ring or Nitroprusside—you get wrong Fe oxidation states ($+2$ or $+3$) and wrong spin counts!',
    crossRefs: ['ch6-m03-04', 'ch6-m07-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m02-04',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Ligand Denticity, Flexidenticity & Chelate Rings',
    latex: String.raw`d = \text{donor atoms bound simultaneously per ligand} \qquad \mathrm{EDTA}^{4-}\!: d_{\max}=6\;(2\text{ N}, 4\text{ O}^-) \qquad n_{\text{rings}} = d - 1\text{ (mononuclear)}`,
    description:
      'Ligands span unidentate ($d=1$), bidentate ($d=2$: $\\mathrm{en}$, $\\mathrm{C_2O_4^{2-}}$, $\\mathrm{gly^-}$, $\\mathrm{dmg^-}$, $\\mathrm{acac^-}$, $\\mathrm{bipy}$, $\\mathrm{phen}$), tridentate ($\\mathrm{dien}$, $d=3$), tetradentate ($\\mathrm{trien}$, $d=4$), up to hexadentate ($\\mathrm{EDTA^{4-}}$, $d=6$). Flexidentate ligands ($\\mathrm{SO_4^{2-}}, \\mathrm{CO_3^{2-}}, \\mathrm{NO_3^-}, \\mathrm{EDTA^{4-}}$) vary $d$ across complexes.',
    variables: [
      { symbol: String.raw`d`, meaning: 'Number of donor sites bound to the SAME metal centre', unit: 'Donors' },
      { symbol: String.raw`n_{\text{rings}}`, meaning: 'Number of chelate rings formed by one $d$-dentate ligand ($5$ rings for $\\mathrm{EDTA^{4-}}$)', unit: 'Rings' },
    ],
    validity: [
      'Most stable chelate rings are 5-membered (saturated $\\mathrm{en}$) and 6-membered (delocalised $\\mathrm{acac^-},\\,\\mathrm{dmg^-}$)',
      'Strained 3- or 4-membered chelate rings ($\\mathrm{N_2H_4}$, $\\mathrm{NH_2OH}$) almost never chelate; $\\mathrm{N_2H_4}$ acts unidentate or bridging',
    ],
    examApplication:
      'Counts chelate rings in $[\\mathrm{M(EDTA)}]^{(4-x)-}$ ($5$ rings!) and distinguishes chelating bidentates from $\\mathrm{N_2H_4}$ or $\\mathrm{NO_2^-}$ (non-chelating).',
    iiserTips:
      'Why does $\\mathrm{EDTA^{4-}}$ form 5 rings? A $d$-dentate ligand wrapping one metal closes $d - 1 = 6 - 1 = 5$ chelate rings (all 5-membered)!',
    commonTrap:
      'Calling hydrazine ($\\mathrm{NH_2-NH_2}$) a bidentate chelating ligand or calling $\\mathrm{NO_2^-}$ bidentate when it binds one metal as $\\kappa N$ or $\\kappa O$ (4-membered M–O–N–O ring is strained; in rare bidentate nitrate/acetate it chelates weakly, never hydrazine).',
    crossRefs: ['ch6-m02-02', 'ch6-m02-06'],
    isHighYield: true,
  },
  {
    id: 'ch6-m02-05',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Ambidentate Ligands & Homoleptic / Heteroleptic Classes',
    latex: String.raw`M\text{-}\mathrm{NO_2^-}\;(\kappa N) \leftrightarrow M\text{-}\mathrm{ONO^-}\;(\kappa O) \quad|\quad M\text{-}\mathrm{CN^-}\leftrightarrow M\text{-}\mathrm{NC^-} \quad|\quad M\text{-}\mathrm{SCN^-}\leftrightarrow M\text{-}\mathrm{NCS^-}`,
    description:
      'Ambidentate ligands are unidentate ligands carrying two chemically distinct donor atoms that coordinate through only ONE atom at a time, giving linkage isomerism. Complexes bearing one identical ligand type are homoleptic ($[\\mathrm{Co(NH_3)_6}]^{3+}$); multiple ligand types give heteroleptic ($[\\mathrm{Co(NH_3)_4Cl_2}]^+$).',
    variables: [
      { symbol: String.raw`\kappa N / \kappa O`, meaning: 'IUPAC kappa locator denoting which donor atom binds to $M$', unit: 'Atom tag' },
    ],
    validity: [
      '$\\mathrm{S_2O_3^{2-}}$ (thiosulfato-S vs -O) and $\\mathrm{NCO^- / CNO^-}$ are also ambidentate',
      'Ambidentate ligands bind through ONE atom per metal; if both atoms bridge two metals simultaneously, it is a bridging $\\mu$-ligand, not linkage isomerism',
    ],
    examApplication:
      'Directly identifies which complexes can show linkage isomerism and classifies complexes as homoleptic vs heteroleptic.',
    iiserTips:
      'HSAB rule predicts linkage preference: soft metals ($\\mathrm{Pt^{2+}, Hg^{2+}, Pd^{2+}}$) bind soft $\\mathrm{S}$ in $\\mathrm{M-SCN}$; hard/borderline metals ($\\mathrm{Fe^{3+}, Cr^{3+}, Zn^{2+}}$) bind harder $\\mathrm{N}$ in $\\mathrm{M-NCS}$.',
    commonTrap:
      'Calling $\\mathrm{en}$ or $\\mathrm{NH_3}$ ambidentate, or counting $\\mathrm{K_4[Fe(CN)_6]}$ as heteroleptic—only ligands inside $[\\dots]$ determine homoleptic vs heteroleptic!',
    crossRefs: ['ch6-m03-03', 'ch6-m04-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m02-06',
    chapterId: 6,
    moduleId: 2,
    category: 'Key Definitions',
    title: 'Stepwise Stability (β_n) & Entropic Chelate Effect',
    latex: String.raw`\beta_n = K_1 K_2 \cdots K_n = \frac{[M\mathrm{L}_n]}{[M][\mathrm{L}]^n} = \frac{1}{K_{\text{inst}}} \qquad \Delta G^\circ = -RT\ln\beta_n = \Delta H^\circ - T\Delta S^\circ`,
    description:
      'Overall formation constant $\\beta_n$ is the product of stepwise constants $K_1, K_2, \\dots, K_n$ (typically $K_1 > K_2 > K_3 > K_4$ due to statistical & steric factors) and equals the reciprocal of the instability/dissociation constant $K_{\\text{inst}}$. Chelation boosts $\\beta_n$ largely via a large positive entropy change ($\\Delta S^\\circ > 0$).',
    variables: [
      { symbol: String.raw`\beta_n`, meaning: 'Overall thermodynamic formation (stability) constant for $[M\\mathrm{L}_n]$', unit: '$\\mathrm{M}^{-n}$' },
      { symbol: String.raw`K_{\text{inst}}`, meaning: 'Dissociation / instability constant ($1/\\beta_n$)', unit: '$\\mathrm{M}^{n}$' },
      { symbol: String.raw`\Delta S^\circ`, meaning: 'Reaction entropy ($>0$ when one chelating ligand displaces multiple $\\mathrm{H_2O}$ molecules)', unit: '$\\text{J mol}^{-1}\\text{K}^{-1}$' },
    ],
    validity: [
      'Example: $[\\mathrm{Cd(H_2O)_4}]^{2+} + 2\\,\\mathrm{en} \\rightleftharpoons [\\mathrm{Cd(en)_2}]^{2+} + 4\\,\\mathrm{H_2O}$ converts $3$ particles into $5$ ($\\Delta n = +2 > 0$)',
      'Order of stability for $\\mathrm{Cu^{2+}}$: $\\log\\beta$ rises from $\\mathrm{NH_3}$ ($4$ ligands) $<$ $\\mathrm{en}$ ($2$ ligands, $2$ rings) $<$ $\\mathrm{trien}$ ($1$ ligand, $3$ rings) $\\ll$ macrocycle cyclam (macrocyclic effect)',
    ],
    examApplication:
      'Explains why $\\mathrm{EDTA}$ complexes have $\\log\\beta \\approx 16$–$25$ and predicts stepwise equilibrium concentrations in IISER numericals.',
    iiserTips:
      'Wait for a rare $K_n$ reversal: for $[\\mathrm{CdCl}_x]^{2-x}$ or $\\mathrm{Fe}^{2+}/\\mathrm{bipy}$, $K_3 > K_2$ occurs ONLY when coordination geometry switches (Octahedral $\\to$ Tetrahedral) or spin state flips (HS $\\to$ LS) mid-way!',
    commonTrap:
      'Saying the chelate effect is primarily due to stronger $M\\text{-}N$ enthalpic bonds—when $\\mathrm{NH_3}$ is replaced by $\\mathrm{en}$, $\\Delta H^\\circ$ barely changes; $+T\\Delta S^\\circ$ dominates $\\Delta G^\\circ$!',
    crossRefs: ['ch6-m02-04', 'ch6-m07-01'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 3: IUPAC NOMENCLATURE OF COORDINATION COMPOUNDS (5 Cards)
  // =====================================================================
  {
    id: 'ch6-m03-01',
    chapterId: 6,
    moduleId: 3,
    category: 'IUPAC Nomenclature',
    title: 'Cation-First Rule & Counter-Ion Prefix Omission',
    latex: String.raw`\underbrace{\text{Cation (simple or complex)}}_{\text{no counter-ion count prefix}} \quad + \quad \underbrace{\text{Anion (simple or complex)}}_{\text{no counter-ion count prefix}}`,
    description:
      'Whether a coordination compound is neutral, cationic, or anionic, the cation is always named first followed by a single space before the anion. Inside the complex bracket, the metal + all ligands form one continuous unspaced word; simple counter-ions NEVER receive `di/tri/tetra` prefixes.',
    variables: [
      { symbol: String.raw`\mathrm{K_3[Fe(CN)_6]}`, meaning: 'Named $\\text{Potassium hexacyanidoferrate(III)}$, NOT tripotassium', unit: 'Anionic complex' },
      { symbol: String.raw`[\mathrm{Co(NH_3)_6}]\mathrm{Cl_3}`, meaning: 'Named $\\text{Hexaamminecobalt(III) chloride}$, NOT trichloride', unit: 'Cationic complex' },
    ],
    validity: [
      'Counter-ion stoichiometry is uniquely fixed by the metal Stock Roman numeral and overall electroneutrality',
      'Leave NO space between ligand names and metal name inside the coordination sphere',
    ],
    examApplication:
      'Eliminates 50% of multiple-choice IUPAC distractors immediately by checking whether `tripotassium` or `trichloride` appears outside the sphere.',
    iiserTips:
      'Note the difference: inside brackets, $\\mathrm{Cl^-}$ is `chlorido` (multiplied with `di/tri`); outside brackets, $\\mathrm{Cl^-}$ is simply `chloride` without a count prefix.',
    commonTrap:
      'Writing `Tripotassium hexacyanidoferrate(III)` or `Hexaamminecobalt(III) trichloride`—BOTH violate IUPAC rule 1!',
    crossRefs: ['ch6-m03-02', 'ch6-m03-04'],
    isHighYield: true,
  },
  {
    id: 'ch6-m03-02',
    chapterId: 6,
    moduleId: 3,
    category: 'IUPAC Nomenclature',
    title: 'Alphabetical Sorting & `bis / tris / tetrakis` Brackets',
    latex: String.raw`\text{Order purely by ligand root letter (ignore }\underbrace{\text{di, tri, tetra, bis, tris}}_{\text{prefixes excluded}}\text{)} \quad\Big|\quad \text{Complex/polydentate ligand} \to \text{bis(}\dots\text{)}`,
    description:
      'All ligands in the formula are ordered alphabetically by ligand name (ignoring multiplicative prefixes `di`, `tri`, `bis`, `tris`). In writing the formula, the metal symbol goes first followed alphabetically by ligand symbols (updated 2005 IUPAC). Use `bis`, `tris`, `tetrakis` with parentheses when the ligand name already contains `di/tri` or is polydentate organic.',
    variables: [
      { symbol: String.raw`\text{bis(ethane-1,2-diamine)}`, meaning: 'Used instead of `di-` for `en` because `di` is already inside `diamine`', unit: '$n=2$' },
      { symbol: String.raw`\text{tris(triphenylphosphane)}`, meaning: 'Used for bulky $\\mathrm{PPh_3}$ (or `oxalato` in some conventions `tris(oxalato)` vs `trioxalato`)', unit: '$n=3$' },
    ],
    validity: [
      'Example: $[\\mathrm{Co(NH_3)_4Cl(NO_2)}]\\mathrm{Cl}$ $\\to$ $\\text{Tetraamminechloridonitrito-}\\kappa\\text{N-cobalt(III) chloride}$ (`a` in ammine $<$ `c` in chlorido $<$ `n` in nitrito)',
      'NEVER elide double vowels: `tetra` + `aqua` $\\to$ `tetraaqua` (NOT `tetraqua`); `hexa` + `ammine` $\\to$ `hexaammine` (NOT `hexammine`)',
    ],
    examApplication:
      'Tests subtle edge cases: `tetraaqua`, `hexaammine`, sorting `chlorido` (`c`) after `ammine` (`a`) even if `di` precedes `chlorido`.',
    iiserTips:
      'For `[Pt(NH3)2Cl(NH2CH3)]Cl`: compare "a"mmine, "c"hlorido, "m"ethanamine (methylamine) $\\implies$ `Diamminechlorido(methanamine)platinum(II) chloride`.',
    commonTrap:
      'Sorting `dichloro` (`d`) after `ammine` (`a`) or after `aqua`—you compare `c` (chlorido) against `a` (ammine/aqua), NOT `d`!',
    crossRefs: ['ch6-m03-01', 'ch6-m03-03'],
    isHighYield: true,
  },
  {
    id: 'ch6-m03-03',
    chapterId: 6,
    moduleId: 3,
    category: 'IUPAC Nomenclature',
    title: 'Anionic (`-ido / -ato`), Neutral (`ammine`), & Cationic Ligands',
    latex: String.raw`\mathrm{X^-} \to \text{-ido}\quad|\quad \mathrm{O^{2-}} \to \text{oxido}\quad|\quad \mathrm{NH_3} \to \text{ammine}\quad|\quad \mathrm{H_2O} \to \text{aqua}\quad|\quad \mathrm{CO} \to \text{carbonyl}\quad|\quad \mathrm{NO} \to \text{nitrosyl}`,
    description:
      'IUPAC (2005/NCERT) appends `-o` to anionic ligand stems (`-ide` $\\to$ `-ido`, `-ite` $\\to$ `-ito`, `-ate` $\\to$ `-ato`). Neutral ligands use standard molecular names except four special ones: `ammine` ($\\mathrm{NH_3}$), `aqua` ($\\mathrm{H_2O}$), `carbonyl` ($\\mathrm{CO}$), and `nitrosyl` ($\\mathrm{NO}$).',
    variables: [
      { symbol: String.raw`\mathrm{Cl^-,\,CN^-,\,OH^-,\,H^-}`, meaning: '`chlorido`, `cyanido` (or `-κC`), `hydroxido`, `hydrido`', unit: 'Anionic ($-1$)' },
      { symbol: String.raw`\mathrm{C_2O_4^{2-},\,CO_3^{2-},\,SO_4^{2-}}`, meaning: '`oxalato`, `carbonato`, `sulfato`', unit: 'Anionic ($-2$)' },
      { symbol: String.raw`\mathrm{NO^+,\,N_2H_5^+}`, meaning: 'Rare cationic ligands end in `-ium`: `nitrosonium`, `hydrazinium`', unit: 'Cationic ($+1$)' },
    ],
    validity: [
      'Organic ammines use ONE `m` (`methanamine`), whereas inorganic $\\mathrm{NH_3}$ ALWAYS uses TWO `m`s (`ammine`)',
      'Ambidentate $\\mathrm{NO_2^-}$: `nitrito-κN` (or `nitrito-N`, older `nitro`) vs `nitrito-κO` (older `nitrito`)',
    ],
    examApplication:
      'Catches spelling traps (`amine` vs `ammine`), modern `-ido` vs legacy `-o` (`chlorido` vs `chloro`), and ambidentate suffixes (`thiocyanato-κS` vs `thiocyanato-κN`).',
    iiserTips:
      'Notice NCERT uses BOTH modern (`chlorido`, `cyanido`) and mentions legacy equivalents (`nitro` for `-N` vs `nitrito` for `-O`); prefer `nitrito-κN / nitrito-κO` when shown in options.',
    commonTrap:
      'Writing `amine` (single $m$) for $\\mathrm{NH_3}$, or writing `oxalate` instead of `oxalato` inside $[\\mathrm{Cr(C_2O_4)_3}]^{3-}$.',
    crossRefs: ['ch6-m02-05', 'ch6-m03-02'],
    isHighYield: true,
  },
  {
    id: 'ch6-m03-04',
    chapterId: 6,
    moduleId: 3,
    category: 'IUPAC Nomenclature',
    title: 'Anionic Metal Suffix (`-ate`) & Stock Roman Numerals',
    latex: String.raw`\text{Cationic / Neutral Sphere} \to \text{Element Name(Ox)} \qquad \text{Anionic Sphere} \to \text{Latin Root + ate(Ox)}`,
    description:
      'If the complex entity carries a net negative charge (anionic complex), the metal name takes the suffix `-ate` using its Latin root where applicable. Neutral and cationic complexes use the unmodified English element name followed immediately by the oxidation state in parentheses.',
    variables: [
      { symbol: String.raw`\text{Fe / Cu / Ag / Au / Pb / Sn}`, meaning: '`ferrate` / `cuprate` / `argentate` / `aurate` / `plumbate` / `stannate`', unit: 'Latin `-ate`' },
      { symbol: String.raw`\text{Co / Cr / Ni / Pt / Zn / Al}`, meaning: '`cobaltate` / `chromate` / `nickelate` / `platinate` / `zincate` / `aluminate`', unit: 'Standard `-ate`' },
      { symbol: String.raw`(0)`, meaning: 'Zero oxidation state written as `(0)`, e.g. $\\text{Tetracarbonylnickel(0)}$', unit: 'Stock digit' },
    ],
    validity: [
      'Counter-ion cation $\\mathrm{K^+}$ guarantees an anionic complex (`Potassium ...ate`); counter-ion anion $\\mathrm{Cl^-}$ guarantees a cationic complex',
      'Tungsten (`W`) becomes `tungstate`; Mercury (`Hg`) becomes `mercurate` (NOT hydrargyrate)',
    ],
    examApplication:
      'Instant identification between `[Pt(NH3)4]Cl2` (`platinum(II)`) and `K2[PtCl6]` (`platinate(IV)`), or between `Ni(CO)4` (`nickel(0)`) and `[NiCl4]2-` (`nickelate(II)`).',
    iiserTips:
      'Always write `silver`/`argentate`, `gold`/`aurate`, `iron`/`ferrate`, `copper`/`cuprate`, `lead`/`plumbate`, `tin`/`stannate` cleanly!',
    commonTrap:
      'Using `ironate` instead of `ferrate`, `platinumate` instead of `platinate`, or forgetting `(0)` in $\\mathrm{Fe(CO)_5}$ (`Pentacarbonyliron(0)`).',
    crossRefs: ['ch6-m02-03', 'ch6-m03-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m03-05',
    chapterId: 6,
    moduleId: 3,
    category: 'IUPAC Nomenclature',
    title: 'Bridging (`μ-`) Dimers & Double-Complex Salts',
    latex: String.raw`[( \mathrm{NH_3})_4\mathrm{Co}(\mu\text{-}\mathrm{NH_2})(\mu\text{-}\mathrm{OH})\mathrm{Co}(\mathrm{NH_3})_4]^{4+} \quad\Big|\quad [\mathrm{Pt(NH_3)_4}][\mathrm{PtCl_4}] \text{ (bis-complex)}`,
    description:
      'Bridging ligands linking two metal centres are preceded by the Greek prefix $\\mu$- (separated by hyphens) and sorted alphabetically with non-bridging ligands. Double-complex salts containing BOTH complex cation and complex anion name the cationic sphere first and anionic sphere second with `-ate`.',
    variables: [
      { symbol: String.raw`\mu`, meaning: 'Bridging ligand prefix (use `di-μ-chlorido` for two identical bridging $\\mathrm{Cl^-}$)', unit: 'Prefix' },
      { symbol: String.raw`[\mathrm{Pt(NH_3)_4}][\mathrm{PtCl_4}]`, meaning: 'Magnus’s green salt: $\\text{Tetraammineplatinum(II) tetrachloridoplatinate(II)}$', unit: 'Pt(II)/Pt(II)' },
    ],
    validity: [
      'In double-complex salts like $[\\mathrm{Ag(NH_3)_2}][\\mathrm{Ag(CN)_2}]$, verify oxidation state balance across BOTH spheres ($+1 + 1 = 0$ after ligands)',
      'Geometrical prefixes `cis-`, `trans-`, `fac-`, `mer-` are italicized and placed before the complex name',
    ],
    examApplication:
      'High-difficulty JEE Advanced questions ask the IUPAC name of Magnus’s salt $[\\mathrm{Pt(NH_3)_4}][\\mathrm{PtCl_4}]$ or $\\mu$-amido-$\\mu$-hydroxido cobalt dimers (remember $2\\times \\mathrm{Co}^{3+} + \\mathrm{NH_2^-} + \\mathrm{OH^-} = +4$ charge!).',
    iiserTips:
      'To split $[\\mathrm{Pt(NH_3)_4}][\\mathrm{PtCl_4}]$ oxidation states quickly, remember $\\mathrm{Pt}$ most stably forms $\\mathrm{Pt(II)}$ ($\\mathrm{CN}=4$, square planar) and $\\mathrm{Pt(IV)}$ ($\\mathrm{CN}=6$, octahedral)—so both spheres with $\\mathrm{CN}=4$ here are $\\mathrm{Pt(II)}$!',
    commonTrap:
      'Assigning $\\mathrm{Pt(0)}$ and $\\mathrm{Pt(IV)}$ to Magnus’s green salt—that would force octahedral $\\mathrm{CN}=6$ on $\\mathrm{Pt(IV)}$, contradicting $[\\mathrm{PtCl_4}]^{2-}$!',
    crossRefs: ['ch6-m03-04', 'ch6-m01-05'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 4: ISOMERISM IN COORDINATION COMPOUNDS (6 Cards)
  // =====================================================================
  {
    id: 'ch6-m04-01',
    chapterId: 6,
    moduleId: 4,
    category: 'Structural Isomerism',
    title: 'Four Structural Isomerism Types & CrCl3·6H2O Hydration',
    latex: String.raw`\text{Violet }[\mathrm{Cr(H_2O)_6}]\mathrm{Cl_3}\;(0\,\mathrm{H_2O}\text{ lost}) \;\leftrightarrow\; \text{Grey-Green }[\mathrm{Cr(H_2O)_5Cl}]\mathrm{Cl_2}\cdot\mathrm{H_2O}\;(1\,\mathrm{H_2O}\text{ lost}) \;\leftrightarrow\; \text{Dark Green }[\mathrm{Cr(H_2O)_4Cl_2}]\mathrm{Cl}\cdot 2\mathrm{H_2O}\;(2\,\mathrm{H_2O}\text{ lost})`,
    description:
      'Structural isomers share the same composition but differ in chemical bond connectivity: (1) Ionisation (swaps inner ligand with outer counter-ion, e.g. $[\\mathrm{Co(NH_3)_5(SO_4)}]\\mathrm{Br}$ vs $[\\mathrm{Co(NH_3)_5Br}]\\mathrm{SO_4}$), (2) Solvate/Hydrate (water inside vs lattice water removed over $\\text{conc. }\\mathrm{H_2SO_4}$), (3) Linkage (ambidentate donor flip), (4) Coordination (ligand exchange between complex cation & anion).',
    variables: [
      { symbol: String.raw`n_{\text{desiccator}}`, meaning: 'Lattice water molecules per formula lost over $\\text{conc. }\\mathrm{H_2SO_4}$ ($0, 1, 2\\text{ mol}$)', unit: 'mol $\\mathrm{H_2O}$' },
      { symbol: String.raw`n_{\mathrm{AgCl}}`, meaning: 'Outer chloride count ($3, 2, 1\\text{ mol}$) complementing the inner sphere', unit: 'mol $\\mathrm{AgCl}$' },
    ],
    validity: [
      'Jørgensen’s classic linkage pair: Yellow $[\\mathrm{Co(NH_3)_5(NO_2)}]\\mathrm{Cl_2}$ ($N$-bound) vs Red $[\\mathrm{Co(NH_3)_5(ONO)}]\\mathrm{Cl_2}$ ($O$-bound)',
      'Coordination isomerism example: $[\\mathrm{Co(NH_3)_6}][\\mathrm{Cr(CN)_6}]$ vs $[\\mathrm{Cr(NH_3)_6}][\\mathrm{Co(CN)_6}]$',
    ],
    examApplication:
      'Classic quantitative dehydration + $\\mathrm{AgCl}$ titration problem using $\\mathrm{CrCl_3\\cdot 6H_2O}$ molar mass $266.5\\text{ g mol}^{-1}$.',
    iiserTips:
      'Notice the sum law in $\\mathrm{CrCl_3\\cdot 6H_2O}$: $(\\text{lattice }\\mathrm{H_2O}\\text{ lost}) + (\\mathrm{AgCl}\\text{ precipitated}) = 3$ in all three hydrate isomers! Wait—always double check: $0+3=3$, $1+2=3$, $2+1=3$!',
    commonTrap:
      'Assuming $[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{SO_4}$ and $[\\mathrm{Co(NH_3)_5(SO_4)}]\\mathrm{Cl}$ only differ chemically when they actually fail to balance formula—watch ligand stoichiometry when picking ionisation pairs! ($\\mathrm{SO_4^{2-}}$ balances two $+1$? No: $[\\mathrm{Co(NH_3)_5(SO_4)}]\\mathrm{Br}$ vs $[\\mathrm{Co(NH_3)_5Br}]\\mathrm{SO_4}$ balances!).',
    crossRefs: ['ch6-m01-02', 'ch6-m02-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m04-02',
    chapterId: 6,
    moduleId: 4,
    category: 'Stereoisomerism',
    title: 'CN = 4 Stereoisomerism: Tetrahedral vs Square Planar',
    latex: String.raw`\text{Square Planar }[\mathrm{Mabcd}] \implies 3\text{ GI},\; 0\text{ OI} \qquad\Big|\qquad \text{Tetrahedral }[\mathrm{Mabcd}] \implies 0\text{ GI},\; 2\text{ OI (}d/l\text{ pair)}`,
    description:
      'For $\\mathrm{CN}=4$: Tetrahedral complexes NEVER show geometrical isomerism because all four ligand positions are equidistant ($109.5^\\circ$); they are optically active only when all 4 substituents differ ($[\\mathrm{Mabcd}]$ or unsymmetric chelate $[\\mathrm{M(AB)_2}]$ with $T_d$ geometry like $[\\mathrm{Be(benzoylacetonato)_2}]$). Conversely, Square Planar complexes show geometrical isomerism for $\\mathrm{Ma_2b_2, Ma_2bc, Mabcd, M(AB)_2}$ ($3$ GI for $\\mathrm{Mabcd}$) but NEVER optical isomerism because the molecular plane is always a $\\sigma$-mirror plane!',
    variables: [
      { symbol: String.raw`\text{GI}_{\text{sq.pl.}}`, meaning: 'Fixing ligand `a` at vertex 1, ligand opposite `a` can be `b`, `c`, or `d` $\\implies 3$ isomers', unit: 'Geometrical count' },
      { symbol: String.raw`\sigma\text{-plane}`, meaning: 'Molecular plane in square planar complexes reflects every ligand onto itself', unit: 'Symmetry element' },
    ],
    validity: [
      'Square planar $\\mathrm{Ma_4}$ (1), $\\mathrm{Ma_3b}$ (1), $\\mathrm{Ma_2b_2}$ (2: cis/trans), $\\mathrm{Ma_2bc}$ (2: cis/trans), $\\mathrm{Mabcd}$ (3), $\\mathrm{M(AA)_2}$ (1), $\\mathrm{M(AB)_2}$ (2)',
      'Square planar $[\\mathrm{Mabcd}]$ has ZERO chiral isomers even with 4 different groups (unless one ligand itself contains an internal chiral carbon!)',
    ],
    examApplication:
      'Directly contrasts cis/trans isomerism in `[Pt(NH3)2Cl2]` (cisplatin vs transplatin) against tetrahedral optical chirality in `[M(gly)2]` vs `[Be(acac-R)2]`.',
    iiserTips:
      'To count Square Planar $[\\mathrm{Mabcd}]$ isomers effortlessly: freeze `a` at 12 o’clock and cycle ONLY which ligand sits trans (6 o’clock) to `a`—options are `b`, `c`, or `d` $\\implies$ exactly $3$ isomers!',
    commonTrap:
      'Saying square planar $[\\mathrm{Pt(NH_3)(py)(Cl)(Br)}]$ is optically active because 4 groups are different—false! A planar molecule with achiral ligands lies in its own mirror plane $\\sigma$.',
    crossRefs: ['ch6-m01-04', 'ch6-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch6-m04-03',
    chapterId: 6,
    moduleId: 4,
    category: 'Stereoisomerism',
    title: 'CN = 6 Octahedral Geometrical Isomerism (cis/trans & fac/mer)',
    latex: String.raw`\mathrm{Ma_4b_2} \to 2\;(cis/trans) \quad|\quad \mathrm{Ma_3b_3} \to 2\;(fac/mer) \quad|\quad \mathrm{M(AA)_2a_2} \to 2\;(cis/trans) \quad|\quad \mathrm{M(AB)_3} \to 2\;(fac/mer)`,
    description:
      'In an octahedron, two identical ligands at $90^\\circ$ form the `cis` isomer and at $180^\\circ$ form the `trans` isomer ($\\mathrm{Ma_4b_2}$). When three identical ligands occupy three vertices of one triangular octahedral face (all pairwise $90^\\circ$), they form `facial` (`fac`); when three lie along an equatorial meridian (one $180^\\circ$ pair, two $90^\\circ$ pairs), they form `meridional` (`mer`).',
    variables: [
      { symbol: String.raw`\text{fac}`, meaning: 'All three identical ligands mutually `cis` ($90^\\circ, 90^\\circ, 90^\\circ$) on one triangular face', unit: 'Isomer' },
      { symbol: String.raw`\text{mer}`, meaning: 'Two identical ligands `trans` ($180^\\circ$) and third at $90^\\circ$ to both along the meridian', unit: 'Isomer' },
    ],
    validity: [
      'Both `fac` and `mer` isomers of $[\\mathrm{Co(NH_3)_3(NO_2)_3}]$ are achiral ($0$ OI)',
      'In unsymmetrical bidentate $[\\mathrm{Co(gly)_3}]$ ($\\mathrm{M(AB)_3}$), BOTH `fac` (three N on one face) and `mer` lack $\\sigma$ and $i$ $\\implies 2\\text{ GI}$, BOTH optically active $\\implies 4\\text{ total stereoisomers}$!',
    ],
    examApplication:
      'Classic NCERT + JEE question on $[\\mathrm{Co(NH_3)_3(NO_2)_3}]$ (`fac/mer`) and $[\\mathrm{Cr(NH_3)_2Cl_2(en)}]^+$ or $[\\mathrm{Co(en)_2Cl_2}]^+$.',
    iiserTips:
      'Quick mental check for `fac/mer`: if you can pick any $3$ same ligands `a, a, a` in `mer`, one pair sits $180^\\circ$ apart; in `fac`, NO two `a` ligands are $180^\\circ$ apart!',
    commonTrap:
      'Thinking $[\\mathrm{Ma_3b_3}]$ has `cis/trans`—the correct descriptor for $\\mathrm{Ma_3b_3}$ and $\\mathrm{M(AB)_3}$ is `fac` / `mer`!',
    crossRefs: ['ch6-m04-04', 'ch6-m04-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m04-04',
    chapterId: 6,
    moduleId: 4,
    category: 'Stereoisomerism',
    title: 'Optical Activity Rules & Symmetry Disqualifiers (σ, i)',
    latex: String.raw`\text{Optically Active} \iff \text{Non-superimposable mirror image} \iff \text{Absence of } \sigma\text{ plane and } i\text{ center}`,
    description:
      'An octahedral complex is optically inactive (achiral) whenever it possesses either a plane of symmetry ($\\sigma$) or an inversion center ($i$). Thus `trans-[Co(en)2Cl2]+` is optically inactive (has both $\\sigma$ and $i$), whereas `cis-[Co(en)2Cl2]+` and $[\\mathrm{Co(en)_3}]^{3+}$ ($D_3$ propeller symmetry) exist as non-superimposable $d/l$ enantiomeric pairs.',
    variables: [
      { symbol: String.raw`\sigma\text{ (Mirror Plane)}`, meaning: 'Internal reflection symmetry plane bisecting the complex into identical halves', unit: 'Achiral check' },
      { symbol: String.raw`i\text{ (Inversion Center)}`, meaning: 'Every ligand pair across $M$ at $\\vec{r}$ matches an identical donor at $-\\vec{r}$', unit: 'Achiral check' },
    ],
    validity: [
      'Shortcut for unidentate $O_h$ complexes: ANY isomer containing a `trans` pair `(a-a)` or two pairs `(x-y)` symmetric to reflection has $\\sigma$ and is optically INACTIVE!',
      'Thus $\\mathrm{Ma_6, Ma_5b, Ma_4b_2, Ma_4bc, Ma_3b_3, Ma_3b_2c}$ have ZERO optical isomers; chirality in monodentate $O_h$ first appears in `cis,cis,cis-[Ma2b2c2]` ($1$ $d/l$ pair out of $5$ GI $\\implies 6$ total stereoisomers)!',
    ],
    examApplication:
      'Immediately distinguishes which geometric isomer of $[\\mathrm{PtCl_2(en)_2}]^{2+}$ (`cis` = chiral $2$, `trans` = achiral $1$, total $= 3$) or $[\\mathrm{Co(en)_2Cl(NH_3)}]^{2+}$ shows optical activity.',
    iiserTips:
      'Remember the three golden chiral $O_h$ templates: `[M(AA)3]` ($2$ total), `cis-[M(AA)2a2]` ($d/l$ pair + `trans` $= 3$ total), `cis-[M(AA)2ab]` ($d/l$ pair + `trans` $= 3$ total), `[M(AA)a2b2]` (`cis-a,cis-b` is chiral $\\implies 4$ total)!',
    commonTrap:
      'Declaring `trans-[M(AA)2ab]` optically active because `a != b`—false! The horizontal plane containing both `AA` rings is a mirror plane $\\sigma$ cutting `a` and `b` in half!',
    crossRefs: ['ch6-m04-03', 'ch6-m04-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m04-05',
    chapterId: 6,
    moduleId: 4,
    category: 'Stereoisomerism',
    title: 'Master Combinatorial Method (Trans-Pair Partition)',
    latex: String.raw`\text{Total }O_h\text{ GI} = \text{Number of distinct }\{(\mathrm{X_1\text{-}Y_1}),\;(\mathrm{X_2\text{-}Y_2}),\;(\mathrm{X_3\text{-}Y_3})\}\text{ trans-pair multisets}`,
    description:
      'To count octahedral geometrical isomers error-free without drawing 3D figures, partition the 6 ligands into 3 unordered trans-axis pairs $(X_1\\text{-}Y_1)(X_2\\text{-}Y_2)(X_3\\text{-}Y_3)$. Check chirality directly on each partition: a partition is optically active ONLY when its three trans-axes produce an asymmetric handed triple (no two identical ligands trans AND no mirror plane among the 3 axes).',
    variables: [
      { symbol: String.raw`(X_i\text{-}Y_i)`, meaning: 'Ligands sitting $180^\\circ$ opposite along one Cartesian axis ($x, y, z$)', unit: 'Trans pair' },
      { symbol: String.raw`\text{Mabcdef}`, meaning: '$\\frac{6!}{2^3\\cdot 3!} = 15$ distinct trans-pair partitions (ALL $15$ chiral) $\\implies 30$ total stereoisomers', unit: '$15$ GI / $30$ SI' },
    ],
    validity: [
      '$\\mathrm{Ma_2b_2c_2}$: $(aa)(bb)(cc)$, $(aa)(bc)(bc)$, $(bb)(ac)(ac)$, $(cc)(ab)(ab)$, $(ab)(bc)(ca)$ $\\implies 5$ GI; ONLY $(ab)(bc)(ca)$ lacks a symmetry plane ($1$ $d/l$ pair) $\\implies 6$ total stereoisomers',
      '$\\mathrm{Ma_3b_2c}$: $(aa)(ab)(bc)$, $(aa)(bb)(ac)$, $(ab)(ab)(ac)$ $\\implies 3$ GI, $0$ OI ($\\sigma$-plane always present)',
    ],
    examApplication:
      'Zero-error algorithm for cracking exotic JEE Advanced problems like $[\\mathrm{Pt(py)(NH_3)BrCl}]$, $[\\mathrm{Co(en)(NH_3)_2Cl_2}]^+$, or $[\\mathrm{Pt(NH_3)(H_2O)Cl_2Br_2}]$.',
    iiserTips:
      'Verify the $\\mathrm{Mabcdef}$ formula: $6$ choices for ligand paired with $a$ ($\\to 5$ remaining), $3$ for smallest remaining letter, $1$ for last pair $\\implies 5 \\times 3 \\times 1 = 15$ GI; since none have identical ligands, all $15$ lack $\\sigma$ and $i$ $\\implies 15\\times 2 = 30$ stereoisomers!',
    commonTrap:
      'Double-counting $(ab)(cc)(aa)$ vs $(aa)(bc)(bc)$ or missing the sole chiral partition $(ab)(bc)(ca)$ of $[\\mathrm{Ma_2b_2c_2}]$ (like $[\\mathrm{Pt(NH_3)_2Cl_2(py)_2}]^{2+}$).',
    crossRefs: ['ch6-m04-03', 'ch6-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch6-m04-06',
    chapterId: 6,
    moduleId: 4,
    category: 'Stereoisomerism',
    title: 'Dipole Moment, IR Bands & Chemical Distinction (Kurnakov Test)',
    latex: String.raw`\mu_{\text{cis}} > \mu_{\text{trans}} = 0 \qquad \mathrm{fac\text{-}[M(CO)_3L_3]} \to 2\;\nu_{\mathrm{CO}}\text{ bands} \quad\text{vs}\quad \mathrm{mer\text{-}[M(CO)_3L_3]} \to 3\;\nu_{\mathrm{CO}}\text{ bands}`,
    description:
      'Because `trans-[Pt(NH3)2Cl2]` and symmetric `trans-[MA4B2]` cancel opposing bond dipoles, their net dipole moment vanishes ($\\mu = 0$), whereas `cis` isomers are polar ($\\mu > 0$). Chemically, the Kurnakov thiourea test ($\\mathrm{tu}$) converts `cis-[Pt(NH3)2Cl2]` to $[\\mathrm{Pt(tu)_4}]\\mathrm{Cl_2}$ (all 4 displaced due to high trans-effect of `tu` vs $\\mathrm{Cl^-}$), while `trans` stops at `trans-[Pt(NH3)2(tu)2]Cl2`.',
    variables: [
      { symbol: String.raw`\mu_{\text{dipole}}`, meaning: 'Molecular electric dipole moment ($0$ for centrosymmetric $D_{2h}/D_{4h}$ `trans`)', unit: 'Debye ($\\mathrm{D}$)' },
      { symbol: String.raw`\nu_{\mathrm{CO}}`, meaning: 'Number of IR-active carbonyl stretching bands by $C_{3v}$ (`fac`, $2$) vs $C_{2v}$ (`mer`, $3$)', unit: 'IR bands' },
    ],
    validity: [
      'In IR spectroscopy: `trans-[M(CO)4L2]` ($D_{4h}$) has 1 IR-active $\\nu_{\\mathrm{CO}}$ band; `cis-[M(CO)4L2]` ($C_{2v}$) has 4 IR-active $\\nu_{\\mathrm{CO}}$ bands',
      'Trans-effect series (Pt(II) substitution kinetics): $\\mathrm{CN^- \\approx CO > PR_3 > NO_2^- > I^- > Br^- > Cl^- > NH_3 > H_2O}$',
    ],
    examApplication:
      'High-scoring physical characterization questions connecting dipole moment, IR band multiplicity, and targeted synthesis of `cis`- vs `trans`-platin.',
    iiserTips:
      'To synthesise `cis-[Pt(NH3)2Cl2]` from $[\\mathrm{PtCl_4}]^{2-}$, add $\\mathrm{NH_3}$ stepwise because $\\mathrm{Cl^-}$ has a stronger trans-effect than $\\mathrm{NH_3}$, directing the second $\\mathrm{NH_3}$ cis to the first! Starting with $[\\mathrm{Pt(NH_3)_4}]^{2+} + \\mathrm{Cl^-}$ yields `trans`!',
    commonTrap:
      'Swapping synthetic routes for cisplatin: $[\\mathrm{PtCl_4}]^{2-} + 2\\,\\mathrm{NH_3} \\to \\text{cisplatin}$; $[\\mathrm{Pt(NH_3)_4}]^{2+} + 2\\,\\mathrm{Cl^-} \\to \\text{transplatin}$!',
    crossRefs: ['ch6-m04-02', 'ch6-m07-04'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 5: BONDING IN COORDINATION COMPOUNDS: VBT & CFT (7 Cards)
  // =====================================================================
  {
    id: 'ch6-m05-01',
    chapterId: 6,
    moduleId: 5,
    category: 'Valence Bond Theory',
    title: 'VBT Hybridisation, Inner/Outer Orbitals & Spin-Only Moment',
    latex: String.raw`\mu_{\text{spin-only}} = \sqrt{n(n+2)}\;\mathrm{BM} \qquad \mathrm{CN}=6\!: \underbrace{(n-1)d^2sp^3}_{\text{Inner / Low-Spin}}\text{ vs }\underbrace{ns\,np^3\,nd^2}_{\text{Outer / High-Spin}}`,
    description:
      'Linus Pauling’s Valence Bond Theory matches coordination number and magnetism to hybrid orbitals made vacant on the central metal ion: strong-field ligands pair $d$ electrons to free inner $(n-1)d$ orbitals ($d^2sp^3$ or $dsp^2$), whereas weak-field ligands leave $d$-electrons unpaired and employ outer $nd$ orbitals ($sp^3d^2$) or $sp^3$.',
    variables: [
      { symbol: String.raw`\mu_{\text{spin-only}}`, meaning: 'Spin-only magnetic moment ($0, 1.73, 2.83, 3.87, 4.90, 5.92\\text{ BM}$ for $n=0$–$5$)', unit: 'Bohr Magneton ($\\mathrm{BM}$)' },
      { symbol: String.raw`n`, meaning: 'Number of unpaired electrons remaining after ligand-induced pairing', unit: 'Electrons' },
    ],
    validity: [
      '$\\mathrm{CN}=4$: $sp^3$ (Tetrahedral, $109.5^\\circ$) vs $dsp^2$ (Square Planar using $d_{x^2-y^2}$, $90^\\circ$)',
      '$\\mathrm{CN}=5$: $dsp^3$ (Trigonal Bipyramidal, e.g. $\\mathrm{Fe(CO)_5}$ using $d_{z^2}$) vs $sp^3d$ (Square Pyramidal using $d_{x^2-y^2}$)',
    ],
    examApplication:
      'Fastest solver for matching coordination formula to hybridisation, diamagnetic/paramagnetic nature, and magnetic moment.',
    iiserTips:
      'Quick digit trick for $\\mu = \\sqrt{n(n+2)}$: the integer part of $\\mu$ is ALWAYS $n$ ($n=1 \\to 1.73$, $2 \\to 2.83$, $3 \\to 3.87$, $4 \\to 4.90$, $5 \\to 5.92\\text{ BM}$)!',
    commonTrap:
      'Applying $\\mu = \\sqrt{n(n+2)}$ identically when orbital angular momentum is unquenched (like high-spin $\\mathrm{Co}^{2+}$ octahedral $\\mu_{\\text{obs}} \\approx 4.7$–$5.2\\text{ BM}$ vs spin-only $3.87\\text{ BM}$) or confusing inner vs outer orbitals in $d^3$!',
    crossRefs: ['ch6-m05-02', 'ch6-m05-03'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-02',
    chapterId: 6,
    moduleId: 5,
    category: 'Valence Bond Theory',
    title: 'Key VBT Benchmarks & Crucial Exceptions (Ni, Co3+, d3, Cu2+)',
    latex: String.raw`\underset{\text{Tetrahedral }(sp^3,\,2e^-)}{[\mathrm{NiCl_4}]^{2-}} \quad|\quad \underset{\text{Sq. Planar }(dsp^2,\,0e^-)}{[\mathrm{Ni(CN)_4}]^{2-}} \quad|\quad \underset{\text{Tetrahedral }(sp^3,\,0e^-)}{\mathrm{Ni(CO)_4}} \quad|\quad \underset{\text{LS Diamagnetic }(d^2sp^3,\,0e^-)}{[\mathrm{Co(H_2O)_6}]^{3+},\;[\mathrm{Co(C_2O_4)_3}]^{3-}}`,
    description:
      'Master the landmark exam cases: (1) Three nickel species span ALL $\\mathrm{CN}=4$ states: $[\\mathrm{NiCl_4}]^{2-}$ ($sp^3, 2e^-$, paramagnetic), $[\\mathrm{Ni(CN)_4}]^{2-}$ ($dsp^2, 0e^-$, diamagnetic), $\\mathrm{Ni(CO)_4}$ ($\\mathrm{Ni}^0$ $3d^{10}$ after $4s^2 \\to 3d^2$, $sp^3$, diamagnetic). (2) Because $\\mathrm{Co}^{3+}$ carries high $+3$ charge, $\\Delta_o$ exceeds $P$ even with O-donors $\\mathrm{H_2O}$ and $\\mathrm{C_2O_4^{2-}}$, making $[\\mathrm{Co(H_2O)_6}]^{3+}$ and $[\\mathrm{Co(ox)_3}]^{3-}$ LOW-SPIN diamagnetic ($[\\mathrm{CoF_6}]^{3-}$ remains high-spin!).',
    variables: [
      { symbol: String.raw`d^1,\,d^2,\,d^3\text{ (}\mathrm{CN}=6\text{)}`, meaning: 'ALWAYS inner-orbital $d^2sp^3$ even with weak $\\mathrm{H_2O/F^-}$ because two $(n-1)d$ orbitals are ALREADY empty!', unit: 'Always $d^2sp^3$' },
      { symbol: String.raw`4d / 5d\text{ Metals}`, meaning: '$\\Delta_o$ increases ~50% per shell $\\implies$ ALL $4d/5d$ complexes (e.g. $[\\mathrm{RhCl_6}]^{3-},\\,[\\mathrm{PtCl_4}]^{2-}$) are low-spin!', unit: 'Always LS' },
    ],
    validity: [
      '$[\\mathrm{Co(NH_3)_6}]^{3+}$ ($d^2sp^3, 0e^-$) vs $[\\mathrm{FeF_6}]^{3-}$ ($sp^3d^2, 5e^-, 5.92\\text{ BM}$) vs $[\\mathrm{Fe(CN)_6}]^{3-}$ ($d^2sp^3, 1e^-, 1.73\\text{ BM}$)',
      '$[\\mathrm{Cu(NH_3)_4}]^{2+}$ ($d^9$): classically explained in VBT as $3d \\to 4p$ electron promotion ($dsp^2, 1.73\\text{ BM}$), though MO/CFT locates the unpaired electron in high-energy $d_{x^2-y^2}$ ($\\sigma^*$), NOT $4p$!',
    ],
    examApplication:
      'Highest-frequency NCERT/IISER trap: asking for unpaired electrons in $[\\mathrm{Co(H_2O)_6}]^{3+}$, $[\\mathrm{Co(ox)_3}]^{3-}$, $[\\mathrm{PtCl_4}]^{2-}$, or $[\\mathrm{Cr(H_2O)_6}]^{3+}$ ($d^2sp^3$ despite weak $\\mathrm{H_2O}$!).',
    iiserTips:
      'For $\\mathrm{NH_3}$ + $\\mathrm{Fe^{2+}/Co^{2+}/Mn^{2+}}$, $\\mathrm{NH_3}$ acts borderline-weak ($[\\mathrm{Co(NH_3)_6}]^{2+}$ is $sp^3d^2$ high-spin $3.87\\text{ BM}$!), whereas for $M^{3+}$ ($\\mathrm{Co^{3+}}$), $\\mathrm{NH_3}$ is strictly strong-field ($d^2sp^3$, $0\\text{ BM}$)!',
    commonTrap:
      'Predicting $[\\mathrm{Cr(H_2O)_6}]^{3+}$ is $sp^3d^2$ because $\\mathrm{H_2O}$ is weak-field, OR predicting $[\\mathrm{Co(H_2O)_6}]^{3+}$ is paramagnetic with 4 unpaired electrons—BOTH are false!',
    crossRefs: ['ch6-m05-01', 'ch6-m05-06'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-03',
    chapterId: 6,
    moduleId: 5,
    category: 'Crystal Field Theory',
    title: 'Octahedral Splitting (Δ_o), Barycenter Rule & HS vs LS Criterion',
    latex: String.raw`E(t_{2g}) = -0.4\,\Delta_o = -\frac{2}{5}\Delta_o \quad\Big|\quad E(e_g) = +0.6\,\Delta_o = +\frac{3}{5}\Delta_o \quad\Big|\quad \Delta_o < P \Rightarrow \mathrm{HS},\quad \Delta_o > P \Rightarrow \mathrm{LS}`,
    description:
      'In an octahedral ligand field along $\\pm x, \\pm y, \\pm z$, axial $e_g$ orbitals ($d_{z^2}, d_{x^2-y^2}$) suffer strong electrostatic repulsion and rise by $+0.6\\Delta_o$, while inter-axial $t_{2g}$ orbitals ($d_{xy}, d_{yz}, d_{xz}$) drop by $-0.4\\Delta_o$, preserving the barycenter ($3(-0.4)+2(+0.6)=0$). Spin state for $d^4$–$d^7$ is governed by $\\Delta_o$ vs mean pairing energy $P$.',
    variables: [
      { symbol: String.raw`\Delta_o = 10\,Dq`, meaning: 'Octahedral crystal field splitting energy between $t_{2g}$ and $e_g$', unit: '$\\mathrm{kJ\\,mol^{-1}}$ or $\\mathrm{cm^{-1}}$' },
      { symbol: String.raw`P`, meaning: 'Mean spin-pairing energy (Coulombic repulsion + loss of exchange energy)', unit: '$\\mathrm{kJ\\,mol^{-1}}$ or $\\mathrm{cm^{-1}}$' },
    ],
    validity: [
      'ONLY $d^4, d^5, d^6, d^7$ octahedral configurations exhibit distinct High-Spin vs Low-Spin states',
      '$d^1, d^2, d^3, d^8, d^9, d^{10}$ have a SINGLE ground-state $t_{2g}/e_g$ occupancy regardless of ligand field strength!',
    ],
    examApplication:
      'Quantitative $\\Delta_o$ vs $P$ decision problems and barycenter energy conservation checks ($3\\times E(t_{2g}) + 2\\times E(e_g) = 0$).',
    iiserTips:
      'Remember $1\\,\\Delta_o = 10\\,Dq$, so $t_{2g}$ lies at $-4\\,Dq$ and $e_g$ lies at $+6\\,Dq$ whenever an option writes $\\mathrm{CFSE}$ in $Dq$ units!',
    commonTrap:
      'Thinking $d^8$ ($[\\mathrm{Ni(CN)_4}]^{2-}$ vs $[\\mathrm{Ni(NH_3)_6}]^{2+}$) has an octahedral low-spin configuration! Octahedral $d^8$ is ALWAYS $t_{2g}^6 e_g^2$ ($2$ unpaired $e^-$); $[\\mathrm{Ni(CN)_4}]^{2-}$ escapes pairing energy by changing geometry to SQUARE PLANAR $\\mathrm{CN}=4$!',
    crossRefs: ['ch6-m05-04', 'ch6-m05-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-04',
    chapterId: 6,
    moduleId: 5,
    category: 'Crystal Field Theory',
    title: 'Exact Octahedral CFSE with Extra Pairing Energy (+mP)',
    latex: String.raw`\mathrm{CFSE}_{\text{oct}} = \left(-0.4\,n_{t_{2g}} + 0.6\,n_{e_g}\right)\Delta_o + m\,P \qquad \text{where } m = p_{\text{complex}} - p_{\text{free ion}}`,
    description:
      'Total crystal field stabilization energy sums the orbital stabilization of $n_{t_{2g}}$ and $n_{e_g}$ electrons PLUS the pairing penalty $mP$, where $m$ counts ONLY the additional electron pairs created in the complex relative to the free gaseous metal ion ($d^n$ Hund ground state).',
    variables: [
      { symbol: String.raw`n_{t_{2g}},\,n_{e_g}`, meaning: 'Electron counts in lower $t_{2g}$ and upper $e_g$ subshells ($n_{t_{2g}}+n_{e_g}=n$)', unit: 'Electrons' },
      { symbol: String.raw`m`, meaning: 'EXTRA spin pairs formed beyond free ion ($d^4$ LS: $1$, $d^5$ LS: $2$, $d^6$ LS: $2$, $d^7$ LS: $1$)', unit: 'Extra pairs' },
    ],
    validity: [
      'Low-Spin $d^6$ ($t_{2g}^6 e_g^0$): free $d^6$ ALREADY has $1$ pair, LS has $3$ pairs $\\implies m = 3 - 1 = 2$, so $\\mathrm{CFSE} = -2.4\\Delta_o + 2P$!',
      'Maximum orbital $\\mathrm{CFSE}$ magnitude: $-2.4\\Delta_o$ for $\\mathrm{LS\\,d^6}$, followed by $-2.0\\Delta_o$ ($\\mathrm{LS\\,d^5}$), $-1.8\\Delta_o$ ($\\mathrm{LS\\,d^7}$), and $-1.2\\Delta_o$ ($d^3, d^8$)',
    ],
    examApplication:
      'Directly calculates thermodynamic stabilization, hydration enthalpy double-humped curve deviations ($\\mathrm{V^{2+}}, \\mathrm{Ni^{2+}}$ maxima), and HS/LS equilibrium thresholds ($\\Delta_o^{\\text{crit}}$ where $\\mathrm{CFSE}_{\\text{HS}} = \\mathrm{CFSE}_{\\text{LS}}$).',
    iiserTips:
      'Watch the crossover math for $d^6$: HS $\\mathrm{CFSE} = -0.4\\Delta_o$; LS $\\mathrm{CFSE} = -2.4\\Delta_o + 2P$. Setting them equal gives $-2.0\\Delta_o + 2P = 0 \\implies \\Delta_o^{\\text{crit}} = P$, identical to $d^4$ and $d^5$! Check every case cleanly.',
    commonTrap:
      'Writing $+3P$ for low-spin $d^6$ because it has 3 paired orbitals—one of those 3 pairs was ALREADY paired in the free gaseous $d^6$ ion!',
    crossRefs: ['ch6-m05-03', 'ch6-m05-07'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-05',
    chapterId: 6,
    moduleId: 5,
    category: 'Crystal Field Theory',
    title: 'Tetrahedral (Δ_t = 4/9 Δ_o) & Square Planar Splitting (Δ_sp)',
    latex: String.raw`\Delta_t = \frac{4}{9}\Delta_o \qquad \mathrm{CFSE}_{\text{tet}} = (-0.6\,n_e + 0.4\,n_{t_2})\Delta_t \qquad \Delta_{sp} \approx 1.3\,\Delta_o \quad (d_{xz,yz} < d_{z^2} < d_{xy} \ll d_{x^2-y^2})`,
    description:
      'In a tetrahedral field ($T_d$), ligands approach between the axes, so $t_2$ ($d_{xy}, d_{yz}, d_{xz}$) sits HIGHER ($+0.4\\Delta_t$) and $e$ ($d_{z^2}, d_{x^2-y^2}$) sits LOWER ($-0.6\\Delta_t$). Because there are only 4 ligands and none point directly at any $d$-orbital, $\\Delta_t = \\frac{4}{9}\\Delta_o$ is always smaller than $P$, making $T_d$ complexes ALWAYS high-spin (save rare extreme exceptions).',
    variables: [
      { symbol: String.raw`\Delta_t`, meaning: 'Tetrahedral crystal field splitting energy ($\\approx 0.44\\,\\Delta_o$ for identical $M, L$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$ or $\\mathrm{cm^{-1}}$' },
      { symbol: String.raw`E(d_{x^2-y^2})`, meaning: 'Highest destabilized orbital ($+1.228\\,\\Delta_o$) in square planar $D_{4h}$ ($\\Delta_{sp} \\approx 1.3\\Delta_o$)', unit: 'Energy' },
    ],
    validity: [
      'Factor of $\\frac{4}{9} = \\frac{2}{3} \\text{ (ligand count } 4/6) \\times \\frac{2}{3}\\text{ (indirect geometric overlap)}$',
      'Notice the missing $g$ subscript in $T_d$ ($e$ and $t_2$, NOT $e_g/t_{2g}$) because a tetrahedron lacks an inversion center $i$!',
      'Square planar orbital splitting order (most common): $d_{xz}, d_{yz} < d_{z^2} < d_{xy} \\ll d_{x^2-y^2}$ (note $d_{z^2}$ sits slightly below $d_{xy}$)',
    ],
    examApplication:
      'Explains why Co(II) tetrahedral complexes like $[\\mathrm{CoCl_4}]^{2-}$ have $3$ unpaired electrons, why $T_d$ absorbs at much longer $\\lambda$ than $O_h$, and why $d^8$ square planar ($\\mathrm{Pt^{2+}, Pd^{2+}, [Ni(CN)_4]^{2-}}$) leaves $d_{x^2-y^2}$ vacant.',
    iiserTips:
      'Maximum orbital $\\mathrm{CFSE}$ in $T_d$ occurs at $d^2$ ($e^2$, $-1.2\\Delta_t$) and $d^7$ ($e^4 t_2^3$, $-1.2\\Delta_t$)! That explains why $\\mathrm{Co}^{2+}$ ($d^7$) forms tetrahedral complexes ($[\\mathrm{CoCl_4}]^{2-}$) far more readily than $\\mathrm{Ni}^{2+}$ ($d^8$, $-0.8\\Delta_t$ vs $O_h$ $-1.2\\Delta_o$)!',
    commonTrap:
      'Writing $e_g$ and $t_{2g}$ for tetrahedral complexes or inverting the $T_d$ splitting order to match $O_h$!',
    crossRefs: ['ch6-m05-03', 'ch6-m05-02'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-06',
    chapterId: 6,
    moduleId: 5,
    category: 'Crystal Field Theory',
    title: 'Spectrochemical Series & Factors Governing Δ_o',
    latex: String.raw`\mathrm{I^-} < \mathrm{Br^-} < \mathrm{SCN^-} < \mathrm{Cl^-} < \mathrm{S^{2-}} < \mathrm{F^-} < \mathrm{OH^-} < \mathrm{C_2O_4^{2-}} < \mathrm{H_2O} < \mathrm{NCS^-} < \mathrm{EDTA^{4-}} < \mathrm{NH_3} < \mathrm{en} < \mathrm{CN^-} < \mathrm{CO}`,
    description:
      'Ligands ranked experimentally by increasing $\\Delta_o$ form the Spectrochemical Series: $\\pi$-donor halides lie at the weak-field end (since $\\pi$-donation lifts $t_{2g}$ and shrinks $\\Delta_o$), $\\sigma$-donors ($\\mathrm{H_2O, NH_3, en}$) sit in the middle, and $\\pi$-acceptor ligands ($\\mathrm{CN^-, CO}$) pull $t_{2g}$ down to create the strongest fields.',
    variables: [
      { symbol: String.raw`M^{3+} > M^{2+}`, meaning: 'Higher metal oxidation state increases $\\Delta_o$ by ~40–50% ($[\\mathrm{Co(H_2O)_6}]^{3+} \\approx 18200\\text{ cm}^{-1}$ vs $2+ \\approx 9300\\text{ cm}^{-1}$)', unit: 'Charge effect' },
      { symbol: String.raw`5d > 4d > 3d`, meaning: 'Each period down a group raises $\\Delta_o$ by ~30–50% due to larger radial $d$-orbital overlap', unit: 'Period effect' },
    ],
    validity: [
      'Ligand donor atom general strength order: $\\mathrm{Halides/S < O < N < C\\text{ (CN}^-,\\text{ CO)}}$',
      'Watch $\\mathrm{SCN^-}$ ($S$-donor, weak) vs $\\mathrm{NCS^-}$ ($N$-donor, slightly stronger than $\\mathrm{H_2O}$!)',
    ],
    examApplication:
      'Orders absorption wavelengths $\\lambda$ for series like $[\\mathrm{Co(NH_3)_5X}]^{2+}$ or $[\\mathrm{Ni(H_2O)_6}]^{2+} \\to [\\mathrm{Ni(NH_3)_6}]^{2+} \\to [\\mathrm{Ni(en)_3}]^{2+}$ ($\\Delta_o \\uparrow \\implies \\nu \\uparrow \\implies \\lambda_{\\text{abs}} \\downarrow$).',
    iiserTips:
      'Check the NCERT subtle gap carefully: $\\mathrm{C_2O_4^{2-}} < \\mathrm{H_2O} < \\mathrm{NCS^-} < \\mathrm{EDTA^{4-}} < \\mathrm{NH_3} < \\mathrm{en} < \\mathrm{CN^-} < \\mathrm{CO}$ (and $\\mathrm{S^{2-}}$ sits below $\\mathrm{F^-}$, above $\\mathrm{Cl^-}$).',
    commonTrap:
      'Ranking $\\mathrm{F^-}$ stronger than $\\mathrm{H_2O}$ or ranking $\\mathrm{OH^-}$ stronger than $\\mathrm{H_2O}$—despite high charge density, $\\mathrm{F^-}$ and $\\mathrm{OH^-}$ are $\\pi$-donors and lie BELOW $\\mathrm{H_2O}$ in $\\Delta_o$!',
    crossRefs: ['ch6-m05-03', 'ch6-m05-07'],
    isHighYield: true,
  },
  {
    id: 'ch6-m05-07',
    chapterId: 6,
    moduleId: 5,
    category: 'Color & Distortion',
    title: 'd–d Transitions, Colour Complementarity & Jahn–Teller Effect',
    latex: String.raw`\Delta_o = \frac{h\,c}{\lambda_{\text{abs}}}\,N_A \quad\Big|\quad d^9\text{ (e.g. }[\mathrm{Cu(H_2O)_6}]^{2+}\text{) / }\mathrm{HS\,}d^4\text{ / }\mathrm{LS\,}d^7\text{: Strong Jahn-Teller }z\text{-out elongation}`,
    description:
      'Unpaired or excitable electrons undergo $d$–$d$ transitions across $\\Delta_o$, absorbing light of wavelength $\\lambda_{\\text{abs}}$ and transmitting its complementary colour ($d^0$ and $d^{10}$ complexes are colourless). Asymmetric occupation of $e_g$ orbitals ($d^9$, HS $d^4$, LS $d^7$) drives a spontaneous Jahn–Teller distortion (usually $z$-out tetragonal elongation: 2 long axial bonds, 4 short equatorial bonds) to remove degeneracy.',
    variables: [
      { symbol: String.raw`\Delta_o`, meaning: 'Crystal field gap in molar energy ($\\frac{119626}{\\lambda\\,\\text{(nm)}}\\;\\mathrm{kJ\\,mol^{-1}}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`\lambda_{\text{abs}}`, meaning: 'Peak absorption wavelength of the $t_{2g} \\to e_g$ transition ($\\sim 500\\text{ nm}$ for $[\\mathrm{Ti(H_2O)_6}]^{3+}$)', unit: '$\\mathrm{nm}$' },
    ],
    validity: [
      'Colourless $d^0 / d^{10}$ examples: $[\\mathrm{Ti(H_2O)_6}]^{4+}$, $[\\mathrm{Sc(H_2O)_6}]^{3+}$, $[\\mathrm{Zn(H_2O)_6}]^{2+}$, $\\mathrm{Ni(CO)_4}$ (whereas $\\mathrm{MnO_4^-}$, $\\mathrm{CrO_4^{2-}}$ are $d^0$ coloured by $\\mathrm{LMCT}$!)',
      'NCERT colour wheel for $[\\mathrm{Co(NH_3)_5L}]$ / $[\\mathrm{Ti(H_2O)_6}]^{3+}$: Blue-green absorbed ($500\\text{ nm}$) $\\implies$ Violet observed; Yellow absorbed $\\implies$ Violet; Orange absorbed $\\implies$ Blue',
    ],
    examApplication:
      'Directly links $[\\mathrm{Cu(H_2O)_6}]^{2+}$ unequal Cu–O bond lengths ($4$ short $\\sim 1.94\\text{ \\AA}$, $2$ long $\\sim 2.43\\text{ \\AA}$), anhydrous white $\\mathrm{CuSO_4}$ vs blue $\\mathrm{CuSO_4\\cdot 5H_2O}$, and step-wise $[\\mathrm{Ni(H_2O)_6}]^{2+} + \\mathrm{en}$ colour shift (Green $\\to$ Pale blue $\\to$ Blue/Purple $\\to$ Violet).',
    iiserTips:
      'Why does $[\\mathrm{Mn(H_2O)_6}]^{2+}$ ($d^5$ HS) appear ONLY very pale pink? Both $d$–$d$ spin-forbidden ($\\Delta S \\neq 0$) AND Laporte-forbidden ($g \\to g$) rules suppress its molar absorptivity ($\\epsilon \\approx 0.03\\text{ M}^{-1}\\text{cm}^{-1}$)!',
    commonTrap:
      'Claiming $d^0$ means colourless unconditionally—$\\mathrm{MnO_4^-}$, $\\mathrm{Cr_2O_7^{2-}}$, and $\\mathrm{VO_4^{3-}}$ are $d^0$ yet deeply coloured via Ligand-to-Metal Charge Transfer (LMCT), NOT $d$–$d$ transitions!',
    crossRefs: ['ch6-m05-06', 'ch6-m05-04'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: BONDING IN METAL CARBONYLS (4 Cards)
  // =====================================================================
  {
    id: 'ch6-m06-01',
    chapterId: 6,
    moduleId: 6,
    category: 'Metal Carbonyls',
    title: 'Synergic σ–π* Bonding & Bond-Order Coupling',
    latex: String.raw`\mathrm{OC} \xrightarrow{\sigma\text{ (C lone pair} \to M_{\text{empty}})} M \qquad\text{AND}\qquad M(d_\pi) \xrightarrow{\pi^*\text{ (filled }d_\pi \to \mathrm{CO}\,\pi^*)} \mathrm{CO}`,
    description:
      'Metal–carbonyl bonding is synergic (mutually reinforcing): (1) Carbon donates its filled $\\sigma$ lone pair into a vacant metal hybrid orbital forming an $M$–$\\mathrm{C}$ $\\sigma$-bond; (2) Filled metal $d_\\pi$ orbitals back-donate electron density into the empty antibonding $\\pi^*$ orbital of $\\mathrm{CO}$, strengthening $M$–$\\mathrm{C}$ while weakening $\\mathrm{C\\equiv O}$.',
    variables: [
      { symbol: String.raw`\mathrm{M-C}\text{ Bond}`, meaning: 'Gains partial double-bond character: Bond Order $> 1$, Bond Length $\\downarrow$', unit: 'Strengthens' },
      { symbol: String.raw`\mathrm{C-O}\text{ Bond}`, meaning: 'Antibonding $\\pi^*$ gains electrons: Bond Order $< 3$, $\\nu_{\\mathrm{CO}} < 2143\\text{ cm}^{-1}$, Length $\\uparrow$', unit: 'Weakens' },
    ],
    validity: [
      'Free gaseous $\\mathrm{CO}$ has bond length $1.128\\text{ \\AA}$ and stretching frequency $\\nu_{\\mathrm{CO}} = 2143\\text{ cm}^{-1}$',
      'Terminal $\\nu_{\\mathrm{CO}}$ typically appears at $2120$–$1850\\text{ cm}^{-1}$, while doubly bridging $\\mu_2\\text{-CO}$ drops further to $1850$–$1700\\text{ cm}^{-1}$',
    ],
    examApplication:
      'Explains why low-valent metals ($0$, $-1$, $-2$) stabilise $\\mathrm{CO}$ complexes strongly whereas $M^{3+}/M^{4+}$ form unstable carbonyls.',
    iiserTips:
      'As $M$–$\\mathrm{C}$ $\\pi$-backbonding rises: $\\mathrm{B.O.(M-C)}\\uparrow$, $\\mathrm{B.L.(M-C)}\\downarrow$, $\\mathrm{B.O.(C-O)}\\downarrow$, $\\mathrm{B.L.(C-O)}\\uparrow$, $\\nu_{\\mathrm{CO}}\\downarrow$! Every single variable moves lockstep.',
    commonTrap:
      'Thinking $\\mathrm{CO}$ binds via oxygen ($M\\text{-O=C}$) or thinking $\\pi$-backbonding strengthens the $\\mathrm{C\\equiv O}$ triple bond—backbonding ALWAYS populates $\\pi^*_{\\mathrm{CO}}$ and weakens $\\mathrm{C\\equiv O}$!',
    crossRefs: ['ch6-m06-04', 'ch6-m06-02'],
    isHighYield: true,
  },
  {
    id: 'ch6-m06-02',
    chapterId: 6,
    moduleId: 6,
    category: 'Metal Carbonyls',
    title: 'Effective Atomic Number (EAN) & 18-Electron Rule',
    latex: String.raw`\mathrm{EAN} = Z - \mathrm{Ox}(M) + 2\times \mathrm{CN} \qquad\Big|\quad \text{Dimer: } n_{M\text{-}M} = \frac{2Z + 2N_{\mathrm{CO}} - 2(Z_{\text{noble}})}{2}\quad\text{or}\quad n_{M\text{-}M} = \frac{18k - N_{\text{val}}}{2}`,
    description:
      'Sidgwick’s Effective Atomic Number ($\\mathrm{EAN}$) equals the total electrons surrounding the central metal after coordination; stable transition-metal carbonyls and complexes match the next noble gas ($36\\text{ Kr}, 54\\text{ Xe}, 86\\text{ Rn}$), equivalent to $18$ valence electrons ($ns^2 (n-1)d^{10} np^6$). Odd-$Z$ metals form dimers with $M$–$M$ bonds to complete $18e^-$ per metal.',
    variables: [
      { symbol: String.raw`Z`, meaning: 'Atomic number of the metal ($\\mathrm{V}=23, \\mathrm{Cr}=24, \\mathrm{Mn}=25, \\mathrm{Fe}=26, \\mathrm{Co}=27, \\mathrm{Ni}=28$)', unit: 'Electrons' },
      { symbol: String.raw`N_{\text{val}}`, meaning: 'Total valence electrons supplied by $k$ metals + all ligands + ionic charge', unit: 'Electrons' },
      { symbol: String.raw`n_{M\text{-}M}`, meaning: 'Number of metal–metal bonds in a cluster/dimer of $k$ metal centres', unit: 'Bonds' },
    ],
    validity: [
      '$\\mathrm{Ni(CO)_4}$ ($28+8=36$), $\\mathrm{Fe(CO)_5}$ ($26+10=36$), $\\mathrm{Cr(CO)_6}$ ($24+12=36$) all strictly obey $\\mathrm{EAN}=36$ ($18e^-$)',
      'FAMOUS EXCEPTION: $\\mathrm{V(CO)_6}$ ($Z=23$) has $\\mathrm{EAN}=23+12=35$ ($17e^-$, paramagnetic, 1 unpaired $e^-$) and resists dimerisation due to 7-coordinate steric crowding; easily reduces to $18e^-$ $[\\mathrm{V(CO)_6}]^-$!',
    ],
    examApplication:
      'Computes $M$–$M$ bond count cleanly across clusters like $\\mathrm{Ir_4(CO)_{12}}$ ($N_{\\text{val}}=4(9)+24=60$, $n_{\\mathrm{M-M}}=(72-60)/2=6$ tetrahedral bonds!) or $\\mathrm{Os_3(CO)_{12}}$ ($3$ bonds).',
    iiserTips:
      'Notice the cluster valence electron shortcut: $3$-metal triangles have $48e^-$ ($3\\times 18 - 6 = 48 \\implies 3$ $M$–$M$ bonds); $4$-metal tetrahedra have $60e^-$ ($4\\times 18 - 12 = 60 \\implies 6$ $M$–$M$ bonds)!',
    commonTrap:
      'Assuming bridging $\\mu_2\\text{-CO}$ donates $4e^-$—each $\\mathrm{CO}$ (whether terminal or $\\mu_2$-bridging!) contributes ONLY $2e^-$ in total to the cluster electron count ($1e^-$ to each bridged metal)!',
    crossRefs: ['ch6-m06-03', 'ch6-m06-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m06-03',
    chapterId: 6,
    moduleId: 6,
    category: 'Metal Carbonyls',
    title: 'Polynuclear Carbonyl Geometries & Bridging (μ-CO) Counts',
    latex: String.raw`\mathrm{Mn_2(CO)_{10}}\;(0\,\mu\text{-CO},\;1\,\mathrm{Mn\text{-}Mn}) \quad|\quad \mathrm{Co_2(CO)_8}\;(2\,\mu\text{-CO},\;1\,\mathrm{Co\text{-}Co}) \quad|\quad \mathrm{Fe_2(CO)_9}\;(3\,\mu\text{-CO},\;1\,\mathrm{Fe\text{-}Fe})`,
    description:
      'NCERT & JEE heavily test the exact number of terminal $\\mathrm{CO}$, bridging $\\mu_2\\text{-CO}$, and direct $M$–$M$ bonds in classical binuclear and trinuclear carbonyls (all obeying $18e^-$ per metal centre).',
    variables: [
      { symbol: String.raw`\mathrm{Mn_2(CO)_{10}}`, meaning: 'Two staggered square-pyramidal $\\mathrm{Mn(CO)_5}$ halves joined purely by one $\\mathrm{Mn-Mn}$ bond ($0$ bridging $\\mathrm{CO}$)', unit: '$D_{4d}$' },
      { symbol: String.raw`\mathrm{Co_2(CO)_8}`, meaning: 'Solid state: $2$ bridging $\\mu_2\\text{-CO}$, $6$ terminal $\\mathrm{CO}$, $1$ bent $\\mathrm{Co-Co}$ bond (in solution exists partly unbridged!)', unit: '$C_{2v}$' },
      { symbol: String.raw`\mathrm{Fe_2(CO)_9}`, meaning: 'Confacial bioctahedron: $3$ bridging $\\mu_2\\text{-CO}$, $6$ terminal $\\mathrm{CO}$, $1$ $\\mathrm{Fe-Fe}$ bond', unit: '$D_{3h}$' },
    ],
    validity: [
      '$\\mathrm{Fe_3(CO)_{12}}$: triangular cluster with $3$ $\\mathrm{Fe-Fe}$ bonds, $2$ bridging $\\mu_2\\text{-CO}$, and $10$ terminal $\\mathrm{CO}$ (whereas $\\mathrm{Ru_3(CO)_{12}}$ and $\\mathrm{Os_3(CO)_{12}}$ have ZERO bridging $\\mathrm{CO}$!)',
      'In $\\mathrm{Co_4(CO)_{12}}$, $3$ bridging $\\mathrm{CO}$ + $9$ terminal $\\mathrm{CO}$ + $6$ $\\mathrm{Co-Co}$ bonds',
    ],
    examApplication:
      'Direct NCERT structural question: asking total $M$–$M$ bonds, $\\mu\\text{-CO}$ bridges, and geometry around each metal ($\\mathrm{Ni(CO)_4}$ $T_d$, $\\mathrm{Fe(CO)_5}$ TBP, $\\mathrm{Cr(CO)_6}$ $O_h$).',
    iiserTips:
      'Memorise the clean ladder: $\\mathrm{Mn_2(CO)_{10}} \\to 0$ bridges; $\\mathrm{Co_2(CO)_8} \\to 2$ bridges; $\\mathrm{Fe_2(CO)_9} \\to 3$ bridges (each dimer has strictly ONE $M$–$M$ bond!).',
    commonTrap:
      'Thinking $\\mathrm{Fe_2(CO)_9}$ is an exception to $18e^-$ ($2\\times 8 + 18 = 34 \\implies (36-34)/2 = 1$ Fe–Fe bond!) OR placing a bridging $\\mathrm{CO}$ inside $\\mathrm{Mn_2(CO)_{10}}$.',
    crossRefs: ['ch6-m06-02', 'ch6-m06-01'],
    isHighYield: true,
  },
  {
    id: 'ch6-m06-04',
    chapterId: 6,
    moduleId: 6,
    category: 'Metal Carbonyls',
    title: 'Isoelectronic Charge Trend in ν_CO & Bond Lengths',
    latex: String.raw`\nu_{\mathrm{CO}}\!: \quad [\mathrm{Ti(CO)_6}]^{2-}\;<\;[\mathrm{V(CO)_6}]^-\;<\;\mathrm{Cr(CO)_6}\;<\;[\mathrm{Mn(CO)_6}]^+\;<\;\mathrm{CO}_{\text{free}}\;(2143\text{ cm}^{-1})`,
    description:
      'Across an isoelectronic octahedral $18e^-$ carbonyl series, making the metal more anionic increases its $d_\\pi$ electron density and raises orbital energy, driving stronger $M(d_\\pi) \\to \\mathrm{CO}(\\pi^*)$ backbonding. This progressively lowers $\\nu_{\\mathrm{CO}}$ and stretches the $\\mathrm{C-O}$ bond.',
    variables: [
      { symbol: String.raw`\nu_{\mathrm{CO}}`, meaning: 'IR C–O stretching frequency ($\\sim 1748, 1859, 2000, 2090\\text{ cm}^{-1}$ across $\\mathrm{Ti^{2-} \\to Mn^+}$)', unit: '$\\mathrm{cm^{-1}}$' },
      { symbol: String.raw`\mathrm{C-O}\text{ Length}`, meaning: 'Increases in the EXACT opposite direction to $\\nu_{\\mathrm{CO}}$ ($\\mathrm{Mn^+} < \\mathrm{Cr^0} < \\mathrm{V^-} < \\mathrm{Ti^{2-}}$)', unit: '$\\text{\\AA}$' },
    ],
    validity: [
      'Same logic applies across tetrahedral isoelectronic series: $[\\mathrm{Fe(CO)_4}]^{2-} < [\\mathrm{Co(CO)_4}]^- < \\mathrm{Ni(CO)_4}$ in $\\nu_{\\mathrm{CO}}$ (and opposite in $\\mathrm{C-O}$ bond strength!)',
      'Spectator co-ligands also modulate $\\nu_{\\mathrm{CO}}$: strong $\\sigma$-donor $\\mathrm{PR_3}$ boosts $M\\to\\mathrm{CO}(\\pi^*)$ $\\implies$ lowers $\\nu_{\\mathrm{CO}}$ compared to $\\mathrm{PF_3}$',
    ],
    examApplication:
      'Top IISER/JEE Advanced ranking question: compare $\\mathrm{C-O}$ bond length, $\\mathrm{C-O}$ bond strength, $M$–$\\mathrm{C}$ bond length, and $\\nu_{\\mathrm{CO}}$ among $[\\mathrm{V(CO)_6}]^-$, $\\mathrm{Cr(CO)_6}$, and $[\\mathrm{Mn(CO)_6}]^+$.',
    iiserTips:
      'One golden rule solves all four variants: More Negative Charge $\\implies$ Stronger Backbonding $\\implies$ Shorter $M$–$\\mathrm{C}$ & Longer $\\mathrm{C-O}$ & Lower $\\nu_{\\mathrm{CO}}$!',
    commonTrap:
      'Mixing up $\\mathrm{C-O}$ bond length order with $M$–$\\mathrm{C}$ bond length order—remember backbonding makes $M$–$\\mathrm{C}$ SHORTER while making $\\mathrm{C-O}$ LONGER!',
    crossRefs: ['ch6-m06-01', 'ch6-m06-02'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 7: IMPORTANCE & APPLICATIONS OF COORDINATION COMPOUNDS (5 Cards)
  // =====================================================================
  {
    id: 'ch6-m07-01',
    chapterId: 6,
    moduleId: 7,
    category: 'Analytical Applications',
    title: 'Analytical Ion Tests, Brown Ring, Prussian Blue & EDTA',
    latex: String.raw`\mathrm{Ni^{2+}} + 2\,\mathrm{DMG^-} \to \underset{\text{Scarlet red } (dsp^2)}{[\mathrm{Ni(DMG)_2}]\downarrow} \quad|\quad \underset{\text{Brown Ring }(\mathrm{Fe^+},\;3.87\text{ BM})}{[\mathrm{Fe(H_2O)_5(NO)}]\mathrm{SO_4}} \quad|\quad \underset{\text{Prussian Blue}}{\mathrm{Fe_4[Fe(CN)_6]_3}}`,
    description:
      'Classical qualitative & volumetric analyses rely on deeply coloured selective complexes: $\\mathrm{Ni^{2+}}$ gives scarlet-red $[\\mathrm{Ni(DMG)_2}]$ in $\\mathrm{NH_4OH}$ stabilized by two intramolecular $\\mathrm{O-H\\cdots O}$ hydrogen bonds; nitrate/nitrite Brown Ring yields $[\\mathrm{Fe(H_2O)_5(NO^+)}]^{2+}$ with $\\mathrm{Fe(+I)}$ ($3d^7$, $n=3$); $\\mathrm{EDTA^{4-}}$ titrates $\\mathrm{Ca^{2+}/Mg^{2+}}$ hardness at $\\mathrm{pH\\,10}$.',
    variables: [
      { symbol: String.raw`[\mathrm{Ni(DMG)_2}]`, meaning: 'Square planar ($dsp^2$, diamagnetic) neutral chelate with $2$ 5-membered N-rings + $2$ 6-membered H-bond rings', unit: '$4$ total rings' },
      { symbol: String.raw`[\mathrm{Fe(H_2O)_5(NO)}]^{2+}`, meaning: '$\\mathrm{NO^+}$ ($+1$) makes iron $\\mathrm{Fe(+I)}$ high-spin ($3.87\\text{ BM}$)', unit: '$3$ unpaired $e^-$' },
    ],
    validity: [
      'Prussian Blue ($\\mathrm{Fe^{3+} + [Fe(CN)_6]^{4-}}$) and Turnbull’s Blue ($\\mathrm{Fe^{2+} + [Fe(CN)_6]^{3-}}$) share the SAME polymeric structure $\\mathrm{Fe^{III}_4[Fe^{II}(CN)_6]_3\\cdot xH_2O}$ (intervalence charge transfer)!',
      '$\\mathrm{Cu^{2+}}$ + $\\mathrm{K_4[Fe(CN)_6]}$ gives chocolate-brown $\\mathrm{Cu_2[Fe(CN)_6]}$ precipitate',
    ],
    examApplication:
      'High-frequency Salt Analysis + Coordination bridge testing DMG H-bond count ($2$), ring count ($4$), Brown Ring oxidation state ($+1$), and $\\mathrm{EDTA}$ $1:1$ water hardness stoichiometry.',
    iiserTips:
      'Remember both blue cyanide pigments are chemically identical ($\\mathrm{Fe^{III}}$ outside, low-spin $\\mathrm{Fe^{II}}$ inside) because rapid electron transfer converts $\\mathrm{Fe^{2+} + [Fe(CN)_6]^{3-} \\to Fe^{3+} + [Fe(CN)_6]^{4-}}$!',
    commonTrap:
      'Saying Brown Ring contains $\\mathrm{Fe(+II)}$ or $\\mathrm{Fe(+III)}$ with neutral $\\mathrm{NO}$—magnetic susceptibility experimentally proves $S=3/2$ ($3.87\\text{ BM}$), meaning $\\mathrm{Fe(+I)}$ coupled to $\\mathrm{NO^+}$!',
    crossRefs: ['ch6-m02-03', 'ch6-m05-02'],
    isHighYield: true,
  },
  {
    id: 'ch6-m07-02',
    chapterId: 6,
    moduleId: 7,
    category: 'Metallurgy & Refining',
    title: 'Cyanide Leaching, Mond Carbonyl & van Arkel Refining',
    latex: String.raw`4\mathrm{M} + 8\mathrm{CN^-} + 2\mathrm{H_2O} + \mathrm{O_2} \to 4[\mathrm{M(CN)_2}]^- + 4\mathrm{OH^-} \xrightarrow{+\mathrm{Zn}} \mathrm{M}\downarrow + [\mathrm{Zn(CN)_4}]^{2-} \qquad (\mathrm{M = Ag, Au})`,
    description:
      'Gold and silver are extracted from native ores via aerobic cyanide complexation (MacArthur–Forrest process) forming soluble linear $[\\mathrm{Ag(CN)_2}]^- / [\\mathrm{Au(CN)_2}]^-$ ($sp$ hybridised), followed by reductive displacement with zinc dust. Ultra-pure $\\mathrm{Ni}$ (Mond) and $\\mathrm{Zr/Ti}$ (van Arkel) use volatile complex formation and thermal decomposition.',
    variables: [
      { symbol: String.raw`\text{Mond Process}`, meaning: '$\\mathrm{Ni} + 4\\,\\mathrm{CO} \\xrightarrow{330\\text{-}350\\text{ K}} \\mathrm{Ni(CO)_4}(g) \\xrightarrow{450\\text{-}470\\text{ K}} \\mathrm{Ni}(s) + 4\\,\\mathrm{CO}$', unit: 'Purifies $\\mathrm{Ni}$' },
      { symbol: String.raw`\text{van Arkel}`, meaning: '$\\mathrm{Zr/Ti} + 2\\,\\mathrm{I_2} \\xrightarrow{870\\text{ K}} \\mathrm{ZrI_4}(g) \\xrightarrow{2075\\text{ K (W filament)}} \\mathrm{Zr}(s) + 2\\,\\mathrm{I_2}$', unit: 'Purifies $\\mathrm{Zr, Ti}$' },
    ],
    validity: [
      'MacArthur–Forrest oxidation relies on $\\mathrm{O_2}$ as oxidising agent ($\\mathrm{Ag^0 \\to Ag^+}$); $\\mathrm{Ag_2S}$ ore requires air to oxidise $\\mathrm{S^{2-}}$ to $\\mathrm{SO_4^{2-}}$ and shift equilibrium forward!',
      'Zinc displaces $\\mathrm{Au/Ag}$ forming tetrahedral diamagnetic $[\\mathrm{Zn(CN)_4}]^{2-}$ ($sp^3$)',
    ],
    examApplication:
      'Asked in both Metallurgy and Coordination tests: geometry of $[\\mathrm{Au(CN)_2}]^-$ (linear $sp$) vs $[\\mathrm{Zn(CN)_4}]^{2-}$ (tetrahedral $sp^3$) and reagent roles ($\\mathrm{O_2}$ vs $\\mathrm{Zn}$).',
    iiserTips:
      'Note $\\mathrm{Cu}$ electroplating uses $[\\mathrm{Cu(CN)_2}]^-$ rather than $\\mathrm{CuSO_4}$ because the slow controlled release of $\\mathrm{Cu^+}$ gives a smooth, uniform, non-porous metal deposit!',
    commonTrap:
      'Thinking $\\mathrm{CN^-}$ itself oxidises metallic $\\mathrm{Ag/Au}$—$\\mathrm{O_2}$ is MANDATORY as the oxidising agent; without air, $\\mathrm{Ag/Au}$ will not dissolve in $\\mathrm{NaCN}$!',
    crossRefs: ['ch6-m06-02', 'ch6-m07-05'],
    isHighYield: true,
  },
  {
    id: 'ch6-m07-03',
    chapterId: 6,
    moduleId: 7,
    category: 'Bioinorganic Chemistry',
    title: 'Metalloproteins: Haemoglobin, Chlorophyll & Vitamin B12',
    latex: String.raw`\text{Haemoglobin } (\mathrm{Fe^{2+}}\text{ porphyrin}) \quad|\quad \text{Chlorophyll } (\mathrm{Mg^{2+}}\text{ chlorin}) \quad|\quad \text{Vitamin B}_{12}\;(\mathrm{Co^{3+}}\text{ corrin}) \quad|\quad \text{Carboxypeptidase A } (\mathrm{Zn^{2+}})`,
    description:
      'Essential biological catalysts are coordination complexes: Haemoglobin and Myoglobin bind $\\mathrm{O_2}$ reversibly at $\\mathrm{Fe^{2+}}$ in a heme porphyrin ring; Chlorophyll harvests solar photons at $\\mathrm{Mg^{2+}}$ in a reduced porphyrin (chlorin); Vitamin $\\mathrm{B_{12}}$ (cyanocobalamin) holds $\\mathrm{Co^{3+}}$ in a corrin macrocycle; Carboxypeptidase A & Carbonic Anhydrase use Lewis-acidic $\\mathrm{Zn^{2+}}$.',
    variables: [
      { symbol: String.raw`\text{Deoxy-Hb }\to\text{ Oxy-Hb}`, meaning: '$5$-coord HS $\\mathrm{Fe^{2+}}$ ($4\\text{ unpaired }e^-$) pulls into the porphyrin plane to become $6$-coord LS ($0\\text{ unpaired }e^-$)', unit: 'Spin flip' },
      { symbol: String.raw`\text{Carboxypeptidase A}`, meaning: 'Hydrolyses C-terminal peptide bonds using $\\mathrm{Zn^{2+}}$ ($d^{10}$, no redox distraction)', unit: '$\\mathrm{Zn^{2+}}$' },
    ],
    validity: [
      'NCERT direct match list: Chlorophyll ($\\mathrm{Mg}$), Haemoglobin ($\\mathrm{Fe}$), Vitamin $\\mathrm{B_{12}}$ ($\\mathrm{Co}$), Carboxypeptidase A ($\\mathrm{Zn}$)',
      '$\\mathrm{CO}$ poisons haemoglobin because $\\mathrm{Fe-CO}$ synergic bonding is ~200× stronger than $\\mathrm{Fe-O_2}$',
    ],
    examApplication:
      'Guaranteed 1-mark direct-matching question in NCERT / IISER IAT / NEET almost every alternate year.',
    iiserTips:
      'Remember macrocycle ring nuances: Heme = Porphyrin ($4$ pyrroles, fully conjugated), Chlorophyll = Chlorin (one pyrrole double bond reduced), Vitamin $\\mathrm{B_{12}}$ = Corrin (missing one methine bridge)!',
    commonTrap:
      'Matching Vitamin $\\mathrm{B_{12}}$ to $\\mathrm{Fe}$ or Chlorophyll to $\\mathrm{Mn}$—Chlorophyll is strictly $\\mathrm{Mg^{2+}}$ (only the photosynthetic OEC water-splitting cluster uses $\\mathrm{Mn_4Ca}$)!',
    crossRefs: ['ch6-m02-04', 'ch6-m07-04'],
    isHighYield: true,
  },
  {
    id: 'ch6-m07-04',
    chapterId: 6,
    moduleId: 7,
    category: 'Medicinal Chemistry',
    title: 'Cisplatin Anticancer Action & Heavy-Metal Chelation Therapy',
    latex: String.raw`\mathrm{cis\text{-}[Pt(NH_3)_2Cl_2]}\;\text{(active)}\quad\text{vs}\quad\mathrm{trans\text{-}[Pt(NH_3)_2Cl_2]}\;\text{(inactive)} \quad|\quad \mathrm{CaNa_2[EDTA]} \to \mathrm{Pb^{2+}}\text{ detox}`,
    description:
      'In medicine, `cis-[Pt(NH3)2Cl2]` (cisplatin) selectively aquates inside low-$[\\mathrm{Cl^-}]$ cells and binds adjacent Guanine-N7 bases on the same DNA strand (intrastrand 1,2-crosslink), kinking DNA and triggering apoptosis; the `trans` isomer cannot bridge adjacent bases. Chelation therapy removes toxic metals using $\\mathrm{CaNa_2EDTA}$ (lead poisoning, prevents hypocalcaemia!), `D-penicillamine` & `desferrioxamine B` (excess $\\mathrm{Cu/Fe}$), and `BAL` (dimercaprol for $\\mathrm{Hg/As}$).',
    variables: [
      { symbol: String.raw`\text{Cisplatin}`, meaning: 'Square planar $d^8$ ($dsp^2$) neutral complex with adjacent labile $\\mathrm{Cl^-}$ ligands ($90^\\circ$ bite)', unit: '$\\mathrm{Pt(II)}$' },
      { symbol: String.raw`\mathrm{CaNa_2[EDTA]}`, meaning: 'Used instead of $\\mathrm{Na_4EDTA}$ so it swaps $\\mathrm{Ca^{2+}}$ for $\\mathrm{Pb^{2+}}$ without depleting blood $\\mathrm{Ca^{2+}}$', unit: 'Lead antidote' },
    ],
    validity: [
      'Inside blood ($[\\mathrm{Cl^-}] \\approx 100\\text{ mM}$), cisplatin remains intact; inside cell nucleus ($[\\mathrm{Cl^-}] \\approx 4\\text{ mM}$), both $\\mathrm{Cl^-}$ hydrolyse to active $[\\mathrm{Pt(NH_3)_2(H_2O)_2}]^{2+}$',
      'Desferrioxamine B / D-penicillamine specifically chelate excess $\\mathrm{Fe}$ (thalassemia) and $\\mathrm{Cu}$ (Wilson’s disease)',
    ],
    examApplication:
      'Direct NCERT medicinal application list + mechanistic explanation of why `cis` inhibits tumour replication while `trans` is therapeutically inactive.',
    iiserTips:
      'If asked why `CaNa2EDTA` is administered instead of `Na4EDTA` for $\\mathrm{Pb^{2+}}$ toxicity: free $\\mathrm{EDTA^{4-}}$ would chelate vital serum $\\mathrm{Ca^{2+}}$ causing fatal hypocalcaemic tetany; $\\mathrm{Ca}$-preloaded EDTA exchanges selectively for tighter-binding $\\mathrm{Pb^{2+}}$!',
    commonTrap:
      'Confusing `cisplatin` ($[\\mathrm{Pt(NH_3)_2Cl_2}]$) with `Wilkinson catalyst` ($[\\mathrm{RhCl(PPh_3)_3}]$) or pairing $\\mathrm{D}$-penicillamine with $\\mathrm{Pb}$ instead of $\\mathrm{Cu/Fe}$!',
    crossRefs: ['ch6-m04-06', 'ch6-m07-03'],
    isHighYield: true,
  },
  {
    id: 'ch6-m07-05',
    chapterId: 6,
    moduleId: 7,
    category: 'Catalysis & Photography',
    title: "Wilkinson's Catalyst, Ziegler–Natta & Photographic Fixing",
    latex: String.raw`\underset{\text{Wilkinson } (dsp^2,\;16e^-)}{[\mathrm{RhCl(PPh_3)_3}]} \quad|\quad \underset{\text{Ziegler-Natta}}{\mathrm{TiCl_4 + Al(C_2H_5)_3}} \quad|\quad \mathrm{AgBr} + 2\,\mathrm{S_2O_3^{2-}} \to \underset{\text{Soluble hypo complex}}{[\mathrm{Ag(S_2O_3)_2}]^{3-}} + \mathrm{Br^-}`,
    description:
      'Homogeneous hydrogenation of alkenes uses Wilkinson’s catalyst $[\\mathrm{RhCl(PPh_3)_3}]$ (square planar $\\mathrm{Rh(+I)}$, $d^8$, $16e^-$, oxidative addition of $\\mathrm{H_2}$ to $18e^-$ $\\mathrm{Rh(+III)}$); high-density polyethylene uses heterogeneous Ziegler–Natta catalysis; black-and-white photographic fixing dissolves unexposed $\\mathrm{AgBr}$ in aqueous sodium thiosulfate ($\\mathrm{hypo}$) via linear $[\\mathrm{Ag(S_2O_3)_2}]^{3-}$.',
    variables: [
      { symbol: String.raw`[\mathrm{RhCl(PPh_3)_3}]`, meaning: 'Rhodium(+I) square planar complex ($4d^8$, diamagnetic, $16e^-$ enabling $\\mathrm{H_2}$ oxidative addition)', unit: 'Catalyst' },
      { symbol: String.raw`[\mathrm{Ag(S_2O_3)_2}]^{3-}`, meaning: '$S$-bonded linear complex removing unexposed $\\mathrm{AgBr}$ from film emulsion', unit: 'Photographic fixer' },
    ],
    validity: [
      'Wilkinson’s catalyst contains $\\mathrm{Rh(+I)}$ ($4d^8$), hybridisation $dsp^2$, diamagnetic, $0$ unpaired electrons',
      'In photographic fixing, $\\mathrm{S_2O_3^{2-}}$ acts as a unidentate $S$-donor ligand ($\\mathrm{CN}=2$, linear $sp$ $\\mathrm{Ag^+}$)',
    ],
    examApplication:
      'Asked heavily for the oxidation state ($+1$), geometry (square planar), valence electron count ($16e^-$), and magnetic behaviour (diamagnetic) of Wilkinson’s catalyst.',
    iiserTips:
      'Check Wilkinson’s $16e^-$ count cleanly: $\\mathrm{Rh(+I)}$ is $4d^8$ ($8e^-$) + $1\\,\\mathrm{Cl^-}$ ($2e^-$) + $3\\,\\mathrm{PPh_3}$ ($6e^-$) $= 16e^-$! Losing one $\\mathrm{PPh_3}$ opens a $14e^-$ active site that activates $\\mathrm{H_2}$ + alkene effortlessly.',
    commonTrap:
      'Calling Wilkinson’s catalyst tetrahedral ($sp^3$) or assigning $+3$ oxidation state to Rhodium in $[\\mathrm{RhCl(PPh_3)_3}]$—it is $\\mathrm{Rh(I)}$ square planar $dsp^2$ BEFORE $\\mathrm{H_2}$ adds!',
    crossRefs: ['ch6-m05-02', 'ch6-m07-02'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: "Werner's Series: Formula, Ions, AgCl Precipitation & Conductivity",
    subtitle: 'Fixed coordination number ($6$ for $\\mathrm{Co^{3+}/Pt^{4+}}$, $4$ for $\\mathrm{Pd^{2+}/Pt^{2+}}$) fixes counter-ions outside $[\\dots]$.',
    headers: ['Empirical Adduct', 'Modern Complex Formula', 'Mol AgCl / mol', 'Total Ions ($i$)', 'Electrolyte Type'],
    rows: [
      ['$\\mathrm{CoCl_3\\cdot 6NH_3}$ (Yellow)', '$[\\mathrm{Co(NH_3)_6}]\\mathrm{Cl_3}$', '$3$', '$4$', '$1:3$'],
      ['$\\mathrm{CoCl_3\\cdot 5NH_3}$ (Purple)', '$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$', '$2$', '$3$', '$1:2$'],
      ['$\\mathrm{CoCl_3\\cdot 4NH_3}$ (Green/Violet)', '$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$', '$1$', '$2$', '$1:1$'],
      ['$\\mathrm{CoCl_3\\cdot 3NH_3}$ (Violet)', '$[\\mathrm{Co(NH_3)_3Cl_3}]$', '$0$', '$1$', 'Non-electrolyte'],
      ['$\\mathrm{PtCl_4\\cdot 6NH_3}$', '$[\\mathrm{Pt(NH_3)_6}]\\mathrm{Cl_4}$', '$4$', '$5$', '$1:4$'],
      ['$\\mathrm{PtCl_4\\cdot 2HCl}$', '$\\mathrm{H_2[PtCl_6]}$', '$0$', '$3$', '$1:2$ acid'],
      ['$\\mathrm{PdCl_2\\cdot 4NH_3}$', '$[\\mathrm{Pd(NH_3)_4}]\\mathrm{Cl_2}$ ($\\mathrm{CN}=4$)', '$2$', '$3$', '$1:2$'],
      ['$\\mathrm{PtCl_2\\cdot 2NH_3}$', '$[\\mathrm{Pt(NH_3)_2Cl_2}]$ ($\\mathrm{CN}=4$)', '$0$', '$1$', 'Non-electrolyte'],
    ],
    keyTakeaway:
      'Total ion count $i$ is ALWAYS $1 + n_{\\mathrm{AgCl}}$ when the counter-ions are chlorides; non-electrolytes still give $i = 1$ molecule in solution (NOT $i = 0$!).',
  },
  {
    id: 't02',
    title: 'Important Ligands: Charge, Denticity, Chelate Rings & IUPAC Name',
    subtitle: 'Memorise charge $q_i$ and denticity $d_i$ before computing $\\mathrm{Ox}(M)$ and $\\mathrm{CN}$.',
    headers: ['Ligand / Symbol', 'Charge ($q$)', 'Denticity ($d$)', 'Donor Atoms', 'IUPAC Ligand Name'],
    rows: [
      ['$\\mathrm{NH_3}$ / $\\mathrm{H_2O}$ / $\\mathrm{CO}$', '$0$', '$1$', '$\\mathrm{N}$ / $\\mathrm{O}$ / $\\mathrm{C}$', '`ammine` / `aqua` / `carbonyl`'],
      ['$\\mathrm{en}$ ($\\mathrm{H_2NCH_2CH_2NH_2}$)', '$0$', '$2$', '$2\\,\\mathrm{N}$ (5-ring)', '`ethane-1,2-diamine`'],
      ['$\\mathrm{C_2O_4^{2-}}$ (`ox`)', '$-2$', '$2$', '$2\\,\\mathrm{O}$ (5-ring)', '`oxalato`'],
      ['$\\mathrm{NH_2CH_2COO^-}$ (`gly`)', '$-1$', '$2$', '$1\\,\\mathrm{N},\\;1\\,\\mathrm{O}$ (unsym.)', '`glycinato`'],
      ['$\\mathrm{dmg^-}$ (dimethylglyoximato)', '$-1$', '$2$', '$2\\,\\mathrm{N}$ (H-bonds)', '`dimethylglyoximato`'],
      ['$\\mathrm{acac^-}$ (acetylacetonato)', '$-1$', '$2$', '$2\\,\\mathrm{O}$ (6-ring)', '`pentane-2,4-dionato`'],
      ['$\\mathrm{EDTA^{4-}}$', '$-4$', '$6$ (flexi $4,5,6$)', '$2\\,\\mathrm{N},\\;4\\,\\mathrm{O}$ ($5$ rings)', "`ethylenediaminetetraacetato`"],
      ['$\\mathrm{NO_2^- / SCN^- / CN^-}$', '$-1$', '$1$ (ambidentate)', '$\\mathrm{N}$ vs $\\mathrm{O}$ / $\\mathrm{S}$ vs $\\mathrm{N}$', '`nitrito-κN/O` / `thiocyanato-κS/N`'],
    ],
    keyTakeaway:
      'Every $d$-dentate ligand chelating one metal closes $d - 1$ chelate rings; unsymmetrical bidentate ligands (`gly`, `dmg`? no, `dmg` is symmetric $N,N$) create geometrical isomers (`fac/mer`) in $\\mathrm{M(AB)_3}$.',
  },
  {
    id: 't03',
    title: 'IUPAC Anionic Complex Metal Names & Formula-to-Name Checklist',
    subtitle: 'When the complex sphere carries a net negative charge (e.g., $\\mathrm{K_x[\\dots]}$), switch to the `-ate` metal stem.',
    headers: ['Metal Symbol', 'Cationic / Neutral Sphere Name', 'Anionic Sphere Name (`-ate`)', 'Flagship Exam Example', 'Oxidation State'],
    rows: [
      ['$\\mathrm{Fe}$', '`iron`', '`ferrate`', '$\\mathrm{K_4[Fe(CN)_6]}$', '$\\mathrm{Fe(II)}$'],
      ['$\\mathrm{Cu}$', '`copper`', '`cuprate`', '$\\mathrm{K_2[CuCl_4]}$', '$\\mathrm{Cu(II)}$'],
      ['$\\mathrm{Ag}$', '`silver`', '`argentate`', '$\\mathrm{Na[Ag(CN)_2]}$', '$\\mathrm{Ag(I)}$'],
      ['$\\mathrm{Au}$', '`gold`', '`aurate`', '$\\mathrm{H[AuCl_4]}$', '$\\mathrm{Au(III)}$'],
      ['$\\mathrm{Co}$', '`cobalt`', '`cobaltate`', '$\\mathrm{K_3[Co(NO_2)_6]}$', '$\\mathrm{Co(III)}$'],
      ['$\\mathrm{Pt}$', '`platinum`', '`platinate`', '$\\mathrm{K_2[PtCl_6]}$', '$\\mathrm{Pt(IV)}$'],
      ['$\\mathrm{Ni}$', '`nickel`', '`nickelate`', '$\\mathrm{K_2[Ni(CN)_4]}$ vs $\\mathrm{Ni(CO)_4}$', '$\\mathrm{Ni(II)}$ vs $\\mathrm{Ni(0)}$'],
      ['$\\mathrm{Hg / Pb / Sn}$', '`mercury / lead / tin`', '`mercurate / plumbate / stannate`', '$[\\mathrm{Hg(SCN)_4}]^{2-}$', '$\\mathrm{Hg(II)}$'],
    ],
    keyTakeaway:
      'Always double-check counter-ion identity: `Potassium ...ate(Ox)` NEVER uses `di/tri/tetra` on Potassium, and `aqua` + `tetra` is spelled `tetraaqua`.',
  },
  {
    id: 't04',
    title: 'Master Stereoisomer Count Atlas (CN = 4 & CN = 6)',
    subtitle: 'Exact counts distinguishing Geometrical Isomers (GI), Optically Active Enantiomeric Forms (OI), and Total Stereoisomers.',
    headers: ['Complex Type', 'Geometry', 'GI Count', 'Optically Active Forms', 'Total Stereoisomers'],
    rows: [
      ['$\\mathrm{Ma_4,\\,Ma_3b,\\,Ma_2b_2,\\,Ma_2bc}$', 'Tetrahedral ($T_d$)', '$0$', '$0$ (all have $\\sigma$)', '$1$'],
      ['$\\mathrm{Mabcd}$', 'Tetrahedral ($T_d$)', '$0$', '$2$ ($1\\,d/l$ pair)', '$2$'],
      ['$\\mathrm{Ma_2b_2}$ / $\\mathrm{Ma_2bc}$', 'Square Planar ($D_{4h}$)', '$2$ (cis/trans)', '$0$ ($\\sigma$-plane)', '$2$'],
      ['$\\mathrm{Mabcd}$ / $\\mathrm{M(AB)_2}$', 'Square Planar', '$3$ / $2$', '$0$ ($\\sigma$-plane)', '$3$ / $2$'],
      ['$\\mathrm{Ma_4b_2}$ / $\\mathrm{Ma_3b_3}$', 'Octahedral ($O_h$)', '$2$ ($cis/trans$; $fac/mer$)', '$0$ (both have $\\sigma$)', '$2$'],
      ['$\\mathrm{Ma_3b_2c}$ / $\\mathrm{Ma_3bcd}$', 'Octahedral ($O_h$)', '$3$ / $4$', '$0$ / $2$ ($1\\,d/l$ pair in $Ma_3bcd$)', '$3$ / $5$'],
      ['$\\mathrm{Ma_2b_2c_2}$', 'Octahedral ($O_h$)', '$5$', '$2$ ($1\\,d/l$ pair)', '$6$'],
      ['$\\mathrm{Mabcdef}$', 'Octahedral ($O_h$)', '$15$', '$30$ ($15\\,d/l$ pairs)', '$30$'],
      ['$\\mathrm{M(AA)_3}$ / $\\mathrm{M(AA)_2a_2}$', 'Octahedral ($O_h$)', '$0$ ($1$) / $2$', '$2$ / $2$ (`cis` chiral)', '$2$ / $3$'],
      ['$\\mathrm{M(AB)_3}$ (e.g. $[\\mathrm{Co(gly)_3}]$)', 'Octahedral ($O_h$)', '$2$ (`fac/mer`)', '$4$ (both GI chiral)', '$4$'],
    ],
    keyTakeaway:
      'Total Stereoisomers = $(\\text{Achiral GI}) + 2 \\times (\\text{Chiral GI Pairs})$. Beware of $\\mathrm{M(AA)_3}$: it has NO geometrical isomers, yet $2$ optical isomers ($d/l$)!',
  },
  {
    id: 't05',
    title: 'Octahedral Crystal Field Occupancy & Exact CFSE Reference ($d^1$–$d^{10}$)',
    subtitle: 'Includes ONLY the EXTRA spin-pairing penalty $+mP$ relative to the gaseous free ion ground state.',
    headers: ['Config ($d^n$)', 'High-Spin ($\\Delta_o < P$)', 'HS CFSE ($\\Delta_o$) & $n$', 'Low-Spin ($\\Delta_o > P$)', 'LS CFSE & $n$'],
    rows: [
      ['$d^1,\\;d^2,\\;d^3$', '$t_{2g}^{1,2,3} e_g^0$', '$-0.4,\\;-0.8,\\;-1.2\\Delta_o$ ($1,2,3$)', 'Identical to HS', '$-0.4,\\;-0.8,\\;-1.2\\Delta_o$ ($1,2,3$)'],
      ['$d^4$', '$t_{2g}^3 e_g^1$', '$-0.6\\Delta_o$ ($n=4$)', '$t_{2g}^4 e_g^0$', '$-1.6\\Delta_o + P$ ($n=2$)'],
      ['$d^5$', '$t_{2g}^3 e_g^2$', '$0.0\\Delta_o$ ($n=5$)', '$t_{2g}^5 e_g^0$', '$-2.0\\Delta_o + 2P$ ($n=1$)'],
      ['$d^6$', '$t_{2g}^4 e_g^2$', '$-0.4\\Delta_o$ ($n=4$)', '$t_{2g}^6 e_g^0$', '$-2.4\\Delta_o + 2P$ ($n=0$)'],
      ['$d^7$', '$t_{2g}^5 e_g^2$', '$-0.8\\Delta_o$ ($n=3$)', '$t_{2g}^6 e_g^1$', '$-1.8\\Delta_o + P$ ($n=1$)'],
      ['$d^8,\\;d^9,\\;d^{10}$', '$t_{2g}^6 e_g^{2,3,4}$', '$-1.2,\\;-0.6,\\;0.0\\Delta_o$ ($2,1,0$)', 'Identical to HS in $O_h$', '$-1.2,\\;-0.6,\\;0.0\\Delta_o$ ($2,1,0$)'],
    ],
    keyTakeaway:
      'High-spin $d^5$ and $d^{10}$ have zero net $\\mathrm{CFSE}$, while low-spin $d^6$ ($-2.4\\Delta_o + 2P$) delivers the strongest octahedral crystal field stabilization of any configuration.',
  },
  {
    id: 't06',
    title: 'VBT Hybridisation, Geometry & Spin-Only Magnetism Benchmarks',
    subtitle: 'Match $d^n$, ligand strength, metal charge/row, and exact magnetic moment.',
    headers: ['Complex Ion / Molecule', '$d^n$ Count', 'Hybridisation & Shape', 'Unpaired $e^-$ ($n$)', '$\\mu_{\\text{spin}}$ (BM)'],
    rows: [
      ['$[\\mathrm{Cr(NH_3)_6}]^{3+}$ / $[\\mathrm{Cr(H_2O)_6}]^{3+}$', '$d^3$', '$d^2sp^3$ (Octahedral, inner)', '$3$', '$3.87$'],
      ['$[\\mathrm{Fe(CN)_6}]^{4-}$ / $[\\mathrm{Co(NH_3)_6}]^{3+}$ / $[\\mathrm{Co(H_2O)_6}]^{3+}$', '$d^6$ LS', '$d^2sp^3$ (Octahedral, inner)', '$0$', '$0$ (Diamag.)'],
      ['$[\\mathrm{Fe(CN)_6}]^{3-}$', '$d^5$ LS', '$d^2sp^3$ (Octahedral, inner)', '$1$', '$1.73$'],
      ['$[\\mathrm{MnCl_6}]^{3-}$ / $[\\mathrm{CoF_6}]^{3-}$', '$d^4$ / $d^6$ HS', '$sp^3d^2$ (Octahedral, outer)', '$4$ / $4$', '$4.90$'],
      ['$[\\mathrm{Fe(H_2O)_6}]^{3+}$ / $[\\mathrm{Mn(H_2O)_6}]^{2+}$', '$d^5$ HS', '$sp^3d^2$ (Octahedral, outer)', '$5$', '$5.92$'],
      ['$[\\mathrm{Ni(CN)_4}]^{2-}$ / $[\\mathrm{PtCl_4}]^{2-}$', '$d^8$ LS', '$dsp^2$ (Square Planar)', '$0$', '$0$ (Diamag.)'],
      ['$[\\mathrm{NiCl_4}]^{2-}$ / $[\\mathrm{CoCl_4}]^{2-}$ / $\\mathrm{Ni(CO)_4}$', '$d^8$ / $d^7$ / $d^{10}$', '$sp^3$ (Tetrahedral)', '$2$ / $3$ / $0$', '$2.83$ / $3.87$ / $0$'],
      ['$[\\mathrm{Cu(NH_3)_4}]^{2+}$', '$d^9$', 'Square Planar ($dsp^2$ VBT)', '$1$', '$1.73$'],
    ],
    keyTakeaway:
      'Watch the $4d/5d$ rule ($[\\mathrm{PtCl_4}]^{2-}$ is $dsp^2$ diamagnetic even with weak $\\mathrm{Cl^-}$!) and the $d^3$ rule ($[\\mathrm{Cr(H_2O)_6}]^{3+}$ is ALWAYS $d^2sp^3$).',
  },
  {
    id: 't07',
    title: 'Metal Carbonyls: EAN, Geometry, M–M Bonds & Bridging CO Count',
    subtitle: 'All polynuclear carbonyls balance valence electrons to $18e^-$ per metal centre ($\\mathrm{V(CO)_6}$ is the lone $17e^-$ monomer).',
    headers: ['Carbonyl Formula', 'Valence $e^-$ ($N_{\\text{val}}$)', 'M–M Bonds', 'Bridging $\\mu$-CO', 'Terminal CO & Geometry'],
    rows: [
      ['$\\mathrm{Ni(CO)_4}$', '$18$ ($\\mathrm{EAN}=36$)', '$0$', '$0$', '$4$ (Tetrahedral, $sp^3$)'],
      ['$\\mathrm{Fe(CO)_5}$', '$18$ ($\\mathrm{EAN}=36$)', '$0$', '$0$', '$5$ (Trigonal Bipyramidal, $dsp^3$)'],
      ['$\\mathrm{Cr(CO)_6}$', '$18$ ($\\mathrm{EAN}=36$)', '$0$', '$0$', '$6$ (Octahedral, $d^2sp^3$)'],
      ['$\\mathrm{V(CO)_6}$', '$17$ ($\\mathrm{EAN}=35$, paramag.)', '$0$', '$0$', '$6$ (Octahedral, $1e^-$ oxidising)'],
      ['$\\mathrm{Mn_2(CO)_{10}}$', '$34$ ($17/\\mathrm{Mn} \\to 18$)', '$1$', '$0$', '$10$ ($5+5$ staggered $D_{4d}$)'],
      ['$\\mathrm{Co_2(CO)_8}$ (solid)', '$34$ ($17/\\mathrm{Co} \\to 18$)', '$1$', '$2$', '$6$ ($3+3$ terminal)'],
      ['$\\mathrm{Fe_2(CO)_9}$', '$34$ ($17/\\mathrm{Fe} \\to 18$)', '$1$', '$3$', '$6$ (confacial bioctahedron)'],
      ['$\\mathrm{Fe_3(CO)_{12}}$', '$48$ ($16/\\mathrm{Fe} \\to 18$)', '$3$', '$2$', '$10$ (triangular $\\mathrm{Fe_3}$ cluster)'],
    ],
    keyTakeaway:
      'Every bridging $\\mu_2\\text{-CO}$ donates $2e^-$ TOTAL ($1e^-$ per metal, just like half of a $M$–$M$ bond!), so $\\mu$-CO never alters total $N_{\\text{val}}$!',
  },
  {
    id: 't08',
    title: 'Biological, Analytical, Metallurgical & Medicinal Reference Map',
    subtitle: 'Direct NCERT Unit 9 match-the-column applications frequently tested in IISER & JEE.',
    headers: ['Complex / System', 'Metal & Ox. State', 'Ligand / Macrocycle', 'Domain & Key Property'],
    rows: [
      ['Chlorophyll', '$\\mathrm{Mg^{2+}}$', 'Chlorin (porphyrin derivative)', 'Photosynthesis light harvesting'],
      ['Haemoglobin / Myoglobin', '$\\mathrm{Fe^{2+}}$', 'Porphyrin (Heme)', 'Reversible $\\mathrm{O_2}$ transport / storage'],
      ['Vitamin $\\mathrm{B_{12}}$ (Cyanocobalamin)', '$\\mathrm{Co^{3+}}$', 'Corrin ring + $\\mathrm{CN^-}$', 'Pernicious anaemia prevention'],
      ['Carboxypeptidase A', '$\\mathrm{Zn^{2+}}$', 'Histidine + Glutamate', 'Peptide hydrolysis enzyme'],
      ['Cisplatin ($\\text{cis-}[\\mathrm{Pt(NH_3)_2Cl_2}]$)', '$\\mathrm{Pt^{2+}}$ ($dsp^2$)', '$2\\,\\mathrm{NH_3} + 2\\,\\mathrm{Cl^-}$', 'Anticancer DNA G-N7 crosslinker'],
      ['Wilkinson Catalyst', '$\\mathrm{Rh^{+}}$ ($4d^8, 16e^-$)', '$\\mathrm{Cl^-} + 3\\,\\mathrm{PPh_3}$', 'Homogeneous alkene hydrogenation'],
      ['Brown Ring Complex', '$\\mathrm{Fe^{+}}$ ($3.87\\text{ BM}$)', '$5\\,\\mathrm{H_2O} + \\mathrm{NO^+}$', 'Confirmatory $\\mathrm{NO_3^-/NO_2^-}$ test'],
      ['Photography Fixer ($\\mathrm{hypo}$)', '$\\mathrm{Ag^{+}}$ ($sp$ linear)', '$2\\,\\mathrm{S_2O_3^{2-}}$', 'Dissolves unexposed $\\mathrm{AgBr}$'],
    ],
    keyTakeaway:
      'Learn BOTH the metal and its oxidation state/geometry in every bio- or industrial complex—e.g. Brown Ring is $\\mathrm{Fe(+I)}$, Wilkinson is $\\mathrm{Rh(+I)}$ $dsp^2$, and Cisplatin is $\\mathrm{Pt(+II)}$ $dsp^2$.',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: "Werner's Theory",
    severity: 'critical',
    title: 'Equating van ’t Hoff Factor (i) to Moles of AgCl Precipitated',
    description:
      'AgCl precipitation counts only free halide counter-ions ($n_{\\mathrm{AgCl}}$), whereas colligative properties and molar conductivity count ALL free particles in solution including the complex ion.',
    wrongAssumption: '$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$ gives $2\\text{ mol AgCl}$, so $i = 2$.',
    correctRule: '$i = 1\\text{ complex ion} + 2\\,\\mathrm{Cl^-} = 3$; non-electrolyte $[\\mathrm{Co(NH_3)_3Cl_3}]$ has $n_{\\mathrm{AgCl}}=0$ yet $i=1$.',
    trapScenario: 'Cryoscopic depression ($\\Delta T_f$) problems matching Werner cobalt/platinum complexes.',
  },
  {
    id: 'trap-02',
    category: 'Coordination Number',
    severity: 'critical',
    title: 'Confusing Ligand Molecule Count with Coordination Number',
    description:
      'Coordination number equals the sum of active $\\sigma$-donor atoms attached to the metal, NOT the stoichiometric coefficient outside the ligand.',
    wrongAssumption: '$[\\mathrm{Fe(C_2O_4)_3}]^{3-}$ has $\\mathrm{CN} = 3$ and $[\\mathrm{Ca(EDTA)}]^{2-}$ has $\\mathrm{CN} = 1$.',
    correctRule: 'Each $\\mathrm{ox^{2-}}$ is bidentate ($\\mathrm{CN}=6$) and $\\mathrm{EDTA^{4-}}$ is hexadentate ($\\mathrm{CN}=6$).',
    trapScenario: 'Matching denticity and geometry for oxalate, ethylenediamine, and EDTA complexes.',
  },
  {
    id: 'trap-03',
    category: 'Oxidation State',
    severity: 'critical',
    title: 'Treating NO as Neutral (0) in Brown Ring & Nitroprusside',
    description:
      'While nitrosyl can be neutral in some organometallics, in both the Brown Ring complex and Sodium Nitroprusside it coordinates as linear nitrosonium $\\mathrm{NO^+}$ ($+1$ charge).',
    wrongAssumption: '$[\\mathrm{Fe(H_2O)_5(NO)}]^{2+}$ contains $\\mathrm{Fe^{2+}}$ and $\\mathrm{Na_2[Fe(CN)_5(NO)]}$ contains $\\mathrm{Fe^{3+}}$.',
    correctRule: 'With $\\mathrm{NO^+}$, Brown Ring has $\\mathrm{Fe(+I)}$ ($3.87\\text{ BM}$, $3$ unpaired $e^-$) and Nitroprusside has $\\mathrm{Fe(+II)}$ (diamagnetic).',
    trapScenario: 'IISER/JEE spin-only magnetic moment calculation of $[\\mathrm{Fe(H_2O)_5(NO)}]^{2+}$.',
  },
  {
    id: 'trap-04',
    category: 'Ligand Structure',
    severity: 'high',
    title: 'Assuming Hydrazine (N2H4) or NO2- Act as Chelating Bidentates',
    description:
      'Forming a 3- or 4-membered ring with a single metal introduces prohibitive angular strain, so ligands with adjacent donor atoms rarely chelate one metal.',
    wrongAssumption: '$\\mathrm{NH_2-NH_2}$ is bidentate with $d=2$ on one metal ion like $\\mathrm{en}$.',
    correctRule: 'Only ligands giving 5- or 6-membered rings ($\\mathrm{en}$, $\\mathrm{ox^{2-}}$, $\\mathrm{gly^-}$, $\\mathrm{acac^-}$) chelate strongly; $\\mathrm{N_2H_4}$ is unidentate or $\\mu$-bridging.',
    trapScenario: 'Identify the non-chelating / non-bidentate ligand among $\\mathrm{en}$, $\\mathrm{ox^{2-}}$, $\\mathrm{gly^-}$, and $\\mathrm{N_2H_4}$.',
  },
  {
    id: 'trap-05',
    category: 'Chelate Effect',
    severity: 'medium',
    title: 'Attributing the Chelate Effect Primarily to Enthalpy (ΔH°)',
    description:
      'Replacing $\\mathrm{NH_3}$ with $\\mathrm{en}$ forms almost identical $M$–$N$ bond enthalpies, so enthalpy change $\\Delta H^\\circ$ is nearly zero.',
    wrongAssumption: 'Chelates are more stable because cyclic rings make individual $M$–$N$ bonds much stronger.',
    correctRule: 'Releasing multiple bound $\\mathrm{H_2O}$ molecules increases solution particle count ($\\Delta S^\\circ \\gg 0$), making $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ strongly negative.',
    trapScenario: 'Thermodynamic Assertion–Reason questions on stability constants of $[\\mathrm{Cd(en)_2}]^{2+}$ vs $[\\mathrm{Cd(NH_3)_4}]^{2+}$.',
  },
  {
    id: 'trap-06',
    category: 'IUPAC Naming',
    severity: 'critical',
    title: 'Adding Count Prefixes (di/tri) to Simple Counter-Ions',
    description:
      'Simple ions outside the coordination square bracket never take numerical prefixes because electroneutrality + the metal Roman numeral determine their count uniquely.',
    wrongAssumption: 'Naming $\\mathrm{K_3[Cr(C_2O_4)_3]}$ as `Tripotassium trioxalatochromate(III)`.',
    correctRule: 'Drop `tri` outside: `Potassium trioxalatochromate(III)` (or `tris(oxalato)`).',
    trapScenario: 'Four nearly identical MCQ options differing only in `tripotassium` or `trichloride`.',
  },
  {
    id: 'trap-07',
    category: 'IUPAC Naming',
    severity: 'high',
    title: 'Sorting Alphabetically by Multiplicative Prefix Instead of Ligand Root',
    description:
      'Prefixes like `di-`, `tri-`, `bis-`, and `tris-` merely specify multiplicity and never participate in alphabetical ligand ordering.',
    wrongAssumption: 'Placing `ammine` (`a`) before `dichlorido` (`d`) $\\to$ fine, wait—placing `aqua` (`a`) AFTER `dichlorido` (`d`)? No, placing `diammine` (`d`) AFTER `chlorido` (`c`)!',
    correctRule: 'Always sort by the ligand core name (`ammine` $<$ `aqua` $<$ `chlorido`), ignoring `di/tri/bis`.',
    trapScenario: 'Mixed heteroleptic spheres like $[\\mathrm{Cr(NH_3)_4Cl_2}]^+$ or $[\\mathrm{Pt(NH_3)_2Cl(NO_2)}]$.',
  },
  {
    id: 'trap-08',
    category: 'IUPAC Naming',
    severity: 'high',
    title: 'Vowel Elision Error in Tetraaqua & Hexaammine or `amine` Spelling',
    description:
      'IUPAC retains adjacent vowels when joining numerical prefixes (`tetra`, `hexa`) to ligand names (`aqua`, `ammine`), and reserves double-m `ammine` exclusively for $\\mathrm{NH_3}$.',
    wrongAssumption: 'Writing `tetraqua`, `hexammine`, or `diethylamine` for $\\mathrm{NH_3}$.',
    correctRule: 'Write `tetraaqua`, `hexaammine`, and use double-m `ammine` for $\\mathrm{NH_3}$ vs single-m `methanamine` for organic amines.',
    trapScenario: 'Precision spelling MCQs on $[\\mathrm{Fe(H_2O)_4Cl_2}]^+$ and $[\\mathrm{Pt(NH_3)(CH_3NH_2)Cl_2}]$.',
  },
  {
    id: 'trap-09',
    category: 'Structural Isomerism',
    severity: 'critical',
    title: 'Misreading Conc. H2SO4 Mass-Loss on CrCl3·6H2O Isomers',
    description:
      'Concentrated $\\mathrm{H_2SO_4}$ absorbs only lattice water outside $[\\dots]$, never inner-sphere $\\mathrm{H_2O}$ ligands; the $\\mathrm{AgCl}$ count simultaneously decreases by the same amount.',
    wrongAssumption: 'Saying dark-green $[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}\\cdot 2\\mathrm{H_2O}$ gives $2\\text{ mol AgCl}$ because $2$ appears at the end.',
    correctRule: 'Outer water $= 2\\text{ mol}$ lost over $\\mathrm{H_2SO_4}$, while outer ionisable $\\mathrm{Cl^-} = 1\\text{ mol AgCl}$!',
    trapScenario: 'Quantitative mass-loss + $\\mathrm{AgNO_3}$ titration questions on $0.1\\text{ mol }\\mathrm{CrCl_3\\cdot 6H_2O}$.',
  },
  {
    id: 'trap-10',
    category: 'Stereoisomerism',
    severity: 'critical',
    title: 'Assigning Optical Activity to Square Planar [Mabcd] Complexes',
    description:
      'Optical chirality requires non-superimposable mirror images; any planar molecule lacking chiral ligands has an internal $\\sigma$ reflection plane coplanar with all five atoms.',
    wrongAssumption: 'Since tetrahedral $[\\mathrm{Mabcd}]$ is chiral ($2$ optical isomers), square planar $[\\mathrm{Pt(NH_3)(py)ClBr}]$ must also be optically active.',
    correctRule: 'Square planar $[\\mathrm{Mabcd}]$ has $3$ geometrical isomers and $0$ optical isomers; tetrahedral $[\\mathrm{Mabcd}]$ has $0$ GI and $2$ optical isomers.',
    trapScenario: 'Count total geometrical and optical isomers of $[\\mathrm{Pt(NH_3)(H_2O)(Br)(Cl)}]$.',
  },
  {
    id: 'trap-11',
    category: 'Stereoisomerism',
    severity: 'high',
    title: 'Missing Optical Isomerism in trans-[M(AA)2a2] vs fac/mer-[M(AB)3]',
    description:
      'A `trans-[M(AA)2a2]` complex possesses BOTH a horizontal $\\sigma$-plane containing both rings and an inversion center $i$, making it optically inactive—whereas `[M(AB)3]` loses ALL symmetry planes in BOTH `fac` and `mer` forms.',
    wrongAssumption: 'Either calling `trans-[Co(en)2Cl2]+` chiral OR assuming `mer-[Co(gly)3]` is achiral like `mer-[Co(NH3)3(NO2)3]`.',
    correctRule: '`trans-[M(AA)2a2]` is achiral ($1$ form) + `cis` is chiral ($2$ forms) $= 3$ total; BOTH `fac` and `mer` of $[\\mathrm{Co(gly)_3}]$ are chiral $\\implies 4$ total stereoisomers!',
    trapScenario: 'Comparing stereoisomer totals of $[\\mathrm{Co(en)_2Cl_2}]^+$, $[\\mathrm{Co(NH_3)_3Cl_3}]$, and $[\\mathrm{Co(gly)_3}]$.',
  },
  {
    id: 'trap-12',
    category: 'Stereoisomerism',
    severity: 'high',
    title: 'Forgetting Achiral cis-cis-cis vs Chiral [Ma2b2c2] Enantiomers',
    description:
      'Out of the 5 geometrical isomers of octahedral $[\\mathrm{Ma_2b_2c_2}]$, four contain a pair of identical ligands trans (`aa`, `bb`, or `cc`) creating a mirror plane, leaving only the all-cis `(ab)(bc)(ca)` isomer chiral.',
    wrongAssumption: '$[\\mathrm{Ma_2b_2c_2}]$ has either $5$ total stereoisomers or $10$ stereoisomers.',
    correctRule: 'Exact stereoisomer count of $[\\mathrm{Ma_2b_2c_2}]$ is $5\\text{ GI} + 1\\text{ extra enantiomer} = 6$ total stereoisomers.',
    trapScenario: 'Find total stereoisomers of $[\\mathrm{Pt(NH_3)_2(py)_2Cl_2}]^{2+}$.',
  },
  {
    id: 'trap-13',
    category: 'VBT / Spin State',
    severity: 'critical',
    title: 'Treating [Co(H2O)6]3+ or [Co(ox)3]3- as High-Spin Paramagnetic',
    description:
      'Although $\\mathrm{H_2O}$ and $\\mathrm{C_2O_4^{2-}}$ sit below $\\mathrm{NH_3}$ in the spectrochemical series, high $+3$ charge on $\\mathrm{Co^{3+}}$ lifts $\\Delta_o$ above pairing energy $P$ for all O-donors except $\\mathrm{F^-}$.',
    wrongAssumption: '$\\mathrm{H_2O}$ is weak-field, so $[\\mathrm{Co(H_2O)_6}]^{3+}$ has 4 unpaired electrons like $[\\mathrm{CoF_6}]^{3-}$.',
    correctRule: '$[\\mathrm{Co(H_2O)_6}]^{3+}$ and $[\\mathrm{Co(C_2O_4)_3}]^{3-}$ are LOW-SPIN diamagnetic ($t_{2g}^6 e_g^0$, $d^2sp^3$, $0\\text{ BM}$); ONLY $[\\mathrm{CoF_6}]^{3-}$ is high-spin ($4.90\\text{ BM}$)!',
    trapScenario: 'Pick the paramagnetic species among $[\\mathrm{Co(NH_3)_6}]^{3+}$, $[\\mathrm{Co(H_2O)_6}]^{3+}$, $[\\mathrm{Co(ox)_3}]^{3-}$, $[\\mathrm{CoF_6}]^{3-}$.',
  },
  {
    id: 'trap-14',
    category: 'VBT / Orbitals',
    severity: 'critical',
    title: 'Thinking Weak Ligands Prevent d2sp3 in d1, d2, d3 Metals',
    description:
      'With $1$, $2$, or $3$ valence $d$-electrons occupying the three $t_{2g}$ orbitals, the two $e_g$ orbitals ($d_{z^2}, d_{x^2-y^2}$) are ALREADY completely vacant without any electron pairing.',
    wrongAssumption: '$[\\mathrm{Cr(H_2O)_6}]^{3+}$ ($d^3$) is outer-orbital $sp^3d^2$ because $\\mathrm{H_2O}$ is weak-field.',
    correctRule: 'ALL octahedral $d^1, d^2, d^3$ complexes (e.g., $[\\mathrm{Ti(H_2O)_6}]^{3+}$, $[\\mathrm{Cr(NH_3)_6}]^{3+}$, $[\\mathrm{Cr(H_2O)_6}]^{3+}$) are inner-orbital $d^2sp^3$ regardless of ligand strength!',
    trapScenario: 'Hybridisation check on $[\\mathrm{CrCl_6}]^{3-}$ vs $[\\mathrm{FeF_6}]^{3-}$.',
  },
  {
    id: 'trap-15',
    category: 'VBT / 4d & 5d Row',
    severity: 'high',
    title: 'Treating Cl- or F- as Weak-Field on 4d/5d Metals (Rh, Pd, Pt)',
    description:
      'Descending from $3d$ to $4d$ and $5d$ increases $\\Delta_o$ by ~30–50% per row due to expanded $d$ orbitals, so $\\Delta_o > P$ holds even with weak halides.',
    wrongAssumption: '$[\\mathrm{PtCl_4}]^{2-}$ is tetrahedral paramagnetic like $[\\mathrm{NiCl_4}]^{2-}$.',
    correctRule: 'Every $4d/5d$ $d^8$ complex ($\\mathrm{Pd^{2+}, Pt^{2+}, Au^{3+}}$) with halides is square planar $dsp^2$ diamagnetic; $4d/5d$ octahedral complexes are always low-spin!',
    trapScenario: 'Compare geometry and magnetism of $[\\mathrm{NiCl_4}]^{2-}$ vs $[\\mathrm{PtCl_4}]^{2-}$.',
  },
  {
    id: 'trap-16',
    category: 'CFSE Calculation',
    severity: 'critical',
    title: 'Adding 3P Instead of 2P in Low-Spin d6 CFSE',
    description:
      'CFSE measures the stabilization relative to the unsplit free ion—so only the EXTRA electron pairs formed upon ligand splitting carry a $+P$ penalty.',
    wrongAssumption: '$t_{2g}^6$ contains 3 paired orbitals, so $\\mathrm{CFSE}(\\mathrm{LS\\,d^6}) = -2.4\\Delta_o + 3P$.',
    correctRule: 'Free $d^6$ ion already has $1$ electron pair ($\\uparrow\\downarrow\\,\\uparrow\\,\\uparrow\\,\\uparrow\\,\\uparrow$); LS $d^6$ adds only $3 - 1 = 2$ extra pairs $\\implies -2.4\\Delta_o + 2P$!',
    trapScenario: 'JEE/IISER exact symbolic expression for $\\mathrm{CFSE}$ of $[\\mathrm{Fe(CN)_6}]^{4-}$ or $[\\mathrm{Co(NH_3)_6}]^{3+}$.',
  },
  {
    id: 'trap-17',
    category: 'Tetrahedral CFT',
    severity: 'high',
    title: 'Using Octahedral e_g / t_2g Ordering for Tetrahedral Complexes',
    description:
      'In $T_d$, ligands approach closer to $t_2$ ($d_{xy}, d_{yz}, d_{xz}$) than $e$ ($d_{z^2}, d_{x^2-y^2}$), inverting both the orbital energy order and the `g` parity label.',
    wrongAssumption: 'Setting tetrahedral $d^7$ $\\mathrm{CFSE}$ to $(-0.4\\times 5 + 0.6\\times 2)\\Delta_t = -0.8\\Delta_t$.',
    correctRule: 'Tetrahedral $e$ sits at $-0.6\\Delta_t$ and $t_2$ at $+0.4\\Delta_t$, so $d^7$ ($e^4 t_2^3$) has $\\mathrm{CFSE} = (-2.4 + 1.2)\\Delta_t = -1.2\\Delta_t$!',
    trapScenario: 'Compute $\\mathrm{CFSE}$ of $[\\mathrm{CoCl_4}]^{2-}$ in terms of $\\Delta_t$ and $\\Delta_o$.',
  },
  {
    id: 'trap-18',
    category: 'Spectrochemical & Colour',
    severity: 'high',
    title: 'Ranking F- or OH- Stronger Than H2O, or Claiming All d0 Are Colourless',
    description:
      'Strong electronegativity shrinks $\\mathrm{F^-}$ and $\\mathrm{OH^-}$, making their filled $p$ orbitals $\\pi$-donors that raise $t_{2g}$ and decrease $\\Delta_o$ below $\\mathrm{H_2O}$. Separately, $d^0$ oxoanions gain intense colour via LMCT.',
    wrongAssumption: '$\\mathrm{OH^-}$ has negative charge so $\\Delta_o(\\mathrm{OH^-}) > \\Delta_o(\\mathrm{H_2O})$; $\\mathrm{MnO_4^-}$ is colourless because $\\mathrm{Mn^{7+}}$ is $d^0$.',
    correctRule: 'Spectrochemical order: $\\mathrm{Cl^- < F^- < OH^- < C_2O_4^{2-} < H_2O < NH_3}$; $\\mathrm{MnO_4^-}$ is purple due to $\\mathrm{O^{2-} \\to Mn^{7+}}$ charge transfer (LMCT).',
    trapScenario: 'Ranking $[\\mathrm{Cr(OH)_6}]^{3-}$ vs $[\\mathrm{Cr(H_2O)_6}]^{3+}$ $\\lambda_{\\max}$, or origin of colour in $\\mathrm{KMnO_4}$ / $\\mathrm{K_2Cr_2O_7}$.',
  },
  {
    id: 'trap-19',
    category: 'Jahn–Teller & d8 Square Planar',
    severity: 'medium',
    title: 'Thinking [Cu(NH3)4]2+ Promotes an Electron to 4p in Reality',
    description:
      'Classical VBT draws an electron moving from $3d_{x^2-y^2}$ up to $4p_z$ to explain $dsp^2$ reactivity, which would make $[\\mathrm{Cu(NH_3)_4}]^{2+}$ an instantaneous strong reducing agent—contradicted experimentally!',
    wrongAssumption: 'The unpaired electron in $[\\mathrm{Cu(NH_3)_4}]^{2+}$ resides in an outer $4p$ orbital.',
    correctRule: 'CFT/MO places the unpaired $e^-$ in the antibonding $3d_{x^2-y^2}$ orbital; strong Jahn–Teller elongation in $d^9$ makes axial ligands weak so $[\\mathrm{Cu(NH_3)_4(H_2O)_2}]^{2+}$ loses axial $\\mathrm{H_2O}$ readily.',
    trapScenario: 'Advanced IISER question testing limits of VBT on $d^9$ copper complexes.',
  },
  {
    id: 'trap-20',
    category: 'Metal Carbonyls',
    severity: 'critical',
    title: 'Reversing C–O vs M–C Bond Strength Trends Under Backbonding',
    description:
      '$M(d_\\pi) \\to \\mathrm{CO}(\\pi^*)$ puts electrons into a $\\mathrm{C-O}$ antibonding orbital while forming an $M$–$\\mathrm{C}$ bonding $\\pi$-interaction.',
    wrongAssumption: 'Stronger synergic backbonding strengthens BOTH $M$–$\\mathrm{C}$ and $\\mathrm{C\\equiv O}$, raising $\\nu_{\\mathrm{CO}}$ in $[\\mathrm{V(CO)_6}]^-$ above $[\\mathrm{Mn(CO)_6}]^+$.',
    correctRule: 'Stronger backbonding strengthens $M$–$\\mathrm{C}$ ($\\mathrm{B.L.}\\downarrow$) while WEAKENING $\\mathrm{C-O}$ ($\\mathrm{B.L.}\\uparrow$, $\\nu_{\\mathrm{CO}}\\downarrow$): $[\\mathrm{V(CO)_6}]^- < \\mathrm{Cr(CO)_6} < [\\mathrm{Mn(CO)_6}]^+$.',
    trapScenario: 'Arrange $[\\mathrm{Fe(CO)_4}]^{2-}$, $[\\mathrm{Co(CO)_4}]^-$, $\\mathrm{Ni(CO)_4}$ in order of $\\mathrm{C-O}$ bond length or IR frequency.',
  },
  {
    id: 'trap-21',
    category: 'Polynuclear Carbonyls',
    severity: 'critical',
    title: 'Confusing Bridging μ-CO Counts of Mn2(CO)10, Co2(CO)8 & Fe2(CO)9',
    description:
      'All three are binuclear $18e^-$ carbonyls with $1$ $M$–$M$ bond, yet their solid-state bridging $\\mathrm{CO}$ counts are $0, 2, 3$ respectively.',
    wrongAssumption: '$\\mathrm{Mn_2(CO)_{10}}$ has $2$ bridging $\\mathrm{CO}$ or $\\mathrm{Fe_2(CO)_9}$ has $2$ $\\mathrm{Fe-Fe}$ bonds.',
    correctRule: '$\\mathrm{Mn_2(CO)_{10}}$ has $0\\,\\mu\\text{-CO}$; $\\mathrm{Co_2(CO)_8}$ (solid) has $2\\,\\mu\\text{-CO}$; $\\mathrm{Fe_2(CO)_9}$ has $3\\,\\mu\\text{-CO}$ (each has strictly ONE $M$–$M$ bond).',
    trapScenario: 'Statement-counting / integer-type JEE problem summing bridging COs across metal carbonyls.',
  },
  {
    id: 'trap-22',
    category: 'Metal Carbonyls',
    severity: 'high',
    title: 'Counting 4 Electrons for a Bridging μ2-CO Ligand',
    description:
      'CO possesses only ONE carbon donor lone pair; when bridging two metals, it shares one electron pair across the $M$–$\\mathrm{C}$–$M$ three-center interaction—donating $1e^-$ to each metal ($2e^-$ total).',
    wrongAssumption: 'Each bridging $\\mu_2\\text{-CO}$ adds $4e^-$ ($2e^-$ to each metal) toward the $18e^-$ cluster total.',
    correctRule: 'EVERY $\\mathrm{CO}$ (terminal OR $\\mu_2$-bridging!) contributes exactly $2$ valence electrons to the total cluster electron count.',
    trapScenario: 'Calculating $M$–$M$ bonds in $\\mathrm{Fe_2(CO)_9}$ or $\\mathrm{Fe_3(CO)_{12}}$ using electron counting.',
  },
  {
    id: 'trap-23',
    category: 'Applications',
    severity: 'high',
    title: 'Omitting O2 in Ag/Au Cyanide Leaching or Mixing Up Wilkinson vs Cisplatin',
    description:
      'Native $\\mathrm{Ag}$ and $\\mathrm{Au}$ cannot displace $\\mathrm{H_2}$ from water or react directly with $\\mathrm{CN^-}$ without an external oxidant; separately, square-planar $d^8$ catalysts differ sharply in metal/charge.',
    wrongAssumption: 'Silver dissolves directly in $\\mathrm{NaCN}$ anaerobically; Wilkinson catalyst contains $\\mathrm{Pt(II)}$.',
    correctRule: 'Cyanide leaching requires $\\mathrm{O_2}$ to oxidise $\\mathrm{Ag/Au \\to M^+}$ before $\\mathrm{Zn}$ precipitates it; Wilkinson is $\\mathrm{Rh(+I)}$ $[\\mathrm{RhCl(PPh_3)_3}]$ ($16e^-$), while Cisplatin is $\\mathrm{Pt(+II)}$ `cis-[Pt(NH3)2Cl2]`.',
    trapScenario: 'Direct application & metallurgy assertion-reason checks from NCERT Unit 9.',
  },
  {
    id: 'trap-24',
    category: 'Coordination Stability',
    severity: 'medium',
    title: 'Misapplying CaNa2[EDTA] vs Na4EDTA in Lead Detoxification',
    description:
      'Pure $\\mathrm{Na_4EDTA}$ has extreme affinity for $\\mathrm{Ca^{2+}}$ and would strip vital calcium from blood serum if injected directly.',
    wrongAssumption: 'Disodium or tetrasodium $\\mathrm{EDTA}$ is injected directly to chelate $\\mathrm{Pb^{2+}}$ in blood.',
    correctRule: '$\\mathrm{CaNa_2[EDTA]}$ is administered so $\\mathrm{Pb^{2+}}$ (higher stability constant $\\beta$) cleanly displaces $\\mathrm{Ca^{2+}}$ without inducing hypocalcaemia.',
    trapScenario: 'Bioinorganic / NCERT medicinal chelation reasoning check.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Deduce Coordination Formula from Gravimetric AgCl Mass',
    module: "1 • Werner's Theory",
    given: '$0.01\\text{ mol}$ of $\\mathrm{CoCl_3\\cdot 5NH_3}$ gives $2.87\\text{ g}$ of dry $\\mathrm{AgCl}$ precipitate ($M_{\\mathrm{AgCl}} = 143.5\\text{ g mol}^{-1}$).',
    formula: String.raw`n_{\mathrm{AgCl}} = \frac{m_{\mathrm{AgCl}}}{M_{\mathrm{AgCl}} \cdot n_{\text{complex}}}`,
    calculation: String.raw`n_{\mathrm{AgCl}} = \frac{2.87}{143.5 \times 0.01} = 2\;\text{mol AgCl / mol complex}`,
    result: '$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$ ($1:2$ electrolyte)',
    unit: 'Formula',
    keyTakeaway: 'Two outer ionisable $\\mathrm{Cl^-}$ leaves one $\\mathrm{Cl^-}$ inside $[\\dots]$ to complete $\\mathrm{Co^{3+}}$ $\\mathrm{CN}=6$.',
  },
  {
    id: 'test-02',
    title: 'Cryoscopic Depression Ratio of Werner Cobalt Ammines',
    module: "1 • Werner's Theory",
    given: 'Equimolar $0.02\\,m$ solutions of $\\mathrm{CoCl_3\\cdot 6NH_3}$ and $\\mathrm{CoCl_3\\cdot 4NH_3}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$).',
    formula: String.raw`\Delta T_f = i\,K_f\,m \qquad (i = 1 + n_{\text{counter}})`,
    calculation: String.raw`\Delta T_f(6\mathrm{NH_3}) = 4(1.86)(0.02) = 0.1488\text{ K}, \qquad \Delta T_f(4\mathrm{NH_3}) = 2(1.86)(0.02) = 0.0744\text{ K}`,
    result: '$\\Delta T_f$ ratio $= 4 : 2 = 2 : 1$ ($0.149\\text{ K}$ vs $0.074\\text{ K}$)',
    unit: 'Ratio / K',
    keyTakeaway: 'Although AgCl ratio is $3:1$, total ion ratio $i$ is $(1+3):(1+1) = 4:2 = 2:1$.',
  },
  {
    id: 'test-03',
    title: 'Volume of 0.1 M AgNO3 Required by PdCl2·4NH3 vs PtCl4·2HCl',
    module: "1 • Werner's Theory",
    given: '$100\\text{ mL}$ of $0.1\\text{ M}$ aqueous $\\mathrm{PdCl_2\\cdot 4NH_3}$ vs $100\\text{ mL}$ of $0.1\\text{ M}$ $\\mathrm{PtCl_4\\cdot 2HCl}$, titrated with $0.1\\text{ M }\\mathrm{AgNO_3}$.',
    formula: String.raw`V_{\mathrm{AgNO_3}} = \frac{n_{\text{outer }\mathrm{Cl^-}} \cdot M_{\text{comp}} V_{\text{comp}}}{M_{\mathrm{AgNO_3}}}`,
    calculation: String.raw`\mathrm{PdCl_2\cdot 4NH_3} \equiv [\mathrm{Pd(NH_3)_4}]\mathrm{Cl_2}\;(2\text{ Cl}^-) \Rightarrow 200\text{ mL}; \quad \mathrm{PtCl_4\cdot 2HCl} \equiv \mathrm{H_2[PtCl_6]}\;(0\text{ Cl}^-) \Rightarrow 0\text{ mL}`,
    result: '$200\\text{ mL}$ and $0\\text{ mL}$ respectively',
    unit: 'mL',
    keyTakeaway: '$\\mathrm{Pd^{2+}}$ stays $\\mathrm{CN}=4$ ($2$ free $\\mathrm{Cl^-}$), while $\\mathrm{H_2[PtCl_6]}$ traps all $6\\,\\mathrm{Cl^-}$ inside.',
  },
  {
    id: 'test-04',
    title: 'Coordination Number & Chelate Rings in Mixed Polydentate Spheres',
    module: '2 • Key Definitions',
    given: 'Complexes $[\\mathrm{Co(en)_2(C_2O_4)}]^+$ and $\\mathrm{Na[Ca(EDTA)]}$.',
    formula: String.raw`\mathrm{CN} = \sum n_i d_i \qquad n_{\text{rings}} = \sum n_i(d_i - 1)`,
    calculation: String.raw`\mathrm{CN} = 2(2)+1(2)=6,\quad n_{\text{rings}} = 2(1)+1(1) = 3; \qquad \mathrm{EDTA^{4-}}\!: \mathrm{CN}=6,\quad n_{\text{rings}}=6-1=5`,
    result: 'Both $\\mathrm{CN}=6$; $3$ rings vs $5$ chelate rings',
    unit: 'Counts',
    keyTakeaway: 'Subtract 1 from the denticity of EACH chelating ligand to count independent chelate rings.',
  },
  {
    id: 'test-05',
    title: 'Oxidation State of Iron in Brown Ring vs Sodium Nitroprusside',
    module: '2 • Key Definitions',
    given: '$[\\mathrm{Fe(H_2O)_5(NO)}]\\mathrm{SO_4}$ ($\\mu_{\\text{obs}}=3.87\\text{ BM}$) and $\\mathrm{Na_2[Fe(CN)_5(NO)]}$ (diamagnetic).',
    formula: String.raw`\mathrm{Ox}(\mathrm{Fe}) + n_{\mathrm{NO}}q_{\mathrm{NO}} + \sum n_i q_i = Q_{\text{sphere}} \qquad (q_{\mathrm{NO^+}} = +1)`,
    calculation: String.raw`\text{Brown Ring: } x + 5(0) + (+1) = +2 \Rightarrow x=+1; \qquad \text{Nitroprusside: } y + 5(-1) + (+1) = -2 \Rightarrow y=+2`,
    result: '$\\mathrm{Fe(+I)}$ ($3d^7$, $n=3$) and $\\mathrm{Fe(+II)}$ ($3d^6$ LS, $n=0$)',
    unit: 'Oxidation State',
    keyTakeaway: 'Both complexes feature nitrosonium $\\mathrm{NO^+}$ ($+1$), validated cleanly by $\\mu = 3.87\\text{ BM}$ vs $0\\text{ BM}$.',
  },
  {
    id: 'test-06',
    title: 'Overall Stability Constant (β4) & Free [Cu2+] in Excess NH3',
    module: '2 • Key Definitions',
    given: '$\\log K_1=4.0,\\;\\log K_2=3.2,\\;\\log K_3=2.7,\\;\\log K_4=2.0$ for $[\\mathrm{Cu(NH_3)_4}]^{2+}$. Find $\\beta_4$ and $K_{\\text{inst}}$.',
    formula: String.raw`\log\beta_4 = \sum_{i=1}^4 \log K_i \qquad K_{\text{inst}} = \beta_4^{-1}`,
    calculation: String.raw`\log\beta_4 = 4.0+3.2+2.7+2.0 = 11.9 \implies \beta_4 = 10^{11.9} \approx 7.94\times 10^{11}\;\mathrm{M^{-4}}`,
    result: '$\\beta_4 \\approx 7.9\\times 10^{11}\\,\\mathrm{M^{-4}}$, $K_{\\text{inst}} \\approx 1.26\\times 10^{-12}\\,\\mathrm{M^4}$',
    unit: '$\\mathrm{M^{-4}}$',
    keyTakeaway: 'Multiplying stepwise equilibria converts directly into summing their $\\log K_i$ values.',
  },
  {
    id: 'test-07',
    title: 'IUPAC Naming of Cationic, Anionic & Double-Complex Salts',
    module: '3 • IUPAC Naming',
    given: 'Name $[\\mathrm{Pt(NH_3)_2Cl(NH_2CH_3)}]\\mathrm{Cl}$ and $[\\mathrm{Cr(NH_3)_6}][\\mathrm{Co(CN)_6}]$.',
    formula: String.raw`\text{Alphabetical root sorting inside }[\dots]\;+\;\text{Ox}(\mathrm{M})\text{ in Roman numerals}`,
    calculation: String.raw`x_{\mathrm{Pt}} + 0 - 1 + 0 = +1 \Rightarrow \mathrm{Pt(II)}; \qquad \mathrm{Cr^{3+}} + 0 = +3,\;\mathrm{Co^{3+}} - 6 = -3`,
    result: '`Diamminechlorido(methanamine)platinum(II) chloride` & `Hexaamminechromium(III) hexacyanidocobaltate(III)`',
    unit: 'IUPAC Name',
    keyTakeaway: 'Inside double-complex salts, the cation carries `chromium(III)` and the anion takes `-ate` (`cobaltate(III)`).',
  },
  {
    id: 'test-08',
    title: 'Hydration Isomer Mass Loss + AgNO3 Titration on CrCl3·6H2O',
    module: '4 • Isomerism',
    given: '$2.665\\text{ g}$ of a green $\\mathrm{CrCl_3\\cdot 6H_2O}$ isomer ($M=266.5\\text{ g mol}^{-1}$) loses $0.36\\text{ g}$ mass over conc. $\\mathrm{H_2SO_4}$. Find precipitated $\\mathrm{AgCl}$ moles.',
    formula: String.raw`n_{\text{comp}} = \frac{2.665}{266.5} = 0.01\text{ mol} \qquad n_{\mathrm{H_2O,\text{lattice}}} = \frac{0.36}{18} = 0.02\text{ mol} = 2\text{ per Cr}`,
    calculation: String.raw`2\text{ lattice }\mathrm{H_2O} \implies [\mathrm{Cr(H_2O)_4Cl_2}]\mathrm{Cl}\cdot 2\mathrm{H_2O} \implies n_{\mathrm{AgCl}} = 1 \times 0.01 = 0.01\text{ mol}`,
    result: '$0.01\\text{ mol AgCl}$ ($1.435\\text{ g}$), Dark-Green Solvate Isomer',
    unit: 'mol AgCl',
    keyTakeaway: '$\\mathrm{CN}(\\mathrm{Cr}^{3+}) = 6$: $4\\,\\mathrm{H_2O} + 2\\,\\mathrm{Cl^-}$ stay inside while $2\\,\\mathrm{H_2O}$ evaporate and $1\\,\\mathrm{Cl^-}$ precipitates.',
  },
  {
    id: 'test-09',
    title: 'Total Stereoisomers of [Pt(NH3)2(py)2Cl2]2+ & [Co(gly)3]',
    module: '4 • Isomerism',
    given: 'Classify $[\\mathrm{Pt(NH_3)_2(py)_2Cl_2}]^{2+}$ ($\\mathrm{Ma_2b_2c_2}$) and $[\\mathrm{Co(gly)_3}]$ ($\\mathrm{M(AB)_3}$).',
    formula: String.raw`\text{Total SI} = \text{Achiral GI} + 2\times\text{Chiral GI}`,
    calculation: String.raw`\mathrm{Ma_2b_2c_2}\!: 4\text{ achiral} + 1\text{ chiral }(d/l) = 6; \qquad \mathrm{M(AB)_3}\!: 0\text{ achiral} + 2\text{ chiral (fac }d/l,\text{ mer }d/l) = 4`,
    result: '$6$ total stereoisomers ($\\mathrm{Ma_2b_2c_2}$) and $4$ total stereoisomers ($\\mathrm{M(AB)_3}$)',
    unit: 'Stereoisomers',
    keyTakeaway: 'Never overlook optical activity in BOTH `fac` and `mer` forms of unsymmetrical tris-chelates!',
  },
  {
    id: 'test-10',
    title: 'Total Stereoisomers of [Pt(py)(NH3)(NO2)(Cl)(Br)(I)]',
    module: '4 • Isomerism',
    given: 'One $\\mathrm{Pt^{4+}}$ centre coordinated to 6 distinct monodentate ligands ($\\mathrm{Mabcdef}$).',
    formula: String.raw`\mathrm{GI} = 5 \times 3 \times 1 = 15 \qquad \mathrm{Total\;SI} = 2 \times \mathrm{GI}`,
    calculation: String.raw`\text{Every single trans-pair partition lacks both }\sigma\text{ and }i \implies 15\text{ enantiomeric }d/l\text{ pairs} = 30`,
    result: '$15$ geometrical pairs $\\implies 30$ total optically active stereoisomers',
    unit: 'Stereoisomers',
    keyTakeaway: 'When all 6 ligands in an octahedron are distinct, ZERO achiral isomers exist!',
  },
  {
    id: 'test-11',
    title: 'Identify Unknown Metal Ion from Spin-Only Magnetic Moment',
    module: '5 • VBT & CFT',
    given: 'A homoleptic $3d$ aqua ion $[\\mathrm{M(H_2O)_6}]^{2+}$ exhibits $\\mu_{\\text{spin}} = 4.90\\text{ BM}$. Identify $n$ and the likely $M^{2+}$ ion.',
    formula: String.raw`\mu = \sqrt{n(n+2)} = 4.90 \implies n(n+2) = 24`,
    calculation: String.raw`n^2 + 2n - 24 = 0 \implies (n+6)(n-4) = 0 \implies n = 4\text{ unpaired }e^-`,
    result: '$n=4 \\implies d^4$ ($\\mathrm{Cr^{2+}}$) or HS $d^6$ ($\\mathrm{Fe^{2+}}$)',
    unit: 'Unpaired $e^-$',
    keyTakeaway: 'Both high-spin $d^4$ and high-spin $d^6$ carry $4$ unpaired electrons ($\\sqrt{24} \\approx 4.90\\text{ BM}$)!',
  },
  {
    id: 'test-12',
    title: 'Octahedral CFSE of [Mn(H2O)6]2+, [Fe(CN)6]4- & [Co(NH3)6]3+',
    module: '5 • VBT & CFT',
    given: '$d^5$ HS ($\\mathrm{H_2O}$), $d^6$ LS ($\\mathrm{CN^-}$), and $d^6$ LS ($\\mathrm{NH_3}$ on $\\mathrm{Co^{3+}}$).',
    formula: String.raw`\mathrm{CFSE} = (-0.4\,n_{t_{2g}} + 0.6\,n_{e_g})\Delta_o + mP`,
    calculation: String.raw`[\mathrm{Mn(H_2O)_6}]^{2+}\!: (-1.2+1.2)\Delta_o = 0; \qquad [\mathrm{Fe(CN)_6}]^{4-},\;[\mathrm{Co(NH_3)_6}]^{3+}\!: -2.4\Delta_o + 2P`,
    result: '$0$ and $-2.4\\Delta_o + 2P$ ($-24\\,Dq + 2P$)',
    unit: '$\\Delta_o, P$',
    keyTakeaway: 'Extra pairing penalty in LS $d^6$ is strictly $+2P$, not $+3P$.',
  },
  {
    id: 'test-13',
    title: 'High-Spin vs Low-Spin Energetic Preference Using Δ_o & P',
    module: '5 • VBT & CFT',
    given: 'For $[\\mathrm{Fe(H_2O)_6}]^{2+}$, $\\Delta_o = 10\\,400\\text{ cm}^{-1}$ and $P = 17\\,600\\text{ cm}^{-1}$. Determine ground spin state and stability gap.',
    formula: String.raw`\Delta\mathrm{CFSE} = \mathrm{CFSE}_{\text{LS}} - \mathrm{CFSE}_{\text{HS}} = (-2.4\Delta_o + 2P) - (-0.4\Delta_o) = 2(P - \Delta_o)`,
    calculation: String.raw`\Delta_o < P \implies \mathrm{HS}\;(t_{2g}^4 e_g^2);\qquad 2(17600 - 10400) = +14\,400\text{ cm}^{-1}\text{ destabilisation for LS}`,
    result: 'High-Spin ($4$ unpaired $e^-$, favored by $14\\,400\\text{ cm}^{-1}$)',
    unit: '$\\mathrm{cm}^{-1}$',
    keyTakeaway: 'When $\\Delta_o < P$ in $d^6$, High-Spin wins by $2(P - \\Delta_o)$!',
  },
  {
    id: 'test-14',
    title: 'Convert Octahedral Δ_o to Tetrahedral CFSE for [CoCl4]2-',
    module: '5 • VBT & CFT',
    given: 'If $\\Delta_o$ for a hypothetical $[\\mathrm{CoCl_6}]^{4-}$ ($d^7$) is $18\\,000\\text{ cm}^{-1}$, compute $\\Delta_t$ and total tetrahedral CFSE for $[\\mathrm{CoCl_4}]^{2-}$.',
    formula: String.raw`\Delta_t = \frac{4}{9}\Delta_o \qquad \mathrm{CFSE}_{\text{tet}}(d^7) = (-0.6(4) + 0.4(3))\Delta_t = -1.2\,\Delta_t`,
    calculation: String.raw`\Delta_t = \frac{4}{9}(18000) = 8000\text{ cm}^{-1} \implies \mathrm{CFSE}_{\text{tet}} = -1.2(8000) = -9600\text{ cm}^{-1}`,
    result: '$\\Delta_t = 8\\,000\\text{ cm}^{-1}$, $\\mathrm{CFSE} = -9\\,600\\text{ cm}^{-1}$ ($-\\frac{8}{15}\\Delta_o$)',
    unit: '$\\mathrm{cm}^{-1}$',
    keyTakeaway: 'Remember $e$ lies below $t_2$ in $T_d$, giving $d^7$ ($e^4 t_2^3$) its maximum possible magnitude $-1.2\\Delta_t$.',
  },
  {
    id: 'test-15',
    title: 'Compute Molar Splitting Energy Δ_o from Absorption Wavelength',
    module: '5 • VBT & CFT',
    given: '$[\\mathrm{Ti(H_2O)_6}]^{3+}$ absorbs strongly at $\\lambda_{\\max} = 498\\text{ nm}$ ($h = 6.626\\times 10^{-34}\\text{ J s}$, $c=3\\times 10^8\\text{ m s}^{-1}$, $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$).',
    formula: String.raw`\Delta_o = \frac{N_A\,h\,c}{\lambda_{\max}} \approx \frac{119\,626}{\lambda\,(\text{nm})}\;\mathrm{kJ\,mol^{-1}}`,
    calculation: String.raw`\Delta_o = \frac{6.022\times 10^{23} \times 6.626\times 10^{-34} \times 3\times 10^8}{498\times 10^{-9}} \approx 240.4\times 10^3\text{ J mol}^{-1} \approx 240\text{ kJ mol}^{-1}`,
    result: '$\\Delta_o \\approx 240\\text{ kJ mol}^{-1}$ (or $\\bar{\\nu} = 1/\\lambda \\approx 20\\,080\\text{ cm}^{-1}$)',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Handy shortcut: $120\\,000 / \\lambda(\\text{nm})$ estimates $\\Delta_o$ in $\\mathrm{kJ\\,mol^{-1}}$ to within 0.3%!',
  },
  {
    id: 'test-16',
    title: 'Compute EAN of [Fe(CN)6]4-, [Cr(NH3)6]3+ & Pt(NH3)2Cl2',
    module: '6 • Metal Carbonyls',
    given: 'Atomic numbers $\\mathrm{Fe}=26, \\mathrm{Cr}=24, \\mathrm{Pt}=78$.',
    formula: String.raw`\mathrm{EAN} = Z - \mathrm{Ox}(M) + 2 \times \mathrm{CN}`,
    calculation: String.raw`\mathrm{Fe^{2+}}: 26-2+12=36\;(\mathrm{Kr}); \quad \mathrm{Cr^{3+}}: 24-3+12=33; \quad \mathrm{Pt^{2+}}: 78-2+8=84`,
    result: '$36$, $33$, and $84$',
    unit: 'Electrons',
    keyTakeaway: 'Whereas metal carbonyls obey $\\mathrm{EAN}=36/54/86$ strictly, Werner complexes like $[\\mathrm{Cr(NH_3)_6}]^{3+}$ ($33$) and square-planar $\\mathrm{Pt(II)}$ ($16e^-$ / $\\mathrm{EAN}=84$) frequently differ!',
  },
  {
    id: 'test-17',
    title: 'Metal–Metal Bond Count in Co4(CO)12 & Ir4(CO)12 Clusters',
    module: '6 • Metal Carbonyls',
    given: 'Group 9 tetranuclear carbonyls ($9$ valence $e^-$ per $\\mathrm{Co}$ or $\\mathrm{Ir}$, $12$ $\\mathrm{CO}$ ligands).',
    formula: String.raw`n_{M\text{-}M} = \frac{18k - N_{\text{val}}}{2} \qquad (k = 4,\; N_{\text{val}} = 4(9) + 12(2) = 60)`,
    calculation: String.raw`n_{M\text{-}M} = \frac{18(4) - 60}{2} = \frac{72 - 60}{2} = 6\;\mathrm{M\text{-}M\text{ bonds}}`,
    result: '$6$ $M$–$M$ single bonds (regular tetrahedron)',
    unit: 'Bonds',
    keyTakeaway: 'Bridging $\\mathrm{CO}$ presence ($3$ in $\\mathrm{Co_4(CO)_{12}}$ vs $0$ in $\\mathrm{Ir_4(CO)_{12}}$) never changes the total number of $M$–$M$ bonds ($6$)!',
  },
  {
    id: 'test-18',
    title: 'Compare ν_CO & C–O Bond Length in Isoelectronic Carbonyls',
    module: '6 • Metal Carbonyls',
    given: 'Equi-electronic tetrahedral species $[\\mathrm{Fe(CO)_4}]^{2-}$, $[\\mathrm{Co(CO)_4}]^-$, and $\\mathrm{Ni(CO)_4}$ plus free $\\mathrm{CO}$.',
    formula: String.raw`\text{Anionic charge } \uparrow \;\implies\; M(d_\pi) \to \mathrm{CO}(\pi^*) \uparrow \;\implies\; \nu_{\mathrm{CO}} \downarrow\;\text{and}\;\mathrm{B.L.(C-O)} \uparrow`,
    calculation: String.raw`\text{Charge order: }-2,\;-1,\;0 \;\implies\; \nu_{\mathrm{CO}}: [\mathrm{Fe(CO)_4}]^{2-}\,(1790) < [\mathrm{Co(CO)_4}]^-\,(1890) < \mathrm{Ni(CO)_4}\,(2057) < \mathrm{CO}\,(2143\text{ cm}^{-1})`,
    result: '$\\mathrm{C-O}$ Bond Length: $\\mathrm{CO} < \\mathrm{Ni(CO)_4} < [\\mathrm{Co(CO)_4}]^- < [\\mathrm{Fe(CO)_4}]^{2-}$',
    unit: 'Order',
    keyTakeaway: '$\\mathrm{B.L.(C-O)}$ and $\\nu_{\\mathrm{CO}}$ ALWAYS run strictly opposite to one another.',
  },
  {
    id: 'test-19',
    title: 'Temporary & Total Water Hardness in ppm CaCO3 via EDTA',
    module: '7 • Applications',
    given: '$50\\text{ mL}$ hard water consumes $15\\text{ mL}$ of $0.01\\text{ M }\\mathrm{Na_2H_2EDTA}$ at $\\mathrm{pH\\,10}$ ($M_{\\mathrm{CaCO_3}} = 100\\text{ g mol}^{-1}$).',
    formula: String.raw`\text{Hardness (ppm }\mathrm{CaCO_3}\text{)} = \frac{M_{\mathrm{EDTA}}\,V_{\mathrm{EDTA}}\times 100}{V_{\text{water}}}\times 10^3`,
    calculation: String.raw`\frac{0.01 \times 15 \times 100}{50} \times 10^3 = 0.30 \times 10^3 = 300\text{ ppm}`,
    result: '$300\\text{ ppm}$ (as $\\mathrm{CaCO_3}$ equivalents)',
    unit: 'ppm',
    keyTakeaway: 'Because $\\mathrm{EDTA^{4-}}$ complexes BOTH $\\mathrm{Ca^{2+}}$ and $\\mathrm{Mg^{2+}}$ cleanly in exact $1:1$ molar ratio, total millimoles of hardness equal $M_{\\mathrm{EDTA}} V_{\\mathrm{EDTA}}$.',
  },
  {
    id: 'test-20',
    title: 'AgBr Fixing Stoichiometry & Ni(DMG)2 Gravimetric Yield',
    module: '7 • Applications',
    given: '$0.02\\text{ mol AgBr}$ dissolved in $\\mathrm{Na_2S_2O_3}$, and $0.02\\text{ mol }\\mathrm{Ni^{2+}}$ precipitated with excess DMG.',
    formula: String.raw`\mathrm{AgBr} + 2\,\mathrm{S_2O_3^{2-}} \to [\mathrm{Ag(S_2O_3)_2}]^{3-} + \mathrm{Br^-} \quad|\quad \mathrm{Ni^{2+}} + 2\,\mathrm{DMG} \to [\mathrm{Ni(DMG)_2}] + 2\,\mathrm{H^+}`,
    calculation: String.raw`n_{\mathrm{S_2O_3^{2-}}} = 2(0.02) = 0.04\text{ mol};\qquad m_{[\mathrm{Ni(DMG)_2}]} = 0.02 \times 288.7 = 5.774\text{ g}`,
    result: '$0.04\\text{ mol}$ $\\mathrm{Na_2S_2O_3}$ consumed; $5.774\\text{ g}$ scarlet $[\\mathrm{Ni(DMG)_2}]$ formed',
    unit: 'mol / g',
    keyTakeaway: 'Both analytical complexes require a strict $1:2$ metal-to-ligand stoichiometric ratio!',
  },
];
