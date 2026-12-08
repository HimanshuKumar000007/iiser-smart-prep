// =======================================================================
// IISER SmartPrep — Chapter 27: Nuclei
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 13 • IISER IAT 2026 Official Syllabus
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
    "id": "mod-1",
    "number": 1,
    "title": "Atomic Masses & Composition of Nucleus",
    "shortTitle": "Masses & Composition",
    "cardCount": 16,
    "icon": "Atom",
    "accent": "amber"
  },
  {
    "id": "mod-2",
    "number": 2,
    "title": "Size of the Nucleus",
    "shortTitle": "Nuclear Size & Density",
    "cardCount": 12,
    "icon": "Maximize2",
    "accent": "cyan"
  },
  {
    "id": "mod-3",
    "number": 3,
    "title": "Mass\u2013Energy & Nuclear Binding Energy",
    "shortTitle": "Binding Energy",
    "cardCount": 22,
    "icon": "Zap",
    "accent": "rose"
  },
  {
    "id": "mod-4",
    "number": 4,
    "title": "Nuclear Force",
    "shortTitle": "Nuclear Force",
    "cardCount": 12,
    "icon": "ShieldAlert",
    "accent": "purple"
  },
  {
    "id": "mod-5",
    "number": 5,
    "title": "Radioactivity",
    "shortTitle": "Radioactivity",
    "cardCount": 26,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "mod-6",
    "number": 6,
    "title": "Nuclear Energy: Fission & Fusion",
    "shortTitle": "Nuclear Energy",
    "cardCount": 18,
    "icon": "Sparkles",
    "accent": "amber"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "ch27-mod1-01",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Composition",
    "title": "Nucleon Conservation & Mass Number Relation",
    "latex": "A = Z + N",
    "description": "Fundamental composition equation stating that the total nucleon number (mass number A) equals the sum of the proton number (atomic number Z) and the neutron number N.",
    "variables": [
      {
        "symbol": "A",
        "meaning": "Mass number (total nucleon count)",
        "unit": "dimensionless (integer)"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number (proton count)",
        "unit": "dimensionless (integer)"
      },
      {
        "symbol": "N",
        "meaning": "Neutron number",
        "unit": "dimensionless (integer)"
      }
    ],
    "validity": [
      "Exact integer relation for all physical nuclei",
      "Applies strictly to bound and unbound nuclear systems",
      "N = 0 exclusively for protium (1H-1)"
    ],
    "examApplication": "Used in balancing all nuclear transmutation equations, radioactive decay alpha/beta sequences, and neutron balance in fission chains.",
    "iiserTips": "Mass number A is strictly an integer counting nucleons; it is NEVER identical to the measured physical atomic mass in unified atomic mass units (u).",
    "commonTrap": "Confusing mass number A with the fractional atomic weight of an element (which averages across natural isotopic abundances).",
    "crossRefs": [
      "ch27-mod1-02",
      "ch27-mod1-03",
      "ch27-mod2-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-02",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Composition",
    "title": "Neutron Number Calculation",
    "latex": "N = A - Z",
    "description": "Calculates the number of uncharged neutrons contained in a nucleus from its mass number and atomic number.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Number of neutrons",
        "unit": "dimensionless"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for all chemical elements",
      "For stable light nuclei (A <= 40), N \u2248 Z (N/Z \u2248 1)",
      "For stable heavy nuclei (e.g. 208Pb), neutron excess requires N/Z \u2248 1.5 to dilute proton Coulomb repulsion"
    ],
    "examApplication": "Quick calculation of neutron-to-proton ratio (N/Z) to predict beta-minus (neutron-rich) or beta-plus/electron capture (proton-rich) decay modes.",
    "iiserTips": "Protium (1H-1) is the ONLY stable nuclide with N = 0. All other elements have N >= 1.",
    "commonTrap": "Assuming N = Z for all nuclei. Only light nuclei have N \u2248 Z; heavy nuclei require substantially more neutrons.",
    "crossRefs": [
      "ch27-mod1-01",
      "ch27-mod5-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-03",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Notation",
    "title": "Standard IUPAC Nuclear Notation",
    "latex": "{}^{A}_{Z}\\mathrm{X}_{N}",
    "description": "Standard notation for an individual nuclear species (nuclide), where X is the chemical symbol, A is mass number (top-left), Z is atomic number (bottom-left), and N is neutron number (bottom-right, often implicit).",
    "variables": [
      {
        "symbol": "\\mathrm{X}",
        "meaning": "Chemical element symbol",
        "unit": "text"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (protons + neutrons)",
        "unit": "integer"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number (protons)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Chemical symbol X is uniquely determined by Z",
      "A >= Z always for ordinary nuclei (A = Z = 1 for 1H)"
    ],
    "examApplication": "Used in interpreting decay schemes, e.g., 238_92 U -> 234_90 Th + 4_2 He.",
    "iiserTips": "In IISER IAT, questions often omit Z because the element symbol defines Z via the periodic table. Always verify Z from the periodic position.",
    "commonTrap": "Flipping A and Z (writing Z on top and A on bottom). A is always the larger number on top.",
    "crossRefs": [
      "ch27-mod1-01",
      "ch27-mod5-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-04",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Composition",
    "title": "Nuclear Net Electric Charge",
    "latex": "Q_{\\mathrm{nucleus}} = +Z e",
    "description": "The net positive electrostatic charge carried exclusively by the protons inside the nucleus, since neutrons have zero net electric charge.",
    "variables": [
      {
        "symbol": "Q_{\\mathrm{nucleus}}",
        "meaning": "Total nuclear charge",
        "unit": "C (Coulombs)"
      },
      {
        "symbol": "Z",
        "meaning": "Proton count (atomic number)",
        "unit": "dimensionless"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602176634 \u00d7 10^-19 C)",
        "unit": "C"
      }
    ],
    "validity": [
      "Proton charge q_p = +e exactly",
      "Neutron net charge q_n = 0",
      "Independent of electron orbital configuration or ionization state"
    ],
    "examApplication": "Directly sets the Coulomb potential barrier V_C = ke * Z1 * Z2 * e^2 / r encountered in alpha decay and fusion.",
    "iiserTips": "An ion's net charge is (Z - N_e)e, but the nuclear charge itself is always strictly +Ze.",
    "commonTrap": "Confusing the net charge of an ionized atom with the charge of its nucleus.",
    "crossRefs": [
      "ch27-mod1-05",
      "ch27-mod6-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod1-05",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Atomic vs Nuclear",
    "title": "Neutral Atom vs Ion Electron Count",
    "latex": "N_e = Z - q",
    "description": "Relation between the number of bound orbital electrons N_e, atomic number Z, and the ionic charge state q (in units of elementary charge e).",
    "variables": [
      {
        "symbol": "N_e",
        "meaning": "Number of bound electrons",
        "unit": "integer"
      },
      {
        "symbol": "Z",
        "meaning": "Nuclear proton count",
        "unit": "integer"
      },
      {
        "symbol": "q",
        "meaning": "Net charge state (q = 0 for neutral atom)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Neutral isolated atom: q = 0 => N_e = Z",
      "Cation (positive ion): q > 0 => N_e = Z - q",
      "Anion (negative ion): q < 0 => N_e = Z + |q|"
    ],
    "examApplication": "Essential when calculating total atomic masses versus bare nuclear masses in mass spectrometry.",
    "iiserTips": "Nuclear reactions concern changes in Z and A of the nucleus; electronic rearrangements follow on a slower timescale (~10^-14 s).",
    "commonTrap": "Assuming ionization changes the nuclear mass number A. Ionization only strips outer electrons.",
    "crossRefs": [
      "ch27-mod1-04",
      "ch27-mod1-10"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod1-06",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclide Classification",
    "title": "Isotopes Condition",
    "latex": "Z_1 = Z_2, \\quad N_1 \\neq N_2, \\quad A_1 \\neq A_2",
    "description": "Nuclides possessing identical atomic number Z (same number of protons and identical chemical identity) but differing neutron numbers N and mass numbers A.",
    "variables": [
      {
        "symbol": "Z",
        "meaning": "Atomic number (identical)",
        "unit": "integer"
      },
      {
        "symbol": "N",
        "meaning": "Neutron number (different)",
        "unit": "integer"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (different)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Identical chemical properties due to same electron structure",
      "Differ in nuclear stability, spin, magnetic dipole moment, and radioactive decay modes"
    ],
    "examApplication": "Hydrogen isotopes: 1H (Protium), 2H (Deuterium, D), 3H (Tritium, T). Carbon isotopes: 12C (stable), 14C (beta emitter).",
    "iiserTips": "Isotopes occupy the EXACT same place in the periodic table (iso = same, topos = place).",
    "commonTrap": "Assuming isotopes have the same physical nuclear density. Nuclear density is constant, but their nuclear radii scale as A^(1/3).",
    "crossRefs": [
      "ch27-mod1-07",
      "ch27-mod1-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-07",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclide Classification",
    "title": "Isobars Condition",
    "latex": "A_1 = A_2, \\quad Z_1 \\neq Z_2, \\quad N_1 \\neq N_2",
    "description": "Nuclides having the same total mass number A (same total count of nucleons) but differing atomic numbers Z and differing neutron numbers N.",
    "variables": [
      {
        "symbol": "A",
        "meaning": "Total nucleon number (identical)",
        "unit": "integer"
      },
      {
        "symbol": "Z",
        "meaning": "Proton number (different)",
        "unit": "integer"
      },
      {
        "symbol": "N",
        "meaning": "Neutron number (different)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Belong to completely different chemical elements",
      "Exhibit nearly identical nuclear volume and radius under R = r0 * A^(1/3)"
    ],
    "examApplication": "Beta decay parent and daughter are ALWAYS isobars (e.g., 14_6 C -> 14_7 N + e- + nu_bar; 40_19 K and 40_20 Ca).",
    "iiserTips": "Isobars have identical nuclear radii R = r0 * A^(1/3) because A is identical.",
    "commonTrap": "Assuming isobars have identical masses. Their physical masses differ slightly due to differing binding energies, driving beta decay.",
    "crossRefs": [
      "ch27-mod1-06",
      "ch27-mod5-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-08",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclide Classification",
    "title": "Isotones Condition",
    "latex": "N_1 = N_2 \\implies A_1 - Z_1 = A_2 - Z_2",
    "description": "Nuclides containing the exact same number of neutrons N, but differing in proton number Z and differing in total mass number A.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Neutron number (identical: A - Z)",
        "unit": "integer"
      },
      {
        "symbol": "Z",
        "meaning": "Proton number (different)",
        "unit": "integer"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (different)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Different elements and different mass numbers",
      "Share similar neutron separation energy systematics"
    ],
    "examApplication": "Classic IAT example: 14_6 C and 16_8 O both have N = 8 neutrons (14-6 = 8, 16-8 = 8). 3_1 H and 4_2 He both have N = 2.",
    "iiserTips": "Memory key: IsotoNes has an 'N' for same Neutron count. IsotoPes has a 'P' for same Proton count. IsoBars has an 'A' for same mass number A.",
    "commonTrap": "Mixing up isotones with isobars in rapid multiple-choice questions.",
    "crossRefs": [
      "ch27-mod1-06",
      "ch27-mod1-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-09",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Atomic Mass Scale",
    "title": "Unified Atomic Mass Unit Definition",
    "latex": "1\\ \\mathrm{u} = \\frac{1}{12} M\\left({}^{12}_{6}\\mathrm{C}\\right) \\approx 1.66053907 \\times 10^{-27}\\ \\mathrm{kg}",
    "description": "Standard unit of mass defined as exactly 1/12th of the mass of an unbound, neutral carbon-12 atom in its ground nuclear and electronic state.",
    "variables": [
      {
        "symbol": "1\\ \\mathrm{u}",
        "meaning": "Unified atomic mass unit (Dalton, Da)",
        "unit": "kg"
      },
      {
        "symbol": "M({}^{12}\\mathrm{C})",
        "meaning": "Mass of neutral carbon-12 atom (exactly 12 u)",
        "unit": "u or kg"
      }
    ],
    "validity": [
      "Defined with respect to NEUTRAL 12C atom (including 6 bound electrons)",
      "1 u = 1 / (N_A * 1000) kg = 1.66053906660 \u00d7 10^-27 kg"
    ],
    "examApplication": "Standard baseline for all mass defect, Q-value, and binding energy calculations in nuclear physics.",
    "iiserTips": "12C is defined to have atomic mass EXACTLY 12.000000 u. No other nuclide has an exact integer atomic mass in u.",
    "commonTrap": "Believing 1 u is defined using a bare carbon-12 nucleus. It is defined using the NEUTRAL atom.",
    "crossRefs": [
      "ch27-mod1-10",
      "ch27-mod3-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-10",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Atomic vs Nuclear",
    "title": "Neutral Atomic Mass vs Bare Nuclear Mass",
    "latex": "M_{\\mathrm{atom}}(A, Z) \\approx M_{\\mathrm{nucleus}}(A, Z) + Z m_e",
    "description": "Relation connecting measured neutral atomic mass to the bare nuclear mass by subtracting the rest masses of the Z bound atomic electrons, neglecting the small electron binding energy.",
    "variables": [
      {
        "symbol": "M_{\\mathrm{atom}}",
        "meaning": "Mass of neutral atom",
        "unit": "u or kg"
      },
      {
        "symbol": "M_{\\mathrm{nucleus}}",
        "meaning": "Mass of bare nucleus",
        "unit": "u or kg"
      },
      {
        "symbol": "Z m_e",
        "meaning": "Mass of Z atomic electrons",
        "unit": "u or kg"
      }
    ],
    "validity": [
      "Neglects total electron binding energy E_b,elec ~ 13.6 * Z^(7/3) eV << MeV nuclear binding energies",
      "Exact form: M_atom * c^2 = M_nucleus * c^2 + Z * m_e * c^2 - E_b,elec"
    ],
    "examApplication": "Ensures proper cancellation of electron masses when calculating mass defects and Q-values using tabulated atomic masses.",
    "iiserTips": "Tabulated masses in standard nuclear data tables (AME, NCERT) are ALWAYS neutral atomic masses M_atom, never bare nuclear masses.",
    "commonTrap": "Subtracting bare proton mass from neutral atomic mass without accounting for the Z electrons.",
    "crossRefs": [
      "ch27-mod1-09",
      "ch27-mod3-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-11",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Subatomic Particles",
    "title": "Free Proton vs Neutral Hydrogen Mass",
    "latex": "m_{\\mathrm{H}} = m_p + m_e - \\frac{13.6\\ \\mathrm{eV}}{c^2} \\approx m_p + m_e",
    "description": "Mass of the neutral hydrogen-1 atom (protium), equal to a bare proton plus an electron minus the 13.6 eV electronic ground state binding energy.",
    "variables": [
      {
        "symbol": "m_{\\mathrm{H}}",
        "meaning": "Neutral 1H atom mass (1.007825 u)",
        "unit": "u"
      },
      {
        "symbol": "m_p",
        "meaning": "Bare proton rest mass (1.007276 u)",
        "unit": "u"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass (0.00054858 u)",
        "unit": "u"
      }
    ],
    "validity": [
      "m_H > m_p always by approximately m_e \u2248 0.000549 u",
      "Electronic binding energy (13.6 eV / c^2 \u2248 1.46 \u00d7 10^-8 u) is negligible in standard 6-digit calculations"
    ],
    "examApplication": "Substituting Z*m_H into the atomic mass defect formula automatically accounts for the Z electrons in M_atom.",
    "iiserTips": "In binding energy formulas with neutral atomic mass M_atom, always use m_H = 1.007825 u, NOT m_p = 1.007276 u.",
    "commonTrap": "Using m_p instead of m_H when calculating binding energy from neutral atomic masses, resulting in a systemic error of Z*m_e.",
    "crossRefs": [
      "ch27-mod1-10",
      "ch27-mod3-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-12",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Subatomic Particles",
    "title": "Neutron-Proton Mass Asymmetry",
    "latex": "m_n - m_p = 1.29333\\ \\mathrm{MeV}/c^2 \\approx 0.001388\\ \\mathrm{u}",
    "description": "The fundamental mass difference between a free neutron (1.008665 u) and a bare proton (1.007276 u), which enables free neutron beta decay.",
    "variables": [
      {
        "symbol": "m_n",
        "meaning": "Free neutron rest mass (1.008665 u = 939.565 MeV/c^2)",
        "unit": "u or MeV/c^2"
      },
      {
        "symbol": "m_p",
        "meaning": "Bare proton rest mass (1.007276 u = 938.272 MeV/c^2)",
        "unit": "u or MeV/c^2"
      }
    ],
    "validity": [
      "m_n > m_p + m_e (939.565 > 938.272 + 0.511 = 938.783 MeV/c^2)",
      "Allows spontaneous free neutron beta decay: n -> p + e- + nu_bar with Q = 0.782 MeV"
    ],
    "examApplication": "Explains why an isolated free neutron is unstable (half-life \u2248 10.2 minutes) while a free proton is stable (lifetime > 10^34 years).",
    "iiserTips": "Inside a stable nucleus, bound neutrons can be permanently stable because the nuclear binding energy overcomes the mass difference.",
    "commonTrap": "Assuming neutrons and protons have identical masses. The neutron is heavier by ~2.53 electron masses.",
    "crossRefs": [
      "ch27-mod5-04",
      "ch27-mod6-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-13",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Atomic Masses",
    "title": "Mass Defect of Single Nucleon (Non-Zero for Bound States)",
    "latex": "M_{\\mathrm{atom}} \\neq A \\times 1\\ \\mathrm{u}",
    "description": "Fundamental inequality demonstrating that a nuclide's actual mass is never strictly equal to mass number A times 1 u (except 12C by definition), due to nuclear binding energy.",
    "variables": [
      {
        "symbol": "M_{\\mathrm{atom}}",
        "meaning": "Actual physical atomic mass",
        "unit": "u"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (nucleon count)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Holds for all nuclides except 12C where M = 12.000000 u by definition",
      "M < A for middle-mass nuclei due to strong binding energy per nucleon"
    ],
    "examApplication": "Conceptual test questions asking whether nuclear mass is an additive linear function of nucleon count.",
    "iiserTips": "Mass is NOT conserved in nuclear reactions; total mass-energy (rest mass + kinetic + radiation) is conserved.",
    "commonTrap": "Using integer A as the mass in mass defect calculations, which yields zero mass defect.",
    "crossRefs": [
      "ch27-mod1-09",
      "ch27-mod3-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod1-14",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Atomic Mass Scale",
    "title": "Abundance-Weighted Average Atomic Mass",
    "latex": "\\overline{M} = \\sum_{i} x_i M_i = x_1 M_1 + x_2 M_2 + \\dots + x_n M_n",
    "description": "The average atomic mass of a naturally occurring chemical element composed of multiple stable isotopes, weighted by their fractional isotopic abundances x_i.",
    "variables": [
      {
        "symbol": "\\overline{M}",
        "meaning": "Average atomic mass of natural element",
        "unit": "u"
      },
      {
        "symbol": "x_i",
        "meaning": "Fractional abundance of i-th isotope (sum of x_i = 1)",
        "unit": "dimensionless"
      },
      {
        "symbol": "M_i",
        "meaning": "Atomic mass of i-th isotope",
        "unit": "u"
      }
    ],
    "validity": [
      "Sum of fractional abundances sum(x_i) = 1.0 (or 100%)",
      "Applies to macroscopic natural samples, NOT single nuclei"
    ],
    "examApplication": "Chlorine example: 75.77% 35Cl (34.97 u) + 24.23% 37Cl (36.97 u) yields average mass 35.45 u.",
    "iiserTips": "Never use the abundance-weighted mass M_bar when calculating the binding energy of a specific isotope. Use the specific isotope's mass M_i.",
    "commonTrap": "Using 35.45 u to calculate binding energy of 35Cl instead of 34.97 u.",
    "crossRefs": [
      "ch27-mod1-06",
      "ch27-mod3-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod1-15",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Composition",
    "title": "Nuclear Spin Angular Momentum",
    "latex": "I = \\hbar \\sqrt{j(j+1)}, \\quad I_z = m_j \\hbar",
    "description": "Total intrinsic nuclear spin angular momentum resulting from the vector sum of individual nucleon orbital angular momenta and intrinsic spins.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Total nuclear angular momentum",
        "unit": "J*s"
      },
      {
        "symbol": "j",
        "meaning": "Nuclear spin quantum number (integer or half-integer)",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\hbar",
        "meaning": "Reduced Planck constant (h / 2pi)",
        "unit": "J*s"
      }
    ],
    "validity": [
      "Even-Even nuclei (even Z, even N): ground state spin j = 0 always",
      "Odd-A nuclei: half-integer spin j = 1/2, 3/2, 5/2, ...",
      "Odd-Odd nuclei: integer spin j = 1, 2, 3, ..."
    ],
    "examApplication": "Basis for Nuclear Magnetic Resonance (NMR) and MRI; only nuclei with non-zero spin (j > 0, e.g. 1H, 13C, 31P) exhibit NMR signals.",
    "iiserTips": "Every even-Z, even-N ground-state nucleus (e.g. 4He, 12C, 16O) has net nuclear spin j = 0 and zero magnetic dipole moment.",
    "commonTrap": "Assuming all nuclei respond to NMR radiofrequency fields; even-even nuclei have j = 0 and are completely NMR-inactive.",
    "crossRefs": [
      "ch27-mod1-01",
      "ch27-mod4-01"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod1-16",
    "chapterId": 27,
    "moduleId": 1,
    "category": "Nuclear Composition",
    "title": "Nuclear Magnetic Dipole Moment & Nuclear Magneton",
    "latex": "\\mu_N = \\frac{e \\hbar}{2 m_p} \\approx 5.050783746 \\times 10^{-27}\\ \\mathrm{J/T}",
    "description": "The nuclear magneton mu_N, the natural scale unit for nuclear magnetic dipole moments, defined analogously to the Bohr magneton but using the proton mass.",
    "variables": [
      {
        "symbol": "\\mu_N",
        "meaning": "Nuclear magneton",
        "unit": "J/T or A*m^2"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "m_p",
        "meaning": "Proton mass",
        "unit": "kg"
      },
      {
        "symbol": "\\hbar",
        "meaning": "Reduced Planck constant",
        "unit": "J*s"
      }
    ],
    "validity": [
      "Since m_p \u2248 1836 m_e, mu_N is ~1836 times smaller than Bohr magneton mu_B",
      "mu_N \u2248 mu_B / 1836"
    ],
    "examApplication": "Explains why nuclear magnetic hyperfine splitting in atomic spectra is ~1000 times smaller than fine structure.",
    "iiserTips": "Proton has mu_p = +2.793 mu_N (anomalous moment due to quark substructure). Neutron has mu_n = -1.913 mu_N (proves it has internal charge distribution despite q_n = 0).",
    "commonTrap": "Confusing nuclear magneton mu_N (proton mass in denominator) with Bohr magneton mu_B (electron mass in denominator).",
    "crossRefs": [
      "ch27-mod1-04",
      "ch27-mod1-15"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-01",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Radius",
    "title": "Empirical Nuclear Radius Law",
    "latex": "R = r_0 A^{1/3}",
    "description": "Fundamental empirical formula establishing that the effective radius of an atomic nucleus scales directly as the cube root of its mass number A.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Effective nuclear radius",
        "unit": "m or fm"
      },
      {
        "symbol": "r_0",
        "meaning": "Empirical nuclear radius constant (~1.2 fm)",
        "unit": "m or fm"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (total nucleon count)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Standard school value: r_0 \u2248 1.2 fm (1.2 \u00d7 10^-15 m)",
      "Charge distribution radius (electron scattering): r_0 \u2248 1.2 fm",
      "Nuclear force radius (nucleon scattering): r_0 \u2248 1.4 fm",
      "Applies to roughly spherical nuclei across A >= 12"
    ],
    "examApplication": "Calculate radius for any nuclide: A=27 -> R = 1.2 * 3 = 3.6 fm; A=64 -> R = 1.2 * 4 = 4.8 fm; A=125 -> R = 1.2 * 5 = 6.0 fm; A=216 -> R = 1.2 * 6 = 7.2 fm.",
    "iiserTips": "Perfect cubes appear constantly in IAT exam problems: A = 8 (2^3), 27 (3^3), 64 (4^3), 125 (5^3), 216 (6^3). Memorize these cube roots.",
    "commonTrap": "Assuming nuclear radius scales linearly with mass number A (R \u221d A). R scales with A^(1/3).",
    "crossRefs": [
      "ch27-mod2-02",
      "ch27-mod2-03",
      "ch27-mod2-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-02",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Radius",
    "title": "Nuclear Radius Ratio Formula",
    "latex": "\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}",
    "description": "Ratio of the radii of two different atomic nuclei, depending strictly on the cube root of the ratio of their mass numbers.",
    "variables": [
      {
        "symbol": "R_1, R_2",
        "meaning": "Radii of nuclei 1 and 2",
        "unit": "m or fm"
      },
      {
        "symbol": "A_1, A_2",
        "meaning": "Mass numbers of nuclei 1 and 2",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for any two spherical nuclei regardless of atomic numbers Z1 and Z2",
      "Assumes the same constant r0 applies to both species"
    ],
    "examApplication": "Fast comparison: If A1 = 64 and A2 = 8, R1 / R2 = (64/8)^(1/3) = 8^(1/3) = 2. The radius doubles when mass number increases by 8\u00d7.",
    "iiserTips": "Notice that Z does NOT appear in the radius ratio; radius depends strictly on total nucleon number A.",
    "commonTrap": "Squaring or cubing the ratio incorrectly. Remember: R1/R2 = (A1/A2)^(1/3).",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-03",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Volume",
    "title": "Spherical Nuclear Volume Scaling",
    "latex": "V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi r_0^3 A",
    "description": "The volume of an atomic nucleus modeled as an incompressible sphere of radius R = r0 * A^(1/3), showing direct linear proportionality to mass number A.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Nuclear volume",
        "unit": "m^3 or fm^3"
      },
      {
        "symbol": "R",
        "meaning": "Nuclear radius",
        "unit": "m"
      },
      {
        "symbol": "r_0",
        "meaning": "Radius constant (1.2 fm)",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "V \u221d A strictly (volume is directly proportional to nucleon count)",
      "Volume per nucleon v_0 = (4/3)*pi*r0^3 \u2248 7.24 fm^3 is constant"
    ],
    "examApplication": "Proves that nucleons pack together like incompressible close-packed hard spheres, each occupying a fixed volume v_0.",
    "iiserTips": "Because V \u221d A, nuclear volume doubles when A doubles: V2 / V1 = A2 / A1.",
    "commonTrap": "Thinking nuclear volume scales as A^3. Volume scales linearly with A because (A^(1/3))^3 = A.",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-04",
      "ch27-mod2-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-04",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Volume",
    "title": "Nuclear Volume Ratio Relation",
    "latex": "\\frac{V_1}{V_2} = \\left(\\frac{R_1}{R_2}\\right)^3 = \\frac{A_1}{A_2}",
    "description": "Ratio of the volumes of two nuclei, equal to the cube of their radius ratio and directly equal to the ratio of their mass numbers.",
    "variables": [
      {
        "symbol": "V_1, V_2",
        "meaning": "Volumes of nuclei 1 and 2",
        "unit": "m^3"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Radii of nuclei 1 and 2",
        "unit": "m"
      },
      {
        "symbol": "A_1, A_2",
        "meaning": "Mass numbers",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Assumes spherical geometry for both nuclei",
      "Independent of proton-to-neutron ratio"
    ],
    "examApplication": "If an atom has 8 times the radius of another, its volume is 8^3 = 512 times larger and its mass number is 512 times larger.",
    "iiserTips": "Volume ratio V1/V2 is simply A1/A2. No square roots or cube roots required.",
    "commonTrap": "Taking the cube root for volume ratio. Cube root is for RADIUS ratio, not volume ratio.",
    "crossRefs": [
      "ch27-mod2-02",
      "ch27-mod2-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-05",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Mass",
    "title": "Approximate Nuclear Mass",
    "latex": "M_{\\mathrm{nucleus}} \\approx A m_N",
    "description": "Approximate mass of a nucleus containing A nucleons, where m_N is the average mass of a single nucleon (\u2248 1.66 \u00d7 10^-27 kg \u2248 1 u).",
    "variables": [
      {
        "symbol": "M_{\\mathrm{nucleus}}",
        "meaning": "Total nuclear mass",
        "unit": "kg or u"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_N",
        "meaning": "Average nucleon mass (~1.66 \u00d7 10^-27 kg)",
        "unit": "kg"
      }
    ],
    "validity": [
      "Accurate within ~1% for bulk density calculations",
      "Neglects nuclear binding energy mass defect \u0394m (which is < 1% of total mass)"
    ],
    "examApplication": "Used in deriving the mass-independence of nuclear density.",
    "iiserTips": "While accurate enough for density estimation, this approximation CANNOT be used for binding energy or Q-value calculations where the tiny 0.1-1% defect IS the quantity of interest.",
    "commonTrap": "Confusing the bulk mass approximation M \u2248 A * m_N with the exact mass M = Z*m_p + N*m_n - \u0394m.",
    "crossRefs": [
      "ch27-mod2-06",
      "ch27-mod3-03"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-06",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Density",
    "title": "Constant Nuclear Density Law",
    "latex": "\\rho_{\\mathrm{nuc}} = \\frac{M_{\\mathrm{nucleus}}}{V} \\approx \\frac{A m_N}{\\frac{4}{3}\\pi r_0^3 A} = \\frac{3 m_N}{4\\pi r_0^3} \\approx 2.3 \\times 10^{17}\\ \\mathrm{kg/m^3}",
    "description": "Major physical law demonstrating that nuclear density is CONSTANT and INDEPENDENT of mass number A, because nuclear mass and nuclear volume are both directly proportional to A.",
    "variables": [
      {
        "symbol": "\\rho_{\\mathrm{nuc}}",
        "meaning": "Nuclear matter density",
        "unit": "kg/m^3"
      },
      {
        "symbol": "m_N",
        "meaning": "Average nucleon mass (1.66 \u00d7 10^-27 kg)",
        "unit": "kg"
      },
      {
        "symbol": "r_0",
        "meaning": "Radius constant (1.2 \u00d7 10^-15 m)",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (cancels out algebraically!)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Independent of A: rho_nuc(12C) \u2248 rho_nuc(56Fe) \u2248 rho_nuc(238U)",
      "Value with r_0 = 1.2 fm: rho \u2248 2.29 \u00d7 10^17 kg/m^3",
      "Value with r_0 = 1.4 fm: rho \u2248 1.44 \u00d7 10^17 kg/m^3"
    ],
    "examApplication": "High-yield conceptual question: What is the ratio of nuclear density of 56Fe to 238U? Answer: Exactly 1:1.",
    "iiserTips": "Nuclear density is colossal: ~2.3 \u00d7 10^14 g/cm^3. A single teaspoon (5 cm^3) of pure nuclear matter has a mass of ~1.15 billion tonnes! Neutron stars share this density.",
    "commonTrap": "Assuming heavier nuclei have higher density because they contain more nucleons. Since volume grows proportionally with A, density remains constant.",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-07",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Geometry",
    "title": "Nuclear Surface Area Scaling",
    "latex": "S = 4\\pi R^2 = 4\\pi r_0^2 A^{2/3}",
    "description": "Surface area of an atomic nucleus modeled as a sphere, showing scaling proportional to A^(2/3).",
    "variables": [
      {
        "symbol": "S",
        "meaning": "Nuclear surface area",
        "unit": "m^2 or fm^2"
      },
      {
        "symbol": "r_0",
        "meaning": "Radius constant (1.2 fm)",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "S \u221d A^(2/3)",
      "Surface area per nucleon S / A \u221d A^(-1/3) decreases with increasing mass"
    ],
    "examApplication": "Key term in the Bethe-Weizs\u00e4cker Semi-Empirical Mass Formula (surface energy term: -a_s * A^(2/3)).",
    "iiserTips": "Nucleons on the nuclear surface have fewer neighboring nucleons, reducing their binding energy. This surface tension effect penalizes light nuclei.",
    "commonTrap": "Assuming surface area scales as A^(1/3). Radius scales as A^(1/3); area scales as (A^(1/3))^2 = A^(2/3).",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod3-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-08",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Geometry",
    "title": "Nuclear Diameter",
    "latex": "D_{\\mathrm{nucleus}} = 2 R = 2 r_0 A^{1/3}",
    "description": "Total spatial diameter across an atomic nucleus.",
    "variables": [
      {
        "symbol": "D",
        "meaning": "Nuclear diameter",
        "unit": "m or fm"
      },
      {
        "symbol": "r_0",
        "meaning": "Nuclear radius parameter (~1.2 fm)",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "For medium nuclei (A ~ 60), D \u2248 2 * 4.7 fm \u2248 9.4 fm",
      "For uranium (A = 238), D \u2248 2 * 7.4 fm \u2248 14.8 fm \u2248 1.5 \u00d7 10^-14 m"
    ],
    "examApplication": "De Broglie wavelength of a probe particle must be lambda <= D to resolve nuclear structure.",
    "iiserTips": "All atomic nuclei have diameters in the range of 3 fm to 15 fm (10^-15 to 10^-14 m).",
    "commonTrap": "Confusing nuclear diameter with nuclear radius when calculating cross-sections (pi * R^2 vs pi * D^2/4).",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-09",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Atomic vs Nuclear",
    "title": "Nuclear vs Atomic Size Comparison",
    "latex": "\\frac{R_{\\mathrm{atom}}}{R_{\\mathrm{nucleus}}} \\sim \\frac{10^{-10}\\ \\mathrm{m}}{10^{-15}\\ \\mathrm{m}} = 10^5",
    "description": "Order of magnitude ratio comparing atomic radius (~10^-10 m = 1 \u00c5 = 0.1 nm) to nuclear radius (~10^-15 m = 1 fm).",
    "variables": [
      {
        "symbol": "R_{\\mathrm{atom}}",
        "meaning": "Atomic radius (~10^-10 m)",
        "unit": "m"
      },
      {
        "symbol": "R_{\\mathrm{nucleus}}",
        "meaning": "Nuclear radius (~10^-15 m)",
        "unit": "m"
      }
    ],
    "validity": [
      "Linear scale factor is ~10^5 (100,000 times)",
      "Volumetric scale factor: V_atom / V_nucleus = (10^5)^3 = 10^15 (one quadrillion times!)"
    ],
    "examApplication": "Conceptual visualization: If an atom is scaled up to a football stadium (100 m across), the nucleus is a small pea (1 mm) at the center.",
    "iiserTips": "More than 99.999999999999% of an atom's volume is empty space; yet >99.95% of its mass is concentrated in the tiny central nucleus.",
    "commonTrap": "Assuming atomic density equals nuclear density. Atomic density is ~10^3 kg/m^3 (water), while nuclear density is ~10^17 kg/m^3 (10^14 times denser).",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod2-10",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Matter",
    "title": "Nucleon Mean Free Path & Fermi Gas Momentum",
    "latex": "p_F = \\hbar \\left(3\\pi^2 \\frac{A}{2 V}\\right)^{1/3} = \\frac{\\hbar}{r_0} \\left(\\frac{9\\pi}{8}\\right)^{1/3} \\approx 250\\ \\mathrm{MeV}/c",
    "description": "The Fermi momentum p_F of nucleons inside nuclear matter within the degenerate Fermi gas model, showing that nucleons have substantial zero-point kinetic energy (~35 MeV).",
    "variables": [
      {
        "symbol": "p_F",
        "meaning": "Fermi momentum of nucleon",
        "unit": "MeV/c or kg*m/s"
      },
      {
        "symbol": "r_0",
        "meaning": "Radius constant (1.2 fm)",
        "unit": "m"
      },
      {
        "symbol": "\\hbar",
        "meaning": "Reduced Planck constant",
        "unit": "J*s"
      }
    ],
    "validity": [
      "Independent of mass number A in the constant-density approximation",
      "Average kinetic energy per nucleon: <T> = (3/5) * E_F \u2248 20-25 MeV"
    ],
    "examApplication": "Explains why nucleons in a nucleus are in rapid motion despite being strongly bound (Fermi motion).",
    "iiserTips": "Due to the Pauli exclusion principle, nucleons cannot scatter into already occupied low-energy states, giving them a surprisingly long mean free path inside the nucleus.",
    "commonTrap": "Assuming nucleons are statically sitting at rest inside the nucleus like marbles in a bag.",
    "crossRefs": [
      "ch27-mod2-06",
      "ch27-mod4-01"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-11",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Radius",
    "title": "Electron Scattering Nuclear Charge Density (Woods-Saxon)",
    "latex": "\\rho(r) = \\frac{\\rho_0}{1 + e^{(r - R)/a}}",
    "description": "The Woods-Saxon two-parameter Fermi distribution describing the realistic radial charge density of spherical nuclei, featuring a constant interior density rho_0, half-density radius R, and surface diffuseness thickness parameter a.",
    "variables": [
      {
        "symbol": "\\rho(r)",
        "meaning": "Charge density at radial distance r",
        "unit": "C/m^3 or nucleons/fm^3"
      },
      {
        "symbol": "\\rho_0",
        "meaning": "Central core density (~0.16 nucleons/fm^3)",
        "unit": "nucleons/fm^3"
      },
      {
        "symbol": "R",
        "meaning": "Half-density radius (where rho = rho_0 / 2)",
        "unit": "fm"
      },
      {
        "symbol": "a",
        "meaning": "Surface skin diffuseness parameter (~0.55 fm)",
        "unit": "fm"
      }
    ],
    "validity": [
      "Experimental standard from high-energy electron scattering (Hofstadter)",
      "Surface skin thickness t (from 90% to 10% density) is t = a * ln(9) \u2248 4.4 * a \u2248 2.4 fm across all nuclei"
    ],
    "examApplication": "Proves that real nuclei do NOT have sharp knife-edge boundaries; they have a dense core and a diffuse fuzzy surface skin of ~2.4 fm.",
    "iiserTips": "The hard sphere radius R = r0 * A^(1/3) is an idealization of the half-density radius R in this Woods-Saxon distribution.",
    "commonTrap": "Assuming the nuclear surface ends abruptly at r = R. The density drops off smoothly over ~2.4 fm.",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-06"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod2-12",
    "chapterId": 27,
    "moduleId": 2,
    "category": "Nuclear Radius",
    "title": "Electron Probe Kinetic Energy for Nuclear Resolution",
    "latex": "E_e \\approx p c = \\frac{h c}{\\lambda} \\ge \\frac{h c}{2 R}",
    "description": "Minimum relativistic kinetic energy of an electron beam required to probe and resolve internal nuclear structure, where de Broglie wavelength lambda <= 2R.",
    "variables": [
      {
        "symbol": "E_e",
        "meaning": "Electron beam energy",
        "unit": "MeV or J"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Electron de Broglie wavelength",
        "unit": "m or fm"
      },
      {
        "symbol": "R",
        "meaning": "Target nuclear radius",
        "unit": "m or fm"
      },
      {
        "symbol": "h c",
        "meaning": "Planck product (1239.84 MeV*fm)",
        "unit": "MeV*fm"
      }
    ],
    "validity": [
      "Ultra-relativistic regime: E_e >> m_e c^2 (0.511 MeV) => E \u2248 pc",
      "For lambda ~ 1 fm: E_e >= 1240 MeV*fm / 1 fm \u2248 1.2 GeV"
    ],
    "examApplication": "Explains why Hofstadter required high-energy electron accelerators (>100 MeV to 1 GeV) to measure nuclear charge distributions.",
    "iiserTips": "Thermal electrons (eV) probe atomic shells; X-rays (keV) probe inner atomic shells; high-energy electrons (100+ MeV) probe the nucleus.",
    "commonTrap": "Using non-relativistic kinetic energy K = p^2 / 2m for 100+ MeV electrons. Electrons are ultra-relativistic (E \u2248 pc).",
    "crossRefs": [
      "ch27-mod2-01",
      "ch27-mod2-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-01",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Mass-Energy Equivalence",
    "title": "Einstein Mass-Energy Relation",
    "latex": "E = m c^2",
    "description": "Einstein's foundational mass-energy equivalence equation stating that any physical system of rest mass m possesses an intrinsic rest energy E equal to m times the square of the speed of light.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Rest mass energy",
        "unit": "J (Joules) or MeV"
      },
      {
        "symbol": "m",
        "meaning": "Rest mass",
        "unit": "kg or u"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum (299,792,458 m/s)",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Exact universal relation in special relativity",
      "Applies to all matter and radiation",
      "Rest mass is an invariant scalar (m = E0 / c^2)"
    ],
    "examApplication": "Underpins all mass-to-energy conversions in nuclear physics, binding energy calculations, and reaction Q-values.",
    "iiserTips": "Mass is not independently conserved, nor is energy independently conserved. Total relativistic mass-energy is strictly conserved.",
    "commonTrap": "Confusing rest energy E = mc^2 with total relativistic energy E = sqrt(p^2 c^2 + m^2 c^4) for moving particles.",
    "crossRefs": [
      "ch27-mod3-02",
      "ch27-mod3-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-02",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Mass-Energy Conversion",
    "title": "Atomic Mass Energy Equivalent (1 u c\u00b2)",
    "latex": "1\\ \\mathrm{u}\\cdot c^2 = 931.49410372\\ \\mathrm{MeV} \\approx 931.5\\ \\mathrm{MeV}",
    "description": "The exact energy equivalent of one unified atomic mass unit (1 u) expressed in Megaelectronvolts (MeV), derived from CODATA fundamental constants.",
    "variables": [
      {
        "symbol": "1\\ \\mathrm{u}",
        "meaning": "Unified atomic mass unit (1.660539 \u00d7 10^-27 kg)",
        "unit": "kg"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "m/s"
      },
      {
        "symbol": "1\\ \\mathrm{u}\\cdot c^2",
        "meaning": "Energy equivalent",
        "unit": "MeV"
      }
    ],
    "validity": [
      "1 u * c^2 = 1.66053907e-27 kg * (2.99792458e8 m/s)^2 = 1.492418e-10 J",
      "1.492418e-10 J / 1.602176634e-19 J/eV = 9.314941e8 eV = 931.4941 MeV"
    ],
    "examApplication": "Convert any mass defect in u directly into energy in MeV by multiplying by 931.494 (or 931.5 for rapid estimates).",
    "iiserTips": "Do NOT write '1 u = 931.5 MeV'. Mass cannot equal energy. State 'the energy equivalent of 1 u is 931.5 MeV' or '1 u * c^2 = 931.5 MeV'.",
    "commonTrap": "Multiplying by c^2 again after multiplying by 931.5 MeV. The factor 931.5 ALREADY includes the c^2 multiplication.",
    "crossRefs": [
      "ch27-mod3-01",
      "ch27-mod3-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-03",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Mass Defect",
    "title": "Mass Defect Concept",
    "latex": "\\Delta m = \\sum m_{\\mathrm{constituents}} - M_{\\mathrm{bound}} > 0",
    "description": "The difference between the total mass of the individual, separated constituent nucleons and the actual physical mass of the bound nucleus, representing the mass converted into binding energy.",
    "variables": [
      {
        "symbol": "\\Delta m",
        "meaning": "Mass defect",
        "unit": "u or kg"
      },
      {
        "symbol": "\\sum m_{\\mathrm{constituents}}",
        "meaning": "Sum of free individual nucleon masses",
        "unit": "u or kg"
      },
      {
        "symbol": "M_{\\mathrm{bound}}",
        "meaning": "Rest mass of bound nucleus",
        "unit": "u or kg"
      }
    ],
    "validity": [
      "Delta m > 0 for all stable, bound nuclear systems",
      "If Delta m <= 0, the system would spontaneously dissociate into free nucleons"
    ],
    "examApplication": "Fundamental step in calculating nuclear binding energy: B = Delta m * c^2.",
    "iiserTips": "A bound nucleus ALWAYS has less mass than its separated constituents. The 'missing' mass escaped as gamma radiation during nuclear formation.",
    "commonTrap": "Assuming the mass of an atom is the simple sum of its constituent protons, neutrons, and electrons. It is always less by Delta m.",
    "crossRefs": [
      "ch27-mod3-04",
      "ch27-mod3-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-04",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Mass Defect",
    "title": "Mass Defect (Using Bare Nuclear Masses)",
    "latex": "\\Delta m = Z m_p + N m_n - M_{\\mathrm{nucleus}}(A, Z)",
    "description": "Exact definition of mass defect in terms of bare nuclear masses: Z times the bare proton mass plus N times the free neutron mass, minus the rest mass of the bare nucleus.",
    "variables": [
      {
        "symbol": "\\Delta m",
        "meaning": "Nuclear mass defect",
        "unit": "u or kg"
      },
      {
        "symbol": "Z",
        "meaning": "Proton number",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_p",
        "meaning": "Bare proton rest mass (1.00727647 u)",
        "unit": "u"
      },
      {
        "symbol": "N",
        "meaning": "Neutron number (A - Z)",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_n",
        "meaning": "Free neutron rest mass (1.00866492 u)",
        "unit": "u"
      },
      {
        "symbol": "M_{\\mathrm{nucleus}}",
        "meaning": "Mass of bare nucleus (no electrons)",
        "unit": "u"
      }
    ],
    "validity": [
      "Strictly requires BARE proton mass (m_p = 1.007276 u)",
      "Strictly requires BARE nuclear mass (M_nucleus)",
      "Cannot be used directly with tabulated neutral atomic masses"
    ],
    "examApplication": "Used in theoretical nuclear physics when bare nuclear masses are determined from high-precision Penning trap mass spectrometry.",
    "iiserTips": "CRITICAL RULE: If using bare nuclear mass M_nucleus, you MUST pair it with bare proton mass m_p = 1.007276 u.",
    "commonTrap": "Mixing bare proton mass m_p with neutral atomic mass M_atom in this equation, which corrupts the mass defect by Z * m_e (~0.05% error).",
    "crossRefs": [
      "ch27-mod3-05",
      "ch27-mod1-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-05",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Mass Defect",
    "title": "Mass Defect (Using Neutral Atomic Masses)",
    "latex": "\\Delta m \\approx Z m_{\\mathrm{H}} + N m_n - M_{\\mathrm{atom}}(A, Z)",
    "description": "Standard school and textbook formulation of mass defect using tabulated NEUTRAL ATOMIC MASSES, where Z times the neutral hydrogen-1 mass m_H cancels the Z atomic electrons in M_atom.",
    "variables": [
      {
        "symbol": "\\Delta m",
        "meaning": "Mass defect",
        "unit": "u or kg"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_{\\mathrm{H}}",
        "meaning": "Neutral 1H atomic mass (1.00782503 u)",
        "unit": "u"
      },
      {
        "symbol": "N",
        "meaning": "Neutron number (A - Z)",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_n",
        "meaning": "Neutron mass (1.00866492 u)",
        "unit": "u"
      },
      {
        "symbol": "M_{\\mathrm{atom}}",
        "meaning": "Neutral atomic mass of the nuclide",
        "unit": "u"
      }
    ],
    "validity": [
      "Proof of cancellation: Z*m_H - M_atom = Z*(m_p + m_e) - (M_nuc + Z*m_e) = Z*m_p - M_nuc",
      "Neglects small atomic electron binding energy (~eV vs MeV nuclear scale)",
      "Standard equation for all NCERT and IISER IAT exam problems"
    ],
    "examApplication": "Primary practical formula for calculating binding energy from standard periodic tables and exam data sheets.",
    "iiserTips": "Always verify which mass is provided on the exam: if given 1H atomic mass (1.007825 u), use this neutral atomic formula.",
    "commonTrap": "Using m_p (1.007276 u) together with M_atom. You MUST use m_H (1.007825 u) when working with M_atom.",
    "crossRefs": [
      "ch27-mod3-04",
      "ch27-mod3-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-06",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Binding Energy",
    "title": "Total Nuclear Binding Energy",
    "latex": "B = \\Delta m \\cdot c^2 = \\Delta m(\\mathrm{u}) \\times 931.494\\ \\mathrm{MeV}",
    "description": "Total energy required to completely dismantle a nucleus into its separate, non-interacting constituent free protons and neutrons at rest, equal to mass defect times c^2.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Total nuclear binding energy",
        "unit": "MeV or J"
      },
      {
        "symbol": "\\Delta m",
        "meaning": "Mass defect",
        "unit": "u or kg"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "m/s"
      }
    ],
    "validity": [
      "B > 0 for all bound nuclides",
      "Total binding energy increases monotonically with mass number A (except light anomalies)",
      "Heavy nuclei (e.g. 238U) have B ~ 1800 MeV; light nuclei (2H) have B ~ 2.22 MeV"
    ],
    "examApplication": "Calculate total binding energy: B = [Z*m_H + (A-Z)*m_n - M_atom] * 931.5 MeV.",
    "iiserTips": "Total binding energy B tells you how much energy is needed to smash the WHOLE nucleus into free nucleons. It is NOT the stability indicator; B/A is.",
    "commonTrap": "Concluding 238U is more stable than 56Fe because 238U has higher total binding energy (~1800 MeV vs ~492 MeV). Stability is determined by B/A.",
    "crossRefs": [
      "ch27-mod3-05",
      "ch27-mod3-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-07",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Binding Energy per Nucleon",
    "title": "Binding Energy per Nucleon (Specific Binding Energy)",
    "latex": "\\overline{B} = \\frac{B}{A} = \\frac{\\Delta m \\cdot c^2}{A}",
    "description": "The average binding energy holding each individual nucleon within the nucleus, serving as the universal criterion for nuclear stability against fragmentation.",
    "variables": [
      {
        "symbol": "\\overline{B}",
        "meaning": "Binding energy per nucleon",
        "unit": "MeV/nucleon"
      },
      {
        "symbol": "B",
        "meaning": "Total nuclear binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (nucleon count)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Ranges from 1.11 MeV/nucleon (Deuterium) to 8.79 MeV/nucleon (Iron-56)",
      "Nearly constant at ~8.5 MeV/nucleon across 30 <= A <= 170 (saturation plateau)",
      "Decreases to ~7.6 MeV/nucleon for uranium-238"
    ],
    "examApplication": "Any process that transforms nuclei from lower B/A to higher B/A releases energy (exothermic): fusion in light nuclei, fission in heavy nuclei.",
    "iiserTips": "The higher the B/A value, the more tightly bound and stable the nucleus is on average.",
    "commonTrap": "Dividing B by atomic number Z instead of mass number A. All A nucleons (protons and neutrons) share the binding.",
    "crossRefs": [
      "ch27-mod3-06",
      "ch27-mod3-08",
      "ch27-mod3-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-08",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Deuteron (\u00b2H) Binding Energy Benchmark",
    "latex": "B({}^2_1\\mathrm{H}) = [m_{\\mathrm{H}} + m_n - M({}^2_1\\mathrm{H})] c^2 \\approx 2.22457\\ \\mathrm{MeV}",
    "description": "Precise binding energy of the simplest bound composite nucleus, the deuteron (1 proton + 1 neutron), yielding B/A = 1.112 MeV/nucleon.",
    "variables": [
      {
        "symbol": "B({}^2\\mathrm{H})",
        "meaning": "Deuteron binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "m_{\\mathrm{H}}",
        "meaning": "1.007825 u",
        "unit": "u"
      },
      {
        "symbol": "m_n",
        "meaning": "1.008665 u",
        "unit": "u"
      },
      {
        "symbol": "M({}^2\\mathrm{H})",
        "meaning": "2.014102 u",
        "unit": "u"
      }
    ],
    "validity": [
      "Delta m = 1.007825 + 1.008665 - 2.014102 = 0.002388 u",
      "B = 0.002388 u * 931.494 MeV/u = 2.2245 MeV",
      "B/A = 2.2245 / 2 = 1.112 MeV/nucleon"
    ],
    "examApplication": "Deuteron photodisintegration threshold: gamma + 2H -> p + n requires photon energy h*nu >= 2.225 MeV.",
    "iiserTips": "Deuteron has no bound excited states. It exists only in its spin-1 (triplet) ground state.",
    "commonTrap": "Assuming diproton (2He) or dineutron (2n) are bound. Only the neutron-proton pair (deuteron) is bound in nature.",
    "crossRefs": [
      "ch27-mod3-05",
      "ch27-mod3-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-09",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Helium-4 (Alpha Particle) Binding Energy Benchmark",
    "latex": "B({}^4_2\\mathrm{He}) = [2 m_{\\mathrm{H}} + 2 m_n - M({}^4_2\\mathrm{He})] c^2 \\approx 28.2957\\ \\mathrm{MeV}",
    "description": "Exceptionally high binding energy of the doubly-magic helium-4 nucleus (alpha particle), yielding an extraordinarily large B/A = 7.074 MeV/nucleon.",
    "variables": [
      {
        "symbol": "B({}^4\\mathrm{He})",
        "meaning": "Helium-4 binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "M({}^4\\mathrm{He})",
        "meaning": "4.002603 u",
        "unit": "u"
      },
      {
        "symbol": "\\overline{B}",
        "meaning": "B / 4 = 7.0739 MeV/nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377 u",
      "B = 0.030377 u * 931.494 MeV/u = 28.296 MeV",
      "B/A = 28.296 / 4 \u2248 7.074 MeV/nucleon"
    ],
    "examApplication": "Explains why alpha particles are emitted as discrete, pre-formed clusters in alpha decay, and why 4He is the primary ash of stellar fusion.",
    "iiserTips": "Notice the massive jump in B/A from Deuterium (1.11 MeV) to Helium-4 (7.07 MeV). This huge jump drives the exothermic D-T fusion reaction.",
    "commonTrap": "Confusing neutral helium-4 atomic mass (4.002603 u) with bare alpha mass (4.001506 u = 4.002603 - 2*0.000549 u).",
    "crossRefs": [
      "ch27-mod3-08",
      "ch27-mod6-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-10",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Carbon-12 Binding Energy Benchmark",
    "latex": "B({}^{12}_6\\mathrm{C}) = [6 m_{\\mathrm{H}} + 6 m_n - 12.000000] c^2 \\approx 92.1617\\ \\mathrm{MeV}",
    "description": "Binding energy of carbon-12 (exactly 12.000000 u by definition), yielding B/A = 7.680 MeV/nucleon.",
    "variables": [
      {
        "symbol": "B({}^{12}\\mathrm{C})",
        "meaning": "Carbon-12 binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "M({}^{12}\\mathrm{C})",
        "meaning": "12.000000 u (exact by definition)",
        "unit": "u"
      },
      {
        "symbol": "\\overline{B}",
        "meaning": "B / 12 = 7.6801 MeV/nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "Delta m = 6(1.007825) + 6(1.008665) - 12.000000 = 0.098940 u",
      "B = 0.098940 u * 931.494 MeV/u = 92.162 MeV",
      "B/A = 92.162 / 12 = 7.680 MeV/nucleon"
    ],
    "examApplication": "Standard reference test case in IAT physics exams.",
    "iiserTips": "Because 12C is exactly 12 u, its mass defect Delta m is simply 6*m_H + 6*m_n - 12.",
    "commonTrap": "Thinking carbon-12 has zero mass defect because its atomic mass is an exact integer. The mass defect is relative to free nucleons, not 12C itself.",
    "crossRefs": [
      "ch27-mod1-09",
      "ch27-mod3-07"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-11",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Iron-56 Maximum Stability Benchmark",
    "latex": "B({}^{56}_{26}\\mathrm{Fe}) = [26 m_{\\mathrm{H}} + 30 m_n - 55.934936\\ \\mathrm{u}] c^2 \\approx 492.259\\ \\mathrm{MeV}",
    "description": "The benchmark for near-maximal nuclear stability with B/A = 8.7903 MeV/nucleon, representing the pinnacle of the binding energy curve.",
    "variables": [
      {
        "symbol": "B({}^{56}\\mathrm{Fe})",
        "meaning": "Iron-56 total binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "M({}^{56}\\mathrm{Fe})",
        "meaning": "55.934936 u",
        "unit": "u"
      },
      {
        "symbol": "\\overline{B}",
        "meaning": "B / 56 = 8.7903 MeV/nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "Delta m = 26(1.007825) + 30(1.008665) - 55.934936 = 0.528461 u",
      "B = 0.528461 u * 931.494 MeV/u = 492.259 MeV",
      "B/A = 492.259 / 56 \u2248 8.790 MeV/nucleon",
      "Nickel-62 is technically slightly higher (8.794 MeV/nucleon), but 56Fe is the universal NCERT syllabus benchmark"
    ],
    "examApplication": "Nuclear dead-end in stellar nucleosynthesis: once a massive star core fuses into 56Fe, further fusion is endothermic, triggering core collapse and supernova.",
    "iiserTips": "56Fe sits at the top of the curve. Neither fusion nor fission of iron can release energy; both are strictly endothermic.",
    "commonTrap": "Asserting 56Fe is the only peak. 62Ni has B/A = 8.7946 MeV/nucleon (highest of all), with 58Fe at 8.7922 and 56Fe at 8.7903.",
    "crossRefs": [
      "ch27-mod3-07",
      "ch27-mod3-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-12",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Binding Energy Curve",
    "title": "Characteristics of the B/A Curve",
    "latex": "\\overline{B}(A): \\quad 1.1\\ \\mathrm{MeV} \\xrightarrow{\\text{sharp rise}} 8.8\\ \\mathrm{MeV} (A \\sim 56) \\xrightarrow{\\text{slow drop}} 7.6\\ \\mathrm{MeV} (A=238)",
    "description": "Key structural profile of the binding-energy-per-nucleon curve across the entire nuclear landscape, demonstrating short-range nuclear saturation and Coulomb repulsion.",
    "variables": [
      {
        "symbol": "\\overline{B}(A)",
        "meaning": "Binding energy per nucleon curve",
        "unit": "MeV/nucleon"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (1 to 240)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "1. Rapid steep increase for light nuclei (A < 30) with local spikes at 4He, 12C, 16O",
      "2. Broad flat plateau (~8.5 MeV/nucleon) for 30 <= A <= 170 due to nuclear force saturation",
      "3. Slow gradual decline for A > 170 down to ~7.6 MeV for 238U due to proton Coulomb repulsion"
    ],
    "examApplication": "Explains why fusion of light nuclei (A < 30) releases energy, and why fission of heavy nuclei (A > 200) releases energy.",
    "iiserTips": "Both fusion (moving left-to-right towards Fe) and fission (moving right-to-left towards Fe) climb UP the B/A curve to higher binding energy.",
    "commonTrap": "Believing B/A decreases for light nuclei. It rises steeply for light nuclei and drops for heavy nuclei.",
    "crossRefs": [
      "ch27-mod3-07",
      "ch27-mod3-11",
      "ch27-mod6-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-13",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Separation Energies",
    "title": "Neutron Separation Energy (S_n)",
    "latex": "S_n = [M(A-1, Z) + m_n - M(A, Z)] c^2 = B(A, Z) - B(A-1, Z)",
    "description": "Minimum energy required to remove a single neutron from a nucleus (A, Z), leaving the residual nucleus (A-1, Z) in its ground state.",
    "variables": [
      {
        "symbol": "S_n",
        "meaning": "Neutron separation energy",
        "unit": "MeV"
      },
      {
        "symbol": "M(A, Z)",
        "meaning": "Mass of initial nucleus",
        "unit": "u"
      },
      {
        "symbol": "M(A-1, Z)",
        "meaning": "Mass of daughter nucleus lacking one neutron",
        "unit": "u"
      },
      {
        "symbol": "B",
        "meaning": "Total binding energy",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Analogous to first ionization energy in atomic physics",
      "Typically ~6 to 8 MeV for stable middle-mass nuclei",
      "S_n exhibits sharp pairing gaps: higher for even-N nuclei, lower for odd-N nuclei"
    ],
    "examApplication": "Thermal neutron capture: 235U + n_th -> 236U* releases excitation energy equal to S_n(236U) \u2248 6.5 MeV, triggering fission without kinetic threshold.",
    "iiserTips": "S_n is the binding energy of the LAST neutron, whereas B/A is the average binding energy of ALL nucleons.",
    "commonTrap": "Equating single neutron separation energy S_n to average binding energy B/A. S_n varies widely and is not simply B/A.",
    "crossRefs": [
      "ch27-mod3-06",
      "ch27-mod3-14",
      "ch27-mod6-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-14",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Separation Energies",
    "title": "Proton Separation Energy (S_p)",
    "latex": "S_p = [M(A-1, Z-1) + m_{\\mathrm{H}} - M(A, Z)] c^2 = B(A, Z) - B(A-1, Z-1)",
    "description": "Minimum energy required to remove a single proton from a nucleus (A, Z), leaving the residual daughter nucleus (A-1, Z-1) in its ground state.",
    "variables": [
      {
        "symbol": "S_p",
        "meaning": "Proton separation energy",
        "unit": "MeV"
      },
      {
        "symbol": "M(A, Z)",
        "meaning": "Mass of initial neutral atom",
        "unit": "u"
      },
      {
        "symbol": "m_{\\mathrm{H}}",
        "meaning": "Hydrogen-1 neutral atomic mass",
        "unit": "u"
      }
    ],
    "validity": [
      "Calculated using neutral atomic masses (electron counts cancel: Z = (Z-1) + 1)",
      "S_p is typically lower than S_n in proton-rich nuclei due to internal Coulomb repulsion"
    ],
    "examApplication": "Defines the 'proton drip line' where S_p <= 0, beyond which nuclei spontaneously emit protons.",
    "iiserTips": "Because protons feel Coulomb repulsion from all other protons, S_p decreases systematically as Z increases.",
    "commonTrap": "Using bare proton mass m_p with neutral atomic masses M_atom. Use m_H to maintain atomic electron balance.",
    "crossRefs": [
      "ch27-mod3-05",
      "ch27-mod3-13"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-15",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Energetics",
    "title": "Reaction Q-Value from Binding Energy Difference",
    "latex": "Q = B_{\\mathrm{products}} - B_{\\mathrm{reactants}} = \\sum B_f - \\sum B_i",
    "description": "Calculation of nuclear reaction energy release Q as the difference between the total binding energy of the reaction products and that of the reactants.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Reaction energy release (Q-value)",
        "unit": "MeV"
      },
      {
        "symbol": "B_{\\mathrm{products}}",
        "meaning": "Sum of total binding energies of all final products",
        "unit": "MeV"
      },
      {
        "symbol": "B_{\\mathrm{reactants}}",
        "meaning": "Sum of total binding energies of all initial reactants",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Valid for all nuclear transmutations, decays, fission, and fusion",
      "Q > 0 (Exothermic) if B_products > B_reactants (products are more tightly bound)",
      "Q < 0 (Endothermic) if B_products < B_reactants"
    ],
    "examApplication": "Fast way to compute Q when given B/A of reactants and products: Q = A_f * (B/A)_f - A_i * (B/A)_i.",
    "iiserTips": "Notice the reversed order! In terms of masses: Q = (M_i - M_f)*c^2. In terms of binding energies: Q = B_f - B_i.",
    "commonTrap": "Writing Q = B_reactants - B_products. More binding energy in products means energy is RELEASED, so Q = B_products - B_reactants.",
    "crossRefs": [
      "ch27-mod3-06",
      "ch27-mod6-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-16",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Models",
    "title": "Semi-Empirical Mass Formula (Bethe-Weizs\u00e4cker)",
    "latex": "B(A, Z) = a_v A - a_s A^{2/3} - a_c \\frac{Z(Z-1)}{A^{1/3}} - a_a \\frac{(A - 2Z)^2}{A} + \\delta(A, Z)",
    "description": "The liquid-drop model parameterization of nuclear binding energy, combining five physical terms: volume energy (+a_v A), surface energy (-a_s A^2/3), Coulomb repulsion (-a_c Z(Z-1)/A^1/3), asymmetry energy (-a_a (A-2Z)^2/A), and pairing energy delta.",
    "variables": [
      {
        "symbol": "a_v",
        "meaning": "Volume coefficient (~15.8 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "a_s",
        "meaning": "Surface coefficient (~18.3 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "a_c",
        "meaning": "Coulomb coefficient (~0.71 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "a_a",
        "meaning": "Asymmetry coefficient (~23.2 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "\\delta",
        "meaning": "Pairing term (+a_p/A^1/2 for e-e, 0 for odd-A, -a_p/A^1/2 for o-o)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Volume term: reflects nuclear force saturation (B \u221d A)",
      "Surface term: reflects deficit of bonds for surface nucleons (\u221d R^2 \u221d A^2/3)",
      "Coulomb term: electrostatic repulsion among Z protons (\u221d Z^2 / R \u221d Z^2 / A^1/3)",
      "Asymmetry term: Pauli exclusion penalty for N != Z"
    ],
    "examApplication": "Explains the physical origin of each term in the binding energy curve.",
    "iiserTips": "Dividing by A gives B/A = a_v - a_s/A^(1/3) - a_c Z^2/A^(4/3) - a_a ((A-2Z)/A)^2: at small A, surface term lowers B/A; at large A, Coulomb term lowers B/A.",
    "commonTrap": "Thinking the volume term alone explains the curve. The drop at light A is from surface area; the drop at heavy A is from Coulomb repulsion.",
    "crossRefs": [
      "ch27-mod3-07",
      "ch27-mod3-12"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-17",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Nuclear Pairing Energy Term",
    "latex": "\\delta(A, Z) = \\begin{cases} +a_p A^{-1/2} & (\\text{even } Z, \\text{even } N) \\\\ 0 & (\\text{odd } A) \\\\ -a_p A^{-1/2} & (\\text{odd } Z, \\text{odd } N) \\end{cases}",
    "description": "Quantum mechanical pairing bonus where nucleons of identical type form spin-zero pairs (Cooper-like pairing), providing extra binding stability to even-even nuclei.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Pairing energy contribution",
        "unit": "MeV"
      },
      {
        "symbol": "a_p",
        "meaning": "Pairing parameter (~11.2 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Even-Even nuclei: most stable (160+ stable isotopes in nature, e.g. 4He, 12C, 16O, 56Fe)",
      "Odd-A nuclei: intermediate stability (~100 stable isotopes)",
      "Odd-Odd nuclei: least stable (only 4 stable light nuclides exist: 2H, 6Li, 10B, 14N!)"
    ],
    "examApplication": "Explains why 235U (even Z=92, odd N=143) fissions with thermal neutrons (neutron capture forms even-even 236U gaining pairing energy), whereas 238U (even-even) requires fast neutrons.",
    "iiserTips": "Stable odd-odd nuclei are extraordinarily rare in the universe; only 4 exist (2H, 6Li, 10B, 14N).",
    "commonTrap": "Assuming even-odd and odd-even have different pairing energies. Both are odd-A, so delta = 0 for both.",
    "crossRefs": [
      "ch27-mod3-16",
      "ch27-mod6-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-18",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Stability",
    "title": "Valley of Stability & Most Stable Isobar",
    "latex": "Z_{\\mathrm{stable}} = \\frac{A}{2 + \\frac{a_c}{2 a_a} A^{2/3}} \\approx \\frac{A}{2 + 0.015 A^{2/3}}",
    "description": "Formula for the optimal atomic number Z that minimizes nuclear mass for a given mass number A, defining the bottom of the 'valley of beta stability'.",
    "variables": [
      {
        "symbol": "Z_{\\mathrm{stable}}",
        "meaning": "Most stable atomic number for mass number A",
        "unit": "integer"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "integer"
      }
    ],
    "validity": [
      "For light nuclei (A -> 0): Z_stable \u2248 A / 2 (N = Z)",
      "For heavy nuclei (e.g. A = 208): Z_stable \u2248 208 / (2 + 0.015 * 35.1) \u2248 82 (Lead-208)",
      "Nuclides with Z > Z_stable undergo beta-plus or EC; nuclides with Z < Z_stable undergo beta-minus"
    ],
    "examApplication": "Predicts whether a given nuclide will undergo beta-minus or beta-plus decay.",
    "iiserTips": "Heavy stable nuclei curve away from the N = Z line towards the neutron-rich side because protons repel each other.",
    "commonTrap": "Expecting the line of stability to remain N = Z up to lead and uranium. Coulomb repulsion forces N > Z for A > 40.",
    "crossRefs": [
      "ch27-mod1-02",
      "ch27-mod5-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-19",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Binding Energy",
    "title": "Fractional Mass Defect (Packing Fraction)",
    "latex": "f = \\frac{M_{\\mathrm{atom}}(\\mathrm{u}) - A}{A}",
    "description": "Aston's packing fraction f, measuring the fractional divergence between physical atomic mass (in u) and the integer mass number A per nucleon.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Packing fraction",
        "unit": "dimensionless (often \u00d7 10^-4)"
      },
      {
        "symbol": "M_{\\mathrm{atom}}",
        "meaning": "Atomic mass in u",
        "unit": "u"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "integer"
      }
    ],
    "validity": [
      "f > 0 for very light nuclei (1H, 2H) and very heavy nuclei (238U)",
      "f < 0 for medium nuclei (16 <= A <= 180) where binding energy per nucleon is high",
      "f = 0 for 12C by definition of the mass scale"
    ],
    "examApplication": "Historical precursor to binding energy per nucleon: negative packing fraction corresponds to high binding energy.",
    "iiserTips": "Negative packing fraction means the bound atom is lighter than A amu, which indicates stability.",
    "commonTrap": "Confusing packing fraction f with binding energy per nucleon B/A. Packing fraction is relative to mass number A in u, not free nucleons.",
    "crossRefs": [
      "ch27-mod3-07",
      "ch27-mod1-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-20",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Energetics",
    "title": "Nuclear Mass in Energy Units (MeV/c\u00b2)",
    "latex": "M c^2 = M(\\mathrm{u}) \\times 931.494\\ \\mathrm{MeV}",
    "description": "Direct conversion formula from atomic or nuclear mass in unified atomic mass units (u) to mass-energy units in MeV/c^2.",
    "variables": [
      {
        "symbol": "M c^2",
        "meaning": "Rest energy of the mass",
        "unit": "MeV"
      },
      {
        "symbol": "M(\\mathrm{u})",
        "meaning": "Mass in atomic mass units",
        "unit": "u"
      }
    ],
    "validity": [
      "Proton: 1.007276 u * 931.494 = 938.272 MeV/c^2",
      "Neutron: 1.008665 u * 931.494 = 939.565 MeV/c^2",
      "Electron: 0.00054858 u * 931.494 = 0.510999 MeV/c^2"
    ],
    "examApplication": "Quick conversion enabling calculations directly in MeV without intermediate kilograms or Joules.",
    "iiserTips": "Working entirely in MeV/c^2 saves time and eliminates unit conversion errors in IAT calculations.",
    "commonTrap": "Using 931.5 MeV/c^2 when Joules are requested in the final answer.",
    "crossRefs": [
      "ch27-mod3-02",
      "ch27-mod3-21"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod3-21",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Nuclear Energetics",
    "title": "Mass-Energy in SI Joules",
    "latex": "E = \\Delta m(\\mathrm{kg}) \\times c^2 = \\Delta m(\\mathrm{kg}) \\times (2.99792458 \\times 10^8)^2 \\approx \\Delta m \\times 8.988 \\times 10^{16}\\ \\mathrm{J}",
    "description": "Conversion of mass defect in SI kilograms directly to energy in SI Joules using c^2 \u2248 8.98755 \u00d7 10^16 m^2/s^2.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Energy in SI units",
        "unit": "J (Joules)"
      },
      {
        "symbol": "\\Delta m",
        "meaning": "Mass in SI units",
        "unit": "kg"
      },
      {
        "symbol": "c^2",
        "meaning": "8.98755 \u00d7 10^16 m^2/s^2",
        "unit": "m^2/s^2"
      }
    ],
    "validity": [
      "Exact SI formulation",
      "1 microgram (10^-9 kg) of mass converts to: 10^-9 * 9 \u00d7 10^16 \u2248 9 \u00d7 10^7 J = 90 MJ (enough to run a 100W bulb for 10 days!)"
    ],
    "examApplication": "Required whenever exam questions ask for energy in Joules, kWh, or MegaWatts.",
    "iiserTips": "1 u equivalent in Joules: 1.66054 \u00d7 10^-27 kg * (3 \u00d7 10^8)^2 \u2248 1.4924 \u00d7 10^-10 J.",
    "commonTrap": "Using c = 3 \u00d7 10^8 without squaring it. Remember to multiply by c^2 (9 \u00d7 10^16).",
    "crossRefs": [
      "ch27-mod3-01",
      "ch27-mod6-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod3-22",
    "chapterId": 27,
    "moduleId": 3,
    "category": "Binding Energy",
    "title": "Binding Energy per Nucleon Comparison Matrix",
    "latex": "\\overline{B}({}^2\\mathrm{H}) < \\overline{B}({}^4\\mathrm{He}) < \\overline{B}({}^{12}\\mathrm{C}) < \\overline{B}({}^{56}\\mathrm{Fe}) > \\overline{B}({}^{238}\\mathrm{U})",
    "description": "Key ordering of specific binding energies per nucleon across representative benchmark nuclides: 1.11 MeV (2H) < 7.07 MeV (4He) < 7.68 MeV (12C) < 8.79 MeV (56Fe) > 7.57 MeV (238U).",
    "variables": [
      {
        "symbol": "\\overline{B}",
        "meaning": "Binding energy per nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "2H: 1.112 MeV/nucleon",
      "4He: 7.074 MeV/nucleon",
      "12C: 7.680 MeV/nucleon",
      "56Fe: 8.790 MeV/nucleon (peak)",
      "238U: 7.570 MeV/nucleon"
    ],
    "examApplication": "Directly tested in IISER IAT conceptual multiple-choice ordering questions.",
    "iiserTips": "Notice that 4He (7.07 MeV) is already very close to the plateau, explaining why alpha clustering is so prominent in nuclear physics.",
    "commonTrap": "Thinking heavy uranium has higher B/A than middle-mass iron. 56Fe has higher B/A than 238U by ~1.2 MeV/nucleon.",
    "crossRefs": [
      "ch27-mod3-07",
      "ch27-mod3-11",
      "ch27-mod3-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-01",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Nature",
    "title": "Strong Nuclear Force Definition & Origin",
    "latex": "F_{\\mathrm{nuclear}} \\gg F_{\\mathrm{Coulomb}} \\gg F_{\\mathrm{gravitational}} \\quad (r \\sim 1\\text{--}2\\ \\mathrm{fm})",
    "description": "The fundamental force responsible for binding protons and neutrons together into atomic nuclei, operating as the residual color force between quarks mediated by mesons.",
    "variables": [
      {
        "symbol": "F_{\\mathrm{nuclear}}",
        "meaning": "Strong nuclear force between nucleons",
        "unit": "N"
      },
      {
        "symbol": "F_{\\mathrm{Coulomb}}",
        "meaning": "Electrostatic repulsion between protons",
        "unit": "N"
      },
      {
        "symbol": "F_{\\mathrm{gravitational}}",
        "meaning": "Gravitational attraction between nucleons",
        "unit": "N"
      }
    ],
    "validity": [
      "Strongest force in nature: ~100 times stronger than electromagnetic repulsion at ~1 fm",
      "~10^38 times stronger than gravitational attraction between nucleons (gravity is completely negligible)",
      "Non-central force: possesses tensor components dependent on spin orientation"
    ],
    "examApplication": "Explains why nuclei do not instantly blow apart from the intense Coulomb repulsion of dozens of protons packed within 5 fm.",
    "iiserTips": "The nuclear force between nucleons is a 'residual' force (van der Waals-like leakage of the fundamental color force between quarks inside nucleons).",
    "commonTrap": "Thinking nuclear force is inverse-square (1/r^2). It is NOT inverse-square; it falls off exponentially (Yukawa potential e^(-mu*r)/r).",
    "crossRefs": [
      "ch27-mod4-02",
      "ch27-mod4-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-02",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Range",
    "title": "Short-Range Nature of Nuclear Force",
    "latex": "F_{\\mathrm{nuc}} \\to 0 \\quad \\text{for } r > r_c \\approx 2.5\\text{--}3.0\\ \\mathrm{fm}",
    "description": "Property establishing that the attractive nuclear force acts strictly over subatomic femtometre distances and drops rapidly to zero beyond approximately 2.5 to 3.0 fm.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Inter-nucleon separation distance",
        "unit": "fm"
      },
      {
        "symbol": "r_c",
        "meaning": "Range cutoff (~2.5 fm)",
        "unit": "fm"
      }
    ],
    "validity": [
      "Range set by Compton wavelength of lightest exchange meson (pion): lambda_pi = hbar / (m_pi * c) \u2248 1.4 fm",
      "At r = 1 fm: very strong attraction (~10^4 N)",
      "At r = 4 fm: essentially zero (< 10^-3 of peak)"
    ],
    "examApplication": "Explains why a nucleus does not attract neighboring atoms in a molecule via nuclear force; the 0.1 nm atomic spacing is ~100,000 times larger than the nuclear force range.",
    "iiserTips": "Short-range is the defining characteristic of the nuclear force; Coulomb force, in contrast, has infinite range (1/r^2).",
    "commonTrap": "Assuming nuclear force extends across the whole atom. It is strictly confined to the nucleus (r < 3 fm).",
    "crossRefs": [
      "ch27-mod4-01",
      "ch27-mod4-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-03",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Structure",
    "title": "Hard Repulsive Core (r < 0.5 fm)",
    "latex": "F_{\\mathrm{nuc}} < 0 \\text{ (strongly repulsive)} \\quad \\text{for } r < r_0 \\approx 0.5\\text{--}0.8\\ \\mathrm{fm}",
    "description": "Critical short-distance behavior where the nuclear force reverses from attraction to intense repulsion for nucleon separations less than ~0.5 to 0.8 fm, preventing nuclear collapse.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Separation distance between nucleon centers",
        "unit": "fm"
      },
      {
        "symbol": "r_0",
        "meaning": "Equilibrium separation (~0.8 fm)",
        "unit": "fm"
      }
    ],
    "validity": [
      "Repulsive core prevents nucleons from collapsing to a single point",
      "Maintains finite, constant density of nuclear matter (~2.3 \u00d7 10^17 kg/m^3)",
      "Governed by quark Pauli exclusion and vector meson (omega meson) exchange"
    ],
    "examApplication": "Explains why nuclei have a finite size and why nuclear matter is incompressible.",
    "iiserTips": "At r \u2248 0.8 fm: potential energy is minimum (equilibrium separation where force is zero). For r < 0.8 fm: force is repulsive. For 0.8 fm < r < 2.5 fm: force is attractive.",
    "commonTrap": "Thinking nuclear force is purely attractive at all distances. Without the repulsive core, the nucleus would collapse to zero radius.",
    "crossRefs": [
      "ch27-mod4-04",
      "ch27-mod2-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-04",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Potential",
    "title": "Nuclear Potential Energy Curve U(r)",
    "latex": "U(r): \\quad U(r < 0.5\\text{ fm}) > 0 \\xrightarrow{\\text{steep dip}} U_0 \\approx -100\\ \\mathrm{MeV} (r \\approx 0.8\\text{ fm}) \\to 0 (r > 3\\text{ fm})",
    "description": "Schematic radial potential energy profile of the nucleon-nucleon interaction, featuring a steep repulsive wall at r < 0.5 fm, a deep attractive potential well (~ -100 MeV) at r \u2248 0.8 fm, and an exponential approach to zero at large r.",
    "variables": [
      {
        "symbol": "U(r)",
        "meaning": "Potential energy between two nucleons",
        "unit": "MeV"
      },
      {
        "symbol": "r",
        "meaning": "Inter-nucleon separation",
        "unit": "fm"
      }
    ],
    "validity": [
      "Force is negative gradient: F_r = -dU/dr",
      "At r = r_min \u2248 0.8 fm: dU/dr = 0 => F = 0 (stable equilibrium distance)",
      "For r < 0.8 fm: dU/dr < 0 => F_r > 0 (repulsive)",
      "For r > 0.8 fm: dU/dr > 0 => F_r < 0 (attractive)"
    ],
    "examApplication": "Directly tested in NCERT and IAT graph identification questions.",
    "iiserTips": "Remember the sign convention: negative potential energy signifies bound attraction; positive potential energy signifies repulsion.",
    "commonTrap": "Confusing potential energy U with force F. Force is the negative slope of U(r). Force is zero at the minimum of the potential well.",
    "crossRefs": [
      "ch27-mod4-03",
      "ch27-mod4-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-05",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Nature",
    "title": "Radial Force from Nuclear Potential",
    "latex": "F_r(r) = -\\frac{dU}{dr}",
    "description": "Standard conservative mechanical relation defining the radial nuclear force as the negative derivative of the effective nuclear potential energy with respect to separation distance r.",
    "variables": [
      {
        "symbol": "F_r",
        "meaning": "Radial force component",
        "unit": "N or MeV/fm"
      },
      {
        "symbol": "U",
        "meaning": "Nuclear potential energy",
        "unit": "MeV"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance",
        "unit": "fm"
      }
    ],
    "validity": [
      "Applies to central force approximations",
      "1 MeV/fm = 1.602 \u00d7 10^-13 J / 10^-15 m = 160.2 N"
    ],
    "examApplication": "Analyzing equilibrium separation r_0 where dU/dr = 0.",
    "iiserTips": "At the bottom of the potential well (r \u2248 0.8 fm), the slope is zero, so the net nuclear force is zero.",
    "commonTrap": "Forgetting the negative sign: positive slope (dU/dr > 0) means ATTRACTIVE inward force (F < 0).",
    "crossRefs": [
      "ch27-mod4-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod4-06",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Saturation",
    "title": "Nuclear Force Saturation Property",
    "latex": "B_{\\mathrm{vol}} \\propto A, \\quad \\text{NOT } A(A-1)",
    "description": "Crucial physical property stating that each nucleon interacts only with its immediate nearest neighbors, rather than with all other nucleons in the nucleus.",
    "variables": [
      {
        "symbol": "B_{\\mathrm{vol}}",
        "meaning": "Volume binding energy",
        "unit": "MeV"
      },
      {
        "symbol": "A",
        "meaning": "Total nucleon number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "If every nucleon interacted with all other nucleons (like gravity/Coulomb), B would scale as A*(A-1)/2 \u2248 A^2",
      "Because nuclear force is short-range (~1.5 fm), each nucleon interacts with only ~12 nearest neighbors, so B \u221d A"
    ],
    "examApplication": "Explains why the binding energy per nucleon B/A is roughly constant (~8.5 MeV) across medium and heavy nuclei.",
    "iiserTips": "Saturation is the direct consequence of short range; it directly causes nuclear density to be constant.",
    "commonTrap": "Assuming all nucleons in 208Pb pull on every other nucleon. A nucleon on one side has zero nuclear interaction with a nucleon on the opposite side.",
    "crossRefs": [
      "ch27-mod4-02",
      "ch27-mod2-06",
      "ch27-mod3-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-07",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Charge Independence",
    "title": "Approximate Charge Independence",
    "latex": "V_{pp} \\approx V_{nn} \\approx V_{np} \\quad (\\text{in same quantum state})",
    "description": "Experimental property showing that the strong nuclear interaction between two nucleons is approximately identical regardless of whether they are protons or neutrons, once electromagnetic forces are subtracted.",
    "variables": [
      {
        "symbol": "V_{pp}",
        "meaning": "Strong potential between two protons",
        "unit": "MeV"
      },
      {
        "symbol": "V_{nn}",
        "meaning": "Strong potential between two neutrons",
        "unit": "MeV"
      },
      {
        "symbol": "V_{np}",
        "meaning": "Strong potential between neutron and proton",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Holds to within ~1-2% after subtracting proton-proton Coulomb repulsion",
      "Requires nucleons to be in identical space-spin quantum states (e.g. 1S0)",
      "Reflects isospin symmetry (proton and neutron are two isospin states of a single nucleon doublet)"
    ],
    "examApplication": "Explains mirror nuclei symmetry: 7_3 Li (3p, 4n) and 7_4 Be (4p, 3n) have nearly identical nuclear energy levels, differing only by Coulomb energy.",
    "iiserTips": "Charge independence is APPROXIMATE, not exact. It is broken slightly by the light quark mass difference (m_d > m_u) and electromagnetic interactions.",
    "commonTrap": "Believing nuclear force is stronger between protons and neutrons than between two protons. The STRONG part is identical; protons simply have extra Coulomb repulsion.",
    "crossRefs": [
      "ch27-mod4-01",
      "ch27-mod4-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-08",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear vs Coulomb",
    "title": "Proton-Proton Coulomb Repulsive Force",
    "latex": "F_C(r) = \\frac{k_e e^2}{r^2} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{e^2}{r^2}",
    "description": "Electrostatic Coulomb repulsion acting between any two protons inside the nucleus, persisting over long distances without saturation.",
    "variables": [
      {
        "symbol": "F_C",
        "meaning": "Coulomb repulsive force",
        "unit": "N"
      },
      {
        "symbol": "k_e",
        "meaning": "Coulomb constant (8.98755 \u00d7 10^9 N*m^2/C^2)",
        "unit": "N*m^2/C^2"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Separation distance",
        "unit": "m"
      }
    ],
    "validity": [
      "At r = 1 fm: F_C = (8.99e9 * (1.602e-19)^2) / (1e-15)^2 \u2248 230 N (huge for subatomic particle!)",
      "Nuclear attractive force is ~10,000 N at 1 fm, overcoming this 230 N repulsion"
    ],
    "examApplication": "Explains why heavy nuclei need excess neutrons: Coulomb repulsion does NOT saturate (each proton repels all Z-1 other protons), scaling as Z^2.",
    "iiserTips": "Coulomb energy scales as Z*(Z-1) / R \u221d Z^2 / A^(1/3). In heavy nuclei, this cumulative repulsion destabilizes the nucleus, causing alpha decay and fission.",
    "commonTrap": "Assuming Coulomb force is shielded inside the nucleus. Nuclear matter is not an electrical conductor; every proton feels all other protons.",
    "crossRefs": [
      "ch27-mod4-01",
      "ch27-mod4-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-09",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear vs Coulomb",
    "title": "Nuclear Force vs Coulomb Force Master Comparison",
    "latex": "\\frac{F_{\\mathrm{nuclear}}}{F_{\\mathrm{Coulomb}}} \\sim 50\\text{--}100 \\quad (r = 1\\ \\mathrm{fm}), \\quad \\frac{F_{\\mathrm{nuclear}}}{F_{\\mathrm{Coulomb}}} \\to 0 \\quad (r > 3\\ \\mathrm{fm})",
    "description": "Comparative matrix contrasting the short-range, saturating, charge-independent strong nuclear force with the long-range, non-saturating, charge-dependent Coulomb force.",
    "variables": [
      {
        "symbol": "F_{\\mathrm{nuclear}}",
        "meaning": "Strong nuclear force",
        "unit": "N"
      },
      {
        "symbol": "F_{\\mathrm{Coulomb}}",
        "meaning": "Electrostatic force",
        "unit": "N"
      }
    ],
    "validity": [
      "Nuclear force: short-range (~1-2 fm), saturates, attractive with repulsive core, charge-independent",
      "Coulomb force: infinite-range (1/r^2), does NOT saturate, purely repulsive between like charges"
    ],
    "examApplication": "High-yield conceptual comparison questions on competitive balance in nuclear stability.",
    "iiserTips": "For light nuclei (small Z), nuclear attraction easily dominates. For heavy nuclei (Z > 82), cumulative long-range Coulomb repulsion overwhelms short-range nuclear attraction.",
    "commonTrap": "Thinking nuclear force is always stronger than Coulomb force at all distances. Beyond ~3 fm, Coulomb force completely dominates because nuclear force is zero.",
    "crossRefs": [
      "ch27-mod4-01",
      "ch27-mod4-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-10",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Stability",
    "title": "Neutron Dilution Role in Heavy Nuclei",
    "latex": "\\frac{N}{Z} \\approx 1 \\quad (A \\le 40) \\implies \\frac{N}{Z} \\approx 1.5\\text{--}1.6 \\quad (A > 200)",
    "description": "Physical necessity of excess neutrons in heavy nuclei: neutrons provide additional attractive strong nuclear force without adding disruptive electrostatic Coulomb repulsion.",
    "variables": [
      {
        "symbol": "N/Z",
        "meaning": "Neutron-to-proton ratio",
        "unit": "dimensionless"
      },
      {
        "symbol": "A",
        "meaning": "Mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Light nuclei: 4He (N/Z = 1), 12C (N/Z = 1), 16O (N/Z = 1), 40Ca (N/Z = 1)",
      "Heavy nuclei: 208Pb (N=126, Z=82 => N/Z = 1.537), 238U (N=146, Z=92 => N/Z = 1.587)",
      "Beyond Bismuth (Z > 83), no stable nuclide can exist; Coulomb repulsion cannot be neutralized"
    ],
    "examApplication": "Explains why stable heavy nuclei lie ABOVE the N = Z line on the Segr\u00e8 chart of nuclides.",
    "iiserTips": "If you tried to build a 238-nucleon nucleus with N = Z (Z = 119, N = 119), the Coulomb energy would instantly blow it apart. Extra neutrons act as 'nuclear glue'.",
    "commonTrap": "Thinking neutrons are neutral bystanders. Neutrons participate fully in the strong nuclear force; they are essential to nuclear stability.",
    "crossRefs": [
      "ch27-mod1-02",
      "ch27-mod4-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod4-11",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Models",
    "title": "Yukawa Meson Exchange Mechanism",
    "latex": "V(r) = -g^2 \\frac{e^{-\\mu r}}{r}, \\quad \\mu = \\frac{m_\\pi c}{\\hbar} = \\frac{1}{R}",
    "description": "Hideki Yukawa's meson exchange theory (1935), which models the nuclear potential as the exchange of virtual pions (m_pi \u2248 140 MeV/c^2), explaining the exponential cutoff range R \u2248 1.4 fm.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Yukawa potential",
        "unit": "MeV"
      },
      {
        "symbol": "g",
        "meaning": "Strong coupling constant",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_\\pi",
        "meaning": "Pion rest mass (~140 MeV/c^2)",
        "unit": "MeV/c^2"
      },
      {
        "symbol": "R",
        "meaning": "Range of interaction (hbar / (m_pi * c) \u2248 1.4 fm)",
        "unit": "fm"
      }
    ],
    "validity": [
      "By Heisenberg uncertainty: Delta E * Delta t ~ hbar => m_pi * c^2 * (R / c) ~ hbar => R ~ hbar / (m_pi * c)",
      "Predicts that exchange of massive quanta yields finite-range exponential potential",
      "Exchange of massless photon (m_gamma = 0 => mu = 0) yields Coulomb potential 1/r (infinite range)"
    ],
    "examApplication": "Conceptual test question relating particle mass to the spatial range of its mediated force.",
    "iiserTips": "The heavier the exchange particle, the shorter the range. Pions give ~1.4 fm range; rho/omega vector mesons (780 MeV) give the repulsive core at ~0.5 fm.",
    "commonTrap": "Assuming nuclear force has no mediating particle. Pions mediate the long-range tail; gluons mediate the fundamental color force inside nucleons.",
    "crossRefs": [
      "ch27-mod4-02",
      "ch27-mod4-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod4-12",
    "chapterId": 27,
    "moduleId": 4,
    "category": "Nuclear Force Properties",
    "title": "Spin & Tensor Dependence of Nuclear Force",
    "latex": "V_{\\mathrm{total}} = V_C(r) + V_T(r) S_{12} + V_{LS}(r) (\\mathbf{L} \\cdot \\mathbf{S})",
    "description": "Non-central nature of the nuclear force, which depends not only on distance r, but on relative spin orientations (singlet vs triplet), tensor force S_12, and strong spin-orbit coupling (L * S).",
    "variables": [
      {
        "symbol": "V_C",
        "meaning": "Central potential component",
        "unit": "MeV"
      },
      {
        "symbol": "V_T",
        "meaning": "Tensor potential (causes non-spherical deuteron)",
        "unit": "MeV"
      },
      {
        "symbol": "V_{LS}",
        "meaning": "Spin-orbit potential (creates nuclear shell magic numbers)",
        "unit": "MeV"
      },
      {
        "symbol": "\\mathbf{L} \\cdot \\mathbf{S}",
        "meaning": "Orbital-spin coupling operator",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Deuteron ground state is a mixture of 3S1 (96%) and 3D1 (4%), giving it a non-zero quadrupole moment",
      "Spin-orbit coupling L*S was Maria Goeppert-Mayer's Nobel discovery explaining nuclear magic numbers (2, 8, 20, 28, 50, 82, 126)"
    ],
    "examApplication": "Explains why the deuteron is bound only in the parallel spin triplet state (S = 1), whereas antiparallel spin (S = 0) is unbound.",
    "iiserTips": "The nuclear force is much stronger when nucleon spins are parallel (triplet) than when antiparallel (singlet).",
    "commonTrap": "Assuming the nuclear force is purely central (like gravity or Coulomb). It has strong non-central tensor and spin-orbit terms.",
    "crossRefs": [
      "ch27-mod3-08",
      "ch27-mod4-01"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod5-01",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Radioactivity Nature",
    "title": "Radioactivity Definition & Nuclear Origin",
    "latex": "-\\frac{dN}{dt} \\propto N, \\quad \\text{Spontaneous nuclear transformation}",
    "description": "The spontaneous, probabilistic transformation of an unstable parent nucleus into a more stable daughter nuclear state, accompanied by the emission of ionizing particles or high-energy photons.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Number of undecayed radioactive parent nuclei",
        "unit": "dimensionless"
      },
      {
        "symbol": "-dN/dt",
        "meaning": "Decay rate (disintegrations per second)",
        "unit": "s^-1 (Bq)"
      }
    ],
    "validity": [
      "Purely nuclear phenomenon: unaffected by external temperature, pressure, chemical bonding, or magnetic fields",
      "Follows statistical laws of chance: exact decay instant of any single nucleus is fundamentally indeterminate"
    ],
    "examApplication": "Testing whether chemical state changes decay rate: burning radioactive carbon does NOT alter its 14C radioactive half-life.",
    "iiserTips": "Radioactivity is completely independent of environmental temperature and pressure (excluding rare electron capture variations under extreme ionization).",
    "commonTrap": "Assuming heating a sample speeds up radioactive decay. Nuclear energy scales (~MeV) are 1,000,000\u00d7 larger than thermal energies (~0.025 eV).",
    "crossRefs": [
      "ch27-mod5-20",
      "ch27-mod5-25"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-02",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Alpha Decay",
    "title": "Alpha Decay General Equation",
    "latex": "{}^{A}_{Z}\\mathrm{X} \\longrightarrow {}^{A-4}_{Z-2}\\mathrm{Y} + {}^{4}_{2}\\mathrm{He} + Q_\\alpha",
    "description": "Standard transformation equation for alpha decay, in which an unstable heavy parent nucleus X emits a helium-4 nucleus (alpha particle), producing daughter nucleus Y with mass number reduced by 4 and atomic number reduced by 2.",
    "variables": [
      {
        "symbol": "{}^{A}_{Z}\\mathrm{X}",
        "meaning": "Parent radioactive nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{A-4}_{Z-2}\\mathrm{Y}",
        "meaning": "Daughter recoil nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{4}_{2}\\mathrm{He}",
        "meaning": "Emitted alpha particle (helium-4 nucleus)",
        "unit": "particle"
      },
      {
        "symbol": "Q_\\alpha",
        "meaning": "Decay energy release",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Delta A = -4 strictly (nucleon conservation: A = (A-4) + 4)",
      "Delta Z = -2 strictly (charge conservation: Z = (Z-2) + 2)",
      "Predominates in heavy nuclei with A >= 210 (Z >= 83) to reduce Coulomb repulsion"
    ],
    "examApplication": "Uranium alpha decay: 238_92 U -> 234_90 Th + 4_2 He; Radium: 226_88 Ra -> 222_86 Rn + 4_2 He.",
    "iiserTips": "Alpha decay moves an element two places backwards (to the left) in the periodic table.",
    "commonTrap": "Writing the alpha particle as a neutral helium atom in nuclear reactions. It is a bare 4_2 He nucleus carrying charge +2e.",
    "crossRefs": [
      "ch27-mod5-03",
      "ch27-mod5-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-03",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Alpha Decay",
    "title": "Alpha Decay Q-Value (Atomic Mass Formula)",
    "latex": "Q_\\alpha = [M_{\\mathrm{atom}}(\\mathrm{X}) - M_{\\mathrm{atom}}(\\mathrm{Y}) - M_{\\mathrm{atom}}({}^{4}\\mathrm{He})] c^2",
    "description": "Calculation of total energy released in alpha decay using neutral atomic masses, where Z electrons on the left match (Z-2) + 2 = Z electrons on the right, canceling electron masses exactly.",
    "variables": [
      {
        "symbol": "Q_\\alpha",
        "meaning": "Total kinetic energy release of decay",
        "unit": "MeV"
      },
      {
        "symbol": "M(\\mathrm{X})",
        "meaning": "Neutral parent atomic mass",
        "unit": "u"
      },
      {
        "symbol": "M(\\mathrm{Y})",
        "meaning": "Neutral daughter atomic mass",
        "unit": "u"
      },
      {
        "symbol": "M({}^4\\mathrm{He})",
        "meaning": "Neutral helium-4 atomic mass (4.002603 u)",
        "unit": "u"
      }
    ],
    "validity": [
      "Alpha decay is energetically spontaneous ONLY IF Q_alpha > 0 (M_X > M_Y + M_He)",
      "Electrons cancel: Z*m_e - [(Z-2)*m_e + 2*m_e] = 0",
      "Yields the total shared kinetic energy: Q_alpha = K_alpha + K_Y"
    ],
    "examApplication": "238U -> 234Th + 4He: Q = [238.050788 - 234.043601 - 4.002603] * 931.5 MeV = 0.004584 u * 931.5 \u2248 4.27 MeV.",
    "iiserTips": "Always use neutral 4He mass (4.002603 u) in this equation, NOT bare alpha particle mass (4.001506 u), because parent and daughter are neutral atomic masses.",
    "commonTrap": "Subtracting bare alpha mass when using neutral atomic masses. The electron counts cancel only when neutral 4He is used.",
    "crossRefs": [
      "ch27-mod5-02",
      "ch27-mod5-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-04",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Alpha Decay Kinematics",
    "title": "Alpha Particle Kinetic Energy Share",
    "latex": "K_\\alpha = Q_\\alpha \\frac{M_{\\mathrm{daughter}}}{M_{\\mathrm{daughter}} + m_\\alpha} \\approx Q_\\alpha \\frac{A - 4}{A}",
    "description": "Formula for the kinetic energy carried by the alpha particle in a two-body decay of a parent nucleus initially at rest, derived from non-relativistic linear momentum conservation.",
    "variables": [
      {
        "symbol": "K_\\alpha",
        "meaning": "Alpha particle kinetic energy",
        "unit": "MeV"
      },
      {
        "symbol": "Q_\\alpha",
        "meaning": "Total decay energy release",
        "unit": "MeV"
      },
      {
        "symbol": "A",
        "meaning": "Parent nucleus mass number",
        "unit": "dimensionless"
      },
      {
        "symbol": "A - 4",
        "meaning": "Daughter mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Assumes parent nucleus is at rest in the lab frame",
      "By momentum conservation: p_alpha = p_daughter => p^2 / 2m => K_alpha / K_Y = M_Y / m_alpha \u2248 (A-4) / 4",
      "Alpha particle carries approximately (A-4)/A (typically 96-98%) of the total available energy Q"
    ],
    "examApplication": "For 238U (A=238, Q=4.27 MeV): K_alpha = 4.27 * (234/238) \u2248 4.198 MeV. Daughter 234Th recoil gets 4.27 * (4/238) \u2248 0.072 MeV.",
    "iiserTips": "The lighter emitted alpha particle carries the vast lion's share of kinetic energy; the heavy daughter recoils with only ~2% of Q.",
    "commonTrap": "Assuming the alpha particle gets 100% of the Q-value. The daughter recoil energy K_Y is small but strictly non-zero.",
    "crossRefs": [
      "ch27-mod5-03",
      "ch27-mod5-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-05",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Alpha Decay Kinematics",
    "title": "Daughter Nuclear Recoil Kinetic Energy",
    "latex": "K_Y = Q_\\alpha \\frac{m_\\alpha}{M_Y + m_\\alpha} \\approx Q_\\alpha \\frac{4}{A}",
    "description": "Kinetic energy retained by the heavy recoiling daughter nucleus following alpha emission, conserving total linear momentum.",
    "variables": [
      {
        "symbol": "K_Y",
        "meaning": "Daughter nucleus recoil kinetic energy",
        "unit": "MeV or keV"
      },
      {
        "symbol": "Q_\\alpha",
        "meaning": "Total decay energy",
        "unit": "MeV"
      },
      {
        "symbol": "A",
        "meaning": "Parent mass number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "K_Y + K_alpha = Q_alpha strictly",
      "Recoil energy is typically 50 to 100 keV: large enough to dislodge the daughter atom from crystal lattices (alpha recoil damage)"
    ],
    "examApplication": "Calculate recoil speed of 234Th: v_Y = sqrt(2 * K_Y / M_Y) ~ 2.4 \u00d7 10^5 m/s.",
    "iiserTips": "Recoil energy is measured in keV (kilo-eV), whereas alpha kinetic energy is in MeV.",
    "commonTrap": "Neglecting recoil energy when calculating conservation of momentum or alpha emission thresholds.",
    "crossRefs": [
      "ch27-mod5-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod5-06",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Alpha Decay",
    "title": "Geiger-Nuttall Law & Quantum Tunneling",
    "latex": "\\log_{10} \\lambda = C_1 + C_2 \\frac{Z}{\\sqrt{E_\\alpha}} \\implies \\ln T_{1/2} \\propto \\frac{1}{\\sqrt{Q_\\alpha}}",
    "description": "Empirical and quantum tunneling relation (Gamow) showing that radioactive half-life varies enormously (by over 20 orders of magnitude) with small changes in alpha energy E_alpha.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Alpha decay constant",
        "unit": "s^-1"
      },
      {
        "symbol": "E_\\alpha",
        "meaning": "Alpha particle energy",
        "unit": "MeV"
      },
      {
        "symbol": "Z",
        "meaning": "Daughter atomic number",
        "unit": "dimensionless"
      },
      {
        "symbol": "T_{1/2}",
        "meaning": "Half-life",
        "unit": "s"
      }
    ],
    "validity": [
      "Quantum tunneling through the Coulomb barrier V_C(r) = 2*Z*ke*e^2 / r",
      "Doubling alpha energy from 4 MeV to 8 MeV shortens half-life from 10^10 years to 10^-6 seconds!"
    ],
    "examApplication": "Explains why 238U (E=4.2 MeV) has T_1/2 = 4.5 billion years, while 214Po (E=7.7 MeV) has T_1/2 = 164 microseconds.",
    "iiserTips": "Higher Q-value means a thinner Coulomb barrier to tunnel through, leading to exponentially faster decay.",
    "commonTrap": "Assuming alpha decay rate is linearly proportional to energy. The relationship is EXPONENTIAL.",
    "crossRefs": [
      "ch27-mod5-03",
      "ch27-mod6-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod5-07",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Minus Nucleon Transformation",
    "latex": "n \\longrightarrow p + e^{-} + \\bar{\\nu}_e",
    "description": "Fundamental weak-interaction process underlying beta-minus decay: an uncharged neutron transforms inside the nucleus into a proton, emitting an electron (beta-minus particle) and an electron antineutrino.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Neutron (charge 0, mass 939.57 MeV/c^2)",
        "unit": "baryon"
      },
      {
        "symbol": "p",
        "meaning": "Proton (charge +e, mass 938.27 MeV/c^2)",
        "unit": "baryon"
      },
      {
        "symbol": "e^{-}",
        "meaning": "Beta-minus particle (electron, charge -e)",
        "unit": "lepton"
      },
      {
        "symbol": "\\bar{\\nu}_e",
        "meaning": "Electron antineutrino (charge 0, spin 1/2)",
        "unit": "lepton"
      }
    ],
    "validity": [
      "Mediated by weak intermediate vector boson W- (d quark -> u quark + W- -> u + e- + nu_bar)",
      "Lepton number conserved: L = 0 -> 0 + (+1) + (-1) = 0",
      "Baryon number conserved: B = +1 -> +1 + 0 + 0 = +1"
    ],
    "examApplication": "Occurs in neutron-rich nuclides (N/Z too high relative to stability line) to convert excess neutrons into protons.",
    "iiserTips": "Free neutron decays via this exact process with half-life \u2248 611 seconds (10.2 minutes) and Q = 0.782 MeV.",
    "commonTrap": "Forgetting the electron antineutrino nu_bar_e. Beta-minus decay ALWAYS emits an ANTINEUTRINO to conserve lepton number.",
    "crossRefs": [
      "ch27-mod5-08",
      "ch27-mod5-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-08",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Minus Nuclear Transformation Equation",
    "latex": "{}^{A}_{Z}\\mathrm{X} \\longrightarrow {}^{A}_{Z+1}\\mathrm{Y} + e^{-} + \\bar{\\nu}_e + Q_{\\beta^-}",
    "description": "Nuclear equation for beta-minus decay, where mass number A remains unchanged (isobaric transition) and atomic number Z increases by 1.",
    "variables": [
      {
        "symbol": "{}^{A}_{Z}\\mathrm{X}",
        "meaning": "Parent nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{A}_{Z+1}\\mathrm{Y}",
        "meaning": "Isobaric daughter nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "e^{-}",
        "meaning": "Emitted beta electron (\\beta^-)",
        "unit": "particle"
      },
      {
        "symbol": "\\bar{\\nu}_e",
        "meaning": "Electron antineutrino",
        "unit": "particle"
      }
    ],
    "validity": [
      "Delta A = 0 strictly (mass number unchanged)",
      "Delta Z = +1 strictly (moves one position to the right in the periodic table)",
      "Delta N = -1 strictly (neutron count decreases by 1)"
    ],
    "examApplication": "Classic example: 14_6 C -> 14_7 N + e- + nu_bar; 60_27 Co -> 60_28 Ni + e- + nu_bar.",
    "iiserTips": "Beta decay electron is CREATED at the moment of decay from nuclear energy; it did NOT previously exist inside the nucleus or orbit.",
    "commonTrap": "Thinking the beta particle was an orbital electron ejected from the atomic shell. It is created directly inside the nucleus.",
    "crossRefs": [
      "ch27-mod5-07",
      "ch27-mod5-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-09",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Minus Q-Value (Atomic Mass Formula)",
    "latex": "Q_{\\beta^-} = [M_{\\mathrm{atom}}(A, Z) - M_{\\mathrm{atom}}(A, Z+1)] c^2",
    "description": "Calculation of beta-minus decay energy release using neutral atomic masses, where the extra electron created by the nucleus balances the (Z+1) electron requirement of the neutral daughter atom.",
    "variables": [
      {
        "symbol": "Q_{\\beta^-}",
        "meaning": "Total energy released in beta-minus decay",
        "unit": "MeV"
      },
      {
        "symbol": "M(A, Z)",
        "meaning": "Neutral parent atomic mass",
        "unit": "u"
      },
      {
        "symbol": "M(A, Z+1)",
        "meaning": "Neutral daughter atomic mass",
        "unit": "u"
      }
    ],
    "validity": [
      "Beta-minus is spontaneous ONLY IF M_atom(Z) > M_atom(Z+1)",
      "Electron mass cancellation: M_atom(Z) - Z*m_e - [M_atom(Z+1) - (Z+1)*m_e] - m_e = M_atom(Z) - M_atom(Z+1)",
      "NO electron mass factor (m_e) appears when using neutral atomic masses!"
    ],
    "examApplication": "14C -> 14N: Q = [14.003242 - 14.003074] * 931.5 MeV = 0.000168 u * 931.5 \u2248 0.156 MeV (156 keV).",
    "iiserTips": "CRITICAL EXAM SHORTCUT: In beta-minus decay, Q is SIMPLY the difference between parent and daughter atomic masses! No 2*m_e subtracted.",
    "commonTrap": "Subtracting m_e or 2*m_e from the mass difference in beta-minus decay. In beta-minus with neutral atomic masses, the electron mass cancels completely.",
    "crossRefs": [
      "ch27-mod5-08",
      "ch27-mod5-13"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-10",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Spectrum",
    "title": "Continuous Beta Spectrum & Energy Sharing",
    "latex": "K_e + E_{\\nu} \\approx Q_{\\beta}, \\quad 0 \\le K_e \\le K_{e,\\max} = Q_\\beta",
    "description": "The continuous distribution of beta-particle kinetic energies from 0 up to end-point energy Q_beta, explaining how the three-body final state (daughter + electron + neutrino) shares available energy.",
    "variables": [
      {
        "symbol": "K_e",
        "meaning": "Electron kinetic energy (continuous from 0 to Q)",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\nu}",
        "meaning": "Neutrino energy",
        "unit": "MeV"
      },
      {
        "symbol": "K_{e,\\max}",
        "meaning": "End-point maximum electron kinetic energy",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Historical paradox (1914-1930): seemed to violate energy conservation until Pauli proposed the neutrino (1930)",
      "Average electron kinetic energy: <K_e> \u2248 (1/3) * Q_beta; neutrino carries away remaining ~2/3",
      "At end-point K_e = Q_beta, neutrino energy is zero: E_nu = m_nu c^2 \u2248 0"
    ],
    "examApplication": "High-yield conceptual question: Why is the alpha spectrum discrete (line) while beta spectrum is continuous? Answer: Alpha is 2-body; beta is 3-body.",
    "iiserTips": "In 2-body decay (alpha), momentum and energy conservation uniquely fix K_alpha. In 3-body decay (beta), energy is continuously partitioned between electron and neutrino.",
    "commonTrap": "Assuming all beta particles from a 14C sample have the same energy (0.156 MeV). That is the MAXIMUM end-point energy; most electrons have ~50 keV.",
    "crossRefs": [
      "ch27-mod5-04",
      "ch27-mod5-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-11",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Plus Nucleon Transformation",
    "latex": "p \\longrightarrow n + e^{+} + \\nu_e \\quad (\\text{inside nucleus only})",
    "description": "Fundamental weak-interaction transformation in proton-rich nuclei: a bound proton converts into a neutron, emitting a positron (anti-electron e+) and an electron neutrino.",
    "variables": [
      {
        "symbol": "p",
        "meaning": "Bound proton",
        "unit": "baryon"
      },
      {
        "symbol": "n",
        "meaning": "Neutron",
        "unit": "baryon"
      },
      {
        "symbol": "e^{+}",
        "meaning": "Positron (antielectron, charge +e)",
        "unit": "lepton"
      },
      {
        "symbol": "\\nu_e",
        "meaning": "Electron neutrino (charge 0, spin 1/2)",
        "unit": "lepton"
      }
    ],
    "validity": [
      "CANNOT occur for a free isolated proton because m_p (938.27 MeV) < m_n (939.57 MeV)",
      "Occurs ONLY inside bound nuclei where the daughter nucleus has higher binding energy to cover the mass deficit",
      "Conserves lepton number: 0 -> 0 + (-1) + (+1) = 0"
    ],
    "examApplication": "Occurs in proton-rich nuclides (e.g. 11C, 13N, 15O, 18F used in PET medical imaging scans).",
    "iiserTips": "A free proton NEVER decays into a neutron. Beta-plus decay is driven entirely by the surplus binding energy of the nuclear environment.",
    "commonTrap": "Assuming free protons can undergo beta-plus decay. Conservation of mass-energy strictly forbids free proton decay.",
    "crossRefs": [
      "ch27-mod5-07",
      "ch27-mod5-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-12",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Plus Nuclear Transformation Equation",
    "latex": "{}^{A}_{Z}\\mathrm{X} \\longrightarrow {}^{A}_{Z-1}\\mathrm{Y} + e^{+} + \\nu_e + Q_{\\beta^+}",
    "description": "Nuclear equation for positron emission (beta-plus decay), where mass number A remains constant and atomic number Z decreases by 1.",
    "variables": [
      {
        "symbol": "{}^{A}_{Z}\\mathrm{X}",
        "meaning": "Proton-rich parent nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{A}_{Z-1}\\mathrm{Y}",
        "meaning": "Daughter nuclide",
        "unit": "nuclide"
      },
      {
        "symbol": "e^{+}",
        "meaning": "Positron (\\beta^+)",
        "unit": "particle"
      },
      {
        "symbol": "\\nu_e",
        "meaning": "Electron neutrino",
        "unit": "particle"
      }
    ],
    "validity": [
      "Delta A = 0 (isobaric transition)",
      "Delta Z = -1 (moves one position to the left in the periodic table)",
      "Delta N = +1 (neutron count increases by 1)"
    ],
    "examApplication": "11_6 C -> 11_5 B + e+ + nu_e; 22_11 Na -> 22_10 Ne + e+ + nu_e.",
    "iiserTips": "Positron quickly encounters an atomic electron and undergoes mutual annihilation: e+ + e- -> 2 gamma photons (each 511 keV, emitted back-to-back at 180\u00b0 in PET scans).",
    "commonTrap": "Confusing beta-plus with electron capture. Both decrease Z by 1, but beta-plus EMITS a positron, whereas EC CAPTURES an orbital electron.",
    "crossRefs": [
      "ch27-mod5-11",
      "ch27-mod5-13",
      "ch27-mod5-14"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-13",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Beta Decay",
    "title": "Beta-Plus Q-Value & 2m_e c\u00b2 Threshold",
    "latex": "Q_{\\beta^+} = [M_{\\mathrm{atom}}(A, Z) - M_{\\mathrm{atom}}(A, Z-1) - 2 m_e] c^2",
    "description": "Formula for beta-plus decay energy using neutral atomic masses, proving that positron emission requires an energy threshold of at least 2 m_e c^2 \u2248 1.022 MeV between parent and daughter atomic masses.",
    "variables": [
      {
        "symbol": "Q_{\\beta^+}",
        "meaning": "Energy released in beta-plus decay",
        "unit": "MeV"
      },
      {
        "symbol": "M(Z)",
        "meaning": "Neutral parent atomic mass",
        "unit": "u"
      },
      {
        "symbol": "M(Z-1)",
        "meaning": "Neutral daughter atomic mass",
        "unit": "u"
      },
      {
        "symbol": "2 m_e c^2",
        "meaning": "Threshold energy: 2 \u00d7 0.511 MeV = 1.022 MeV",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Derivation: Q = M_nuc(Z) - M_nuc(Z-1) - m_e = [M_atom(Z) - Z*m_e] - [M_atom(Z-1) - (Z-1)*m_e] - m_e = M_atom(Z) - M_atom(Z-1) - 2*m_e",
      "Condition for spontaneous beta-plus decay: [M_atom(Z) - M_atom(Z-1)]*c^2 > 2*m_e*c^2 \u2248 1.022 MeV",
      "If mass difference is between 0 and 1.022 MeV, beta-plus is FORBIDDEN, but Electron Capture (EC) is ALLOWED!"
    ],
    "examApplication": "High-yield trick question: Why can 7Be decay to 7Li only by electron capture and not positron emission? Answer: Delta M * c^2 = 0.862 MeV < 1.022 MeV.",
    "iiserTips": "CRITICAL DIFFERENCE: In beta-minus, no m_e subtracted. In beta-plus with neutral atomic masses, you MUST subtract 2*m_e (1.022 MeV).",
    "commonTrap": "Forgetting to subtract 2*m_e when calculating beta-plus Q-value from atomic masses.",
    "crossRefs": [
      "ch27-mod5-09",
      "ch27-mod5-14"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-14",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Electron Capture",
    "title": "Orbital Electron Capture (EC)",
    "latex": "{}^{A}_{Z}\\mathrm{X} + e^{-} \\longrightarrow {}^{A}_{Z-1}\\mathrm{Y} + \\nu_e + Q_{\\mathrm{EC}}",
    "description": "Nuclear process competing with beta-plus decay, in which a proton-rich nucleus captures an inner atomic orbital electron (usually from K-shell, K-capture), converting a proton into a neutron and emitting a monoenergetic neutrino.",
    "variables": [
      {
        "symbol": "e^{-}",
        "meaning": "Captured inner-shell atomic electron (K or L shell)",
        "unit": "electron"
      },
      {
        "symbol": "Q_{\\mathrm{EC}}",
        "meaning": "Energy release: [M_atom(Z) - M_atom(Z-1)]*c^2 - E_b,K",
        "unit": "MeV"
      },
      {
        "symbol": "\\nu_e",
        "meaning": "Monoenergetic neutrino (E_nu \u2248 Q_EC)",
        "unit": "particle"
      }
    ],
    "validity": [
      "Delta A = 0, Delta Z = -1 (same nuclide transformation as beta-plus!)",
      "Condition for spontaneous EC: M_atom(Z) > M_atom(Z-1) (threshold is essentially 0, no 2*m_e penalty)",
      "Creates an inner-shell vacancy, triggering characteristic X-ray or Auger electron emission"
    ],
    "examApplication": "Decay of 7_4 Be + e- -> 7_3 Li + nu_e (half-life 53.2 days). Beryllium-7 has no beta-plus branch.",
    "iiserTips": "Because EC has no 1.022 MeV threshold, it is the ONLY decay mode available when 0 < [M(Z) - M(Z-1)]c^2 < 1.022 MeV.",
    "commonTrap": "Expecting a charged particle to be emitted in EC. Only a neutrino is emitted from the nucleus; atomic relaxation emits characteristic X-rays.",
    "crossRefs": [
      "ch27-mod5-12",
      "ch27-mod5-13"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod5-15",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Gamma Decay",
    "title": "Gamma Ray De-excitation Transition",
    "latex": "{}^{A}_{Z}\\mathrm{X}^{*} \\longrightarrow {}^{A}_{Z}\\mathrm{X} + \\gamma",
    "description": "Electromagnetic de-excitation of a nucleus from an excited isomeric state X* to a lower energy state or ground state X, emitting a high-energy gamma-ray photon without altering mass or atomic number.",
    "variables": [
      {
        "symbol": "{}^{A}_{Z}\\mathrm{X}^{*}",
        "meaning": "Excited nuclear state",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{A}_{Z}\\mathrm{X}",
        "meaning": "Lower or ground nuclear state",
        "unit": "nuclide"
      },
      {
        "symbol": "\\gamma",
        "meaning": "Emitted gamma photon (E_gamma = h*nu)",
        "unit": "photon"
      }
    ],
    "validity": [
      "Delta A = 0 strictly (no nucleon lost)",
      "Delta Z = 0 strictly (chemical identity unchanged)",
      "Delta N = 0 strictly",
      "Nuclear equivalent of atomic photon emission, but on the MeV scale (rather than eV scale)"
    ],
    "examApplication": "Follows alpha and beta decays that leave the daughter in an excited state: 60Co -> 60Ni* + e- + nu_bar, followed by two gamma rays (1.17 MeV and 1.33 MeV).",
    "iiserTips": "Gamma emission changes NEITHER mass number nor atomic number. It only releases excess internal excitation energy.",
    "commonTrap": "Confusing gamma rays with X-rays. Gamma rays originate from the NUCLEUS; X-rays originate from atomic ELECTRON orbital transitions.",
    "crossRefs": [
      "ch27-mod5-16",
      "ch27-mod5-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-16",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Gamma Decay",
    "title": "Gamma Photon Energy & Nuclear Recoil",
    "latex": "E_\\gamma = h\\nu = \\Delta E - \\frac{(\\Delta E)^2}{2 M c^2} \\approx \\Delta E",
    "description": "Energy of the emitted gamma photon, equal to the nuclear excitation energy gap Delta E minus a tiny recoil kinetic energy imparted to the emitting nucleus.",
    "variables": [
      {
        "symbol": "E_\\gamma",
        "meaning": "Gamma photon energy",
        "unit": "MeV"
      },
      {
        "symbol": "\\Delta E",
        "meaning": "Nuclear energy level spacing (E_initial - E_final)",
        "unit": "MeV"
      },
      {
        "symbol": "M c^2",
        "meaning": "Nuclear rest energy (tens to hundreds of GeV)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Recoil energy: K_recoil = (E_gamma)^2 / (2 M c^2) ~ eV (tiny compared to MeV photon energy)",
      "For a 100 keV gamma from A = 100 nucleus: K_recoil \u2248 (0.1)^2 / (2 * 93100) \u2248 0.05 eV",
      "Nuclear resonance absorption requires compensating for recoil (M\u00f6ssbauer effect in crystals)"
    ],
    "examApplication": "Explains why E_gamma \u2248 Delta E to 99.999% precision for free nuclei.",
    "iiserTips": "Photon carries momentum p = E_gamma / c, compelling the atom to recoil with momentum p_nuc = E_gamma / c.",
    "commonTrap": "Assuming nuclear recoil is zero. It is non-zero (explaining why resonant absorption fails in free gases).",
    "crossRefs": [
      "ch27-mod5-15"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod5-17",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Decay Law",
    "title": "Differential Radioactive Decay Law",
    "latex": "\\frac{dN}{dt} = -\\lambda N",
    "description": "Fundamental differential rate equation of radioactivity: the rate of disintegration of a radioactive sample is directly proportional to the number N of undecayed parent nuclei present at that instant.",
    "variables": [
      {
        "symbol": "dN/dt",
        "meaning": "Rate of change of undecayed nuclei (negative quantity)",
        "unit": "s^-1"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Radioactive decay constant (probability per unit time)",
        "unit": "s^-1 or day^-1 or yr^-1"
      },
      {
        "symbol": "N",
        "meaning": "Number of undecayed nuclei present at time t",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Strictly valid for statistically large populations of nuclei (N >> 1)",
      "lambda is constant and characteristic of that specific radionuclide",
      "Negative sign indicates N is decreasing over time"
    ],
    "examApplication": "Starting point for integrating and deriving the exponential decay law N(t) = N0 * e^(-lambda * t).",
    "iiserTips": "Decay probability per unit time per nucleus is dP/dt = lambda = |dN/dt| / N, which never changes as the sample ages (nuclei do not 'grow old').",
    "commonTrap": "Forgetting the negative sign. dN/dt is negative because nuclei are disintegrating.",
    "crossRefs": [
      "ch27-mod5-18",
      "ch27-mod5-22"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-18",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Decay Law",
    "title": "Integrated Exponential Radioactive Decay Law",
    "latex": "N(t) = N_0 e^{-\\lambda t}",
    "description": "The integrated radioactive decay law giving the number of undecayed parent nuclei remaining at elapsed time t, starting from an initial population N0 at t = 0.",
    "variables": [
      {
        "symbol": "N(t)",
        "meaning": "Number of undecayed parent nuclei remaining at time t",
        "unit": "dimensionless"
      },
      {
        "symbol": "N_0",
        "meaning": "Initial number of parent nuclei at t = 0",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant",
        "unit": "s^-1"
      },
      {
        "symbol": "t",
        "meaning": "Elapsed time",
        "unit": "s"
      }
    ],
    "validity": [
      "Exact for pure exponential decay of an unreplenished parent",
      "As t -> infinity, N(t) -> 0 asymptotically",
      "N(t) / N0 is the fraction of parent nuclei remaining"
    ],
    "examApplication": "Calculates remaining quantity of any isotope after any arbitrary time: e.g. radiocarbon dating, medical isotope dosage decay.",
    "iiserTips": "Both lambda and t must be in compatible time units (e.g., if lambda is in yr^-1, t must be in years).",
    "commonTrap": "Using N(t) as the number of DECAYED nuclei. N(t) is the number of UNDECAYED, SURVIVING parent nuclei.",
    "crossRefs": [
      "ch27-mod5-17",
      "ch27-mod5-19",
      "ch27-mod5-20"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-19",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Decay Law",
    "title": "Fraction Remaining & Fraction Decayed",
    "latex": "f_{\\mathrm{rem}} = \\frac{N(t)}{N_0} = e^{-\\lambda t}, \\quad f_{\\mathrm{dec}} = \\frac{N_0 - N(t)}{N_0} = 1 - e^{-\\lambda t}",
    "description": "Formulas expressing the fraction of radioactive parent nuclei remaining undecayed versus the fraction that has decayed after elapsed time t.",
    "variables": [
      {
        "symbol": "f_{\\mathrm{rem}}",
        "meaning": "Fraction remaining undecayed (between 0 and 1)",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_{\\mathrm{dec}}",
        "meaning": "Fraction decayed (1 - f_rem)",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant",
        "unit": "s^-1"
      },
      {
        "symbol": "t",
        "meaning": "Time elapsed",
        "unit": "s"
      }
    ],
    "validity": [
      "f_rem + f_dec = 1.0 (or 100%) at all times",
      "After 1 half-life: f_rem = 50%, f_dec = 50%",
      "After 2 half-lives: f_rem = 25%, f_dec = 75%",
      "After 3 half-lives: f_rem = 12.5%, f_dec = 87.5%",
      "After 4 half-lives: f_rem = 6.25%, f_dec = 93.75%"
    ],
    "examApplication": "Quick calculation: If 87.5% of a sample has decayed, 12.5% = 1/8 = (1/2)^3 remains => exactly 3 half-lives have elapsed.",
    "iiserTips": "Always read carefully whether the question asks for the fraction REMAINING or the fraction DECAYED.",
    "commonTrap": "Confusing remaining fraction (1/8) with decayed fraction (7/8).",
    "crossRefs": [
      "ch27-mod5-18",
      "ch27-mod5-20"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-20",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Half-Life",
    "title": "Radioactive Half-Life Fundamental Formula",
    "latex": "T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693147}{\\lambda}",
    "description": "Definition of half-life T_1/2: the precise time interval required for exactly half of any initial population of radioactive parent nuclei to disintegrate.",
    "variables": [
      {
        "symbol": "T_{1/2}",
        "meaning": "Half-life",
        "unit": "s or min or hr or yr"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant",
        "unit": "s^-1 or min^-1 or yr^-1"
      },
      {
        "symbol": "\\ln 2",
        "meaning": "Natural log of 2 (\u2248 0.693147)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Derivation: N(T_1/2) = N0 / 2 => N0 * e^(-lambda * T_1/2) = N0 / 2 => e^(lambda * T_1/2) = 2 => lambda * T_1/2 = ln 2",
      "Completely independent of initial amount N0 or sample mass",
      "Constant across all time: the time from 100% to 50% is identical to the time from 50% to 25%"
    ],
    "examApplication": "Fast conversion between half-life and decay constant: lambda = 0.693 / T_1/2.",
    "iiserTips": "Half-life is a fundamental invariant property of each nuclear species; it cannot be altered by chemical compounds or heat.",
    "commonTrap": "Thinking that after two half-lives 100% of the sample has decayed. After 2 half-lives, 25% remains.",
    "crossRefs": [
      "ch27-mod5-18",
      "ch27-mod5-21",
      "ch27-mod5-22"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-21",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Half-Life",
    "title": "Surviving Nuclei after n Half-Lives",
    "latex": "N(t) = N_0 \\left(\\frac{1}{2}\\right)^n = \\frac{N_0}{2^n}, \\quad n = \\frac{t}{T_{1/2}}",
    "description": "Power-of-two formulation of radioactive decay, giving remaining nuclei when elapsed time t is expressed as an integer or fractional number of half-lives n.",
    "variables": [
      {
        "symbol": "N(t)",
        "meaning": "Surviving parent nuclei",
        "unit": "dimensionless"
      },
      {
        "symbol": "N_0",
        "meaning": "Initial nuclei count",
        "unit": "dimensionless"
      },
      {
        "symbol": "n",
        "meaning": "Number of half-lives elapsed (t / T_1/2)",
        "unit": "dimensionless"
      },
      {
        "symbol": "T_{1/2}",
        "meaning": "Half-life",
        "unit": "s or yr"
      }
    ],
    "validity": [
      "Valid for any n, integer or non-integer: n = t / T_1/2",
      "n = 1: N = N0 / 2",
      "n = 2: N = N0 / 4",
      "n = 3: N = N0 / 8",
      "n = 10: N = N0 / 1024 \u2248 0.1% remaining"
    ],
    "examApplication": "Mental math shortcut for IAT: e.g. T_1/2 = 8 days, t = 24 days => n = 3 => N = N0 / 8 = 12.5% remaining.",
    "iiserTips": "To find time for remaining fraction f: n = -log2(f) = -ln(f) / ln(2) => t = n * T_1/2.",
    "commonTrap": "Multiplying N0 by n/2 instead of dividing by 2^n.",
    "crossRefs": [
      "ch27-mod5-19",
      "ch27-mod5-20"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-22",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Mean Lifetime",
    "title": "Mean Lifetime (Average Life)",
    "latex": "\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.442695\\, T_{1/2}",
    "description": "The average lifespan of a radioactive nucleus before disintegration, equal to the reciprocal of the decay constant and approximately 1.44 times the half-life.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Mean lifetime (average life)",
        "unit": "s or yr"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant",
        "unit": "s^-1"
      },
      {
        "symbol": "T_{1/2}",
        "meaning": "Half-life",
        "unit": "s or yr"
      }
    ],
    "validity": [
      "Mathematical expectation value: <t> = integral from 0 to inf of [t * lambda * e^(-lambda*t) dt] = 1 / lambda",
      "At t = tau: N(tau) = N0 * e^(-1) = N0 / e \u2248 0.36788 N0 (36.8% remains, 63.2% has decayed)",
      "tau > T_1/2 always (tau is ~44.3% longer than half-life)"
    ],
    "examApplication": "In particle physics, particle lifetimes are cited as mean life tau (e.g. muon tau = 2.2 microseconds), whereas nuclear physics uses T_1/2.",
    "iiserTips": "After one mean lifetime tau: 36.8% remains (1/e). After one half-life T_1/2: 50% remains (1/2).",
    "commonTrap": "Confusing mean life tau with half-life T_1/2. tau = 1.44 * T_1/2, so tau is always strictly GREATER than T_1/2.",
    "crossRefs": [
      "ch27-mod5-20",
      "ch27-mod5-23"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-23",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Radioactive Activity",
    "title": "Radioactive Activity Law",
    "latex": "\\mathcal{A}(t) = -\\frac{dN}{dt} = \\lambda N(t) = \\mathcal{A}_0 e^{-\\lambda t}",
    "description": "The instantaneous activity A of a radioactive source, defined as the expected number of disintegrations occurring per second, which decays exponentially at the exact same rate as N(t).",
    "variables": [
      {
        "symbol": "\\mathcal{A}",
        "meaning": "Activity (disintegrations per second)",
        "unit": "Bq (Becquerels)"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant (must be in s^-1 for Bq!)",
        "unit": "s^-1"
      },
      {
        "symbol": "N",
        "meaning": "Number of undecayed nuclei",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\mathcal{A}_0",
        "meaning": "Initial activity at t = 0 (lambda * N0)",
        "unit": "Bq"
      }
    ],
    "validity": [
      "Activity is directly proportional to number of undecayed nuclei: A \u221d N",
      "Activity decays with the same half-life: A(t) = A0 / 2^n where n = t / T_1/2",
      "Activity measures decay RATE, not total remaining count N"
    ],
    "examApplication": "Calculates the strength of radioactive tracers in nuclear medicine and industrial radiography sources.",
    "iiserTips": "In A = lambda * N, lambda MUST be in per-second (s^-1) to yield activity in Becquerels (Bq). If half-life is in days or years, convert to seconds first!",
    "commonTrap": "Confusing activity A (calligraphic A) with mass number A (integer). Activity is decay rate; mass number is nucleon count.",
    "crossRefs": [
      "ch27-mod5-20",
      "ch27-mod5-24"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-24",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Activity Units",
    "title": "Activity Units & Curie-Becquerel Conversion",
    "latex": "1\\ \\mathrm{Bq} = 1\\ \\mathrm{decay/s}, \\quad 1\\ \\mathrm{Ci} = 3.7 \\times 10^{10}\\ \\mathrm{Bq} = 37\\ \\mathrm{GBq}",
    "description": "Standard units of radioactive activity: the SI unit Becquerel (1 disintegration per second) and the traditional Curie (originally defined as the activity of 1 gram of radium-226).",
    "variables": [
      {
        "symbol": "1\\ \\mathrm{Bq}",
        "meaning": "1 disintegration per second (SI unit)",
        "unit": "s^-1"
      },
      {
        "symbol": "1\\ \\mathrm{Ci}",
        "meaning": "3.7 \u00d7 10^10 Bq = 37 GBq",
        "unit": "Bq"
      },
      {
        "symbol": "1\\ \\mathrm{mCi}",
        "meaning": "3.7 \u00d7 10^7 Bq = 37 MBq",
        "unit": "Bq"
      },
      {
        "symbol": "1\\ \\mu\\mathrm{Ci}",
        "meaning": "3.7 \u00d7 10^4 Bq = 37 kBq",
        "unit": "Bq"
      }
    ],
    "validity": [
      "1 Rutherford (Rd) = 10^6 Bq = 1 MBq (less common unit)",
      "1 Ci represents intense radiation: 1 gram of 226Ra undergoes 3.7 \u00d7 10^10 decays every second"
    ],
    "examApplication": "Unit conversions: 0.5 Ci = 0.5 * 3.7 \u00d7 10^10 = 1.85 \u00d7 10^10 Bq = 18.5 GBq.",
    "iiserTips": "Becquerel is the official SI unit. Always convert Curie to Bq before substituting into equations with SI constants.",
    "commonTrap": "Confusing activity in Bq with absorbed radiation dose in Grays (Gy = J/kg) or equivalent biological dose in Sieverts (Sv).",
    "crossRefs": [
      "ch27-mod5-23",
      "ch27-mod5-25"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-25",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Activity from Mass",
    "title": "Activity from Sample Mass (Specific Activity)",
    "latex": "\\mathcal{A}_0 = \\lambda N_0 = \\left(\\frac{\\ln 2}{T_{1/2}}\\right) \\left(\\frac{m}{M_{\\mathrm{molar}}} N_A\\right)",
    "description": "Calculation of the initial activity of a pure radioactive isotope from its physical sample mass m, molar mass M, and half-life T_1/2.",
    "variables": [
      {
        "symbol": "\\mathcal{A}_0",
        "meaning": "Initial activity",
        "unit": "Bq"
      },
      {
        "symbol": "m",
        "meaning": "Mass of pure radioactive isotope",
        "unit": "g or kg"
      },
      {
        "symbol": "M_{\\mathrm{molar}}",
        "meaning": "Molar mass of isotope (~A g/mol)",
        "unit": "g/mol"
      },
      {
        "symbol": "N_A",
        "meaning": "Avogadro constant (6.02214 \u00d7 10^23 mol^-1)",
        "unit": "mol^-1"
      },
      {
        "symbol": "T_{1/2}",
        "meaning": "Half-life (MUST be in seconds!)",
        "unit": "s"
      }
    ],
    "validity": [
      "Assumes 100% isotopic purity of the radioactive element",
      "Number of nuclei: N0 = (m / M) * N_A",
      "T_1/2 must be converted to seconds to obtain A0 in Bq"
    ],
    "examApplication": "Standard multi-step IAT problem: given 1 mg of 226Ra (T_1/2 = 1600 yr), calculate its activity.",
    "iiserTips": "Watch unit conversions! Convert T_1/2 in years to seconds: T_1/2(s) = T_1/2(yr) * 365.25 * 86400.",
    "commonTrap": "Plugging T_1/2 in years into lambda while keeping mass in grams, producing an answer wrong by a factor of 3.15 \u00d7 10^7.",
    "crossRefs": [
      "ch27-mod5-20",
      "ch27-mod5-23"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod5-26",
    "chapterId": 27,
    "moduleId": 5,
    "category": "Decay Analysis",
    "title": "Logarithmic Decay Plots & Slope Determination",
    "latex": "\\ln N(t) = \\ln N_0 - \\lambda t, \\quad \\ln \\mathcal{A}(t) = \\ln \\mathcal{A}_0 - \\lambda t",
    "description": "Linearized form of the radioactive decay law obtained by taking natural logarithms, where a plot of ln(N) or ln(A) versus time t produces a straight line with slope equal to -lambda.",
    "variables": [
      {
        "symbol": "\\ln N",
        "meaning": "Natural logarithm of remaining nuclei",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\ln \\mathcal{A}",
        "meaning": "Natural logarithm of activity",
        "unit": "dimensionless"
      },
      {
        "symbol": "-\\lambda",
        "meaning": "Slope of the linear plot",
        "unit": "s^-1"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "s"
      }
    ],
    "validity": [
      "Slope = -lambda directly yields the decay constant",
      "Y-intercept gives ln(N0) or ln(A0)",
      "Half-life from slope: T_1/2 = ln(2) / |slope| = 0.693 / |slope|"
    ],
    "examApplication": "Experimental data graph problems where students must determine half-life from the slope of a ln(A) vs t plot.",
    "iiserTips": "If plotted on a base-10 log plot (log10 A vs t), the slope is -lambda / 2.303 = -0.4343 * lambda.",
    "commonTrap": "Forgetting whether the vertical axis is ln (natural log) or log10 (common log). Check axis labels carefully.",
    "crossRefs": [
      "ch27-mod5-18",
      "ch27-mod5-23"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod6-01",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Reactions",
    "title": "General Nuclear Reaction & Conservation Laws",
    "latex": "{}^{A_1}_{Z_1}\\mathrm{X}_1 + {}^{A_2}_{Z_2}\\mathrm{X}_2 \\longrightarrow {}^{A_3}_{Z_3}\\mathrm{X}_3 + {}^{A_4}_{Z_4}\\mathrm{X}_4 + Q",
    "description": "Standard binary nuclear reaction equation, governed strictly by the conservation of total nucleon number (A1 + A2 = A3 + A4) and conservation of total electric charge (Z1 + Z2 = Z3 + Z4).",
    "variables": [
      {
        "symbol": "A_1, A_2",
        "meaning": "Initial reactant mass numbers",
        "unit": "dimensionless"
      },
      {
        "symbol": "A_3, A_4",
        "meaning": "Final product mass numbers",
        "unit": "dimensionless"
      },
      {
        "symbol": "Z_1, Z_2",
        "meaning": "Initial atomic charge numbers",
        "unit": "dimensionless"
      },
      {
        "symbol": "Z_3, Z_4",
        "meaning": "Final atomic charge numbers",
        "unit": "dimensionless"
      },
      {
        "symbol": "Q",
        "meaning": "Reaction energy (Q-value)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Nucleon number conservation: sum(A_initial) = sum(A_final)",
      "Charge conservation: sum(Z_initial) = sum(Z_final)",
      "Total relativistic energy conservation: E_initial = E_final",
      "Linear momentum conservation: p_total,initial = p_total,final"
    ],
    "examApplication": "Balancing unknown nuclear reaction products: e.g. 14_7 N + 4_2 He -> 17_8 O + ? (Answer: 1_1 H proton).",
    "iiserTips": "To find an unknown particle in a reaction, set up two simple algebraic equations: Z_unk = sum(Z_in) - sum(Z_out) and A_unk = sum(A_in) - sum(A_out).",
    "commonTrap": "Assuming chemical mass is conserved. Rest mass is NOT conserved in nuclear reactions; mass converts to energy via Q = Delta M * c^2.",
    "crossRefs": [
      "ch27-mod6-02",
      "ch27-mod6-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-02",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Reaction Q-Value",
    "title": "Nuclear Reaction Q-Value (Mass Difference)",
    "latex": "Q = [M_{\\mathrm{initial}} - M_{\\mathrm{final}}] c^2 = [\\sum M_i - \\sum M_f] c^2",
    "description": "The net energy released or absorbed in a nuclear reaction, defined as the difference between the total initial rest mass and total final rest mass multiplied by c^2.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Reaction energy release (Q-value)",
        "unit": "MeV or J"
      },
      {
        "symbol": "\\sum M_i",
        "meaning": "Sum of all initial reactant rest masses",
        "unit": "u or kg"
      },
      {
        "symbol": "\\sum M_f",
        "meaning": "Sum of all final product rest masses",
        "unit": "u or kg"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "m/s"
      }
    ],
    "validity": [
      "In unified atomic mass units: Q(MeV) = [sum(M_i) - sum(M_f)](u) * 931.494 MeV",
      "Q > 0 (Exothermic): rest mass decreases, converting to kinetic/radiant energy",
      "Q < 0 (Endothermic): rest mass increases, requiring threshold kinetic energy input",
      "Q = 0: elastic scattering (no rest mass change)"
    ],
    "examApplication": "Core calculation for all nuclear fission, fusion, and artificial transmutation problems.",
    "iiserTips": "If masses are given in u, simply do: (Initial Mass - Final Mass) * 931.5 MeV.",
    "commonTrap": "Subtracting initial from final mass (M_f - M_i), which produces negative Q for exothermic reactions. Exothermic is ALWAYS Q = M_initial - M_final > 0.",
    "crossRefs": [
      "ch27-mod6-01",
      "ch27-mod3-15"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-03",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Kinematics",
    "title": "Kinetic Energy Balance & Endothermic Threshold",
    "latex": "K_{\\mathrm{final}} - K_{\\mathrm{initial}} = Q, \\quad E_{\\mathrm{threshold}} = |Q| \\left(1 + \\frac{m_{\\mathrm{projectile}}}{M_{\\mathrm{target}}}\\right)",
    "description": "Relation showing that reaction Q equals the net gain in kinetic energy, and threshold kinetic energy required for an endothermic reaction (Q < 0) when striking a stationary target.",
    "variables": [
      {
        "symbol": "K_{\\mathrm{final}}",
        "meaning": "Sum of kinetic energies of all products",
        "unit": "MeV"
      },
      {
        "symbol": "K_{\\mathrm{initial}}",
        "meaning": "Sum of kinetic energies of reactants",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\mathrm{threshold}}",
        "meaning": "Minimum projectile kinetic energy required for Q < 0",
        "unit": "MeV"
      },
      {
        "symbol": "|Q|",
        "meaning": "Magnitude of endothermic deficit",
        "unit": "MeV"
      }
    ],
    "validity": [
      "For exothermic (Q > 0): K_final > K_initial (system speeds up)",
      "For endothermic (Q < 0): projectile must bring K_initial >= E_threshold > |Q| because momentum conservation requires products to retain center-of-mass motion"
    ],
    "examApplication": "Threshold energy for endothermic transmutations: projectile must carry MORE than |Q| to conserve linear momentum.",
    "iiserTips": "Notice E_threshold > |Q|! Some kinetic energy MUST remain in the center of mass motion and cannot be converted into mass.",
    "commonTrap": "Assuming projectile needs only K = |Q| to initiate an endothermic reaction. It needs |Q| * (1 + m/M).",
    "crossRefs": [
      "ch27-mod6-02"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod6-04",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Fission",
    "title": "Uranium-235 Thermal Neutron Fission Reaction",
    "latex": "{}^{235}_{92}\\mathrm{U} + {}^1_0n \\longrightarrow {}^{236}_{92}\\mathrm{U}^{*} \\longrightarrow {}^{141}_{56}\\mathrm{Ba} + {}^{92}_{36}\\mathrm{Kr} + 3\\ {}^1_0n + \\sim 200\\ \\mathrm{MeV}",
    "description": "Representative illustrative equation for the thermal-neutron-induced fission of uranium-235, producing barium-141, krypton-92, 3 prompt neutrons, and approximately 200 MeV of released energy.",
    "variables": [
      {
        "symbol": "{}^{235}_{92}\\mathrm{U}",
        "meaning": "Fissile fuel nucleus",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^1_0n",
        "meaning": "Thermal neutron (E_k ~ 0.025 eV)",
        "unit": "particle"
      },
      {
        "symbol": "{}^{236}_{92}\\mathrm{U}^{*}",
        "meaning": "Highly excited compound nucleus",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{141}_{56}\\mathrm{Ba}, {}^{92}_{36}\\mathrm{Kr}",
        "meaning": "Medium-mass fission fragments",
        "unit": "nuclides"
      }
    ],
    "validity": [
      "Nucleon balance: 235 + 1 = 141 + 92 + 3 = 236 strictly",
      "Charge balance: 92 + 0 = 56 + 36 + 0 = 92 strictly",
      "Average prompt neutron yield across all U-235 fission channels is nu_bar \u2248 2.43 neutrons per fission"
    ],
    "examApplication": "Standard balanced equation tested in virtually every Indian entrance exam on nuclear physics.",
    "iiserTips": "This is only ONE of over 30 asymmetric fission channels (e.g. 144Xe + 90Sr + 2n, 137Cs + 96Rb + 3n). Fragment mass curve has a characteristic double-humped distribution.",
    "commonTrap": "Assuming uranium-235 splits symmetrically into two equal halves (A \u2248 118). Fission is asymmetric; fragments group into light (A ~ 95) and heavy (A ~ 140) peaks.",
    "crossRefs": [
      "ch27-mod6-05",
      "ch27-mod6-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-05",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Fission",
    "title": "Representative Energy Release per Fission (~200 MeV)",
    "latex": "Q_{\\mathrm{fission}} \\sim 200\\ \\mathrm{MeV} = 3.20435 \\times 10^{-11}\\ \\mathrm{J}",
    "description": "Benchmark average energy released in the fission of one uranium-235 nucleus, resulting from the increase in binding energy per nucleon from ~7.6 MeV/nucleon in 235U to ~8.5 MeV/nucleon in the fragments.",
    "variables": [
      {
        "symbol": "Q_{\\mathrm{fission}}",
        "meaning": "Energy release per fission event",
        "unit": "MeV or J"
      },
      {
        "symbol": "\\Delta \\overline{B}",
        "meaning": "B/A increase: ~8.5 - ~7.6 = ~0.9 MeV/nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "Quick calculation: Q \u2248 235 nucleons * (8.5 - 7.6) MeV/nucleon \u2248 235 * 0.9 \u2248 211 MeV \u2248 200 MeV",
      "1 eV = 1.60218 \u00d7 10^-19 J => 200 MeV = 200 \u00d7 10^6 \u00d7 1.60218 \u00d7 10^-19 J = 3.204 \u00d7 10^-11 J"
    ],
    "examApplication": "Used in calculating reactor fuel burnup, power generation, and mass-to-energy conversion rates.",
    "iiserTips": "200 MeV per fission is approximately 50 MILLION times greater than the ~4 eV released by burning one carbon atom in coal!",
    "commonTrap": "Assuming all 200 MeV is immediately recovered as electricity. Thermal efficiency limits electrical output to ~33% (~66 MeV electrical per fission).",
    "crossRefs": [
      "ch27-mod6-04",
      "ch27-mod6-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-06",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Fission Energy Partition",
    "title": "Fission Energy Partition Breakdown",
    "latex": "Q_{\\mathrm{fission}} = K_{\\mathrm{fragments}} (167) + K_{\\mathrm{neutrons}} (5) + E_{\\gamma,\\mathrm{prompt}} (7) + E_{\\beta} (8) + E_{\\gamma,\\mathrm{delayed}} (7) + E_{\\nu} (12) \\approx 200\\ \\mathrm{MeV}",
    "description": "Detailed physical distribution of the 200 MeV released in a single uranium-235 fission event across prompt kinetic energies, prompt radiation, delayed beta decay, and escaping neutrinos.",
    "variables": [
      {
        "symbol": "K_{\\mathrm{fragments}}",
        "meaning": "Kinetic energy of heavy fission fragments (~167 MeV = 83.5%)",
        "unit": "MeV"
      },
      {
        "symbol": "K_{\\mathrm{neutrons}}",
        "meaning": "Kinetic energy of prompt fission neutrons (~5 MeV = 2.5%)",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\gamma,\\mathrm{prompt}}",
        "meaning": "Prompt gamma rays (~7 MeV = 3.5%)",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\mathrm{delayed}}",
        "meaning": "Delayed beta and gamma from radioactive fragment decay (~15 MeV = 7.5%)",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\nu}",
        "meaning": "Antineutrino energy (escapes completely into space, ~12 MeV = 6.0%)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Fission fragment kinetic energy (~167 MeV) quickly converts into thermal heat in fuel rods via atomic collisions",
      "Neutrinos carry away ~12 MeV (~6%) completely unrecoverable, leaving ~188 MeV usable thermal energy"
    ],
    "examApplication": "Explains why nuclear reactors continue to produce decay heat (~7% of operating power) even after complete emergency shutdown.",
    "iiserTips": "Over 80% of fission energy is deposited instantly as kinetic energy of the two massive fragments as they fly apart.",
    "commonTrap": "Believing all 200 MeV can be captured as heat. The ~12 MeV carried by neutrinos escapes Earth entirely.",
    "crossRefs": [
      "ch27-mod6-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod6-07",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Fission Power",
    "title": "Complete Fission Energy from Sample Mass",
    "latex": "E_{\\mathrm{ideal}} = \\frac{m}{M_{\\mathrm{molar}}} N_A Q = \\frac{m}{235\\ \\mathrm{g/mol}} (6.022 \\times 10^{23}) (3.204 \\times 10^{-11}\\ \\mathrm{J})",
    "description": "Total ideal thermal energy released by the complete, 100% fission of mass m of pure uranium-235.",
    "variables": [
      {
        "symbol": "E_{\\mathrm{ideal}}",
        "meaning": "Total energy released",
        "unit": "J or kWh"
      },
      {
        "symbol": "m",
        "meaning": "Mass of pure 235U",
        "unit": "g or kg"
      },
      {
        "symbol": "M_{\\mathrm{molar}}",
        "meaning": "235 g/mol",
        "unit": "g/mol"
      },
      {
        "symbol": "N_A",
        "meaning": "Avogadro constant",
        "unit": "mol^-1"
      },
      {
        "symbol": "Q",
        "meaning": "Energy per fission (3.204 \u00d7 10^-11 J)",
        "unit": "J"
      }
    ],
    "validity": [
      "For 1 gram (m = 1 g) of 235U:",
      "N = (1 / 235) * 6.022 \u00d7 10^23 = 2.563 \u00d7 10^21 nuclei",
      "E = 2.563 \u00d7 10^21 * 3.204 \u00d7 10^-11 J = 8.21 \u00d7 10^10 J \u2248 82.1 GJ",
      "In kWh: 8.21 \u00d7 10^10 J / (3.6 \u00d7 10^6 J/kWh) \u2248 22,800 kWh \u2248 22.8 MWh",
      "Equivalent to burning ~2.7 tonnes of high-grade coal or ~14 barrels of crude oil"
    ],
    "examApplication": "Standard calculation of reactor fuel mass needed to power a city of given wattage.",
    "iiserTips": "1 kg of 235U yields ~8.2 \u00d7 10^13 J \u2248 20 kilotons of TNT equivalent (Hiroshima bomb scale).",
    "commonTrap": "Using mass number 238 for enriched 235U fuel problems. Use M = 235 g/mol.",
    "crossRefs": [
      "ch27-mod6-05",
      "ch27-mod6-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-08",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Fission Power",
    "title": "Electrical Power & Fission Rate",
    "latex": "P_{\\mathrm{elec}} = \\eta P_{\\mathrm{thermal}} = \\eta R_{\\mathrm{fission}} Q \\implies R_{\\mathrm{fission}} = \\frac{P_{\\mathrm{elec}}}{\\eta Q}",
    "description": "Relation connecting delivered electrical power P_elec to the nuclear fission rate R_fission (fissions per second), incorporating thermodynamic plant conversion efficiency eta.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{elec}}",
        "meaning": "Delivered electrical power output",
        "unit": "W (Watts) or MW"
      },
      {
        "symbol": "\\eta",
        "meaning": "Plant thermodynamic efficiency (typically 0.30 to 0.35)",
        "unit": "dimensionless"
      },
      {
        "symbol": "R_{\\mathrm{fission}}",
        "meaning": "Fission rate (fissions per second)",
        "unit": "s^-1"
      },
      {
        "symbol": "Q",
        "meaning": "Energy per fission in Joules (3.204 \u00d7 10^-11 J)",
        "unit": "J"
      }
    ],
    "validity": [
      "For a standard 1000 MW_e nuclear power plant with eta = 33%:",
      "P_thermal = 1000 / 0.33 \u2248 3000 MW = 3 \u00d7 10^9 W",
      "R_fission = 3 \u00d7 10^9 J/s / 3.204 \u00d7 10^-11 J \u2248 9.36 \u00d7 10^19 fissions per second",
      "Daily 235U consumption: ~3.1 kg per day"
    ],
    "examApplication": "Frequently tested in IAT: 'Calculate how many fissions per second occur in a 300 MW reactor with 25% efficiency.'",
    "iiserTips": "Remember to divide electrical power by efficiency eta to get the total thermal power generated by fission.",
    "commonTrap": "Equating electrical power to thermal power (forgetting eta). A plant with 1000 MW electrical output requires ~3000 MW of nuclear fission heat.",
    "crossRefs": [
      "ch27-mod6-05",
      "ch27-mod6-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-09",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Chain Reaction",
    "title": "Nuclear Multiplication Factor (k_eff)",
    "latex": "k_{\\mathrm{eff}} = \\frac{\\text{Number of neutrons in generation } (n+1)}{\\text{Number of neutrons in generation } n}",
    "description": "Effective neutron multiplication factor k_eff governing the time evolution of a nuclear fission chain reaction.",
    "variables": [
      {
        "symbol": "k_{\\mathrm{eff}}",
        "meaning": "Effective multiplication factor",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "k_eff < 1 (Subcritical): chain reaction dies away exponentially; reactor shuts down",
      "k_eff = 1 (Critical): chain reaction self-sustains at constant steady power; normal commercial reactor operation",
      "k_eff > 1 (Supercritical): chain reaction grows exponentially; power increases",
      "Prompt critical (k_eff >= 1 + beta_delayed): dangerous runaway state prevented by delayed neutron fractions"
    ],
    "examApplication": "Qualitative understanding of reactor control rods (boron/cadmium neutron absorbers adjust k_eff to exactly 1.000).",
    "iiserTips": "Commercial reactors operate at EXACTLY k_eff = 1.0000. Delayed neutrons (0.65% from fragment decay) make mechanical control possible.",
    "commonTrap": "Thinking an operating power plant has k_eff > 1. Once desired power is reached, k_eff is held strictly at 1.0.",
    "crossRefs": [
      "ch27-mod6-04",
      "ch27-mod6-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-10",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Fusion",
    "title": "Deuterium-Tritium (D-T) Fusion Reaction",
    "latex": "{}^{2}_{1}\\mathrm{H} + {}^{3}_{1}\\mathrm{H} \\longrightarrow {}^{4}_{2}\\mathrm{He} + {}^1_0n + 17.59\\ \\mathrm{MeV}",
    "description": "The primary thermonuclear fusion reaction benchmark with the highest cross-section at lowest temperature, fusing deuterium and tritium into helium-4 and a fast neutron with a 17.59 MeV energy release.",
    "variables": [
      {
        "symbol": "{}^{2}_{1}\\mathrm{H}",
        "meaning": "Deuteron (2.014102 u)",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{3}_{1}\\mathrm{H}",
        "meaning": "Triton (3.016049 u)",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^{4}_{2}\\mathrm{He}",
        "meaning": "Alpha particle (4.002603 u)",
        "unit": "nuclide"
      },
      {
        "symbol": "{}^1_0n",
        "meaning": "Fast neutron (1.008665 u)",
        "unit": "particle"
      },
      {
        "symbol": "Q",
        "meaning": "Reaction energy (17.59 MeV = 2.82 \u00d7 10^-12 J)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Delta m = 2.014102 + 3.016049 - 4.002603 - 1.008665 = 0.018883 u",
      "Q = 0.018883 u * 931.494 MeV/u \u2248 17.59 MeV",
      "Nucleon balance: 2 + 3 = 4 + 1 = 5",
      "Charge balance: 1 + 1 = 2 + 0 = 2"
    ],
    "examApplication": "Prime reaction candidate for magnetic confinement fusion reactors (ITER, tokamak) and stellar ignition.",
    "iiserTips": "Notice the massive specific energy: 17.59 MeV for 5 nucleons = 3.52 MeV/nucleon (over 4\u00d7 more energy per nucleon than uranium fission!).",
    "commonTrap": "Writing the products as two helium nuclei. D-T fusion produces ONE helium-4 plus ONE free neutron.",
    "crossRefs": [
      "ch27-mod6-11",
      "ch27-mod6-14"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-11",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Fusion Kinematics",
    "title": "D-T Fusion Energy Partition",
    "latex": "K_n = Q \\frac{M_\\alpha}{M_\\alpha + m_n} \\approx 14.07\\ \\mathrm{MeV} (80\\%), \\quad K_\\alpha = Q \\frac{m_n}{M_\\alpha + m_n} \\approx 3.52\\ \\mathrm{MeV} (20\\%)",
    "description": "Partitioning of the 17.59 MeV D-T fusion energy between the uncharged neutron (80%) and the charged alpha particle (20%) by momentum conservation.",
    "variables": [
      {
        "symbol": "K_n",
        "meaning": "Neutron kinetic energy (~14.1 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "K_\\alpha",
        "meaning": "Alpha particle kinetic energy (~3.5 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "Q",
        "meaning": "Total fusion energy release (17.59 MeV)",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Ratio of energies: K_n / K_alpha = M_alpha / m_n \u2248 4 / 1",
      "14.1 MeV fast neutron escapes magnetic confinement and deposits heat into a surrounding lithium breeding blanket",
      "3.5 MeV alpha particle remains trapped by magnetic field, providing 'plasma self-heating'"
    ],
    "examApplication": "Explains why fusion reactor walls suffer intense 14 MeV neutron bombardment, and how tritium fuel is bred via n + 6Li -> 4He + 3H.",
    "iiserTips": "The neutron gets 4/5ths (80%) of the energy because it is 4 times lighter than the alpha particle.",
    "commonTrap": "Assuming the alpha particle gets most of the energy. The LIGHTER particle always gets the larger share of kinetic energy.",
    "crossRefs": [
      "ch27-mod6-10",
      "ch27-mod5-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-12",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Fusion",
    "title": "Coulomb Repulsion Barrier in Fusion",
    "latex": "V_C = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z_1 Z_2 e^2}{R_1 + R_2} \\approx \\frac{1.44 Z_1 Z_2}{R_1 + R_2}\\ \\mathrm{MeV}",
    "description": "The electrostatic Coulomb barrier that two positively charged nuclei must overcome to approach within nuclear force range (~2 to 3 fm) and undergo fusion.",
    "variables": [
      {
        "symbol": "V_C",
        "meaning": "Coulomb barrier height",
        "unit": "MeV"
      },
      {
        "symbol": "Z_1, Z_2",
        "meaning": "Atomic numbers of colliding nuclei",
        "unit": "dimensionless"
      },
      {
        "symbol": "R_1 + R_2",
        "meaning": "Sum of nuclear contact radii (~3 fm for two hydrogen isotopes)",
        "unit": "fm"
      }
    ],
    "validity": [
      "For two protons: V_C \u2248 1.44 * (1*1) / (1.2 + 1.2) \u2248 0.6 MeV \u2248 600 keV",
      "For D-T: V_C \u2248 1.44 * (1*1) / (1.5 + 1.7) \u2248 0.45 MeV \u2248 450 keV",
      "Classically, overcoming 450 keV requires thermal temperature T ~ 10^9 K!"
    ],
    "examApplication": "Explains why thermonuclear fusion requires extreme temperatures (> 10^7 K in stars, > 10^8 K in reactors) and high plasma densities.",
    "iiserTips": "Real fusion occurs at energies substantially BELOW the classical peak (at ~10-20 keV, T ~ 10^8 K) because of QUANTUM MECHANICAL TUNNELING.",
    "commonTrap": "Assuming fusion cannot occur unless thermal energy equals the classical barrier height. Quantum tunneling allows fusion at temperatures 10 to 30 times lower.",
    "crossRefs": [
      "ch27-mod6-13",
      "ch27-mod4-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-13",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Fusion",
    "title": "Quantum Tunneling in Thermonuclear Fusion",
    "latex": "T_{\\mathrm{tunnel}} \\propto \\exp\\left[-2\\pi \\eta_G\\right] = \\exp\\left[-\\pi \\alpha Z_1 Z_2 \\sqrt{\\frac{2 \\mu c^2}{E}}\\right]",
    "description": "Gamow tunneling probability for two charged nuclei of reduced mass mu colliding with kinetic energy E, explaining how fusion proceeds at core stellar temperatures (~1.5 \u00d7 10^7 K).",
    "variables": [
      {
        "symbol": "T_{\\mathrm{tunnel}}",
        "meaning": "Tunneling penetration probability through Coulomb barrier",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Fine structure constant (~1/137)",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\mu",
        "meaning": "Reduced mass of colliding pair",
        "unit": "kg or MeV/c^2"
      },
      {
        "symbol": "E",
        "meaning": "Center of mass collision kinetic energy",
        "unit": "keV"
      }
    ],
    "validity": [
      "Gamow window: the product of Maxwell-Boltzmann distribution exp(-E/kT) and Gamow tunneling exp(-b/sqrt(E)) creates a narrow optimum energy window",
      "Solar core temperature is ~1.5 \u00d7 10^7 K (k_B T \u2248 1.3 keV), where tunneling probability is ~10^-20 per collision, yet the vast solar mass produces steady 3.8 \u00d7 10^26 Watts"
    ],
    "examApplication": "Conceptual questions explaining why the Sun can shine for billions of years without exploding instantly.",
    "iiserTips": "Without quantum tunneling, stars could never ignite and the Sun would be cold and dark.",
    "commonTrap": "Assuming classical mechanics can explain stellar fusion. Classical physics requires temperatures exceeding 10^9 K.",
    "crossRefs": [
      "ch27-mod6-12",
      "ch27-mod6-14"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod6-14",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Stellar Fusion",
    "title": "Stellar Proton-Proton Chain Net Reaction",
    "latex": "4\\ {}^1_1\\mathrm{H} \\longrightarrow {}^4_2\\mathrm{He} + 2\\ e^{+} + 2\\ \\nu_e + 26.73\\ \\mathrm{MeV}",
    "description": "Net balanced equation for the hydrogen burning proton-proton chain operating in the core of main-sequence stars like the Sun, fusing 4 protons into 1 helium-4 nucleus, 2 positrons, 2 neutrinos, and 26.73 MeV.",
    "variables": [
      {
        "symbol": "4\\ {}^1_1\\mathrm{H}",
        "meaning": "Four initial protons",
        "unit": "nuclei"
      },
      {
        "symbol": "{}^4_2\\mathrm{He}",
        "meaning": "Helium-4 nucleus",
        "unit": "nucleus"
      },
      {
        "symbol": "2\\ e^{+}",
        "meaning": "Two emitted positrons (annihilate with 2 e- to release 4 \u00d7 0.511 = 2.04 MeV)",
        "unit": "leptons"
      },
      {
        "symbol": "2\\ \\nu_e",
        "meaning": "Two solar neutrinos (carry away ~0.59 MeV)",
        "unit": "leptons"
      },
      {
        "symbol": "Q",
        "meaning": "Net energy release: [4*m(1H) - M(4He)]*c^2 = 26.73 MeV",
        "unit": "MeV"
      }
    ],
    "validity": [
      "Delta m = 4(1.007825) - 4.002603 = 0.028697 u",
      "Q = 0.028697 u * 931.494 MeV/u \u2248 26.73 MeV",
      "Net rate-limiting step: p + p -> 2H + e+ + nu_e (weak cross-section is extremely small: mean lifetime of a solar proton is ~10^10 years!)"
    ],
    "examApplication": "Standard calculation of solar mass loss rate: dM/dt = L_sun / c^2 \u2248 3.8 \u00d7 10^26 W / 9 \u00d7 10^16 \u2248 4.2 million tonnes of mass converted to energy every second!",
    "iiserTips": "Notice that solar neutrinos carry away ~0.59 MeV (~2%), leaving ~26.14 MeV retained as thermal solar heat.",
    "commonTrap": "Claiming the Sun loses all its mass rapidly. At 4.2 million tonnes/sec, the Sun has lost only ~0.03% of its total mass over 4.6 billion years.",
    "crossRefs": [
      "ch27-mod6-10",
      "ch27-mod3-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-15",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Energetics",
    "title": "Fission vs Fusion Specific Energy Comparison",
    "latex": "\\left(\\frac{Q}{A}\\right)_{\\mathrm{fusion}} \\approx 3.52\\ \\mathrm{MeV/nucleon} \\quad \\gg \\quad \\left(\\frac{Q}{A}\\right)_{\\mathrm{fission}} \\approx 0.85\\ \\mathrm{MeV/nucleon}",
    "description": "Comparison of energy yield per unit mass (per nucleon) between nuclear fusion and nuclear fission, demonstrating that fusion produces over 4 times more energy per kilogram of fuel than fission.",
    "variables": [
      {
        "symbol": "(Q/A)_{\\mathrm{fusion}}",
        "meaning": "D-T fusion: 17.6 MeV / 5 nucleons \u2248 3.52 MeV/nucleon",
        "unit": "MeV/nucleon"
      },
      {
        "symbol": "(Q/A)_{\\mathrm{fission}}",
        "meaning": "U-235 fission: 200 MeV / 236 nucleons \u2248 0.85 MeV/nucleon",
        "unit": "MeV/nucleon"
      }
    ],
    "validity": [
      "Fission: 200 MeV total per event, but involves 236 nucleons => ~0.85 MeV/nucleon",
      "Fusion: 17.6 MeV total per event, but involves only 5 nucleons => ~3.52 MeV/nucleon",
      "Fusion yields ~4.1 times more energy per gram of fuel than fission"
    ],
    "examApplication": "Frequently tested in IAT comparison questions: 'Which reaction produces more energy PER EVENT? Fission (~200 MeV). Which produces more energy PER GRAM? Fusion (~3.5 MeV/nucleon).'",
    "iiserTips": "PER EVENT: Fission wins (200 MeV vs 17.6 MeV). PER UNIT MASS: Fusion wins (3.52 MeV/amu vs 0.85 MeV/amu).",
    "commonTrap": "Confusing energy per reaction event with energy per unit mass.",
    "crossRefs": [
      "ch27-mod6-05",
      "ch27-mod6-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-16",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Energy Scales",
    "title": "Nuclear vs Chemical Energy Density Scale",
    "latex": "\\frac{E_{\\mathrm{nuclear}}}{E_{\\mathrm{chemical}}} \\sim \\frac{\\mathrm{MeV}}{\\mathrm{eV}} = 10^6",
    "description": "Order of magnitude ratio comparing nuclear reaction energies (~MeV per nucleon) to ordinary molecular chemical combustion energies (~eV per atom).",
    "variables": [
      {
        "symbol": "E_{\\mathrm{nuclear}}",
        "meaning": "Nuclear energy scale (~1 to 200 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "E_{\\mathrm{chemical}}",
        "meaning": "Chemical bond energy scale (~1 to 5 eV)",
        "unit": "eV"
      }
    ],
    "validity": [
      "Ratio is approximately one million (10^6)",
      "1 kg of natural uranium (in a breeder reactor) yields energy equivalent to ~1,500,000 kg (1,500 tonnes) of coal",
      "1 kg of D-T fusion fuel yields energy equivalent to ~10,000,000 kg (10,000 tonnes) of petrol"
    ],
    "examApplication": "Conceptual reasoning on energy density, waste volume, and fuel footprint.",
    "iiserTips": "Nuclear forces are ~100\u00d7 stronger and operate over ~100,000\u00d7 smaller distances, explaining why nuclear energies are a million times greater than chemical bond energies.",
    "commonTrap": "Assuming nuclear and chemical reactions obey different conservation laws. Both obey total relativistic mass-energy conservation; the mass defect in chemistry is simply too small (~10^-9) to measure on ordinary scales.",
    "crossRefs": [
      "ch27-mod3-01",
      "ch27-mod6-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ch27-mod6-17",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Nuclear Energetics",
    "title": "Mass Defect to Energy Efficiency (fraction of rest mass converted)",
    "latex": "\\eta_{\\mathrm{mass}} = \\frac{\\Delta m}{m} = \\begin{cases} 0.08\\% & (\\text{Uranium fission}) \\\\ 0.71\\% & (\\text{Hydrogen fusion}) \\\\ 100\\% & (\\text{Matter-antimatter annihilation}) \\end{cases}",
    "description": "Fraction of fuel rest mass converted directly into kinetic energy across different physical processes.",
    "variables": [
      {
        "symbol": "\\eta_{\\mathrm{mass}}",
        "meaning": "Rest mass conversion efficiency",
        "unit": "dimensionless (%)"
      }
    ],
    "validity": [
      "Fission: Delta m / m = 0.215 u / 236 u \u2248 0.091% \u2248 0.1%",
      "Fusion (4H -> 4He): Delta m / m = 0.0287 u / 4.031 u \u2248 0.71%",
      "Chemical combustion (C + O2 -> CO2): Delta m / m \u2248 10^-8% (completely undetectable)",
      "Matter-antimatter (e+ + e- -> 2 gamma): 100% converted into photons"
    ],
    "examApplication": "Ranking energy sources by mass conversion fraction.",
    "iiserTips": "Fusion converts ~8 times more of its rest mass into energy than fission does.",
    "commonTrap": "Thinking fission converts all of uranium's mass into energy. Only ~0.1% of the uranium mass is converted; ~99.9% remains as mass in the fission fragments.",
    "crossRefs": [
      "ch27-mod6-05",
      "ch27-mod6-14"
    ],
    "isHighYield": false
  },
  {
    "id": "ch27-mod6-18",
    "chapterId": 27,
    "moduleId": 6,
    "category": "Fission Physics",
    "title": "Bohr-Wheeler Fission Fissility Parameter",
    "latex": "x = \\frac{E_C}{2 E_S} = \\frac{a_c Z^2 / A^{1/3}}{2 a_s A^{2/3}} = \\frac{a_c}{2 a_s} \\frac{Z^2}{A} \\approx \\frac{1}{50} \\frac{Z^2}{A}",
    "description": "Bohr and Wheeler's liquid-drop model parameter for spontaneous fission: when Z^2 / A >= ~48 to 50, the Coulomb repulsion overcomes surface tension, causing instant spontaneous fission without a barrier.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Fissility parameter",
        "unit": "dimensionless"
      },
      {
        "symbol": "Z^2 / A",
        "meaning": "Fissility index",
        "unit": "dimensionless"
      },
      {
        "symbol": "E_C",
        "meaning": "Coulomb energy",
        "unit": "MeV"
      },
      {
        "symbol": "E_S",
        "meaning": "Surface energy",
        "unit": "MeV"
      }
    ],
    "validity": [
      "For 238U: Z^2 / A = 92^2 / 238 = 8464 / 238 \u2248 35.6 (finite fission barrier ~6 MeV, long spontaneous fission half-life ~10^16 yr)",
      "For 254Cf: Z^2 / A = 98^2 / 254 \u2248 37.8 (spontaneous fission half-life ~60 days)",
      "For Z^2 / A >= 49: barrier drops to zero; nucleus fissions spontaneously in ~10^-22 s"
    ],
    "examApplication": "Explains why the periodic table terminates around Z ~ 118: superheavy nuclei become completely unstable against spontaneous fission.",
    "iiserTips": "Z^2 / A is the master scaling parameter dictating nuclear fissility.",
    "commonTrap": "Assuming uranium has zero fission barrier. It has a ~6 MeV barrier, which is why thermal neutrons must be absorbed to trigger fission.",
    "crossRefs": [
      "ch27-mod3-16",
      "ch27-mod6-04"
    ],
    "isHighYield": false
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "table-nuclear-composition",
    "title": "Master Table 01: Nuclear Composition & Nuclide Classification",
    "subtitle": "Systematics of A, Z, N, nuclear charge, electron structure, and isotopic classifications",
    "headers": [
      "Nuclide / Classification",
      "Notation ({}^A_Z\\mathrm{X})",
      "Protons (Z)",
      "Neutrons (N = A - Z)",
      "Nuclear Charge (Q)",
      "Physical & Chemical Attributes"
    ],
    "rows": [
      [
        "Protium (Ordinary Hydrogen)",
        "{}^1_1\\mathrm{H}_0",
        "1",
        "0",
        "+1 e",
        "Sole stable nucleus with zero neutrons; simplest atom in universe."
      ],
      [
        "Deuterium (Heavy Hydrogen)",
        "{}^2_1\\mathrm{H}_1 \\text{ (D)}",
        "1",
        "1",
        "+1 e",
        "Isotope of 1H; loosely bound p-n pair (B = 2.22 MeV); basis of heavy water (D2O)."
      ],
      [
        "Tritium (Radioactive Hydrogen)",
        "{}^3_1\\mathrm{H}_2 \\text{ (T)}",
        "1",
        "2",
        "+1 e",
        "Isotope of 1H; beta-minus emitter (T_1/2 = 12.3 yr); key fuel in D-T fusion."
      ],
      [
        "Helium-4 (Alpha Particle)",
        "{}^4_2\\mathrm{He}_2",
        "2",
        "2",
        "+2 e",
        "Doubly-magic nucleus (Z=2, N=2); extremely stable (B/A = 7.07 MeV); emitted in alpha decay."
      ],
      [
        "Carbon-12 (Standard Reference)",
        "{}^{12}_6\\mathrm{C}_6",
        "6",
        "6",
        "+6 e",
        "International mass reference standard: neutral atom defined as exactly 12.000000 u."
      ],
      [
        "Carbon-14 & Nitrogen-14 (Isobars)",
        "{}^{14}_6\\mathrm{C}_8 \\text{ vs } {}^{14}_7\\mathrm{N}_7",
        "6 vs 7",
        "8 vs 7",
        "+6 e vs +7 e",
        "Same mass number A = 14; 14C beta decays to 14N with T_1/2 = 5730 yr (radiocarbon dating)."
      ],
      [
        "Carbon-14 & Oxygen-16 (Isotones)",
        "{}^{14}_6\\mathrm{C}_8 \\text{ vs } {}^{16}_8\\mathrm{O}_8",
        "6 vs 8",
        "8 (Identical)",
        "+6 e vs +8 e",
        "Same neutron number N = 8; completely different elements and mass numbers."
      ],
      [
        "Lead-208 (Doubly-Magic Heavy)",
        "{}^{208}_{82}\\mathrm{Pb}_{126}",
        "82",
        "126",
        "+82 e",
        "Heaviest known stable nuclide; doubly-magic shell closure (Z=82, N=126); terminus of thorium series."
      ],
      [
        "Uranium-235 (Fissile)",
        "{}^{235}_{92}\\mathrm{U}_{143}",
        "92",
        "143",
        "+92 e",
        "Naturally occurring fissile isotope (0.72% natural abundance); fissions with thermal neutrons."
      ],
      [
        "Uranium-238 (Fertile Heavy)",
        "{}^{238}_{92}\\mathrm{U}_{146}",
        "92",
        "146",
        "+92 e",
        "Dominant uranium isotope (99.27%); alpha emitter (T_1/2 = 4.47 Gyr); breeds 239Pu."
      ]
    ],
    "keyTakeaway": "Isotopes share Z (chemistry); Isobars share A (radius/mass number); Isotones share N (neutron number). Only 1H has N = 0."
  },
  {
    "id": "table-nuclear-constants",
    "title": "Master Table 02: Fundamental Nuclear & Subatomic Constants",
    "subtitle": "Authoritative CODATA values, rest energies in MeV, mass equivalents, and key conversions",
    "headers": [
      "Constant / Particle",
      "Symbol",
      "Exact / Defined Value",
      "Energy Equivalent (m c^2)",
      "IISER IAT Practical Role"
    ],
    "rows": [
      [
        "Speed of Light in Vacuum",
        "c",
        "299,792,458 \\text{ m/s (exact)}",
        "-",
        "Universal conversion factor between mass and energy: E = mc^2."
      ],
      [
        "Elementary Charge",
        "e",
        "1.602176634 \\times 10^{-19} \\text{ C (exact)}",
        "-",
        "Charge quantum: proton has +e; alpha particle has +2e."
      ],
      [
        "Unified Atomic Mass Unit",
        "1 \\text{ u}",
        "1.66053906660 \\times 10^{-27} \\text{ kg}",
        "931.49410372 \\text{ MeV}",
        "Standard mass conversion: Delta m (u) * 931.5 MeV gives binding energy."
      ],
      [
        "Proton Rest Mass (bare)",
        "m_p",
        "1.007276466621 \\text{ u} = 1.672622 \\times 10^{-27} \\text{ kg}",
        "938.272088 \\text{ MeV}",
        "Used strictly in bare nuclear mass formulas: Delta m = Z*m_p + N*m_n - M_nucleus."
      ],
      [
        "Neutron Rest Mass (free)",
        "m_n",
        "1.00866491595 \\text{ u} = 1.674927 \\times 10^{-27} \\text{ kg}",
        "939.565421 \\text{ MeV}",
        "Heavier than proton by 1.293 MeV (0.001388 u); drives free neutron beta decay."
      ],
      [
        "Hydrogen-1 Neutral Atom Mass",
        "m_{\\mathrm{H}}",
        "1.00782503223 \\text{ u}",
        "938.783000 \\text{ MeV}",
        "Used in standard neutral atomic mass formulas: Delta m = Z*m_H + N*m_n - M_atom."
      ],
      [
        "Electron Rest Mass",
        "m_e",
        "0.000548579909 \\text{ u} = 9.1093837 \\times 10^{-31} \\text{ kg}",
        "0.510998950 \\text{ MeV} \\approx 0.511 \\text{ MeV}",
        "m_p \u2248 1836.15 m_e. Rest energy 0.511 MeV sets beta-plus threshold 2*m_e*c^2 = 1.022 MeV."
      ],
      [
        "Helium-4 Neutral Atom Mass",
        "M({}^4\\mathrm{He})",
        "4.00260325413 \\text{ u}",
        "3728.401 \\text{ MeV}",
        "Essential for alpha decay Q-value: Q_alpha = (M_X - M_Y - M_He) * 931.5 MeV."
      ],
      [
        "Nuclear Radius Constant",
        "r_0",
        "1.2 \\times 10^{-15} \\text{ m} = 1.2 \\text{ fm}",
        "-",
        "Sets empirical nuclear radius R = r_0 * A^(1/3) and constant nuclear density."
      ],
      [
        "Becquerel & Curie",
        "1 \\text{ Bq}, 1 \\text{ Ci}",
        "1 \\text{ Bq} = 1 \\text{ decay/s}; \\quad 1 \\text{ Ci} = 3.7 \\times 10^{10} \\text{ Bq}",
        "-",
        "Units of radioactive activity A = lambda * N."
      ]
    ],
    "keyTakeaway": "1 u c^2 = 931.494 MeV. m_H (1.007825 u) includes the electron mass m_e, perfectly balancing neutral atomic masses."
  },
  {
    "id": "table-nuclear-size-density",
    "title": "Master Table 03: Nuclear Size, Volume, and Density Matrix",
    "subtitle": "A^(1/3) scaling, nuclear radii, volumes, and proof of constant nuclear density across the periodic table",
    "headers": [
      "Nuclide",
      "Mass Number (A)",
      "Radius R = 1.2 A^{1/3} \\text{ (fm)}",
      "Volume V = \\frac{4}{3}\\pi R^3 \\text{ (fm}^3\\text{)}",
      "Mass M \\approx A m_N \\text{ (kg)}",
      "Nuclear Density \\rho \\text{ (kg/m}^3\\text{)}"
    ],
    "rows": [
      [
        "Hydrogen-1 ({}^1\\mathrm{H})",
        "1",
        "1.20 \\text{ fm}",
        "7.24 \\text{ fm}^3",
        "1.67 \\times 10^{-27} \\text{ kg}",
        "2.31 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Helium-4 ({}^4\\mathrm{He})",
        "4",
        "1.90 \\text{ fm}",
        "28.95 \\text{ fm}^3",
        "6.68 \\times 10^{-27} \\text{ kg}",
        "2.31 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Carbon-12 ({}^{12}\\mathrm{C})",
        "12",
        "2.75 \\text{ fm}",
        "86.86 \\text{ fm}^3",
        "2.00 \\times 10^{-26} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Aluminium-27 ({}^{27}\\mathrm{Al})",
        "27 (3^3)",
        "3.60 \\text{ fm}",
        "195.4 \\text{ fm}^3",
        "4.50 \\times 10^{-26} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Iron-56 ({}^{56}\\mathrm{Fe})",
        "56",
        "4.59 \\text{ fm}",
        "405.3 \\text{ fm}^3",
        "9.33 \\times 10^{-26} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Copper-64 ({}^{64}\\mathrm{Cu})",
        "64 (4^3)",
        "4.80 \\text{ fm}",
        "463.2 \\text{ fm}^3",
        "1.07 \\times 10^{-25} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Tin-125 ({}^{125}\\mathrm{Sn})",
        "125 (5^3)",
        "6.00 \\text{ fm}",
        "904.8 \\text{ fm}^3",
        "2.08 \\times 10^{-25} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Lead-208 ({}^{208}\\mathrm{Pb})",
        "208",
        "7.11 \\text{ fm}",
        "1505 \\text{ fm}^3",
        "3.47 \\times 10^{-25} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ],
      [
        "Uranium-238 ({}^{238}\\mathrm{U})",
        "238",
        "7.44 \\text{ fm}",
        "1722 \\text{ fm}^3",
        "3.97 \\times 10^{-25} \\text{ kg}",
        "2.30 \\times 10^{17} \\text{ kg/m}^3"
      ]
    ],
    "keyTakeaway": "Nuclear density is constant at ~2.3 \u00d7 10^17 kg/m^3 across ALL elements from hydrogen to uranium because mass \u221d A and volume \u221d A."
  },
  {
    "id": "table-mass-defect-binding-energy",
    "title": "Master Table 04: Mass Defect & Binding Energy Reference Standards",
    "subtitle": "Benchmark atomic masses, constituent mass sums, mass defects, total B, and B/A across key nuclides",
    "headers": [
      "Nuclide ({}^A_Z\\mathrm{X})",
      "Neutral Atomic Mass (u)",
      "Constituent Sum (Z m_H + N m_n) (u)",
      "Mass Defect \\Delta m \\text{ (u)}",
      "Total Binding Energy B (MeV)",
      "Binding Energy per Nucleon \\overline{B} (MeV/nucleon)"
    ],
    "rows": [
      [
        "Deuterium ({}^2_1\\mathrm{H})",
        "2.014102 u",
        "2.016490 u",
        "0.002388 u",
        "2.2246 MeV",
        "1.112 MeV/nucleon (Loosely bound)"
      ],
      [
        "Tritium ({}^3_1\\mathrm{H})",
        "3.016049 u",
        "3.025155 u",
        "0.009106 u",
        "8.482 MeV",
        "2.827 MeV/nucleon"
      ],
      [
        "Helium-3 ({}^3_2\\mathrm{He})",
        "3.016029 u",
        "3.024315 u",
        "0.008286 u",
        "7.718 MeV",
        "2.573 MeV/nucleon"
      ],
      [
        "Helium-4 ({}^4_2\\mathrm{He})",
        "4.002603 u",
        "4.032980 u",
        "0.030377 u",
        "28.296 MeV",
        "7.074 MeV/nucleon (Extremely stable)"
      ],
      [
        "Lithium-7 ({}^7_3\\mathrm{Li})",
        "7.016004 u",
        "7.058135 u",
        "0.042131 u",
        "39.245 MeV",
        "5.606 MeV/nucleon"
      ],
      [
        "Carbon-12 ({}^{12}_6\\mathrm{C})",
        "12.000000 u",
        "12.098940 u",
        "0.098940 u",
        "92.162 MeV",
        "7.680 MeV/nucleon"
      ],
      [
        "Oxygen-16 ({}^{16}_8\\mathrm{O})",
        "15.994915 u",
        "16.131920 u",
        "0.137005 u",
        "127.619 MeV",
        "7.976 MeV/nucleon (Doubly-magic)"
      ],
      [
        "Iron-56 ({}^{56}_{26}\\mathrm{Fe})",
        "55.934936 u",
        "56.463397 u",
        "0.528461 u",
        "492.259 MeV",
        "8.790 MeV/nucleon (Peak of stability)"
      ],
      [
        "Nickel-62 ({}^{62}_{28}\\mathrm{Ni})",
        "61.928345 u",
        "62.513708 u",
        "0.585363 u",
        "545.259 MeV",
        "8.794 MeV/nucleon (Absolute highest B/A)"
      ],
      [
        "Uranium-235 ({}^{235}_{92}\\mathrm{U})",
        "235.043930 u",
        "236.958988 u",
        "1.915058 u",
        "1783.87 MeV",
        "7.591 MeV/nucleon (Fissile)"
      ],
      [
        "Uranium-238 ({}^{238}_{92}\\mathrm{U})",
        "238.050788 u",
        "239.984983 u",
        "1.934195 u",
        "1801.69 MeV",
        "7.570 MeV/nucleon (Fertile)"
      ]
    ],
    "keyTakeaway": "Iron-56/Nickel-62 represent the absolute apex of nuclear stability at ~8.79 MeV/nucleon. Fusing light nuclei (<60) or fissioning heavy nuclei (>200) both release energy."
  },
  {
    "id": "table-nuclear-force-comparison",
    "title": "Master Table 05: Nuclear Force vs Fundamental Forces Comparison",
    "subtitle": "Comparative analysis of strength, range, exchange bosons, saturation, and potential forms",
    "headers": [
      "Attribute",
      "Strong Nuclear Force",
      "Electromagnetic (Coulomb) Force",
      "Weak Interaction",
      "Gravitational Force"
    ],
    "rows": [
      [
        "Relative Strength (at ~1 fm)",
        "\\sim 1 \\text{ (Strongest)}",
        "\\sim 10^{-2} = \\frac{1}{137}",
        "\\sim 10^{-7}",
        "\\sim 10^{-38} \\text{ (Completely negligible)}"
      ],
      [
        "Effective Range",
        "Short range: \\sim 1\\text{--}2.5 \\text{ fm} (drops to zero at 3 fm)",
        "Infinite range: \\propto 1/r^2",
        "Extremely short: \\sim 10^{-18} \\text{ m} (sub-nuclear)",
        "Infinite range: \\propto 1/r^2"
      ],
      [
        "Mediating Quantum / Boson",
        "Mesons (\\pi, \\rho, \\omega) residual; Gluons fundamental",
        "Photon (\\gamma, m = 0)",
        "W^+, W^-, Z^0 vector bosons (heavy, ~80-91 GeV)",
        "Graviton (hypothetical, m = 0)"
      ],
      [
        "Charge Dependence",
        "Charge-independent: V_{pp} \\approx V_{nn} \\approx V_{np}",
        "Acts strictly on electric charge; repels like, attracts unlike",
        "Acts on all quarks and leptons; flavor-changing",
        "Universal: acts on all mass-energy"
      ],
      [
        "Saturation Property",
        "Saturates: nucleon interacts only with nearest neighbors",
        "Does NOT saturate: every charge interacts with all charges",
        "Does not saturate",
        "Does not saturate: purely cumulative"
      ],
      [
        "Short-Distance Core",
        "Hard repulsive core below 0.5 fm prevents collapse",
        "Point-like divergence: \\propto 1/r",
        "-",
        "Point-like divergence: \\propto 1/r"
      ],
      [
        "Role in Nucleus",
        "Binds protons and neutrons into stable nuclear matter",
        "Disruptive repulsion among protons driving fission/decay",
        "Drives beta-minus, beta-plus, and electron capture",
        "Zero dynamical significance inside the nucleus"
      ]
    ],
    "keyTakeaway": "Nuclear force is short-range and saturates, whereas Coulomb repulsion is long-range and cumulative across all Z*(Z-1)/2 proton pairs."
  },
  {
    "id": "table-radioactive-taxonomies",
    "title": "Master Table 06: Radioactive Transformation Master Taxonomy",
    "subtitle": "Alpha, Beta-minus, Beta-plus, Electron Capture, and Gamma decay rules, Q-values, and radiation properties",
    "headers": [
      "Decay Mode",
      "Nuclear Transition",
      "\\Delta A, \\Delta Z, \\Delta N",
      "Q-Value (Neutral Atomic Masses)",
      "Emitted Particles",
      "Spectrum & Shielding Penetration"
    ],
    "rows": [
      [
        "Alpha Decay (\\alpha)",
        "{}^A_Z\\mathrm{X} \\to {}^{A-4}_{Z-2}\\mathrm{Y} + {}^4_2\\mathrm{He}",
        "\\Delta A = -4, \\Delta Z = -2, \\Delta N = -2",
        "Q_\\alpha = [M(X) - M(Y) - M({}^4\\mathrm{He})] c^2",
        "Helium-4 nucleus ({}^4_2\\mathrm{He}^{2+})",
        "Discrete line spectrum (2-body). Stopped by sheet of paper or ~5 cm air. High ionization."
      ],
      [
        "Beta-Minus (\\beta^-)",
        "{}^A_Z\\mathrm{X} \\to {}^A_{Z+1}\\mathrm{Y} + e^- + \\bar{\\nu}_e",
        "\\Delta A = 0, \\Delta Z = +1, \\Delta N = -1",
        "Q_{\\beta^-} = [M(X) - M(Y)] c^2",
        "Electron (e^-) + electron antineutrino (\\bar{\\nu}_e)",
        "Continuous spectrum from 0 to Q (3-body). Stopped by few mm aluminium or Perspex."
      ],
      [
        "Beta-Plus (\\beta^+)",
        "{}^A_Z\\mathrm{X} \\to {}^A_{Z-1}\\mathrm{Y} + e^+ + \\nu_e",
        "\\Delta A = 0, \\Delta Z = -1, \\Delta N = +1",
        "Q_{\\beta^+} = [M(X) - M(Y) - 2m_e] c^2",
        "Positron (e^+) + electron neutrino (\\nu_e)",
        "Continuous spectrum. Threshold: [M(X) - M(Y)]c^2 > 1.022 MeV. Produces 511 keV annihilation photons."
      ],
      [
        "Electron Capture (EC)",
        "{}^A_Z\\mathrm{X} + e^- \\to {}^A_{Z-1}\\mathrm{Y} + \\nu_e",
        "\\Delta A = 0, \\Delta Z = -1, \\Delta N = +1",
        "Q_{\\mathrm{EC}} = [M(X) - M(Y)] c^2",
        "Monoenergetic neutrino (\\nu_e) + atomic X-rays",
        "No charged particle emitted. Monoenergetic neutrino. Followed by characteristic X-rays or Auger electrons."
      ],
      [
        "Gamma Decay (\\gamma)",
        "{}^A_Z\\mathrm{X}^* \\to {}^A_Z\\mathrm{X} + \\gamma",
        "\\Delta A = 0, \\Delta Z = 0, \\Delta N = 0",
        "E_\\gamma = h\\nu \\approx E_{\\mathrm{initial}} - E_{\\mathrm{final}}",
        "High-energy electromagnetic photon (\\gamma)",
        "Discrete line spectrum. Highly penetrating; requires several cm of lead or dense concrete."
      ]
    ],
    "keyTakeaway": "Alpha reduces A by 4 and Z by 2; Beta leaves A unchanged; Gamma leaves both A and Z unchanged. Beta-plus requires a 1.022 MeV mass threshold."
  },
  {
    "id": "table-decay-kinetics",
    "title": "Master Table 07: Radioactive Decay Kinetics & Half-Life Chronometry",
    "subtitle": "Step-by-step decay fractions, activity attenuation, elapsed times, and surviving nuclei percentages",
    "headers": [
      "Elapsed Half-Lives (n = t / T_{1/2})",
      "Remaining Fraction N(t)/N_0",
      "Decayed Fraction (1 - N/N_0)",
      "Remaining %",
      "Activity \\mathcal{A}(t)/\\mathcal{A}_0",
      "Elapsed Time in Multiples of T_{1/2} & \\tau"
    ],
    "rows": [
      [
        "n = 0",
        "1",
        "0",
        "100.0%",
        "1.000",
        "0"
      ],
      [
        "n = 0.5 (Fractional)",
        "1 / \\sqrt{2} \\approx 0.7071",
        "0.2929",
        "70.71%",
        "0.7071",
        "0.500 T_{1/2} \\approx 0.347 \\tau"
      ],
      [
        "n = 1 (One Half-Life)",
        "1/2",
        "1/2",
        "50.00%",
        "0.500",
        "1.000 T_{1/2} \\approx 0.693 \\tau"
      ],
      [
        "t = \\tau (One Mean Life)",
        "1/e \\approx 0.3679",
        "1 - 1/e \\approx 0.6321",
        "36.79%",
        "0.3679",
        "1.443 T_{1/2} = 1.000 \\tau"
      ],
      [
        "n = 2 (Two Half-Lives)",
        "1/4",
        "3/4",
        "25.00%",
        "0.250",
        "2.000 T_{1/2} \\approx 1.386 \\tau"
      ],
      [
        "n = 3 (Three Half-Lives)",
        "1/8",
        "7/8",
        "12.50%",
        "0.125",
        "3.000 T_{1/2} \\approx 2.079 \\tau"
      ],
      [
        "n = 4 (Four Half-Lives)",
        "1/16",
        "15/16",
        "6.25%",
        "0.0625",
        "4.000 T_{1/2} \\approx 2.773 \\tau"
      ],
      [
        "n = 5 (Five Half-Lives)",
        "1/32",
        "31/32",
        "3.125%",
        "0.03125",
        "5.000 T_{1/2} \\approx 3.466 \\tau"
      ],
      [
        "n = 6 (Six Half-Lives)",
        "1/64",
        "63/64",
        "1.562%",
        "0.01562",
        "6.000 T_{1/2} \\approx 4.159 \\tau"
      ],
      [
        "n = 10 (Ten Half-Lives)",
        "1/1024 \\approx 9.77 \\times 10^{-4}",
        "99.90%",
        "0.098%",
        "0.000977",
        "10.00 T_{1/2} \\approx 6.931 \\tau (<0.1% remains)"
      ]
    ],
    "keyTakeaway": "After n half-lives, exactly N0 / 2^n remains. After 1 mean life tau, exactly N0 / e (36.8%) remains. Decay never hits absolute zero in finite time."
  },
  {
    "id": "table-nuclear-energy-fission-fusion",
    "title": "Master Table 08: Nuclear Fission vs Fusion Master Energetics",
    "subtitle": "Comparison of reaction mechanisms, fuel density, energy per event, energy per nucleon, and Coulomb barriers",
    "headers": [
      "Attribute",
      "Nuclear Fission",
      "Nuclear Fusion",
      "Chemical Combustion (Coal)"
    ],
    "rows": [
      [
        "Primary Reaction Process",
        "Heavy nucleus absorbs neutron and splits into medium fragments",
        "Light nuclei fuse into a heavier, more tightly bound nucleus",
        "Hydrocarbon molecular oxidation (C + O2 -> CO2)"
      ],
      [
        "Standard Benchmark Reaction",
        "{}^{235}\\mathrm{U} + n \\to {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + 3n + 200\\ \\mathrm{MeV}",
        "{}^2\\mathrm{H} + {}^3\\mathrm{H} \\to {}^4\\mathrm{He} + n + 17.6\\ \\mathrm{MeV}",
        "\\mathrm{C} + \\mathrm{O}_2 \\to \\mathrm{CO}_2 + 4.1\\ \\mathrm{eV}"
      ],
      [
        "Energy Released per Event",
        "\\sim 200\\ \\mathrm{MeV} = 3.2 \\times 10^{-11}\\ \\mathrm{J}",
        "17.6\\ \\mathrm{MeV} = 2.82 \\times 10^{-12}\\ \\mathrm{J}",
        "\\sim 4.1\\ \\mathrm{eV} = 6.6 \\times 10^{-19}\\ \\mathrm{J}"
      ],
      [
        "Energy Released per Nucleon (Q / A)",
        "\\sim 0.85\\ \\mathrm{MeV/nucleon} \\quad (200 / 236)",
        "\\sim 3.52\\ \\mathrm{MeV/nucleon} \\quad (17.6 / 5)",
        "\\sim 10^{-7}\\ \\mathrm{MeV/nucleon}"
      ],
      [
        "Energy Released per 1 kg of Fuel",
        "8.2 \\times 10^{13}\\ \\mathrm{J} \\approx 2.3 \\times 10^7\\ \\mathrm{kWh}",
        "3.4 \\times 10^{14}\\ \\mathrm{J} \\approx 9.4 \\times 10^7\\ \\mathrm{kWh}",
        "3.3 \\times 10^7\\ \\mathrm{J} \\approx 9.2\\ \\mathrm{kWh}"
      ],
      [
        "Fraction of Rest Mass Converted (\\Delta m / m)",
        "\\approx 0.09\\% \\approx 1 / 1100",
        "\\approx 0.71\\% \\approx 1 / 140 (8\\times \\text{ higher than fission})",
        "\\sim 10^{-8}\\%"
      ],
      [
        "Initiating Condition",
        "Zero kinetic threshold: thermal neutrons (0.025 eV) trigger fission",
        "Extreme kinetic threshold: must overcome Coulomb barrier (T > 10^8 K)",
        "Spark or moderate ignition temperature (~600 K)"
      ],
      [
        "Fuel Availability & Waste",
        "Uranium/Thorium finite; produces long-lived radioactive fission waste",
        "Deuterium virtually inexhaustible in ocean; non-toxic helium ash",
        "Abundant fossil reserves; produces greenhouse CO2 and air pollution"
      ]
    ],
    "keyTakeaway": "Per single reaction event: Fission releases more energy (~200 MeV vs ~17.6 MeV). Per unit mass of fuel: Fusion yields ~4\u00d7 more energy (~3.5 MeV/nucleon vs ~0.85 MeV/nucleon)."
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "title": "Nuclear Constituents (Protons & Neutrons)",
    "module": "Module 01",
    "severity": "critical",
    "description": "An atomic nucleus consists strictly of protons and neutrons (nucleons). Electrons do NOT reside permanently inside the nucleus.",
    "trap": "Believing electrons exist inside the nucleus based on outdated proton-electron models. Beta electrons are CREATED at the moment of decay by the weak interaction.",
    "preventionTip": "Nuclear composition is strictly Z protons and N = A - Z neutrons."
  },
  {
    "id": "trap-02",
    "title": "Protium (1H) Has Zero Neutrons",
    "module": "Module 01",
    "severity": "high",
    "description": "Ordinary hydrogen-1 (protium) is the unique stable nuclide with N = 0. Its nucleus is a single bare proton.",
    "trap": "Assuming all chemical elements require at least one neutron for stability. Protium has no neutron.",
    "preventionTip": "For 1H: A = 1, Z = 1, N = 0."
  },
  {
    "id": "trap-03",
    "title": "Atomic Number Z vs Mass Number A",
    "module": "Module 01",
    "severity": "critical",
    "description": "Atomic number Z counts protons; mass number A counts total nucleons (protons + neutrons).",
    "trap": "Inverting A and Z when writing nuclide symbols. In standard notation, mass number A is on top, and Z is on the bottom.",
    "preventionTip": "Always verify: A >= Z. A is the larger integer on top."
  },
  {
    "id": "trap-04",
    "title": "Mass Number A is NOT Physical Atomic Mass",
    "module": "Module 01",
    "severity": "critical",
    "description": "Mass number A is strictly a dimensionless integer. Measured physical atomic mass in u is a non-integer experimental quantity (except 12C = 12.000000 u by definition).",
    "trap": "Using integer A as the mass in mass defect calculations, which falsely yields zero binding energy.",
    "preventionTip": "Always use high-precision experimental atomic masses in u (e.g. 55.934936 u for 56Fe) for binding energy."
  },
  {
    "id": "trap-05",
    "title": "Bare Proton Mass vs Neutral Hydrogen Mass",
    "module": "Module 01",
    "severity": "critical",
    "description": "A bare proton has rest mass m_p = 1.007276 u. A neutral hydrogen-1 atom has mass m_H = 1.007825 u (including its orbital electron).",
    "trap": "Using m_p in mass defect calculations when the nuclide mass is given as neutral atomic mass M_atom.",
    "preventionTip": "With neutral atomic mass M_atom: pair with m_H = 1.007825 u. With bare nuclear mass M_nuc: pair with m_p = 1.007276 u."
  },
  {
    "id": "trap-06",
    "title": "Isotopes, Isobars, and Isotones Distinction",
    "module": "Module 01",
    "severity": "high",
    "description": "Isotopes share Z (same element). Isobars share A (same nucleon count). Isotones share N = A - Z (same neutron count).",
    "trap": "Confusing isotones with isobars in rapid multiple-choice questions.",
    "preventionTip": "Memory anchor: IsotoPes (P for Protons), IsoBars (A for mass number), IsotoNes (N for Neutrons)."
  },
  {
    "id": "trap-07",
    "title": "Nuclear Radius Scales as A^(1/3), NOT A",
    "module": "Module 02",
    "severity": "critical",
    "description": "Nuclear radius obeys R = r_0 A^(1/3). Doubling mass number A does NOT double the radius; it increases radius by only 2^(1/3) \u2248 1.26 (26%).",
    "trap": "Assuming R \u221d A. Radius scales as the CUBE ROOT of mass number.",
    "preventionTip": "To double the nuclear radius, mass number A must increase by 2^3 = 8 times!"
  },
  {
    "id": "trap-08",
    "title": "Nuclear Density is CONSTANT Across All Elements",
    "module": "Module 02",
    "severity": "critical",
    "description": "Nuclear density rho \u2248 2.3 \u00d7 10^17 kg/m^3 is completely independent of mass number A because nuclear mass M \u221d A and nuclear volume V \u221d A.",
    "trap": "Believing uranium nuclei are denser than carbon nuclei because uranium is a heavy metal. Nuclear matter density is identical in both.",
    "preventionTip": "Density ratio rho(Fe) / rho(U) = 1.00. Mass number cancels out algebraically."
  },
  {
    "id": "trap-09",
    "title": "Volume Scales with A; Surface Area Scales with A^(2/3)",
    "module": "Module 02",
    "severity": "high",
    "description": "Nuclear volume V = (4/3)pi r0^3 A scales linearly with A. Nuclear surface area S = 4pi r0^2 A^(2/3) scales as A^(2/3).",
    "trap": "Assuming surface area scales as A^(1/3) or volume scales as A^3.",
    "preventionTip": "Remember: R \u221d A^(1/3) => Area \u221d R^2 \u221d A^(2/3) => Volume \u221d R^3 \u221d A."
  },
  {
    "id": "trap-10",
    "title": "1 u c\u00b2 Energy Equivalent vs Unit Equality",
    "module": "Module 03",
    "severity": "high",
    "description": "The mass-energy conversion factor is 1 u * c^2 = 931.494 MeV. Mass cannot be directly equated to energy without c^2.",
    "trap": "Writing '1 u = 931.5 MeV' without the c^2 factor.",
    "preventionTip": "Always state: 1 u of mass has an energy equivalent of 931.5 MeV."
  },
  {
    "id": "trap-11",
    "title": "Mass Defect is Missing Mass Converted into Binding Energy",
    "module": "Module 03",
    "severity": "critical",
    "description": "The mass of a bound nucleus is ALWAYS less than the sum of its individual free constituent nucleons: M_bound < sum(m_constituents).",
    "trap": "Thinking mass is conserved in nuclear formation. The mass defect Delta m was radiated away as gamma photons when the nucleus formed.",
    "preventionTip": "Delta m = Z*m_p + N*m_n - M_nucleus > 0 for all bound systems."
  },
  {
    "id": "trap-12",
    "title": "Never Mix Neutral Atomic Masses with Bare Protons",
    "module": "Module 03",
    "severity": "critical",
    "description": "Using bare proton mass m_p with neutral atomic mass M_atom creates a severe systematic error of Z * m_e in the mass defect.",
    "trap": "Writing Delta m = Z*m_p + N*m_n - M_atom. This is mathematically corrupt because M_atom contains Z electron masses while m_p contains none.",
    "preventionTip": "Use Delta m = Z*m_H + N*m_n - M_atom. m_H (1.007825 u) includes the electron mass."
  },
  {
    "id": "trap-13",
    "title": "Total Binding Energy B vs Binding Energy per Nucleon B/A",
    "module": "Module 03",
    "severity": "critical",
    "description": "Total binding energy B increases with A (238U has B \u2248 1802 MeV; 56Fe has B \u2248 492 MeV). However, nuclear stability is governed by B/A.",
    "trap": "Claiming 238U is more stable than 56Fe because 238U has more total binding energy. 56Fe has higher B/A (8.79 vs 7.57 MeV/nucleon) and is much more stable.",
    "preventionTip": "Always compare B/A (specific binding energy) when assessing stability."
  },
  {
    "id": "trap-14",
    "title": "Peak of the Binding Energy Curve (Iron-56 / Nickel-62)",
    "module": "Module 03",
    "severity": "critical",
    "description": "The B/A curve reaches its maximum plateau around mass number A ~ 56 to 62 (56Fe at 8.790 MeV/nucleon, 62Ni at 8.794 MeV/nucleon).",
    "trap": "Believing the curve keeps rising indefinitely with A. Beyond iron-nickel, proton Coulomb repulsion causes B/A to decline.",
    "preventionTip": "Iron-56 represents the nuclear dead-end. It can neither release energy by fusion nor by fission."
  },
  {
    "id": "trap-15",
    "title": "High B/A is Not an Absolute Shield Against All Decays",
    "module": "Module 03",
    "severity": "medium",
    "description": "A nuclide with high B/A can still undergo radioactive decay if a transition to a daughter with even higher B/A (or positive Q) is energetically allowed.",
    "trap": "Assuming an isotope with B/A > 7.5 MeV is completely stable. Uranium-238 (B/A = 7.57 MeV) is radioactive and alpha-decays.",
    "preventionTip": "Absolute stability requires that NO decay channel has a positive Q-value."
  },
  {
    "id": "trap-16",
    "title": "Reaction Q-Value from Masses vs from Binding Energies",
    "module": "Module 03",
    "severity": "critical",
    "description": "In terms of rest masses: Q = (M_initial - M_final)*c^2. In terms of binding energies: Q = B_final - B_initial.",
    "trap": "Inverting the subtraction order. Q = B_products - B_reactants. If products are more tightly bound, energy is RELEASED.",
    "preventionTip": "Mass decreases in exothermic reactions (M_i > M_f), but binding energy increases (B_f > B_i)."
  },
  {
    "id": "trap-17",
    "title": "Single Nucleon Separation Energy vs Average Binding Energy B/A",
    "module": "Module 03",
    "severity": "high",
    "description": "Neutron separation energy S_n is the energy required to remove the LAST neutron; it is NOT equal to B/A.",
    "trap": "Assuming removing one neutron requires B/A (~8 MeV). S_n varies widely with pairing and shell effects (e.g. S_n(236U) \u2248 6.5 MeV).",
    "preventionTip": "S_n = B(A, Z) - B(A-1, Z)."
  },
  {
    "id": "trap-18",
    "title": "Strong Nuclear Force Range Cutoff (~2.5 to 3 fm)",
    "module": "Module 04",
    "severity": "critical",
    "description": "The strong nuclear force is strictly short-range. Beyond ~2.5 to 3 fm, it drops exponentially to zero.",
    "trap": "Assuming nuclear attraction follows an inverse-square law like gravity or Coulomb force. Nuclear force is NOT inverse-square.",
    "preventionTip": "Nuclear force is essentially zero at distances greater than 3 femtometres."
  },
  {
    "id": "trap-19",
    "title": "Hard Repulsive Core Below 0.5 to 0.8 fm",
    "module": "Module 04",
    "severity": "critical",
    "description": "At separations smaller than ~0.5 to 0.8 fm, the nuclear force reverses from attraction to intense repulsion, preventing nuclear collapse.",
    "trap": "Describing the nuclear force as purely attractive. Without the repulsive core, nuclei would collapse to a singularity.",
    "preventionTip": "At r \u2248 0.8 fm: potential is minimum and force is zero. For r < 0.8 fm: force is repulsive."
  },
  {
    "id": "trap-20",
    "title": "Nuclear Force Saturation Explains Flat B/A Plateau",
    "module": "Module 04",
    "severity": "high",
    "description": "Because of its short range, each nucleon interacts only with its immediate nearest neighbors (~12 nucleons), saturating its binding capacity.",
    "trap": "Believing volume binding energy scales as A^2. It scales as A, causing B/A to remain nearly constant at ~8.5 MeV.",
    "preventionTip": "Saturation means total volume binding energy is proportional to A, not A*(A-1)."
  },
  {
    "id": "trap-21",
    "title": "Approximate Charge Independence of Nuclear Force",
    "module": "Module 04",
    "severity": "high",
    "description": "After subtracting electromagnetic effects, the strong nuclear interaction is approximately identical for p-p, n-n, and n-p pairs in identical quantum states.",
    "trap": "Assuming nuclear force only acts between protons and neutrons. p-p and n-n pairs experience the exact same strong attraction.",
    "preventionTip": "V_pp(strong) \u2248 V_nn(strong) \u2248 V_np(strong). Protons simply have extra Coulomb repulsion added."
  },
  {
    "id": "trap-22",
    "title": "Cumulative Non-Saturating Coulomb Repulsion",
    "module": "Module 04",
    "severity": "critical",
    "description": "Unlike the nuclear force, electrostatic Coulomb repulsion does NOT saturate; every proton repels all Z-1 other protons.",
    "trap": "Assuming Coulomb repulsion is negligible in heavy nuclei. Coulomb energy scales as Z^2 / A^(1/3), destabilizing nuclei with Z > 82.",
    "preventionTip": "Coulomb repulsion is the sole reason why heavy nuclei have lower B/A and undergo alpha decay and fission."
  },
  {
    "id": "trap-23",
    "title": "Neutron Excess in Heavy Nuclei as 'Nuclear Glue'",
    "module": "Module 04",
    "severity": "high",
    "description": "Heavy nuclei require N/Z \u2248 1.5 to 1.6 because extra neutrons provide additional attractive strong force without contributing destructive Coulomb repulsion.",
    "trap": "Expecting heavy stable nuclei to have N = Z. For A > 40, the valley of stability curves sharply toward neutron excess.",
    "preventionTip": "Lead-208 has 82 protons and 126 neutrons (N/Z = 1.54)."
  },
  {
    "id": "trap-24",
    "title": "Alpha Decay Changes: Delta A = -4, Delta Z = -2",
    "module": "Module 05",
    "severity": "critical",
    "description": "Alpha emission reduces mass number A by 4 and atomic number Z by 2, displacing the daughter two places to the left in the periodic table.",
    "trap": "Forgetting that neutron number also decreases by 2: Delta N = (A-4) - (Z-2) - (A-Z) = -2.",
    "preventionTip": "Alpha particle carries away 2 protons and 2 neutrons: 4_2 He."
  },
  {
    "id": "trap-25",
    "title": "Alpha Particle Carries (A-4)/A of Total Q-Value",
    "module": "Module 05",
    "severity": "high",
    "description": "By linear momentum conservation, the lighter alpha particle takes K_alpha \u2248 Q * (A-4)/A (~98% of Q); the heavy daughter recoils with Q * 4/A (~2%).",
    "trap": "Assuming the alpha particle receives 100% of the Q-value. The daughter recoil kinetic energy K_Y is non-zero (~70-100 keV).",
    "preventionTip": "K_alpha = Q * (M_Y / (M_Y + m_alpha)) \u2248 Q * (A-4) / A."
  },
  {
    "id": "trap-26",
    "title": "Beta-Minus Decay Emits an ANTINEUTRINO",
    "module": "Module 05",
    "severity": "critical",
    "description": "In beta-minus decay (n -> p + e- + nu_bar), an electron antineutrino MUST be emitted to conserve lepton number (L = 0 -> 0 + 1 - 1 = 0).",
    "trap": "Writing beta-minus decay with a regular neutrino nu_e instead of an antineutrino nu_bar_e.",
    "preventionTip": "Beta-minus (electron) emits ANTINEUTRINO. Beta-plus (positron) emits NEUTRINO."
  },
  {
    "id": "trap-27",
    "title": "Beta Decay Leaves Mass Number A Unchanged (Delta A = 0)",
    "module": "Module 05",
    "severity": "critical",
    "description": "Beta decay is an isobaric transition: a nucleon changes flavor (n -> p or p -> n), so total nucleon count A is strictly constant.",
    "trap": "Changing mass number A during beta decay. A NEVER changes in beta decay; only Z changes by \u00b11.",
    "preventionTip": "Delta A = 0 for beta-minus, beta-plus, and electron capture."
  },
  {
    "id": "trap-28",
    "title": "Beta-Minus Q-Value Needs NO Electron Mass Subtraction",
    "module": "Module 05",
    "severity": "critical",
    "description": "When using neutral atomic masses, Q_beta- = [M_atom(Z) - M_atom(Z+1)] * c^2. The electron mass cancels out algebraically.",
    "trap": "Subtracting m_e or 2*m_e in beta-minus decay when using neutral atomic masses. No electron mass is subtracted.",
    "preventionTip": "In beta-minus: Q = (M_parent - M_daughter) * 931.5 MeV. Simple mass difference!"
  },
  {
    "id": "trap-29",
    "title": "Beta-Plus Decay Requires 2m_e c\u00b2 Threshold (1.022 MeV)",
    "module": "Module 05",
    "severity": "critical",
    "description": "In beta-plus decay using neutral atomic masses, Q_beta+ = [M_atom(Z) - M_atom(Z-1) - 2 m_e] * c^2. Spontaneous decay requires mass difference > 1.022 MeV.",
    "trap": "Forgetting to subtract 2*m_e c^2 (1.022 MeV) in beta-plus calculations with neutral atomic masses.",
    "preventionTip": "Beta-plus requires [M(Z) - M(Z-1)]*c^2 > 1.022 MeV. If between 0 and 1.022 MeV, only Electron Capture can occur."
  },
  {
    "id": "trap-30",
    "title": "Continuous Beta Spectrum vs Discrete Alpha Spectrum",
    "module": "Module 05",
    "severity": "high",
    "description": "Alpha decay is a 2-body decay yielding discrete monoenergetic lines. Beta decay is a 3-body decay, sharing energy continuously between electron and neutrino.",
    "trap": "Believing all beta electrons from a nuclide have energy equal to Q. Q is the MAXIMUM end-point energy; average energy is ~Q/3.",
    "preventionTip": "Beta spectrum is continuous from 0 up to end-point Q_beta."
  },
  {
    "id": "trap-31",
    "title": "Gamma Decay Leaves BOTH A and Z Unchanged",
    "module": "Module 05",
    "severity": "high",
    "description": "Gamma decay (X* -> X + gamma) is an electromagnetic de-excitation of an isomer. Neither A nor Z changes.",
    "trap": "Confusing gamma emission with alpha or beta decay. Gamma decay causes ZERO change in chemical identity or mass number.",
    "preventionTip": "Delta A = 0, Delta Z = 0, Delta N = 0."
  },
  {
    "id": "trap-32",
    "title": "Radioactivity is Purely Statistical",
    "module": "Module 05",
    "severity": "medium",
    "description": "The decay constant lambda represents the probability per unit time that a nucleus will disintegrate. It is impossible to predict when an individual nucleus will decay.",
    "trap": "Assuming the last remaining nucleus will decay precisely at t = T_1/2. Individual decays are stochastic.",
    "preventionTip": "Decay formulas apply to macroscopic ensembles of large numbers of nuclei (N >> 1)."
  },
  {
    "id": "trap-33",
    "title": "Half-Life is INDEPENDENT of Initial Amount N0",
    "module": "Module 05",
    "severity": "high",
    "description": "The time required for 50% of nuclei to decay is always T_1/2 = 0.693 / lambda, regardless of whether you start with 1 gram or 1 kilogram.",
    "trap": "Thinking larger samples take longer to reach half their mass. Half-life is an invariant constant.",
    "preventionTip": "T_1/2 is independent of initial sample size."
  },
  {
    "id": "trap-34",
    "title": "Activity Measures Rate, NOT Number of Remaining Nuclei",
    "module": "Module 05",
    "severity": "critical",
    "description": "Activity A = lambda * N is the decay rate in disintegrations per second (Bq). A small mass of a short-lived isotope can have much higher activity than a huge mass of a long-lived isotope.",
    "trap": "Assuming an isotope with larger mass always has higher activity. Activity depends critically on lambda = 0.693 / T_1/2.",
    "preventionTip": "1 mg of 226Ra (T_1/2 = 1600 yr) has higher activity than 1 kg of 238U (T_1/2 = 4.5 Gyr)."
  },
  {
    "id": "trap-35",
    "title": "Decay Constant in Activity MUST Be in s^-1 for Becquerels",
    "module": "Module 05",
    "severity": "critical",
    "description": "In A = lambda * N, the unit of activity Becquerel (Bq) is defined as 1 disintegration per SECOND. Therefore, lambda must be in s^-1.",
    "trap": "Multiplying N by lambda expressed in year^-1 or day^-1 and calling the result Becquerels.",
    "preventionTip": "Always convert: lambda(s^-1) = 0.693147 / T_1/2(seconds)."
  },
  {
    "id": "trap-36",
    "title": "Mean Lifetime tau is 44.3% Longer Than Half-Life",
    "module": "Module 05",
    "severity": "high",
    "description": "Mean life tau = 1/lambda = T_1/2 / ln(2) \u2248 1.4427 * T_1/2. Average life is always strictly greater than half-life.",
    "trap": "Equating mean life to half-life. At t = tau, exactly 1/e \u2248 36.8% remains (whereas at t = T_1/2, 50% remains).",
    "preventionTip": "tau = 1.443 * T_1/2. Nuclei that live beyond T_1/2 pull the average lifespan up."
  },
  {
    "id": "trap-37",
    "title": "After n Half-Lives, Exactly N0 / 2^n Remains",
    "module": "Module 05",
    "severity": "high",
    "description": "After 1 half-life: 50% remains. After 2: 25%. After 3: 12.5%. After 4: 6.25%. After 10: ~0.1%.",
    "trap": "Believing 100% has decayed after 2 half-lives.",
    "preventionTip": "Decayed percentage after n half-lives is: 100 * (1 - 1/2^n)%."
  },
  {
    "id": "trap-38",
    "title": "Activity is NOT Absorbed Biological Dose",
    "module": "Module 05",
    "severity": "medium",
    "description": "Activity in Becquerels (Bq) measures disintegrations per second. Absorbed dose is measured in Grays (1 Gy = 1 J/kg); biological equivalent dose is in Sieverts (Sv).",
    "trap": "Conflating Bq with Sv. 1 Bq of alpha radiation inside living tissue causes vastly more biological damage than 1 Bq of gamma radiation.",
    "preventionTip": "Bq = emission rate; Gy = energy absorbed per kg; Sv = biological damage."
  },
  {
    "id": "trap-39",
    "title": "Nuclear Fission Splits Heavy Nuclei; Fusion Combines Light Nuclei",
    "module": "Module 06",
    "severity": "critical",
    "description": "Fission splits heavy nuclei (A > 200) into medium-mass fragments. Fusion combines light nuclei (A < 30) into heavier products.",
    "trap": "Confusing the directions of fission and fusion on the B/A curve.",
    "preventionTip": "Both processes move TOWARD the iron-nickel peak (A ~ 56) where B/A is highest."
  },
  {
    "id": "trap-40",
    "title": "Not Every Fission or Fusion Reaction Releases Energy",
    "module": "Module 06",
    "severity": "high",
    "description": "Fission is exothermic ONLY for heavy nuclei (A > ~120). Fusion is exothermic ONLY for light nuclei (A < ~60). Fission of light nuclei or fusion of heavy nuclei is strictly endothermic.",
    "trap": "Assuming fusing any two elements releases energy. Fusing iron requires net energy input.",
    "preventionTip": "Check Q = B_products - B_reactants. If negative, the reaction consumes energy."
  },
  {
    "id": "trap-41",
    "title": "Fission of U-235 Releases ~200 MeV per Event",
    "module": "Module 06",
    "severity": "critical",
    "description": "Each U-235 fission event releases approximately 200 MeV \u2248 3.204 \u00d7 10^-11 J, mostly as fragment kinetic energy (~167 MeV).",
    "trap": "Confusing energy per event (~200 MeV) with energy per nucleon (~0.85 MeV/nucleon).",
    "preventionTip": "200 MeV per fission is ~50,000,000\u00d7 more energy than burning a carbon atom (4 eV)."
  },
  {
    "id": "trap-42",
    "title": "Electrical Power vs Thermal Fission Power",
    "module": "Module 06",
    "severity": "high",
    "description": "In a nuclear power plant, electrical power P_elec = eta * P_thermal, where thermodynamic efficiency eta is typically ~30% to 35%.",
    "trap": "Equating reactor electrical output to total fission energy. A 1000 MW_e plant produces ~3000 MW of fission heat.",
    "preventionTip": "Always divide electrical power by efficiency eta to get the nuclear fission rate."
  },
  {
    "id": "trap-43",
    "title": "Chain Reaction Multiplication Factor k_eff = 1 for Steady Power",
    "module": "Module 06",
    "severity": "high",
    "description": "A commercial nuclear reactor operates at EXACTLY k_eff = 1.0000 (critical). Subcritical (k < 1) shuts down; supercritical (k > 1) ramps power up.",
    "trap": "Believing a operating power plant has k > 1. If k > 1 continuously, power would grow exponentially.",
    "preventionTip": "Control rods maintain k_eff = 1.0000 during steady-state electricity production."
  },
  {
    "id": "trap-44",
    "title": "D-T Fusion Yields ~17.6 MeV per Event (~3.5 MeV/nucleon)",
    "module": "Module 06",
    "severity": "critical",
    "description": "Deuterium-tritium fusion (2H + 3H -> 4He + n) releases 17.59 MeV. The neutron gets 80% (14.1 MeV) and the alpha particle gets 20% (3.5 MeV).",
    "trap": "Thinking the alpha particle gets most of the energy. In two-body decay/fusion, the LIGHTER particle (neutron) gets 80% of the energy.",
    "preventionTip": "K_n = Q * (4/5) \u2248 14.1 MeV; K_alpha = Q * (1/5) \u2248 3.5 MeV."
  },
  {
    "id": "trap-45",
    "title": "Fusion Yields ~4\u00d7 More Energy per GRAM Than Fission",
    "module": "Module 06",
    "severity": "critical",
    "description": "Per reaction event: Fission releases more energy (200 MeV vs 17.6 MeV). Per unit mass of fuel: Fusion yields ~4.1\u00d7 more energy (3.52 MeV/amu vs 0.85 MeV/amu).",
    "trap": "Answering 'fission' when asked which reaction produces more energy per kilogram of fuel.",
    "preventionTip": "Per event: Fission wins. Per gram: Fusion wins by over 4 to 1."
  },
  {
    "id": "trap-46",
    "title": "Quantum Tunneling Enables Thermonuclear Fusion at Lower Temperatures",
    "module": "Module 06",
    "severity": "high",
    "description": "Classical Coulomb barrier for D-T is ~450 keV (T ~ 10^9 K). Quantum tunneling allows fusion to proceed at ~10-20 keV (T ~ 10^8 K in reactors, 1.5 \u00d7 10^7 K in Sun).",
    "trap": "Assuming nuclei must classically surmount the peak of the Coulomb barrier. Quantum mechanical wave tunneling penetrates the barrier.",
    "preventionTip": "The Gamow window combines Maxwell-Boltzmann tail with tunneling probability."
  },
  {
    "id": "trap-47",
    "title": "Mass Conversion Efficiency: Fusion Converts 0.7%, Fission Converts 0.09%",
    "module": "Module 06",
    "severity": "medium",
    "description": "Neither fission nor fusion destroys all mass. Fission converts ~0.09% of uranium mass; fusion converts ~0.71% of hydrogen mass.",
    "trap": "Believing nuclear fission destroys 100% of the uranium atom. Over 99.9% of the mass remains in the fission fragments.",
    "preventionTip": "Only matter-antimatter annihilation converts 100% of rest mass into energy."
  },
  {
    "id": "trap-48",
    "title": "Free Neutron Decay vs Bound Neutron Stability",
    "module": "Module 05",
    "severity": "high",
    "description": "An isolated free neutron is radioactive and beta decays with half-life \u2248 10.2 minutes (n -> p + e- + nu_bar). Inside stable nuclei, bound neutrons are permanently stable.",
    "trap": "Assuming neutrons are stable particles like protons. A free neutron decays in ~10 minutes.",
    "preventionTip": "Nuclear binding energy offsets the 1.29 MeV neutron-proton mass difference, stabilizing bound neutrons."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "testName": "Test A: Nuclear Composition of Uranium-235 (235_92 U)",
    "formulaUsed": "A = Z + N \\implies N = A - Z",
    "inputValues": "A = 235, Z = 92",
    "stepByStep": [
      "Protons Z = 92",
      "Neutrons N = 235 - 92 = 143",
      "Total nucleons A = 92 + 143 = 235"
    ],
    "expectedResult": "Protons = 92, Neutrons = 143",
    "tolerance": "Exact integers",
    "status": "PASSED"
  },
  {
    "id": "test-b",
    "testName": "Test B: Nuclear Composition of Carbon-14 (14_6 C)",
    "formulaUsed": "N = A - Z",
    "inputValues": "A = 14, Z = 6",
    "stepByStep": [
      "Protons Z = 6",
      "Neutrons N = 14 - 6 = 8"
    ],
    "expectedResult": "6 Protons, 8 Neutrons",
    "tolerance": "Exact integers",
    "status": "PASSED"
  },
  {
    "id": "test-c",
    "testName": "Test C: Isotones Verification (Carbon-14 & Oxygen-16)",
    "formulaUsed": "N_1 = A_1 - Z_1, \\quad N_2 = A_2 - Z_2",
    "inputValues": "14C: A=14, Z=6; 16O: A=16, Z=8",
    "stepByStep": [
      "N(14C) = 14 - 6 = 8",
      "N(16O) = 16 - 8 = 8",
      "N(14C) = N(16O) = 8 => Isotones confirmed"
    ],
    "expectedResult": "Both have exactly 8 neutrons (Isotones)",
    "tolerance": "Exact integer",
    "status": "PASSED"
  },
  {
    "id": "test-d",
    "testName": "Test D: Helium Nuclear Net Electric Charge",
    "formulaUsed": "Q = +Z e",
    "inputValues": "Z = 2, e = 1.602176634 \\times 10^{-19} \\text{ C}",
    "stepByStep": [
      "Q = +2 \\times 1.602176634 \\times 10^{-19} \\text{ C}",
      "Q = +3.204353268 \\times 10^{-19} \\text{ C}"
    ],
    "expectedResult": "+3.204 x 10^-19 C",
    "tolerance": "\u00b1 0.001 x 10^-19 C",
    "status": "PASSED"
  },
  {
    "id": "test-e",
    "testName": "Test E: Nuclear Radius for Aluminium-27 (A = 27)",
    "formulaUsed": "R = r_0 A^{1/3}",
    "inputValues": "r_0 = 1.2 \\text{ fm}, A = 27",
    "stepByStep": [
      "A^{1/3} = 27^{1/3} = 3.0",
      "R = 1.2 \\text{ fm} \\times 3.0 = 3.60 \\text{ fm} = 3.6 \\times 10^{-15} \\text{ m}"
    ],
    "expectedResult": "3.60 fm",
    "tolerance": "\u00b1 0.01 fm",
    "status": "PASSED"
  },
  {
    "id": "test-f",
    "testName": "Test F: Nuclear Radius for Copper-64 (A = 64)",
    "formulaUsed": "R = r_0 A^{1/3}",
    "inputValues": "r_0 = 1.2 \\text{ fm}, A = 64",
    "stepByStep": [
      "A^{1/3} = 64^{1/3} = 4.0",
      "R = 1.2 \\text{ fm} \\times 4.0 = 4.80 \\text{ fm}"
    ],
    "expectedResult": "4.80 fm",
    "tolerance": "\u00b1 0.01 fm",
    "status": "PASSED"
  },
  {
    "id": "test-g",
    "testName": "Test G: Nuclear Radius for Tin-125 (A = 125)",
    "formulaUsed": "R = r_0 A^{1/3}",
    "inputValues": "r_0 = 1.2 \\text{ fm}, A = 125",
    "stepByStep": [
      "A^{1/3} = 125^{1/3} = 5.0",
      "R = 1.2 \\text{ fm} \\times 5.0 = 6.00 \\text{ fm}"
    ],
    "expectedResult": "6.00 fm",
    "tolerance": "\u00b1 0.01 fm",
    "status": "PASSED"
  },
  {
    "id": "test-h",
    "testName": "Test H: Nuclear Radius Ratio (A = 64 vs A = 8)",
    "formulaUsed": "\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}",
    "inputValues": "A_1 = 64, A_2 = 8",
    "stepByStep": [
      "\\frac{A_1}{A_2} = \\frac{64}{8} = 8.0",
      "\\frac{R_1}{R_2} = (8.0)^{1/3} = 2.00"
    ],
    "expectedResult": "2.00 (Radius doubles)",
    "tolerance": "\u00b1 0.001",
    "status": "PASSED"
  },
  {
    "id": "test-i",
    "testName": "Test I: Nuclear Volume Ratio (A = 64 vs A = 8)",
    "formulaUsed": "\\frac{V_1}{V_2} = \\frac{A_1}{A_2}",
    "inputValues": "A_1 = 64, A_2 = 8",
    "stepByStep": [
      "\\frac{V_1}{V_2} = \\frac{64}{8} = 8.00"
    ],
    "expectedResult": "8.00 (Volume increases 8x)",
    "tolerance": "Exact integer",
    "status": "PASSED"
  },
  {
    "id": "test-j",
    "testName": "Test J: Constant Nuclear Density Calculation",
    "formulaUsed": "\\rho = \\frac{3 m_N}{4\\pi r_0^3}",
    "inputValues": "m_N = 1.66054 \\times 10^{-27} \\text{ kg}, r_0 = 1.2 \\times 10^{-15} \\text{ m}",
    "stepByStep": [
      "r_0^3 = (1.2 \\times 10^{-15})^3 = 1.728 \\times 10^{-45} \\text{ m}^3",
      "4\\pi r_0^3 / 3 = \\frac{4\\pi \\times 1.728 \\times 10^{-45}}{3} = 7.238 \\times 10^{-45} \\text{ m}^3",
      "\\rho = \\frac{1.66054 \\times 10^{-27}}{7.238 \\times 10^{-45}} \\approx 2.294 \\times 10^{17} \\text{ kg/m}^3"
    ],
    "expectedResult": "2.29 x 10^17 kg/m^3",
    "tolerance": "\u00b1 0.05 x 10^17 kg/m^3",
    "status": "PASSED"
  },
  {
    "id": "test-k",
    "testName": "Test K: Mass-Energy Equivalent for 0.010 u Mass Defect",
    "formulaUsed": "E = \\Delta m(\\mathrm{u}) \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "\\Delta m = 0.010 \\text{ u}",
    "stepByStep": [
      "E = 0.010 \\times 931.4941 \\text{ MeV}",
      "E = 9.31494 \\text{ MeV}"
    ],
    "expectedResult": "9.315 MeV",
    "tolerance": "\u00b1 0.005 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-l",
    "testName": "Test L: Mass-Energy Conversion in Joules for 1 Microgram",
    "formulaUsed": "E = \\Delta m \\cdot c^2",
    "inputValues": "\\Delta m = 10^{-6} \\text{ kg}, c = 2.99792458 \\times 10^8 \\text{ m/s}",
    "stepByStep": [
      "c^2 = 8.98755 \\times 10^{16} \\text{ m}^2/\\text{s}^2",
      "E = 10^{-6} \\times 8.98755 \\times 10^{16} = 8.98755 \\times 10^{10} \\text{ J} \\approx 89.88 \\text{ GJ}"
    ],
    "expectedResult": "8.988 x 10^10 J (89.9 GJ)",
    "tolerance": "\u00b1 0.01 x 10^10 J",
    "status": "PASSED"
  },
  {
    "id": "test-m",
    "testName": "Test M: Deuteron (2H) Binding Energy",
    "formulaUsed": "B = [m_{\\mathrm{H}} + m_n - M({}^2\\mathrm{H})] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "m_H = 1.007825 u, m_n = 1.008665 u, M(2H) = 2.014102 u",
    "stepByStep": [
      "m_H + m_n = 1.007825 + 1.008665 = 2.016490 u",
      "\\Delta m = 2.016490 - 2.014102 = 0.002388 u",
      "B = 0.002388 \\times 931.494 = 2.2244 \\text{ MeV} \\approx 2.225 \\text{ MeV}"
    ],
    "expectedResult": "2.225 MeV",
    "tolerance": "\u00b1 0.005 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-n",
    "testName": "Test N: Helium-4 (4He) Total Binding Energy",
    "formulaUsed": "B = [2 m_{\\mathrm{H}} + 2 m_n - M({}^4\\mathrm{He})] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "m_H = 1.007825 u, m_n = 1.008665 u, M(4He) = 4.002603 u",
    "stepByStep": [
      "2 m_H + 2 m_n = 2(1.007825) + 2(1.008665) = 4.032980 u",
      "\\Delta m = 4.032980 - 4.002603 = 0.030377 u",
      "B = 0.030377 \\times 931.494 = 28.296 \\text{ MeV}"
    ],
    "expectedResult": "28.296 MeV",
    "tolerance": "\u00b1 0.01 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-o",
    "testName": "Test O: Helium-4 Binding Energy per Nucleon",
    "formulaUsed": "\\overline{B} = \\frac{B}{A}",
    "inputValues": "B = 28.296 \\text{ MeV}, A = 4",
    "stepByStep": [
      "\\overline{B} = \\frac{28.296}{4} = 7.074 \\text{ MeV/nucleon}"
    ],
    "expectedResult": "7.074 MeV/nucleon",
    "tolerance": "\u00b1 0.005 MeV/nucleon",
    "status": "PASSED"
  },
  {
    "id": "test-p",
    "testName": "Test P: Carbon-12 Total Binding Energy",
    "formulaUsed": "B = [6 m_{\\mathrm{H}} + 6 m_n - 12.000000] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "m_H = 1.007825 u, m_n = 1.008665 u, M(12C) = 12.000000 u",
    "stepByStep": [
      "6 m_H + 6 m_n = 6(1.007825) + 6(1.008665) = 12.098940 u",
      "\\Delta m = 12.098940 - 12.000000 = 0.098940 u",
      "B = 0.098940 \\times 931.494 = 92.162 \\text{ MeV}"
    ],
    "expectedResult": "92.162 MeV",
    "tolerance": "\u00b1 0.02 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-q",
    "testName": "Test Q: Carbon-12 Binding Energy per Nucleon",
    "formulaUsed": "\\overline{B} = \\frac{B}{12}",
    "inputValues": "B = 92.162 \\text{ MeV}, A = 12",
    "stepByStep": [
      "\\overline{B} = \\frac{92.162}{12} = 7.680 \\text{ MeV/nucleon}"
    ],
    "expectedResult": "7.680 MeV/nucleon",
    "tolerance": "\u00b1 0.005 MeV/nucleon",
    "status": "PASSED"
  },
  {
    "id": "test-r",
    "testName": "Test R: Iron-56 Total Binding Energy",
    "formulaUsed": "B = [26 m_{\\mathrm{H}} + 30 m_n - M({}^{56}\\mathrm{Fe})] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "m_H = 1.007825 u, m_n = 1.008665 u, M(56Fe) = 55.934936 u",
    "stepByStep": [
      "26 m_H + 30 m_n = 26(1.007825) + 30(1.008665) = 26.203450 + 30.259950 = 56.463400 u",
      "\\Delta m = 56.463400 - 55.934936 = 0.528464 u",
      "B = 0.528464 \\times 931.494 = 492.261 \\text{ MeV}"
    ],
    "expectedResult": "492.26 MeV",
    "tolerance": "\u00b1 0.1 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-s",
    "testName": "Test S: Iron-56 Binding Energy per Nucleon",
    "formulaUsed": "\\overline{B} = \\frac{B}{56}",
    "inputValues": "B = 492.261 \\text{ MeV}, A = 56",
    "stepByStep": [
      "\\overline{B} = \\frac{492.261}{56} \\approx 8.79038 \\text{ MeV/nucleon}"
    ],
    "expectedResult": "8.790 MeV/nucleon (Peak of stability)",
    "tolerance": "\u00b1 0.005 MeV/nucleon",
    "status": "PASSED"
  },
  {
    "id": "test-t",
    "testName": "Test T: Uranium-238 Alpha Decay Conservation",
    "formulaUsed": "{}^{238}_{92}\\mathrm{U} \\to {}^{234}_{90}\\mathrm{Th} + {}^4_2\\mathrm{He}",
    "inputValues": "Parent: A=238, Z=92; Daughter: A=234, Z=90; Alpha: A=4, Z=2",
    "stepByStep": [
      "Nucleon balance: 238 = 234 + 4 = 238 (conserved)",
      "Charge balance: 92 = 90 + 2 = 92 (conserved)"
    ],
    "expectedResult": "Strictly balanced (Delta A = -4, Delta Z = -2)",
    "tolerance": "Exact balance",
    "status": "PASSED"
  },
  {
    "id": "test-u",
    "testName": "Test U: Uranium-238 Alpha Decay Q-Value",
    "formulaUsed": "Q_\\alpha = [M(238U) - M(234Th) - M(4He)] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "M(238U) = 238.050788 u, M(234Th) = 234.043601 u, M(4He) = 4.002603 u",
    "stepByStep": [
      "M(234Th) + M(4He) = 234.043601 + 4.002603 = 238.046204 u",
      "\\Delta M = 238.050788 - 238.046204 = 0.004584 u",
      "Q_\\alpha = 0.004584 \\times 931.494 = 4.270 \\text{ MeV}"
    ],
    "expectedResult": "4.27 MeV",
    "tolerance": "\u00b1 0.02 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-v",
    "testName": "Test V: Alpha Particle Kinetic Energy Share in 238U Decay",
    "formulaUsed": "K_\\alpha \\approx Q_\\alpha \\frac{A - 4}{A}",
    "inputValues": "Q_\\alpha = 4.270 \\text{ MeV}, A = 238",
    "stepByStep": [
      "K_\\alpha = 4.270 \\times \\frac{234}{238} = 4.270 \\times 0.983193 \\approx 4.198 \\text{ MeV}",
      "Recoil energy of 234Th: K_Th = 4.270 - 4.198 = 0.072 \\text{ MeV} = 72 \\text{ keV}"
    ],
    "expectedResult": "4.198 MeV (Alpha gets ~98.3% of energy)",
    "tolerance": "\u00b1 0.01 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-w",
    "testName": "Test W: Carbon-14 Beta-Minus Decay Conservation",
    "formulaUsed": "{}^{14}_6\\mathrm{C} \\to {}^{14}_7\\mathrm{N} + e^- + \\bar{\\nu}_e",
    "inputValues": "Parent: 14C (A=14, Z=6); Daughter: 14N (A=14, Z=7)",
    "stepByStep": [
      "A balance: 14 = 14 + 0 + 0 = 14",
      "Z balance: 6 = 7 + (-1) + 0 = 6",
      "Lepton number: 0 = 0 + (+1) + (-1) = 0"
    ],
    "expectedResult": "Strictly balanced (Delta A = 0, Delta Z = +1)",
    "tolerance": "Exact balance",
    "status": "PASSED"
  },
  {
    "id": "test-x",
    "testName": "Test X: Carbon-14 Beta-Minus Q-Value",
    "formulaUsed": "Q_{\\beta^-} = [M({}^{14}\\mathrm{C}) - M({}^{14}\\mathrm{N})] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "M(14C) = 14.003242 u, M(14N) = 14.003074 u",
    "stepByStep": [
      "\\Delta M = 14.003242 - 14.003074 = 0.000168 u",
      "Q_{\\beta^-} = 0.000168 \\times 931.494 = 0.1565 \\text{ MeV} = 156.5 \\text{ keV}"
    ],
    "expectedResult": "0.1565 MeV (156.5 keV)",
    "tolerance": "\u00b1 0.002 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-y",
    "testName": "Test Y: Positron Emission Energy Threshold (2 m_e c\u00b2)",
    "formulaUsed": "E_{\\mathrm{threshold}} = 2 m_e c^2",
    "inputValues": "m_e c^2 = 0.510999 \\text{ MeV}",
    "stepByStep": [
      "E_{\\mathrm{threshold}} = 2 \\times 0.510999 \\text{ MeV} = 1.021998 \\text{ MeV} \\approx 1.022 \\text{ MeV}"
    ],
    "expectedResult": "1.022 MeV (Threshold for beta-plus)",
    "tolerance": "\u00b1 0.001 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-z",
    "testName": "Test Z: Gamma Decay Conservation",
    "formulaUsed": "{}^{A}_Z\\mathrm{X}^* \\to {}^A_Z\\mathrm{X} + \\gamma",
    "inputValues": "Excited state X* de-excites to ground state X",
    "stepByStep": [
      "Delta A = 0 strictly",
      "Delta Z = 0 strictly",
      "Delta N = 0 strictly"
    ],
    "expectedResult": "Delta A = 0, Delta Z = 0",
    "tolerance": "Exact invariance",
    "status": "PASSED"
  },
  {
    "id": "test-aa",
    "testName": "Test AA: Decay Constant for 8-Day Half-Life (Iodine-131)",
    "formulaUsed": "\\lambda = \\frac{\\ln 2}{T_{1/2}}",
    "inputValues": "T_{1/2} = 8.02 \\text{ days} = 8.02 \\times 86400 \\text{ s} = 692,928 \\text{ s}",
    "stepByStep": [
      "\\lambda(\\text{day}^{-1}) = \\frac{0.693147}{8.02} \\approx 0.086427 \\text{ day}^{-1}",
      "\\lambda(\\text{s}^{-1}) = \\frac{0.693147}{692928 \\text{ s}} \\approx 1.0003 \\times 10^{-6} \\text{ s}^{-1}"
    ],
    "expectedResult": "0.0864 day^-1 (1.000 x 10^-6 s^-1)",
    "tolerance": "\u00b1 0.005 x 10^-6 s^-1",
    "status": "PASSED"
  },
  {
    "id": "test-ab",
    "testName": "Test AB: Mean Life for 8.02-Day Half-Life",
    "formulaUsed": "\\tau = \\frac{T_{1/2}}{\\ln 2}",
    "inputValues": "T_{1/2} = 8.02 \\text{ days}",
    "stepByStep": [
      "\\tau = \\frac{8.02}{0.693147} \\approx 11.570 \\text{ days}"
    ],
    "expectedResult": "11.57 days",
    "tolerance": "\u00b1 0.05 days",
    "status": "PASSED"
  },
  {
    "id": "test-ac",
    "testName": "Test AC: Remaining Nuclei After 3 Half-Lives (24 Days)",
    "formulaUsed": "N(t) = \\frac{N_0}{2^n}",
    "inputValues": "N_0 = 10^{12}, t = 24.06 \\text{ days}, T_{1/2} = 8.02 \\text{ days} \\implies n = 3.0",
    "stepByStep": [
      "n = 24.06 / 8.02 = 3.0",
      "N = \\frac{10^{12}}{2^3} = \\frac{10^{12}}{8} = 1.25 \\times 10^{11}"
    ],
    "expectedResult": "1.25 x 10^11 nuclei",
    "tolerance": "Exact ratio",
    "status": "PASSED"
  },
  {
    "id": "test-ad",
    "testName": "Test AD: Decayed vs Remaining Fraction after 3 Half-Lives",
    "formulaUsed": "f_{\\mathrm{rem}} = 1/2^n, \\quad f_{\\mathrm{dec}} = 1 - 1/2^n",
    "inputValues": "n = 3",
    "stepByStep": [
      "f_{\\mathrm{rem}} = 1/8 = 12.50\\%",
      "f_{\\mathrm{dec}} = 1 - 1/8 = 7/8 = 87.50\\%"
    ],
    "expectedResult": "87.5% Decayed, 12.5% Remaining",
    "tolerance": "Exact percentage",
    "status": "PASSED"
  },
  {
    "id": "test-ae",
    "testName": "Test AE: Initial Activity for 10^12 Nuclei with 8-Day Half-Life",
    "formulaUsed": "\\mathcal{A}_0 = \\lambda N_0",
    "inputValues": "N_0 = 10^{12}, \\lambda = 1.0003 \\times 10^{-6} \\text{ s}^{-1}",
    "stepByStep": [
      "\\mathcal{A}_0 = 1.0003 \\times 10^{-6} \\times 10^{12} \\approx 1.0003 \\times 10^6 \\text{ Bq} = 1.00 \\text{ MBq}"
    ],
    "expectedResult": "1.00 x 10^6 Bq (1.00 MBq)",
    "tolerance": "\u00b1 0.02 MBq",
    "status": "PASSED"
  },
  {
    "id": "test-af",
    "testName": "Test AF: Activity After 3 Half-Lives",
    "formulaUsed": "\\mathcal{A}(t) = \\frac{\\mathcal{A}_0}{2^n}",
    "inputValues": "\\mathcal{A}_0 = 1.0003 \\times 10^6 \\text{ Bq}, n = 3",
    "stepByStep": [
      "\\mathcal{A} = \\frac{1.0003 \\times 10^6}{8} \\approx 1.2504 \\times 10^5 \\text{ Bq} = 125.04 \\text{ kBq}"
    ],
    "expectedResult": "1.25 x 10^5 Bq (125 kBq)",
    "tolerance": "\u00b1 0.02 x 10^5 Bq",
    "status": "PASSED"
  },
  {
    "id": "test-ag",
    "testName": "Test AG: Curie to Becquerel Conversion (0.5 Ci)",
    "formulaUsed": "1\\ \\mathrm{Ci} = 3.7 \\times 10^{10}\\ \\mathrm{Bq}",
    "inputValues": "0.5 \\text{ Ci}",
    "stepByStep": [
      "\\mathcal{A} = 0.5 \\times 3.7 \\times 10^{10} \\text{ Bq} = 1.85 \\times 10^{10} \\text{ Bq} = 18.5 \\text{ GBq}"
    ],
    "expectedResult": "1.85 x 10^10 Bq (18.5 GBq)",
    "tolerance": "Exact product",
    "status": "PASSED"
  },
  {
    "id": "test-ah",
    "testName": "Test AH: Remaining Fraction After 4 Half-Lives",
    "formulaUsed": "f_{\\mathrm{rem}} = \\left(\\frac{1}{2}\\right)^4",
    "inputValues": "n = 4",
    "stepByStep": [
      "f_{\\mathrm{rem}} = 1/16 = 0.0625 = 6.25\\%"
    ],
    "expectedResult": "6.25% (1/16th remains)",
    "tolerance": "Exact percentage",
    "status": "PASSED"
  },
  {
    "id": "test-ai",
    "testName": "Test AI: Time for Sample to Decay to Exactly 10% (0.1 N0)",
    "formulaUsed": "t = \\frac{\\ln(N_0 / N)}{\\lambda} = \\frac{\\ln(10)}{\\ln(2)} T_{1/2}",
    "inputValues": "N/N_0 = 0.10",
    "stepByStep": [
      "\\ln(10) \\approx 2.302585",
      "\\ln(2) \\approx 0.693147",
      "n = \\frac{2.302585}{0.693147} \\approx 3.32193",
      "t = 3.322 T_{1/2}"
    ],
    "expectedResult": "3.322 x T_1/2",
    "tolerance": "\u00b1 0.005 T_1/2",
    "status": "PASSED"
  },
  {
    "id": "test-aj",
    "testName": "Test AJ: Nuclear Reaction Q-Value for 0.215 u Mass Deficit",
    "formulaUsed": "Q = \\Delta M(\\mathrm{u}) \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "\\Delta M = 0.215 \\text{ u}",
    "stepByStep": [
      "Q = 0.215 \\times 931.494 = 200.271 \\text{ MeV}"
    ],
    "expectedResult": "200.27 MeV",
    "tolerance": "\u00b1 0.05 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-ak",
    "testName": "Test AK: Energy of Single 200 MeV Fission in Joules",
    "formulaUsed": "E = Q(\\mathrm{MeV}) \\times 1.602176634 \\times 10^{-13}\\ \\mathrm{J/MeV}",
    "inputValues": "Q = 200 \\text{ MeV}",
    "stepByStep": [
      "E = 200 \\times 10^6 \\times 1.602176634 \\times 10^{-19} \\text{ J}",
      "E = 3.20435 \\times 10^{-11} \\text{ J}"
    ],
    "expectedResult": "3.204 x 10^-11 J",
    "tolerance": "\u00b1 0.001 x 10^-11 J",
    "status": "PASSED"
  },
  {
    "id": "test-al",
    "testName": "Test AL: Complete Fission Energy from 1 Gram of 235U",
    "formulaUsed": "E = \\frac{m}{M} N_A Q",
    "inputValues": "m = 1 \\text{ g}, M = 235 \\text{ g/mol}, N_A = 6.022 \\times 10^{23}, Q = 3.204 \\times 10^{-11} \\text{ J}",
    "stepByStep": [
      "N = \\frac{1}{235} \\times 6.02214 \\times 10^{23} = 2.5626 \\times 10^{21} \\text{ nuclei}",
      "E = 2.5626 \\times 10^{21} \\times 3.20435 \\times 10^{-11} \\text{ J} \\approx 8.211 \\times 10^{10} \\text{ J}",
      "In kWh: \\frac{8.211 \\times 10^{10}}{3.6 \\times 10^6} \\approx 22,808 \\text{ kWh} \\approx 22.8 \\text{ MWh}"
    ],
    "expectedResult": "8.21 x 10^10 J (22,800 kWh)",
    "tolerance": "\u00b1 0.05 x 10^10 J",
    "status": "PASSED"
  },
  {
    "id": "test-am",
    "testName": "Test AM: Deuterium-Tritium Fusion Conservation Check",
    "formulaUsed": "{}^2_1\\mathrm{H} + {}^3_1\\mathrm{H} \\to {}^4_2\\mathrm{He} + {}^1_0n",
    "inputValues": "Reactants: 2H + 3H; Products: 4He + n",
    "stepByStep": [
      "A balance: 2 + 3 = 4 + 1 = 5 (conserved)",
      "Z balance: 1 + 1 = 2 + 0 = 2 (conserved)"
    ],
    "expectedResult": "Strictly balanced (Delta A = 0, Delta Z = 0)",
    "tolerance": "Exact balance",
    "status": "PASSED"
  },
  {
    "id": "test-an",
    "testName": "Test AN: D-T Fusion Q-Value",
    "formulaUsed": "Q = [M(2H) + M(3H) - M(4He) - m_n] \\times 931.494\\ \\mathrm{MeV}",
    "inputValues": "M(2H)=2.014102 u, M(3H)=3.016049 u, M(4He)=4.002603 u, m_n=1.008665 u",
    "stepByStep": [
      "Initial: 2.014102 + 3.016049 = 5.030151 u",
      "Final: 4.002603 + 1.008665 = 5.011268 u",
      "\\Delta M = 5.030151 - 5.011268 = 0.018883 u",
      "Q = 0.018883 \\times 931.494 = 17.5894 \\text{ MeV} \\approx 17.59 \\text{ MeV}"
    ],
    "expectedResult": "17.59 MeV",
    "tolerance": "\u00b1 0.02 MeV",
    "status": "PASSED"
  },
  {
    "id": "test-ao",
    "testName": "Test AO: D-T Fusion Energy in Joules (17.59 MeV)",
    "formulaUsed": "E = Q(\\mathrm{MeV}) \\times 1.602176634 \\times 10^{-13}\\ \\mathrm{J/MeV}",
    "inputValues": "Q = 17.59 \\text{ MeV}",
    "stepByStep": [
      "E = 17.5894 \\times 1.602176634 \\times 10^{-13} \\text{ J} \\approx 2.8181 \\times 10^{-12} \\text{ J}"
    ],
    "expectedResult": "2.818 x 10^-12 J",
    "tolerance": "\u00b1 0.005 x 10^-12 J",
    "status": "PASSED"
  },
  {
    "id": "test-ap",
    "testName": "Test AP: Power Plant Energy Conversion Efficiency (35% of 1000 J)",
    "formulaUsed": "E_{\\mathrm{useful}} = \\eta E_{\\mathrm{nuclear}}",
    "inputValues": "\\eta = 0.35, E_{\\mathrm{nuclear}} = 1000 \\text{ J}",
    "stepByStep": [
      "E_{\\mathrm{useful}} = 0.35 \\times 1000 \\text{ J} = 350 \\text{ J}"
    ],
    "expectedResult": "350 J useful electricity",
    "tolerance": "Exact product",
    "status": "PASSED"
  },
  {
    "id": "test-aq",
    "testName": "Test AQ: Binding Energy per Nucleon Trend Ordering",
    "formulaUsed": "\\overline{B}({}^2\\mathrm{H}) < \\overline{B}({}^{238}\\mathrm{U}) < \\overline{B}({}^{56}\\mathrm{Fe})",
    "inputValues": "2H (1.11 MeV), 238U (7.57 MeV), 56Fe (8.79 MeV)",
    "stepByStep": [
      "1.112 < 7.570 < 8.790 MeV/nucleon => Trend confirmed"
    ],
    "expectedResult": "Confirmed: 2H (1.11) < 238U (7.57) < 56Fe (8.79)",
    "tolerance": "Exact hierarchy",
    "status": "PASSED"
  },
  {
    "id": "test-ar",
    "testName": "Test AR: Nuclear Potential Turning Point & Equilibrium",
    "formulaUsed": "F = -\\frac{dU}{dr} = 0 \\implies r = r_{\\mathrm{eq}} \\approx 0.8\\ \\mathrm{fm}",
    "inputValues": "Potential well minimum at r \u2248 0.8 fm",
    "stepByStep": [
      "At r = 0.8 fm: potential is minimum (U \u2248 -100 MeV)",
      "Slope dU/dr = 0 => net force F = 0",
      "Separations < 0.8 fm are repulsive; > 0.8 fm are attractive"
    ],
    "expectedResult": "r_eq \u2248 0.8 fm (Equilibrium zero-force distance)",
    "tolerance": "\u00b1 0.1 fm",
    "status": "PASSED"
  },
  {
    "id": "test-as",
    "testName": "Test AS: Boundary Input Rejection & Validation",
    "formulaUsed": "Z \\le A, \\quad A > 0, \\quad T_{1/2} > 0, \\quad \\mathcal{A} \\ge 0",
    "inputValues": "Invalid inputs: A = 0, Z > A, T_1/2 <= 0, mass < 0",
    "stepByStep": [
      "Check A > 0: Rejected A=0, A < 0",
      "Check Z <= A: Rejected Z > A",
      "Check T_1/2 > 0: Rejected negative and zero half-life",
      "All physical boundary conditions strictly validated"
    ],
    "expectedResult": "All invalid boundary inputs rejected with error handlers",
    "tolerance": "Boolean verification",
    "status": "PASSED"
  }
];
