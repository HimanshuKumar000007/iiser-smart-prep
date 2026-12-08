// =======================================================================
// IISER SmartPrep — Chapter 04: Chemical Bonding & Molecular Structure
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Chapter 04 • IISER IAT 2026 Core Syllabus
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
    title: 'Kössel–Lewis Approach & Resonance',
    shortTitle: 'Kössel–Lewis',
    cardCount: 5,
    icon: 'GitCommitHorizontal',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Ionic or Electrovalent Bond',
    shortTitle: 'Ionic & Lattice',
    cardCount: 5,
    icon: 'Layers',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Bond Parameters & Dipole Moment',
    shortTitle: 'Parameters & Dipole',
    cardCount: 6,
    icon: 'Compass',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'VSEPR Theory & 3D Shapes',
    shortTitle: 'VSEPR Theory',
    cardCount: 5,
    icon: 'Shapes',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Valence Bond Theory (VBT)',
    shortTitle: 'Valence Bond',
    cardCount: 4,
    icon: 'Link2',
    accent: 'cyan',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Hybridisation & Structural Anomalies',
    shortTitle: 'Hybridisation',
    cardCount: 6,
    icon: 'Sparkles',
    accent: 'rose',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Molecular Orbital Theory (LCAO)',
    shortTitle: 'MO Theory',
    cardCount: 4,
    icon: 'Atom',
    accent: 'indigo',
  },
  {
    id: 'm08',
    number: 8,
    title: 'Bonding in Homonuclear Diatomics',
    shortTitle: 'Diatomics & CO',
    cardCount: 4,
    icon: 'Orbit',
    accent: 'emerald',
  },
  {
    id: 'm09',
    number: 9,
    title: 'Hydrogen Bonding & Anomalies',
    shortTitle: 'Hydrogen Bonding',
    cardCount: 4,
    icon: 'Droplets',
    accent: 'amber',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 01: KOSSEL-LEWIS APPROACH & RESONANCE
  // =====================================================================
  {
    id: 'f-01',
    chapterId: 4,
    moduleId: 1,
    category: 'Kössel–Lewis Approach & Resonance',
    title: 'Total Valence Electron Count & Lewis Bond Inventory',
    latex: String.raw`T = \sum_{i} n_i\,V_i - q_{\text{net}}, \qquad B_{\text{pairs}} = \frac{T}{2}, \qquad \mathrm{DBE} = C + 1 - \frac{H + X - N}{2}`,
    description:
      'Sums main-group valence electrons across every constituent atom, adjusting for ionic net charge (subtract for cations, add for anions), before allocating σ bonds, terminal octets, and multiple bonds.',
    variables: [
      { symbol: 'T', meaning: 'Total available valence electrons in molecule or polyatomic ion', unit: 'Electrons' },
      { symbol: 'V_i', meaning: 'Main-group valence electrons (Group 1->1 ... Group 18->8; He->2)', unit: 'Electrons' },
      { symbol: String.raw`q_{\text{net}}`, meaning: 'Signed net charge (+1 for cation reduces T; -2 for anion adds 2)', unit: 'e' },
    ],
    validity: [
      'Main-group Lewis construction works reliably for s- and p-block covalent molecules & oxoanions; transition complexes follow 18-electron / ligand-field rules.',
    ],
    examApplication:
      'Rapidly assembling correct Lewis skeletons for ClO4-, NO2+, SCN-, N3-, and CO without leaving missing or excess electrons.',
    iiserTips:
      'For polyatomic ions like CO3^2-: compute T = 4 + 3(6) - (-2) = 24 e- immediately. Remember negative charge INCREASES electrons!',
    commonTrap:
      'Forgetting to add anion magnitude (+2 for SO4^2-) or accidentally subtracting it when summing valence electrons.',
    crossRefs: ['Module 1', 'Formula 2', 'Benchmark test-01'],
    isHighYield: true,
  },
  {
    id: 'f-02',
    chapterId: 4,
    moduleId: 1,
    category: 'Kössel–Lewis Approach & Resonance',
    title: 'Formal Charge (FC) Equation & Dominance Hierarchy',
    latex: String.raw`FC = V - L - \frac{B}{2}, \qquad \sum_{\text{all atoms}} FC_i = q_{\text{net}}`,
    description:
      'Measures apparent charge on a bonded atom assuming 50–50 homolytic covalent sharing of bonding electrons. Among competing Lewis resonance structures, nature favors minimal |FC| magnitudes with negative FC placed strictly on the most electronegative atom.',
    variables: [
      { symbol: 'V', meaning: 'Free-atom valence electrons', unit: 'Electrons' },
      { symbol: 'L', meaning: 'Non-bonding (lone-pair + radical) electrons on that atom', unit: 'Electrons' },
      { symbol: 'B', meaning: 'Total shared bonding electrons (2 per bond line) around that atom', unit: 'Electrons' },
    ],
    validity: [
      'Sum of individual formal charges ALWAYS equals total ionic charge q_net.',
      'Period 2 atoms (C, N, O, F) NEVER violate the 8-electron ceiling just to make FC = 0 (e.g., N stays FC = +1 in NO3- and HNO3!).',
    ],
    examApplication:
      'Selecting the major contributor among SCN-, NCO-, N2O, and O=C=O vs +O≡C-O-, or computing FC on each atom of O3 (-1, +1, 0).',
    iiserTips:
      'Shortcut: FC = (Group Valence) - (dots) - (sticks)! In N≡N+-O-, middle N has 0 dots + 4 sticks -> 5 - 4 = +1; terminal O has 6 dots + 1 stick -> 6 - 7 = -1!',
    commonTrap:
      'Subtracting LONE PAIRS (e.g. 3 pairs) instead of non-bonding ELECTRONS (6 dots), OR confusing Formal Charge with Oxidation State (in NH4+, N FC = +1 while N O.S. = -3!).',
    crossRefs: ['Module 1', 'Formula 3', 'Table T01', 'Benchmark test-01'],
    isHighYield: true,
  },
  {
    id: 'f-03',
    chapterId: 4,
    moduleId: 1,
    category: 'Kössel–Lewis Approach & Resonance',
    title: 'Octet Rule Limits: Incomplete, Odd-Electron & Expanded Shells',
    latex: String.raw`N_{\text{val}}(\text{Period 2}) \le 8 \; (\text{strict}), \qquad \text{Odd-}e^-:\; \mathrm{NO}\,(11),\;\mathrm{NO_2}\,(17),\;\mathrm{ClO_2}\,(19), \qquad \text{Expanded } (nd):\; \mathrm{PF_5}\,(10),\;\mathrm{SF_6}\,(12)`,
    description:
      'Classifies systematic exceptions to Kossel–Lewis octet satisfaction: hypovalent electron-deficient Lewis acids (< 8e-), paramagnetic free radicals (odd T), and hypervalent Period 3+ compounds (> 8e-) stabilized cleanly by 3d / ionic-resonance models.',
    variables: [
      { symbol: '8', meaning: 'ns2 np6 closed valence limit binding strictly to Period 2 (Li–F)', unit: 'Electrons' },
      { symbol: '10 / 12 / 14', meaning: 'Hypervalent central electron counts in PF5, SF6 / H2SO4, IF7', unit: 'Electrons' },
    ],
    validity: [
      'Incomplete octets (<8): BeCl2(g) (4), BF3 (6), AlCl3(g) (6), B2H6. They dimerize or react as strong Lewis acids.',
      'Odd-electron species are paramagnetic and dimerize at low temperature: 2 NO2 <-> N2O4 (diamagnetic); NO forms weak N2O2 dimer in solid state.',
    ],
    examApplication:
      'Identifying electron-deficient vs expanded-octet vs odd-electron molecules in 4-option IAT match-the-following questions.',
    iiserTips:
      'Check total valence T parity immediately: ANY species with odd T (NO = 5+6 = 11; NO2 = 5+12 = 17; ClO2 = 7+12 = 19) MUST be paramagnetic with an incomplete octet!',
    commonTrap:
      'Writing 10 electrons around Sulfur in H2SO4 or SF6 is allowed (Period 3), whereas writing 10 electrons around N in HNO3 (5 bonds!) is FORBIDDEN!',
    crossRefs: ['Module 1', 'Formula 4', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-04',
    chapterId: 4,
    moduleId: 1,
    category: 'Kössel–Lewis Approach & Resonance',
    title: '$p\\pi\\text{–}p\\pi$ & $p\\pi\\text{–}d\\pi$ Back-Bonding (Lewis Acidity & Planarity)',
    latex: String.raw`\text{Lewis Acidity: } \mathrm{BI_3 > BBr_3 > BCl_3 > BF_3}, \qquad \mathrm{N(SiH_3)_3}\; (sp^2\text{ planar}) \;\text{vs}\; \mathrm{N(CH_3)_3}\; (sp^3\text{ pyramidal})`,
    description:
      'When a filled donor p-lone pair sits adjacent to a vacant valence orbital on a small central atom (2p on B, or empty 3d on Si), internal intramolecular π donation raises bond order, shrinks bond length, flattens geometry, and suppresses external Lewis acidity.',
    variables: [
      { symbol: String.raw`2p\text{–}2p`, meaning: 'Optimal orbital size match between F (2p) and B (2p) maximizing BF3 stabilization', unit: 'Back-bond' },
      { symbol: String.raw`2p\text{–}3d`, meaning: 'N lone pair donates into vacant 3d of Silicon (impossible in Carbon N(CH3)3!)', unit: 'Back-bond' },
    ],
    validity: [
      'Boron trihalide B–X partial π-character: B–F > B–Cl > B–Br > B–I -> hence BF3 has LEAST vacant orbital demand and is the WEAKEST Lewis acid!',
      'Makes trisilylamine N(SiH3)3 planar (~120° Si–N–Si) and weakly basic compared to pyramidal basic trimethylamine N(CH3)3!',
    ],
    examApplication:
      'Classic IAT conceptual shockers: BI3 > BBr3 > BCl3 > BF3 Lewis acidity order, and why N(SiH3)3 is trigonal planar & poor Lewis base.',
    iiserTips:
      'Smaller 2p F makes the STRONGEST internal plug into B (2p–2p), making BF3 the most internally satisfied (weakest acid against external NH3)! Conversely big 5p I scarcely overlaps 2p B, leaving BI3 hungry (strongest Lewis acid)!',
    commonTrap:
      'Ranking BF3 > BCl3 > BBr3 > BI3 by Fluorine inductive electronegativity alone while ignoring 2pπ–2pπ back-donation!',
    crossRefs: ['Module 1', 'Formula 3', 'Formula 30', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-05',
    chapterId: 4,
    moduleId: 1,
    category: 'Kössel–Lewis Approach & Resonance',
    title: 'Resonance Hybrid Energy & Equivalent Fractional Bond Order',
    latex: String.raw`\mathrm{BO}_{\text{res}} = \frac{\text{Total covalent bonds between equivalent ligands}}{\text{Number of equivalent }\sigma\text{-links}}, \qquad RE = E_{\text{most stable canonical}} - E_{\text{hybrid}} > 0`,
    description:
      'Whenever multiple fixed-nuclei Lewis canonicals differ solely in π/non-bonding electron distribution, the true quantum state is a single lower-energy resonance hybrid with equalized intermediate bond lengths and fractional bond order.',
    variables: [
      { symbol: String.raw`\mathrm{BO}_{\text{res}}`, meaning: 'Average bond order across symmetry-equivalent bonds', unit: 'Dimensionless' },
      { symbol: 'RE', meaning: 'Resonance stabilization energy (always lowers true hybrid energy)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Equivalent BO benchmarks: Benzene = 1.50 (3/2), O3 = 1.50 (3/2), NO2- = 1.50, CO3^2- = 1.33 (4/3), NO3- = 1.33, PO4^3- = 1.25 (5/4), SO4^2- = 1.50 (6/4), ClO4- = 1.75 (7/4)!',
      'Nuclei NEVER shift positions during resonance (shifting H+ is tautomerism, an equilibrium between real isomers; canonical forms are hypothetical)!',
    ],
    examApplication:
      'Ordering C–O or S–O / Cl–O bond lengths via fractional bond order: CO (3.0) < CO2 (2.0) < HCOO- (1.5) < CO3^2- (1.33) < CH3OH (1.0), or ClO4- < ClO3- < ClO2- < ClO-!',
    iiserTips:
      'In oxoanions XO_n^m-: BO = 1 + (outer double bonds / n)! Quick shortcut for Period 3 oxoanions: ClO4- has Cl=O × 3 + 1 Cl–O- -> 7/4 = 1.75! Higher BO = SHORTER and STRONGER bond!',
    commonTrap:
      'Assuming CO3^2- contains one shorter C=O bond and two longer C–O bonds, or calling resonance structures rapidly interconverting equilibrating species!',
    crossRefs: ['Module 1', 'Formula 2', 'Formula 11', 'Benchmark test-01'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 02: IONIC OR ELECTROVALENT BOND
  // =====================================================================
  {
    id: 'f-06',
    chapterId: 4,
    moduleId: 2,
    category: 'Ionic or Electrovalent Bond',
    title: 'Born–Haber Cycle & Standard Lattice Enthalpy Closure',
    latex: String.raw`\Delta_f H^\circ(\mathrm{M}_a\mathrm{X}_b) = a\,\Delta_{\text{sub}}H + a\sum \mathrm{IE} + \frac{b}{2}\,\Delta_{\text{diss}}H(\mathrm{X}_2) + b\sum \Delta_{eg}H + U_{\text{form}}, \qquad \Delta_{\text{lattice}}H = -U_{\text{form}} > 0`,
    description:
      'Applies Hess’s Law around an ionic crystal formation cycle, proving that strongly exothermic 3D electrostatic lattice assembly U_form (< 0) compensates endothermic atomization, ionization, and positive Δ_egH2 steps.',
    variables: [
      { symbol: String.raw`\Delta_{\text{sub}}H`, meaning: 'Standard sublimation enthalpy of solid metal M(s) -> M(g)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{diss}}H`, meaning: 'Bond dissociation enthalpy of diatomic halogen/oxygen X2(g)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{lattice}}H`, meaning: 'NCERT crystal dissociation enthalpy (MX(s) -> M+(g)+X-(g), positive!)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'WATCH STOICHIOMETRY: For MX2 (MgCl2), divide BDE(Cl2) by 1 (i.e. 2 × 1/2 = 1 mol Cl2) and use TWO Δ_egH1(Cl) + (IE1 + IE2) of Mg!',
      'Watch NCERT sign convention: NCERT defines "Lattice Enthalpy" Δ_latticeH° as ENDOTHERMIC (+788 kJ/mol for NaCl dissociation), whereas crystal assembly U_form is -788 kJ/mol!',
    ],
    examApplication:
      'Calculating U_lattice or unknown Δ_egH(X) from a 5-step thermochemical Born–Haber dataset (especially for NaCl, MgCl2, MgO, CaF2).',
    iiserTips:
      'Always draw the Hess check: Δ_fH° = (all gas-atomization/ionization/affinity terms) + U_form! Make sure every halogen stoichiometric factor multiplies BOTH ½BDE and Δ_egH!',
    commonTrap:
      'Leaving ½ BDE(Cl2) instead of full 1 × BDE(Cl2) in MgCl2, or mixing up lattice FORMATION (<0) with lattice DISSOCIATION (>0)!',
    crossRefs: ['Module 2', 'Formula 7', 'Benchmark test-02', 'Benchmark test-03'],
    isHighYield: true,
  },
  {
    id: 'f-07',
    chapterId: 4,
    moduleId: 2,
    category: 'Ionic or Electrovalent Bond',
    title: 'Born–Landé Electrostatic Lattice Energy & Charge–Distance Law',
    latex: String.raw`U_{\text{Born–Landé}} = -\frac{N_A\,A\,|z_+ z_-|\,e^2}{4\pi\varepsilon_0\,r_0}\left(1 - \frac{1}{n_B}\right), \qquad |\Delta_{\text{lattice}}H| \propto \frac{|z_+ z_-|}{r_+ + r_-}`,
    description:
      'Electrostatic potential energy of a 3D periodic ionic lattice adjusted by Madelung geometry constant A and Born short-range electron-cloud repulsion exponent n_B. Charge product |z+ z-| dominates first, followed by inverse interionic separation r0 = r+ + r-.',
    variables: [
      { symbol: 'z_+, z_-', meaning: 'Integer cation and anion charges (e.g. +1/-1 NaCl vs +2/-2 MgO = 4x jump!)', unit: 'e' },
      { symbol: 'r_0', meaning: 'Equilibrium interionic center-to-center distance r+ + r-', unit: String.raw`\mathrm{m} / \mathrm{pm}` },
      { symbol: 'A, n_B', meaning: 'Madelung constant (1.748 NaCl) and Born repulsion exponent (5 He, 7 Ne, 9 Ar)', unit: 'Dimless' },
    ],
    validity: [
      'Classic ranking hierarchy: MgO (+2/-2, ~3800) >> NaF (+1/-1, ~910) > NaCl (788) > NaBr (747) > NaI (704 kJ/mol).',
      'Explains thermal hardness & melting point among purely ionic solids (MgO m.p. 2852 °C vs NaF 993 °C vs CsI 621 °C).',
    ],
    examApplication:
      'Comparing lattice energy magnitudes across NaCl/MgO/AlN/CsI or calculating percentage change when r0 or charges vary.',
    iiserTips:
      'Charge product (|z+ z-|) beats size almost every time: MgO (q=4) > NaF (q=1) by ~4x, and LiF (r0 tiny) beats CsI among equal-charge alkali halides!',
    commonTrap:
      'Ordering CsI > NaF in lattice energy or thinking Al2O3 lattice is weaker than Na2O.',
    crossRefs: ['Module 2', 'Formula 6', 'Formula 8', 'Benchmark test-04', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-08',
    chapterId: 4,
    moduleId: 2,
    category: 'Ionic or Electrovalent Bond',
    title: "Fajans' Polarization Rules & Covalent Character in Ionic Solids",
    latex: String.raw`\text{Polarizing Power } \phi = \frac{q_+}{r_+}, \qquad \text{Polarizability} \propto V_{\text{anion}} \propto r_-^3 \;\; (\mathrm{I^- > Br^- > Cl^- > F^-})`,
    description:
      'No real bond is 100% ionic. Small, highly charged cations (especially those with poorly shielding (n-1)d10 pseudo-noble gas cores like Cu+, Ag+, Zn2+) pull electron density out of large, soft anions, introducing directional covalent character.',
    variables: [
      { symbol: String.raw`\phi`, meaning: 'Cation polarizing power (high for Be2+, Li+, Al3+, Sn4+, Hg2+)', unit: String.raw`e\,\mathrm{pm^{-1}}` },
      { symbol: String.raw`d^{10}\text{ Core}`, meaning: 'Pseudo-noble gas 18e- shell (Cu+, Ag+, Au+, Zn2+, Cd2+) that screens poorly -> stronger polarization!', unit: 'Core' },
    ],
    validity: [
      'Covalent character boosts -> LOWER melting point (LiCl 605 < NaCl 801 °C; FeCl3 < FeCl2; SnCl4 liquid < SnCl2 solid; AlCl3 sublimes 180 °C!).',
      'Covalent polarization deepens halide colour (AgF colourless -> AgCl white -> AgBr pale yellow -> AgI yellow; HgCl2 white -> HgI2 scarlet) via lower HOMO–LUMO charge-transfer gap!',
      'Lower carbonate thermal stability: BeCO3 (unstable <100 °C) < MgCO3 < CaCO3 < SrCO3 < BaCO3 (~1360 °C)!',
    ],
    examApplication:
      'Ranking melting points (NaCl > MgCl2 > AlCl3), silver halide colours & water solubilities, CuCl vs NaCl covalency, and Group 2 carbonate decomposition T.',
    iiserTips:
      'Four triggers of covalent character in ionic solids: (1) Small cation (Li+ > Cs+), (2) Large anion (I- > F-), (3) High charge (Sn4+ > Sn2+), (4) d10 pseudo-noble core (CuCl > NaCl)!',
    commonTrap:
      'Predicting AlCl3 melts higher than NaCl because Al3+ has +3 charge — actually AlCl3 polarizes into covalent Al2Cl6 dimers (m.p. 192 °C vs NaCl 801 °C)!',
    crossRefs: ['Module 2', 'Formula 7', 'Formula 9', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-09',
    chapterId: 4,
    moduleId: 2,
    category: 'Ionic or Electrovalent Bond',
    title: 'Thermodynamic Solubility Rule ($\\Delta_{\\text{sol}}H = \\Delta_{\\text{lattice}}H + \\Delta_{\\text{hyd}}H$)',
    latex: String.raw`\Delta_{\text{sol}}H^\circ = U_{\text{lattice}}\,(>0) + \Delta_{\text{hyd}}H^\circ\,(<0), \qquad |\Delta_{\text{hyd}}H| > U_{\text{lattice}} \implies \text{Soluble}`,
    description:
      'Dissolution pits endothermic crystal lattice cleavage against exothermic ion hydration. Because lattice energy varies as 1/(r+ + r-) while hydration varies as (1/r+ + 1/r-), extreme cation–anion size MISMATCH favors solubility while matching large/large or tiny/tiny radii precipitates.',
    variables: [
      { symbol: String.raw`U_{\text{lattice}}`, meaning: 'Lattice dissociation cost (>0)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\Delta_{\text{hyd}}H`, meaning: 'Sum of cation & anion hydration enthalpy released (<0)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Large anion (SO4^2-, CO3^2-, CrO4^2-): r_anion dominates U_lattice so descending Group 2 shrinks |Δ_hydH| faster than U -> Solubility DECREASES down group: BeSO4 > MgSO4 > CaSO4 > SrSO4 > BaSO4!',
      'Small anion (OH-, F-): descending Group 2 weakens U_lattice rapidly while anion hydration remains strong -> Solubility INCREASES down group: Be(OH)2 < Mg(OH)2 < Ca(OH)2 < Ba(OH)2, and LiF < CsF!',
    ],
    examApplication:
      'Contrasting Group 2 Sulfate vs Hydroxide solubility trends, and explaining why AgF dissolves freely in H2O while AgI / LiF stays practically insoluble.',
    iiserTips:
      'Golden Rule of Size Matching: "Similar sizes stick tightly together -> LESS soluble!" Tiny Li+ + tiny F- (LiF insoluble), Giant Ba2+ + giant SO4^2- (BaSO4 insoluble); Mismatched Li+ + big I- or Cs+ + tiny F- or tiny Be2+ + big SO4^2- dissolve readily!',
    commonTrap:
      'Claiming both Group 2 sulfates and hydroxides decrease in solubility down the group, OR ignoring covalent Fajans insolubility in AgCl/AgBr/AgI.',
    crossRefs: ['Module 2', 'Formula 7', 'Formula 8', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-10',
    chapterId: 4,
    moduleId: 2,
    category: 'Ionic or Electrovalent Bond',
    title: 'Lattice-Driven Solid Self-Ionization & Ionic Bridges ($\\mathrm{PCl}_5, \\mathrm{N}_2\\mathrm{O}_5$)',
    latex: String.raw`2\,\mathrm{PCl_5}(s) \longrightarrow [\mathrm{PCl_4}]^+(sp^3) + [\mathrm{PCl_6}]^-(sp^3 d^2), \qquad \mathrm{N_2O_5}(s) \longrightarrow [\mathrm{NO_2}]^+(sp) + [\mathrm{NO_3}]^-(sp^2)`,
    description:
      'Many molecular covalent halides and oxides auto-ionize in the crystalline solid state because forming symmetric tetrahedral/octahedral or linear/planar ion pairs unlocks huge favorable Madelung lattice energy.',
    variables: [
      { symbol: String.raw`\mathrm{PBr_5}(s)`, meaning: 'Forms [PBr4]+ Br- instead of [PBr6]- (6 Br- too bulky around P!)', unit: 'Ionic Solid' },
      { symbol: String.raw`\mathrm{XeF_6}(s)`, meaning: 'Forms bridged [XeF5]+ F- chains/tetramers', unit: 'Ionic Solid' },
    ],
    validity: [
      'Solid PCl5 = [PCl4]+ (Td, sp3) [PCl6]- (Oh, sp3d2); Solid PBr5 = [PBr4]+ Br-; Solid I2Cl6(l) conductively self-ionizes into [ICl2]+ (bent) + [ICl4]- (sq planar); Solid N2O4 -> NO+ NO3-.',
    ],
    examApplication:
      'Tricky IAT question asking hybridization of Phosphorus in SOLID PCl5 (sp3 AND sp3d2 — NEVER sp3d!), or Boron in BeCl2(s) (sp3 3c-4e polymer!).',
    iiserTips:
      'Read state tags "(g)" vs "(s)" ruthlessly! PCl5(g) = sp3d (TBP); PCl5(s) = sp3 + sp3d2! BeCl2(g) = sp (linear); BeCl2(s) = sp3 polymeric chain!',
    commonTrap:
      'Writing sp3d for solid PCl5 or predicting [PBr6]- exists in solid PBr5!',
    crossRefs: ['Module 2', 'Formula 31', 'Table T05'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 03: BOND PARAMETERS & DIPOLE MOMENT
  // =====================================================================
  {
    id: 'f-11',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: 'Bond Order Scaling & Reaction Enthalpy from Bond Energies',
    latex: String.raw`\mathrm{BO}\uparrow \;\implies\; \text{BE}\uparrow,\;\; r_{\text{bond}}\downarrow, \qquad \Delta_r H^\circ(g) \approx \sum BE(\text{bonds broken}) - \sum BE(\text{bonds formed})`,
    description:
      'Bond length equals equilibrium internuclear separation (summing covalent/ionic radii minus Δχ contraction), while average bond enthalpy quantifies gas-phase homolytic cleavage cost. Summing broken minus formed gas bond enthalpies estimates Δ_rH° cleanly.',
    variables: [
      { symbol: 'BE', meaning: 'Average gas-phase bond dissociation enthalpy (> 0)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`r_{\text{bond}}`, meaning: 'Equilibrium bond distance (C–C 154 pm > C=C 134 pm > C≡C 120 pm)', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Strictly requires ALL reactants and products to be ideal gases! Liquid H2O formation requires subtracting Δ_vapH(H2O) too.',
      'Opposite sign convention from Enthalpies of Formation (where Δ_rH = ΣΔ_fH(prod) - ΣΔ_fH(react))!',
    ],
    examApplication:
      'Computing reaction Δ_rH° from a table of C–H, C=O, O=O, O–H bond enthalpies, or ranking C–C / C–N / N–O bond lengths via bond order.',
    iiserTips:
      'Memory lock for Bond Enthalpy signs: Breaking bonds ALWAYS absorbs (+) energy; Making bonds ALWAYS releases (-) energy -> Reactants minus Products!',
    commonTrap:
      'Evaluating Products - Reactants using bond enthalpies (giving the opposite sign!) or forgetting to multiply by stoichiometric coefficients (4 O–H bonds in 2 H2O!).',
    crossRefs: ['Module 3', 'Formula 5', 'Benchmark test-05'],
    isHighYield: true,
  },
  {
    id: 'f-12',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: 'Second-Period Single-Bond Lone-Pair Weakening Anomalies',
    latex: String.raw`\text{Halogens: } \mathrm{Cl_2}\,(243) > \mathrm{Br_2}\,(193) > \mathrm{F_2}\,(158) > \mathrm{I_2}\,(151), \qquad \mathrm{C-C} > \mathrm{Si-Si}, \;\; \mathrm{S-S} > \mathrm{O-O}, \;\; \mathrm{P-P} > \mathrm{N-N}`,
    description:
      'Tiny bond lengths between Period 2 atoms carrying lone pairs (N–N, O–O, F–F) force non-bonding electron clouds into severe short-range repulsion, dropping their single-bond enthalpies anomalously BELOW their Period 3 congeners (P–P, S–S, Cl–Cl)!',
    variables: [
      { symbol: String.raw`\text{Exception}`, meaning: 'Carbon lacks lone pairs on single C–C -> C–C (348 kJ/mol) beats Si–Si (226 kJ/mol) normally!', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Catenation stability obeys single-bond strength: C–C >> Si–Si > Ge–Ge > Sn–Sn; S–S (226) > O–O (142); P–P (200) > N–N (163); Cl–Cl (243) > F–F (158)!',
      'Whereas MULTIPLE bonds reverse strongly back to Period 2 dominance because 2pπ–2pπ overlap beats 3pπ–3pπ (N≡N 945 >> P≡P; O=O 498 > S=S)!',
    ],
    examApplication:
      'Why hydrazine N2H4 / peroxide H2O2 / F2 decompose easily, why C–C beats Si–Si yet Cl–Cl beats F–F, and ordering halogen bond energies.',
    iiserTips:
      'Contrast in one line: Carbon has NO lone pairs so Period-2 C–C wins! N, O, F HAVE lone pairs -> their SINGLE bonds (N–N, O–O, F–F) lose to P–P, S–S, Cl–Cl, while their DOUBLE/TRIPLE bonds win!',
    commonTrap:
      'Saying C–C is weaker than Si–Si like N–N < P–P, OR ranking halogen BDE as F2 > Cl2 > Br2 > I2!',
    crossRefs: ['Module 3', 'Formula 11', 'Table T03'],
    isHighYield: true,
  },
  {
    id: 'f-13',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: 'Dipole Moment ($\\mu = q \\cdot d$), Debye Units & Experimental % Ionic Character',
    latex: String.raw`\mu = q \cdot d, \qquad 1\,\mathrm{D} = 3.33564 \times 10^{-30}\,\mathrm{C\cdot m}, \qquad 1\,e\cdot 1\,\text{\AA} = 4.80\,\mathrm{D}, \qquad \%\,\text{Ionic} = \frac{\mu_{\text{obs}}}{e \cdot d} \times 100\%`,
    description:
      'Product of separated partial charge magnitude q and bond vector displacement d directed from positive pole to negative pole (IUPAC physical arrow) or +->- chemical vector (note NCERT uses crossed arrow pointing toward negative atom!). Dividing observed μ by hypothetical 100% full-electron transfer (e · d) yields true fractional ionic character.',
    variables: [
      { symbol: String.raw`\mu`, meaning: 'Experimental electric dipole moment in Debye (D) or C·m', unit: String.raw`\mathrm{D} / \mathrm{C\cdot m}` },
      { symbol: 'd', meaning: 'Internuclear bond distance (convert pm to Å via divide by 100)', unit: String.raw`\text{\AA} / \mathrm{m}` },
    ],
    validity: [
      'Shortcut in Debye & Angstroms: μ_100%_ionic (D) = 4.80 × d(Å)! E.g., for HCl (d = 1.27 Å), μ_ionic = 4.80 × 1.27 = 6.10 D; observed μ = 1.03 D -> 16.9% ionic!',
    ],
    examApplication:
      'Solving partial charge fractional coefficient δ (in e units = μ_obs / (4.80 × d_Å)) or % ionic character for HCl, HBr, CO, or LiH.',
    iiserTips:
      'Memorize 1 e · 1 Å = 4.80 D (derived cleanly from 1.602×10^-19 × 10^-10 / 3.3356×10^-30 = 4.803)! It eliminates scientific-notation exponents completely in exams!',
    commonTrap:
      'Forgetting 1 D = 3.336×10^-30 C·m or mixing Angstroms (10^-10 m) with picometers (10^-12 m) inside q·d!',
    crossRefs: ['Module 3', 'Formula 14', 'Formula 15', 'Benchmark test-06'],
    isHighYield: true,
  },
  {
    id: 'f-14',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: '3D Dipole Vector Resultant, Symmetric Zero Cancellation & Substituted Benzenes',
    latex: String.raw`\mu_{\text{res}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}, \qquad \text{Equal }\mu_0:\; \mu_{\text{res}} = 2\mu_0\cos\!\left(\frac{\theta}{2}\right)`,
    description:
      'Individual polar bond vectors add vectorially across 3D geometry. Symmetric regular polyhedra with identical terminal substituents cancel completely to μ = 0 despite strongly polar individual covalent bonds.',
    variables: [
      { symbol: String.raw`\theta`, meaning: 'Angle between two bond dipole vectors (60° ortho, 120° meta, 180° para on benzene)', unit: 'Degrees' },
    ],
    validity: [
      'Zero-Dipole Symmetric Classics (μ = 0): BeCl2, CO2, CS2 (linear); BF3, SO3, CO3^2- (trig planar); CH4, CCl4 (tetrahedral); PCl5, PF5, PCl3F2 (eq Cl, ax F), XeF2, I3- (TBP symmetric); SF6, XeF4 (octahedral/sq planar).',
      'Aromatic isomers (C6H4X2 with equal dipole substituents X): o-isomer (60°, √3 μ0) > m-isomer (120°, μ0) > p-isomer (180°, 0)! Note trans-alkenes cancel while cis-alkenes are polar (unless substituent dipoles flip!).',
    ],
    examApplication:
      'Counting non-polar (μ = 0) vs polar (μ > 0) molecules in a large list, and comparing o/m/p dichlorobenzene or cis/trans-1,2-dichloroethene.',
    iiserTips:
      'Watch hidden μ = 0 molecules with LONE PAIRS: XeF2 (3 eq lp sum to 0), XeF4 (2 ax lp cancel at 180°), and PCl3F2 (2 ax F cancel + 3 eq Cl cancel)! Wait: p-dihydroxybenzene (hydroquinone) has μ > 0 because bent –OH groups fail planar inversion symmetry!',
    commonTrap:
      'Assuming any molecule with central lone pairs MUST have μ > 0 (XeF2 and XeF4 both cancel to zero!), OR calling CO2 nonpolar-bonded!',
    crossRefs: ['Module 3', 'Formula 13', 'Formula 15', 'Benchmark test-07'],
    isHighYield: true,
  },
  {
    id: 'f-15',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: 'Lone-Pair Vector Addition vs. Cancellation ($\\mathrm{NH}_3 > \\mathrm{NF}_3$, Chloromethanes)',
    latex: String.raw`\mu(\mathrm{NH_3}) = 1.47\,\mathrm{D} \gg \mu(\mathrm{NF_3}) = 0.23\,\mathrm{D}, \qquad \mu:\; \mathrm{CH_3Cl}\,(1.87) > \mathrm{CH_2Cl_2}\,(1.60) > \mathrm{CHCl_3}\,(1.04) > \mathrm{CCl_4}\,(0)`,
    description:
      'Non-bonding lone pairs in sp3/sp2 orbitals contribute huge directional orbital dipole moments pointing away from the nucleus. In NH3, upward N←H bond dipoles align constructively with the N lone pair; in NF3, outward N->F bond vectors oppose the lone pair nearly to cancellation.',
    variables: [
      { symbol: String.raw`\mu_{\text{lp}}`, meaning: 'Intrinsic orbital asymmetry dipole pointing toward lone pair electron lobe', unit: String.raw`\mathrm{D}` },
    ],
    validity: [
      'Similarly H2O (1.85 D) >> OF2 (~0.30 D) and cis-but-2-ene (polar) vs chloromethane series CH3Cl > CH2Cl2 > CHCl3 > CCl4 (not CH2Cl2 max!).',
    ],
    examApplication:
      'Must-know NCERT numerical explanation comparing NH3 (1.47 D) vs NF3 (0.23 D) and chloromethane dipole hierarchy.',
    iiserTips:
      'Think of 3 symmetric legs on a tripod: in NH3, H pushes electrons IN toward N while the lone pair points UP (reinforcement!). In NF3, F pulls electrons OUT while the lone pair still points UP (tug-of-war cancellation!).',
    commonTrap:
      'Choosing NF3 > NH3 by saying Δχ(N–F) > Δχ(N–H), or placing CH2Cl2 > CH3Cl!',
    crossRefs: ['Module 3', 'Formula 13', 'Formula 14', 'Benchmark test-08'],
    isHighYield: true,
  },
  {
    id: 'f-16',
    chapterId: 4,
    moduleId: 3,
    category: 'Bond Parameters & Dipole Moment',
    title: 'Multi-Factor Bond Angle Comparison Hierarchy Rules',
    latex: String.raw`\mathrm{NO_2^+}\,(180^\circ) > \mathrm{NO_2}\,(134^\circ) > \mathrm{NO_2^-}\,(115^\circ), \qquad \mathrm{Cl_2O}\,(110.9^\circ) > \mathrm{H_2O}\,(104.5^\circ) > \mathrm{OF_2}\,(103.2^\circ)`,
    description:
      'Evaluates molecular bond angles systematically by strict priority: (1) Central hybridization (sp 180° > sp2 120° > sp3 109.5°), (2) Fewer lone pairs at fixed SN, (3) Drago/central-EN s-character, (4) Terminal steric bulk & terminal-EN withdrawal.',
    variables: [
      { symbol: String.raw`\mathrm{Cl_2O}`, meaning: 'Large bulky Cl–Cl terminal repulsion widens Cl–O–Cl above ideal tetrahedral 109.5° to 110.9°', unit: 'Degrees' },
      { symbol: String.raw`\mathrm{OF_2}`, meaning: 'High-EN F withdraws O bonding pair density -> less bp–bp push -> closes to 103.2°', unit: 'Degrees' },
    ],
    validity: [
      'Check odd electron in NO2 (1 radical electron < 1 full lone pair in NO2-), widening O–N–O to 134° vs 115°!',
      'At fixed terminal atoms down Group 15/16 hydrides & trihalides: NH3 (107°) > PH3 (93.5°) > AsH3 (91.8°) > SbH3 (91.3°); conversely PX3 gives PI3 (102°) > PBr3 (101°) > PCl3 (100°) > PF3 (97.8°) because smaller central P suffers halide crowding or F withdraws bond density!',
    ],
    examApplication:
      'Ranking 4 similar species like NO2+/NO2/NO2-, NH3/PH3/AsH3, OF2/H2O/Cl2O, and BF3/NH3/H2O/CH4 by bond angle.',
    iiserTips:
      'Four-step flowchart prevents EVERY angle error: Check Hybrid -> Count Lone Pairs -> Compare Central EN (NH3 > PH3) -> Compare Terminal EN/Bulk (F closes angle, bulky Cl/Br/I opens angle)!',
    commonTrap:
      'Assuming Cl2O compresses below H2O (104.5°) like OF2 does (Cl2O opens all the way to 110.9°!), OR treating NO2 odd electron equal to a 2e- lone pair!',
    crossRefs: ['Module 3', 'Formula 17', 'Formula 27', 'Benchmark test-10', 'Table T03'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 04: VSEPR THEORY & 3D MOLECULAR SHAPES
  // =====================================================================
  {
    id: 'f-17',
    chapterId: 4,
    moduleId: 4,
    category: 'VSEPR Theory & 3D Shapes',
    title: 'VSEPR Electron-Pair Repulsion Order & Angular Compression',
    latex: String.raw`\text{Repulsion: } lp\text{–}lp > lp\text{–}bp > bp\text{–}bp, \qquad \text{Multiple bond} > \text{Single bond}, \qquad \mathrm{CH_4}\,(109.5^\circ) > \mathrm{NH_3}\,(107^\circ) > \mathrm{H_2O}\,(104.5^\circ)`,
    description:
      'A non-bonding lone pair is localized around a single positively charged nucleus, spreading broader angularly than a stretched bonding pair shared between two nuclei. Extra lone pairs therefore squeeze remaining bond angles inward.',
    variables: [
      { symbol: 'lp, bp', meaning: 'Localized non-bonding lone pair domain vs covalent σ bond pair domain', unit: 'Electron Pair' },
    ],
    validity: [
      'Even within a single molecule, multiple bonds (C=O, S=O) carry higher electron density and push single C–H / S–F bonds slightly closer together (e.g. F2C=O has F–C–F ~108° < 120°)!',
    ],
    examApplication:
      'Justifying CH4 -> NH3 -> H2O angle contraction (~2.5° per lone pair) and C=O > C–Cl repulsion in COCl2 (~111° Cl–C–Cl).',
    iiserTips:
      'Notice ~2.5° squeeze per lone pair on Period 2 SN=4 centers: 109.5° (0 lp) -> 107° (1 lp) -> 104.5° (2 lp)!',
    commonTrap:
      'Calling the molecular SHAPE of NH3 or H2O "Tetrahedral" — Electron Geometry is Tetrahedral, whereas Molecular Shape ignores lone pairs (Pyramidal / Bent)!',
    crossRefs: ['Module 4', 'Formula 16', 'Formula 18', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-18',
    chapterId: 4,
    moduleId: 4,
    category: 'VSEPR Theory & 3D Shapes',
    title: 'Steric Number Formula & Divalent Ligand Exclusion Rule',
    latex: String.raw`SN = \frac{1}{2}\,(V + M - C + A) = bp + lp, \qquad bp = N_{\text{attached atoms}}, \qquad lp = SN - bp`,
    description:
      'Computes the total VSEPR σ-plus-lone-pair electron-domain count (Steric Number) around any main-group or noble-gas central atom directly from its formula without drawing full Lewis dots first.',
    variables: [
      { symbol: 'V', meaning: 'Central atom group valence electrons (C=4, N/P=5, O/S=6, Halogens=7, Xe=8)', unit: 'Electrons' },
      { symbol: 'M', meaning: 'Count of MONOVALENT attached ligands ONLY (H, F, Cl, Br, I, OH)', unit: 'Count' },
      { symbol: 'C, A', meaning: 'Cation positive charge magnitude (subtract) and Anion negative magnitude (add)', unit: 'Charge' },
    ],
    validity: [
      'CRITICAL RULE: Divalent atoms (O, S, Se) contribute ZERO to M (only count in bp to find lp = SN - bp)! Triple-bonded N also contributes 0 to M!',
      'SN -> Base Electron Geometry: 2 Linear, 3 Trig Planar, 4 Tetrahedral, 5 Trig Bipyramidal (TBP), 6 Octahedral, 7 Pentagonal Bipyramidal.',
    ],
    examApplication:
      'Instant SN solving on IAT molecules like XeOF4, XeO2F2, SOCl2, ClO3-, SF4, BrF5, ICl4-, and I3-.',
    iiserTips:
      'Test XeO2F2: V = 8 (Xe), M = 2 (ONLY the two Fluorines! Ignore both O in M!) -> SN = ½(8 + 2) = 5! Total attached atoms bp = 4 (two O + two F) -> lp = 5 - 4 = 1 -> Seesaw!',
    commonTrap:
      'Adding +2 for each Oxygen into M (producing bogus fractional SN or false Octahedral XeO3!) — divalent atoms NEVER enter M!',
    crossRefs: ['Module 4', 'Formula 19', 'Formula 20', 'Benchmark test-09'],
    isHighYield: true,
  },
  {
    id: 'f-19',
    chapterId: 4,
    moduleId: 4,
    category: 'VSEPR Theory & 3D Shapes',
    title: 'Trigonal Bipyramidal ($SN = 5$) Equatorial Lone Pairs & Axial Elongation',
    latex: String.raw`\text{TBP Angles: } \angle_{\text{eq–eq}} = 120^\circ,\; \angle_{\text{ax–eq}} = 90^\circ, \qquad \mathrm{PCl_5}:\; r_{\text{ax}}\,(219\,\mathrm{pm}) > r_{\text{eq}}\,(204\,\mathrm{pm})`,
    description:
      'In a 5-domain trigonal bipyramid, equatorial orbitals experience only TWO 90° neighbor clashes whereas axial orbitals face THREE 90° equatorial clashes. Therefore ALL lone pairs in SN=5 occupy equatorial slots, while axial bonds stretch longer and weaker.',
    variables: [
      { symbol: String.raw`SN=5\text{ Shapes}`, meaning: '0 lp: TBP (PCl5) | 1 lp: Seesaw (SF4) | 2 lp: T-shaped (ClF3) | 3 lp: Linear (XeF2, I3-)', unit: 'Geometries' },
    ],
    validity: [
      'In ClF3 (2 eq lp), eq lone pairs push both axial Cl–F bonds inward slightly so axial F–Cl–F bends to ~87.5° / 175° (bent T-shape!).',
      'In SF4 (1 eq lp), axial F–S–F bends ~173° and equatorial F–S–F shrinks from 120° to ~101.6°!',
      'Easy thermal cleavage in PCl5(g) splits off the two longer axial chlorines first: PCl5 -> PCl3 + Cl2.',
    ],
    examApplication:
      'Predicting 3D geometries & exact bond counts (90° angles!) for SF4, BrF3, XeF2, I3-, PCl5, and identifying longer bonds in PCl5.',
    iiserTips:
      'Number of 90° bond–bond clashes in PCl5 = 6 (top axial hits 3 eq + bottom axial hits 3 eq)! Put lone pairs equatorial -> XeF2 puts 3 lp around the equator triangle so F–Xe–F stays cleanly 180° Linear!',
    commonTrap:
      'Putting lone pairs in axial positions of SF4 or ClF3 (wrong!), or assuming PCl5 has 5 identical P–Cl bond lengths!',
    crossRefs: ['Module 4', 'Formula 18', 'Formula 28', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-20',
    chapterId: 4,
    moduleId: 4,
    category: 'VSEPR Theory & 3D Shapes',
    title: 'Octahedral ($SN = 6$) Trans-Pairing & Capped $SN = 7$ ($\\mathrm{XeF}_6$ vs. $\\mathrm{IF}_7$)',
    latex: String.raw`SN = 6:\; 1\text{ lp}\to\text{Sq. Pyramidal}\;(\mathrm{BrF_5, XeOF_4}), \quad 2\text{ lp}\to\text{Sq. Planar}\;(\mathrm{XeF_4, ICl_4^-}), \qquad \mathrm{IF_7}:\; r_{\text{eq}}\,(186) > r_{\text{ax}}\,(179\,\mathrm{pm})`,
    description:
      'In octahedral SN=6 geometry, all six positions are initially identical, so 1 lone pair gives square pyramidal (slightly bent basal angles <90°), while the 2nd lone pair locks trans at 180° to minimize lp–lp repulsion, giving square planar. At SN=7, five crowded 72° equatorial bonds expand LONGER than axial bonds in IF7, while XeF6 displays a stereochemically active distorted-octahedral lone pair.',
    variables: [
      { symbol: String.raw`\mathrm{IF_7}`, meaning: 'Pentagonal Bipyramidal (0 lp): 72° eq crowding makes eq LONGER than ax!', unit: String.raw`\mathrm{pm}` },
      { symbol: String.raw`\mathrm{XeF_6}`, meaning: '7 domains (6 bp + 1 lp): Capped / Distorted Octahedral (NOT perfect O_h!)', unit: 'Shape' },
    ],
    validity: [
      'Notice opposite axial-vs-equatorial length order between PCl5 (ax > eq) and IF7 (eq > ax)!',
      'EXCEPTIONAL INACTIVE LONE PAIR CLASS: [TeCl6]2-, [BrF6]-, and [SeCl6]2- have bulky halide ligands + heavy central atoms, keeping their 7th stereochemical lone pair spherically s-symmetric -> REGULAR OCTAHEDRAL (O_h), unlike distorted gas XeF6!',
    ],
    examApplication:
      'Contrasting XeF4 (sq planar) vs SF4 (seesaw), spotting XeF6 distorted Oh vs TeCl6^2- regular Oh, and noticing IF7 equatorial > axial bond length.',
    iiserTips:
      'Memorize BOTH inversions in one line: PCl5 (SN=5): AXIAL > eq; IF7 (SN=7): EQUATORIAL > ax! And remember XeF6 is Distorted Octahedral while BrF6- / TeCl6^2- stay Regular Octahedral!',
    commonTrap:
      'Calling SF4 square planar or calling XeF4 seesaw, OR reversing ax/eq lengths between PCl5 and IF7!',
    crossRefs: ['Module 4', 'Formula 18', 'Formula 19', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-21',
    chapterId: 4,
    moduleId: 4,
    category: 'VSEPR Theory & 3D Shapes',
    title: 'Multiple-Bond Super-Domains & Isostructural Families',
    latex: String.raw`\text{Trig Planar } (SN=3): \mathrm{SO_3,\; CO_3^{2-},\; NO_3^-,\; BF_3}, \qquad \text{Tetrahedral } (SN=4): \mathrm{SO_4^{2-},\; PO_4^{3-},\; ClO_4^-,\; XeO_4}`,
    description:
      'In VSEPR, double and triple bonds occupy only ONE angular directional domain (count σ links + lp only), even though extra π electron density pushes neighboring bonds slightly more strongly than single bonds. Species with identical (bp, lp) signatures form isostructural families.',
    variables: [
      { symbol: String.raw`\text{Iso-structural}`, meaning: 'Molecules/ions sharing identical (bp, lp) domain topology and shape', unit: 'Pair/Set' },
    ],
    validity: [
      'High-frequency isostructural sets: (CO2, BeCl2, N2O, N3-, I3-, XeF2 = Linear); (SO2, O3, SnCl2, NO2- = Bent); (NH3, H3O+, CH3-, XeO3, PCl3 = Trig Pyramidal); (ClF3, BrF3 = T-shaped); (XeF4, ICl4-, PtCl4^2- = Sq Planar).',
    ],
    examApplication:
      'Spot-the-isostructural-pair MCQs (like XeF2 & ICl2- both Linear 2bp+3lp; SO3^2- & XeO3 both Trigonal Pyramidal 3bp+1lp)!',
    iiserTips:
      'Compute (bp, lp) tuple for BOTH molecules in 5 seconds via SN formula — NEVER guess by atom count alone (e.g. I3- is Linear while O3 is Bent; BF3 is Planar while NF3 is Pyramidal)!',
    commonTrap:
      'Calling O3 and I3- or XeO3 and SO3 isostructural just because both have 3 or 4 atoms!',
    crossRefs: ['Module 4', 'Formula 18', 'Table T04'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 05: VALENCE BOND THEORY (VBT)
  // =====================================================================
  {
    id: 'f-22',
    chapterId: 4,
    moduleId: 5,
    category: 'Valence Bond Theory (VBT)',
    title: 'Heitler–London VBT Potential Well & Spin-Paired Equilibrium',
    latex: String.raw`\psi_{\text{cov}} = c\big[\psi_A(1)\psi_B(2) + \psi_B(1)\psi_A(2)\big], \qquad \mathrm{H_2}:\; r_0 = 74\,\mathrm{pm},\;\; \mathrm{BE} = 435.8\,\mathrm{kJ\,mol^{-1}}`,
    description:
      'Covalent bond formation minimizes total electrostatic energy as half-filled atomic orbitals containing opposite-spin valence electrons overlap, releasing stabilization energy at equilibrium internuclear distance r0 before internuclear repulsion spikes steeply.',
    variables: [
      { symbol: 'r_0', meaning: 'Equilibrium potential energy minimum distance (H2 = 74 pm = 0.74 Å)', unit: String.raw`\mathrm{pm}` },
      { symbol: 'BE', meaning: 'Potential well depth / H–H bond enthalpy (435.8 kJ/mol)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Antiparallel spins (singlet state) yield bonding minimum E < 0; parallel spins (triplet repulsion curve) remain purely repulsive at all r (no stable He2 / triplet H2 bond).',
    ],
    examApplication:
      'Graph questions on H–H Morse potential curve V(r) (minimum depth = -435.8 kJ/mol at 74 pm) and why He + He stays non-bonded in VBT.',
    iiserTips:
      'Remember two H2 numbers cleanly: r0 = 74 pm (giving H covalent radius = 37 pm!) and BDE = 435.8 (or 436) kJ/mol!',
    commonTrap:
      'Labeling the asymptote r -> ∞ as non-zero or thinking parallel-spin overlap yields an attractive potential well.',
    crossRefs: ['Module 5', 'Formula 11', 'Formula 32'],
    isHighYield: false,
  },
  {
    id: 'f-23',
    chapterId: 4,
    moduleId: 5,
    category: 'Valence Bond Theory (VBT)',
    title: 'Wavefunction Phase Symmetry & Zero-Overlap Forbidden Combinations',
    latex: String.raw`S = \int \psi_A^*\,\psi_B\,d\tau \;\; \begin{cases} > 0 & \text{in-phase }(++\text{ or }--)\to\text{Bond} \\ = 0 & \text{orthogonal symmetric cancellation}\to\text{NO bond} \\ < 0 & \text{out-of-phase }(+-)\to\text{Repulsion} \end{cases}`,
    description:
      'Directional orbitals bind ONLY if overlapping spatial lobes share matching mathematical signs and nonzero net integral S. Orthogonal approach forces identical positive and negative overlap regions to cancel exactly to S = 0.',
    variables: [
      { symbol: 'S', meaning: 'Spatial orbital overlap integral along chosen internuclear axis (canonical z-axis)', unit: 'Dimensionless' },
    ],
    validity: [
      'Along internuclear z-axis: (s + s -> σ), (s + pz -> σ), (pz + pz -> σ), (px + px -> π), (py + py -> π), (dxy + dxy -> δ)!',
      'Zero-Overlap (No Bond along z): (s + px), (s + py), (pz + px), (px + py), (s + dxy), (dz2 + dxy)!',
    ],
    examApplication:
      'Classic VBT orbital diagram MCQ showing an s-sphere beside a sideways p_x dumbbell along the z-axis and asking "Net overlap = ?".',
    iiserTips:
      'Whenever an axis is NOT named in an organic/VBT question, check if BOTH p_x/p_x lie sideways (π) or head-on along x (σ)! When z is stated as molecular axis: s ONLY mixes with s, p_z, and d_z2 for σ!',
    commonTrap:
      'Saying s + px forms a weak π bond along the z-axis (its + and - half-overlaps cancel to EXACT ZERO!).',
    crossRefs: ['Module 5', 'Formula 24', 'Formula 33'],
    isHighYield: true,
  },
  {
    id: 'f-24',
    chapterId: 4,
    moduleId: 5,
    category: 'Valence Bond Theory (VBT)',
    title: 'Axial $\\sigma$ vs. Sideways $\\pi$ & $\\delta$ Overlap Strength & Bond Rotation',
    latex: String.raw`\text{Overlap Extent: } \sigma > \pi > \delta \qquad (p\text{–}p\;\sigma > s\text{–}p\;\sigma > s\text{–}s\;\sigma > p\text{–}p\;\pi)`,
    description:
      'Head-on coaxial σ overlap concentrates electron density directly along the internuclear line, maximizing strength while preserving cylindrical free-rotation symmetry. Lateral π overlap engages parallel dumbbells off-axis, creating a weaker bond that locks geometry against rotation.',
    variables: [
      { symbol: String.raw`\sigma`, meaning: 'Symmetric head-on axial bond (1 nodal-free axis core; permits C–C free rotation)', unit: 'Bond' },
      { symbol: String.raw`\pi`, meaning: 'Lateral parallel overlap (one nodal plane containing internuclear axis; locks cis/trans)', unit: 'Bond' },
    ],
    validity: [
      'A π bond NEVER exists alone in classical stable neutral diatomics (except MOT C2!); π forms ONLY after a σ skeleton links the nuclei (Wait: MOT shows C2 has 2π without net σ!).',
      'Pure directional overlap ranking at fixed principal shell n: p–p(σ) > s–p(σ) > s–s(σ) > p–p(π)! (Conversely, shorter compact 1s–1s H2 beat larger 2p–2p C–C!).',
    ],
    examApplication:
      'Ordering 2p–2p σ vs 2s–2p σ vs 2s–2s σ vs 2p–2p π overlap extent, and explaining why C=C blocks cis/trans thermal interconversion.',
    iiserTips:
      'Carefully distinguish "same shell n directional overlap extent" (p–p σ > s–p σ > s–s σ) from "different shells n" (smaller shell n beats larger: 1s–1s > 2s–2s > 3s–3s)!',
    commonTrap:
      'Ranking 2s–2s σ stronger than 2p–2p σ (2p lobes extend directionally farther along the axis, yielding higher coaxial overlap!).',
    crossRefs: ['Module 5', 'Formula 23', 'Formula 25', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-25',
    chapterId: 4,
    moduleId: 5,
    category: 'Valence Bond Theory (VBT)',
    title: 'Acyclic & Cyclic $\\sigma / \\pi$ Bond Counting Theorems',
    latex: String.raw`\sigma_{\text{acyclic}} = N_{\text{atoms}} - 1, \qquad \sigma_{\text{cyclic}} = N_{\text{atoms}} - 1 + N_{\text{rings}}, \qquad \text{Single}=1\sigma,\; \text{Double}=1\sigma+1\pi,\; \text{Triple}=1\sigma+2\pi`,
    description:
      'Graph-theoretic bond counting shortcuts yield exact σ-framework counts instantaneously for large organic and inorganic structures without manually drawing and tallying every C–H link.',
    variables: [
      { symbol: String.raw`N_{\text{atoms}}`, meaning: 'Total atoms in molecule (including all H atoms!)', unit: 'Atoms' },
      { symbol: String.raw`N_{\text{rings}}`, meaning: 'Minimum ring closures / cyclomatic number (1 benzene, 2 naphthalene)', unit: 'Rings' },
    ],
    validity: [
      'Tetracyanoethylene C2(CN)4 (open acyclic, N_atoms = 10): σ = 9, π = 1(C=C) + 4×2(C≡N) = 9!',
      'Benzene C6H6 (N=12, 1 ring): σ = 12 - 1 + 1 = 12, π = 3. Calcium carbide CaC2 contains C2^2- ([C≡C]2-): 1σ + 2π!',
    ],
    examApplication:
      'Counting σ and π bonds in complex molecules (tetracyanoethylene, aspirin, benzene, P4O10 (16 σ + 4 P=O!), S8 (8 σ)).',
    iiserTips:
      'Test P4O10 immediately: 14 atoms -> wait, cage graph has 3 rings! Even easier on P4O10: 4 P atoms × 3 bridge P–O + 4 terminal P=O -> 12 + 4 = 16 σ and 4 P=O pπ–dπ π bonds!',
    commonTrap:
      'Missing the ring adjustment on benzene/naphthalene or forgetting hidden C–H σ bonds in skeletal line formulas!',
    crossRefs: ['Module 5', 'Formula 24', 'Benchmark test-11'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 06: HYBRIDISATION & STRUCTURAL ANOMALIES
  // =====================================================================
  {
    id: 'f-26',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: 'Hybrid Orbital Mixing Catalog, Geometry & Participating $d$-Orbitals',
    latex: String.raw`sp\;(180^\circ),\quad sp^2\;(120^\circ),\quad sp^3\;(109.5^\circ),\quad dsp^2\;(90^\circ,\, d_{x^2-y^2}),\quad sp^3 d\;(d_{z^2}),\quad sp^3 d^2\;(d_{z^2},\,d_{x^2-y^2})`,
    description:
      'Equal-energy hybrid orbitals emerge from mixing nearly degenerate valence s, p, and d orbitals on the SAME atom prior to σ/lone-pair placement, preserving exact orbital count and sharpening directional overlap along VSEPR symmetry axes.',
    variables: [
      { symbol: String.raw`sp^3 d`, meaning: 'Strictly mixes one s + three p + axial d_{z^2} orbital (TBP symmetry)', unit: '5 Hybrids' },
      { symbol: String.raw`dsp^2 / sp^3 d^2`, meaning: 'Uses d_{x^2-y^2} (planar square axes) and d_{z^2} + d_{x^2-y^2} (octahedral axes)', unit: '4 / 6 Hybrids' },
    ],
    validity: [
      'ONLY σ bonds and LOCALIZED lone pairs occupy hybrid orbitals! All π bonds and resonance-delocalized lone pairs reside strictly in unhybridized pure p / d orbitals.',
      'Higher % s-character along sp (50%) > sp2 (33.3%) > sp3 (25%) yields shorter C–C / C–H bonds (120 < 134 < 154 pm) and higher carbon EN!',
    ],
    examApplication:
      'Identifying exact participating d-orbital in SF6 (d_z2 + d_x2-y2), PCl5 (d_z2), and Ni(CN)4^2- (d_x2-y2), or ranking C–H bond lengths across C2H2 / C2H4 / C2H6.',
    iiserTips:
      'Why d_z2 for sp3d and d_x2-y2 for square planar? Because lobes MUST point straight into ligands along Cartesian axes! t2g orbitals (d_xy, d_xz, d_yz) point BETWEEN axes -> NEVER used in sp3d / sp3d2 σ-hybrids!',
    commonTrap:
      'Choosing d_xy instead of d_z2 for TBP sp3d, or using d_xy, d_xz for Octahedral sp3d2!',
    crossRefs: ['Module 6', 'Formula 27', 'Formula 28', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-27',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: "Coulson's Formula (Exact Inter-Hybrid Angle $\\leftrightarrow$ $s/p$ Character)",
    latex: String.raw`\cos\theta = -\frac{s}{1 - s} = -\frac{1}{i} \quad (\text{for } sp^i), \qquad s = \frac{\cos\theta}{\cos\theta - 1}, \qquad \sum s_j = 1,\; \sum p_j = 3`,
    description:
      'Quantifies fractional s-character directly from observed bond angle θ between two equivalent hybrid orbitals (or deduces exact lone-pair s-character by orbital conservation Σs = 1 around a single central atom).',
    variables: [
      { symbol: String.raw`\theta`, meaning: 'Experimental angle between two equivalent hybrid bonds (90° < θ ≤ 180°)', unit: 'Degrees' },
      { symbol: 'i', meaning: 'Hybridization exponent in sp^i = (1 - s)/s (e.g. sp^3.4 in NH3, sp^4 in H2O)', unit: 'p-Index' },
    ],
    validity: [
      'Check exact ideal cases: θ = 180° -> cos = -1 -> s = 0.50 (sp); θ = 120° -> cos = -0.5 -> s = 1/3 (sp2); θ = 109.47° -> cos = -1/3 -> s = 0.25 (sp3)!',
      'As θ drops below 109.5° (H2O 104.5° -> cos = -0.25 -> s = 20%, sp4), s-character drains out of O–H bonds and concentrates inside the two lone pairs (30% s each)!',
    ],
    examApplication:
      'Calculating exact % s-character or hybridization index i from a given angle (e.g. 104.5° or 107° or 116°), or solving lone-pair angle from bond % s.',
    iiserTips:
      'Memory anchor for 104.5° in H2O: cos(104.5°) ≈ -0.25 = -1/4 -> i = 4 -> H2O O–H hybrids are literally ~sp4 (20% s, 80% p)!',
    commonTrap:
      'Trying to use Coulson for θ <= 90° Drago molecules (at 90°, cos θ = 0 gives i = ∞, meaning unhybridized pure p orbitals)!',
    crossRefs: ['Module 6', 'Formula 26', 'Formula 29', 'Benchmark test-12', 'Benchmark test-13'],
    isHighYield: true,
  },
  {
    id: 'f-28',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: "Bent's Rule: Electronegative Ligand Preference for $p$-Character & Axial Sites",
    latex: String.raw`\text{Higher } \chi_{\text{ligand}} \implies \uparrow \%\,p \text{ (less } s\text{) in hybrid}, \qquad \text{TBP } (\mathrm{PCl_3F_2}):\; \mathrm{F}\to\text{axial},\; \mathrm{Cl}\to\text{equatorial}\;(\mu = 0)`,
    description:
      'Electrons in s orbitals sit lower in energy and closer to the nucleus. A central atom saves energy by allocating s-rich hybrids toward electropositive groups and lone pairs, while steering higher-p (s-poor) hybrids toward greedy electronegative substituents.',
    variables: [
      { symbol: String.raw`\text{TBP Axial}`, meaning: 'Formed primarily by p_z + d_z2 (~0% s!) -> attracts most electronegative ligands (F, Cl)', unit: 'Site' },
      { symbol: String.raw`\text{TBP Equatorial}`, meaning: 'Pure sp2 triangle (~33.3% s) -> accommodates less-EN groups, π-bonds (=O), and lone pairs!', unit: 'Site' },
    ],
    validity: [
      'Predicts exact structures & dipoles: PCl3F2 puts BOTH F axial (μ = 0!); PF3Cl2 puts 2 F axial + 1 F eq (μ > 0!); CH2F2 has ∠H–C–H ≈ 112° > 109.5° > ∠F–C–F ≈ 108°!',
      'Predicts longer C–F / P–F bond lengths when extra p-character weakens axial bonds (CH3F C–F lengthens vs CF4)!',
    ],
    examApplication:
      'Choosing zero-dipole PCl3F2 isomer vs polar PCl2F3, explaining C–Cl/C–H angles in CH2Cl2/CH2F2, and placing =O in SOF4 (equatorial!).',
    iiserTips:
      'Bent Rule 1-line summary: "Lone pairs & double bonds hog s (equatorial in TBP); hungry Fluorines get pushed into s-less axial p-orbitals!"',
    commonTrap:
      'Putting bulky Cl atoms axial in PCl3F2 (thinking steric bulk beats electronegativity — Bent’s rule strictly forces BOTH F axial first!).',
    crossRefs: ['Module 6', 'Formula 19', 'Formula 27', 'Benchmark test-14'],
    isHighYield: true,
  },
  {
    id: 'f-29',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: "Drago's Rule: Unhybridized Pure-$p$ Bonding in Heavy Hydrides ($\\theta \\approx 90^\\circ$)",
    latex: String.raw`\mathrm{NH_3}\,(107^\circ) \gg \mathrm{PH_3}\,(93.5^\circ) \approx \mathrm{AsH_3}\,(91.8^\circ) \approx \mathrm{SbH_3}\,(91.3^\circ), \qquad \mathrm{H_2O}\,(104.5^\circ) \gg \mathrm{H_2S}\,(92.1^\circ) \approx \mathrm{H_2Se}\,(91^\circ)`,
    description:
      'When a central Period ≥ 3 atom (P, As, Sb, S, Se, Te) carries at least one lone pair and bonds strictly to low-electronegativity ligands (χ <= 2.5, like H), promotion–hybridization energy outweighs weak bond-strengthening gain. Thus bonding stays practically UNHYBRIDIZED pure-p near 90°, placing the lone pair inside a pure spherical s-orbital!',
    variables: [
      { symbol: String.raw`\text{Drago Trio}`, meaning: '(1) Central Period >= 3, (2) Central lone pair >= 1, (3) Partner EN <= 2.5 (e.g. H)', unit: 'Criteria' },
    ],
    validity: [
      'CRITICAL COMPARISON: PH3 is unhybridized (~93.5°, pure s lone pair -> VERY poor Lewis base & reluctant to form PH4+ except with HI!), whereas PF3 has high-EN F (χ=4.0 > 2.5!) -> PF3 stays hybridized sp3 (~97.8°) and coordinates strongly!',
      'Notice also tiny drop from PH3 to SbH3 vs steep cliff from NH3 (107°) to PH3 (93.5°)!',
    ],
    examApplication:
      'Why PH3 is vastly weaker base than NH3, why H2S angle sits at 92.1° vs H2O 104.5°, and spotting PH4+ hybridization (NO lone pair left -> tetrahedral sp3, 109.5°!).',
    iiserTips:
      'Drago check fails the moment ANY lone pair is protonated: PH3 = NO hybridization (~93°); PH4+ = 0 lone pairs -> TRUE sp3 (109.5°)!! Look closely at PH3 vs PH4+ on exams!',
    commonTrap:
      'Calling PH3 or H2S sp3 hybridized, OR thinking PH4+ is also unhybridized 90°!',
    crossRefs: ['Module 6', 'Formula 27', 'Benchmark test-15', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-30',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: 'Delocalized Lone Pairs & Orthogonal Allene / Biphenyl Planes',
    latex: String.raw`\text{Amide/Pyrrole N}: sp^2\;(\text{lp in }p), \qquad \text{Pyridine N}: sp^2\;(\text{lp in }sp^2), \qquad \mathrm{CH_2=C=CH_2}:\; \text{terminal } \mathrm{CH_2} \perp 90^\circ`,
    description:
      'A lone pair participating in resonance conjugation stays inside an unhybridized parallel p-orbital and therefore does NOT enter SN or hybridization. In cumulated allenes (C=C=C), the central sp carbon forms two orthogonal π bonds (px and py), twisting end CH2 planes 90° perpendicular.',
    variables: [
      { symbol: String.raw`\text{Pyrrole vs Pyridine}`, meaning: 'Both have sp2 N, yet Pyrrole lp is inside 6π aromatic ring (weak base) while Pyridine lp sits external in sp2', unit: 'Basicity' },
    ],
    validity: [
      'Similarly Aniline N twists nearly planar (~sp2-like) relative to aliphatic CH3NH2 (sp3), and Carbocations CH3+ / benzylic radicals are planar sp2.',
      'Even-number cumulated double bonds (C=C=C, 3 C atoms -> 2 double bonds) lock orthogonal 90° terminal planes; odd-number cumulated chains (C=C=C=C, butatriene) stay planar!',
    ],
    examApplication:
      'Predicting coplanarity of allene (H2C=C=CH2 -> non-planar!), amide peptide planarity (sp2 N), and pyrrole vs pyridine basicity.',
    iiserTips:
      'Cumulene Parity Trick: Even number of consecutive C=C double bonds = PERPENDICULAR (can show optical enantiomerism with abC=C=Cab!); Odd number = PLANAR (cis/trans geometrical)!',
    commonTrap:
      'Counting Pyrrole or Acetamide N as sp3 (SN=4), OR calling Allene (CH2=C=CH2) completely planar!',
    crossRefs: ['Module 6', 'Formula 4', 'Formula 26'],
    isHighYield: true,
  },
  {
    id: 'f-31',
    chapterId: 4,
    moduleId: 6,
    category: 'Hybridisation & Structural Anomalies',
    title: 'Multi-Center & Phase-Dependent Hybridization Catalog',
    latex: String.raw`\mathrm{XeOF_4}\;(sp^3 d^2),\quad \mathrm{XeO_2F_2}\;(sp^3 d),\quad \mathrm{I_3^-}\;(sp^3 d),\quad \mathrm{PCl_4^+}\;(sp^3) + \mathrm{PCl_6^-}\;(sp^3 d^2)`,
    description:
      'Maps hybridization accurately across mixed-phase halides, interhalogens, xenon oxyfluorides, and bridged dimers (Al2Cl6 sp3, B2H6 sp3, BeCl2(s) sp3) where monomeric gas rules break.',
    variables: [
      { symbol: String.raw`\mathrm{B_2H_6}`, meaning: '4 terminal 2c-2e B–H bonds + 2 bridged 3c-2e "banana" B–H–B bonds (both B = sp3)', unit: 'Dimers' },
    ],
    validity: [
      'Notice contrast: Al2Cl6 is 3c-4e dative chloride bridge (sp3 Al, still electron-octet COMPLETE!), whereas B2H6 is 3c-2e electron-deficient banana bridge (sp3 B)!',
      'Watch PCl5(s) = sp3 + sp3d2; PBr5(s) = sp3 (PBr4+) + Br-; Cl2O6(s) = [ClO2]+ (sp2) [ClO4]- (sp3); XeF6(s) = [XeF5]+ F-.',
    ],
    examApplication:
      'Matching gas vs solid hybridization pairs (PCl5, BeCl2, N2O5, XeF6) and distinguishing 3c-2e vs 3c-4e dimer bonds.',
    iiserTips:
      'Always check both P ions in PCl5(s): cation PCl4+ loses Cl- -> SN=4 sp3; anion PCl6- gains Cl- -> SN=6 sp3d2! No sp3d remains anywhere in the crystal!',
    commonTrap:
      'Writing Al2Cl6 as having 3c-2e banana bonds like B2H6 (Al2Cl6 bridges use normal 3c-4e Cl lone pairs!).',
    crossRefs: ['Module 6', 'Formula 10', 'Formula 18'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 07: MOLECULAR ORBITAL THEORY (LCAO & MIXING)
  // =====================================================================
  {
    id: 'f-32',
    chapterId: 4,
    moduleId: 7,
    category: 'Molecular Orbital Theory (LCAO)',
    title: 'LCAO Bonding ($\\psi_+$) vs. Antibonding ($\\psi_-$) Wavefunctions & Nodes',
    latex: String.raw`\psi_{\text{MO}} = \psi_A \pm \psi_B \implies |\psi_{\pm}|^2 = \psi_A^2 + \psi_B^2 \pm 2\psi_A\psi_B, \qquad |\Delta E^*_{\text{antibond}}| > |\Delta E_{\text{bond}}|`,
    description:
      'Constructs delocalized polycentric molecular orbitals via linear combination of comparable-energy atomic orbitals. Constructive addition (+) concentrates electron density +2ψAψB between nuclei lowering energy, whereas destructive subtraction (-) opens an internuclear nodal plane raising antibonding energy MORE strongly than bonding drops.',
    variables: [
      { symbol: String.raw`\psi_+ / \psi_-`, meaning: 'Bonding (nodal-free between atoms) and Antibonding (extra perpendicular node) MOs', unit: 'Wavefunction' },
      { symbol: String.raw`|\Delta E^*| > |\Delta E_b|`, meaning: 'Including nonzero overlap S causes antibonding destabilization to exceed bonding stabilization!', unit: 'Energy' },
    ],
    validity: [
      'Why He2 (2 bonding + 2 antibonding) is slightly REPULSIVE rather than zero-energy bound: two σ*1s electrons destabilize MORE than two σ1s electrons stabilize!',
      'Three mandatory LCAO conditions: (1) Similar atomic orbital energies, (2) Same symmetry about internuclear axis, (3) Significant spatial overlap.',
    ],
    examApplication:
      'Justifying why He2 is slightly higher energy than 2 He atoms, counting inter-nuclear nodal planes in σ*1s / π*2p, and identifying valid LCAO pairs.',
    iiserTips:
      'Total MOs formed ALWAYS equals total AOs combined (1s+1s -> 2 MOs; 8 valence AOs in O2 -> 8 valence MOs). Every antibonding * orbital adds 1 extra perpendicular nodal plane bisecting the bond!',
    commonTrap:
      'Assuming ΔE_bonding and ΔE_antibonding are symmetrically equal in magnitude (leading to false conclusion that He2 has zero net repulsion).',
    crossRefs: ['Module 7', 'Formula 33', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-33',
    chapterId: 4,
    moduleId: 7,
    category: 'Molecular Orbital Theory (LCAO)',
    title: 'MO Symmetry Parity (Gerade $g$ vs. Ungerade $u$) & Nodal Planes',
    latex: String.raw`\sigma_{1s},\; \sigma_{2s},\; \sigma_{2p_z},\; \pi^*_{2p} \;\equiv\; g\text{ (inversion-even)}, \qquad \sigma^*_{1s},\; \sigma^*_{2s},\; \pi_{2p},\; \sigma^*_{2p_z} \;\equiv\; u\text{ (inversion-odd)}`,
    description:
      'Inversions through the molecular midpoint classify homonuclear MOs strictly as gerade (unchanged phase sign upon (x,y,z) -> (-x,-y,-z)) or ungerade (sign flips upon inversion). Crucially, axial σ bonding MOs are g while sideways π bonding MOs are u!',
    variables: [
      { symbol: 'g, u', meaning: 'German parity labels (gerade = even inversion symmetry; ungerade = odd)', unit: 'Symmetry' },
    ],
    validity: [
      'Nodal plane counts: σ_2p_z (0 bisecting nodes -> wait: has 2 atomic lobes across nuclei? Wait: vertical nodal surfaces at z_A, z_B!), π_2p (1 axial node, u), π*_2p (2 orthogonal nodal planes, g!), σ*_2p_z (3 nodes, u).',
      'Wait clean test: Look at (+)(-) -> midpoint inversion of (+)(+) = + (g for σ_s), whereas midpoint inversion of sideways (+ above, - below) flips + to - -> π_2p IS UNGERADE (u), and π*_2p (+ top-left, - bottom-right) matches (+ top-right? No, + opposite bottom-right flips back to +!) -> π*_2p IS GERADE (g)!',
    ],
    examApplication:
      'Direct IAT symmetry/node count check on σ2pz (g), π2p (u), π*2p (g, 2 nodal planes), and σ*2pz (u, 3 nodal planes).',
    iiserTips:
      'Easy parity check: Draw only two signs around the bond midpoint and invert diagonally across center! Axial σ bonds match diagonally (g) while π bonds invert diagonally (u); antibonding * ALWAYS flips parity (σ* = u, π* = g)!',
    commonTrap:
      'Thinking ALL bonding MOs are gerade (π_2p is u!) or ALL antibonding MOs are ungerade (π*_2p is g!).',
    crossRefs: ['Module 7', 'Formula 32', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-34',
    chapterId: 4,
    moduleId: 7,
    category: 'Molecular Orbital Theory (LCAO)',
    title: 'MO Bond Order, Stability Ordering & Equal-BO $N_a$ Tie-Breaker',
    latex: String.raw`\mathrm{BO} = \frac{N_b - N_a}{2}, \qquad \mathrm{BO} > 0 \implies \text{stable}, \qquad \mathrm{BO}_1 = \mathrm{BO}_2 \implies \text{smaller } N_a \text{ is MORE stable}`,
    description:
      'Half the excess of bonding electrons N_b over antibonding electrons N_a directly gives molecular bond order (integers or half-integers like 0.5, 1.5, 2.5). Whenever two related species share identical Bond Order, the species carrying FEWER destabilizing antibonding electrons N_a exhibits higher dissociation energy and stability.',
    variables: [
      { symbol: String.raw`N_b, N_a`, meaning: 'Total electrons occupying bonding vs starred (*) antibonding MOs', unit: 'Electrons' },
      { symbol: String.raw`\mathrm{BO}`, meaning: 'MO bond order (0 -> non-existent molecule like Be2, He2, Ne2)', unit: 'Dimensionless' },
    ],
    validity: [
      'Equal-BO Stability Benchmarks: H2+ (Nb=1, Na=0, BO=0.5) > H2- (Nb=2, Na=1, BO=0.5)!',
      'N2+ (13e-, Na=4, BO=2.5) > N2- (15e-, Na=5, BO=2.5)! Similarly O2+ (Na=5, BO=2.5) is far stronger than O2- (Na=7, BO=1.5).',
    ],
    examApplication:
      'Ranking H2, H2+, H2-, He2+ or comparing N2+ vs N2- stability and bond length when both compute identically to BO = 2.5.',
    iiserTips:
      'Why does fewer N_a break equal-BO ties? Recall Formula 32: every antibonding electron DESTABILIZES more than a bonding electron stabilizes -> so fewer N_a ALWAYS wins ties!',
    commonTrap:
      'Declaring N2+ and N2- equally stable (or picking N2- because it has more electrons!) despite N2- carrying an extra antibonding π* electron!',
    crossRefs: ['Module 7', 'Formula 32', 'Formula 35', 'Benchmark test-18'],
    isHighYield: true,
  },
  {
    id: 'f-35',
    chapterId: 4,
    moduleId: 7,
    category: 'Molecular Orbital Theory (LCAO)',
    title: 'The $14e^-$ $s\\text{–}p$ Mixing Crossover ($\\le 14e^-$ vs. $\\ge 15e^-$ Ordering)',
    latex: String.raw`\le 14e^-\;(\mathrm{Li_2 \dots N_2}):\; \sigma_{2s} < \sigma^*_{2s} < (\pi_{2p_x}=\pi_{2p_y}) < \sigma_{2p_z} < \pi^*_{2p} < \sigma^*_{2p_z}, \qquad \ge 15e^-\;(\mathrm{O_2, F_2, Ne_2}):\; \sigma_{2p_z} < \pi_{2p}`,
    description:
      'In lighter Period 2 nuclei (B, C, N), small 2s–2p energy spacing permits σ2s and σ2pz same-symmetry mixing, pushing σ2pz ABOVE degenerate π2px = π2py! By Oxygen (Z=8), nuclear charge widens the 2s–2p gap, shutting down mixing so σ2pz drops back below π2p.',
    variables: [
      { symbol: String.raw`\Delta E_{2s-2p}`, meaning: 'Subshell separation (tiny in B/C/N -> strong s-p mixing; huge in O/F/Ne -> weak mixing)', unit: 'Energy' },
    ],
    validity: [
      'Up to 14e- (B2 10, C2 12, N2 14, CO 14, CN- 14, NO+ 14): ALWAYS fill π_2p BEFORE σ_2pz!',
      'At 15e- and above (O2-like: NO 15, O2 16, F2 18, Ne2 20): fill σ_2pz BEFORE π_2p! (Watch NO 15e-: unpaired e- sits in π*2p -> paramagnetic BO = 2.5!).',
    ],
    examApplication:
      'Predicting HOMO & paramagnetism of B2 (unpaired in π2p -> paramagnetic!) and C2 (all paired in π2p -> diamagnetic, 2 π bonds only!).',
    iiserTips:
      'Think "O2 and up (Z >= 8) obey normal σ < π ordering; B2, C2, N2 flip π below σ"! Test B2 (10e-): σ1s2 σ*1s2 σ2s2 σ*2s2 π2px1 π2py1 -> TWO unpaired e- -> Paramagnetic!!',
    commonTrap:
      'Applying σ2pz < π2p to B2 or C2, which falsely predicts B2 to be diamagnetic (σ2pz2)!',
    crossRefs: ['Module 7', 'Formula 36', 'Formula 37', 'Table T06'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 08: BONDING IN HOMONUCLEAR & HETERONUCLEAR DIATOMICS
  // =====================================================================
  {
    id: 'f-36',
    chapterId: 4,
    moduleId: 8,
    category: 'Bonding in Homonuclear Diatomics',
    title: 'Period 2 Light Diatomics ($\\mathrm{Li}_2$ to $\\mathrm{N}_2$) & Pure-$\\pi$ $\\mathrm{C}_2$',
    latex: String.raw`\mathrm{BO}_{\text{volcano}} \approx 3.0 - 0.5\,|N_{\text{tot}} - 14|\;\;(8 \le N_{\text{tot}} \le 20), \qquad \mathrm{B_2}:\;\pi^1\pi^1\;(\text{Para}), \qquad \mathrm{C_2}:\;\pi^2\pi^2\;(2\pi,\text{ NO }\sigma!)`,
    description:
      'Because σ2s2 and σ*2s2 cancel completely in net bonding inside Li2–N2, bond order rises by +0.5 per added electron up to a maximum triple bond of 3.0 at N2 (14e-). Remarkably, dicarbon C2 holds all four valence bonding electrons inside degenerate π orbitals — a genuine double bond made purely of TWO π bonds with zero net σ bond!',
    variables: [
      { symbol: String.raw`\mathrm{B_2}\,(10e^-)`, meaning: 'BO = 1.0, two parallel unpaired electrons in π2px1 π2py1 -> μ = 2.83 BM', unit: 'Paramagnetic' },
      { symbol: String.raw`\mathrm{C_2}\,(12e^-)`, meaning: 'BO = 2.0, zero unpaired electrons -> diamagnetic 2π double bond', unit: 'Diamagnetic' },
    ],
    validity: [
      'Be2 (8e- -> BO=0), B2 (10e- -> BO=1.0, Para), C2 (12e- -> BO=2.0, Dia), N2 (14e- -> BO=3.0, 1σ+2π, Dia).',
      'Watch Lithium vs Be2: Li2 (6e-, BO=1.0) exists stably in gas phase (purple vapour), whereas Be2 (8e-, BO=0) is essentially unbound!',
    ],
    examApplication:
      'Favorite NCERT/IAT conceptual double-check: "Which molecule possesses a double bond composed solely of π bonds?" -> C2! Plus B2 paramagnetism.',
    iiserTips:
      'The 14e- Volcano formula (3 - 0.5|N - 14|) solves BO in 1 second across 95% of diatomics (check 10 -> 1, 12 -> 2, 14 -> 3, 15 -> 2.5, 16 -> 2, 17 -> 1.5, 18 -> 1, 20 -> 0) — ONLY beware CO+ (~3.5)!',
    commonTrap:
      'Thinking C2 has 1σ + 1π like ethene C=C, OR labeling B2 diamagnetic!',
    crossRefs: ['Module 8', 'Formula 35', 'Formula 37', 'Benchmark test-16', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-37',
    chapterId: 4,
    moduleId: 8,
    category: 'Bonding in Homonuclear Diatomics',
    title: 'Heavy Diatomics & Superoxide / Peroxide Redox Ladder ($\\mathrm{O}_2$ Series)',
    latex: String.raw`\mathrm{BO}:\; \mathrm{O_2^+}\,(2.5) > \mathrm{O_2}\,(2.0) > \mathrm{O_2^-}\,(1.5) > \mathrm{O_2^{2-}}\,(1.0), \qquad r(\text{pm}):\; 112 < 121 < 128 < 149`,
    description:
      'Removing electrons from antibonding π*2p orbitals of O2 raises bond order, strengthens bonding, and shrinks internuclear distance (O2+); adding electrons into π*2p weakens and stretches the O–O bond toward peroxide O2^2-, quenching paramagnetism cleanly.',
    variables: [
      { symbol: String.raw`\mathrm{O_2}\,(16e^-)`, meaning: 'Hund π*1 π*1 gives TWO unpaired spins (μ = 2.83 BM) -> explains liquid O2 paramagnetism!', unit: 'Paramagnetic' },
      { symbol: String.raw`\mathrm{O_2^-},\;\mathrm{O_2^{2-}}`, meaning: 'Superoxide KO2 (1 unpaired e-, 1.73 BM, yellow) vs Peroxide Na2O2 (0 unpaired e-, Dia)', unit: 'Ions' },
    ],
    validity: [
      'Superoxide KO2 is paramagnetic with BO = 1.5 (1 unpaired e- in π*2p); Sodium peroxide Na2O2 and BaO2 contain diamagnetic O2^2- with BO = 1.0!',
      'F2 (18e-, BO = 1.0, Diamagnetic); Ne2 (20e-, BO = 0, does NOT exist).',
    ],
    examApplication:
      'Ordering bond length / bond strength across [O2+, O2, O2-, O2^2-], spotting paramagnetic species among KO2 / Na2O2 / F2, and explaining why VBT failed on O2.',
    iiserTips:
      'Every electron added to O2 enters an ANTIBONDING π* orbital -> so adding e- makes O–O WEAKER and LONGER monotonically across O2+ -> O2 -> O2- -> O2^2-!',
    commonTrap:
      'Predicting O2- is diamagnetic or thinking O2^2- is paramagnetic — remember O2 has TWO π* slots: 1st extra e- leaves 1 unpaired (O2- Paramag), 2nd pairs it up (O2^2- Diamag)!',
    crossRefs: ['Module 8', 'Formula 34', 'Formula 35', 'Benchmark test-17', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-38',
    chapterId: 4,
    moduleId: 8,
    category: 'Bonding in Homonuclear Diatomics',
    title: 'Isoelectronic $14e^-$ CO Series & The Exceptional $\\mathrm{CO} \\to \\mathrm{CO}^+$ Shift',
    latex: String.raw`14e^-\;(\mathrm{BO} = 3,\text{ Dia}):\; \mathrm{N_2,\; CO,\; CN^-,\; NO^+,\; C_2^{2-}}, \qquad \mathrm{CO}\;(3.0) \xrightarrow{-e^-} \mathrm{CO^+}\;(\mathrm{BO} \approx 3.5!)`,
    description:
      'All five classic 14-electron diatomic species achieve closed-shell triple-bonded stability (BO = 3.0, diamagnetic). However, in polarized heteronuclear CO, Oxygen drops 2s/2p deeper in energy while Carbon’s lone-pair HOMO develops slight antibonding character; ionizing CO removes that weakly antibonding electron, INCREASING CO+ bond order to ~3.5!',
    variables: [
      { symbol: String.raw`\mathrm{CO}`, meaning: 'Dipole 0.11 D pointing slightly C- <- O+! Strong π-acceptor / σ-donor metal carbonyl ligand', unit: String.raw`1072\,\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Exception alert: 14e- volcano rule predicts 2.5 for any 13e- ion (correct for N2+ = 2.5!), yet FAILS specifically on CO -> CO+ (experimental BO = 3.5, shorter C–O bond 111.5 pm vs CO 112.8 pm)!',
      'Nitric oxide series follows standard rule cleanly: NO+ (14e-, BO=3.0) > NO (15e-, BO=2.5) > NO- (16e-, BO=2.0)!',
    ],
    examApplication:
      'Spot-the-outlier question: "In which pair does ionization INCREASE bond order: (a) N2->N2+, (b) O2->O2+, (c) NO->NO+, (d) CO->CO+?" -> BOTH O2, NO, AND CO increase!',
    iiserTips:
      'Pair CO -> CO+ separately in your notes! Remember WHY CO binds Metals via Carbon rather than Oxygen too: Carbon holds the high-energy σ lone-pair HOMO!',
    commonTrap:
      'Claiming CO -> CO+ lowers bond order to 2.5 by blind analogy with N2 -> N2+!',
    crossRefs: ['Module 8', 'Formula 36', 'Benchmark test-19', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-39',
    chapterId: 4,
    moduleId: 8,
    category: 'Bonding in Homonuclear Diatomics',
    title: 'HOMO Ionization Sign Diagnostic (Bond Strengthening vs. Weakening)',
    latex: String.raw`\text{Remove Bonding } e^- \implies \mathrm{BO}\downarrow,\; r\uparrow \;(\mathrm{N_2 \to N_2^+}), \qquad \text{Remove Antibonding } e^- \implies \mathrm{BO}\uparrow,\; r\downarrow \;(\mathrm{O_2 \to O_2^+},\; \mathrm{NO \to NO^+},\; \mathrm{F_2 \to F_2^+})`,
    description:
      'Predicts instantly whether cationic ionization lengthens or compresses a diatomic bond strictly from whether the Highest Occupied Molecular Orbital (HOMO) is bonding or antibonding (*).',
    variables: [
      { symbol: 'HOMO', meaning: 'Highest Occupied Molecular Orbital losing an electron upon X2 -> X2+ + e-', unit: 'Orbital' },
    ],
    validity: [
      'Bonding HOMO (loss WEAKENS/LENGTHENS bond, BO drops): H2, Li2, B2, C2, N2 (and CN- -> CN raises? Wait: CN- 14e- -> CN 13e- drops 3 -> 2.5!).',
      'Antibonding HOMO (loss STRENGTHENS/SHORTENS bond, BO rises): O2 (π* -> BO 2->2.5), NO (π* -> BO 2.5->3.0), F2 (π* -> BO 1->1.5), and anomalous CO (σ* -> 3.0->3.5)!',
      'Correspondingly, IE1(O2) = 1165 kJ/mol < IE1(O atom) = 1314 kJ/mol because O2 HOMO lies HIGHER (antibonding π*!) than free O 2p, whereas IE1(N2) = 1503 > IE1(N atom) = 1402 kJ/mol!',
    ],
    examApplication:
      'Explaining why O2 ionizes MORE easily than an isolated Oxygen atom while N2 holds its electron MORE tightly than isolated Nitrogen!',
    iiserTips:
      'Why does [O2]+[PtF6]- form cleanly when Xe/O2 meet PtF6? Because O2 loses an antibonding π*2p electron easily (lower IE1 = 12.07 eV vs N2 = 15.58 eV)!',
    commonTrap:
      'Assuming molecular ionization energy is always higher than isolated atomic IE1 (FALSE for O2 and NO!).',
    crossRefs: ['Module 8', 'Formula 37', 'Formula 38', 'Benchmark test-19'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 09: HYDROGEN BONDING & CONDENSED-PHASE ANOMALIES
  // =====================================================================
  {
    id: 'f-40',
    chapterId: 4,
    moduleId: 9,
    category: 'Hydrogen Bonding & Anomalies',
    title: 'Hydrogen Bond Formation Threshold, Geometry & Symmetric $[\\mathrm{F-H-F}]^-$',
    latex: String.raw`\mathrm{X}^{\delta -}\text{-}\mathrm{H}^{\delta +}\cdots \mathrm{Y}^{\delta -}\;(\mathrm{X,Y \in \{F, O, N\}}), \qquad E_{\text{H-bond}} \approx 10\text{-}40\,\mathrm{kJ\,mol^{-1}}, \qquad [\mathrm{F-H-F}]^- \approx 160\,\mathrm{kJ\,mol^{-1}}`,
    description:
      'When Hydrogen bonds covalently to an ultrasmall, strongly electronegative donor X (F, O, N; or heavily polarized Cl3C–H carbon!), proton deshielding enables strong dipole–electrostatic + partial covalent attraction toward an adjacent lone pair Y at nearly linear ~180° X–H···Y geometry.',
    variables: [
      { symbol: String.raw`\text{H-bond Strength}`, meaning: 'Individually scales with Δχ and small lone-pair compactness: F–H···F- >> F–H···F > O–H···O > N–H···N', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Why Chlorine rarely forms strong classical H-bonds despite χ(Cl) ≈ 3.16 ≈ N(3.04): Cl (3p shell) is TOO LARGE to concentrate surface negative charge density (EXCEPT when inductively multiplied in Chloral Hydrate CCl3CH(OH)2 or CHCl3 + acetone!).',
      'KHF2 exists cleanly as K+ [F–H–F]- (creating symmetric center H-bond ~160 kJ/mol!), whereas KHCl2, KHBr2, KHI2 are unstable!',
    ],
    examApplication:
      'Explaining why KHF2 exists while KHCl2 does not, why HCl forms negligible H-bonds compared to NH3, and why chloral hydrate CCl3CH(OH)2 refuses to lose H2O!',
    iiserTips:
      'Mnemonic for solid hydrogen-fluoride anomaly: KHF2 works ONLY because H-bonding inside linear centrosymmetric [F–H–F]- packs strong ~160 kJ/mol energy!',
    commonTrap:
      'Assuming HCl forms strong intermolecular H-bonds because χ(Cl) ≈ χ(N), OR assuming covalent bond breaking energy (<40 kJ/mol H-bond vs >400 kJ/mol O–H)!',
    crossRefs: ['Module 9', 'Formula 41', 'Formula 42', 'Benchmark test-20'],
    isHighYield: true,
  },
  {
    id: 'f-41',
    chapterId: 4,
    moduleId: 9,
    category: 'Hydrogen Bonding & Anomalies',
    title: 'Boiling Point, Enthalpy of Vaporization & Viscosity Inversions Across Hydrides',
    latex: String.raw`\text{G16 b.p.}: \mathrm{H_2O}\;(373) \gg \mathrm{H_2Te} > \mathrm{H_2Se} > \mathrm{H_2S}, \qquad \text{G17}: \mathrm{HF}\;(293) > \mathrm{HI} > \mathrm{HBr} > \mathrm{HCl}, \qquad \text{G15}: \mathrm{SbH_3}\;(256) > \mathrm{NH_3}\;(240) > \mathrm{AsH_3} > \mathrm{PH_3}`,
    description:
      'Intermolecular H-bonding networks spike boiling points of H2O, HF, and NH3 sharply above their Period 3 neighbors (H2S, HCl, PH3). However, descending to massive heavy congeners (SbH3, BiH3) causes van der Waals dispersion forces to overtake NH3’s weaker single H-bond per molecule!',
    variables: [
      { symbol: String.raw`\mathrm{H_2O > HF}`, meaning: 'Although single HF H-bond is stronger than single H2O bond, liquid water builds FOUR 3D H-bonds/molecule vs zigzag 1D HF chains!', unit: 'K' },
    ],
    validity: [
      'Also ranks Viscosity & Surface Tension of polyhydroxy alcohols: Glycerol (3 –OH) > Ethylene glycol (2 –OH) > Ethanol (1 –OH) >> Diethyl ether (0 H-bonds)!',
      'Acetic acid forms discrete symmetric cyclic H-bonded dimers in benzene/vapour phase -> observed molar mass = 120 g/mol (van ’t Hoff i ≈ 0.5)!',
    ],
    examApplication:
      'Exact IAT boiling point ordering trap for Group 15 (SbH3 > NH3 > AsH3 > PH3!), Group 17 (HF > HI > HBr > HCl!), and comparing H2O vs HF.',
    iiserTips:
      'Check WHERE the Period 2 hydride sits in b.p. for each column: Group 16 -> H2O is FIRST (373 K > all)! Group 17 -> HF is FIRST (293 K, narrowly beating HI 238 K)! Group 15 -> NH3 drops BELOW SbH3/BiH3 (weakest H-bond among the trio)!',
    commonTrap:
      'Putting HF > H2O in boiling point (true for SINGLE bond strength, FALSE for bulk b.p.!), OR ranking NH3 > SbH3 in Group 15!',
    crossRefs: ['Module 9', 'Formula 40', 'Formula 42', 'Table T08', 'Benchmark test-20'],
    isHighYield: true,
  },
  {
    id: 'f-42',
    chapterId: 4,
    moduleId: 9,
    category: 'Hydrogen Bonding & Anomalies',
    title: 'Intermolecular Association vs. Intramolecular Chelation Effects',
    latex: String.raw`\text{Intramolecular ring } \implies \text{b.p.}\downarrow,\;\text{water insolubility}\uparrow,\;\text{steam volatility}\uparrow \;\; (o\text{-nitrophenol vs } p\text{-nitrophenol})`,
    description:
      'Intramolecular hydrogen bonding closes a stable 5- or 6-membered internal chelate ring within a SINGLE molecule, shielding polar –OH / –NH groups from bonding with neighboring molecules or water. Conversely, intermolecular chains link molecules into high-boiling, viscous, water-miscible assemblies.',
    variables: [
      { symbol: 'o-Nitrophenol', meaning: 'Internal 6-membered H-bond ring -> discrete monomeric molecules -> steam volatile (separated cleanly by steam distillation!)', unit: 'Chelated' },
      { symbol: 'p-Nitrophenol', meaning: 'Extended intermolecular H-bond polymer -> higher melting/boiling point & higher water solubility', unit: 'Associated' },
    ],
    validity: [
      'Organic Acidity Rule: Maleic acid (cis-HOOC–CH=CH–COOH) loses its 1st proton FAR easier (Ka1 >> Fumaric!) because intramolecular H-bonding locks/stabilizes the hydrogen maleate monoanion; conversely Ka2 drops (Maleic Ka2 < Fumaric Ka2)!',
      'o-Hydroxybenzoic acid (Salicylic acid, pKa = 2.98!) is ~15x stronger acid than Benzoic (4.2) & p-hydroxybenzoic (4.5) via anion stabilization!',
    ],
    examApplication:
      'Steam-distillation separation of o- vs p-nitrophenol, Maleic vs Fumaric Ka1 / Ka2 crossover, and o-hydroxybenzoic acid acidity anomaly.',
    iiserTips:
      'Shortcut: Intramolecular chelation makes neutral molecules LESS sticky (more volatile, lower b.p.) yet stabilizes CONJUGATE MONO-ANIONS (boosting Ka1 dramatically while locking the 2nd H+ -> lowering Ka2)!',
    commonTrap:
      'Thinking o-nitrophenol boils higher than p-nitrophenol because "H-bonding always raises boiling point" — ONLY intermolecular H-bonding raises b.p.!',
    crossRefs: ['Module 9', 'Formula 40', 'Formula 41', 'Table T08'],
    isHighYield: true,
  },
  {
    id: 'f-43',
    chapterId: 4,
    moduleId: 9,
    category: 'Hydrogen Bonding & Anomalies',
    title: 'Ice Open-Cage Crystal Lattice & $4\\,^\\circ\\mathrm{C}$ Water Density Anomaly',
    latex: String.raw`\text{Ice (}0\,^\circ\mathrm{C}\text{)}: 4\text{ tetrahedral H-bonds/H}_2\mathrm{O} \implies \rho_{\text{ice}} = 0.917 < \rho_{\text{H}_2\mathrm{O}\,(4^\circ\mathrm{C})} = 1.000\,\mathrm{g\,cm^{-3}}`,
    description:
      'Solid ice locks every H2O oxygen inside a rigid 4-coordinate tetrahedral cage (two donor O–H bonds + two acceptor lone-pair O···H links at 276 pm), creating spacious hexagonal tunnels (~9% volume expansion) that make ice float. Melting collapses partial cages first, raising density up to 4 °C (277 K) before thermal expansion wins.',
    variables: [
      { symbol: '4', meaning: 'Exact maximum H-bonds coordinated per tetrahedral H2O in hexagonal ice I_h', unit: 'Bonds' },
      { symbol: '277 K', meaning: '4 °C maximum density temperature where cage-collapse contraction balances thermal expansion', unit: String.raw`\mathrm{K}` },
    ],
    validity: [
      'Upon melting at 0 °C, significant H-bond networks remain intact in liquid water (~3–3.5 H-bonds per molecule), exploding water’s specific heat and enthalpy of vaporization (40.7 kJ/mol).',
    ],
    examApplication:
      'Why ice floats on water, maximum coordination count of H-bonds formed by ONE H2O molecule (= 4, NOT 2!), and why water density peaks at 4 °C.',
    iiserTips:
      'Remember every H2O has TWO donor H atoms + TWO acceptor O lone pairs -> 2 + 2 = 4 tetrahedral H-bonds per molecule (ratio of H-bonds to H2O in ice crystal = 2 net shared bonds/mol, 4 local contacts per O)!',
    commonTrap:
      'Answering "2" when asked how many H-bonds a single water molecule forms in ice (it forms 4 contacts: 2 donated + 2 accepted!).',
    crossRefs: ['Module 9', 'Formula 41', 'Table T08'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'Kössel–Lewis Exceptions, Formal Charge & Fractional Bond Orders',
    subtitle: 'Octet Boundaries, Oxoanion Resonance & Back-Bonding (Module 01)',
    headers: ['Class / Species', 'Central e⁻ / Formal Charge / BO', 'Key Structural / Chemical Consequence'],
    rows: [
      ['Incomplete Octet (<8)', '$\\mathrm{BeCl_2\\,(4),\\; BF_3\\,(6),\\; AlCl_3\\,(6)}$', 'Strong Lewis acids; form polymers or dimers ($\\mathrm{Al_2Cl_6}$)'],
      ['Odd-Electron Radicals', '$\\mathrm{NO\\,(11),\\; NO_2\\,(17),\\; ClO_2\\,(19)}$', 'Paramagnetic; $\\mathrm{NO_2}$ dimerizes readily to diamagnetic $\\mathrm{N_2O_4}$'],
      ['Expanded Octet (>8)', '$\\mathrm{PF_5\\,(10),\\; SF_6\\,(12),\\; H_2SO_4\\,(12),\\; IF_7\\,(14)}$', 'Restricted strictly to Period 3+ (Period 2 C/N/O/F stay $\\le 8$)'],
      ['Boron Halide Acidity', '$\\mathrm{BI_3 > BBr_3 > BCl_3 > BF_3}$', '$2p\\pi\\text{–}2p\\pi$ F$\\to$B back-bonding clogs vacant $2p$ on $\\mathrm{BF_3}$'],
      ['Oxoanion Bond Orders', '$\\mathrm{CO_3^{2-}\\,(1.33) < SO_4^{2-}\\,(1.50) < ClO_4^-\\,(1.75)}$', 'Higher resonance BO yields shorter, stronger bonds'],
    ],
    keyTakeaway:
      'In $\\mathrm{HNO_3/NO_3^-}$, Nitrogen remains strictly 4-coordinate ($FC = +1$) because Period 2 lacks $2d$ orbitals; negative $FC$ always favors the more electronegative terminal O.',
  },
  {
    id: 't02',
    title: 'Lattice Stability, Fajans Polarization & Water Solubility Inversions',
    subtitle: 'Ionic Solids, Covalent Melting/Colour Drops & Size Mismatch (Module 02)',
    headers: ['Property / Series', 'Observed Quantitative / Stability Order', 'Governing Rule / Mechanism'],
    rows: [
      ['Lattice Energy $|U|$', '$\\mathrm{MgO\\,(3827) \\gg NaF\\,(910) > NaCl\\,(788) > CsI\\,(600)}$', 'Scales as $|z_+ z_-|/(r_+ + r_-)$; +2/-2 jumps $\\sim 4\\times$'],
      ['Covalent Character', '$\\mathrm{NaCl < MgCl_2 < AlCl_3\\,(Al_2Cl_6)}$; $\\mathrm{NaCl \\ll CuCl}$', 'Higher cation $q/r$ and pseudo-noble $d^{10}$ core polarize anion'],
      ['Halide Melting / Colour', '$\\mathrm{AgF\\,(white,\\,sol) \\to AgI\\,(yellow,\\,insol)}$', 'Rising anion polarizability shrinks HOMO–LUMO gap & raises covalency'],
      ['Grp 2 Carbonates Thermal', '$\\mathrm{BeCO_3 < MgCO_3 < CaCO_3 < SrCO_3 < BaCO_3}$', 'Smaller cation distorts $\\mathrm{CO_3^{2-}}$ easiest $\\implies$ lowest $\\Delta T$'],
      ['Grp 2 Solubility Split', '$\\mathrm{BeSO_4 > \\dots > BaSO_4}$ vs $\\mathrm{Be(OH)_2 < \\dots < Ba(OH)_2}$', 'Large-anion sulfates drop ($\\Delta_{\\text{hyd}}H$ controls); small-anion hydroxides rise'],
    ],
    keyTakeaway:
      'Remember Fajans + Solubility together: high polarization drops melting points/water solubility ($\\mathrm{AlCl_3}$ sublimes, $\\mathrm{AgI}$ precipitates) while mismatched ion sizes aid dissolution ($\\mathrm{LiI, BeSO_4, CsF}$).',
  },
  {
    id: 't03',
    title: 'Bond Enthalpy Anomalies, Vector Dipoles & Bond Angle Ladders',
    subtitle: 'Second-Period Repulsion & Multi-Factor Angle Rules (Module 03)',
    headers: ['Comparison Type', 'Verified Benchmark Ordering', 'Decisive Mechanism'],
    rows: [
      ['Single-Bond Strength', '$\\mathrm{Cl_2\\,(243) > Br_2\\,(193) > F_2\\,(158) > I_2\\,(151)}$', 'Short $\\mathrm{F-F}$ lone-pair clash weakens bond ($\\mathrm{S-S > O-O, P-P > N-N}$ too)'],
      ['Carbon Catenation', '$\\mathrm{C-C\\,(348) > Si-Si\\,(226) > Ge-Ge > Sn-Sn}$', 'Carbon carries NO lone pairs, preserving normal $n=2$ dominance'],
      ['Lone-Pair Dipole Shift', '$\\mathrm{NH_3\\,(1.47\\,D) \\gg NF_3\\,(0.23\\,D)}$', 'Vector alignment in $\\mathrm{NH_3}$ vs opposition in $\\mathrm{NF_3}$'],
      ['Chloromethane Dipoles', '$\\mathrm{CH_3Cl\\,(1.87) > CH_2Cl_2\\,(1.60) > CHCl_3\\,(1.04) > CCl_4\\,(0)}$', 'Increasing opposing $\\mathrm{C-Cl}$ vectors cancel net resultant'],
      ['Isomer Dipoles (Ortho–Para)', '$o\\text{-}\\mathrm{C_6H_4Cl_2}\\,(\\sqrt{3}\\mu_0) > m\\,(\\mu_0) > p\\,(0)$', 'Resultant vector $\\mu = 2\\mu_0\\cos(\\theta/2)$ at $60^\\circ, 120^\\circ, 180^\\circ$'],
      ['Angle Hierarchy', '$\\mathrm{NO_2^+(180^\\circ) > NO_2(134^\\circ) > NO_2^-(115^\\circ)}$', 'Odd $e^-$ repels less than full lp; $\\mathrm{Cl_2O\\,(110.9^\\circ) > H_2O > OF_2\\,(103.2^\\circ)}$'],
    ],
    keyTakeaway:
      'Symmetry kills net molecular dipole ($\\mathrm{CO_2, BF_3, CCl_4, PCl_5, SF_6, XeF_2, XeF_4, PCl_3F_2} = 0$) even when individual bonds are fiercely polar.',
  },
  {
    id: 't04',
    title: 'Complete VSEPR Steric Number (2–7) Shape & Lone-Pair Blueprint',
    subtitle: 'Electron Domain Geometry, Lone-Pair Slot & Benchmark Examples (Module 04)',
    headers: ['$SN$ (Hybrid)', 'bp + lp Split', 'Molecular Shape & Angles', 'Benchmark Examples'],
    rows: [
      ['2 ($sp$)', '2 + 0', 'Linear ($180^\\circ$)', '$\\mathrm{BeCl_2(g), CO_2, N_2O, NO_2^+, C_2H_2}$'],
      ['3 ($sp^2$)', '3 + 0 / 2 + 1', 'Trig Planar ($120^\\circ$) / Bent ($<120^\\circ$)', '$\\mathrm{BF_3, SO_3, CO_3^{2-}}$ / $\\mathrm{SO_2, O_3, SnCl_2, NO_2^-}$'],
      ['4 ($sp^3$)', '4 + 0 / 3 + 1 / 2 + 2', 'Td ($109.5^\\circ$) / Pyramidal ($107^\\circ$) / Bent ($104.5^\\circ$)', '$\\mathrm{CH_4, SO_4^{2-}, PCl_4^+}$ / $\\mathrm{NH_3, XeO_3, H_3O^+}$ / $\\mathrm{H_2O, Cl_2O, OF_2}$'],
      ['5 ($sp^3d$)', '5 + 0 / 4 + 1 / 3 + 2 / 2 + 3', 'TBP / Seesaw / T-shape ($87.5^\\circ$) / Linear ($180^\\circ$)', '$\\mathrm{PCl_5, PCl_3F_2}$ / $\\mathrm{SF_4, XeO_2F_2}$ / $\\mathrm{ClF_3, BrF_3}$ / $\\mathrm{XeF_2, I_3^-}$'],
      ['6 ($sp^3d^2$)', '6 + 0 / 5 + 1 / 4 + 2', 'Octahedral ($90^\\circ$) / Sq. Pyramidal / Sq. Planar ($90^\\circ$)', '$\\mathrm{SF_6, PCl_6^-}$ / $\\mathrm{BrF_5, XeOF_4}$ / $\\mathrm{XeF_4, ICl_4^-}$'],
      ['7 ($sp^3d^3$)', '7 + 0 / 6 + 1', 'Pentagonal Bipyramidal / Distorted Oh', '$\\mathrm{IF_7}$ ($r_{\\text{eq}}>r_{\\text{ax}}$) / $\\mathrm{XeF_6}$ (watch regular $O_h$ $\\mathrm{TeCl_6^{2-}}$!)'],
    ],
    keyTakeaway:
      'Every $SN=5$ lone pair MUST sit in an equatorial $120^\\circ$ slot, while 2 lone pairs in $SN=6$ lock trans ($180^\\circ$) yielding strictly Square Planar symmetry ($\\mu = 0$).',
  },
  {
    id: 't05',
    title: 'VBT Overlap, Coulson, Bent & Drago Hybridisation Rules',
    subtitle: 'Orbital Mixing Components, Solid Self-Ionization & Stereochemistry (Modules 05–06)',
    headers: ['Principle / Species', 'Governing Rule / Formula', 'Critical IAT Application / Exception'],
    rows: [
      ['Zero Overlap ($z$-axis)', '$s+p_x,\\; s+p_y,\\; p_z+p_x,\\; s+d_{xy} \\implies S = 0$', 'Symmetric $+$/$-$ lobes cancel identically; NO bond forms'],
      ['Directional $\\sigma$ / $\\pi$', '$p\\text{-}p\\,\\sigma > s\\text{-}p\\,\\sigma > s\\text{-}s\\,\\sigma > p\\text{-}p\\,\\pi$', 'H2 ($1s-1s$) stays tiny/strong; same-$n$ axial $p-p$ wins'],
      ['Participating $d$-Orbital', '$dsp^2\\,(d_{x^2-y^2}),\\; sp^3d\\,(d_{z^2}),\\; sp^3d^2\\,(d_{z^2}+d_{x^2-y^2})$', '$t_{2g}$ ($d_{xy}, d_{xz}, d_{yz}$) do NOT lie along $\\sigma$ axes'],
      ['Coulson % $s$-Character', '$s = \\cos\\theta/(\\cos\\theta - 1)$; $\\mathrm{H_2O}$ $104.5^\\circ \\to 20\\%\\,s\\,(sp^4)$', 'Extra $s$-character moves into lone pairs ($30\\%$ each in $\\mathrm{H_2O}$)'],
      ['Drago Heavy Hydrides', '$\\mathrm{PH_3}\\,(93.5^\\circ),\\; \\mathrm{H_2S}\\,(92.1^\\circ)$ unhybridized', 'Fails once protonated ($\\mathrm{PH_4^+}$ is $sp^3$) or bonded to F ($\\mathrm{PF_3}$ $sp^3$)'],
      ['Solid State Ionization', '$\\mathrm{PCl_5}(s) = \\mathrm{PCl_4^+ PCl_6^-}$; $\\mathrm{N_2O_5}(s) = \\mathrm{NO_2^+ NO_3^-}$', 'Hybrid changes across phase! $\\mathrm{PBr_5}(s) = \\mathrm{PBr_4^+ Br^-}$'],
    ],
    keyTakeaway:
      'Conjugated lone pairs (Amide, Pyrrole, Aniline) occupy pure $p$-orbitals ($sp^2$ N), and cumulenes with EVEN double bonds (allene) lock terminal $\\mathrm{CH_2}$ planes at $90^\\circ$.',
  },
  {
    id: 't06',
    title: 'Complete Molecular Orbital Matrix ($\\mathrm{H}_2$ to $\\mathrm{Ne}_2$, $\\mathrm{CO}$, $\\mathrm{NO}$)',
    subtitle: 's–p Mixing Crossover, Bond Order, Parity & Spin Magnetism (Modules 07–08)',
    headers: ['Species ($N_{\\text{tot}}$)', 'Valence Configuration / Filling', 'Bond Order ($BO$)', 'Magnetism ($n$) & Special Note'],
    rows: [
      ['$\\mathrm{H_2^+\\,(1),\\; H_2\\,(2),\\; H_2^-\\,(3)}$', '$\\sigma_{1s}^1$; $\\sigma_{1s}^2$; $\\sigma_{1s}^2\\sigma^{*1}_{1s}$', '$0.5,\\; 1.0,\\; 0.5$', 'Stability tie: $\\mathrm{H_2^+} > \\mathrm{H_2^-}$ (fewer $N_a$!)'],
      ['$\\mathrm{He_2\\,(4),\\; Be_2\\,(8),\\; Ne_2\\,(20)}$', 'Equal $N_b = N_a$', '$0$', 'Non-existent unstable molecules ($|\\Delta E^*| > |\\Delta E_b|$)'],
      ['$\\mathrm{B_2\\,(10)}$ ($\\pi < \\sigma$)', '$\\sigma_{2s}^2 \\sigma^{*2}_{2s}\\, \\pi_{2p_x}^1 \\pi_{2p_y}^1$', '$1.0$', 'PARAMAGNETIC ($n=2$, $2.83\\text{ BM}$) proves $s\\text{–}p$ mixing!'],
      ['$\\mathrm{C_2\\,(12)}$ ($\\pi < \\sigma$)', '$\\sigma_{2s}^2 \\sigma^{*2}_{2s}\\, \\pi_{2p_x}^2 \\pi_{2p_y}^2$', '$2.0$', 'Diamagnetic ($n=0$); pure TWO $\\pi$ bonds, zero net $\\sigma$!'],
      ['$\\mathrm{N_2\\,(14),\\; N_2^+\\,(13),\\; N_2^-\\,(15)}$', '$\\dots\\pi^4\\sigma_{2p_z}^2$ ($1\\sigma + 2\\pi$)', '$3.0,\\; 2.5,\\; 2.5$', 'Equal-BO tie: $\\mathrm{N_2^+}$ ($N_a=4$) beats $\\mathrm{N_2^-}$ ($N_a=5$)'],
      ['$\\mathrm{O_2^+\\,(15),\\; O_2\\,(16),\\; O_2^-\\,(17),\\; O_2^{2-}\\,(18)}$', '$\\sigma_{2p_z} < \\pi_{2p}$, HOMO $= \\pi^*_{2p}$', '$2.5,\\; 2.0,\\; 1.5,\\; 1.0$', '$\\mathrm{O_2}$ ($n=2$ Para), $\\mathrm{O_2^+/O_2^-}$ ($n=1$ Para), $\\mathrm{O_2^{2-}}$ Dia!'],
      ['$\\mathrm{CO\\,(14),\\; CO^+\\,(13),\\; NO\\,(15),\\; NO^+\\,(14)}$', 'Heteronuclear $14e^- \\to 15e^-$', '$\\mathrm{CO}\\;3.0 \\to \\mathrm{CO^+}\\;3.5$', 'Ionizing $\\mathrm{CO}$ or $\\mathrm{NO}$ removes $\\sigma^*/\\pi^*$ HOMO -> $BO\\uparrow$!'],
    ],
    keyTakeaway:
      'Remember both MO parity inversions ($\\pi_{2p}$ is ungerade $u$, $\\pi^*_{2p}$ is gerade $g$) and the golden $14e^-$ boundary separating $\\mathrm{N_2}$ from $\\mathrm{O_2}$.',
  },
  {
    id: 't07',
    title: 'Hydrogen Bonding, Vapor Association & Physical Inversions',
    subtitle: 'Boiling Points, Viscosity, Chelation & Acid/Crystal Effects (Module 09)',
    headers: ['System / Property', 'Exact Experimental Sequence', 'Chemical & Structural Explanation'],
    rows: [
      ['Group 16 Hydride b.p.', '$\\mathrm{H_2O\\,(373\\,K) \\gg H_2Te > H_2Se > H_2S}$', 'Four tetrahedral H-bonds/molecule lock liquid $\\mathrm{H_2O}$ strongly'],
      ['Group 17 Hydride b.p.', '$\\mathrm{HF\\,(293\\,K) > HI > HBr > HCl}$', 'Linear zigzag HF chains beat heavy HI dispersion; stays below $\\mathrm{H_2O}$!'],
      ['Group 15 Hydride b.p.', '$\\mathrm{SbH_3\\,(256\\,K) > NH_3\\,(240\\,K) > AsH_3 > PH_3}$', 'Weak N–H···N loses to heavy $5s/5p$ dispersion in $\\mathrm{SbH_3}$'],
      ['Symmetrical H-Bond', '$\\mathrm{KHF_2} = \\mathrm{K^+ [F-H-F]^-}$ ($160\\text{ kJ/mol}$)', 'Absent in $\\mathrm{KHCl_2, KHBr_2, KHI_2}$ (large halides shield poorly)'],
      ['Chelation / Isomers', '$o$-Nitrophenol volatile; Maleic $K_{a1} \\gg$ Fumaric', 'Intramolecular 6-ring cuts intermolecular pull & stabilizes monoanion'],
    ],
    keyTakeaway:
      'Notice water boils $80\\text{ K}$ HIGHER than HF because $\\mathrm{H_2O}$ donates 2 H and accepts 2 lone pairs ($4$ bonds/molecule), whereas HF forms linear 1D chains ($2$ bonds/molecule).',
  },
  {
    id: 't08',
    title: 'Multi-Concept Bridges: Bond Order, Stability, Colour & Polarity Checks',
    subtitle: 'Rapid End-Game Checklists for IAT Multi-Statement Questions',
    headers: ['Question Prompt Style', 'Fast Diagnostic Rule', 'Common Trap to Reject'],
    rows: [
      ['Equal-atom shape pair?', 'Compare ($bp, lp$) tuple via $SN = \\frac{1}{2}(V+M-C+A)$', 'Guessing $I_3^-$ is bent like $O_3$ ($I_3^-$ is Linear 2+3!)'],
      ['Paramagnetic test?', 'Count odd $T$ first, then check $\\mathrm{B_2, O_2, O_2^+, O_2^-, KO_2, S_2}$', 'Forgetting $C_2$ and $O_2^{2-}$ ($\\mathrm{Na_2O_2}$) are BOTH diamagnetic!'],
      ['Higher melting point?', 'Ionic crystal ($\\mathrm{NaCl}$ $801^\\circ$) beats Fajans covalent ($\\mathrm{AlCl_3}$ $192^\\circ$)', 'Using higher $+3$ charge blindly to rank covalent $\\mathrm{AlCl_3 > NaCl}$'],
      ['Bond length shrinkage?', 'Check $BO\\uparrow$ ($\\mathrm{N_2 < N_2^+}$; $\\mathrm{O_2^+ < O_2 < O_2^- < O_2^{2-}}$; $\\mathrm{CO^+ < CO}$)', 'Applying $BO=2.5$ blindly to $\\mathrm{CO^+}$ or flipping $\\mathrm{O_2^+}$ length'],
      ['Solvent boiling / $K_a$?', 'Distinguish Intermolecular (b.p. $\\uparrow$) vs Intramolecular (volatile, $K_{a1}\\uparrow$)', 'Treating all H-bonds as elevating boiling point indiscriminately'],
    ],
    keyTakeaway:
      'Always evaluate PHASE (gas vs solid), OXIDATION/CHARGE (M+ vs M), and ORBITALS AVAILABLE (Period 2 <= 4 bonds vs Period 3+) before locking an IAT answer.',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Kössel–Lewis & Resonance',
    severity: 'critical',
    title: 'Drawing Pentavalent Nitrogen ($10e^-$) in $\\mathrm{HNO}_3$ or $\\mathrm{NO}_3^-$',
    description: 'Using N=O double bonds indiscriminately to zero out Nitrogen Formal Charge.',
    wrongAssumption: 'Drawing $\\mathrm{HO-N(=O)_2}$ with five covalent bonds around central N to make $FC(\\mathrm{N}) = 0$.',
    correctRule: 'Period 2 Nitrogen has ONLY 4 valence orbitals ($2s + 2p^3$), making max covalency 4 ($FC(\\mathrm{N}) = +1$ bonded via dative $\\mathrm{N^+-O^-}$ link; oxidation state remains $+5$).',
    trapScenario: 'Asked maximum covalency of N in $\\mathrm{N_2O_5}$ or selecting the valid Lewis form of nitrate.',
  },
  {
    id: 'trap-02',
    category: 'Kössel–Lewis & Resonance',
    severity: 'high',
    title: 'Confusing Formal Charge ($+1$) with Oxidation State ($-3$) in $\\mathrm{NH}_4^+$',
    description: 'Equating Lewis Formal Charge bookkeeping with electronegativity-weighted oxidation state.',
    wrongAssumption: 'Assuming Formal Charge equals Oxidation Number on central N or Ozone oxygens.',
    correctRule: 'Formal Charge splits bonds 50–50 ($\\mathrm{NH_4^+}$ N: $FC = +1$); Oxidation State gives ALL bonding $e^-$ to more-EN partner ($\\mathrm{NH_4^+}$ N: $O.S. = -3$). In $\\mathrm{O_3}$, $O.S. = 0$ avg while $FC = (0, +1, -1)$!',
    trapScenario: 'Paired MCQ testing $FC$ vs Oxidation State of N in ammonium and Cl in perchlorate.',
  },
  {
    id: 'trap-03',
    category: 'Kössel–Lewis & Resonance',
    severity: 'high',
    title: 'Ranking $\\mathrm{BF}_3 > \\mathrm{BCl}_3 > \\mathrm{BBr}_3 > \\mathrm{BI}_3$ as Lewis Acids',
    description: 'Using Fluorine electronegativity inductive pull instead of $p\\pi\\text{–}p\\pi$ back-donation.',
    wrongAssumption: 'Thinking strongly electronegative F withdraws electrons hardest to leave B most electron-poor.',
    correctRule: 'Optimal $2p\\pi\\text{–}2p\\pi$ F $\\to$ B back-bonding saturates Boron’s empty $2p$ orbital best, making actual Lewis acidity strictly $\\mathrm{BI_3 > BBr_3 > BCl_3 > BF_3}$!',
    trapScenario: 'Ordering boron trihalide enthalpy of adduct formation with pyridine or trimethylamine.',
  },
  {
    id: 'trap-04',
    category: 'Kössel–Lewis & Resonance',
    severity: 'medium',
    title: 'Treating Resonance Contributors as Fast-Equilibrating Isomers',
    description: 'Interpreting the double-headed resonance arrow ($\\leftrightarrow$) as a dynamic chemical equilibrium.',
    wrongAssumption: 'Believing carbonate $\\mathrm{CO_3^{2-}}$ flips rapidly between one short C=O and two long C–O bonds.',
    correctRule: 'Canonical structures are purely hypothetical pencil sketches; the molecule sits permanently as ONE symmetric lower-energy hybrid with three equal $1.33$-order C–O bonds.',
    trapScenario: 'Assertion–Reason testing whether canonical forms can be trapped separately at ultra-low temperature (FALSE!).',
  },
  {
    id: 'trap-05',
    category: 'Ionic & Born–Haber',
    severity: 'high',
    title: 'Stoichiometry & Lattice Sign Slips in Born–Haber $\\mathrm{MgCl}_2$ / $\\mathrm{MgO}$',
    description: 'Halving $\\Delta_{\\text{diss}}H(\\mathrm{Cl}_2)$ blindly for $MX_2$ salts or inverting NCERT $+U_{\\text{lattice}}$ sign.',
    wrongAssumption: 'Using $\\frac{1}{2}\\Delta_{\\text{diss}}H(\\mathrm{Cl}_2)$ for $\\mathrm{MgCl_2}$ or writing $U_{\\text{form}} > 0$.',
    correctRule: 'One mole of $\\mathrm{MgCl_2}$ consumes ONE full mole of $\\mathrm{Cl_2}$ ($2 \\times \\frac{1}{2}$) and adds TWO $\\Delta_{eg}H(\\mathrm{Cl})$; $\\mathrm{MgO}$ sums endothermic $\\Delta_{eg}H_1 + \\Delta_{eg}H_2(\\mathrm{O}) = +639\\text{ kJ/mol}$!',
    trapScenario: 'Numerical Born–Haber unknown variable extraction giving $5$ step enthalpies with stoichiometric clues.',
  },
  {
    id: 'trap-06',
    category: 'Ionic & Born–Haber',
    severity: 'critical',
    title: 'Ranking $\\mathrm{AlCl}_3$ m.p. Above $\\mathrm{NaCl}$ & Expecting $\\mathrm{CuCl}$ Like $\\mathrm{NaCl}$',
    description: 'Ignoring Fajans polarization in small $+3$ cations and $d^{10}$ pseudo-noble cations.',
    wrongAssumption: 'Thinking $+3$ charge automatically creates a higher-melting ionic lattice than $+1$ $\\mathrm{NaCl}$.',
    correctRule: 'Tiny high-charge $\\mathrm{Al^{3+}}$ polarizes $\\mathrm{Cl^-}$ into discrete volatile molecular $\\mathrm{Al_2Cl_6}$ ($192\\,^\\circ\\text{C} \\ll \\mathrm{NaCl}\\;801\\,^\\circ\\text{C}$), and $3d^{10}$ $\\mathrm{Cu^+}$ makes $\\mathrm{CuCl}$ covalent/insoluble unlike $\\mathrm{NaCl}$!',
    trapScenario: 'Ordering melting points among $\\mathrm{NaCl, MgCl_2, AlCl_3}$ or contrasting $\\mathrm{CuCl}$ vs $\\mathrm{NaCl}$ solubility.',
  },
  {
    id: 'trap-07',
    category: 'Ionic & Born–Haber',
    severity: 'high',
    title: 'Claiming $\\mathrm{BaSO}_4$ Dissolves Better Than $\\mathrm{MgSO}_4$ (Group 2 Inversion)',
    description: 'Using the Group 2 hydroxide solubility increase down the column for sulfates.',
    wrongAssumption: 'Saying all Group 2 salts increase in water solubility descending Be $\\to$ Ba.',
    correctRule: 'Large sulfate anion makes $U_{\\text{lattice}}$ drop slowly while $|\\Delta_{\\text{hyd}}H|$ drops steeply -> $\\mathrm{BeSO_4 > MgSO_4 \\gg CaSO_4 > BaSO_4}$ (opposite to $\\mathrm{Be(OH)_2 < Ba(OH)_2}$!).',
    trapScenario: 'Matched-pair Group 2 question comparing trends of $\\mathrm{M(OH)_2}$ vs $\\mathrm{MSO_4}$ in water.',
  },
  {
    id: 'trap-08',
    category: 'Bond Parameters & Dipole',
    severity: 'critical',
    title: 'Ordering Halogen Single Bond Dissociation as $\\mathrm{F}_2 > \\mathrm{Cl}_2 > \\mathrm{Br}_2 > \\mathrm{I}_2$',
    description: 'Applying monotonic atomic radius bond-shortening straight to Fluorine.',
    wrongAssumption: 'Smaller $\\mathrm{F-F}$ distance must produce the strongest single covalent bond among halogens.',
    correctRule: 'Short $\\mathrm{F-F}$ ($142\\text{ pm}$) crowds three non-bonding lone pairs on each atom, crushing BDE below $\\mathrm{Br_2}$: actual order is $\\mathrm{Cl_2\\,(243) > Br_2\\,(193) > F_2\\,(158) > I_2\\,(151)}$!',
    trapScenario: 'True/false or decreasing-BDE list across all four halogens.',
  },
  {
    id: 'trap-09',
    category: 'Bond Parameters & Dipole',
    severity: 'critical',
    title: 'Choosing $\\mu(\\mathrm{NF}_3) > \\mu(\\mathrm{NH}_3)$ or $\\mathrm{CH}_2\\mathrm{Cl}_2 > \\mathrm{CH}_3\\mathrm{Cl}$',
    description: 'Relying on individual bond $\\Delta\\chi$ without summing 3D lone-pair/ligand vectors.',
    wrongAssumption: 'Greater N–F electronegativity gap makes $\\mathrm{NF_3}$ more polar overall than $\\mathrm{NH_3}$.',
    correctRule: 'Orbital lone-pair dipole adds with three N$\\leftarrow$H vectors in $\\mathrm{NH_3}$ ($1.47\\text{ D}$) but OPPOSES three N$\\to$F vectors in $\\mathrm{NF_3}$ ($0.23\\text{ D}$)! Also $\\mathrm{CH_3Cl\\,(1.87) > CH_2Cl_2\\,(1.60) > CHCl_3\\,(1.04) > CCl_4\\,(0)}$.',
    trapScenario: 'Vector-dipole ranking across ammonia, nitrogen trifluoride, and chloromethanes.',
  },
  {
    id: 'trap-10',
    category: 'Bond Parameters & Dipole',
    severity: 'high',
    title: 'Treating Zero-Dipole Molecules ($\\mathrm{XeF}_4, \\mathrm{CO}_2$) or $\\mathrm{OF}_2/\\mathrm{Cl}_2\\mathrm{O}$ Angles Wrongly',
    description: 'Equating $\\mu = 0$ with nonpolar bonds, OR ignoring bulky Cl–Cl repulsion in $\\mathrm{Cl_2O}$.',
    wrongAssumption: 'Saying molecules with central lone pairs cannot have $\\mu = 0$, or predicting $\\mathrm{Cl_2O < H_2O}$.',
    correctRule: 'Square planar $\\mathrm{XeF_4}$ and linear $\\mathrm{XeF_2}$ cancel identically ($\\mu = 0$); bulky $\\mathrm{Cl-Cl}$ steric push opens $\\mathrm{Cl_2O}$ ($110.9^\\circ$) ABOVE $\\mathrm{H_2O}$ ($104.5^\\circ$) $>$ $\\mathrm{OF_2}$ ($103.2^\\circ$)!',
    trapScenario: 'Finding the ONLY polar/angle-widened molecule among $\\mathrm{Cl_2O, OF_2, H_2O}$ or $\\mathrm{XeF_2, XeF_4, SF_4}$.',
  },
  {
    id: 'trap-11',
    category: 'VSEPR Theory',
    severity: 'critical',
    title: 'Adding Divalent Oxygen ($\\mathrm{O, S}$) Into $M$ in Steric Number Equation',
    description: 'Treating all attached atoms identically inside $SN = \\frac{1}{2}(V + M - C + A)$.',
    wrongAssumption: 'Setting $M = 4$ on $\\mathrm{SO_4^{2-}}$ or $M = 5$ on $\\mathrm{XeOF_4}$.',
    correctRule: 'ONLY monovalent ligands ($\\text{H, F, Cl, Br, I, OH}$) add to $M$; divalent $\\text{O, S}$ take $M = 0$ cleanly ($\\mathrm{XeOF_4}: \\frac{1}{2}(8 + 4) = 6$, Square Pyramidal)!',
    trapScenario: 'Computing geometry and lone-pair count for $\\mathrm{XeO_2F_2, XeOF_4, SOF_4, IO_2F_2^-}$.',
  },
  {
    id: 'trap-12',
    category: 'VSEPR Theory',
    severity: 'critical',
    title: 'Placing TBP Lone Pairs Axial & Reversing $\\mathrm{PCl}_5$ vs. $\\mathrm{IF}_7$ Bond Lengths',
    description: 'Ignoring $90^\\circ$ clash counts in $SN=5$ and 5-ring steric compression in $SN=7$.',
    wrongAssumption: 'Putting lone pairs axial in $\\mathrm{SF_4 / ClF_3}$ or expecting $\\mathrm{IF_7}$ axial bonds to be longer like $\\mathrm{PCl_5}$.',
    correctRule: '$SN=5$ lone pairs ALWAYS take $120^\\circ$ equatorial slots (2 clashes vs 3). In $\\mathrm{PCl_5}$, axial ($219\\text{ pm}$) $>$ eq ($204\\text{ pm}$); in $\\mathrm{IF_7}$, crowded equatorial bonds invert longer: eq ($186\\text{ pm}$) $>$ ax ($179\\text{ pm}$)!',
    trapScenario: 'Dual comparison asking bond lengths inside $\\mathrm{PCl_5}$ vs $\\mathrm{IF_7}$ and shape of $\\mathrm{ClF_3 / I_3^-}$.',
  },
  {
    id: 'trap-13',
    category: 'VSEPR Theory',
    severity: 'high',
    title: 'Calling $\\mathrm{XeF}_6$ Regular Octahedral & Ignoring Active-LP Exceptions',
    description: 'Counting only 6 F ligands around Xe without checking its 7th stereochemical lone pair.',
    wrongAssumption: 'Equating $\\mathrm{XeF_6}$ with $\\mathrm{SF_6}$ or saying $\\mathrm{[TeCl_6]^{2-}}$ is also distorted.',
    correctRule: 'Gas-phase $\\mathrm{XeF_6}$ ($6\\text{ bp} + 1\\text{ lp}$) is Distorted / Capped Octahedral ($\\mu > 0$), whereas heavy-halide $\\mathrm{[TeCl_6]^{2-}}$ & $\\mathrm{[BrF_6]^-}$ keep an inert spherical $s^2$ lone pair -> Regular $O_h$!',
    trapScenario: 'Which $AX_6E_1$ species preserves perfect octahedral symmetry in solid/solution vs distorted $\\mathrm{XeF_6}$?',
  },
  {
    id: 'trap-14',
    category: 'Valence Bond Theory',
    severity: 'high',
    title: 'Predicting $s + p_x$ Zero-Overlap Bonding & $s$–$s > p$–$p$ Extent',
    description: 'Missing sign-cancellation geometry along the internuclear $z$-axis.',
    wrongAssumption: 'Thinking $s + p_x$ forms a weak $\\pi$ bond or $2s-2s$ overlaps stronger than $2p_z-2p_z$.',
    correctRule: 'Positive and negative $p_x$ lobes cancel identically against spherical $s$ ($S = 0$, NO bond!). Within the same shell $n$: $p-p\\;\\sigma > s-p\\;\\sigma > s-s\\;\\sigma > p-p\\;\\pi$.',
    trapScenario: 'VBT orbital-diagram MCQ testing which combination produces strictly zero net overlap ($S = 0$).',
  },
  {
    id: 'trap-15',
    category: 'Hybridisation',
    severity: 'high',
    title: 'Selecting $t_{2g}$ ($d_{xy}, d_{xz}$) Inside $sp^3d$ / $sp^3d^2$ & Calling $\\mathrm{PH}_3$ $sp^3$',
    description: 'Picking random $d$-orbitals for hypervalent shapes or ignoring Drago’s Rule in Period 3+ hydrides.',
    wrongAssumption: 'Saying $sp^3d$ uses $d_{xy}$ and $\\mathrm{PH_3 / H_2S}$ are $sp^3$ hybridized.',
    correctRule: '$sp^3d$ strictly uses axial $d_{z^2}$; $sp^3d^2$ uses $d_{z^2} + d_{x^2-y^2}$; $dsp^2$ uses $d_{x^2-y^2}$. Drago’s rule leaves $\\mathrm{PH_3}\\;(93.5^\\circ)$ and $\\mathrm{H_2S}\\;(92.1^\\circ)$ UNHYBRIDIZED pure-$p$!',
    trapScenario: 'Dual trick pairing $\\mathrm{PH_3}$ (unhybridized) with $\\mathrm{PH_4^+}$ ($sp^3$) or identifying exact $d$-orbital in $\\mathrm{PCl_5}$!',
  },
  {
    id: 'trap-16',
    category: 'Hybridisation',
    severity: 'high',
    title: 'Putting Fluorines Equatorial in $\\mathrm{PCl}_3\\mathrm{F}_2$ or Misreading Allene/Amide',
    description: 'Ignoring Bent’s rule electronegative p-preference, conjugation delocalization, and $sp$ orthogonal $\\pi$ systems.',
    wrongAssumption: 'Thinking Allene ($\\mathrm{H_2C=C=CH_2}$) is flat, Pyrrole/Amide N is $sp^3$, or $\\mathrm{PCl_3F_2}$ has $\\mu > 0$.',
    correctRule: 'Bent’s rule places BOTH F axial in $\\mathrm{PCl_3F_2}$ ($\\mu = 0$); Pyrrole & Amide N delocalize lp in pure-$p$ ($sp^2$ N!); Allene twists terminal $\\mathrm{CH_2}$ planes $90^\\circ$ perpendicular!',
    trapScenario: 'Check coplanarity of all atoms in Allene vs 1,3-Butadiene vs Acetamide.',
  },
  {
    id: 'trap-17',
    category: 'Hybridisation',
    severity: 'critical',
    title: 'Assigning Gas-Phase $sp^3d$ to Solid $\\mathrm{PCl}_5(s)$ (or $sp$ to Solid $\\mathrm{BeCl}_2$)',
    description: 'Ignoring crystalline lattice self-ionization and polymeric bridging in the solid phase.',
    wrongAssumption: 'Assuming hybridization stays invariant from gas phase to crystal lattice.',
    correctRule: 'Solid $\\mathrm{PCl_5}$ ionizes to $\\mathrm{[PCl_4]^+(sp^3)[PCl_6]^-(sp^3d^2)}$; $\\mathrm{PBr_5(s) = [PBr_4]^+ Br^-}$; $\\mathrm{BeCl_2(s)}$ bridges into $sp^3$ polymer chains!',
    trapScenario: '"Hybridization of Phosphorus in crystalline solid $\\mathrm{PCl_5}$ is..." -> answer "$sp^3$ and $sp^3d^2$"!',
  },
  {
    id: 'trap-18',
    category: 'Molecular Orbital Theory',
    severity: 'high',
    title: 'Mixing Up Bonding $\\pi_{2p}$ Parity ($u$ vs. $g$) & Equal $\\Delta E$ Magnitudes',
    description: 'Thinking all bonding MOs are gerade and symmetric around nuclear centers.',
    wrongAssumption: 'Labeling $\\pi_{2p}$ as gerade ($g$) or claiming $\\Delta E^*_{\\text{anti}} = |\\Delta E_{\\text{bond}}|$.',
    correctRule: 'Axial $\\sigma$ bonding MOs are $g$ ($\\sigma^* = u$), whereas sideways $\\pi_{2p}$ bonding MOs are ungerade ($\\pi_u$) and $\\pi^*_{2p}$ is gerade ($g$). Overlap $S>0$ always guarantees $|\\Delta E^*| > |\\Delta E_b|$!',
    trapScenario: 'Spotting the exact symmetry label and nodal plane count of $\\pi_{2p}$ vs $\\pi^*_{2p}$.',
  },
  {
    id: 'trap-19',
    category: 'Diatomic MOT',
    severity: 'critical',
    title: 'Skipping $s\\text{–}p$ Mixing in $\\mathrm{B}_2$ / $\\mathrm{C}_2$ ($\\pi_{2p} < \\sigma_{2p_z}$)',
    description: 'Using the Oxygen $\\sigma_{2p_z} < \\pi_{2p}$ diagram uniformly across all Period 2 diatomics.',
    wrongAssumption: 'Predicting $\\mathrm{B_2}$ is diamagnetic ($\\sigma_{2p_z}^2$) and $\\mathrm{C_2}$ double bond is $1\\sigma + 1\\pi$.',
    correctRule: 'Up to $14e^-$ ($\\mathrm{B_2, C_2, N_2}$), $\\pi_{2p}$ lies BELOW $\\sigma_{2p_z}$ -> $\\mathrm{B_2}$ ($\\pi^1\\pi^1$) is PARAMAGNETIC and $\\mathrm{C_2}$ ($\\pi^2\\pi^2$) double bond consists of TWO pure $\\pi$ bonds with NO net $\\sigma$ bond!',
    trapScenario: 'Paired IAT MCQ testing magnetism of $\\mathrm{B_2}$ alongside $\\sigma/\\pi$ composition of $\\mathrm{C_2}$.',
  },
  {
    id: 'trap-20',
    category: 'Diatomic MOT',
    severity: 'critical',
    title: 'Treating Equal Bond-Order Ions ($\\mathrm{N}_2^+$ vs. $\\mathrm{N}_2^-$, $\\mathrm{H}_2^+$ vs. $\\mathrm{H}_2^-$) Identically',
    description: 'Stopping at $BO = \\frac{1}{2}(N_b - N_a)$ without checking antibonding occupancy $N_a$.',
    wrongAssumption: 'Ranking $\\mathrm{H_2^+ = H_2^-}$ or putting $\\mathrm{N_2^- > N_2^+}$ in dissociation energy.',
    correctRule: 'When $BO$ ties ($0.5$ or $2.5$), fewer antibonding $N_a$ ALWAYS wins higher stability and shorter bond length: $\\mathrm{H_2^+ > H_2^-}$ ($0$ vs $1$) and $\\mathrm{N_2^+ > N_2^-}$ ($4$ vs $5$)!',
    trapScenario: 'Stability & bond dissociation ranking across $\\mathrm{[H_2, H_2^+, H_2^-]}$ or $\\mathrm{[N_2, N_2^+, N_2^-]}$.',
  },
  {
    id: 'trap-21',
    category: 'Diatomic MOT',
    severity: 'critical',
    title: 'Applying $14e^-$ Volcano Shortcut Blindly to $\\mathrm{CO} \\to \\mathrm{CO}^+$ Ionization',
    description: 'Treating heteronuclear $\\mathrm{CO}$ identical to homonuclear $\\mathrm{N_2}$ upon electron loss.',
    wrongAssumption: 'Predicting $BO(\\mathrm{CO^+}) = 2.5 < BO(\\mathrm{CO}) = 3.0$ just like $\\mathrm{N_2 \\to N_2^+}$.',
    correctRule: 'In asymmetric $\\mathrm{CO}$, the C-centered HOMO has slight $\\sigma^*$ antibonding character -> ionizing $\\mathrm{CO \\to CO^+}$ RAISES bond order to $\\approx 3.5$ and compresses C–O length ($112.8 \\to 111.5\\text{ pm}$)!',
    trapScenario: 'Comparing $\\mathrm{N_2 \\to N_2^+}$ ($BO\\downarrow$), $\\mathrm{O_2 \\to O_2^+}$ ($BO\\uparrow$), $\\mathrm{NO \\to NO^+}$ ($BO\\uparrow$), and $\\mathrm{CO \\to CO^+}$ ($BO\\uparrow$!).',
  },
  {
    id: 'trap-22',
    category: 'Diatomic MOT',
    severity: 'high',
    title: 'Misreading Peroxide $\\mathrm{O}_2^{2-}$ Spin & $\\mathrm{IE}_1(\\mathrm{O}_2)$ vs. $\\mathrm{IE}_1(\\mathrm{O})$',
    description: 'Forgetting Hund’s pairing in $\\mathrm{O}_2^{2-}$ or assuming molecules always hold electrons tighter than isolated atoms.',
    wrongAssumption: 'Calling $\\mathrm{Na_2O_2}$ paramagnetic or thinking $\\mathrm{IE_1(O_2) > IE_1(O)}$.',
    correctRule: '$\\mathrm{O_2^{2-}}$ fills both $\\pi^*_{2p}$ orbitals completely ($0$ unpaired -> DIAMAGNETIC!), while $\\mathrm{KO_2}$ ($\\mathrm{O_2^-}$) IS paramagnetic ($n=1$). Plus $\\mathrm{IE_1(O_2) = 12.1\\,eV < IE_1(O) = 13.6\\,eV}$ because $\\mathrm{O_2}$ ionizes from higher $\\pi^*$ HOMO!',
    trapScenario: 'Identifying which oxide among $\\mathrm{KO_2, Na_2O_2, BaO_2, Li_2O}$ is paramagnetic and coloured yellow.',
  },
  {
    id: 'trap-23',
    category: 'Hydrogen Bonding',
    severity: 'critical',
    title: 'Ordering Hydride Boiling Points as $\\mathrm{HF > H}_2\\mathrm{O}$ & $\\mathrm{NH}_3 > \\mathrm{SbH}_3$',
    description: 'Equating single H-bond strength with bulk liquid cohesive boiling temperature.',
    wrongAssumption: 'Since $\\mathrm{F-H\\cdots F}$ is stronger than $\\mathrm{O-H\\cdots O}$ and N H-bonds while Sb does not, expecting $\\mathrm{HF > H_2O}$ and $\\mathrm{NH_3 > SbH_3}$.',
    correctRule: 'Each $\\mathrm{H_2O}$ forms FOUR 3D H-bonds vs 1D HF chains -> $\\mathrm{H_2O\\,(373\\,K) > HF\\,(293\\,K)}$; and massive Sb dispersion overcomes weak N–H···N -> $\\mathrm{SbH_3\\,(256\\,K) > NH_3\\,(240\\,K) > AsH_3 > PH_3}$!',
    trapScenario: 'Four-option boiling-point ordering for Group 15 hydrides or Group 15/16/17 comparison.',
  },
  {
    id: 'trap-24',
    category: 'Hydrogen Bonding',
    severity: 'high',
    title: 'Assuming Intramolecular H-Bonding Raises Boiling Point & Counting 2 Bonds on Ice',
    description: 'Treating internal chelation identical to extended polymer association, or counting only O–H donors in ice.',
    wrongAssumption: 'Saying $o$-nitrophenol boils higher than $p$-nitrophenol, or saying each $\\mathrm{H_2O}$ in ice makes only 2 H-bonds.',
    correctRule: 'Intramolecular 6-ring chelation prevents external stickiness -> $o$-nitrophenol is MORE steam-volatile / LOWER boiling ($p > o$), while each $\\mathrm{H_2O}$ in ice forms 4 tetrahedral H-bonds (2 donor + 2 acceptor)!',
    trapScenario: 'Steam distillation separation test, ice coordination number (4!), and Maleic $K_{a1} > K_{a1}(\\text{Fumaric})$ check.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Formal Charge Optimization in $\\mathrm{N}_2\\mathrm{O}$ & Resonance BO in $\\mathrm{CO}_3^{2-}$',
    module: 'Kössel–Lewis Approach & Resonance',
    given: String.raw`\mathrm{N_2O}\;(16e^-)\;\text{Form I: } :\ddot{\mathrm{N}}=\mathrm{N}=\ddot{\mathrm{O}}: \quad \text{vs Form II: } :\mathrm{N}\equiv\mathrm{N}-\ddot{\mathrm{O}}:\!\!:\!; \qquad \mathrm{CO_3^{2-}}\;(24e^-)`,
    formula: String.raw`FC = V - L - \frac{B}{2}, \qquad \mathrm{BO}_{\text{res}} = \frac{\text{Shared Bonds}}{\sigma\text{-Links}}`,
    calculation: String.raw`\text{Form I: } FC(\mathrm{N}_t, \mathrm{N}_c, \mathrm{O}) = (-1, +1, 0); \quad \text{Form II: } (0, +1, -1)\;[\text{major, } -1 \text{ on more-EN O!}]; \qquad \mathrm{BO}(\mathrm{CO_3^{2-}}) = \frac{1+1+2}{3} = 1.33`,
    result: 'Form II Dominates (-1 on O) | CO₃²⁻ BO = 1.33',
    unit: 'FC / Bond Order',
    keyTakeaway: 'When |FC| sums tie cleanly, placing negative formal charge strictly on the more electronegative atom (O over N) picks the dominant Lewis contributor.',
  },
  {
    id: 'test-02',
    title: 'Full Born–Haber Cycle Lattice Dissociation Energy of $\\mathrm{NaCl}$',
    module: 'Ionic or Electrovalent Bond',
    given: String.raw`\Delta_f H^\circ = -411,\;\Delta_{\text{sub}}H = +108,\;\mathrm{IE}_1 = +496,\;\Delta_{\text{diss}}H(\mathrm{Cl_2}) = +244,\;\Delta_{eg}H(\mathrm{Cl}) = -349\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`\Delta_f H^\circ = \Delta_{\text{sub}}H + \mathrm{IE}_1 + \frac{1}{2}\Delta_{\text{diss}}H + \Delta_{eg}H + U_{\text{form}}`,
    calculation: String.raw`-411 = 108 + 496 + \frac{244}{2} - 349 + U_{\text{form}} \implies -411 = 377 + U_{\text{form}} \implies U_{\text{form}} = -788\,\mathrm{kJ\,mol^{-1}}\;(\Delta_{\text{lat}}H = +788)`,
    result: 'U_form = −788 kJ/mol (Δ_latticeH = +788 kJ/mol)',
    unit: 'kJ mol⁻¹',
    keyTakeaway: 'Even though Na+ + Cl- gas ion transfer costs +147 kJ/mol (+496 - 349), crystal formation (-788 kJ/mol) stabilizes solid NaCl deeply exothermic.',
  },
  {
    id: 'test-03',
    title: 'Divalent Born–Haber Cycle Solving $\\mathrm{MgO}$ Lattice Enthalpy',
    module: 'Ionic or Electrovalent Bond',
    given: String.raw`\Delta_f H^\circ = -602,\;\Delta_{\text{sub}}H=+148,\;\mathrm{IE}_{1+2}=+2189,\;\frac{1}{2}\Delta_{\text{diss}}H=+249,\;\Delta_{eg}H_{1+2}(\mathrm{O})=-141+780=+639\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`U_{\text{form}} = \Delta_f H^\circ - \big(\Delta_{\text{sub}}H + \mathrm{IE}_{1+2} + \tfrac{1}{2}\Delta_{\text{diss}}H + \Delta_{eg}H_{1+2}\big)`,
    calculation: String.raw`U_{\text{form}} = -602 - (148 + 2189 + 249 + 639) = -602 - 3225 = -3827\,\mathrm{kJ\,mol^{-1}} \implies |\Delta_{\text{lattice}}H| = 3827\,\mathrm{kJ\,mol^{-1}}`,
    result: '|U(MgO)| = 3827 kJ/mol',
    unit: 'kJ mol⁻¹',
    keyTakeaway: 'Quadruple charge product (+2)(-2) creates a ~3827 kJ/mol lattice barrier that effortlessly pays back endothermic IE₂ and +639 kJ/mol O²⁻ gas cost.',
  },
  {
    id: 'test-04',
    title: 'Electrostatic Madelung Scaling Between $\\mathrm{MgO}$ and $\\mathrm{NaCl}$',
    module: 'Ionic or Electrovalent Bond',
    given: String.raw`\mathrm{NaCl}: |z_+ z_-|=1,\; r_0 = 281\,\mathrm{pm},\; U = 788\,\mathrm{kJ\,mol^{-1}}; \qquad \mathrm{MgO}: |z_+ z_-|=4,\; r_0 = 210\,\mathrm{pm}`,
    formula: String.raw`\frac{|U(\mathrm{MgO})|}{|U(\mathrm{NaCl})|} \approx \frac{|z_+ z_-|_{\mathrm{MgO}}}{|z_+ z_-|_{\mathrm{NaCl}}} \cdot \frac{r_0(\mathrm{NaCl})}{r_0(\mathrm{MgO})}`,
    calculation: String.raw`\frac{|U(\mathrm{MgO})|}{788} \approx 4 \times \frac{281}{210} = 5.35 \implies |U(\mathrm{MgO})| \approx 788 \times 5.35 \approx 4216\,\mathrm{kJ\,mol^{-1}}\;(\text{with Born } n_B \text{ shift }\approx 3800)`,
    result: '~5× NaCl (≈ 3.8×10³ kJ/mol)',
    unit: 'Ratio / kJ mol⁻¹',
    keyTakeaway: 'Both higher charge (4x) and smaller divalent radii (210 < 281 pm) amplify MgO lattice strength roughly fivefold over NaCl.',
  },
  {
    id: 'test-05',
    title: 'Gas-Phase Methane Combustion Enthalpy from Average Bond Energies',
    module: 'Bond Parameters & Dipole Moment',
    given: String.raw`\mathrm{CH_4}(g) + 2\,\mathrm{O_2}(g) \to \mathrm{CO_2}(g) + 2\,\mathrm{H_2O}(g); \quad BE(\mathrm{C-H}=413,\;\mathrm{O=O}=498,\;\mathrm{C=O}=799,\;\mathrm{O-H}=463\,\mathrm{kJ/mol})`,
    formula: String.raw`\Delta_r H^\circ \approx \sum BE_{\text{broken}} - \sum BE_{\text{formed}}`,
    calculation: String.raw`\sum BE_{\text{broken}} = 4(413)+2(498) = 2648; \quad \sum BE_{\text{formed}} = 2(799)+4(463) = 3450 \implies \Delta_r H^\circ = 2648 - 3450 = -802\,\mathrm{kJ\,mol^{-1}}`,
    result: 'Δ_rH° ≈ −802 kJ/mol',
    unit: 'kJ mol⁻¹',
    keyTakeaway: 'Subtract formed bond enthalpies cleanly from broken reactants, remembering 2 H2O(g) contains FOUR O–H single bonds.',
  },
  {
    id: 'test-06',
    title: 'Debye Unit Bridge & Experimental % Ionic Character of $\\mathrm{HCl}$',
    module: 'Bond Parameters & Dipole Moment',
    given: String.raw`\mu_{\text{obs}}(\mathrm{HCl}) = 1.03\,\mathrm{D}, \qquad d_{\mathrm{H-Cl}} = 1.27\,\text{\AA} = 127\,\mathrm{pm}`,
    formula: String.raw`\mu_{100\%} = 4.80 \times d(\text{\AA})\;\mathrm{D}, \qquad \%\,\text{Ionic} = \frac{\mu_{\text{obs}}}{\mu_{100\%}} \times 100\%`,
    calculation: String.raw`\mu_{100\%} = 4.803 \times 1.27 = 6.10\,\mathrm{D} \implies \%\,\text{Ionic} = \frac{1.03}{6.10} \times 100 = 16.9\% \;\; (\delta = +0.169\,e)`,
    result: '16.9% Ionic Character (δ ≈ 0.17 e)',
    unit: '% Ionic',
    keyTakeaway: 'Converting e·Å straight to 4.80 D turns dipole-moment % ionic character and fractional charge problems into one division.',
  },
  {
    id: 'test-07',
    title: 'Ortho-, Meta- & Para-Dichlorobenzene Vector Resultant Dipoles',
    module: 'Bond Parameters & Dipole Moment',
    given: String.raw`\mu_0(\mathrm{C_{sp^2}-Cl}) \approx 1.50\,\mathrm{D}, \qquad \theta_{\text{ortho}}=60^\circ,\;\theta_{\text{meta}}=120^\circ,\;\theta_{\text{para}}=180^\circ`,
    formula: String.raw`\mu_{\text{res}} = 2\,\mu_0\cos\!\left(\frac{\theta}{2}\right)`,
    calculation: String.raw`\text{ortho } (30^\circ): 2(1.50)\cos 30^\circ = \sqrt{3}(1.50) = 2.60\,\mathrm{D}; \quad \text{meta } (60^\circ): 2(1.50)(0.5) = 1.50\,\mathrm{D}; \quad \text{para } (90^\circ): 0\,\mathrm{D}`,
    result: 'ortho 2.60 D > meta 1.50 D > para 0 D',
    unit: 'Debye (D)',
    keyTakeaway: 'Equal-substituent benzene ring dipoles obey exact ratio √3 : 1 : 0 cleanly (whereas para-p-HO–C6H4–OH stays polar via bent –OH rotation!).',
  },
  {
    id: 'test-08',
    title: 'Vector Opposition Audit: $\\mathrm{NH}_3$ vs. $\\mathrm{NF}_3$ Magnitude Gap',
    module: 'Bond Parameters & Dipole Moment',
    given: String.raw`\mathrm{NH_3}: \theta_{\text{H-N-H}} = 107^\circ\;(\mu_{\text{obs}} = 1.47\,\mathrm{D}); \qquad \mathrm{NF_3}: \theta_{\text{F-N-F}} = 102^\circ\;(\mu_{\text{obs}} = 0.23\,\mathrm{D})`,
    formula: String.raw`\vec{\mu}_{\text{total}} = \vec{\mu}_{\text{lp}} + \sum_{k=1}^{3} \vec{\mu}_{\mathrm{N-X}_k}`,
    calculation: String.raw`\mathrm{NH_3}: |\vec{\mu}_{\text{lp}}|\;(\uparrow) + 3\,\mu_{\mathrm{N-H}}\cos\alpha\;(\uparrow) = 1.47\,\mathrm{D}; \qquad \mathrm{NF_3}: |\vec{\mu}_{\text{lp}}|\;(\uparrow) - 3\,\mu_{\mathrm{N-F}}\cos\beta\;(\downarrow) = 0.23\,\mathrm{D}`,
    result: 'NH₃ (1.47 D) ≈ 6.4 × NF₃ (0.23 D)',
    unit: 'Debye (D)',
    keyTakeaway: 'Identical upward lone-pair arrow adds constructively with N←H bonds yet opposes outward N→F bonds.',
  },
  {
    id: 'test-09',
    title: 'Steric Number Geometry Drill Across $\\mathrm{XeOF}_4$, $\\mathrm{ClF}_3$ & $\\mathrm{I}_3^-$',
    module: 'VSEPR Theory & 3D Shapes',
    given: String.raw`\mathrm{XeOF_4}\;(V=8,\text{ one O},\text{ four F}); \qquad \mathrm{ClF_3}\;(V=7,\text{ three F}); \qquad \mathrm{I_3^-}\;(V=7,\text{ two outer I},\; q=-1)`,
    formula: String.raw`SN = \frac{1}{2}(V + M - C + A), \qquad lp = SN - N_{\text{attached}}`,
    calculation: String.raw`\mathrm{XeOF_4}: \frac{8+4}{2}=6\;(5\text{ bp}+1\text{ lp}\to\text{Sq. Pyr}); \quad \mathrm{ClF_3}: \frac{7+3}{2}=5\;(3\text{ bp}+2\text{ lp}\to\text{T-shape}); \quad \mathrm{I_3^-}: \frac{7+2+1}{2}=5\;(2\text{ bp}+3\text{ lp}\to\text{Linear})`,
    result: 'Sq. Pyramidal | T-Shape | Linear (180°)',
    unit: 'VSEPR Geometry',
    keyTakeaway: 'Ignoring divalent Oxygen inside M solves XeOF4 cleanly, while equatorial placement makes I3- identically linear at 180°.',
  },
  {
    id: 'test-10',
    title: 'Bond Angle Compression & Bulk Expansion ($\\mathrm{NO}_2$ Series & $\\mathrm{Cl}_2\\mathrm{O}/\\mathrm{OF}_2$)',
    module: 'VSEPR Theory & 3D Shapes',
    given: String.raw`\text{Set 1: } \mathrm{NO_2^+},\;\mathrm{NO_2},\;\mathrm{NO_2^-}; \qquad \text{Set 2: } \mathrm{Cl_2O},\;\mathrm{H_2O},\;\mathrm{OF_2}`,
    formula: String.raw`lp\text{–}lp > lp\text{–}bp > \text{odd } e^-\text{–}bp \qquad \& \qquad \text{Terminal steric bulk vs EN pull}`,
    calculation: String.raw`\text{Set 1: } \mathrm{NO_2^+}\;(sp, 180^\circ) > \mathrm{NO_2}\;(sp^2\text{ 1 radical } e^-, 134^\circ) > \mathrm{NO_2^-}\;(sp^2\text{ full } lp, 115^\circ); \quad \text{Set 2: } \mathrm{Cl_2O}\;(110.9^\circ) > \mathrm{H_2O}\;(104.5^\circ) > \mathrm{OF_2}\;(103.2^\circ)`,
    result: 'NO₂⁺ > NO₂ > NO₂⁻ | Cl₂O > H₂O > OF₂',
    unit: 'Degrees (°)',
    keyTakeaway: 'Single odd electron exerts weaker push than a 2e- lone pair (134° > 115°), while bulky Cl ligands push Cl–O–Cl above 109.5°.',
  },
  {
    id: 'test-11',
    title: 'Acyclic & Cyclic $\\sigma / \\pi$ Accounting in Tetracyanoethylene & Benzene',
    module: 'Valence Bond Theory (VBT)',
    given: String.raw`\text{TCNE: } \mathrm{C_2(CN)_4}\;(N_{\text{atoms}} = 10,\;0\text{ rings}); \qquad \text{Benzene: } \mathrm{C_6H_6}\;(N_{\text{atoms}} = 12,\;1\text{ ring})`,
    formula: String.raw`\sigma = N_{\text{atoms}} - 1 + N_{\text{rings}}`,
    calculation: String.raw`\text{TCNE}: \sigma = 10 - 1 = 9, \;\; \pi = 1(\mathrm{C=C}) + 4\times 2(\mathrm{C\equiv N}) = 9 \;(\sigma:\pi = 1:1); \qquad \mathrm{C_6H_6}: \sigma = 12 - 1 + 1 = 12,\;\; \pi = 3`,
    result: 'TCNE: 9σ, 9π (1:1) | Benzene: 12σ, 3π',
    unit: 'Bond Counts',
    keyTakeaway: 'Tetracyanoethylene exhibits a famous 1 : 1 sigma-to-pi bond ratio (9σ and 9π) solved effortlessly via N_atoms - 1.',
  },
  {
    id: 'test-12',
    title: "Coulson's Theorem Solving Exact Hybridization & Lone-Pair % $s$ in Water",
    module: 'Hybridisation & Structural Anomalies',
    given: String.raw`\mathrm{H_2O}: \theta_{\mathrm{H-O-H}} = 104.5^\circ, \qquad \cos(104.5^\circ) = -0.2504`,
    formula: String.raw`s_{\text{bond}} = \frac{\cos\theta}{\cos\theta - 1}, \qquad i = \frac{1 - s}{s}, \qquad 2s_{\text{bond}} + 2s_{\text{lp}} = 1`,
    calculation: String.raw`s_{\text{bond}} = \frac{-0.2504}{-1.2504} = 0.2003 \;(20.0\%\,s \implies sp^4); \qquad s_{\text{lp}} = \frac{1 - 2(0.2003)}{2} = 0.2997 \;(30.0\%\,s \text{ per lone pair})`,
    result: 'O–H Bond: 20.0% s (sp⁴) | Lone Pair: 30.0% s',
    unit: '% s / Index',
    keyTakeaway: 'Shrinking H–O–H from 109.5° to 104.5° shifts 10% total s-character out of the O–H bonds into the two Oxygen lone pairs.',
  },
  {
    id: 'test-13',
    title: 'Coulson Reverse Solver for Ammonia & Hypothetical Hybrid Angle',
    module: 'Hybridisation & Structural Anomalies',
    given: String.raw`\mathrm{NH_3}: \theta = 107^\circ\;(\cos 107^\circ = -0.2924); \qquad \text{Check pure } sp^4 \text{ angle}`,
    formula: String.raw`s = \frac{\cos\theta}{\cos\theta - 1}, \qquad \theta(sp^i) = \arccos\!\left(-\frac{1}{i}\right)`,
    calculation: String.raw`\mathrm{NH_3}: s = \frac{-0.2924}{-1.2924} = 0.226\;(22.6\%\,s,\; i = 3.42 \to sp^{3.4}); \qquad \text{At } sp^4: \cos\theta = -0.25 \implies \theta = 104.48^\circ`,
    result: 'NH₃ Bond: 22.6% s (sp³·⁴) | sp⁴ Angle = 104.5°',
    unit: '% s / Degrees',
    keyTakeaway: 'Fractional hybridization indices (sp³·⁴ in NH3, sp⁴·⁰ in H2O) arise naturally from Bent/Coulson orbital energy optimization.',
  },
  {
    id: 'test-14',
    title: "Bent's Rule Isomer Polarity Discrimination ($\\mathrm{PCl}_3\\mathrm{F}_2$ vs. $\\mathrm{PCl}_2\\mathrm{F}_3$)",
    module: 'Hybridisation & Structural Anomalies',
    given: String.raw`\text{Both } SN = 5\;\text{TBP } (sp^3 d):\; \mathrm{PCl_3F_2}\;\text{vs}\;\mathrm{PCl_2F_3}`,
    formula: String.raw`\text{More EN ligand } \mathrm{F}\,(4.0) \to \text{Axial } (p_z + d_{z^2}), \quad \text{Less EN } \mathrm{Cl}\,(3.16) \to \text{Equatorial } (sp^2)`,
    calculation: String.raw`\mathrm{PCl_3F_2}: 2\,\mathrm{F}_{\text{ax}}\;(180^\circ\text{ cancel}) + 3\,\mathrm{Cl}_{\text{eq}}\;(120^\circ\text{ cancel}) \implies \mu = 0; \qquad \mathrm{PCl_2F_3}: 2\,\mathrm{F}_{\text{ax}}\text{ cancel} + (2\,\mathrm{Cl} + 1\,\mathrm{F})_{\text{eq}} \implies \mu > 0`,
    result: 'PCl₃F₂: Nonpolar (μ = 0) | PCl₂F₃: Polar (μ > 0)',
    unit: 'Dipole Check',
    keyTakeaway: 'Strict axial placement of higher-EN Fluorine guarantees zero dipole in PCl₃F₂ while leaving net asymmetry inside the equatorial plane of PCl₂F₃.',
  },
  {
    id: 'test-15',
    title: "Drago's Rule Angle Threshold Check ($\\mathrm{PH}_3, \\mathrm{H}_2\\mathrm{S}, \\mathrm{PH}_4^+, \\mathrm{PF}_3$)",
    module: 'Hybridisation & Structural Anomalies',
    given: String.raw`\text{Period 3 central atoms: } \mathrm{PH_3}\;(\chi_{\text{H}}=2.2),\; \mathrm{H_2S}\;(\chi_{\text{H}}=2.2),\; \mathrm{PF_3}\;(\chi_{\text{F}}=4.0),\; \mathrm{PH_4^+}\;(0\,\text{lp})`,
    formula: String.raw`\text{Drago Criteria: Period}\ge 3,\;\; lp \ge 1,\;\; \chi_{\text{ligand}} \le 2.5 \implies \theta \approx 90^\circ\text{ (No hybridization)}`,
    calculation: String.raw`\mathrm{PH_3}\;(93.5^\circ) \text{ and } \mathrm{H_2S}\;(92.1^\circ) \text{ satisfy all 3 rules} \implies \text{Pure-}p; \quad \mathrm{PF_3}\;(\chi_{\text{F}}=4.0) \to sp^3\,(97.8^\circ); \quad \mathrm{PH_4^+}\;(0\,\text{lp}) \to sp^3\,(109.5^\circ)`,
    result: 'PH₃/H₂S Pure-p (~92°) | PF₃/PH₄⁺ True sp³',
    unit: 'Hybrid / Angle',
    keyTakeaway: 'Loss of the lone pair upon protonating PH3 -> PH4+ triggers immediate sp³ re-hybridization, opening H–P–H cleanly from 93.5° to 109.5°!',
  },
  {
    id: 'test-16',
    title: 'MO Filling, Bond Order & Magnetic Moment of $\\mathrm{B}_2$ and $\\mathrm{C}_2$',
    module: 'Molecular Orbital & Diatomics',
    given: String.raw`\mathrm{B_2}\;(10e^-); \qquad \mathrm{C_2}\;(12e^-) \quad \text{both under } s\text{–}p \text{ mixing } (\pi_{2p} < \sigma_{2p_z})`,
    formula: String.raw`BO = \frac{N_b - N_a}{2}, \qquad \mu = \sqrt{n(n+2)}\;\mathrm{BM}`,
    calculation: String.raw`\mathrm{B_2}: [\text{Core}_8]\,\pi_{2p_x}^1 \pi_{2p_y}^1 \implies BO=\frac{6-4}{2}=1.0,\; n=2,\;\mu = \sqrt{8} = 2.83\,\mathrm{BM}; \quad \mathrm{C_2}: [\text{Core}_8]\,\pi_{2p}^4 \implies BO=2.0\;(2\pi),\; n=0`,
    result: 'B₂: BO=1, 2.83 BM (Para) | C₂: BO=2, 0 BM (2π Dia)',
    unit: 'BO / BM',
    keyTakeaway: 'Hund’s rule splits two electrons across degenerate π2px and π2py in B2 (paramagnetic) before pairing them completely into C2 (pure 2π double bond).',
  },
  {
    id: 'test-17',
    title: 'Oxygen Redox Series ($\\mathrm{O}_2^+ \\to \\mathrm{O}_2^{2-}$) MO Order, Length & Spin',
    module: 'Bonding in Homonuclear Diatomics',
    given: String.raw`\mathrm{O_2^+}\;(15e^-),\quad \mathrm{O_2}\;(16e^-),\quad \mathrm{O_2^-}\;(17e^-),\quad \mathrm{O_2^{2-}}\;(18e^-)\quad (\text{filling } \pi^*_{2p})`,
    formula: String.raw`BO = \frac{10 - N_a}{2}, \qquad r \propto \frac{1}{BO}`,
    calculation: String.raw`\mathrm{O_2^+}\,(N_a=5): 2.5,\,1.73\,\mathrm{BM}\;(112\,\mathrm{pm}); \;\; \mathrm{O_2}\,(6): 2.0,\,2.83\,\mathrm{BM}\;(121); \;\; \mathrm{O_2^-}\,(7): 1.5,\,1.73\,\mathrm{BM}\;(128); \;\; \mathrm{O_2^{2-}}\,(8): 1.0,\,0\,\mathrm{BM}\;(149)`,
    result: 'BO: 2.5 > 2.0 > 1.5 > 1.0 | O₂²⁻ Diamagnetic',
    unit: 'BO / BM / pm',
    keyTakeaway: 'Successive filling of antibonding π*2p lengthens the O–O bond by 37 pm across the series and pairs both spins completely at peroxide O2²⁻.',
  },
  {
    id: 'test-18',
    title: 'Equal-Bond-Order $N_a$ Tie-Breaker Across $\\mathrm{H}_2^+/\\mathrm{H}_2^-$ & $\\mathrm{N}_2^+/\\mathrm{N}_2^-$',
    module: 'Molecular Orbital Theory (LCAO)',
    given: String.raw`\text{Pair 1: } \mathrm{H_2^+}(1e^-)\;\text{vs}\;\mathrm{H_2^-}(3e^-); \qquad \text{Pair 2: } \mathrm{N_2^+}(13e^-)\;\text{vs}\;\mathrm{N_2^-}(15e^-)`,
    formula: String.raw`BO_1 = BO_2 \implies \text{Stability } \propto \frac{1}{N_a}`,
    calculation: String.raw`\mathrm{H_2^+}: \sigma^1\;(BO=0.5,\,N_a=0) > \mathrm{H_2^-}: \sigma^2\sigma^{*1}\;(BO=0.5,\,N_a=1); \quad \mathrm{N_2^+}: BO=2.5,\,N_a=4 > \mathrm{N_2^-}: BO=2.5,\,N_a=5`,
    result: 'H₂⁺ > H₂⁻ (N_a = 0 vs 1) | N₂⁺ > N₂⁻ (N_a = 4 vs 5)',
    unit: 'Stability Order',
    keyTakeaway: 'When bond orders match, always count antibonding electrons N_a: the ion carrying fewer starred electrons is consistently stronger and shorter.',
  },
  {
    id: 'test-19',
    title: 'Heteronuclear $\\mathrm{CO} \\to \\mathrm{CO}^+$ Anomaly vs. Standard $\\mathrm{NO} \\to \\mathrm{NO}^+$',
    module: 'Bonding in Homonuclear Diatomics',
    given: String.raw`\mathrm{CO}\;(14e^-, r = 112.8\,\mathrm{pm}) \xrightarrow{-e^-} \mathrm{CO^+}; \qquad \mathrm{NO}\;(15e^-, r = 115\,\mathrm{pm}) \xrightarrow{-e^-} \mathrm{NO^+}`,
    formula: String.raw`\text{Remove slightly }\sigma^*\text{ HOMO in CO};\qquad \text{Remove }\pi^*_{2p}\text{ HOMO in NO}`,
    calculation: String.raw`\mathrm{CO^+}\;(13e^-): BO \approx 3.5 > 3.0\;(r = 111.5 < 112.8\,\mathrm{pm}); \qquad \mathrm{NO^+}\;(14e^-): BO = \frac{10-4}{2} = 3.0 > 2.5\;(r = 106 < 115\,\mathrm{pm})`,
    result: 'Both CO⁺ (≈3.5) and NO⁺ (3.0) strengthen & shorten!',
    unit: 'BO / pm',
    keyTakeaway: 'Do NOT force N2 → N2+ dropping logic onto CO → CO+: CO loses a weakly antibonding C-localized σ* electron, tightening its bond!',
  },
  {
    id: 'test-20',
    title: 'Hydride Boiling Points, Symmetric $[\\mathrm{F-H-F}]^-$ & Ice Bond Stoichiometry',
    module: 'Hydrogen Bonding & Anomalies',
    given: String.raw`\text{Hydride liquids: } \mathrm{H_2O,\; HF,\; SbH_3,\; NH_3}; \qquad \text{Solid Ice } (N_{\text{H}_2\text{O}} = 1\,\mathrm{mol})`,
    formula: String.raw`\text{b.p. driven by (H-bonds per mol} \times E_{\text{H-bond}}) + E_{\text{dispersion}}`,
    calculation: String.raw`\mathrm{H_2O}\,(373\,\mathrm{K}, 4\,\text{contacts/mol}) > \mathrm{HF}\,(293\,\mathrm{K}, 2\,\text{contacts}) > \mathrm{SbH_3}\,(256\,\mathrm{K}) > \mathrm{NH_3}\,(240\,\mathrm{K}); \quad 1\,\mathrm{mol\;Ice} = 2\,\mathrm{mol\;net\;H\text{-}bonds}`,
    result: 'H₂O > HF > SbH₃ > NH₃ | 4 Contacts / 2 Net Bonds/mol',
    unit: 'K / H-bonds',
    keyTakeaway: 'Every H2O sits inside 4 local tetrahedral H-bonds (each shared across 2 molecules = 2 moles of H-bonds per mole of solid ice!), beating 1D HF chains.',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Formal Charge',
  'Back-Bonding',
  'BI3 > BF3',
  'Resonance BO',
  'Born-Haber',
  'Lattice Scaling',
  'Fajans Rule',
  'BaSO4 Solubility',
  'Solid PCl5',
  'Cl2 > Br2 > F2',
  'Dipole Debye',
  'NH3 > NF3',
  'CH3Cl > CH2Cl2',
  'Cl2O > H2O > OF2',
  'Steric Number',
  'TBP Equatorial',
  'IF7 vs PCl5',
  'XeF6 Distorted',
  'Zero Overlap',
  'Tetracyanoethylene',
  'Coulson Formula',
  'Bents Rule',
  'Drago Rule',
  'Allene',
  'Gerade pi_u',
  'B2 Paramagnetic',
  'C2 2 pi',
  'O2+ > O2 > O2-',
  'CO -> CO+',
  'SbH3 > NH3',
];
