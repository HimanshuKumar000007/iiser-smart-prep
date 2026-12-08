// =======================================================================
// IISER SmartPrep — The d- & f-Block Elements
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 12 Chapter 04 (Unit 8) • IISER IAT 2026 Syllabus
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
    title: 'Position in the Periodic Table',
    shortTitle: 'Periodic Position',
    cardCount: 3,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Electronic Configurations of d-Block Elements',
    shortTitle: 'd-Block Configs',
    cardCount: 5,
    icon: 'Layers',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'General Properties of Transition Elements',
    shortTitle: 'd-Block Properties',
    cardCount: 10,
    icon: 'Flame',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Some Important Compounds of Transition Elements',
    shortTitle: 'Cr & Mn Compounds',
    cardCount: 8,
    icon: 'FlaskConical',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'The Lanthanoids (4f Series)',
    shortTitle: 'Lanthanoids (4f)',
    cardCount: 5,
    icon: 'Atom',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'The Actinoids (5f Series)',
    shortTitle: 'Actinoids (5f)',
    cardCount: 4,
    icon: 'Orbit',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Applications of d- and f-Block Elements',
    shortTitle: 'Applications',
    cardCount: 3,
    icon: 'Sparkles',
    accent: 'cyan',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 01: POSITION IN THE PERIODIC TABLE
  // =====================================================================
  {
    id: 'f-01',
    chapterId: 5,
    moduleId: 1,
    category: 'Position in the Periodic Table',
    title: 'Central d-Block Span (Groups 3–12) & Four Transition Rows',
    latex: String.raw`3d:\;\mathrm{Sc}\,(21)\text{--}\mathrm{Zn}\,(30), \quad 4d:\;\mathrm{Y}\,(39)\text{--}\mathrm{Cd}\,(48), \quad 5d:\;\mathrm{La}\,(57),\, \mathrm{Hf}\,(72)\text{--}\mathrm{Hg}\,(80), \quad 6d:\;\mathrm{Ac}\,(89),\, \mathrm{Rf}\,(104)\text{--}\mathrm{Cn}\,(112)`,
    description:
      'Sandwiched strictly between electropositive s-block metals (Groups 1–2) and covalent/nonmetallic p-block elements (Groups 13–18), the four 10-element d-block rows mark the steady chemical transition from ionic to covalent character.',
    variables: [
      { symbol: '3d\\text{--}6d', meaning: 'Four transition rows filling (n-1)d inside Periods 4, 5, 6, and 7', unit: '40 Elements' },
      { symbol: '57, 89', meaning: 'Anchor Group-3 d-block elements (La and Ac) preceding detached f-blocks', unit: 'Z Anchor' },
    ],
    validity: [
      'Moving down Group 3 adds +18 (Sc 21 -> Y 39 -> La 57), then +32 (La 57 -> Ac 89). Moving down Groups 4–12 adds +18 (P4->P5) then +32 (P5->P6, crossing 4f14)!',
    ],
    examApplication:
      'Spotting exact Z gaps across Period 5 -> 6 (Ti 22 -> Zr 40 -> Hf 72) and locating Rf (104) – Cn (112) as the 6d transition series.',
    iiserTips:
      'Count carefully: 10 columns (Groups 3–12) × 4 periods = 40 total d-block elements, ONLY 36 of which satisfy the IUPAC incomplete-d transition criterion!',
    commonTrap:
      'Thinking Lutetium (71) and Lawrencium (103) start the 5d/6d transition blocks — actually La (57) and Ac (89) sit in Group 3 as 5d1/6d1 anchors while 58–71 and 90–103 belong to f-block!',
    crossRefs: ['Module 1', 'Formula 2', 'Formula 3'],
    isHighYield: true,
  },
  {
    id: 'f-02',
    chapterId: 5,
    moduleId: 1,
    category: 'Position in the Periodic Table',
    title: 'IUPAC Transition Element Criterion vs. Group 12 Pseudo-Transitionals',
    latex: String.raw`\text{Transition} \iff (n-1)d^{1\text{--}9} \text{ in } M^0 \text{ OR common } M^{q+} \implies \mathrm{Cu, Ag, Au, Sc \in Transition}, \quad \mathrm{Zn, Cd, Hg, Cn \notin Transition}`,
    description:
      'IUPAC defines a transition element strictly by the presence of incompletely filled d orbitals either in the neutral ground-state atom OR in any stable oxidation state. Group 12 retains full d10 shells in both M^0 and M2+.',
    variables: [
      { symbol: String.raw`\mathrm{Cu, Ag, Au}`, meaning: 'Group 11 coinage metals: full d10 in M^0, yet d9/d8 in Cu2+, Ag2+, Au3+ -> TRUE transition', unit: 'Transition' },
      { symbol: String.raw`\mathrm{Zn, Cd, Hg}`, meaning: 'Group 12 volatile soft metals: both M^0 and M2+ stay d10 -> d-block NON-transition', unit: 'Excluded' },
    ],
    validity: [
      'Scandium (Z=21) IS a true transition element because neutral Sc carries 3d1 4s2 even though Sc3+ is 3d0.',
      'Silver is a true transition metal despite +1 dominance because AgF2 / [Ag(py)4]2+ contains d9 Ag(II)!',
    ],
    examApplication:
      'Classic NCERT/IAT assertion–reason: "Why are Cu and Sc transition elements while Zn, Cd, and Hg are not?"',
    iiserTips:
      'Remember "OR": Incomplete d in EITHER atom (Sc d1) OR common ion (Cu2+ d9) passes IUPAC; ONLY Group 12 fails in BOTH!',
    commonTrap:
      'Excluding Sc (thinking Sc3+ is d0!) or excluding Cu (thinking Cu0 is 3d10 4s1!), OR counting all 10 members of the 3d row as transition metals (only 9 are!).',
    crossRefs: ['Module 1', 'Formula 4', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-03',
    chapterId: 5,
    moduleId: 1,
    category: 'Position in the Periodic Table',
    title: 'Co-Placement of 4f & 5f Inner-Transition Series in Group 3',
    latex: String.raw`\text{Group 3, Period 6}: \mathrm{La}\,(57) + \underbrace{\mathrm{Ce}\,(58)\text{--}\mathrm{Lu}\,(71)}_{14\;4f\text{-Lanthanoids}}, \qquad \text{Group 3, Period 7}: \mathrm{Ac}\,(89) + \underbrace{\mathrm{Th}\,(90)\text{--}\mathrm{Lr}\,(103)}_{14\;5f\text{-Actinoids}}`,
    description:
      'Two 14-member inner-transition series occupy single Group 3 slots in Periods 6 and 7 while electrons enter deep antipenultimate (n-2)f orbitals, keeping outer valency chemically uniform (+3) across 15 elements.',
    variables: [
      { symbol: '4f / 5f', meaning: '14-element sequences filling seven degenerate f orbitals (l = 3)', unit: '28 Elements' },
    ],
    validity: [
      'Although NCERT calls the 14 elements Ce(58)–Lu(71) lanthanoids, La(57) shares +3 lanthanoid solution chemistry cleanly (so 15 ions La3+–Lu3+ are routinely grouped).',
    ],
    examApplication:
      'Identifying exact Group number (Group 3!) for any 4f or 5f atomic number between 57–71 and 89–103.',
    iiserTips:
      'Every single lanthanoid and actinoid shares identical Group 3 and nearly identical +3 chemical behavior!',
    commonTrap:
      'Spreading Ce–Lu artificially across Groups 4–17 when assigning periodic coordinates.',
    crossRefs: ['Module 1', 'Formula 27', 'Formula 32'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 02: ELECTRONIC CONFIGURATIONS OF d-BLOCK ELEMENTS
  // =====================================================================
  {
    id: 'f-04',
    chapterId: 5,
    moduleId: 2,
    category: 'Electronic Configurations of d-Block Elements',
    title: 'd-Block Valence Template & Cation $d$-Count Formula ($n_d = G - \\mathrm{O.S.}$)',
    latex: String.raw`M^0:\; [\text{Core}]\,(n-1)d^{1\text{--}10}\,ns^{0\text{--}2}, \qquad M^{q+}:\; [\text{Core}]\,(n-1)d^{n_d}\,ns^0, \qquad n_d = \text{Group} - q`,
    description:
      'In every neutral d-block atom, penultimate (n-1)d and outer ns shells lie close in energy; upon cation ionization, rising effective nuclear charge pulls (n-1)d sharply below ns so ALL ns electrons vacate first, leaving exact formal d occupancy Group - Oxidation State.',
    variables: [
      { symbol: 'G', meaning: 'Periodic Group number (3 for Sc/Y/La to 12 for Zn/Cd/Hg)', unit: '3–12' },
      { symbol: 'q', meaning: 'Formal positive oxidation state on cation M^q+', unit: '+1 to +8' },
      { symbol: 'n_d', meaning: 'Remaining (n-1)d electron count in M^q+', unit: '0–10' },
    ],
    validity: [
      'Works universally for EVERY 3d, 4d, and 5d ion regardless of neutral exceptions: e.g. Cr2+ (6-2 = d4), Fe3+ (8-3 = d5), Cu2+ (11-2 = d9), MnO4- (Mn7+: 7-7 = d0), Cr2O7^2- (Cr6+: 6-6 = d0)!',
    ],
    examApplication:
      'Instant error-free determination of unpaired spins, μ_so, and colour mechanisms across oxidation states +1 to +7.',
    iiserTips:
      'NEVER write 4s electrons inside ANY 3d transition cation! Formula n_d = Group - OxState avoids Cr/Cu exception mistakes 100% of the time!',
    commonTrap:
      'Writing Mn2+ as 3d3 4s2 or Fe2+ as 3d4 4s2 by peeling 3d before 4s!',
    crossRefs: ['Module 2', 'Formula 5', 'Formula 15', 'Benchmark test-02'],
    isHighYield: true,
  },
  {
    id: 'f-05',
    chapterId: 5,
    moduleId: 2,
    category: 'Electronic Configurations of d-Block Elements',
    title: 'Exchange Energy Stabilization & Half/Full Subshell Promotion',
    latex: String.raw`N_{\text{ex}} = \binom{n_\uparrow}{2} + \binom{n_\downarrow}{2} = \frac{n_\uparrow(n_\uparrow - 1)}{2} + \frac{n_\downarrow(n_\downarrow - 1)}{2}, \qquad E_{\text{ex}} = -N_{\text{ex}}\,K`,
    description:
      'Degenerate d-electrons with parallel spins exchange spatial coordinates freely without violating Pauli exclusion, lowering total repulsion proportional to N_ex. When the s->d promotion cost is smaller than gaining extra parallel exchanges plus symmetrical shielding, an ns electron transfers into (n-1)d.',
    variables: [
      { symbol: String.raw`N_{\text{ex}}`, meaning: 'Number of degenerate same-spin d-electron pairs (d4=6, d5=10, d9=16, d10=20)', unit: 'Pairs' },
    ],
    validity: [
      'In Cr: 3d4 4s2 (6 exchanges) -> 3d5 4s1 (10 exchanges, +4K gain + half-filled symmetry!).',
      'In Cu: 3d9 4s2 (10 up + 6 down = 16 exchanges) -> 3d10 4s1 (10 + 10 = 20 exchanges, +4K gain!).',
    ],
    examApplication:
      'Explaining why Cr (d5s1) and Cu (d10s1) override naive Aufbau 4s2 ordering in energetic terms.',
    iiserTips:
      'Notice BOTH Cr (d4->d5: 6->10) and Cu (d9->d10: 16->20) gain identically FOUR extra d–d exchange pairs!',
    commonTrap:
      'Reporting 5 instead of 10 exchange pairs for d5 (5C2 = 10!), or forgetting Cu has 20 total d-pairs!',
    crossRefs: ['Module 2', 'Formula 6', 'Benchmark test-01'],
    isHighYield: true,
  },
  {
    id: 'f-06',
    chapterId: 5,
    moduleId: 2,
    category: 'Electronic Configurations of d-Block Elements',
    title: 'Complete $3d$ & $4d$ Ground-State Exception Registry ($\\mathrm{Cr, Cu, Mo, Pd}$)',
    latex: String.raw`\mathrm{Cr}\,(24): 3d^5 4s^1,\quad \mathrm{Cu}\,(29): 3d^{10} 4s^1, \qquad \mathrm{Mo}\,(42): 4d^5 5s^1,\quad \mathrm{Pd}\,(46): [\mathrm{Kr}]\,4d^{10} 5s^0\;(\text{unique } s^0!)`,
    description:
      'While the 3d row exhibits just two anomalies (Cr and Cu), inter-electronic balance in the 4d row shifts SIX metals off naive 5s2 filling—highlighted by Palladium having completely empty 5s0.',
    variables: [
      { symbol: '4d\\text{ Exceptions}', meaning: 'Nb(41: d4 s1), Mo(42: d5 s1), Ru(44: d7 s1), Rh(45: d8 s1), Pd(46: d10 s0), Ag(47: d10 s1)', unit: '6 Elements' },
    ],
    validity: [
      'Regular 4d metals (keep 5s2!): Y (d1 s2), Zr (d2 s2), Tc (43: d5 s2!!), Cd (48: d10 s2). Notice Technetium is 4d5 5s2 (NOT 4d6 5s1)!',
      'Pd (4d10 5s0) is DIAMAGNETIC in its neutral atomic ground state (unlike paramagnetic Ni 3d8 4s2 and Pt 5d9 6s1)!',
    ],
    examApplication:
      'Matching unpaired electrons across Group 10 atoms: Ni (2) vs Pd (0!) vs Pt (2), and identifying Technetium (4d5 5s2) vs Mo (4d5 5s1).',
    iiserTips:
      'Look at Group 10 down the column: Ni = 3d8 4s2 (2 unpaired), Pd = 4d10 5s0 (0 unpaired, UNIQUE!), Pt = 5d9 6s1 (2 unpaired)! Also remember Tc (43) holds full 5s2!',
    commonTrap:
      'Writing Pd as 4d8 5s2 or 4d9 5s1, or writing Technetium as 4d6 5s1 instead of 4d5 5s2!',
    crossRefs: ['Module 2', 'Formula 7', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-07',
    chapterId: 5,
    moduleId: 2,
    category: 'Electronic Configurations of d-Block Elements',
    title: '$5d$ Relativistic Contraction Exceptions ($\\mathrm{Pt, Au}$ vs. Regular $\\mathrm{W}$)',
    latex: String.raw`\mathrm{W}\,(74): [\mathrm{Xe}]\,4f^{14} 5d^4 6s^2, \qquad \mathrm{Pt}\,(78): [\mathrm{Xe}]\,4f^{14} 5d^9 6s^1, \qquad \mathrm{Au}\,(79): [\mathrm{Xe}]\,4f^{14} 5d^{10} 6s^1`,
    description:
      'In heavy 5d elements, relativistic inner-shell mass effects contract and stabilize the 6s orbital deeply. Consequently Tungsten resists promoting 6s -> 5d (remaining 5d4 6s2 unlike Cr and Mo!), while Platinum and Gold shift one 6s electron.',
    variables: [
      { symbol: '6s\\text{ Stabilization}', meaning: 'Relativistic contraction lowers 6s energy strongly across Periods 6–7', unit: 'Effect' },
    ],
    validity: [
      'Group 6 comparison: Cr = 3d5 4s1, Mo = 4d5 5s1, W = 5d4 6s2 (NO s1 promotion in Tungsten!).',
      'Notice La (57) and Lu (71) both have 5d1 6s2, while Hf–Os follow regular 5d2 6s2 .. 5d6 6s2, Ir stays 5d7 6s2!',
    ],
    examApplication:
      'Spotting why Chromium & Molybdenum deviate to d5 s1 while heavy Tungsten keeps 5d4 6s2, and finding unpaired electrons in neutral W (4) vs Cr (6).',
    iiserTips:
      'Only TWO 5d exceptions occur post-4f14: Pt (5d9 6s1) and Au (5d10 6s1) — W and Ir stay cleanly 6s2!',
    commonTrap:
      'Writing Tungsten (Z=74) as [Xe] 4f14 5d5 6s1 by blindly mimicking Cr and Mo!',
    crossRefs: ['Module 2', 'Formula 6', 'Table T01'],
    isHighYield: true,
  },
  {
    id: 'f-08',
    chapterId: 5,
    moduleId: 2,
    category: 'Electronic Configurations of d-Block Elements',
    title: 'Isoelectronic Transition Ion Triads & Ligand-Field Spin Pairs',
    latex: String.raw`d^5\text{ HS: } \mathrm{Cr^+} = \mathrm{Mn^{2+}} = \mathrm{Fe^{3+}}\;(5\text{ unpaired}), \qquad \text{Low-Spin } (\mathrm{CN^-, CO}):\; d^6 \to t_{2g}^6 e_g^0\;(0\text{ unpaired})`,
    description:
      'Same formal d-count across neighboring elements yields identical high-spin magnetic moments in weak-field aqua environments, whereas strong-field π-acceptor ligands (CN-, CO, NH3 on Co3+) force spin pairing into lower t2g orbitals.',
    variables: [
      { symbol: 't_{2g}, e_g', meaning: 'Octahedral split orbitals (d_xy, d_xz, d_yz lower vs d_{z^2}, d_{x^2-y^2} upper)', unit: 'Orbitals' },
    ],
    validity: [
      'Notice high-spin d6 [Fe(H2O)6]2+ has 4 unpaired electrons (4.90 BM), while low-spin d6 [Fe(CN)6]4- has ZERO unpaired electrons (0 BM)!',
    ],
    examApplication:
      'Selecting matching-magnetic-moment pairs like (Mn2+, Fe3+) or (Cr2+, Fe2+) or contrasting Fe2+ in water vs cyanide.',
    iiserTips:
      'High-spin transition ion pairs sharing IDENTICAL d-count automatically tie in μ_so (e.g., Ti3+/Cu2+: 1; V3+/Ni2+: 2; Cr3+/Co2+: 3; Cr2+/Fe2+: 4)!',
    commonTrap:
      'Forgetting Cr2+ (d4) and Fe2+ (d6) both hold 4 unpaired spins in water, OR keeping [Fe(CN)6]4- paramagnetic!',
    crossRefs: ['Module 2', 'Formula 4', 'Formula 15', 'Benchmark test-03'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 03: GENERAL PROPERTIES OF TRANSITION ELEMENTS (d-BLOCK)
  // =====================================================================
  {
    id: 'f-09',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Atomization Enthalpy ($\\Delta_a H^\\circ$), Melting Point Peaks & $\\mathrm{Mn / Zn}$ Dips',
    latex: String.raw`\text{3d m.p.}: \mathrm{Cr}\,(2180\,\mathrm{K})\text{ max},\; \mathrm{Mn}\,(1519\,\mathrm{K}\text{ dip}),\; \mathrm{Zn}\,(693\,\mathrm{K}\text{ min}); \qquad \Delta_a H^\circ(\mathrm{Zn}) = 130 < \mathrm{Mn}\,(281) \ll \mathrm{V}\,(515)\;\mathrm{kJ\,mol^{-1}}`,
    description:
      'Because both ns and unpaired (n-1)d electrons delocalize into metallic lattices, melting points and atomization enthalpies climb steeply to Group 5–6 (V/Cr, Mo/W: W melts at 3695 K!) — BEFORE collapsing sharply at half-filled Mn (localized symmetric 3d5 resists metallic bonding) and filled Group 12 Zn/Cd/Hg.',
    variables: [
      { symbol: String.raw`\Delta_a H^\circ`, meaning: 'Enthalpy required to break 1 mol metal lattice into isolated gas atoms', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`\mathrm{Os, Ir}`, meaning: 'Maximum periodic elemental density (~22.59 g cm^-3) from tiny 5d contraction mass/volume ratio', unit: String.raw`\mathrm{g\,cm^{-3}}` },
    ],
    validity: [
      'Melting point across d rows strictly obeys 5d > 4d > 3d down Groups 5–9 due to stronger 5d–5d covalent metal overlap.',
      'Zinc (d10), Cadmium (d10), and Mercury (liquid at 298 K, 234 K m.p.!) share ZERO d–d metallic bonds.',
    ],
    examApplication:
      'Explaining why Mn shows an unexpected dip in melting point and Δ_aH° despite 5 unpaired spins, why Zn has lowest Δ_aH° in 3d, and highest density Os/Ir.',
    iiserTips:
      'Remember two completely opposite dips on the 3d Δ_aH° curve: Mn (1519 K, tight symmetrical 3d5 holds onto itself) and Zn (693 K, closed 3d10 offers zero bonding electrons)! Peak atomization in 3d is VANADIUM (515 > Cr 397 kJ/mol!), while peak melting point is CHROMIUM!',
    commonTrap:
      'Picking Manganese as the HIGHEST melting metal in 3d because it has the most unpaired electrons (it actually dips dramatically below V, Cr, Fe, Co, Ni)!',
    crossRefs: ['Module 3', 'Formula 10', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-10',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Atomic Radius Curve Across $3d$ & $4d \\approx 5d$ Contraction Twins',
    latex: String.raw`\mathrm{Sc}\,(164) > \mathrm{Ti} > \mathrm{V} > \mathrm{Cr} > \mathrm{Mn} > \mathrm{Fe} \approx \mathrm{Co} \approx \mathrm{Ni} < \mathrm{Cu}\,(128) < \mathrm{Zn}\,(137\,\mathrm{pm}), \qquad \mathrm{Zr}\,(160) \approx \mathrm{Hf}\,(159\,\mathrm{pm})`,
    description:
      'Moving across 3d initially raises nuclear Z faster than inner 3d shielding so radius drops cleanly; midway at Fe–Co–Ni, rising Z_eff and added d-repulsion balance cleanly into a plateau; at d10 (Cu, Zn), inter-electronic repulsion swells the radius back up. Between Period 5 (4d) and Period 6 (5d), intervening 4f14 lanthanoid contraction cancels shell growth.',
    variables: [
      { symbol: String.raw`4d \approx 5d\text{ Twins}`, meaning: 'Zr ≈ Hf (72 vs 71 pm +4 ions), Nb ≈ Ta, Mo ≈ W (nearly identical radii & chemistry!)', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Sc (3d) -> Y (4d) -> La (5d) DOES expand normally because La (57) precedes the 14 4f lanthanoids; twin equality hits ONLY after 4f14 starting at Zr/Hf (Group 4 onward)!',
    ],
    examApplication:
      'Ordering 3d atomic radii (noting Cu < Zn expansion!), explaining why Zr & Hf occur together in nature and resist chemical separation, and Group 3 Sc < Y < La normality.',
    iiserTips:
      'Does Lanthanoid Contraction make Y ≈ La? NO — La (57) sits BEFORE 4f (58–71), so Y (180 pm) < La (187 pm) STILL grows! Twins start ONLY at Group 4 (Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W)!',
    commonTrap:
      'Claiming Sc < Y ≈ La or saying atomic radius shrinks all the way cleanly down to Zn!',
    crossRefs: ['Module 3', 'Formula 29', 'Table T02', 'Benchmark test-19'],
    isHighYield: true,
  },
  {
    id: 'f-11',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Ionization Anomalies ($\\mathrm{IE}_2, \\mathrm{IE}_3$) & Heavy $5d$ High-O.S. Stability',
    latex: String.raw`\mathrm{IE}_2:\; \mathrm{Cr}\,(1592) > \mathrm{Mn}\,(1509),\quad \mathrm{Cu}\,(1958) > \mathrm{Zn}\,(1733); \qquad \mathrm{IE}_3:\; \mathrm{Mn}\,(3248) > \mathrm{Fe}\,(2957), \qquad \text{Grp 6 Stability: } \mathrm{W(VI)} > \mathrm{Mo(VI)} > \mathrm{Cr(VI)}`,
    description:
      'Removing an electron from an already stable d5 or d10 ion core creates sharp upward IE jumps (IE_2 peaks at Cr+ d5 and Cu+ d10; IE_3 peaks at Mn2+ d5 and Zn2+ d10!). Down d-block Groups 4–8, expanding 4d/5d radial overlap makes higher oxidation states MORE stable than 3d (opposite to p-block inert pair!).',
    variables: [
      { symbol: String.raw`\mathrm{IE}_3(\mathrm{Fe}^{2+})`, meaning: 'Low IE3(Fe) favors easy Fe2+ -> Fe3+ (3d5) oxidation vs very high IE3(Mn2+) locking Mn(II)!', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'K2Cr2O7 (Cr +6) is a fierce oxidizing agent in acid, whereas Na2MoO4 and Na2WO4 (Mo +6, W +6) are weak/non-oxidizing stable oxoanions!',
    ],
    examApplication:
      'Ranking IE_2 (Cu max, Cr > Mn) & IE_3 (Zn > Ni > Mn > Fe), and contrasting p-block (+2/+3 down group) vs d-block (higher O.S. down group stability).',
    iiserTips:
      'Why does d-block stabilize HIGH oxidation states down a group while p-block lowers them? In d-block, 5d orbitals extend farther past the core so Δ_fH of high-O.S. bonds rises faster than IE sum; in p-block, 6s2 drops inert beneath 4f14!',
    commonTrap:
      'Applying inert-pair downward lowering to Group 6 d-metals (falsely calling CrO4^2- more stable than WO4^2-!), OR saying IE3(Fe) > IE3(Mn)!',
    crossRefs: ['Module 3', 'Formula 12', 'Formula 13', 'Table T02'],
    isHighYield: true,
  },
  {
    id: 'f-12',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Thermochemical Cycle for $E^\\circ(M^{2+}/M)$ & Unique $+0.34\\,\\mathrm{V}$ Copper Anomaly',
    latex: String.raw`\Delta H_{\text{net}}^\circ = \Delta_a H^\circ + \mathrm{IE}_1 + \mathrm{IE}_2 + \Delta_{\text{hyd}}H^\circ(M^{2+}), \qquad E^\circ(\mathrm{Cu^{2+}/Cu}) = +0.34\,\mathrm{V}\;(\text{ONLY positive in } 3d!)`,
    description:
      'Standard aqueous reduction potential E°(M2+/M) balances endothermic sublimation and ionization costs against exothermic hydration enthalpy of M2+. High Δ_aH° + IE1+IE2 of Copper goes uncompensated by hydration, leaving Cu unique in 3d with positive E°.',
    variables: [
      { symbol: String.raw`\Delta H_{\text{net}}^\circ`, meaning: 'More negative net cycle sum drives more negative E° (stronger reducing metal)', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
      { symbol: String.raw`E^\circ(\mathrm{Mn, Zn})`, meaning: 'Surprisingly negative: Mn (-1.18 V) via d5 stability/low ΔaH; Ni (-0.25 V) via huge Δ_hydH; Zn (-0.76 V) via d10 + low ΔaH', unit: String.raw`\mathrm{V}` },
    ],
    validity: [
      'Wait: Because E°(Cu2+/Cu) = +0.34 V > E°(H+/H2) = 0.00 V, Copper CANNOT liberate H2 from dilute HCl or H2SO4 (dissolves ONLY in oxidizing acids HNO3 or hot conc. H2SO4!).',
    ],
    examApplication:
      'Explaining why E°(Cu2+/Cu) is uniquely positive, why Mn (-1.18 V) & Zn (-0.76 V) stay unexpectedly negative, and why Ni (-0.25 V) beats Co?',
    iiserTips:
      'Every 3d metal except Copper (Ti to Ni, plus Zn) reduces H+ to H2 in dilute acids cleanly; ONLY Cu (+0.34 V) refuses dilute HCl!',
    commonTrap:
      'Claiming Copper displaces H2 from dil. H2SO4, or predicting Zn2+/Zn should have a positive potential because breaking 3d10 IE2 is huge!',
    crossRefs: ['Module 3', 'Formula 11', 'Formula 13', 'Benchmark test-05'],
    isHighYield: true,
  },
  {
    id: 'f-13',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Redox Couple $E^\\circ(M^{3+}/M^{2+})$, $\\mathrm{Cu}^+$ Disproportionation & $\\mathrm{Cr}^{2+}$ vs. $\\mathrm{Mn}^{3+}$',
    latex: String.raw`E^\circ(\mathrm{Cr^{3+}/Cr^{2+}}) = -0.41\,\mathrm{V}\;(\mathrm{Cr^{2+}}\text{ reduces}), \quad E^\circ(\mathrm{Mn^{3+}/Mn^{2+}}) = +1.57\,\mathrm{V}\;(\mathrm{Mn^{3+}}\text{ oxidizes}), \qquad 2\,\mathrm{Cu^+} \xrightarrow{\text{aq}} \mathrm{Cu^{2+}} + \mathrm{Cu}`,
    description:
      'Both Cr2+ and Mn3+ are d4 ions yet exhibit opposite chemical behavior: Cr2+ oxidizes readily to half-filled t2g^3 Cr3+ (-0.41 V), whereas Mn3+ greedily accepts an electron to reach spin-symmetric high-spin d5 Mn2+ (+1.57 V). Meanwhile aqueous Cu+ disproportionates driven by massive Δ_hydH(Cu2+).',
    variables: [
      { symbol: String.raw`\mathrm{CuI_2}\text{ Trap}`, meaning: 'Cu2+ + 2 I- fails to hold CuI2 — instead precipitates white Cu2I2 + I2 because solid CuI lattice beats hydration!', unit: 'Redox' },
    ],
    validity: [
      'Check Fe3+/Fe2+ (+0.77 V) vs Co3+/Co2+ (+1.97 V, fierce oxidant in water!) vs V3+/V2+ (-0.26 V, reducer).',
      'Thermodynamic check for disproportionation: E°_cell = E°(right) - E°(left) > 0 (so Cu+ 0.52 - 0.15 = +0.37 V > 0; MnO4^2- 2.26 - 0.56 = +1.70 V > 0!).',
    ],
    examApplication:
      'Comparing Cr2+ (reducing) vs Mn3+ (oxidizing) even though both are d4, Cu2+ + KI reaction products, and Co3+ oxidizing H2O!',
    iiserTips:
      'Why does Cr3+ (d3) beat Mn3+ (d4) so strongly in water? In octahedral [M(H2O)6]3+, Cr3+ sits in rock-solid half-filled t2g^3 (maximal CFSE!), while Mn3+ sits strained with one antibonding eg^1 electron!',
    commonTrap:
      'Claiming Cu2+ is always less stable than Cu+ (true only at 1000 °C/insoluble iodides — in water, Cu2+ dominates completely!), or listing Mn3+ as a reducer like Cr2+!',
    crossRefs: ['Module 3', 'Formula 12', 'Benchmark test-06', 'Benchmark test-07'],
    isHighYield: true,
  },
  {
    id: 'f-14',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'High Oxidation States Stabilized by Oxygen ($p\\pi\\text{–}d\\pi$) vs. Fluorine',
    latex: String.raw`\text{Highest } 3d \text{ Fluoride: } \mathrm{MnF_4},\;\mathrm{VF_5},\;\mathrm{CrF_6}, \qquad \text{Highest } 3d \text{ Oxide: } \mathrm{Mn_2O_7}\,(+7),\;\mathrm{FeO_4^{2-}}\,(+6), \qquad \mathrm{CrO}\text{ (Base)} < \mathrm{Cr_2O_3}\text{ (Amph)} < \mathrm{CrO_3}\text{ (Acid)}`,
    description:
      'Fluorine achieves extreme oxidation states via high lattice/bond energy and small size (CrF6, PtF6, VF5), yet fails at Mn(+7) because seven bulky single-bonded fluorines cannot pack sterically around Mn — whereas Oxygen forms multiple pπ–dπ bonds to reach Mn2O7 (+7) and CrO3 (+6).',
    variables: [
      { symbol: 'p\\pi\\text{–}d\\pi', meaning: 'Oxygen double-bond sharing requires HALF as many atoms (7 O halves needed stoichiometry per two Mn!)', unit: 'Bonding' },
    ],
    validity: [
      'All transition +2 monoxides (TiO..NiO) are BASIC; intermediate Cr2O3, MnO2, V2O5 show AMPHOTERIC character; highest states CrO3, Mn2O7, V2O5 are ACIDIC!',
      'Maximum oxidation state in 3d peaks at +7 (Mn); across all d-block peaks at +8 in RuO4 & OsO4 (4d/5d Group 8!). Note ALL Cu(II) halides form EXCEPT CuI2!',
    ],
    examApplication:
      'Why Mn2O7 (+7) exists while MnF7 fails (highest Mn fluoride is MnF4!), why OsO4 (+8) exists, and oxide acid–base ordering.',
    iiserTips:
      'Look at the Halide gap at both extremes: No CuI2 (redox reduction to CuI + I2), AND no MnF5/6/7 (steric/π limitation -> MnF4 max, while Mn2O7 exists via O multiple bonding)!',
    commonTrap:
      'Predicting MnF7 exists just because Mn2O7 exists, OR calling CrO3 and V2O5 purely basic oxides!',
    crossRefs: ['Module 3', 'Formula 11', 'Table T03'],
    isHighYield: true,
  },
  {
    id: 'f-15',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Spin-Only Magnetic Moment Formula & Rapid Unpaired-Electron Rule',
    latex: String.raw`\mu_{\text{so}} = \sqrt{n\,(n + 2)}\;\mathrm{BM}, \qquad n = \text{unpaired } d \text{ electrons} \;\; (1 \to 1.73,\; 2 \to 2.83,\; 3 \to 3.87,\; 4 \to 4.90,\; 5 \to 5.92\,\mathrm{BM})`,
    description:
      'Crystal-field surrounding ligands quench orbital angular momentum (L ≈ 0) across first-row 3d complexes, making measured effective magnetic moments align closely with pure spin-only values governed strictly by unpaired count n.',
    variables: [
      { symbol: 'n', meaning: 'Unpaired d-electron count in high-spin or low-spin complex', unit: '0–5' },
      { symbol: String.raw`\mu_{\text{so}}`, meaning: 'Calculated spin-only magnetic moment in Bohr Magnetons', unit: String.raw`\mathrm{BM}` },
    ],
    validity: [
      'Useful mental check: Notice the integer floor of μ_so ALWAYS equals n! (e.g., 4.90 -> n=4; 3.87 -> n=3; 5.92 -> n=5!).',
      'Watch orbital contribution slight deviations experimentally in high-spin Co2+ (3d7, μ_obs ~ 4.4–5.2 vs 3.87 BM spin-only).',
    ],
    examApplication:
      'Calculating μ for Cr2+, Mn2+, Fe2+, Fe3+, Co2+, Ni2+, Cu2+, and identifying ion charge when μ = 2.83 BM or 4.90 BM is supplied.',
    iiserTips:
      'Given μ_exp ≈ 4.9 BM -> immediately read integer digit "4" -> n = 4 unpaired electrons -> look for high-spin d4 (Cr2+, Mn3+) or high-spin d6 (Fe2+)!',
    commonTrap:
      'Using μ_so = √(n(n+2)) blindly for Lanthanoid Ln3+ ions like Dy3+ or Eu3+ (where shielded 4f orbitals keep full unquenched L contribution)!',
    crossRefs: ['Module 3', 'Formula 4', 'Formula 30', 'Benchmark test-02'],
    isHighYield: true,
  },
  {
    id: 'f-16',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Transition Ion Colour: Crystal-Field $d\\text{–}d$ Excitation vs. Intense $d^0$ LMCT',
    latex: String.raw`\Delta E = h\nu = \frac{hc}{\lambda_{\text{abs}}}, \qquad \text{Colour Mechanism} = \begin{cases} d^0 / d^{10}\text{ aqua}: & \text{Colourless } (\mathrm{Sc^{3+}, Ti^{4+}, Cu^+, Zn^{2+}}) \\ d^1\text{–}d^9\text{ aqua}: & \text{Weak } d\text{–}d\text{ excitation (except } d^5\,\mathrm{Mn^{2+}} \text{ pale pink)} \\ d^0\text{ oxoanions}: & \text{Intense allowed } \mathrm{O}(2p) \to M(3d)\text{ LMCT } (\mathrm{MnO_4^-, Cr_2O_7^{2-}}) \end{cases}`,
    description:
      'Hydrated d1–d9 complexes absorb visible light matching split Δ_oct to promote an electron from t2g to eg, transmitting the complementary colour. Conversely, empty d0 oxoanions carrying high-charge metals exhibit intense allowed Ligand-to-Metal Charge Transfer (LMCT), 1000× darker than d–d bands.',
    variables: [
      { symbol: String.raw`\lambda_{\text{abs}}`, meaning: 'Absorbed visible wavelength (e.g. [Ti(H2O)6]3+ absorbs ~498 nm blue-green -> looks violet!)', unit: String.raw`\mathrm{nm}` },
      { symbol: 'LMCT', meaning: 'Ligand-to-Metal Charge Transfer from filled O(2p) into vacant d0 orbitals of Mn(+7), Cr(+6), V(+5)', unit: 'Transition' },
    ],
    validity: [
      'Wait: Anhydrous CuSO4 is WHITE (no H2O crystal-field splitting!), while hydrated CuSO4·5H2O is BLUE!',
      'Spin-forbidden d5 [Mn(H2O)6]2+ cannot flip a spin during d–d absorption -> extremely faint pale pink despite having 5 unpaired electrons!',
    ],
    examApplication:
      'Diagnosing WHY MnO4- (deep purple, d0), CrO4^2- (yellow, d0), and Cr2O7^2- (orange, d0) are intensely coloured despite having ZERO d electrons!',
    iiserTips:
      'Check d-count BEFORE blaming d–d! If an ion is d0 (or d10 like Cu2O red, AgI yellow, HgI2 scarlet!) and coloured, the true mechanism is ALWAYS Charge Transfer (LMCT)!',
    commonTrap:
      'Answering "d–d transition" when asked why KMnO4 or K2Cr2O7 is deeply coloured, OR expecting anhydrous CuSO4 to stay blue!',
    crossRefs: ['Module 3', 'Formula 20', 'Benchmark test-04', 'Table T03'],
    isHighYield: true,
  },
  {
    id: 'f-17',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Variable-State Homogeneous/Surface Catalysis & Interstitial Voids',
    latex: String.raw`\text{Interstitials } (\mathrm{TiC, Mn_4N, Fe_3H, VH_{0.56}, TiH_{1.7}}): \quad \text{Non-stoichiometric,\; Conductive,\; High m.p.,\; Chemically Inert}`,
    description:
      'Transition metals catalyze reactions via exposed d-orbitals forming reactive surface intermediates (solid heterogeneous) and cycling easily between adjacent oxidation states (homogeneous, e.g. 2 Fe3+ + 2 I- -> 2 Fe2+ + I2 followed by S2O8^2- regeneration). Trapping tiny H, B, C, or N atoms inside octahedral/tetrahedral crystal voids yields tough refractory interstitials.',
    variables: [
      { symbol: String.raw`\text{Void Hosts}`, meaning: 'Small H, B, C, N atoms fit cleanly into transition close-packed interstices', unit: 'Solids' },
    ],
    validity: [
      'CRITICAL PROPERTY: Interstitial carbides/nitrides/hydrides retain METALLIC ELECTRICAL CONDUCTIVITY while boosting hardness and melting points ABOVE pure parent metals!',
      'Homogeneous Fe3+ catalysis of (2I- + S2O8^2- -> I2 + 2SO4^2-) works ONLY because E°(Fe3+/Fe2+) = +0.77 V lies strictly between E°(I2/I-) = +0.54 V and E°(S2O8^2-/SO4^2-) = +2.01 V!',
    ],
    examApplication:
      'Listing 4 diagnostic characteristics of interstitial compounds (hard, higher m.p. than pure metal, conductive, chemically inert, non-stoichiometric) and Fe3+ catalytic mechanism.',
    iiserTips:
      'Spot the false statement in interstitial MCQs: "Interstitial compounds lose metallic conductivity / become covalent insulators" -> FALSE, they retain full metallic conductivity!',
    commonTrap:
      'Saying interstitial hydrides/carbides are strictly stoichiometric (like CH4) or non-conducting ionic insulators!',
    crossRefs: ['Module 3', 'Formula 36', 'Formula 37'],
    isHighYield: false,
  },
  {
    id: 'f-18',
    chapterId: 5,
    moduleId: 3,
    category: 'General Properties of Transition Elements',
    title: 'Hume–Rothery Alloy Criterion & Classic Transition Alloy Compositions',
    latex: String.raw`\frac{|r_{\text{solute}} - r_{\text{solvent}}|}{r_{\text{solvent}}} \times 100\% \le 15\%, \qquad \text{Brass}=\mathrm{Cu+Zn},\quad \text{Bronze}=\mathrm{Cu+Sn},\quad \text{German Silver}=\mathrm{Cu+Zn+Ni}\;(0\%\,\mathrm{Ag!})`,
    description:
      'Closely similar metallic radii across the 3d/4d series allow transition metals to substitute cleanly for each other in crystal lattices, producing harder, higher-melting, corrosion-resistant alloys.',
    variables: [
      { symbol: '15\\%', meaning: 'Maximum atomic radius mismatch permitted for continuous substitutional solid solutions', unit: 'Tolerance' },
    ],
    validity: [
      'Key alloy watchlist: Brass (Cu+Zn); Bronze (Cu+Sn); German Silver (Cu 60% + Zn 20% + Ni 20% -> CONTAINS ZERO SILVER!); Stainless steel (Fe + Cr + Ni).',
    ],
    examApplication:
      'Classic trap MCQ asking "Which alloy contains NO Silver?" (German Silver!) or distinguishing Brass vs Bronze.',
    iiserTips:
      'Brass has "Z" no -> Br-a-ss -> Cu+Zn (wait: remember BraZZ = Zn while BroNze = TiN Sn!! "BronZe contains tiN (Sn), NOT Zn!"). And German Silver = NO Ag!',
    commonTrap:
      'Mixing up Tin (Bronze) and Zinc (Brass), OR thinking German Silver contains Silver (Ag)!',
    crossRefs: ['Module 3', 'Formula 10', 'Formula 37', 'Benchmark test-08'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 04: SOME IMPORTANT COMPOUNDS OF TRANSITION ELEMENTS
  // =====================================================================
  {
    id: 'f-19',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Industrial Potassium Dichromate Synthesis from Chromite Ore',
    latex: String.raw`4\,\mathrm{FeCr_2O_4} + 8\,\mathrm{Na_2CO_3} + 7\,\mathrm{O_2} \longrightarrow 8\,\mathrm{Na_2CrO_4} + 2\,\mathrm{Fe_2O_3} + 8\,\mathrm{CO_2}, \qquad \mathrm{Na_2Cr_2O_7} + 2\,\mathrm{KCl} \longrightarrow \mathrm{K_2Cr_2O_7}\downarrow + 2\,\mathrm{NaCl}`,
    description:
      'Chromite ore is roasted with sodium carbonate in excess air giving soluble yellow sodium chromate; acidification with H2SO4 crystallizes Na2SO4·10H2O leaving orange Na2Cr2O7 solution, from which KCl precipitates less-soluble orange K2Cr2O7 crystals cleanly.',
    variables: [
      { symbol: String.raw`\mathrm{FeCr_2O_4}`, meaning: 'Chromite ore (Fe(+2), Cr(+3)): oxidized by O2 to Fe2O3 (+3) and Na2CrO4 (+6)', unit: 'Ore' },
    ],
    validity: [
      'Why K2Cr2O7 is used as a primary volumetric standard over Na2Cr2O7: K2Cr2O7 is non-hygroscopic and less water-soluble, crystallizing pure on KCl addition!',
    ],
    examApplication:
      'Balancing step stoichiometry (8 CO2 released per 4 FeCr2O4; 7 O2!), identifying solid byproduct Fe2O3, and why Na2Cr2O7 converts to K2Cr2O7.',
    iiserTips:
      'Check why Na2Cr2O7 -> K2Cr2O7 works: Sodium dichromate is MUCH MORE water-soluble and deliquescent, so adding KCl precipitates pure non-hygroscopic orange K2Cr2O7!',
    commonTrap:
      'Thinking K2Cr2O7 is made directly by roasting Chromite with K2CO3 and HCl (using K2CO3 is avoided / Na2CO3 + H2SO4 then KCl double decomposition is standard)!',
    crossRefs: ['Module 4', 'Formula 20', 'Formula 21'],
    isHighYield: true,
  },
  {
    id: 'f-20',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Chromate–Dichromate pH Switch & Tetrahedral Bridge Geometry',
    latex: String.raw`2\,\mathrm{CrO_4^{2-}}\;(\text{yellow}) + 2\,\mathrm{H^+} \rightleftharpoons \mathrm{Cr_2O_7^{2-}}\;(\text{orange}) + \mathrm{H_2O}, \qquad \mathrm{Cr_2O_7^{2-}}:\; 6\;\text{term}\;(163\,\mathrm{pm}),\;\; 2\;\text{bridge}\;(179\,\mathrm{pm}),\;\; \angle\mathrm{Cr-O-Cr} = 126^\circ`,
    description:
      'Chromate and dichromate exist in rapid pH-controlled acid–base condensation equilibrium at UNCHANGED Cr(+6) oxidation state. In dichromate, two CrO4 tetrahedra share one oxygen vertex: six resonant terminal Cr–O bonds (163 pm, stronger π) sit shorter than two bridging Cr–O–Cr links (179 pm).',
    variables: [
      { symbol: String.raw`\text{pH}<4 / >8`, meaning: 'Acid shifts equilibrium right (orange Cr2O7^2-); alkali shifts left (yellow CrO4^2-)', unit: 'Equilibrium' },
      { symbol: String.raw`126^\circ`, meaning: 'Bent Cr–O–Cr bridging angle joining the two sp3-tetrahedral d^0 Cr(+6) centers', unit: 'Degrees' },
    ],
    validity: [
      'ZERO electron transfer occurs during CrO4^2- <-> Cr2O7^2- interconversion (both species contain Cr(+6) and d0)!',
      'Total equivalent Cr–O terminal bonds in Cr2O7^2- = 6 (all equal 163 pm by resonance; NO 163 vs 179 terminal split!).',
    ],
    examApplication:
      'Counting equal Cr–O bond lengths in Cr2O7^2- (6 equal terminal + 2 equal longer bridge), bridge bond angle (126°), and testing redox neutrality.',
    iiserTips:
      'Test any chromate question with one check: "Did Cr change +6?" If NO (+6 -> +6), it is PURE acid–base pH equilibrium, NOT redox!',
    commonTrap:
      'Claiming all 8 Cr–O bonds in Cr2O7^2- are equal, OR thinking H+ reduces CrO4^2- to Cr2O7^2-!',
    crossRefs: ['Module 4', 'Formula 16', 'Formula 19', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-21',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Acidified Dichromate Oxidations & Equivalent Mass ($E = M/6$)',
    latex: String.raw`\mathrm{Cr_2O_7^{2-}} + 14\,\mathrm{H^+} + 6\,e^- \longrightarrow 2\,\mathrm{Cr^{3+}}\;(\text{green}) + 7\,\mathrm{H_2O}, \qquad E_{\mathrm{K_2Cr_2O_7}} = \frac{294.18}{6} = 49.03\,\mathrm{g\,eq^{-1}}`,
    description:
      'Unlike permanganate, acidified dichromate (+1.33 V) safely titrates in dilute HCl without oxidizing Cl- to Cl2! Each mole accepts 6 electrons reducing two Cr(+6) atoms into green hexaaquachromium(III).',
    variables: [
      { symbol: String.raw`1:6\text{ Ratio}`, meaning: '1 mol Cr2O7^2- oxidizes 6 mol Fe2+, 6 mol I- (-> 3 I2), 3 mol Sn2+, or 3 mol H2S (-> 3 S)', unit: 'Stoichiometry' },
    ],
    validity: [
      'Oxidizing strength comparison in acid: MnO4- (+1.51 V) > Cr2O7^2- (+1.33 V) -> hence Cr2O7^2- does NOT oxidize dilute Cl- whereas MnO4- oxidizes Cl- to Cl2!',
    ],
    examApplication:
      'Titration equivalents between K2Cr2O7 and Mohr’s salt FeSO4·(NH4)2SO4·6H2O, I-, H2S (milky sulfur precipitate), or SO2.',
    iiserTips:
      'Safe acid selection: Can use HCl with K2Cr2O7 (+1.33 V < Cl2/Cl- +1.36 V); NEVER use HCl with KMnO4 (+1.51 V)!',
    commonTrap:
      'Using n = 3 instead of n = 6 for Cr2O7^2- (forgetting there are TWO Chromium atoms per Cr2O7^2- ion -> 2 × (+6 - +3) = 6e-)!',
    crossRefs: ['Module 4', 'Formula 22', 'Benchmark test-09', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-22',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Butterfly Blue $\\mathrm{CrO}_5$ ($+6$) & Selective Chromyl Chloride Test',
    latex: String.raw`\mathrm{Cr_2O_7^{2-}} + 2\mathrm{H^+} + 4\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{CrO(O_2)_2}\;(\text{deep blue},\;\mathrm{Cr}=+6) + 5\mathrm{H_2O}, \qquad 4\mathrm{Cl^-} + \mathrm{Cr_2O_7^{2-}} + 6\mathrm{H^+} \longrightarrow 2\mathrm{CrO_2Cl_2}\uparrow + 3\mathrm{H_2O}`,
    description:
      'Acidified dichromate reacts with H2O2 to give ethereal deep-blue butterfly chromium pentoxide containing TWO peroxo (-O-O-) loops and one terminal oxo (=O) bond around Cr(+6). Heating ionic chloride salts with solid K2Cr2O7 and conc. H2SO4 evolves red CrO2Cl2 vapours forming yellow Na2CrO4 in NaOH.',
    variables: [
      { symbol: String.raw`\mathrm{CrO_5}`, meaning: '4 peroxo O atoms (-1 each) + 1 oxo O (-2) = -6 -> Cr oxidation state = +6!', unit: 'Peroxo Complex' },
      { symbol: String.raw`\mathrm{CrO_2Cl_2}`, meaning: 'Volatile red Chromyl Chloride liquid/vapour confirmatory test for ionic Cl-', unit: 'Vapour' },
    ],
    validity: [
      'Chromyl Chloride Test EXCEPTIONS (fail!): Covalent/insoluble chlorides AgCl, HgCl2, PbCl2, SnCl4 fail to generate CrO2Cl2! Plus Br- and I- release brown Br2 / violet I2 vapours instead (never turning NaOH yellow chromate -> confirms NO Cl- false positive)!',
    ],
    examApplication:
      'Counting Cr–O peroxo linkages (2) & true oxidation state (+6!) in CrO5, and spotting which chloride FAILS the chromyl chloride test (HgCl2, AgCl, PbCl2).',
    iiserTips:
      'Remember why AgCl, HgCl2, and PbCl2 fail chromyl chloride test: they barely dissolve/ionize in conc. H2SO4 to feed free Cl-!',
    commonTrap:
      'Assigning +10 oxidation state to Chromium in CrO5, OR picking AgCl/HgCl2 as giving positive red CrO2Cl2 test!',
    crossRefs: ['Module 4', 'Formula 21', 'Benchmark test-14'],
    isHighYield: true,
  },
  {
    id: 'f-23',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Industrial $\\mathrm{KMnO}_4$ Preparation & Manganate Disproportionation',
    latex: String.raw`2\,\mathrm{MnO_2} + 4\,\mathrm{KOH} + \mathrm{O_2} \longrightarrow 2\,\mathrm{K_2MnO_4}\;(\text{dark green } d^1) + 2\,\mathrm{H_2O}, \qquad 3\,\mathrm{MnO_4^{2-}} + 4\,\mathrm{H^+} \longrightarrow 2\,\mathrm{MnO_4^-}\;(\text{purple } d^0) + \mathrm{MnO_2}\downarrow + 2\,\mathrm{H_2O}`,
    description:
      'Fusing pyrolusite (MnO2) with KOH and air/KNO3 oxidizes Mn(+4) cleanly to dark-green paramagnetic tetrahedral manganate (MnO4^2-, d1 -> 1.73 BM). Passing CO2, acidifying, or electrolyzing forces Mn(+6) to disproportionate simultaneously to purple diamagnetic Mn(+7) permanganate and MnO2.',
    variables: [
      { symbol: String.raw`\mathrm{MnO_4^{2-}}`, meaning: 'Tetrahedral green manganate(VI), d1 (1 unpaired e-, 1.73 BM, paramagnetic!)', unit: 'Paramagnetic' },
      { symbol: String.raw`\mathrm{MnO_4^-}`, meaning: 'Tetrahedral purple permanganate(VII), d0 (0 unpaired e-, LMCT dark colour)', unit: 'Diamagnetic' },
    ],
    validity: [
      'Notice BOTH MnO4^2- (green) and MnO4- (purple) feature tetrahedral Mn bonding via O(2p) -> Mn(3d) π-overlap!',
      'At high temperature >513 K, solid KMnO4 decomposes thermally releasing O2: 2 KMnO4 -> K2MnO4 + MnO2 + O2!',
    ],
    examApplication:
      'Comparing structure/magnetism of MnO4^2- (green, 1.73 BM) vs MnO4- (purple, 0 BM), balancing thermal decomposition, and CO2/acid disproportionation.',
    iiserTips:
      'One word splits manganate vs permanganate on exams: MnO4^2- (2- charge) = green d1 PARAMAGNETIC (1.73 BM); MnO4- (1- charge) = purple d0 DIAMAGNETIC (0 BM)!',
    commonTrap:
      'Labeling dark green K2MnO4 diamagnetic, OR thinking MnO4- is paramagnetic like O2!',
    crossRefs: ['Module 4', 'Formula 16', 'Formula 24', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-24',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Three-Medium Permanganate Half-Reactions & Equivalent Masses ($M/5, M/3, M/1$)',
    latex: String.raw`\text{Acidic}: \mathrm{MnO_4^-} + 8\mathrm{H^+} + 5e^- \to \mathrm{Mn^{2+}} + 4\mathrm{H_2O}\;\;(M/5), \quad \text{Neutral}: +2\mathrm{H_2O}+3e^- \to \mathrm{MnO_2} + 4\mathrm{OH^-}\;\;(M/3), \quad \text{Conc. Base}: +e^- \to \mathrm{MnO_4^{2-}}\;\;(M/1)`,
    description:
      'Permanganate oxidizing stoichiometry flips sharply across solution pH: accepting 5 electrons in strongly acidic dilute H2SO4, 3 electrons in neutral/faintly alkaline water, and just 1 electron in strongly concentrated KOH.',
    variables: [
      { symbol: String.raw`E_{\text{acid}} / E_{\text{neut}} / E_{\text{alk}}`, meaning: 'With M = 158.03 g/mol -> 31.61 / 52.68 / 158.03 g/eq', unit: String.raw`\mathrm{g\,eq^{-1}}` },
    ],
    validity: [
      'CRITICAL TITRATION RULE: Acidify KMnO4 ONLY with dilute H2SO4! Using HCl yields false high titres because MnO4- oxidizes Cl- -> Cl2 (+1.51 V > +1.36 V); HNO3 itself oxidizes the analyte!',
    ],
    examApplication:
      'Instant calculation of KMnO4 equivalent mass or molar ratio at specified pH (acidic vs neutral vs strong alkali).',
    iiserTips:
      'Notice the odd descending n-factor rhythm across pH: Acid = 5, Neutral/Mild = 3, Strong Base = 1! Dividing 158 by 5, 3, or 1 nails every equivalent mass MCQ!',
    commonTrap:
      'Using M/5 for neutral/alkaline KMnO4 problems or acidifying KMnO4 titrations with HCl!',
    crossRefs: ['Module 4', 'Formula 25', 'Formula 26', 'Benchmark test-10', 'Table T04'],
    isHighYield: true,
  },
  {
    id: 'f-25',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Permanganate Substrate Chemistry: Acid ($\\mathrm{I}_2, \\mathrm{CO}_2$) vs. Neutral ($\\mathrm{IO}_3^-, \\mathrm{SO}_4^{2-}$)',
    latex: String.raw`\text{Acidic } \mathrm{I^-}: 2\mathrm{MnO_4^-} + 10\mathrm{I^-} + 16\mathrm{H^+} \to 2\mathrm{Mn^{2+}} + 5\mathrm{I_2} + 8\mathrm{H_2O}, \qquad \text{Neutral } \mathrm{I^-}: 2\mathrm{MnO_4^-} + \mathrm{H_2O} + \mathrm{I^-} \to 2\mathrm{MnO_2} + 2\mathrm{OH^-} + \mathrm{IO_3^-}`,
    description:
      'Beyond changing its own reduction product (Mn2+ vs MnO2), permanganate oxidizes substrates to radically different products depending on pH: iodide stops at I2 in acid yet climbs all the way to iodate (IO3-) in neutral/faintly alkaline solution, while neutral thiosulfate (S2O3^2-) converts quantitatively to sulfate (SO4^2-).',
    variables: [
      { symbol: String.raw`\mathrm{C_2O_4^{2-}}\text{ Kinetics}`, meaning: 'Initially slow at room T; warming to 60 °C creates Mn2+ which then acts as a homogeneous AUTOCATALYST!', unit: '60 °C' },
    ],
    validity: [
      'Neutral KMnO4 + Thiosulfate: 8 MnO4- + 3 S2O3^2- + H2O -> 8 MnO2 + 6 SO4^2- + 2 OH- (n(S2O3^2-) = 8 -> 2×4 = 8e-!).',
      'Acidic KMnO4 + Nitrite / Sulfite / H2O2: oxidizes NO2- -> NO3- (2:5), SO3^2- -> SO4^2- (2:5), H2O2 -> O2 (2:5).',
    ],
    examApplication:
      'Differentiating acidic vs neutral KMnO4 products of I- (I2 vs IO3-!) and S2O3^2- (-> SO4^2- with 8:3 stoichiometry!), plus 60 °C oxalate autocatalysis.',
    iiserTips:
      'Two classic IAT "product traps" inside Topic 4: Neutral KMnO4 turns I- into IODATE (IO3-, n=6, 2:1 ratio!), and turns S2O3^2- into SULFATE (SO4^2-, n=8, 8:3 ratio!) — NEVER stop at S4O6^2-!',
    commonTrap:
      'Writing I2 as product in neutral KMnO4 + KI, OR S4O6^2- instead of SO4^2- in KMnO4 + S2O3^2-!',
    crossRefs: ['Module 4', 'Formula 24', 'Benchmark test-12', 'Benchmark test-13'],
    isHighYield: true,
  },
  {
    id: 'f-26',
    chapterId: 5,
    moduleId: 4,
    category: 'Some Important Compounds of Transition Elements',
    title: 'Multi-Center Reductant Equivalence Law ($\\mathrm{FeC}_2\\mathrm{O}_4,\\; \\mathrm{Cu}_2\\mathrm{S},\\; \\mathrm{As}_2\\mathrm{S}_3$)',
    latex: String.raw`n_{\text{ox}}\,N_{\text{ox}} = n_{\text{red}}\,N_{\text{red}}, \qquad n(\mathrm{FeC_2O_4}) = \underbrace{1}_{\mathrm{Fe^{2+}\to Fe^{3+}}} + \underbrace{2}_{\mathrm{C_2O_4^{2-}\to 2CO_2}} = 3`,
    description:
      'When a salt contains BOTH a reducing cation and a reducing anion (such as ferrous oxalate FeC2O4 or sulfides like As2S3 / Cu2S), total electron transfer n_red sums EVERY oxidized center cleanly for instant gram-equivalence titrations.',
    variables: [
      { symbol: 'N_{\\text{ox}}, N_{\\text{red}}', meaning: 'Electron equivalents exchanged per formula unit (6 for Cr2O7^2-, 5 for acid MnO4-)', unit: 'eq/mol' },
    ],
    validity: [
      '1 mol FeC2O4 requires 3/5 = 0.60 mol acidic KMnO4, OR 3/6 = 0.50 mol acidic K2Cr2O7!',
      '1 mol Ferric oxalate Fe2(C2O4)3 has already oxidized Fe3+, so ONLY three oxalates react: n = 3 × 2 = 6 -> 1.2 mol KMnO4 or 1.0 mol K2Cr2O7!',
    ],
    examApplication:
      'Calculating moles of KMnO4 / K2Cr2O7 needed to oxidize 1 mole of FeC2O4, Fe2(C2O4)3, Fe0.9O, or As2S3 in IAT numericals.',
    iiserTips:
      'Compare Ferrous vs Ferric oxalate immediately: FeC2O4 gives n = 1 + 2 = 3 (0.6 mol KMnO4), whereas Fe2(C2O4)3 keeps Fe3+ unchanged so n = 0 + 3×2 = 6 (1.2 mol KMnO4)!',
    commonTrap:
      'Setting n = 1 for FeC2O4 (ignoring oxalate!), or oxidizing Fe3+ inside Fe2(C2O4)3!',
    crossRefs: ['Module 4', 'Formula 21', 'Formula 24', 'Benchmark test-11'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 05: THE LANTHANOIDS (4f SERIES)
  // =====================================================================
  {
    id: 'f-27',
    chapterId: 5,
    moduleId: 5,
    category: 'The Lanthanoids (4f Series)',
    title: 'Lanthanoid Ground Configurations ($5d^1$ Quartet) & $\\mathrm{Ln}^{3+} = 4f^{Z-57}$ Formula',
    latex: String.raw`\text{5d}^1\text{ Atoms}: \mathrm{La}\,(57),\, \mathrm{Ce}\,(58),\, \mathrm{Gd}\,(64),\, \mathrm{Lu}\,(71); \qquad \mathrm{Ln^{3+}} = [\mathrm{Xe}]\,4f^{Z - 57}\;\;(\text{exact for ALL } Z = 57\text{--}71!)`,
    description:
      'All lanthanoids feature very close 4f and 5d energies atop a filled 6s2 outer shell. Four elements retain a 5d1 electron (La f0d1, Ce f1d1, Gd f7d1 half-filled, Lu f14d1 full-filled), while every other member pushes all remaining electrons directly into 4f. Upon forming the universal +3 ion, ALL 6s2 and 5d electrons vanish uniformly to leave exact occupancy Z - 57.',
    variables: [
      { symbol: String.raw`\mathrm{Eu}\,(63),\;\mathrm{Yb}\,(70)`, meaning: 'Adopt [Xe] 4f7 6s2 and [Xe] 4f14 6s2 (ZERO 5d -> explains stable +2 states!)', unit: '4f^7, 4f^{14}' },
    ],
    validity: [
      'Check Z - 57 instantly: La3+ (0), Ce3+ (1), Nd3+ (3), Sm3+ (5), Eu3+ (6), Gd3+ (7), Tb3+ (8), Yb3+ (13), Lu3+ (14)!',
    ],
    examApplication:
      'Identifying exact 4f count in Gd, Eu2+, Ce4+, Lu3+, or finding which neutral atom has 4f7 5d1 6s2 (Gd, Z=64!).',
    iiserTips:
      'Lock in 4 lanthanoid rules cleanly: Only La, Ce, Gd, Lu hold 5d1 neutrally; ALL Ln3+ obey 4f^(Z-57) cleanly with ZERO 5d or 6s electrons!',
    commonTrap:
      'Writing Cerium as [Xe] 4f2 6s2 (it IS [Xe] 4f1 5d1 6s2!) or Gadolinium as 4f8 6s2!',
    crossRefs: ['Module 5', 'Formula 28', 'Benchmark test-15', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-28',
    chapterId: 5,
    moduleId: 5,
    category: 'The Lanthanoids (4f Series)',
    title: 'Anomalous $+2$ Reductants ($\\mathrm{Eu}^{2+}, \\mathrm{Yb}^{2+}$) & $+4$ Oxidants ($\\mathrm{Ce}^{4+}, \\mathrm{Tb}^{4+}$)',
    latex: String.raw`\mathrm{Ce^{4+}}\,(4f^0,\; E^\circ=+1.74\,\mathrm{V}) + e^- \to \mathrm{Ce^{3+}}\;(\text{Strong Oxidant}), \qquad \mathrm{Eu^{2+}}\,(4f^7,\; E^\circ=-0.36\,\mathrm{V}) \to \mathrm{Eu^{3+}} + e^-\;(\text{Strong Reductant})`,
    description:
      'Although +3 is overwhelmingly stable across all lanthanoids (where ΣIE_1..3 balances hydration), empty 4f0, half-filled 4f7, and filled 4f14 stabilization permits occasional +4 or +2 ions. Crucially, however, ALL non-+3 lanthanoid ions strive to return rapidly to +3!',
    variables: [
      { symbol: String.raw`\mathrm{Ce^{4+}, Tb^{4+}}`, meaning: 'Attain 4f0 and 4f7 yet act as strong volumetric OXIDANTS returning to +3 (Ce4+ oxidizes even water slowly!)', unit: 'Oxidants' },
      { symbol: String.raw`\mathrm{Eu^{2+}, Yb^{2+}, Sm^{2+}}`, meaning: 'Attain 4f7 and 4f14 yet act as strong REDUCING agents reverting back to +3!', unit: 'Reductants' },
    ],
    validity: [
      'Pr4+, Nd4+, Dy4+ exist ONLY in solid fluorides/oxides (PrO2, NdF4), NOT in aqueous solution.',
      'Eu2+ mimics alkaline earth Ba2+/Sr2+ in crystal size and insoluble sulfate behavior!',
    ],
    examApplication:
      'Classic IAT conceptual trap: "Eu2+ achieves half-filled 4f7 — so is Eu2+ stable against oxidation, oxidizing, or strongly REDUCING?" -> Strong REDUCING agent!',
    iiserTips:
      'Mnemonic for f-block redox: "+3 is HOME!" Anything ABOVE +3 (Ce4+, Tb4+) wants to come DOWN (OXIDIZING agents); anything BELOW +3 (Eu2+, Yb2+, Sm2+) wants to climb UP (REDUCING agents)!',
    commonTrap:
      'Thinking Ce4+ (noble-gas 4f0) is unreactive or reducing, OR thinking Eu2+ (half-filled 4f7) acts as an oxidizing agent!',
    crossRefs: ['Module 5', 'Formula 27', 'Benchmark test-17', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-29',
    chapterId: 5,
    moduleId: 5,
    category: 'The Lanthanoids (4f Series)',
    title: 'Lanthanoid Contraction, $\\mathrm{Eu/Yb}$ Metallic Spikes & $\\mathrm{Ln(OH)}_3$ Basicity',
    latex: String.raw`r(\mathrm{La^{3+}}) = 103.2\,\mathrm{pm} \longrightarrow r(\mathrm{Lu^{3+}}) = 86.1\,\mathrm{pm}, \qquad \text{Hydroxide Basicity: } \mathrm{La(OH)_3} > \mathrm{Ce(OH)_3} > \dots > \mathrm{Lu(OH)_3}`,
    description:
      'Across 58->71, each added proton pulls harder than the newly added diffuse 4f electron can screen, contracting Ln3+ radii smoothly by ~17 pm overall. By Fajans Rule, tiny Lu3+ polarizes OH- most covalently, decreasing basic strength continuously from La(OH)3 down to Lu(OH)3.',
    variables: [
      { symbol: String.raw`\mathrm{Eu, Yb}\text{ Metal Peaks}`, meaning: 'Divalent metallic bonding (2 conduction e- vs 3 in other Ln) spikes atomic radius sharply at Eu (208 pm) and Yb (194 pm)!', unit: String.raw`\mathrm{pm}` },
    ],
    validity: [
      'Notice difference: Ln3+ IONIC radii decrease smoothly without dips; pure ELEMENTAL METALLIC radii show two huge upward spikes at Eu and Yb!',
      'Hydroxide separation enables fractional crystallization/ion-exchange purification because La(OH)3 basicity >> Lu(OH)3.',
    ],
    examApplication:
      'Ordering hydroxide basicity La(OH)3 vs Lu(OH)3 (most vs least basic!), metallic radius spikes at Eu/Yb, and Zr ≈ Hf size conservation.',
    iiserTips:
      'Two trends often scrambled: IONIC Ln3+ shrinks monotonically (La3+ > ... > Lu3+), whereas METALLIC atomic radii jump up at Eu & Yb; and BASICITY decreases La(OH)3 > Lu(OH)3 (identical to Ca > Be down Fajans polarization)!',
    commonTrap:
      'Assuming smaller Lu3+ makes Lu(OH)3 stronger base than La(OH)3, OR missing Eu/Yb divalent metallic expansion!',
    crossRefs: ['Module 5', 'Formula 10', 'Benchmark test-19', 'Table T05'],
    isHighYield: true,
  },
  {
    id: 'f-30',
    chapterId: 5,
    moduleId: 5,
    category: 'The Lanthanoids (4f Series)',
    title: 'Lanthanoid Orbital-Coupled Magnetism ($J = L \\pm S$) & $\\mathrm{Gd}^{3+}$ Exception',
    latex: String.raw`\mu_{\text{eff}} = g\sqrt{J(J+1)}\;\mathrm{BM}, \qquad \mathrm{Gd^{3+}}/\mathrm{Eu^{2+}}\;(4f^7):\; L = 0 \implies \mu_{\text{eff}} = \mu_{\text{so}} = \sqrt{7(9)} = 7.94\,\mathrm{BM}`,
    description:
      'Deeply buried 4f orbitals stay shielded behind filled 5s2 5p6 shells and do NOT suffer ligand-field quenching. Therefore orbital angular momentum L adds strongly to spin S, invalidating spin-only √(n(n+2)) for nearly all Ln3+ ions EXCEPT L = 0 closed/half-filled configurations (La3+ f0, Gd3+ f7, Lu3+ f14)!',
    variables: [
      { symbol: 'g', meaning: 'Landé g-factor coupling spin S and orbital L into total J', unit: 'Dimless' },
      { symbol: String.raw`\mathrm{Eu^{3+}}\,(4f^6)`, meaning: 'Spin-orbit J = 0 ground state yet thermal mixing yields ~3.4 BM (vs spin-only 6.93 BM)!', unit: String.raw`\mathrm{BM}` },
    ],
    validity: [
      'Wait: Even though Sm3+ (f5) and Eu3+ (f6) have 5 and 6 unpaired f-electrons, their spin-only formula misses badly (experimental ~1.5 and 3.4 BM)! Conversely Nd3+ (f3 -> 3.6 BM) & Dy3+ (f9 -> 10.6 BM) follow J coupling.',
    ],
    examApplication:
      'Comparing which lanthanoid ion obeys spin-only accurately (Gd3+ = 7.94 BM, La3+ / Ce4+ / Lu3+ / Yb2+ = 0), and explaining WHY deep 4f shielding stops quenching.',
    iiserTips:
      'Question trick: "Which Ln3+ has μ_exp ≈ √(n(n+2))?" Look straight for Gd3+ (4f7, S=7/2, L=0, 7.94 BM -> also why Gd chelates excel in MRI contrast!).',
    commonTrap:
      'Calculating μ = √(6×8) = 6.93 BM for Eu3+ or √(8×10) = 8.94 BM for Tb3+ using the d-block spin-only formula!',
    crossRefs: ['Module 5', 'Formula 15', 'Formula 38', 'Benchmark test-16'],
    isHighYield: true,
  },
  {
    id: 'f-31',
    chapterId: 5,
    moduleId: 5,
    category: 'The Lanthanoids (4f Series)',
    title: 'Sharp $4f$ Mirror Colours & Lanthanoid Chemical Reactivity',
    latex: String.raw`4f^n\text{ and } 4f^{14-n}\text{ similar colour},\quad \mathrm{La^{3+}}(f^0),\;\mathrm{Gd^{3+}}(f^7),\;\mathrm{Lu^{3+}}(f^{14})\text{ colourless}; \qquad \mathrm{Ln} + \mathrm{C} \xrightarrow{2773\,\mathrm{K}} \mathrm{LnC_2}`,
    description:
      'Because 5s2 5p6 shells shield 4f orbitals from crystal-field vibrations, Ln3+ aqueous ions display razor-sharp line-like absorption bands (contrast broad d–d peaks), roughly matching mirror-paired 4f^n and 4f^{14-n} ions. Chemically, all lanthanoids resemble Calcium in reactivity: burning to Ln2O3, tarnishing, liberating H2 from cold water/acids, and forming carbides LnC2.',
    variables: [
      { symbol: String.raw`f^0, f^7, f^{14}`, meaning: 'Exact colourless tripositive lanthanoid trio (Note Ce4+ f0 is orange-red LMCT in solution!)', unit: 'Spectra' },
    ],
    validity: [
      'Mirror pairs share colours closely: e.g. Nd3+ (f3) & Er3+ (f11) both pink/reddish; Pr3+ (f2) & Tm3+ (f12) both green; Sm3+ (f5) & Dy3+ (f9) both pale yellow!',
      'Notice Gd3+ (4f7) stays COLOURLESS in the visible region (absorbs only high-energy UV), whereas Gd metal and chelates remain strongly paramagnetic!',
    ],
    examApplication:
      'Identifying colourless Gd3+ (even though 7 unpaired spins!) and Ce3+/La3+/Lu3+, plus matching Ln reactions with N2 (LnN), S (Ln2S3), and C (LnC2).',
    iiserTips:
      'Gd3+ (4f7) is paramagnetic (7.94 BM!) YET COLOURLESS — every 4f->4f transition flips spins so energy jumps cleanly into UV!',
    commonTrap:
      'Thinking paramagnetic Gd3+ must be deeply coloured, OR thinking broad aqueous bands belong to 4f ions!',
    crossRefs: ['Module 5', 'Formula 27', 'Formula 30'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 06: THE ACTINOIDS (5f SERIES)
  // =====================================================================
  {
    id: 'f-32',
    chapterId: 5,
    moduleId: 6,
    category: 'The Actinoids (5f Series)',
    title: 'Actinoid Electronic Exceptions ($\\mathrm{Th}\\;5f^0$, $\\mathrm{Cm}\\;5f^7 6d^1$, $\\mathrm{Lr}\\;7p^1$)',
    latex: String.raw`\mathrm{Ac}\,(89): 6d^1 7s^2, \quad \mathrm{Th}\,(90): [\mathrm{Rn}]\,6d^2 7s^2\;(5f^0!), \quad \mathrm{Cm}\,(96): [\mathrm{Rn}]\,5f^7 6d^1 7s^2, \quad \mathrm{Lr}\,(103): [\mathrm{Rn}]\,5f^{14} 7s^2 7p^1`,
    description:
      'Near-degeneracy among 5f, 6d, and 7s (plus strong relativistic stabilization of 7s and 7p1/2 at the series end) shifts early actinoids into d-occupied ground states (Ac, Th, Pa, U, Np, Cm) and places Lawrencium’s final electron into relativistic 7p1 instead of 6d1.',
    variables: [
      { symbol: String.raw`6d\text{-Active}`, meaning: 'Pa (91: f2 d1 s2), U (92: f3 d1 s2), Np (93: f4 d1 s2), Pu (94: f6 s2! no 6d), Am (95: f7 s2), Cm (96: f7 d1 s2)', unit: 'Configs' },
    ],
    validity: [
      'Notice Thorium (90) holds ZERO 5f electrons in its neutral atom ([Rn] 6d2 7s2), whereas Pa, U, Np, Cm hold one 6d1!',
      'At Z = 102, Nobelium divalent No2+ achieves stable closed 5f14 (explaining unusually stable No(+2) chemistry)!',
    ],
    examApplication:
      'Direct IAT config questions on Th (6d2 7s2), U (5f3 6d1 7s2), Am (5f7 7s2), Cm (5f7 6d1 7s2), and relativistic Lr (5f14 7s2 7p1).',
    iiserTips:
      'Quick 6d checklist for Z=89–96: "Ac(6d1), Th(6d2!), Pa–Np(5f^x 6d1), Pu–Am(no 6d), Cm(5f7 6d1!)" And remember Lr (103) puts its final electron in 7p1!',
    commonTrap:
      'Writing Thorium (90) as 5f1 6d1 7s2 or 5f2 7s2 (neutral Th is pure 6d2 7s2!), or giving Pu a 6d1 electron!',
    crossRefs: ['Module 6', 'Formula 33', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-33',
    chapterId: 5,
    moduleId: 6,
    category: 'The Actinoids (5f Series)',
    title: 'Wide Actinoid Oxidation States ($+3$ to $+7$) & Linear Dioxocations ($\\mathrm{UO}_2^{2+}$)',
    latex: String.raw`\text{O.S. Peak}: \mathrm{Th}\,(+4),\; \mathrm{Pa}\,(+5),\; \mathrm{U}\,(+6),\; \mathrm{Np}\,(+7),\; \mathrm{Pu}\,(+7) \to \mathrm{Am}\,(+6) \dots \mathrm{Lr}\,(+3), \qquad [\mathrm{O=U=O}]^{2+}\;(5f^0),\;\; [\mathrm{O=Pu=O}]^{2+}\;(5f^2)`,
    description:
      'Because radial extension and narrow 5f–6d–7s spacing allow all three shells to bond simultaneously across early members, actinoids exhibit far richer variable oxidation states (+3 to +7 peaking at Np & Pu) and form strongly bonded linear M=O dioxocations unknown in lanthanoids.',
    variables: [
      { symbol: String.raw`+7\text{ Max}`, meaning: 'Maximum actinoid oxidation state achieved by Neptunium (Np, 93) and Plutonium (Pu, 94)', unit: 'Charge' },
    ],
    validity: [
      'Late actinoids (Bk–Lr) settle back down predominantly to +3 (with No +2 exception) as 5f orbitals contract below valence reach.',
    ],
    examApplication:
      'Explaining why actinoids show +3 to +7 vs uniform +3 in lanthanoids, and naming highest-state actinoids (Np, Pu = +7).',
    iiserTips:
      'Watch Uranium vs Neptunium/Plutonium: max O.S. climbs step-by-step Ac(+3), Th(+4), Pa(+5), U(+6), Np(+7) and Pu(+7) — and heavy later ones settle at +3!',
    commonTrap:
      'Claiming Uranium stops at +4 or that Lanthanoids also form linear LnO2^2+ oxocations like UO2^2+!',
    crossRefs: ['Module 6', 'Formula 32', 'Formula 34', 'Benchmark test-18', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-34',
    chapterId: 5,
    moduleId: 6,
    category: 'The Actinoids (5f Series)',
    title: 'Steeper Actinoid Contraction ($5f < 4f$ Shielding) & Superior Complexation',
    latex: String.raw`\text{Screening: } s > p > d > 4f > 5f \implies \Delta r(\text{Actinoid Contraction}) > \Delta r(\text{Lanthanoid Contraction})`,
    description:
      'Even more diffuse spatial probability distributions of 5f orbitals result in worse nuclear shielding from element to element than 4f, driving steeper size contraction and enabling stronger covalent orbital overlap with ligands (higher complexing affinity than lanthanoids).',
    variables: [
      { symbol: String.raw`\text{Complex Affinity}`, meaning: 'An^n+ complex stability order: M4+ > MO2^2+ > M3+ > MO2+', unit: 'Stability' },
    ],
    validity: [
      'Actinoids are predominantly silvery metals reacting vigorously with boiling H2O (forming oxide + hydride mixtures), attacking HCl readily while passively resisting concentrated alkalies.',
    ],
    examApplication:
      'Direct comparison MCQs: "Actinoid contraction is greater from element to element than lanthanoid contraction — why?" -> Poorer 5f shielding!',
    iiserTips:
      'Every comparison flips in Actinoids’ favor except simplicity: MORE reactive metals, MORE oxidation states (+3..+7), STRONGER contraction (5f < 4f), and BETTER complexing agents than Lanthanoids!',
    commonTrap:
      'Saying 4f contraction is greater than 5f contraction, OR thinking complex-formation strength follows M3+ > M4+ (charge density puts M4+ > MO2^2+ > M3+ > MO2+!).',
    crossRefs: ['Module 6', 'Formula 29', 'Table T06'],
    isHighYield: true,
  },
  {
    id: 'f-35',
    chapterId: 5,
    moduleId: 6,
    category: 'The Actinoids (5f Series)',
    title: 'Radioactivity Map ($\\mathrm{Pm}\\;61$, Natural $\\mathrm{Th/U}$ & Transuranics $Z \\ge 93$)',
    latex: String.raw`\text{Radioactive Ln}: \mathrm{Pm}\;(Z=61)\text{ ONLY}, \qquad \text{Natural Ores}:\; \mathrm{Th}\,(90),\;\mathrm{Pa},\;\mathrm{U}\,(92), \qquad \text{Transuranics}: Z \ge 93\;(\mathrm{Np\text{--}Lr})`,
    description:
      'Among lanthanoids, only Promethium (Z=61) has no stable isotopes and is radioactive. Every actinoid beyond Z=83 is radioactive, though long-lived Thorium and Uranium exist abundantly in monazite and pitchblende ores while Z >= 93 transuranic elements are predominantly synthetic.',
    variables: [
      { symbol: String.raw`\text{Monazite Sand}`, meaning: 'Major coastal sand mineral source rich in Thorium + light Lanthanoids (Ce, La, Nd)', unit: 'Ore' },
    ],
    validity: [
      'Short half-lives and intense alpha/gamma radioactivity across nanogram–microgram synthetic batches make later transuranic actinoids (Bk–Lr) challenging to characterize chemically.',
    ],
    examApplication:
      'Identifying lone radioactive lanthanoid (Pm) and exact starting Z of transuranic actinoids (Np, Z=93).',
    iiserTips:
      'Don’t confuse "all actinoids are radioactive" with "all actinoids are synthetic" — Th (90) and U (92) occur abundantly in Earth crust ores!',
    commonTrap:
      'Stating that ALL lanthanoids are non-radioactive (forgetting Pm 61!), or claiming Thorium and Uranium are man-made transuranics!',
    crossRefs: ['Module 6', 'Formula 3', 'Table T06'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 07: APPLICATIONS OF d- AND f-BLOCK ELEMENTS
  // =====================================================================
  {
    id: 'f-36',
    chapterId: 5,
    moduleId: 7,
    category: 'Applications of d- and f-Block Elements',
    title: 'Signature Industrial Catalysts Matrix ($\\mathrm{V_2O_5, Fe/Mo}$, Ziegler–Natta, Wacker)',
    latex: String.raw`\mathrm{V_2O_5}\;(\text{Contact } \mathrm{H_2SO_4}), \quad \mathrm{Fe/Mo}\;(\text{Haber } \mathrm{NH_3}), \quad \mathrm{TiCl_4 + AlEt_3}\;(\text{Ziegler\text{–}Natta HDPE}), \quad \mathrm{PdCl_2}\;(\text{Wacker } \mathrm{C_2H_4 \to CH_3CHO})`,
    description:
      'Transition metals and their halides/oxides power modern chemical manufacturing by providing energetically tunable empty/filled d orbitals for reactant adsorption and fast redox shuttling.',
    variables: [
      { symbol: String.raw`\mathrm{Pt/Rh}`, meaning: 'Ostwald process nitric acid oxidation catalyst (4 NH3 + 5 O2 -> 4 NO + 6 H2O)', unit: 'Catalyst' },
      { symbol: String.raw`\mathrm{AgBr}`, meaning: 'Light-sensitive silver halide photochemical basis of black-and-white photography', unit: 'Imaging' },
    ],
    validity: [
      'Wait: Check iron promoter role in Haber NH3 synthesis: Fe (finely divided) is the primary CATALYST; Molybdenum (Mo) or K2O/Al2O3 acts as the PROMOTER!',
      'Nickel / Pt / Pd catalyze alkene & vegetable-oil hydrogenation cleanly at surface d sites.',
    ],
    examApplication:
      'Match-the-column catalysis questions pairing V2O5, TiCl4+Al(CH2CH3)3, PdCl2, Fe+Mo, and Pt/Rh with industrial processes.',
    iiserTips:
      'Always confirm Ziegler–Natta reagent explicitly: TiCl4 + Al(C2H5)3 polymerizes ethene into linear high-density polythene (HDPE) at ambient T/P!',
    commonTrap:
      'Calling Mo the primary Haber catalyst (it is the PROMOTER for Fe!) or swapping V2O5 (Contact process) with Ostwald Pt/Rh gauze!',
    crossRefs: ['Module 7', 'Formula 17', 'Table T07'],
    isHighYield: true,
  },
  {
    id: 'f-37',
    chapterId: 5,
    moduleId: 7,
    category: 'Applications of d- and f-Block Elements',
    title: 'Mischmetall Pyrophoric Alloys, Rare-Earth Magnets & Steel Metallurgy',
    latex: String.raw`\text{Mischmetall} \approx 95\%\;\mathrm{Ln}\;(\mathrm{Ce, La, Nd}) + 5\%\;\mathrm{Fe} + \text{traces } (\mathrm{S, C, Ca, Al}), \qquad \mathrm{Nd_2Fe_{14}B}\;(\text{Strongest Permanent Magnets})`,
    description:
      'Lanthanoids find widespread structural use as unseparated mixed alloy Mischmetall (paired with ~3% Mg for lighter flints, tracer shells, and aerospace alloys) alongside steel deoxidizing, CeO2 glass polishing, and ultra-strong NdFeB rare-earth magnets.',
    variables: [
      { symbol: String.raw`\mathrm{Cr}_2\mathrm{O}_3\text{ Passivation}`, meaning: 'Alloyed Cr (>=10.5%) builds a self-healing passive oxide skin on Stainless Steel', unit: 'Steel' },
    ],
    validity: [
      'Pure individual lanthanoid separation is bypassed whenever only metallic reducing/pyrophoric or metallurgical grain refinement is required (Mischmetall!).',
    ],
    examApplication:
      'Exact composition of Mischmetall (~95% lanthanoids + ~5% Fe, alloyed with Mg for bullets/flints) and CeO2 / Nd2O3 optical glass roles.',
    iiserTips:
      'Memorize one exact NCERT figure cleanly: Mischmetall = ~95% Lanthanoid metal + ~5% Iron (used with Mg in lighter flints & tracer bullets)!',
    commonTrap:
      'Describing Mischmetall as a transition-metal alloy of Fe + Cr + Ni instead of ~95% lanthanoid rare earths!',
    crossRefs: ['Module 7', 'Formula 18', 'Benchmark test-20', 'Table T07'],
    isHighYield: true,
  },
  {
    id: 'f-38',
    chapterId: 5,
    moduleId: 7,
    category: 'Applications of d- and f-Block Elements',
    title: 'Biological Metallocenters, Cisplatin Chemotherapy & Nuclear/Medical Isotopes',
    latex: String.raw`\mathrm{Fe}^{2+}\;(\text{Hemoglobin } \mathrm{O_2}),\;\; \mathrm{Co}\;(\text{Vitamin }\mathrm{B_{12}}),\;\; \text{cis-}[\mathrm{Pt(NH_3)_2Cl_2}]\;(\text{Anticancer}),\;\; [\mathrm{Gd(DTPA)}]^{2-}\;(\text{MRI, } 7e^-),\;\; {}^{241}\mathrm{Am}\;(\text{Smoke Sensor})`,
    description:
      'Transition and inner-transition ions drive oxygen transport, enzyme catalysis, clinical MRI T1 water-relaxation contrast (chelated Gd3+ with 7 unpaired 4f spins), cis-platinum DNA crosslinking chemotherapy, and actinoid nuclear power/smoke ionization sensors.',
    variables: [
      { symbol: String.raw`[\mathrm{Gd(DTPA)}]^{2-}`, meaning: 'DTPA chelation traps free toxic Gd3+ while exposing 1 labile H2O site for 7.94 BM proton T1 contrast', unit: 'MRI Agent' },
    ],
    validity: [
      'cis-[Pt(NH3)2Cl2] (Cisplatin) selectively binds adjacent DNA guanine N7 sites causing cytotoxic bending — its trans isomer is biologically INACTIVE!',
      'Notice Chlorophyll contains Mg2+ (Main-group s-block — NOT a transition metal!), whereas Vitamin B12 carries Co and Hemocyanin carries Cu!',
    ],
    examApplication:
      'Biology–Chemistry crosslinks (Cisplatin cis vs trans isomerism, Fe in hemoglobin vs Cu in hemocyanin vs Mg in chlorophyll, Gd3+ chelated MRI, U/Pu fuels).',
    iiserTips:
      'Spot the classic bioinorganic trap instantly: Hemoglobin = Fe, Vitamin B12 = Co, Cisplatin = cis-Pt(II), Chlorophyll = Mg (s-block!), MRI contrast = chelated Gd3+!',
    commonTrap:
      'Claiming free aqueous GdCl3 is injected in MRI (lethal toxicity unless chelated with DTPA!), OR putting Fe/Mn inside Chlorophyll!',
    crossRefs: ['Module 7', 'Formula 30', 'Table T07'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'Transition Criterion & Complete 3d / 4d / 5d Config Exceptions',
    subtitle: 'IUPAC Qualification, Cation d-Count Rule & Exchange Pairs (Modules 01–02)',
    headers: ['Metal / Group', 'Ground-State Neutral', 'Common Ion Config & Status', 'Core Principle / Trap'],
    rows: [
      ['Sc ($21$, Grp 3)', '$[\\text{Ar}]\\,3d^1 4s^2$', '$\\mathrm{Sc^{3+}}\\,3d^0$ -> TRUE Transition', 'Incomplete $3d^1$ in neutral atom qualifies Sc!'],
      ['Cr ($24$), Cu ($29$)', '$3d^5 4s^1$, $3d^{10} 4s^1$', '$\\mathrm{Cr^{3+}}\\,3d^3$, $\\mathrm{Cu^{2+}}\\,3d^9$ -> TRUE Transition', '+4 parallel exchange pairs ($d^5=10, d^{10}=20$)'],
      ['Zn, Cd, Hg (Grp 12)', '$d^{10} ns^2$', '$M^{2+} = d^{10}$ -> NON-Transition $d$-block', 'Full $d^{10}$ in BOTH atom and common $+2$ ion'],
      ['Mo ($42$), Tc ($43$)', '$4d^5 5s^1$, $4d^5 5s^2$', '$\\mathrm{Mo(VI)}$ very stable vs $\\mathrm{Cr(VI)}$ oxidant', 'Notice Tc keeps $5s^2$ (does NOT shift to $4d^6 5s^1$)'],
      ['Pd ($46$, Unique!)', '$[\\text{Kr}]\\,4d^{10} 5s^0$', 'Diamagnetic neutral atom ($0\\;5s\\,e^-$)', 'ONLY neutral $d$-block element with empty $ns^0$'],
      ['W ($74$), Pt ($78$), Au ($79$)', '$5d^4 6s^2$, $5d^9 6s^1$, $5d^{10} 6s^1$', '$\\mathrm{Au^{3+}}\\,5d^8$ -> TRUE Transition', 'Relativistic $6s$ stabilization keeps W at $5d^4 6s^2$'],
    ],
    keyTakeaway:
      'ALWAYS strip outer $ns$ electrons completely BEFORE $(n-1)d$ for ions: $n_d = \\text{Group} - \\text{Oxidation State}$ handles every cation cleanly.',
  },
  {
    id: 't02',
    title: 'Physical Trends, Melting Dips, 4d/5d Twins & Electrode Potentials',
    subtitle: 'Metallic Bonds, Lanthanoid Contraction & E° Anomalies (Module 03)',
    headers: ['Property', 'Verified $3d / 4d / 5d$ Trend / Benchmark', 'Governing Reason / Outlier'],
    rows: [
      ['Melting Pt & $\\Delta_a H^\\circ$', 'Peak: $\\mathrm{Cr\\,(2180\\,K)}$ / $\\mathrm{V\\,(515\\,kJ)}$; Dips: $\\mathrm{Mn, Zn}$', 'Tight $3d^5$ localization drops Mn; $3d^{10}$ cuts Zn bonds'],
      ['Atomic Radii ($3d$)', '$\\mathrm{Sc > Ti > V > Cr > Mn > Fe \\approx Co \\approx Ni < Cu < Zn}$', '$d^{10}$ inter-electronic repulsion swells Cu & Zn back up'],
      ['4d/5d Group Twins', '$\\mathrm{Zr\\,(160) \\approx Hf\\,(159\\,pm)}$; $\\mathrm{Nb \\approx Ta}$; $\\mathrm{Mo \\approx W}$', '$4f^{14}$ poor shielding cancels Period 6 shell growth'],
      ['Peak Density ($d$-block)', '$\\mathrm{Os} \\approx \\mathrm{Ir} \\approx 22.59\\,\\mathrm{g\\,cm^{-3}}$', 'Heavy Period 6 nuclear mass crammed inside contracted $5d$ volume'],
      ['Unique $E^\\circ(M^{2+}/M)$', '$\\mathrm{Cu^{2+}/Cu} = +0.34\\,\\mathrm{V}$ (all other $3d$ negative)', 'Uncompensated $\\Delta_a H + \\mathrm{IE}_{1+2}$ keeps Cu below $\\mathrm{H_2}$'],
      ['$E^\\circ(M^{3+}/M^{2+})$ Flip', '$\\mathrm{Cr^{3+}/Cr^{2+}} = -0.41\\,\\mathrm{V}$; $\\mathrm{Mn^{3+}/Mn^{2+}} = +1.57\\,\\mathrm{V}$', '$\\mathrm{Cr^{2+}}$ reduces to $t_{2g}^3$; $\\mathrm{Mn^{3+}}$ oxidizes to $3d^5$'],
    ],
    keyTakeaway:
      'Notice Group 3 ($\\mathrm{Sc < Y < La}$) STILL expands because La ($57$) sits BEFORE $4f$ ($58\\text{-}71$); contraction twinning starts strictly at Group 4 ($\\mathrm{Zr \\approx Hf}$)!',
  },
  {
    id: 't03',
    title: 'Magnetism, Crystal-Field $d\\text{–}d$ Colours & Intense $d^0$ LMCT',
    subtitle: 'Unpaired Spin Moments vs Charge-Transfer Spectra (Module 03)',
    headers: ['Ion / Species', '$d$-Count ($n$ Unpaired)', 'Spin-Only $\\mu_{\\text{so}}$ (BM)', 'Colour & Electronic Origin'],
    rows: [
      ['$\\mathrm{Sc^{3+}, Ti^{4+}, Zn^{2+}, Cu^+}$', '$d^0 / d^{10}$ ($0$)', '$0.00$', 'Colourless (diamagnetic aqua ions)'],
      ['$\\mathrm{Ti^{3+}}$ / $\\mathrm{Cu^{2+}}$ (aqua)', '$d^1$ ($1$) / $d^9$ ($1$)', '$1.73$', 'Violet ($d\\text{-}d$ $498\\text{ nm}$) / Sky Blue ($d\\text{-}d$)'],
      ['$\\mathrm{Cr^{3+}}$ / $\\mathrm{Fe^{3+}}$', '$d^3$ ($3$) / $d^5$ ($5$)', '$3.87$ / $5.92$', 'Violet ($t_{2g}^3$) / Yellow-brown ($\\mathrm{Fe^{3+}}$ hydrolysis/LMCT)'],
      ['$\\mathrm{Mn^{2+}}$ ($[\\mathrm{Mn(H_2O)_6}]^{2+}$)', '$d^5$ HS ($5$)', '$5.92$', 'Very pale pink (spin-forbidden $d\\text{-}d$!)'],
      ['$\\mathrm{Fe^{2+}}$ aqua vs $\\mathrm{[Fe(CN)_6]^{4-}}$', '$d^6$ HS ($4$) / LS ($0$)', '$4.90$ / $0.00$', 'Pale green vs pale yellow (strong-field paired $t_{2g}^6$)'],
      ['$\\mathrm{MnO_4^-, CrO_4^{2-}, Cr_2O_7^{2-}}$', '$d^0$ ($0$)', '$0.00$', 'Deep Purple / Yellow / Orange ($\\mathrm{O}(2p) \\to M(3d)$ LMCT!)'],
      ['$\\mathrm{MnO_4^{2-}}$ (Manganate)', '$d^1$ ($1$)', '$1.73$', 'Dark green tetrahedral (Paramagnetic!)'],
    ],
    keyTakeaway:
      'High-oxidation $d^0$ oxoanions ($\\mathrm{MnO_4^-}$, $\\mathrm{Cr_2O_7^{2-}}$) are 1000x deeper in colour than $d\\text{-}d$ hydrates precisely because LMCT transitions are fully symmetry-allowed!',
  },
  {
    id: 't04',
    title: '$\\mathrm{K_2Cr_2O_7}$ & $\\mathrm{KMnO_4}$ Structural, Medium & Titration Reference',
    subtitle: 'Equivalent Masses, pH Controls & Reductant Conversions (Module 04)',
    headers: ['Reagent / Medium', 'Half-Reaction Product & $n$', 'Equivalent Mass', 'Key Substrates & Critical Trap'],
    rows: [
      ['$\\mathrm{K_2Cr_2O_7}$ (Acidic)', '$\\to 2\\,\\mathrm{Cr^{3+}}$ ($n = 6$)', '$M/6 = 49.03$', '$\\mathrm{Fe^{2+}\\,1:6}$, $\\mathrm{FeC_2O_4\\,1:2}$, $\\mathrm{I^- \\to I_2}$; safe in HCl!'],
      ['$\\mathrm{CrO_4^{2-} \\rightleftharpoons Cr_2O_7^{2-}}$', 'pH Shift Only ($n = 0$)', 'Non-redox', 'Term $163\\text{ pm} <$ Bridge $179\\text{ pm}$ ($126^\\circ$); NO redox!'],
      ['$\\mathrm{KMnO_4}$ (Acidic)', '$\\to \\mathrm{Mn^{2+}}$ ($n = 5$)', '$M/5 = 31.61$', '$\\mathrm{C_2O_4^{2-}\\,2:5}$, $\\mathrm{I^- \\to I_2}$; NEVER use HCl!'],
      ['$\\mathrm{KMnO_4}$ (Neutral / Mild)', '$\\to \\mathrm{MnO_2}$ ($n = 3$)', '$M/3 = 52.68$', '$\\mathrm{I^- \\to IO_3^-}$ ($2:1$), $\\mathrm{S_2O_3^{2-} \\to SO_4^{2-}}$ ($8:3$)!'],
      ['$\\mathrm{KMnO_4}$ (Conc. Alkali)', '$\\to \\mathrm{MnO_4^{2-}}$ ($n = 1$)', '$M/1 = 158.03$', 'Green manganate disproportionates back below pH ~13'],
      ['Blue $\\mathrm{CrO_5}$ & $\\mathrm{CrO_2Cl_2}$', 'Cr($+6$) in both', 'Peroxo / Halo', '2 peroxo links in $\\mathrm{CrO_5}$; $\\mathrm{AgCl, HgCl_2}$ fail Chromyl Chloride'],
    ],
    keyTakeaway:
      'Dual check before every titration calculation: check solution pH for $\\mathrm{KMnO_4}$ ($5, 3, 1$), AND verify if reductant has multiple oxidizable centers ($\\mathrm{FeC_2O_4}$ $n = 1+2 = 3$).',
  },
  {
    id: 't05',
    title: 'Lanthanoid ($4f$) Series Configurations, Redox & Contraction',
    subtitle: 'Z = 57–71 Tripositive Formula, Anomalous Ions & Basicity (Module 05)',
    headers: ['Lanthanoid / Ion', 'Electronic Config', 'Magnetic / Redox Role', 'Periodic / Chemical Note'],
    rows: [
      ['La ($57$), Ce ($58$), Gd ($64$), Lu ($71$)', '$5d^1 6s^2$, $4f^1 5d^1 6s^2$, $4f^7 5d^1 6s^2$, $4f^{14} 5d^1 6s^2$', 'Four neutral $5d^1$ holders', 'All other Ln ($59\\text{-}63, 65\\text{-}70$) stay $5d^0 6s^2$'],
      ['$\\mathrm{Ln^{3+}}$ (Universal)', '$[\\text{Xe}]\\,4f^{Z - 57}$', '$\\mathrm{La^{3+}, Gd^{3+}, Lu^{3+}}$ colourless', 'Ionic radius drops smoothly $103.2 \\to 86.1\\text{ pm}$'],
      ['$\\mathrm{Eu}$ ($63$), $\\mathrm{Yb}$ ($70$) Metal', '$4f^7 6s^2$, $4f^{14} 6s^2$', 'Huge metallic radius SPIKES', '2-electron conduction lattices swell $\\mathrm{Eu, Yb}$ atoms'],
      ['$\\mathrm{Ce^{4+}}$ ($4f^0$), $\\mathrm{Tb^{4+}}$ ($4f^7$)', 'Vacant / Half-filled $4f$', 'Strong OXIDIZING agents', 'Revert avidly to universal $+3$ ($E^\\circ = +1.74\\text{ V}$ for $\\mathrm{Ce^{4+}}$)'],
      ['$\\mathrm{Eu^{2+}}$ ($4f^7$), $\\mathrm{Yb^{2+}}$ ($4f^{14}$)', 'Half / Fully filled $4f$', 'Strong REDUCING agents', 'Revert avidly to $+3$ ($E^\\circ = -0.36\\text{ V}$ for $\\mathrm{Eu^{2+}}$)'],
      ['$\\mathrm{Gd^{3+}}$ ($4f^7$) MRI', '$L = 0, S = 7/2$', 'Spin-only exact: $7.94\\text{ BM}$', 'Only paramagnetic Ln obeying $\\sqrt{n(n+2)}$ cleanly'],
    ],
    keyTakeaway:
      'Hydroxide basicity tracks strictly from larger ionic $\\mathrm{La^{3+}}$ to polarizing tiny $\\mathrm{Lu^{3+}}$: $\\mathrm{La(OH)_3 > \\dots > Lu(OH)_3}$; only Promethium ($61$) is radioactive!',
  },
  {
    id: 't06',
    title: 'Lanthanoids ($4f$) vs. Actinoids ($5f$) Master Comparison Matrix',
    subtitle: 'Shielding, Oxidation Range, Complexation & Relativistic Configs (Modules 05–06)',
    headers: ['Feature', 'Lanthanoids ($4f$, $58\\text{-}71$)', 'Actinoids ($5f$, $90\\text{-}103$)'],
    rows: [
      ['Outer Orbitals & Gap', 'Deep shielded $4f$ vs $5d/6s$ (wide gap)', 'Extended $5f \\approx 6d \\approx 7s$ (narrow energy gap)'],
      ['Oxidation States', 'Dominant $+3$; rare $+2, +4$ ($\\mathrm{Ce, Eu, Yb}$)', '$+3$ plus wide $+4, +5, +6, +7$ (peaks at $\\mathrm{Np, Pu}$!)'],
      ['Oxocations?', 'None ($\\mathrm{LnO_2^{2+}}$ does NOT form)', 'Form strongly bonded linear $\\mathrm{UO_2^{2+}, PuO_2^{2+}}$'],
      ['Contraction Strength', 'Noticeable ($\\mathrm{Zr \\approx Hf}$)', 'EVEN GREATER ($5f$ shields worse than $4f$!)'],
      ['Hydroxide Basicity', 'Less basic than actinoids; covalent toward Lu', 'More basic; yet complex formation MUCH stronger!'],
      ['Radioactivity', 'Only $\\mathrm{Pm}\\;(61)$ radioactive', 'ALL radioactive (natural Th, U; $Z\\ge 93$ transuranic)'],
      ['Signature Exceptions', 'La, Ce, Gd, Lu keep $5d^1$', 'Th ($6d^2 7s^2$, $5f^0$!); Cm ($5f^7 6d^1$); Lr ($7p^1$!)'],
    ],
    keyTakeaway:
      'Five "Greater" rules for Actinoids relative to Lanthanoids: Greater O.S. span ($+3\\text{-}+7$), Greater contraction, Greater basicity, Greater complexation, and ALL radioactive!',
  },
  {
    id: 't07',
    title: 'Industrial Catalysts, Rare-Earth Alloys & Bioinorganic Diagnostics',
    subtitle: 'Essential Reagents, Alloys & Biomedical Roles (Module 07)',
    headers: ['Reagent / Material', 'Exact Composition / Active Metal', 'Industrial, Nuclear or Clinical Role'],
    rows: [
      ['Contact / Ostwald', '$\\mathrm{V_2O_5}$ / $\\mathrm{Pt\\text{-}Rh}$ gauze', '$\\mathrm{SO_2 \\to SO_3}$ ($\\mathrm{H_2SO_4}$) / $\\mathrm{NH_3 \\to NO}$ ($\\mathrm{HNO_3}$)'],
      ['Haber / Wacker', '$\\mathrm{Fe}$ cat. + $\\mathrm{Mo}$ promoter / $\\mathrm{PdCl_2}$', '$\\mathrm{N_2+3H_2 \\to 2NH_3}$ / $\\mathrm{C_2H_4 + O_2 \\to CH_3CHO}$'],
      ['Ziegler–Natta', '$\\mathrm{TiCl_4 + Al(C_2H_5)_3}$', 'Stereoregular high-density polythene (HDPE) synthesis'],
      ['Mischmetall Alloy', '$\\sim 95\\%\\,\\mathrm{Ln} + \\sim 5\\%\\,\\mathrm{Fe} + \\mathrm{S/C/Ca/Al}$', 'With Mg: pyrophoric lighter flints, tracer bullets'],
      ['Brass / Bronze / Ger. Sil.', '$\\mathrm{Cu+Zn}$ / $\\mathrm{Cu+Sn}$ / $\\mathrm{Cu+Zn+Ni}$', 'Notice German Silver contains $0\\%$ Silver (Ag)!'],
      ['MRI / Chemotherapy', '$\\mathrm{[Gd(DTPA)]^{2-}}$ / cis-$\\mathrm{[Pt(NH_3)_2Cl_2]}$', 'T1 contrast ($7$ unpaired $f\\,e^-$) / DNA crosslink (cis ONLY!)'],
    ],
    keyTakeaway:
      'Do not let biological names fool you: Chlorophyll holds s-block Mg2+ (not d-block!), German Silver holds 0% Ag, and Haber uses Fe as catalyst with Mo as promoter.',
  },
  {
    id: 't08',
    title: 'High-Yield Stoichiometry & Reaction Traps Quick Sheet',
    subtitle: 'Instant Verification Rules for Balanced IAT Equations',
    headers: ['Reaction / Test Scenario', 'Exact Balanced Ratio / Outcome', 'Critical Misconception Rejected'],
    rows: [
      ['Chromite Roast ($\\mathrm{O_2}$)', '$4\\,\\mathrm{FeCr_2O_4} + 8\\,\\mathrm{Na_2CO_3} + 7\\,\\mathrm{O_2}$', 'Soluble $\\mathrm{Na_2CrO_4}$ separated from insoluble $\\mathrm{Fe_2O_3}$'],
      ['Acid $\\mathrm{Cr_2O_7^{2-}} + \\mathrm{FeC_2O_4}$', '$1\\,\\mathrm{Cr_2O_7^{2-}} : 2\\,\\mathrm{FeC_2O_4}$ ($n=6$ vs $n=3$)', 'Both $\\mathrm{Fe^{2+}}$ ($1$) and oxalate ($2$) donate electrons!'],
      ['Acid $\\mathrm{MnO_4^-} + \\mathrm{FeC_2O_4}$', '$3\\,\\mathrm{MnO_4^-} : 5\\,\\mathrm{FeC_2O_4}$ ($0.60\\text{ mol/mol}$)', 'Never confuse ferrous oxalate ($n=3$) with $\\mathrm{FeSO_4}$ ($n=1$)!'],
      ['Neutral $\\mathrm{MnO_4^-} + \\mathrm{I^-}$', '$2\\,\\mathrm{MnO_4^-} : 1\\,\\mathrm{I^- \\to IO_3^-}$', 'Neutral/mild base oxidizes iodide to iodate, NOT $\\mathrm{I_2}$'],
      ['Neutral $\\mathrm{MnO_4^-} + \\mathrm{S_2O_3^{2-}}$', '$8\\,\\mathrm{MnO_4^-} : 3\\,\\mathrm{S_2O_3^{2-} \\to 6\\,SO_4^{2-}}$', 'Permanganate takes thiosulfate all the way to $\\mathrm{SO_4^{2-}}$ ($n=8$)'],
      ['Chromyl Chloride Salts', 'Fails: $\\mathrm{AgCl, HgCl_2, PbCl_2, SnCl_4}$', 'Covalent/insoluble lattice chlorides fail to evolve red $\\mathrm{CrO_2Cl_2}$'],
    ],
    keyTakeaway:
      'Keep $n=6$ ($\\mathrm{K_2Cr_2O_7}$) vs $n=5, 3, 1$ ($\\mathrm{KMnO_4}$) etched alongside $\\mathrm{FeC_2O_4}$ ($n=3$), neutral $\\mathrm{IO_3^-}$ ($n=6$), and $\\mathrm{S_2O_3^{2-}}$ ($n=8$).',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Position & Configs',
    severity: 'critical',
    title: 'Misclassifying Group 12 ($\\mathrm{Zn, Cd, Hg}$) as Transition or Excluding $\\mathrm{Cu, Sc}$',
    description: 'Evaluating neutral atoms or ions separately instead of applying the full IUPAC "OR" criterion.',
    wrongAssumption: 'Saying either "all 40 d-block elements are transition metals" or "Sc is non-transition because Sc3+ is d0".',
    correctRule: 'Cu (Cu2+ d9), Ag (Ag2+ d9), and Sc (neutral Sc0 3d1) ALL pass IUPAC incomplete-d test; ONLY Group 12 (Zn, Cd, Hg, Cn) maintains full d10 in BOTH M0 and M2+!',
    trapScenario: 'Counting exact transition elements across the 3d period (9, NOT 10!) or checking Sc vs Zn classification.',
  },
  {
    id: 'trap-02',
    category: 'Electronic Configurations',
    severity: 'critical',
    title: 'Removing $3d$ Before $4s$ in Ions & Miswriting $\\mathrm{Pd}\\;(4d^{10} 5s^0)$ / $\\mathrm{W}\\;(5d^4 6s^2)$',
    description: 'Applying neutral Aufbau order backwards to ions or forcing 3d patterns blindly onto 4d/5d rows.',
    wrongAssumption: 'Writing Fe2+ as $3d^4 4s^2$, Pd as $4d^8 5s^2$, or Tungsten as $5d^5 6s^1$.',
    correctRule: 'Outer $ns$ ALWAYS ionizes first ($n_d = \\text{Group} - \\text{OxState}$ -> $\\mathrm{Fe^{2+}} = 3d^6$). Neutral $\\mathrm{Pd}$ ($46$) is diamagnetic $4d^{10} 5s^0$ while relativistic $\\mathrm{W}$ ($74$) stays $5d^4 6s^2$!',
    trapScenario: 'Comparing unpaired ground-state electrons of Ni ($2$), Pd ($0$), and Pt ($2$) or W ($4$) vs Cr ($6$).',
  },
  {
    id: 'trap-03',
    category: 'Physical Properties',
    severity: 'critical',
    title: 'Ranking Manganese ($\\mathrm{Mn}$) Peak Melting Point / $\\Delta_a H^\\circ$ Across $3d$',
    description: 'Assuming 5 unpaired 3d electrons automatically maximize metallic bonding.',
    wrongAssumption: 'Expecting Cr / Mn / Fe melting points and $\\Delta_a H^\\circ$ to peak cleanly at Mn ($3d^5 4s^2$).',
    correctRule: 'Symmetrical half-filled $3d^5$ remains strongly localized inside Mn atoms, dropping BOTH m.p. ($1519\\text{ K}$) and $\\Delta_a H^\\circ$ ($281\\text{ kJ/mol}$) sharply (Tc dips identically in $4d$, while Zn hits minimum $130\\text{ kJ/mol}$)!',
    trapScenario: 'Interpreting the double-dip 3d enthalpy-of-atomization graph ($\\mathrm{V}$ max $515$, $\\mathrm{Mn}$ dip $281$, $\\mathrm{Zn}$ min $130$).',
  },
  {
    id: 'trap-04',
    category: 'Radii & IE',
    severity: 'high',
    title: 'Saying $3d$ Radii Drop Monotonically to $\\mathrm{Zn}$ or Group 3 Gives $\\mathrm{Y} \\approx \\mathrm{La}$',
    description: 'Ignoring $d^{10}$ repulsion expansion at Cu/Zn and the exact starting atomic number of $4f$.',
    wrongAssumption: 'Ordering $\\mathrm{Fe > Co > Ni > Cu > Zn}$ or claiming lanthanoid contraction makes $\\mathrm{Y} \\approx \\mathrm{La}$.',
    correctRule: 'At end of $3d$, Cu ($128$) and Zn ($137\\text{ pm}$) expand larger than Fe–Co–Ni; and because $4f$ starts at Ce ($58$) AFTER La ($57$), $\\mathrm{Sc < Y < La}$ expands normally while twinning hits $\\mathrm{Zr \\approx Hf}$!',
    trapScenario: 'Matched radius ordering tests across $3d$ ($\\mathrm{Zn > Cu > Ni}$) and Groups 3 vs 4.',
  },
  {
    id: 'trap-05',
    category: 'Electrode Potentials',
    severity: 'high',
    title: 'Reversing $3d$ Down-Group Oxidation Stability & $E^\\circ(\\mathrm{Cu}^{2+}/\\mathrm{Cu})$ Sign',
    description: 'Applying p-block inert-pair lower-state trends to Group 4–8 transition metals or forgetting Cu $+0.34\\text{ V}$.',
    wrongAssumption: 'Claiming Cr(VI) is more stable than W(VI), OR thinking Copper reduces dilute HCl to $\\mathrm{H_2}$.',
    correctRule: 'Heavy $4d/5d$ transition metals stabilize HIGHER oxidation states ($\\mathrm{Mo(VI)/W(VI)}$ far less oxidizing than Cr(VI)). Cu ($+0.34\\text{ V}$) is the ONLY $3d$ metal unable to liberate $\\mathrm{H_2}$ from non-oxidizing dil. acids!',
    trapScenario: 'Explaining why K2Cr2O7 acts as a strong oxidant while Na2WO4 does not, and Cu solubility in dil. HCl vs HNO3.',
  },
  {
    id: 'trap-06',
    category: 'Redox Stability',
    severity: 'critical',
    title: 'Treating Both $d^4$ Ions ($\\mathrm{Cr}^{2+}$ and $\\mathrm{Mn}^{3+}$) as Oxidizing Agents',
    description: 'Counting only $d^4$ occupancy without checking octahedral $t_{2g}^3$ vs spherical $d^5$ product gain.',
    wrongAssumption: 'Expecting $\\mathrm{Cr^{2+}}$ and $\\mathrm{Mn^{3+}}$ to share identical redox direction.',
    correctRule: '$\\mathrm{Cr^{2+}}$ oxidizes to super-stable half-filled $t_{2g}^3$ $\\mathrm{Cr^{3+}}$ ($E^\\circ = -0.41\\text{ V}$ -> STRONG REDUCER!), whereas $\\mathrm{Mn^{3+}}$ reduces into half-filled $3d^5$ $\\mathrm{Mn^{2+}}$ ($E^\\circ = +1.57\\text{ V}$ -> STRONG OXIDANT)!',
    trapScenario: 'Standard $E^\\circ(M^{3+}/M^{2+})$ sign MCQ contrasting Cr vs Mn vs Fe vs Co.',
  },
  {
    id: 'trap-07',
    category: 'Aqueous Disproportionation',
    severity: 'high',
    title: 'Assuming $\\mathrm{Cu}^+$ Stays Stable in Water & $\\mathrm{CuI}_2$ Precipitates Cleanly',
    description: 'Relying on gas-phase closed $3d^{10}$ stability of Cu+ while ignoring hydration and redox.',
    wrongAssumption: 'Expecting CuSO4 + KI to give a simple CuI2 precipitate or aqueous Cu+ salts.',
    correctRule: 'Aqueous $\\mathrm{Cu^+}$ disproportionates ($2\\mathrm{Cu^+ \\to Cu^{2+} + Cu}$) from massive $\\Delta_{\\text{hyd}}H(\\mathrm{Cu^{2+}})$, whereas iodide forces $\\mathrm{2Cu^{2+} + 4I^- \\to Cu_2I_2\\downarrow + I_2}$ because insoluble CuI lattice wins!',
    trapScenario: 'Reaction between aqueous Cu2+ and KI (gives white Cu2I2 + brown I2, NEVER CuI2!).',
  },
  {
    id: 'trap-08',
    category: 'Oxides & Halides',
    severity: 'high',
    title: 'Expecting $\\mathrm{MnF}_7$ to Exist Alongside $\\mathrm{Mn}_2\\mathrm{O}_7$',
    description: 'Equating Fluorine’s high oxidation power with ability to pack 7 ligands around Mn.',
    wrongAssumption: 'Since $\\mathrm{Mn}$ attains $+7$ in $\\mathrm{Mn_2O_7}$, $\\mathrm{MnF_7}$ should exist stably.',
    correctRule: 'Fluorine lacks $p\\pi\\text{-}d\\pi$ multiple-bond capacity; highest fluoride of Mn stops at $\\mathrm{MnF_4}$, whereas O forms bridged $\\mathrm{Mn_2O_7}$ and $\\mathrm{CrO_2F_2}$ ($\\mathrm{OsF_8}$ also fails -> $\\mathrm{OsF_7}$/$\\mathrm{OsO_4}$!).',
    trapScenario: 'Highest halide vs highest oxide formula comparison across Ti, V, Cr, Mn, Fe.',
  },
  {
    id: 'trap-09',
    category: 'Colour & Magnetism',
    severity: 'critical',
    title: 'Blaming $d\\text{–}d$ Transitions for Dark Purple $\\mathrm{MnO}_4^-$ & Orange $\\mathrm{Cr}_2\\mathrm{O}_7^{2-}$',
    description: 'Assuming every coloured transition complex owes its colour to crystal-field $d\\text{–}d$ jumps.',
    wrongAssumption: 'Explaining $\\mathrm{KMnO_4}$ or $\\mathrm{K_2CrO_4}$ hue via partially filled $3d$ transitions.',
    correctRule: 'Mn(+7), Cr(+6), V(+5) carry strictly $d^0$ configurations! Intense hues come purely from dipole-allowed $\\mathrm{O}(2p) \\to M(3d)$ Ligand-to-Metal Charge Transfer (LMCT); meanwhile $d^5$ $\\mathrm{Mn^{2+}(aq)}$ stays very pale pink (spin-forbidden!).',
    trapScenario: 'Paired explanation question testing why $d^0$ oxoanions look vivid while anhydrous CuSO4 looks white.',
  },
  {
    id: 'trap-10',
    category: 'Interstitials & Alloys',
    severity: 'high',
    title: 'Calling Interstitial Compounds Insulators & Finding Silver in German Silver',
    description: 'Confusing rigid ionic lattices with metallic interstitial solutions, or taking alloy trade names literally.',
    wrongAssumption: 'Thinking $\\mathrm{TiC, Mn_4N}$ lose conductivity, OR thinking German Silver contains Silver (Ag).',
    correctRule: 'Interstitial carbides/nitrides/hydrides retain FULL metallic conductivity alongside elevated m.p., hardness, and chemical inertness; German Silver = Cu + Zn + Ni (ZERO Ag!); Bronze uses Tin (Sn), Brass uses Zinc (Zn).',
    trapScenario: 'Alloy composition MCQ ("Zero Ag alloy") and interstitial property checklist.',
  },
  {
    id: 'trap-11',
    category: 'Dichromate Chemistry',
    severity: 'high',
    title: 'Calling Chromate $\\leftrightarrow$ Dichromate a Redox Equilibrium & Equal Bonds',
    description: 'Misreading $\\mathrm{H^+/OH^-}$ pH shifting as oxidation/reduction, or ignoring bridge bond elongation.',
    wrongAssumption: 'Believing Cr oxidizes/reduces during yellow $\\leftrightarrow$ orange interconversion, or all 8 Cr–O bonds match.',
    correctRule: 'Cr remains $+6$ throughout ($2\\mathrm{CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O}$); $\\mathrm{Cr_2O_7^{2-}}$ possesses 6 resonant terminal bonds ($163\\text{ pm}$) and 2 longer bridged Cr–O–Cr bonds ($179\\text{ pm}, 126^\\circ$).',
    trapScenario: 'Counting identical Cr–O bond lengths in dichromate (6, NOT 8!) and classifying equilibrium type.',
  },
  {
    id: 'trap-12',
    category: 'Peroxides & Chromyl Test',
    severity: 'critical',
    title: 'Assigning $+10$ O.S. to $\\mathrm{CrO}_5$ & Testing $\\mathrm{AgCl / HgCl}_2$ for Chromyl Chloride',
    description: 'Using $-2$ for all five oxygens in CrO5, or assuming all solid chlorides evolve red CrO2Cl2.',
    wrongAssumption: 'Setting Cr oxidation state $= +10$ in blue CrO5, or predicting AgCl/HgCl2 pass chromyl chloride test.',
    correctRule: 'Butterfly CrO5 contains TWO peroxo ($-1$ per O) loops + 1 oxo ($=O$, $-2$) -> true Cr state = $+6$! Insoluble/covalent chlorides ($\\mathrm{AgCl, HgCl_2, PbCl_2, SnCl_4}$) fail chromyl chloride test cleanly.',
    trapScenario: 'Calculating oxidation state + peroxo count of CrO5 and spotting chromyl chloride negative chlorides.',
  },
  {
    id: 'trap-13',
    category: 'Permanganate Media',
    severity: 'critical',
    title: 'Titrating $\\mathrm{KMnO}_4$ in $\\mathrm{HCl}$ & Using $n=5$ Regardless of Solution pH',
    description: 'Substituting dilute HCl for H2SO4 or forgetting neutral/base $n=3, 1$ permanganate conversions.',
    wrongAssumption: 'Using HCl to acidify KMnO4 titrations or assuming KMnO4 converts $\\mathrm{I^- \\to I_2}$ in neutral base.',
    correctRule: 'NEVER use HCl with KMnO4 ($\\mathrm{MnO_4^-}$ oxidizes Cl- to Cl2!). Equivalent weights shift as Acidic $M/5$, Neutral $M/3$ (giving $\\mathrm{IO_3^-}$ from $\\mathrm{I^-}$ and $\\mathrm{SO_4^{2-}}$ from $\\mathrm{S_2O_3^{2-}}$!), Strong Alkali $M/1$ ($\\mathrm{MnO_4^{2-}}$, green paramagnetic!).',
    trapScenario: 'Neutral I- -> IO3- stoichiometry, strong-base green MnO4^2- magnetics (1.73 BM), and choice of acidifying reagent.',
  },
  {
    id: 'trap-14',
    category: 'Redox Equivalence',
    severity: 'critical',
    title: 'Using $n = 1$ Instead of $n = 3$ for Ferrous Oxalate ($\\mathrm{FeC}_2\\mathrm{O}_4$) Titrations',
    description: 'Focusing solely on the $\\mathrm{Fe^{2+} \\to Fe^{3+}}$ metal center while overlooking oxalate ligand oxidation.',
    wrongAssumption: 'Equating 1 mol $\\mathrm{FeC_2O_4}$ with 1 electron ($0.2$ mol $\\mathrm{KMnO_4}$) just like $\\mathrm{FeSO_4}$.',
    correctRule: 'Both $\\mathrm{Fe^{2+} \\to Fe^{3+}}$ ($+1e^-$) and $\\mathrm{C_2O_4^{2-} \\to 2CO_2}$ ($+2e^-$) oxidize simultaneously -> total $n(\\mathrm{FeC_2O_4}) = 3$, requiring $0.60\\text{ mol}$ acid $\\mathrm{KMnO_4}$ or $0.50\\text{ mol}$ $\\mathrm{K_2Cr_2O_7}$!',
    trapScenario: 'Direct IAT numerical asking exact moles of K2Cr2O7 or KMnO4 required to oxidize 1 mole of FeC2O4 vs Fe2(C2O4)3!',
  },
  {
    id: 'trap-15',
    category: 'Lanthanoids (4f)',
    severity: 'high',
    title: 'Leaving Out $5d^1$ in $\\mathrm{Ce, Gd, Lu}$ or Applying Spin-Only to Most $\\mathrm{Ln}^{3+}$',
    description: 'Assigning naive $4f^{Z-56} 6s^2$ neutral configs or assuming $4f$ orbital momentum is quenched like $3d$.',
    wrongAssumption: 'Writing Ce as $4f^2 6s^2$ or Gd as $4f^8 6s^2$, and predicting Eu3+ ($4f^6$) has $\\mu = \\sqrt{6(8)} = 6.93\\text{ BM}$.',
    correctRule: 'La, Ce, Gd, Lu retain neutral $5d^1$; deep shielded $4f$ orbitals preserve full unquenched $L$ so $\\sqrt{n(n+2)}$ fails across almost all $\\mathrm{Ln^{3+}}$ EXCEPT $L=0$ ($\\mathrm{La^{3+}, Gd^{3+}\\;7.94\\text{ BM}, Lu^{3+}}$)!',
    trapScenario: 'Ground-state config of Gd ($Z=64$) and identifying why Eu3+ / Sm3+ deviate drastically from spin-only values.',
  },
  {
    id: 'trap-16',
    category: 'Lanthanoids (4f)',
    severity: 'critical',
    title: 'Treating $\\mathrm{Eu}^{2+}$ ($4f^7$) as Unreactive/Oxidant & $\\mathrm{Lu(OH)}_3$ Most Basic',
    description: 'Misreading extra half-filled stability or inverting Fajans polarization basicity trend.',
    wrongAssumption: 'Saying $\\mathrm{Ce^{4+}}$ is a reducer, $\\mathrm{Eu^{2+}}$ is an oxidizer, and hydroxide basicity climbs $\\mathrm{La(OH)_3 < Lu(OH)_3}$.',
    correctRule: '$+3$ rules the entire lanthanoid series: $\\mathrm{Ce^{4+}}$ strongly OXIDIZES toward $+3$, while $\\mathrm{Eu^{2+}}$ and $\\mathrm{Yb^{2+}}$ strongly REDUCE toward $+3$. Contraction makes tiny $\\mathrm{Lu^{3+}}$ most polarizing -> $\\mathrm{La(OH)_3 > \\dots > Lu(OH)_3}$ basicity!',
    trapScenario: 'Pairing oxidizing/reducing roles of Ce4+ / Eu2+ / Yb2+ with hydroxide basicity comparison.',
  },
  {
    id: 'trap-17',
    category: 'Lanthanoids (4f)',
    severity: 'medium',
    title: 'Missing $\\mathrm{Eu/Yb}$ Metallic Radius Peaks & Radioactive Promethium ($61$)',
    description: 'Confusing the completely smooth $Ln^{3+}$ ionic contraction curve with raw metallic element crystal radii.',
    wrongAssumption: 'Thinking metallic atomic radius drops smoothly across Eu/Yb, OR claiming ALL lanthanoids are non-radioactive.',
    correctRule: 'Divalent $2e^-$ metallic lattices swell $\\mathrm{Eu}$ ($208\\text{ pm}$) and $\\mathrm{Yb}$ ($194\\text{ pm}$) wildly ABOVE the smooth trivalent metal curve; and Promethium ($\\mathrm{Pm}, Z=61$) IS radioactive!',
    trapScenario: 'Graph-reading MCQ on sharp upward peaks at Eu and Yb in elemental atomic radii vs smooth Ln3+ line.',
  },
  {
    id: 'trap-18',
    category: 'Actinoids (5f)',
    severity: 'critical',
    title: 'Writing Thorium ($90$) with $5f^1$ / $5f^2$ & Lawrencium ($103$) with $6d^1$',
    description: 'Applying regular Aufbau filling blindly across early/terminal 5f actinoids.',
    wrongAssumption: 'Writing Th as $[\\mathrm{Rn}]\\,5f^2\\,7s^2$ and Lr as $[\\mathrm{Rn}]\\,5f^{14}\\,6d^1\\,7s^2$.',
    correctRule: 'Ground-state neutral Thorium is $[\\mathrm{Rn}]\\,6d^2\\,7s^2$ (ZERO $5f$ electrons!), Curium is $5f^7 6d^1 7s^2$, and relativistic $7p_{1/2}$ drop puts Lawrencium ($103$) at $[\\mathrm{Rn}]\\,5f^{14}\\,7s^2\\,7p^1$!',
    trapScenario: 'Ground-state electronic config MCQs for Th ($90$), Cm ($96$), and Lr ($103$).',
  },
  {
    id: 'trap-19',
    category: 'Actinoids (5f)',
    severity: 'high',
    title: 'Claiming Lanthanoid Contraction Exceeds Actinoid Contraction or Beats Complexation',
    description: 'Assuming 4f shells shield worse than 5f shells or that +3 lanthanoids complex stronger.',
    wrongAssumption: 'Thinking lanthanoid contraction is steeper than actinoid contraction and lanthanoids form oxocations too.',
    correctRule: 'Extended $5f$ orbitals screen EVEN WORSE than $4f$ -> Actinoid contraction $>$ Lanthanoid contraction, actinoids span $+3..+7$ ($\\mathrm{Np, Pu}$), form linear $\\mathrm{UO_2^{2+}}$, and show FAR stronger complexing power!',
    trapScenario: 'Four-statement comparison matrix between 4f Lanthanoids and 5f Actinoids.',
  },
  {
    id: 'trap-20',
    category: 'Actinoids (5f)',
    severity: 'medium',
    title: 'Equating "All Actinoids Are Radioactive" with "All Actinoids Are Synthetic"',
    description: 'Grouping primordial naturally mined actinoid ores with short-lived cyclotron transuranics.',
    wrongAssumption: 'Thinking Thorium ($90$) and Uranium ($92$) do not occur naturally in rocks.',
    correctRule: 'ALL actinoids are radioactive, yet $\\mathrm{Th}$ (monazite) and $\\mathrm{U}$ (pitchblende) occur abundantly in Earth ores; synthetic transuranic elements begin strictly at Neptunium ($Z \\ge 93$).',
    trapScenario: 'Identifying transuranic cut-off atomic number ($Z = 93$) vs natural radioactive ores.',
  },
  {
    id: 'trap-21',
    category: 'Applications & Alloys',
    severity: 'high',
    title: 'Confusing Catalyst vs. Promoter in Haber & Swapping Ziegler–Natta Cocatalyst',
    description: 'Mixing up transition catalysts across industrial reactions.',
    wrongAssumption: 'Calling Molybdenum the Haber catalyst, using V2O5 for Ostwald HNO3, or thinking Mischmetall contains mostly Fe.',
    correctRule: 'Haber = Fe catalyst + Mo promoter; Contact H2SO4 = V2O5; Ostwald HNO3 = Pt/Rh; Ziegler–Natta = $\\mathrm{TiCl_4 + Al(C_2H_5)_3}$; Mischmetall = $\\sim 95\\%\\,\\mathrm{Ln} + \\sim 5\\%\\,\\mathrm{Fe}$!',
    trapScenario: 'Match-the-column industrial chemistry set testing promoter vs catalyst roles.',
  },
  {
    id: 'trap-22',
    category: 'Applications & Biology',
    severity: 'medium',
    title: 'Thinking Free $\\mathrm{Gd}^{3+}$ Is Injected for MRI & Confusing Chlorophyll with d-Block',
    description: 'Ignoring chelator detoxification in biomedical scans and placing s-block Mg in d-block biochemistry.',
    wrongAssumption: 'Injecting aqueous $\\mathrm{GdCl_3}$ directly or claiming chlorophyll contains Fe/Mn.',
    correctRule: 'Toxic free $\\mathrm{Gd^{3+}}$ must be trapped in a super-stable macrocyclic/DTPA chelate ($[\\mathrm{Gd(DTPA)}]^{2-}$); Chlorophyll contains Main-group $\\mathrm{Mg^{2+}}$ (s-block!), while Hemoglobin = Fe, B12 = Co, Cisplatin = cis-Pt(II)!',
    trapScenario: 'Assertion–reason testing cis vs trans-platin bioactivity and chelated Gd3+ MRI role.',
  },
  {
    id: 'trap-23',
    category: 'Paramagnetic Colour Traps',
    severity: 'medium',
    title: 'Assuming Paramagnetic $f^7$ $\\mathrm{Gd}^{3+}$ Must Be Darkly Coloured in Water',
    description: 'Linking 7 unpaired spins automatically with intense visible d–d/f–f absorption.',
    wrongAssumption: 'Expecting $\\mathrm{Gd^{3+}}$ solutions to look intensely blue or violet like Cr3+ / Cu2+.',
    correctRule: 'In $\\mathrm{Gd^{3+}}$ ($4f^7$, half-filled ground term $^8S_{7/2}$), ALL excited $4f^7$ sextet states lie high in UV ($<315\\text{ nm}$) and are spin-forbidden -> aqueous $\\mathrm{Gd^{3+}}$ is COLOURLESS!',
    trapScenario: '"Which paramagnetic f-ion with 7 unpaired electrons forms a colourless aqueous solution?" -> Gd3+!',
  },
  {
    id: 'trap-24',
    category: 'Hydrolysis & Halides',
    severity: 'high',
    title: 'Mixing Up $\\mathrm{TiCl}_4$ Smoke Hydrolysis & $\\mathrm{CuSO}_4$ Anhydrous Colour',
    description: 'Forgetting rapid covalent hydrolysis of high-oxidation $d^0$ halides and crystal-field dependence on $\\mathrm{H_2O}$.',
    wrongAssumption: 'Expecting $\\mathrm{TiCl_4}$ to dissolve neutrally like NaCl or anhydrous $\\mathrm{CuSO_4}$ to stay blue.',
    correctRule: 'Fajans covalent $d^0$ $\\mathrm{TiCl_4}$ fumes furiously in moist air ($\\mathrm{TiCl_4 + 2H_2O \\to TiO_2 + 4HCl}$, smoke screens!); drying blue $\\mathrm{CuSO_4\\cdot 5H_2O}$ strips $\\mathrm{H_2O}$ ligands leaving WHITE anhydrous $\\mathrm{CuSO_4}$!',
    trapScenario: 'Explaining why TiCl4 generates dense smoke screens or why anhydrous CuSO4 tests trace moisture.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Quantum Exchange Energy Gain Explaining $\\mathrm{Cr}\\;(3d^5 4s^1)$ & $\\mathrm{Cu}\\;(3d^{10} 4s^1)$',
    module: 'Electronic Configurations of d-Block',
    given: String.raw`\mathrm{Cr}\,(24): \text{naive } 3d^4 4s^2 \;\text{vs actual}\; 3d^5 4s^1; \qquad \mathrm{Cu}\,(29): \text{naive } 3d^9 4s^2 \;\text{vs actual}\; 3d^{10} 4s^1`,
    formula: String.raw`N_{\text{ex}} = \frac{n_\uparrow(n_\uparrow - 1)}{2} + \frac{n_\downarrow(n_\downarrow - 1)}{2}`,
    calculation: String.raw`\mathrm{Cr}: \binom{5}{2} - \binom{4}{2} = 10 - 6 = +4K\text{ gain}; \qquad \mathrm{Cu}: \big[\binom{5}{2}+\binom{5}{2}\big] - \big[\binom{5}{2}+\binom{4}{2}\big] = 20 - 16 = +4K\text{ gain}`,
    result: 'Cr gains +4K (10 vs 6) | Cu gains +4K (20 vs 16)',
    unit: 'Exchange Pairs',
    keyTakeaway: 'Shifting 4s -> 3d in BOTH Cr and Cu unlocks an identical net bonus of 4 degenerate parallel-spin exchange interactions.',
  },
  {
    id: 'test-02',
    title: 'Cation Formal $d$-Count & Spin-Only Moment Across $3d$ Aqua Ions',
    module: 'General Properties of Transition Elements',
    given: String.raw`\mathrm{Cr^{3+}}\,(G=6),\quad \mathrm{Fe^{2+}}\,(G=8),\quad \mathrm{Fe^{3+}}\,(G=8),\quad \mathrm{Mn^{2+}}\,(G=7)\text{ (weak-field aqueous } \mathrm{H_2O})`,
    formula: String.raw`n_d = G - \mathrm{O.S.}, \qquad \mu_{\text{so}} = \sqrt{n(n+2)}\;\mathrm{BM}`,
    calculation: String.raw`\mathrm{Cr^{3+}}\,(d^3,\,n=3): \sqrt{15}=3.87\,\mathrm{BM}; \quad \mathrm{Fe^{2+}}\,(d^6,\,n=4): \sqrt{24}=4.90\,\mathrm{BM}; \quad \mathrm{Mn^{2+}}/\mathrm{Fe^{3+}}\,(d^5,\,n=5): \sqrt{35}=5.92\,\mathrm{BM}`,
    result: 'Cr³⁺ = 3.87 | Fe²⁺ = 4.90 | Mn²⁺ = Fe³⁺ = 5.92 BM',
    unit: 'Bohr Magnetons (BM)',
    keyTakeaway: 'Integer floor of μ_so matches unpaired electron count n identically (3 -> 3.87, 4 -> 4.90, 5 -> 5.92), after stripping 4s first.',
  },
  {
    id: 'test-03',
    title: 'High-Spin Aqua vs. Low-Spin Cyanide Iron(II) & Green Manganate Spin Check',
    module: 'General Properties of Transition Elements',
    given: String.raw`[\mathrm{Fe(H_2O)_6}]^{2+}\;(\text{weak field}), \qquad [\mathrm{Fe(CN)_6}]^{4-}\;(\text{strong field}), \qquad \mathrm{MnO_4^{2-}}\;(\mathrm{Mn}=+6,\;G=7)`,
    formula: String.raw`\text{Weak HS } d^6 = t_{2g}^4 e_g^2\;(n=4), \qquad \text{Strong LS } d^6 = t_{2g}^6 e_g^0\;(n=0), \qquad \mathrm{Mn^{6+}} = 7-6 = d^1`,
    calculation: String.raw`[\mathrm{Fe(H_2O)_6}]^{2+}: \mu=\sqrt{4(6)}=4.90\,\mathrm{BM}; \quad [\mathrm{Fe(CN)_6}]^{4-}: \mu=0\,\mathrm{BM}\;(\text{Dia}); \quad \mathrm{MnO_4^{2-}}\;(n=1): \mu=\sqrt{1(3)}=1.73\,\mathrm{BM}\;(\text{Para})`,
    result: '4.90 BM vs 0 BM (Dia) | Manganate MnO₄²⁻ = 1.73 BM',
    unit: 'BM',
    keyTakeaway: 'Strong-field CN- forces complete t2g^6 pairing in Fe(II), while green manganate(VI) retains one 3d1 unpaired spin (1.73 BM).',
  },
  {
    id: 'test-04',
    title: 'Crystal-Field Absorption Wavelength & Complementary Hue of $[\\mathrm{Ti(H_2O)_6}]^{3+}$',
    module: 'General Properties of Transition Elements',
    given: String.raw`\Delta_o = 243\,\mathrm{kJ\,mol^{-1}}, \qquad N_A = 6.022\times 10^{23},\; h c = 1.986\times 10^{-25}\,\mathrm{J\cdot m}`,
    formula: String.raw`\lambda_{\text{abs}} = \frac{N_A\,h\,c}{\Delta_o}`,
    calculation: String.raw`\lambda_{\text{abs}} = \frac{6.022\times 10^{23} \times 1.986\times 10^{-25}}{243000\,\mathrm{J}} = \frac{0.1196}{243000} = 492\times 10^{-9}\,\mathrm{m} = 492\,\mathrm{nm}\;(\text{Blue-Green absorbed})`,
    result: 'λ_abs ≈ 492 nm (Blue-Green) -> Appears Purple/Violet',
    unit: 'nm',
    keyTakeaway: 'Promoting the lone 3d1 electron across Δ_o absorbs ~492 nm blue-green light, transmitting complementary violet hue.',
  },
  {
    id: 'test-05',
    title: 'Born–Haber Enthalpy Budget Explaining $E^\\circ(\\mathrm{Cu}^{2+}/\\mathrm{Cu}) = +0.34\\,\\mathrm{V}$',
    module: 'General Properties of Transition Elements',
    given: String.raw`\mathrm{Cu}: \Delta_a H^\circ=339,\;\mathrm{IE}_1=745,\;\mathrm{IE}_2=1958,\;\Delta_{\text{hyd}}H^\circ=-2121; \qquad \mathrm{Zn}: 130 + 906 + 1734 - 2079\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`\Delta H_{\text{net}}^\circ = \Delta_a H^\circ + \mathrm{IE}_1 + \mathrm{IE}_2 + \Delta_{\text{hyd}}H^\circ`,
    calculation: String.raw`\mathrm{Cu}: 339 + 745 + 1958 - 2121 = +921\,\mathrm{kJ\,mol^{-1}}\;(\text{uncompensated } \to E^\circ = +0.34\,\mathrm{V}); \quad \mathrm{Zn}: 130+906+1734-2079 = +691\,\mathrm{kJ/mol}\;(-0.76\,\mathrm{V})`,
    result: 'Cu ΔH_net = +921 (+0.34 V) vs Zn +691 (−0.76 V)',
    unit: 'kJ mol⁻¹ / V',
    keyTakeaway: 'Copper’s large atomization enthalpy (+339) plus high second ionization cost (+1958) leaves hydration unable to drive E° negative.',
  },
  {
    id: 'test-06',
    title: 'Equilibrium Disproportionation Constant for Aqueous $\\mathrm{Cu}^+$',
    module: 'General Properties of Transition Elements',
    given: String.raw`E^\circ(\mathrm{Cu^+/Cu}) = +0.52\,\mathrm{V}, \qquad E^\circ(\mathrm{Cu^{2+}/Cu^+}) = +0.15\,\mathrm{V}\;\text{at } 298\,\mathrm{K}`,
    formula: String.raw`2\,\mathrm{Cu^+} \to \mathrm{Cu^{2+}} + \mathrm{Cu}, \qquad E_{\text{cell}}^\circ = E_{\text{cath}}^\circ - E_{\text{an}}^\circ, \qquad \log_{10} K = \frac{n\,E_{\text{cell}}^\circ}{0.059}`,
    calculation: String.raw`E_{\text{cell}}^\circ = 0.52 - 0.15 = +0.37\,\mathrm{V} \implies \log_{10} K = \frac{1 \times 0.37}{0.059} \approx 6.27 \implies K \approx 1.9 \times 10^6 \gg 1`,
    result: 'E°_cell = +0.37 V | K ≈ 1.9 × 10⁶ (Unstable Cu⁺ in H₂O)',
    unit: 'V / K_eq',
    keyTakeaway: 'A million-fold forward equilibrium drives Cu+(aq) rapidly to Cu2+(aq) + Cu(s) whenever soluble ions dominate over insoluble salts.',
  },
  {
    id: 'test-07',
    title: 'Thermodynamic Verification of Manganate ($\\mathrm{MnO}_4^{2-}$) Acid Disproportionation',
    module: 'Important Compounds of d-Elements',
    given: String.raw`E^\circ(\mathrm{MnO_4^-/MnO_4^{2-}}) = +0.56\,\mathrm{V}, \qquad E^\circ(\mathrm{MnO_4^{2-}/MnO_2}) = +2.26\,\mathrm{V}\;(\text{acidic } \mathrm{pH})`,
    formula: String.raw`3\,\mathrm{MnO_4^{2-}} + 4\,\mathrm{H^+} \longrightarrow 2\,\mathrm{MnO_4^-} + \mathrm{MnO_2} + 2\,\mathrm{H_2O}, \qquad E_{\text{disp}}^\circ = E_{\text{red}}^\circ - E_{\text{ox}}^\circ`,
    calculation: String.raw`E_{\text{disp}}^\circ = +2.26 - (+0.56) = +1.70\,\mathrm{V} \gg 0 \implies \Delta G^\circ = -2 \times 96485 \times 1.70 \approx -328\,\mathrm{kJ\,mol^{-1}}`,
    result: 'E°_disp = +1.70 V (Quantitative Purple + MnO₂)',
    unit: 'V / kJ mol⁻¹',
    keyTakeaway: 'Because Mn(VI) sits unstable against MnO2 reduction (+2.26 V), passing CO2 or dilute acid disproportionates green manganate quantitatively.',
  },
  {
    id: 'test-08',
    title: 'Hume–Rothery Alloy Radius Mismatch Across $\\mathrm{Cu\\text{-}Zn}$ & $\\mathrm{Fe\\text{-}Cr}$',
    module: 'General Properties of Transition Elements',
    given: String.raw`r(\mathrm{Cu})=128\,\mathrm{pm},\;r(\mathrm{Zn})=137\,\mathrm{pm}; \qquad r(\mathrm{Fe})=126\,\mathrm{pm},\;r(\mathrm{Cr})=128\,\mathrm{pm}; \qquad r(\mathrm{Pb})=175\,\mathrm{pm}`,
    formula: String.raw`\Delta_{\text{radius}} = \frac{|r_{\text{solute}} - r_{\text{host}}|}{r_{\text{host}}} \times 100\% \le 15\%`,
    calculation: String.raw`\mathrm{Cu\text{-}Zn}: \frac{137-128}{128}=7.0\% \le 15\%\;(\text{Brass!}); \;\; \mathrm{Fe\text{-}Cr}: \frac{2}{126}=1.6\%\;(\text{Steel!}); \;\; \mathrm{Fe\text{-}Pb}: \frac{49}{126}=38.9\% > 15\%\;(\text{Immiscible})`,
    result: 'Brass 7.0% ✓ | Stainless 1.6% ✓ | Fe–Pb 38.9% ✗',
    unit: '% Mismatch',
    keyTakeaway: 'Sub-15% metallic radius parity across the 3d row allows Cu–Zn and Fe–Cr–Ni alloys while excluding large main-group metals like Pb.',
  },
  {
    id: 'test-09',
    title: 'Potassium Dichromate Equivalent Weight & Mohr Salt Titration Stoichiometry',
    module: 'Important Compounds of d-Elements',
    given: String.raw`M(\mathrm{K_2Cr_2O_7}) = 294.18\,\mathrm{g\,mol^{-1}}, \qquad 25.0\,\mathrm{mL}\text{ of } 0.10\,\mathrm{M}\;\mathrm{K_2Cr_2O_7}\text{ titrated vs } 0.10\,\mathrm{M}\;\mathrm{Fe^{2+}}`,
    formula: String.raw`E_{\mathrm{K_2Cr_2O_7}} = \frac{M}{6}, \qquad 6\,M_1 V_1 = 1\,M_2 V_2`,
    calculation: String.raw`E = \frac{294.18}{6} = 49.03\,\mathrm{g\,eq^{-1}}; \qquad 6(0.10)(25.0) = 1(0.10)V_2 \implies V_2 = 150.0\,\mathrm{mL}\;\mathrm{Fe^{2+}}\;(15.0\,\mathrm{mmol})`,
    result: 'Eq. Mass = 49.03 g/eq | V(Fe²⁺) = 150.0 mL',
    unit: 'g eq⁻¹ / mL',
    keyTakeaway: 'Every mole of acidic dichromate absorbs 6 electrons, reacting cleanly 1 : 6 with Fe²⁺ (Mohr’s salt) even in dil. HCl medium.',
  },
  {
    id: 'test-10',
    title: 'Three-Medium $\\mathrm{KMnO}_4$ Equivalent Mass Audit',
    module: 'Important Compounds of d-Elements',
    given: String.raw`M(\mathrm{KMnO_4}) = 158.03\,\mathrm{g\,mol^{-1}}, \qquad \text{Acid } (\mathrm{Mn^{2+}}),\; \text{Neutral } (\mathrm{MnO_2}),\; \text{Conc. Alkali } (\mathrm{MnO_4^{2-}})`,
    formula: String.raw`E = \frac{M_{\mathrm{KMnO_4}}}{\Delta\mathrm{O.S.}}`,
    calculation: String.raw`E_{\text{acid}} = \frac{158.03}{7-2} = 31.61\,\mathrm{g/eq}; \qquad E_{\text{neut}} = \frac{158.03}{7-4} = 52.68\,\mathrm{g/eq}; \qquad E_{\text{alk}} = \frac{158.03}{7-6} = 158.03\,\mathrm{g/eq}`,
    result: '31.61 (Acid) | 52.68 (Neutral) | 158.03 g/eq (Alkali)',
    unit: 'g eq⁻¹',
    keyTakeaway: 'Normality of a fixed 0.1 M KMnO4 stock shifts dynamically across media: 0.5 N (acid), 0.3 N (neutral), and 0.1 N (strong base)!',
  },
  {
    id: 'test-11',
    title: 'Dual-Center Oxidation: Acidic $\\mathrm{KMnO}_4$ & $\\mathrm{K}_2\\mathrm{Cr}_2\\mathrm{O}_7$ vs. $\\mathrm{FeC}_2\\mathrm{O}_4$',
    module: 'Important Compounds of d-Elements',
    given: String.raw`1.0\,\mathrm{mol}\;\mathrm{FeC_2O_4}\;(\mathrm{Fe^{2+}\to Fe^{3+}} + \mathrm{C_2O_4^{2-}\to 2CO_2}) \;\text{vs}\; \mathrm{Fe_2(C_2O_4)_3}`,
    formula: String.raw`n_{\text{ox}}\cdot\Delta e^-_{\text{ox}} = 1 \cdot n_{\text{red}}`,
    calculation: String.raw`n(\mathrm{FeC_2O_4}) = 1 + 2 = 3 \implies n_{\mathrm{KMnO_4}} = \frac{3}{5} = 0.60\,\mathrm{mol},\quad n_{\mathrm{K_2Cr_2O_7}} = \frac{3}{6} = 0.50\,\mathrm{mol}; \qquad \mathrm{Fe_2(C_2O_4)_3}: n=0+6=6 \implies 1.20\,\mathrm{mol\;KMnO_4}`,
    result: 'FeC₂O₄: 0.60 KMnO₄ or 0.50 K₂Cr₂O₇ | Fe₂(C₂O₄)₃: 1.20',
    unit: 'Moles',
    keyTakeaway: 'Check BOTH cation and anion redox states: FeC2O4 supplies 3 electrons while Fe2(C2O4)3 already holds Fe(+3) so only oxalate reacts (6e-).',
  },
  {
    id: 'test-12',
    title: 'Neutral/Alkaline vs. Acidic Permanganate Oxidation of Iodide ($\\mathrm{I}^-$)',
    module: 'Important Compounds of d-Elements',
    given: String.raw`1.0\,\mathrm{mol}\;\mathrm{I^-}\text{ reacted in: (a) Acidic } \mathrm{KMnO_4} \to \mathrm{I_2}; \quad \text{(b) Neutral } \mathrm{KMnO_4} \to \mathrm{IO_3^-}`,
    formula: String.raw`n(\mathrm{KMnO_4})\cdot \Delta e^-_{\mathrm{Mn}} = n(\mathrm{I^-})\cdot \Delta e^-_{\mathrm{I}}`,
    calculation: String.raw`\text{(a) Acid } (\mathrm{I^{-1}\to I^0}): n(\mathrm{KMnO_4}) = \frac{1\times 1}{5} = 0.20\,\mathrm{mol}; \qquad \text{(b) Neutral } (\mathrm{I^{-1}\to I^{+5}}): n(\mathrm{KMnO_4}) = \frac{1\times 6}{3} = 2.00\,\mathrm{mol}`,
    result: 'Acid: 0.20 mol (gives I₂) | Neutral: 2.00 mol (gives IO₃⁻)',
    unit: 'Moles KMnO₄',
    keyTakeaway: 'Switching iodide titration from acid to neutral boosts permanganate demand TENFOLD (0.20 -> 2.00 mol per mol I-) as I- jumps +6 units to IO3-!',
  },
  {
    id: 'test-13',
    title: 'Neutral Permanganate Oxidation of Thiosulfate ($\\mathrm{S}_2\\mathrm{O}_3^{2-} \\to \\mathrm{SO}_4^{2-}$)',
    module: 'Important Compounds of d-Elements',
    given: String.raw`\text{Neutral/faint base}: 3\,\mathrm{S_2O_3^{2-}}\;(\text{S avg }+2 \to +6\text{ in } \mathrm{SO_4^{2-}})\text{ with } \mathrm{MnO_4^-} \to \mathrm{MnO_2}\;(n=3)`,
    formula: String.raw`8\,\mathrm{MnO_4^-} + 3\,\mathrm{S_2O_3^{2-}} + \mathrm{H_2O} \longrightarrow 8\,\mathrm{MnO_2}\downarrow + 6\,\mathrm{SO_4^{2-}} + 2\,\mathrm{OH^-}`,
    calculation: String.raw`n(\mathrm{S_2O_3^{2-}}) = 2\times(6 - 2) = 8\;e^-/\text{mol} \implies \text{Ratio } \frac{\mathrm{MnO_4^-}}{\mathrm{S_2O_3^{2-}}} = \frac{8}{3} = 2.67\,\mathrm{mol/mol}`,
    result: 'n(S₂O₃²⁻) = 8 | Ratio MnO₄⁻ : S₂O₃²⁻ = 8 : 3',
    unit: 'Mole Ratio',
    keyTakeaway: 'Verify redox conservation cleanly: 8 × (+7 -> +4 = 24 e-) matches 3 × 8 e- = 24 e- oxidized cleanly to sulfate!',
  },
  {
    id: 'test-14',
    title: 'Peroxo Linkage Oxidation-State Proof for Blue $\\mathrm{CrO}_5$',
    module: 'Important Compounds of d-Elements',
    given: String.raw`\mathrm{CrO_5} \text{ has 1 terminal oxo } (=\mathrm{O}) \text{ and 2 symmetric peroxo rings } (-\mathrm{O-O}-)`,
    formula: String.raw`x_{\mathrm{Cr}} + 1(-2) + 4(-1) = 0`,
    calculation: String.raw`x_{\mathrm{Cr}} = +2 + 4 = +6 \;\; (\text{Maximum Chromium group oxidation state preserved!})`,
    result: 'Cr = +6 | 2 Peroxo (–O–O–) Linkages',
    unit: 'Oxidation State',
    keyTakeaway: 'Counting actual peroxide bonds prevents the impossible +10 oxidation trap on butterfly CrO5.',
  },
  {
    id: 'test-15',
    title: 'Tripositive Lanthanoid $4f^{Z-57}$ Count & Unpaired Spins ($\\mathrm{Nd}^{3+}, \\mathrm{Gd}^{3+}, \\mathrm{Yb}^{3+}$)',
    module: 'The Lanthanoids (4f Series)',
    given: String.raw`\mathrm{Nd}\,(Z=60),\qquad \mathrm{Gd}\,(Z=64),\qquad \mathrm{Yb}\,(Z=70)\text{ forming } \mathrm{Ln^{3+}}`,
    formula: String.raw`N_{4f}(\mathrm{Ln^{3+}}) = Z - 57`,
    calculation: String.raw`\mathrm{Nd^{3+}}: 60-57 = 4f^3\;(3\text{ unp.}); \qquad \mathrm{Gd^{3+}}: 64-57 = 4f^7\;(7\text{ unp.}); \qquad \mathrm{Yb^{3+}}: 70-57 = 4f^{13}\;(1\text{ unp., } \mathrm{Yb^{2+}}=4f^{14})`,
    result: 'Nd³⁺ = 4f³ (3) | Gd³⁺ = 4f⁷ (7) | Yb³⁺ = 4f¹³ (1)',
    unit: '4f Electrons',
    keyTakeaway: 'Z - 57 gives exact 4f count across every single tripositive lanthanoid instantly with zero manual orbital buildup.',
  },
  {
    id: 'test-16',
    title: 'Exact MRI Paramagnetic Benchmark of $\\mathrm{Gd}^{3+}$ ($L = 0$ Spin-Only Match)',
    module: 'The Lanthanoids (4f Series)',
    given: String.raw`\mathrm{Gd^{3+}}\;(Z=64): [\mathrm{Xe}]\,4f^7\;(m_l = +3, +2, +1, 0, -1, -2, -3\text{ singly occupied})`,
    formula: String.raw`L = \sum m_l = 0, \qquad J = S = \frac{7}{2},\; g = 2, \qquad \mu = 2\sqrt{J(J+1)} = \sqrt{n(n+2)}`,
    calculation: String.raw`L = 0 \implies J = 3.5,\;\; \mu = 2\sqrt{3.5 \times 4.5} = 2\sqrt{15.75} = \sqrt{63} = 7.94\,\mathrm{BM}`,
    result: 'L = 0 | μ(Gd³⁺) = 7.94 BM (= 7 unpaired spins)',
    unit: 'BM',
    keyTakeaway: 'Zero total orbital angular momentum (Σm_l = 0 across 4f^7) leaves Gd3+ and Eu2+ as the ONLY paramagnetic lanthanoids matching spin-only √63!',
  },
  {
    id: 'test-17',
    title: 'Quantitative Lanthanoid Contraction & Redox Potential Spread ($\\mathrm{Ce}^{4+}$ vs. $\\mathrm{Eu}^{2+}$)',
    module: 'The Lanthanoids (4f Series)',
    given: String.raw`r(\mathrm{La^{3+}}) = 103.2\,\mathrm{pm},\; r(\mathrm{Lu^{3+}}) = 86.1\,\mathrm{pm}; \quad E^\circ(\mathrm{Ce^{4+}/Ce^{3+}}) = +1.74\,\mathrm{V},\; E^\circ(\mathrm{Eu^{3+}/Eu^{2+}}) = -0.36\,\mathrm{V}`,
    formula: String.raw`\%\text{ Contraction} = \frac{r_{\mathrm{La^{3+}}} - r_{\mathrm{Lu^{3+}}}}{r_{\mathrm{La^{3+}}}} \times 100\%, \qquad \Delta G^\circ_{\text{redox}} = -nFE^\circ`,
    calculation: String.raw`\text{Shrinkage} = 103.2 - 86.1 = 17.1\,\mathrm{pm}\;(16.6\%); \quad \mathrm{Ce^{4+}}\;(+1.74\,\mathrm{V} \to \text{strong oxidant}); \quad \mathrm{Eu^{2+}}\;(+0.36\,\mathrm{V}\text{ oxid. potential} \to \text{reduces } \mathrm{H^+})`,
    result: '17.1 pm (16.6%) Shrink | Ce⁴⁺ +1.74 V Oxidant | Eu²⁺ Reductant',
    unit: 'pm / V',
    keyTakeaway: 'Despite stable f0 and f7 shells, +3 stability dominates: Ce4+ vigorously steals electrons (+1.74 V) while Eu2+ gives electrons up cleanly (-0.36 V).',
  },
  {
    id: 'test-18',
    title: 'Actinoid $5f$ Occupancy in Uranyl ($\\mathrm{UO}_2^{2+}$) vs. Plutonyl ($\\mathrm{PuO}_2^{2+}$)',
    module: 'The Actinoids (5f Series)',
    given: String.raw`\mathrm{U}\,(Z=92): [\mathrm{Rn}]\,5f^3 6d^1 7s^2; \qquad \mathrm{Pu}\,(Z=94): [\mathrm{Rn}]\,5f^6 7s^2\text{ forming linear } [\mathrm{O=M=O}]^{2+}`,
    formula: String.raw`\mathrm{O.S.}(M) - 2(-2) = +2 \implies M = +6, \qquad N_{5f}(M^{6+}) = (Z - 86) - 6`,
    calculation: String.raw`\mathrm{U^{6+}}\;\text{in }\mathrm{UO_2^{2+}}: (92-86)-6 = 5f^0\;(\text{Diamagnetic}); \qquad \mathrm{Pu^{6+}}\;\text{in }\mathrm{PuO_2^{2+}}: (94-86)-6 = 5f^2\;(\text{2 unpaired } e^-)`,
    result: 'UO₂²⁺ = U(+6) 5f⁰ (Dia) | PuO₂²⁺ = Pu(+6) 5f²',
    unit: 'O.S. / 5f Count',
    keyTakeaway: 'Narrow 5f–6d–7s gaps permit hexavalent linear dioxocations (UO2^2+ is closed-shell 5f^0!).',
  },
  {
    id: 'test-19',
    title: 'Post-Lanthanoid $4d / 5d$ Twins Verification ($\\mathrm{Zr}^{4+} \\approx \\mathrm{Hf}^{4+}$)',
    module: 'Lanthanoids & Periodic Contraction',
    given: String.raw`\mathrm{Ti^{4+}}\;(60.5\,\mathrm{pm}),\;\; \mathrm{Zr^{4+}}\;(72\,\mathrm{pm}),\;\; \mathrm{Hf^{4+}}\;(71\,\mathrm{pm})\text{ (CN = 6 crystal radii)}`,
    formula: String.raw`\Delta r(\mathrm{Hf^{4+} - Zr^{4+}}) \approx -1\,\mathrm{pm}\;(\text{virtually zero period expansion across P5}\to\text{P6})`,
    calculation: String.raw`\mathrm{Ti \to Zr}: +11.5\,\mathrm{pm}\;(+19.0\%\text{ growth}); \qquad \mathrm{Zr \to Hf}: -1.0\,\mathrm{pm}\;(-1.4\%\text{ offset by } 4f^{14}\text{ contraction!})`,
    result: 'Ti⁴⁺ (60.5) < Zr⁴⁺ (72) ≈ Hf⁴⁺ (71 pm)',
    unit: 'pm / % Shift',
    keyTakeaway: 'While +1 shell expansion jumps Ti4+ to Zr4+ by ~19%, crossing 14 poorly shielding 4f orbitals leaves Hf4+ slightly smaller than Zr4+!',
  },
  {
    id: 'test-20',
    title: 'Mischmetall Pyrophoric Composition & Alloys Quick Verification',
    module: 'Applications of d- and f-Block',
    given: String.raw`100\,\mathrm{g}\text{ Mischmetall standard alloy}; \qquad \text{Coins/Tools: Brass, Bronze, German Silver}`,
    formula: String.raw`\text{Mischmetall} \approx 95\text{ g }\mathrm{Ln}\;(\mathrm{Ce, La, Nd}) + 5\text{ g }\mathrm{Fe} + \text{traces}`,
    calculation: String.raw`m_{\mathrm{Ln}} \approx 95\,\mathrm{g},\;\; m_{\mathrm{Fe}} \approx 5\,\mathrm{g}; \qquad m_{\mathrm{Ag}}(\text{German Silver}) = 0.00\,\mathrm{g}\;(\mathrm{Cu 60\% + Zn 20\% + Ni 20\%})`,
    result: '95 g Ln + 5 g Fe | 0 g Ag in German Silver',
    unit: 'g / Composition',
    keyTakeaway: 'Mischmetall is predominantly rare-earth lanthanoids (~95%) paired with ~5% Fe, while German Silver contains strictly Cu, Zn, and Ni.',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Group 12 Zn Cd Hg',
  'ns before d',
  'Exchange Energy',
  'Pd 4d10 5s0',
  'W 5d4 6s2',
  'Mn & Zn Dips',
  'Zr ≈ Hf',
  'Cu +0.34 V',
  'Cr2+ vs Mn3+',
  'Cu2I2 + I2',
  'Mn2O7 vs MnF4',
  'Spin-Only mu',
  'LMCT MnO4-',
  'Interstitial Conductive',
  'German Silver 0% Ag',
  'Chromate Dichromate pH',
  'CrO5 +6',
  'Chromyl Chloride',
  'K2MnO4 Green 1.73 BM',
  'KMnO4 Acid Neutral Base',
  'No HCl KMnO4',
  'I- to IO3-',
  'FeC2O4 n=3',
  'Gd 4f7 5d1',
  'Ce4+ vs Eu2+',
  'La(OH)3 > Lu(OH)3',
  'Gd3+ L=0 7.94 BM',
  'Th 6d2 7s2',
  'Lr 7p1',
  'Ziegler-Natta',
];
