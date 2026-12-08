// =======================================================================
// IISER SmartPrep — Chapter 28: Semiconductor Electronics
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 14 • IISER IAT 2026 Official Syllabus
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
    "title": "Classification of Metals, Conductors, and Semiconductors",
    "shortTitle": "Material Classification",
    "cardCount": 16,
    "icon": "Layers",
    "accent": "amber"
  },
  {
    "id": "mod-2",
    "number": 2,
    "title": "Intrinsic Semiconductor",
    "shortTitle": "Intrinsic Semiconductor",
    "cardCount": 18,
    "icon": "Atom",
    "accent": "cyan"
  },
  {
    "id": "mod-3",
    "number": 3,
    "title": "Extrinsic Semiconductor",
    "shortTitle": "Extrinsic Semiconductor",
    "cardCount": 20,
    "icon": "Zap",
    "accent": "rose"
  },
  {
    "id": "mod-4",
    "number": 4,
    "title": "p\u2013n Junction",
    "shortTitle": "p\u2013n Junction",
    "cardCount": 18,
    "icon": "Split",
    "accent": "purple"
  },
  {
    "id": "mod-5",
    "number": 5,
    "title": "Semiconductor Diode",
    "shortTitle": "Semiconductor Diode",
    "cardCount": 20,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "mod-6",
    "number": 6,
    "title": "Application of Junction Diode as a Rectifier",
    "shortTitle": "Rectifiers",
    "cardCount": 22,
    "icon": "Waves",
    "accent": "amber"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "vault-28-01",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Conductivity & Resistivity",
    "title": "Conductivity-Resistivity Reciprocal Relation",
    "latex": "\\sigma = \\frac{1}{\\rho}",
    "description": "Fundamental reciprocal relation defining electrical conductivity as the inverse of electrical resistivity.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity",
        "unit": "S/m (or \\Omega^{-1}\\cdot m^{-1})"
      },
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity",
        "unit": "\\Omega\\cdot m"
      }
    ],
    "validity": [
      "Valid for any isotropic homogeneous conducting, semiconducting, or insulating material",
      "Linear ohmic response regime"
    ],
    "examApplication": "Used in IAT to translate directly between measured material resistivity and resulting electrical conductivity.",
    "iiserTips": "Remember that SI unit of conductivity is Siemens per metre (S/m). Dimensional formula: [M^{-1} L^{-3} T^3 I^2].",
    "commonTrap": "Confusing resistance R with resistivity rho. R depends on sample geometry; rho is an intrinsic material property.",
    "crossRefs": [
      "vault-28-02",
      "vault-28-04",
      "vault-28-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-02",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Microscopic Ohm's Law",
    "title": "Ohm's Law in Point (Microscopic) Form",
    "latex": "\\vec{J} = \\sigma \\vec{E} = \\frac{\\vec{E}}{\\rho}",
    "description": "Microscopic formulation of Ohm's law connecting current density vector to the applied electric field via electrical conductivity.",
    "variables": [
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "A/m^2"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Applied electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Valid for linear, isotropic conducting media",
      "Low electric field regime before velocity saturation occurs"
    ],
    "examApplication": "Essential for calculating local charge flow density inside semiconductor slabs under uniform electric fields.",
    "iiserTips": "In semiconductors, J is the sum of electron drift and hole drift: J = J_n + J_p.",
    "commonTrap": "Assuming J is a scalar. Current density is a true vector pointing in the direction of conventional current.",
    "crossRefs": [
      "vault-28-01",
      "vault-28-03",
      "vault-28-21"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-03",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Current Density",
    "title": "Current Density from Total Current and Area",
    "latex": "J = \\frac{I}{A}",
    "description": "Current density for uniform electric current flowing perpendicularly through cross-sectional area A.",
    "variables": [
      {
        "symbol": "J",
        "meaning": "Current density magnitude",
        "unit": "A/m^2"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area perpendicular to current",
        "unit": "m^2"
      }
    ],
    "validity": [
      "Uniform current distribution across cross-section A",
      "Current flows normal to the cross-sectional surface"
    ],
    "examApplication": "Standard conversion step between macroscopic circuit current and microscopic semiconductor transport equations.",
    "iiserTips": "For non-uniform flow, I = \\int \\vec{J} \\cdot d\\vec{A}.",
    "commonTrap": "Using diameter instead of radius when calculating circular cross-sectional area A = \\pi r^2 = \\pi (d/2)^2.",
    "crossRefs": [
      "vault-28-02",
      "vault-28-04"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-04",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Resistance & Geometry",
    "title": "Macroscopic Resistance and Sample Geometry",
    "latex": "R = \\rho \\frac{L}{A} = \\frac{L}{\\sigma A}",
    "description": "Resistance of a uniform homogeneous semiconductor bar of length L and cross-sectional area A.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity",
        "unit": "\\Omega\\cdot m"
      },
      {
        "symbol": "L",
        "meaning": "Length along current direction",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "m^2"
      }
    ],
    "validity": [
      "Uniform cross-section along the length L",
      "Homogeneous doping and temperature distribution"
    ],
    "examApplication": "Calculating resistance of silicon resistors and Hall bars given donor concentration and dimensions.",
    "iiserTips": "If dimensions are scaled, R scales as L/A. Doubling all linear dimensions halves the resistance (L/A \\to 2L/(4A) = 1/2).",
    "commonTrap": "Forgetting that in semiconductor bars, rho itself varies strongly with temperature and doping.",
    "crossRefs": [
      "vault-28-01",
      "vault-28-23"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-05",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Energy Band Theory",
    "title": "Forbidden Energy Band Gap Definition",
    "latex": "E_g = E_C - E_V",
    "description": "Definition of the forbidden energy band gap as the difference between conduction band edge E_C and valence band edge E_V.",
    "variables": [
      {
        "symbol": "E_g",
        "meaning": "Forbidden energy gap",
        "unit": "eV (or J)"
      },
      {
        "symbol": "E_C",
        "meaning": "Conduction band lowest energy edge",
        "unit": "eV"
      },
      {
        "symbol": "E_V",
        "meaning": "Valence band highest energy edge",
        "unit": "eV"
      }
    ],
    "validity": [
      "Crystalline solids with periodic lattice potentials",
      "Well-defined valence and conduction band extrema"
    ],
    "examApplication": "Categorizes solids into conductors (overlapping/no gap), semiconductors (Eg ~ 0.5 to 3 eV), and insulators (Eg > 3 eV).",
    "iiserTips": "1 eV = 1.602 x 10^{-19} J. Eg decreases slightly with increasing temperature according to Varshni's empirical formula.",
    "commonTrap": "Thinking Eg is populated by allowed electronic energy states. Eg is strictly a forbidden zone where no electron states exist in pure crystals.",
    "crossRefs": [
      "vault-28-06",
      "vault-28-07",
      "vault-28-08"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-06",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Energy Band Theory",
    "title": "Metals (Conductors) Band Structure",
    "latex": "E_C \\le E_V \\quad (\\text{Overlapping bands or partially filled band})",
    "description": "In metals, either the valence and conduction bands overlap (e.g. divalent metals like Mg, Zn) or a single band is partially filled (e.g. monovalent metals like Na, Cu).",
    "variables": [
      {
        "symbol": "E_g",
        "meaning": "Band gap = 0 (effective)",
        "unit": "eV"
      },
      {
        "symbol": "E_F",
        "meaning": "Fermi level (lies inside an allowed band)",
        "unit": "eV"
      }
    ],
    "validity": [
      "Metallic conductors at all operating temperatures",
      "Extremely high free electron density (n ~ 10^{28} to 10^{29} m^{-3})"
    ],
    "examApplication": "Explains why metals have huge conductivity (sigma ~ 10^7 S/m) even near absolute zero, with no thermal activation required.",
    "iiserTips": "Metals have positive temperature coefficient of resistance (PTC): as T rises, lattice vibrations scatter electrons, decreasing conductivity.",
    "commonTrap": "Assuming all metals have identical band structures. Alkali metals have half-filled bands; alkaline earths have overlapping s and p bands.",
    "crossRefs": [
      "vault-28-05",
      "vault-28-07",
      "vault-28-11"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-07",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Energy Band Theory",
    "title": "Semiconductor Band Structure Criterion",
    "latex": "0 < E_g \\lesssim 3\\text{ eV}",
    "description": "Semiconductors have a completely filled valence band and empty conduction band at 0 K, separated by a modest forbidden gap allowing thermal excitation at room temperature.",
    "variables": [
      {
        "symbol": "E_g",
        "meaning": "Forbidden band gap",
        "unit": "eV"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy (~ 0.026 eV at 300 K)",
        "unit": "eV"
      }
    ],
    "validity": [
      "Intrinsic and moderately doped semiconductors",
      "Nondegenerate regime"
    ],
    "examApplication": "Benchmark classification: Diamond (Eg ~ 5.4 eV) is an insulator; Silicon (1.12 eV) and Germanium (0.66 eV) are semiconductors.",
    "iiserTips": "At T = 0 K, a pure semiconductor has zero electrons in conduction band and acts as a perfect electrical insulator.",
    "commonTrap": "Confusing 0 K behavior with room temperature behavior. Pure Si is an insulator at 0 K, but conducts measurably at 300 K.",
    "crossRefs": [
      "vault-28-05",
      "vault-28-08",
      "vault-28-09"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-08",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Energy Band Theory",
    "title": "Insulator Band Structure Criterion",
    "latex": "E_g > 3\\text{ eV} \\quad (\\text{typically } E_g \\approx 5\\text{ to } 10\\text{ eV})",
    "description": "Insulators possess a full valence band and empty conduction band separated by a very wide forbidden energy gap, preventing thermal excitation under ordinary conditions.",
    "variables": [
      {
        "symbol": "E_g",
        "meaning": "Wide band gap",
        "unit": "eV"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Conductivity (< 10^{-8} S/m)",
        "unit": "S/m"
      }
    ],
    "validity": [
      "Dielectrics, quartz, diamond, ceramics, glass under normal temperatures and sub-breakdown fields"
    ],
    "examApplication": "Explains why diamond (Eg = 5.4 eV) has negligible conductivity (< 10^{-12} S/m) at 300 K.",
    "iiserTips": "Diamond and Silicon both have diamond-cubic crystal lattice with 4 valence electrons, but Diamond is an insulator due to smaller lattice constant and stronger covalent bonds (larger Eg).",
    "commonTrap": "Believing insulators can never conduct. Under extreme breakdown electric fields (> 10^7 V/m) or very high temperatures, dielectric breakdown occurs.",
    "crossRefs": [
      "vault-28-05",
      "vault-28-07"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-09",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Material Benchmark",
    "title": "Silicon Band Gap at 300 K",
    "latex": "E_g(\\text{Si}) \\approx 1.12\\text{ eV} \\quad (1.17\\text{ eV at } 0\\text{ K})",
    "description": "Standard room-temperature indirect band gap for crystalline silicon, the workhorse material of modern solid-state electronics.",
    "variables": [
      {
        "symbol": "E_g(\\text{Si})",
        "meaning": "Silicon band gap at 300 K",
        "unit": "eV"
      },
      {
        "symbol": "T",
        "meaning": "Temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Crystalline diamond-cubic Silicon",
      "T = 300 K"
    ],
    "examApplication": "Direct numerical input for calculating intrinsic carrier concentrations, cutoff absorption wavelengths, and solar cell thresholds.",
    "iiserTips": "Si has an indirect band gap: interband optical absorption requires phonon assistance (lattice vibration) for momentum conservation.",
    "commonTrap": "Using 0.7 V as the band gap of Silicon. 0.7 V is the approximate diode knee voltage; Eg is 1.12 eV!",
    "crossRefs": [
      "vault-28-10",
      "vault-28-13",
      "vault-28-14"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-10",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Material Benchmark",
    "title": "Germanium Band Gap at 300 K",
    "latex": "E_g(\\text{Ge}) \\approx 0.66\\text{ eV} \\quad (0.74\\text{ eV at } 0\\text{ K})",
    "description": "Standard room-temperature indirect band gap for crystalline germanium.",
    "variables": [
      {
        "symbol": "E_g(\\text{Ge})",
        "meaning": "Germanium band gap at 300 K",
        "unit": "eV"
      }
    ],
    "validity": [
      "Crystalline Germanium at T = 300 K"
    ],
    "examApplication": "Germanium's smaller Eg results in higher intrinsic carrier concentration n_i (~ 2.4 x 10^{19} m^{-3}) and higher thermal leakage currents than Silicon.",
    "iiserTips": "Because Eg(Ge) < Eg(Si), Ge devices break down at lower temperatures and suffer from higher reverse saturation currents.",
    "commonTrap": "Confusing Ge band gap (0.66 eV) with its diode knee voltage (~ 0.2 to 0.3 V).",
    "crossRefs": [
      "vault-28-09",
      "vault-28-13"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-11",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Temperature Coefficient",
    "title": "Positive Temperature Coefficient in Metals",
    "latex": "\\frac{d\\rho_{\\text{metal}}}{dT} > 0 \\implies \\rho(T) = \\rho_0 [1 + \\alpha (T - T_0)]",
    "description": "In metals, free carrier density n is constant. Increasing temperature increases lattice phonon scattering, decreasing relaxation time tau and increasing resistivity.",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Temperature coefficient of resistivity",
        "unit": "K^{-1}"
      },
      {
        "symbol": "\\rho_0",
        "meaning": "Resistivity at reference temperature T_0",
        "unit": "\\Omega\\cdot m"
      }
    ],
    "validity": [
      "Metals over moderate temperature ranges above Debye temperature"
    ],
    "examApplication": "High-yield conceptual comparison: metals have positive temperature coefficient (alpha > 0); intrinsic semiconductors have negative (alpha < 0).",
    "iiserTips": "Drude formula: rho = m / (n e^2 tau). In metals, n is fixed; thermal vibrations reduce tau, so rho increases.",
    "commonTrap": "Assuming metal resistance increases because carriers decrease. Carrier concentration n remains unchanged; mobility drops due to scattering.",
    "crossRefs": [
      "vault-28-01",
      "vault-28-12"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-12",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Temperature Coefficient",
    "title": "Negative Temperature Coefficient in Semiconductors",
    "latex": "\\frac{d\\rho_{\\text{semi}}}{dT} < 0 \\implies \\sigma(T) \\propto e^{-E_g / (2 k_B T)}",
    "description": "In intrinsic semiconductors, rising temperature exponentially excites electron-hole pairs across Eg, overwhelmingly dominating mobility reduction and decreasing resistivity.",
    "variables": [
      {
        "symbol": "\\sigma(T)",
        "meaning": "Temperature-dependent conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "E_g",
        "meaning": "Band gap",
        "unit": "J or eV"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy",
        "unit": "J or eV"
      }
    ],
    "validity": [
      "Intrinsic semiconductors and extrinsic semiconductors in intrinsic conduction regime"
    ],
    "examApplication": "Basis of thermistors (negative temperature coefficient NTC temperature sensors).",
    "iiserTips": "Plot of ln(sigma) versus 1/T yields a straight line with slope -Eg / (2 k_B), allowing experimental measurement of band gap Eg.",
    "commonTrap": "Applying NTC behavior to heavily doped degenerate semiconductors. Heavily doped (degenerate) semiconductors can behave like metals over certain ranges.",
    "crossRefs": [
      "vault-28-11",
      "vault-28-22",
      "vault-28-26"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-13",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Optical Absorption",
    "title": "Band Gap Photon Excitation Threshold",
    "latex": "h\\nu \\ge E_g \\implies \\frac{hc}{\\lambda} \\ge E_g",
    "description": "Condition for an incident photon to possess sufficient quantum energy to promote an electron from valence band to conduction band.",
    "variables": [
      {
        "symbol": "h\\nu",
        "meaning": "Incident photon energy",
        "unit": "eV or J"
      },
      {
        "symbol": "E_g",
        "meaning": "Band gap energy",
        "unit": "eV or J"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light (3 x 10^8 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Photon wavelength",
        "unit": "m or nm"
      }
    ],
    "validity": [
      "Direct optical transition conservation of energy",
      "Neglecting multi-photon absorption processes"
    ],
    "examApplication": "Determines optical transparency: photons with h*nu < Eg pass through semiconductor without absorption.",
    "iiserTips": "Silicon is opaque to visible light (photon energy 1.8 to 3.1 eV > 1.12 eV) but transparent to infrared light (lambda > 1100 nm, energy < 1.12 eV).",
    "commonTrap": "Writing lambda >= hc/Eg. Longer wavelength means lower energy! The condition on wavelength is lambda <= lambda_g.",
    "crossRefs": [
      "vault-28-05",
      "vault-28-14"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-14",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Optical Absorption",
    "title": "Threshold (Cutoff) Absorption Wavelength",
    "latex": "\\lambda_g = \\frac{hc}{E_g} \\approx \\frac{1240\\text{ eV}\\cdot\\text{nm}}{E_g(\\text{eV})}",
    "description": "Maximum wavelength of light capable of exciting an electron across the semiconductor band gap.",
    "variables": [
      {
        "symbol": "\\lambda_g",
        "meaning": "Threshold cutoff wavelength",
        "unit": "nm or \\mu m"
      },
      {
        "symbol": "E_g(\\text{eV})",
        "meaning": "Band gap in electron-volts",
        "unit": "eV"
      },
      {
        "symbol": "hc",
        "meaning": "Planck constant x speed of light (1240 eV.nm)",
        "unit": "eV.nm"
      }
    ],
    "validity": [
      "Single-photon interband absorption threshold",
      "T = 300 K"
    ],
    "examApplication": "For Silicon: lambda_g = 1240 / 1.12 = 1107 nm (near IR). For Germanium: lambda_g = 1240 / 0.66 = 1878 nm.",
    "iiserTips": "Photodetectors, photodiodes, and solar cells only respond to photons with lambda <= lambda_g.",
    "commonTrap": "Using 1240 when Eg is in Joules. The shortcut 1240 applies strictly when Eg is in eV and lambda is in nm.",
    "crossRefs": [
      "vault-28-09",
      "vault-28-10",
      "vault-28-13"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-15",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Dimensions & Units",
    "title": "Dimensional Formula of Electrical Conductivity",
    "latex": "[\\sigma] = [M^{-1} L^{-3} T^3 I^2]",
    "description": "Dimensional formula of electrical conductivity derived from Ohm's law and definitions of current and electric field.",
    "variables": [
      {
        "symbol": "[\\sigma]",
        "meaning": "Dimensions of conductivity",
        "unit": "M^{-1} L^{-3} T^3 I^2"
      },
      {
        "symbol": "I",
        "meaning": "Electric current dimension",
        "unit": "A"
      },
      {
        "symbol": "V",
        "meaning": "Potential dimension [M L^2 T^{-3} I^{-1}]",
        "unit": "V"
      }
    ],
    "validity": [
      "Standard SI base dimensions [M, L, T, I]"
    ],
    "examApplication": "Directly tested in IISER IAT and JEE dimensions and units matching questions.",
    "iiserTips": "Derivation: sigma = J / E. [J] = I / L^2 = [I L^{-2}]. [E] = F / q = [M L T^{-2}] / [I T] = [M L T^{-3} I^{-1}]. Therefore [sigma] = [I L^{-2}] / [M L T^{-3} I^{-1}] = [M^{-1} L^{-3} T^3 I^2].",
    "commonTrap": "Mixing up dimensions of resistivity [M L^3 T^{-3} I^{-2}] with conductivity [M^{-1} L^{-3} T^3 I^2].",
    "crossRefs": [
      "vault-28-01",
      "vault-28-16"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-16",
    "chapterId": 28,
    "moduleId": 1,
    "category": "Dimensions & Units",
    "title": "Dimensional Formula of Carrier Mobility",
    "latex": "[\\mu] = [M^{-1} T^2 I] \\quad (\\text{SI unit: } \\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1})",
    "description": "Dimensional formula of charge carrier mobility defined as drift velocity per unit electric field.",
    "variables": [
      {
        "symbol": "[\\mu]",
        "meaning": "Dimensions of mobility",
        "unit": "M^{-1} T^2 I"
      },
      {
        "symbol": "v_d",
        "meaning": "Drift velocity [L T^{-1}]",
        "unit": "m/s"
      },
      {
        "symbol": "E",
        "meaning": "Electric field [M L T^{-3} I^{-1}]",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Standard SI base units"
    ],
    "examApplication": "Frequent dimension matching question in IAT physics Section A.",
    "iiserTips": "Derivation: mu = v_d / E = [L T^{-1}] / [M L T^{-3} I^{-1}] = [M^{-1} T^2 I]. Notice length dimension L cancels completely!",
    "commonTrap": "Assuming mobility contains length dimension [L]. In SI units it is m^2/(V.s), but V = J/C = kg.m^2/(A.s^3), so m^2 cancels!",
    "crossRefs": [
      "vault-28-18",
      "vault-28-19"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-17",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Intrinsic Statistics",
    "title": "Intrinsic Carrier Equality",
    "latex": "n = p = n_i",
    "description": "In an undoped intrinsic semiconductor at thermal equilibrium, every thermally generated conduction electron leaves behind exactly one valence hole.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Free electron concentration in conduction band",
        "unit": "m^{-3}"
      },
      {
        "symbol": "p",
        "meaning": "Hole concentration in valence band",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Pure, undoped semiconductor crystal",
      "Thermal equilibrium with no optical or electrical injection"
    ],
    "examApplication": "Foundational principle: at 300 K, for Silicon n_i ~ 1.5 x 10^{16} m^{-3}; for Germanium n_i ~ 2.4 x 10^{19} m^{-3}.",
    "iiserTips": "Notice Silicon's intrinsic concentration (1.5 x 10^{16} m^{-3}) is miniscule compared to atomic density (~ 5 x 10^{28} m^{-3}): only 1 in ~3 x 10^{12} Si atoms is ionised at room temperature!",
    "commonTrap": "Assuming n = p in extrinsic (doped) semiconductors. In doped material, n != p (mass-action n*p = n_i^2 holds instead).",
    "crossRefs": [
      "vault-28-22",
      "vault-28-37"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-18",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Carrier Drift Dynamics",
    "title": "Electron Drift Velocity Vector",
    "latex": "\\vec{v}_{dn} = -\\mu_n \\vec{E}",
    "description": "Signed vector expression for electron drift velocity in an applied electric field. The negative sign signifies electrons drift opposite to the electric field vector.",
    "variables": [
      {
        "symbol": "\\vec{v}_{dn}",
        "meaning": "Electron drift velocity vector",
        "unit": "m/s"
      },
      {
        "symbol": "\\mu_n",
        "meaning": "Electron mobility magnitude (\\mu_n > 0)",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Applied electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Low electric field regime (E < 10^5 V/m)",
      "Nondegenerate conduction band"
    ],
    "examApplication": "Determines direction of particle motion versus conventional current in Hall effect and drift calculations.",
    "iiserTips": "Electrons carry charge q_e = -e. Since conventional current J_n = n q_e v_{dn} = n (-e) (-\\mu_n E) = +e n \\mu_n E, conventional current points along E!",
    "commonTrap": "Forgetting the negative sign in velocity vector. When asked for velocity vector, electrons drift OPPOSITE to E; speed is |v_{dn}| = \\mu_n E.",
    "crossRefs": [
      "vault-28-19",
      "vault-28-20"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-19",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Carrier Drift Dynamics",
    "title": "Hole Drift Velocity Vector",
    "latex": "\\vec{v}_{dp} = +\\mu_p \\vec{E}",
    "description": "Signed vector expression for hole drift velocity in an applied electric field. Holes drift in the same direction as the electric field vector.",
    "variables": [
      {
        "symbol": "\\vec{v}_{dp}",
        "meaning": "Hole drift velocity vector",
        "unit": "m/s"
      },
      {
        "symbol": "\\mu_p",
        "meaning": "Hole mobility magnitude (\\mu_p > 0)",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Applied electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Low electric field regime",
      "Valence band hole transport"
    ],
    "examApplication": "Calculates hole velocity direction and magnitude under electric bias.",
    "iiserTips": "A hole is NOT a physical positive particle like a positron or proton. It is an empty quantum electronic state in the valence band that behaves dynamically as an effective particle with charge +e.",
    "commonTrap": "Equating hole mobility to electron mobility. In silicon, mu_n ~ 1350 cm^2/(V.s) while mu_p ~ 480 cm^2/(V.s): electrons are roughly 2.8 times more mobile than holes!",
    "crossRefs": [
      "vault-28-18",
      "vault-28-21",
      "vault-28-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-20",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Drift Current",
    "title": "Electron Drift Current Density",
    "latex": "\\vec{J}_n = e n \\mu_n \\vec{E}",
    "description": "Conventional current density produced by drifting conduction electrons.",
    "variables": [
      {
        "symbol": "\\vec{J}_n",
        "meaning": "Electron current density vector",
        "unit": "A/m^2"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602 x 10^{-19} C)",
        "unit": "C"
      },
      {
        "symbol": "n",
        "meaning": "Electron concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_n",
        "meaning": "Electron mobility",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Ohmic drift regime in homogeneous semiconductor"
    ],
    "examApplication": "Evaluates electron current contribution in n-type and intrinsic semiconductor devices.",
    "iiserTips": "Even though electrons physically drift opposite to E, because their charge is negative (-e), their conventional current density points along E.",
    "commonTrap": "Subtracting electron current from hole current. Both currents add constructively because electrons drift backward with negative charge!",
    "crossRefs": [
      "vault-28-21",
      "vault-28-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-21",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Drift Current",
    "title": "Hole Drift Current Density",
    "latex": "\\vec{J}_p = e p \\mu_p \\vec{E}",
    "description": "Conventional current density produced by drifting valence band holes.",
    "variables": [
      {
        "symbol": "\\vec{J}_p",
        "meaning": "Hole current density vector",
        "unit": "A/m^2"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "p",
        "meaning": "Hole concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_p",
        "meaning": "Hole mobility",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Ohmic drift regime"
    ],
    "examApplication": "Evaluates hole current contribution in p-type and intrinsic semiconductors.",
    "iiserTips": "Holes drift along E and carry positive effective charge +e, so J_p points in the direction of E.",
    "commonTrap": "Thinking holes and electrons move in opposite directions so their currents cancel. Currents flow in the SAME direction!",
    "crossRefs": [
      "vault-28-20",
      "vault-28-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-22",
    "chapterId": 28,
    "moduleId": 2,
    "category": "General Conductivity",
    "title": "Total Semiconductor Drift Conductivity",
    "latex": "\\sigma = e (n \\mu_n + p \\mu_p)",
    "description": "Master equation for the total electrical conductivity of any semiconductor (intrinsic or extrinsic) under low electric fields.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Total electrical conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602 x 10^{-19} C)",
        "unit": "C"
      },
      {
        "symbol": "n",
        "meaning": "Electron density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_n",
        "meaning": "Electron mobility",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "p",
        "meaning": "Hole density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_p",
        "meaning": "Hole mobility",
        "unit": "m^2/(V\\cdot s)"
      }
    ],
    "validity": [
      "Low electric field ohmic transport",
      "Nondegenerate carrier populations"
    ],
    "examApplication": "Highest-priority formula in semiconductor physics! Used to derive intrinsic conductivity, n-type conductivity, and p-type conductivity.",
    "iiserTips": "Total current density J = J_n + J_p = sigma E = e(n mu_n + p mu_p) E.",
    "commonTrap": "Inserting a minus sign between electron and hole terms. It is ALWAYS addition (+), because both carriers contribute positively to conventional current.",
    "crossRefs": [
      "vault-28-01",
      "vault-28-23",
      "vault-28-40",
      "vault-28-41"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-23",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Intrinsic Conductivity",
    "title": "Intrinsic Semiconductor Conductivity",
    "latex": "\\sigma_i = e n_i (\\mu_n + \\mu_p)",
    "description": "Electrical conductivity of a pure intrinsic semiconductor where electron and hole concentrations are equal (n = p = n_i).",
    "variables": [
      {
        "symbol": "\\sigma_i",
        "meaning": "Intrinsic conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_n",
        "meaning": "Electron mobility",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\mu_p",
        "meaning": "Hole mobility",
        "unit": "m^2/(V\\cdot s)"
      }
    ],
    "validity": [
      "Undoped intrinsic crystal at thermal equilibrium",
      "T > 0 K"
    ],
    "examApplication": "Standard numerical calculation: given n_i, mu_n, and mu_p, find conductivity sigma_i and resistivity rho_i.",
    "iiserTips": "For Silicon at 300 K: n_i = 10^{16} m^{-3}, mu_n = 0.135, mu_p = 0.048 => sigma_i = (1.6e-19)(1e16)(0.183) = 2.93 x 10^{-4} S/m.",
    "commonTrap": "Confusing intrinsic conductivity with extrinsic conductivity. Adding dopants by factor of 10^5 increases conductivity by 10^5!",
    "crossRefs": [
      "vault-28-17",
      "vault-28-22",
      "vault-28-24"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-24",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Intrinsic Conductivity",
    "title": "Intrinsic Semiconductor Resistivity",
    "latex": "\\rho_i = \\frac{1}{\\sigma_i} = \\frac{1}{e n_i (\\mu_n + \\mu_p)}",
    "description": "Electrical resistivity of an undoped intrinsic semiconductor crystal.",
    "variables": [
      {
        "symbol": "\\rho_i",
        "meaning": "Intrinsic resistivity",
        "unit": "\\Omega\\cdot m"
      },
      {
        "symbol": "\\sigma_i",
        "meaning": "Intrinsic conductivity",
        "unit": "S/m"
      }
    ],
    "validity": [
      "Pure crystal at thermal equilibrium"
    ],
    "examApplication": "For Silicon at 300 K, rho_i = 1 / (2.93 x 10^{-4}) ~ 3410 Ohm.m (compared to copper ~ 1.7 x 10^{-8} Ohm.m).",
    "iiserTips": "Intrinsic silicon has surprisingly high resistivity (thousands of Ohm-metres); doping drops this to under 0.01 Ohm-metre.",
    "commonTrap": "Inverting individual terms: 1/(a + b) is NOT 1/a + 1/b!",
    "crossRefs": [
      "vault-28-01",
      "vault-28-23"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-25",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Total Current",
    "title": "Total Electric Current in Semiconductor Bar",
    "latex": "I = I_n + I_p = e A (n v_{dn} + p v_{dp}) = e A E (n \\mu_n + p \\mu_p)",
    "description": "Total macroscopic electric current passing through a semiconductor bar of cross-sectional area A.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Total current",
        "unit": "A"
      },
      {
        "symbol": "I_n",
        "meaning": "Electron current component",
        "unit": "A"
      },
      {
        "symbol": "I_p",
        "meaning": "Hole current component",
        "unit": "A"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "m^2"
      },
      {
        "symbol": "E",
        "meaning": "Electric field (V/L)",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Uniform cross-section, constant electric field E = V/L"
    ],
    "examApplication": "Fraction of current carried by electrons in intrinsic semiconductor: I_n / I = mu_n / (mu_n + mu_p). For Si, ~ 74% of intrinsic current is carried by electrons!",
    "iiserTips": "In intrinsic silicon, because n = p and mu_n ~ 2.8 mu_p, electrons carry ~ 74% of the current and holes carry ~ 26%.",
    "commonTrap": "Assuming electrons and holes carry equal currents in intrinsic material because n = p. Since mu_n > mu_p, electrons carry more current!",
    "crossRefs": [
      "vault-28-18",
      "vault-28-19",
      "vault-28-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-26",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Carrier Statistics",
    "title": "Intrinsic Carrier Concentration Temperature Dependence",
    "latex": "n_i(T) = \\sqrt{N_C N_V} \\exp\\left(-\\frac{E_g}{2 k_B T}\\right)",
    "description": "Statistical thermodynamic formulation of intrinsic carrier concentration in a nondegenerate semiconductor.",
    "variables": [
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_C",
        "meaning": "Effective density of states in conduction band",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_V",
        "meaning": "Effective density of states in valence band",
        "unit": "m^{-3}"
      },
      {
        "symbol": "E_g",
        "meaning": "Band gap energy",
        "unit": "J or eV"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy (k_B = 1.38 x 10^{-23} J/K)",
        "unit": "J or eV"
      }
    ],
    "validity": [
      "Nondegenerate semiconductor (|E_F - E_C| > 3 k_B T and |E_V - E_F| > 3 k_B T)",
      "Boltzmann statistics approximation"
    ],
    "examApplication": "Crucial factor of 2 in denominator: activation energy for intrinsic carrier generation is Eg/2 (not Eg).",
    "iiserTips": "Notice the factor of 2: thermal excitation generates TWO particles simultaneously (an electron AND a hole), so the energy per carrier is Eg/2.",
    "commonTrap": "Forgetting the factor of 2 in the exponential denominator: writing exp(-Eg / k_B T) instead of exp(-Eg / 2 k_B T).",
    "crossRefs": [
      "vault-28-12",
      "vault-28-17",
      "vault-28-27"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-27",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Carrier Statistics",
    "title": "Approximate Temperature Scaling of n_i",
    "latex": "n_i(T) \\propto T^{3/2} \\exp\\left(-\\frac{E_g}{2 k_B T}\\right)",
    "description": "Explicit temperature power-law and exponential dependence of intrinsic carrier concentration under parabolic band assumption.",
    "variables": [
      {
        "symbol": "T^{3/2}",
        "meaning": "Density of states temperature scaling (N_C, N_V \\propto T^{3/2})",
        "unit": "K^{3/2}"
      },
      {
        "symbol": "\\exp(-E_g / 2k_BT)",
        "meaning": "Dominant thermal activation exponential factor",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Parabolic energy bands with constant effective masses"
    ],
    "examApplication": "Explains why n_i increases so steeply with temperature: the exponential term heavily dominates over the T^{3/2} prefactor.",
    "iiserTips": "For Silicon, n_i roughly doubles for every ~ 8 K increase in temperature near 300 K.",
    "commonTrap": "Neglecting the exponential term when analyzing temperature dependence.",
    "crossRefs": [
      "vault-28-12",
      "vault-28-26"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-28",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Fermi Level",
    "title": "Intrinsic Fermi Level Position",
    "latex": "E_{Fi} = \\frac{E_C + E_V}{2} + \\frac{3}{4} k_B T \\ln\\left(\\frac{m_h^*}{m_e^*}\\right)",
    "description": "Energy of the Fermi level in an intrinsic semiconductor. At T = 0 K, or when effective masses are equal, it lies exactly at the band gap midpoint.",
    "variables": [
      {
        "symbol": "E_{Fi}",
        "meaning": "Intrinsic Fermi level energy",
        "unit": "eV"
      },
      {
        "symbol": "\\frac{E_C + E_V}{2}",
        "meaning": "Midgap energy E_{mid}",
        "unit": "eV"
      },
      {
        "symbol": "m_h^*",
        "meaning": "Hole density-of-states effective mass",
        "unit": "kg"
      },
      {
        "symbol": "m_e^*",
        "meaning": "Electron density-of-states effective mass",
        "unit": "kg"
      }
    ],
    "validity": [
      "Pure intrinsic semiconductor under thermal equilibrium"
    ],
    "examApplication": "Standard conceptual result: Fermi level of intrinsic semiconductor lies very close to the center of the forbidden energy gap.",
    "iiserTips": "Because m_h^* > m_e^* in silicon, E_{Fi} lies slightly (a few meV) above midgap at 300 K.",
    "commonTrap": "Stating that Fermi level is always strictly at midgap at room temperature. It is at midgap at T = 0 K, and shifts slightly with temperature if m_h^* != m_e^*.",
    "crossRefs": [
      "vault-28-05",
      "vault-28-42",
      "vault-28-43"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-29",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Recombination Dynamics",
    "title": "Thermal Generation and Recombination Equilibrium",
    "latex": "G_{\\text{th}} = R = r \\cdot n \\cdot p = r \\cdot n_i^2",
    "description": "At thermal equilibrium, the rate of thermal electron-hole generation G_th equals the rate of recombination R.",
    "variables": [
      {
        "symbol": "G_{\\text{th}}",
        "meaning": "Thermal generation rate",
        "unit": "m^{-3}\\cdot s^{-1}"
      },
      {
        "symbol": "R",
        "meaning": "Recombination rate",
        "unit": "m^{-3}\\cdot s^{-1}"
      },
      {
        "symbol": "r",
        "meaning": "Recombination coefficient",
        "unit": "m^3/s"
      }
    ],
    "validity": [
      "Thermal equilibrium state in absence of external light or current injection"
    ],
    "examApplication": "Direct microscopic proof of the mass-action law n*p = n_i^2: since G_th depends only on temperature, R = r*n*p must equal r*n_i^2 at equilibrium.",
    "iiserTips": "When light shines on semiconductor, G = G_th + G_L > R, creating excess carriers (photoconductivity).",
    "commonTrap": "Thinking generation stops once equilibrium is reached. Generation and recombination occur continuously at equal rates (dynamic balance).",
    "crossRefs": [
      "vault-28-17",
      "vault-28-37"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-20",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Thermal Physics",
    "title": "Thermal Voltage Definition",
    "latex": "V_T = \\frac{k_B T}{e} \\approx 25.852\\text{ mV at } 300\\text{ K}",
    "description": "Thermal equivalent voltage representing average thermal energy per unit elementary charge.",
    "variables": [
      {
        "symbol": "V_T",
        "meaning": "Thermal voltage",
        "unit": "V (or mV)"
      },
      {
        "symbol": "k_B",
        "meaning": "Boltzmann constant (1.380649 x 10^{-23} J/K)",
        "unit": "J/K"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "K"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.6021766 x 10^{-19} C)",
        "unit": "C"
      }
    ],
    "validity": [
      "Thermal equilibrium at temperature T"
    ],
    "examApplication": "Appears universally in Einstein relation, built-in potential, Shockley diode equation, and dynamic resistance.",
    "iiserTips": "At T = 300 K: V_T = (1.380649e-23 x 300) / 1.6021766e-19 = 0.025852 V ~ 26 mV.",
    "commonTrap": "Confusing thermal voltage V_T (~ 26 mV) with diode knee voltage (~ 700 mV).",
    "crossRefs": [
      "vault-28-50",
      "vault-28-70",
      "vault-28-76"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-31",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Mobility Benchmark",
    "title": "Electron to Hole Mobility Ratio in Silicon",
    "latex": "\\frac{\\mu_n}{\\mu_p} \\approx \\frac{1350\\text{ cm}^2/(\\text{V}\\cdot\\text{s})}{480\\text{ cm}^2/(\\text{V}\\cdot\\text{s})} \\approx 2.81",
    "description": "Ratio of electron mobility to hole mobility in high-purity crystalline silicon at room temperature (300 K).",
    "variables": [
      {
        "symbol": "\\mu_n(\\text{Si})",
        "meaning": "Electron mobility (~ 0.135 m^2/(V.s))",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "\\mu_p(\\text{Si})",
        "meaning": "Hole mobility (~ 0.048 m^2/(V.s))",
        "unit": "m^2/(V\\cdot s)"
      }
    ],
    "validity": [
      "Low-doping crystalline Silicon at 300 K"
    ],
    "examApplication": "Explains why n-channel MOSFETs and n-type silicon conduct better and switch faster than p-channel counterparts of identical size.",
    "iiserTips": "Electrons have smaller effective mass (m_e^* < m_h^*) and experience different scattering than valence holes.",
    "commonTrap": "Assuming mobility is constant at high doping. Doping introduces charged ion scattering, which reduces both mu_n and mu_p at high impurity densities.",
    "crossRefs": [
      "vault-28-16",
      "vault-28-18",
      "vault-28-19"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-32",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Macroscopic Electrostatics",
    "title": "Macroscopic Charge Neutrality in Intrinsic Material",
    "latex": "\\rho_{\\text{net}} = e (p - n) = 0 \\implies Q_{\\text{net}} = 0",
    "description": "An intrinsic semiconductor piece is strictly macroscopically neutral throughout its volume.",
    "variables": [
      {
        "symbol": "\\rho_{\\text{net}}",
        "meaning": "Net space charge density",
        "unit": "C/m^3"
      },
      {
        "symbol": "p",
        "meaning": "Hole density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n",
        "meaning": "Electron density",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Uniform intrinsic semiconductor at thermal equilibrium"
    ],
    "examApplication": "High-yield conceptual question: Does an intrinsic semiconductor carrying electric current acquire a net electric charge? Answer: NO, net charge is zero.",
    "iiserTips": "As electrons leave through the anode, identical numbers of electrons are injected through the cathode, keeping net charge exactly zero.",
    "commonTrap": "Thinking that because free carriers exist, the semiconductor has a net electric charge. Total positive charge equals total negative charge everywhere.",
    "crossRefs": [
      "vault-28-17",
      "vault-28-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-33",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Thermal Physics",
    "title": "Carrier Thermal Velocity",
    "latex": "v_{\\text{th}} = \\sqrt{\\frac{3 k_B T}{m^*}} \\approx 10^5\\text{ m/s at } 300\\text{ K}",
    "description": "Root-mean-square random thermal velocity of free carriers inside semiconductor crystal lattice due to thermal agitation.",
    "variables": [
      {
        "symbol": "v_{\\text{th}}",
        "meaning": "Thermal velocity",
        "unit": "m/s"
      },
      {
        "symbol": "m^*",
        "meaning": "Effective mass of carrier",
        "unit": "kg"
      }
    ],
    "validity": [
      "Thermal equilibrium in 3D crystal lattice"
    ],
    "examApplication": "Thermal velocity (~ 10^5 m/s) is vastly larger than typical drift velocity (~ 10^2 to 10^3 m/s) under standard operating fields.",
    "iiserTips": "Carriers execute erratic zigzag Brownian motion with speed ~ 10^5 m/s; an applied electric field merely superimposes a tiny net drift of ~ 100 m/s.",
    "commonTrap": "Confusing thermal velocity v_th (~ 100 km/s) with drift velocity v_d (~ 0.1 km/s).",
    "crossRefs": [
      "vault-28-18",
      "vault-28-19"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-34",
    "chapterId": 28,
    "moduleId": 2,
    "category": "Carrier Fraction",
    "title": "Fraction of Current Carried by Electrons in Intrinsic Silicon",
    "latex": "f_n = \\frac{I_n}{I} = \\frac{\\mu_n}{\\mu_n + \\mu_p} \\approx \\frac{1350}{1350 + 480} \\approx 73.8\\%",
    "description": "Fraction of total electrical current carried by conduction electrons in pure intrinsic silicon at 300 K.",
    "variables": [
      {
        "symbol": "f_n",
        "meaning": "Electron current fraction",
        "unit": "dimensionless (\\%)"
      },
      {
        "symbol": "f_p",
        "meaning": "Hole current fraction (f_p = 1 - f_n \\approx 26.2\\%)",
        "unit": "dimensionless (\\%)"
      }
    ],
    "validity": [
      "Intrinsic Silicon at room temperature"
    ],
    "examApplication": "Favorite IISER IAT conceptual problem: What fraction of current is transported by holes vs electrons in intrinsic silicon?",
    "iiserTips": "Even though n = p, electrons carry ~ 74% and holes carry ~ 26% of current because electrons have higher mobility.",
    "commonTrap": "Answering 50% / 50%. The concentrations are 50% each, but current is weighted by mobility!",
    "crossRefs": [
      "vault-28-22",
      "vault-28-25",
      "vault-28-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-35",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Extrinsic Carriers",
    "title": "Majority Electron Concentration in n-Type Semiconductor",
    "latex": "n \\approx N_D \\quad (\\text{for } N_D \\gg n_i)",
    "description": "In an uncompensated donor-doped n-type semiconductor at room temperature, all donor atoms are ionised, making electron concentration approximately equal to donor density N_D.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Majority electron concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor impurity concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Complete ionization of donor impurities (room temperature extrinsic saturation regime)",
      "Uncompensated doping (N_A = 0)",
      "Doping level N_D >> n_i but nondegenerate (N_D < 10^{25} m^{-3})"
    ],
    "examApplication": "Standard calculation for n-type conductivity, Fermi level position, and minority hole population.",
    "iiserTips": "Typical doping N_D ~ 10^{21} to 10^{23} m^{-3} is vastly larger than n_i (~ 10^{16} m^{-3}), so n is fixed by doping rather than temperature in the operating range.",
    "commonTrap": "Assuming n = N_D at extreme temperatures: at very low T (< 50 K) freeze-out occurs; at very high T (> 500 K) intrinsic carrier excitation dominates (n -> n_i).",
    "crossRefs": [
      "vault-28-36",
      "vault-28-37",
      "vault-28-40"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-36",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Extrinsic Carriers",
    "title": "Majority Hole Concentration in p-Type Semiconductor",
    "latex": "p \\approx N_A \\quad (\\text{for } N_A \\gg n_i)",
    "description": "In an uncompensated acceptor-doped p-type semiconductor at room temperature, complete acceptor ionization makes hole concentration approximately equal to acceptor density N_A.",
    "variables": [
      {
        "symbol": "p",
        "meaning": "Majority hole concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_A",
        "meaning": "Acceptor impurity concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Complete acceptor ionization at operating temperature",
      "Uncompensated doping (N_D = 0)",
      "N_A >> n_i"
    ],
    "examApplication": "Fundamental step in finding p-type conductivity, minority electron density, and built-in junction potentials.",
    "iiserTips": "Common acceptor dopants in Silicon are Group 13 elements: Boron (B), Aluminum (Al), Gallium (Ga), Indium (In).",
    "commonTrap": "Confusing acceptor concentration N_A with ionised acceptor density N_A^-. At 300 K in silicon, N_A^- ~ N_A because the acceptor level is only ~ 0.045 eV above valence band.",
    "crossRefs": [
      "vault-28-35",
      "vault-28-37",
      "vault-28-41"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-37",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Mass-Action Law",
    "title": "Mass-Action Law at Thermal Equilibrium",
    "latex": "n \\cdot p = n_i^2",
    "description": "Universal law of semiconductor statistics: at thermal equilibrium, the product of free electron and hole concentrations is strictly constant at a given temperature, independent of doping.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Electron concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "p",
        "meaning": "Hole concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i^2",
        "meaning": "Square of intrinsic carrier concentration at temperature T",
        "unit": "m^{-6}"
      }
    ],
    "validity": [
      "Thermal equilibrium (no external illumination, no applied voltage bias, no current injection)",
      "Nondegenerate semiconductor (|E_F - E_C| > 3 k_B T and |E_V - E_F| > 3 k_B T)"
    ],
    "examApplication": "High-yield calculation: enables immediate calculation of minority carrier concentration given majority carrier doping.",
    "iiserTips": "If donor doping increases electron concentration by 10^5, hole concentration automatically decreases by 10^5 through increased recombination, keeping n*p = n_i^2 constant!",
    "commonTrap": "Applying mass-action law under forward bias or optical illumination. When excess carriers are injected, n*p > n_i^2!",
    "crossRefs": [
      "vault-28-17",
      "vault-28-35",
      "vault-28-36",
      "vault-28-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-38",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Minority Carrier Concentration",
    "title": "Minority Hole Concentration in n-Type Semiconductor",
    "latex": "p_n = \\frac{n_i^2}{n_n} \\approx \\frac{n_i^2}{N_D}",
    "description": "Calculates the suppressed minority hole density in an n-type semiconductor at thermal equilibrium.",
    "variables": [
      {
        "symbol": "p_n",
        "meaning": "Minority hole density in n-type semiconductor",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Thermal equilibrium",
      "N_D >> n_i"
    ],
    "examApplication": "Numerical test: if n_i = 10^{16} m^{-3} and N_D = 10^{21} m^{-3}, minority hole concentration p = (10^{16})^2 / 10^{21} = 10^{11} m^{-3}.",
    "iiserTips": "Notice the massive asymmetry: majority electrons (10^{21} m^{-3}) outnumber minority holes (10^{11} m^{-3}) by ten orders of magnitude (10^{10} to 1)!",
    "commonTrap": "Thinking minority carriers vanish completely. They are suppressed by recombination, but p_n > 0 is essential for diode reverse leakage current.",
    "crossRefs": [
      "vault-28-35",
      "vault-28-37",
      "vault-28-39"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-39",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Minority Carrier Concentration",
    "title": "Minority Electron Concentration in p-Type Semiconductor",
    "latex": "n_p = \\frac{n_i^2}{p_p} \\approx \\frac{n_i^2}{N_A}",
    "description": "Calculates the suppressed minority electron density in a p-type semiconductor at thermal equilibrium.",
    "variables": [
      {
        "symbol": "n_p",
        "meaning": "Minority electron density in p-type semiconductor",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_A",
        "meaning": "Acceptor concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Thermal equilibrium",
      "N_A >> n_i"
    ],
    "examApplication": "Numerical test: if n_i = 10^{16} m^{-3} and N_A = 2 x 10^{21} m^{-3}, then n = (10^{32}) / (2 x 10^{21}) = 5 x 10^{10} m^{-3}.",
    "iiserTips": "Minority electrons in p-type silicon govern reverse saturation current and base transport in bipolar transistors.",
    "commonTrap": "Confusing minority carrier concentration with majority dopants. N_A is acceptors; n_p is electrons in p-material.",
    "crossRefs": [
      "vault-28-36",
      "vault-28-37",
      "vault-28-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-40",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Extrinsic Conductivity",
    "title": "n-Type Semiconductor Conductivity Approximation",
    "latex": "\\sigma_n = e (n \\mu_n + p \\mu_p) \\approx e N_D \\mu_n",
    "description": "Electrical conductivity of an n-type semiconductor where electron majority conduction overwhelms negligible minority hole conduction.",
    "variables": [
      {
        "symbol": "\\sigma_n",
        "meaning": "n-type conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_n",
        "meaning": "Electron mobility",
        "unit": "m^2/(V\\cdot s)"
      }
    ],
    "validity": [
      "Extrinsic saturation regime (N_D >> n_i)",
      "Neglects minority hole term e*p*mu_p << e*n*mu_n"
    ],
    "examApplication": "Numerical test: for N_D = 10^{21} m^{-3} and mu_n = 0.135 m^2/(V.s), sigma_n = (1.602e-19)(1e21)(0.135) = 21.63 S/m.",
    "iiserTips": "Comparing with intrinsic silicon (sigma_i ~ 2.93 x 10^{-4} S/m), adding 1 part in 50 million of phosphorus increases conductivity by nearly 100,000 times!",
    "commonTrap": "Forgetting that mobility mu_n decreases slightly at high doping due to ionized impurity scattering.",
    "crossRefs": [
      "vault-28-22",
      "vault-28-35",
      "vault-28-41"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-41",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Extrinsic Conductivity",
    "title": "p-Type Semiconductor Conductivity Approximation",
    "latex": "\\sigma_p = e (n \\mu_n + p \\mu_p) \\approx e N_A \\mu_p",
    "description": "Electrical conductivity of a p-type semiconductor where hole majority conduction dominates.",
    "variables": [
      {
        "symbol": "\\sigma_p",
        "meaning": "p-type conductivity",
        "unit": "S/m"
      },
      {
        "symbol": "N_A",
        "meaning": "Acceptor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\mu_p",
        "meaning": "Hole mobility",
        "unit": "m^2/(V\\cdot s)"
      }
    ],
    "validity": [
      "Extrinsic saturation regime (N_A >> n_i)",
      "Neglects minority electron term"
    ],
    "examApplication": "Numerical test: for N_A = 2 x 10^{21} m^{-3} and mu_p = 0.048 m^2/(V.s), sigma_p = (1.602e-19)(2e21)(0.048) = 15.38 S/m.",
    "iiserTips": "Because mu_n > mu_p, to obtain the same conductivity as an n-type sample, a p-type sample requires roughly 2.8 times higher doping concentration N_A.",
    "commonTrap": "Using electron mobility mu_n for p-type calculations. Holes are the majority carriers in p-type; you MUST use hole mobility mu_p!",
    "crossRefs": [
      "vault-28-22",
      "vault-28-36",
      "vault-28-40"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-42",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Fermi Level",
    "title": "Fermi Level Shift in n-Type Semiconductor",
    "latex": "E_F - E_{Fi} = k_B T \\ln\\left(\\frac{N_D}{n_i}\\right)",
    "description": "Quantifies the upward shift of the Fermi level toward the conduction band edge as donor doping concentration increases.",
    "variables": [
      {
        "symbol": "E_F - E_{Fi}",
        "meaning": "Fermi level shift above intrinsic level",
        "unit": "eV"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy (~ 0.0259 eV at 300 K)",
        "unit": "eV"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Nondegenerate n-type semiconductor at thermal equilibrium"
    ],
    "examApplication": "For N_D = 10^{22} m^{-3} and n_i = 10^{16} m^{-3}: E_F - E_{Fi} = (0.02585) ln(10^6) = 0.02585 x 13.816 ~ 0.357 eV above midgap.",
    "iiserTips": "In n-type material, E_F lies closer to the conduction band (E_C). At degenerate doping, E_F penetrates inside the conduction band.",
    "commonTrap": "Thinking E_F is fixed. E_F shifts continuously with both doping concentration and temperature.",
    "crossRefs": [
      "vault-28-28",
      "vault-28-43",
      "vault-28-44"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-43",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Fermi Level",
    "title": "Fermi Level Shift in p-Type Semiconductor",
    "latex": "E_{Fi} - E_F = k_B T \\ln\\left(\\frac{N_A}{n_i}\\right)",
    "description": "Quantifies the downward shift of the Fermi level toward the valence band edge as acceptor doping concentration increases.",
    "variables": [
      {
        "symbol": "E_{Fi} - E_F",
        "meaning": "Fermi level shift below intrinsic level",
        "unit": "eV"
      },
      {
        "symbol": "N_A",
        "meaning": "Acceptor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Nondegenerate p-type semiconductor at thermal equilibrium"
    ],
    "examApplication": "For N_A = 10^{22} m^{-3} and n_i = 10^{16} m^{-3}: E_{Fi} - E_F ~ 0.357 eV below midgap.",
    "iiserTips": "In p-type material, E_F lies closer to the valence band (E_V).",
    "commonTrap": "Inverting the sign: in p-type, E_F is BELOW E_{Fi}, closer to the valence band.",
    "crossRefs": [
      "vault-28-28",
      "vault-28-42",
      "vault-28-45"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-44",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Doping Energy Levels",
    "title": "Donor Impurity Ionization Energy in Silicon",
    "latex": "E_C - E_D \\approx 0.045\\text{ eV} \\quad (\\text{Phosphorus in Si: } 0.045\\text{ eV})",
    "description": "Energy required to ionize a donor electron from the discrete donor level E_D into the conduction band edge E_C.",
    "variables": [
      {
        "symbol": "E_C - E_D",
        "meaning": "Donor ionization energy",
        "unit": "eV"
      },
      {
        "symbol": "E_D",
        "meaning": "Donor energy level",
        "unit": "eV"
      },
      {
        "symbol": "E_C",
        "meaning": "Conduction band edge",
        "unit": "eV"
      }
    ],
    "validity": [
      "Hydrogen-like Bohr model for shallow impurities in dielectric silicon lattice"
    ],
    "examApplication": "Because E_C - E_D (~ 0.045 eV) is comparable to thermal energy at room temperature (k_B T ~ 0.026 eV), thermal energy readily ionizes ~ 100% of donor atoms at 300 K.",
    "iiserTips": "Bohr model in solid: E_ion = 13.6 eV * (m^* / m_e) / epsilon_r^2. In silicon, epsilon_r = 11.7, so E_ion is reduced by factor of ~ 140, dropping from 13.6 eV to ~ 0.05 eV!",
    "commonTrap": "Confusing donor ionization energy (~ 0.045 eV) with band gap Eg (1.12 eV). Donors require ~ 25 times less energy to ionize than breaking a silicon-silicon covalent bond!",
    "crossRefs": [
      "vault-28-05",
      "vault-28-42",
      "vault-28-45"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-45",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Doping Energy Levels",
    "title": "Acceptor Impurity Ionization Energy in Silicon",
    "latex": "E_A - E_V \\approx 0.045\\text{ eV} \\quad (\\text{Boron in Si: } 0.045\\text{ eV})",
    "description": "Energy required for an electron from the valence band edge E_V to jump into a discrete acceptor level E_A, creating a mobile valence hole.",
    "variables": [
      {
        "symbol": "E_A - E_V",
        "meaning": "Acceptor ionization energy",
        "unit": "eV"
      },
      {
        "symbol": "E_A",
        "meaning": "Acceptor energy level",
        "unit": "eV"
      },
      {
        "symbol": "E_V",
        "meaning": "Valence band edge",
        "unit": "eV"
      }
    ],
    "validity": [
      "Shallow trivalent acceptor (Boron) in crystalline silicon"
    ],
    "examApplication": "Confirms complete acceptor ionization at room temperature: at 300 K, virtually all Boron atoms accept an electron, becoming fixed negative ions N_A^-.",
    "iiserTips": "In Germanium, dielectric constant is higher (epsilon_r ~ 16), so donor and acceptor ionization energies are even smaller (~ 0.01 eV), ensuring complete ionization even below 100 K.",
    "commonTrap": "Drawing the acceptor level near the conduction band. E_A is situated immediately ABOVE the valence band edge E_V!",
    "crossRefs": [
      "vault-28-05",
      "vault-28-43",
      "vault-28-44"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-46",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Space Charge Neutrality",
    "title": "General Space-Charge Neutrality Equation",
    "latex": "n + N_A^- = p + N_D^+",
    "description": "Exact electro-neutrality condition in any uniformly doped semiconductor: total negative charge density equals total positive charge density.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Mobile free electron density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_A^-",
        "meaning": "Fixed ionised acceptor ion density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "p",
        "meaning": "Mobile valence hole density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D^+",
        "meaning": "Fixed ionised donor ion density",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Homogeneous bulk semiconductor outside space-charge depletion zones",
      "Thermal equilibrium or steady-state"
    ],
    "examApplication": "CRITICAL IAT RULE: A piece of n-type or p-type semiconductor is completely electrically neutral macroscopically!",
    "iiserTips": "In n-type: each free electron (negative) is accompanied by an ionized donor atom (positive) fixed in the lattice: n ~ N_D^+, so net charge = 0.",
    "commonTrap": "Believing an n-type semiconductor has a net negative charge and a p-type semiconductor has a net positive charge. BOTH ARE 100% ELECTRICALLY NEUTRAL!",
    "crossRefs": [
      "vault-28-32",
      "vault-28-35",
      "vault-28-36"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-47",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Carrier Ratio",
    "title": "Majority to Minority Carrier Density Ratio",
    "latex": "\\frac{n}{p} = \\left(\\frac{N_D}{n_i}\\right)^2 \\quad (\\text{in n-type})",
    "description": "Expresses the ratio of majority carrier concentration to minority carrier concentration in an extrinsic semiconductor.",
    "variables": [
      {
        "symbol": "n/p",
        "meaning": "Carrier ratio in n-type",
        "unit": "dimensionless"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Thermal equilibrium, N_D >> n_i"
    ],
    "examApplication": "If N_D/n_i = 10^5, then n/p = (10^5)^2 = 10^{10}. For every hole, there are ten billion electrons!",
    "iiserTips": "Shows how severely minority carriers are suppressed by heavy doping.",
    "commonTrap": "Assuming the ratio is linear (N_D / n_i). By the mass-action law, it scales as the SQUARE (N_D / n_i)^2!",
    "crossRefs": [
      "vault-28-37",
      "vault-28-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-48",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Compensated Doping",
    "title": "Compensated Semiconductor Net Carrier Concentration",
    "latex": "n \\approx N_D - N_A \\quad (\\text{when } N_D > N_A \\gg n_i)",
    "description": "When a semiconductor contains both donor and acceptor impurities, the donors first compensate the acceptors; the remaining excess dopants determine conductivity.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Net electron density",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Total donor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_A",
        "meaning": "Total acceptor concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Compensated doping with complete ionization",
      "N_D > N_A >> n_i"
    ],
    "examApplication": "Frequently used in fabrication: a p-type substrate can be converted to an n-type region (e.g. for creating a p-n junction) by counter-doping with N_D > N_A.",
    "iiserTips": "If N_A > N_D >> n_i, the material becomes p-type with net hole density p ~ N_A - N_D.",
    "commonTrap": "Adding dopants together: n != N_D + N_A. Acceptors trap donor electrons, so they subtract!",
    "crossRefs": [
      "vault-28-35",
      "vault-28-36",
      "vault-28-46"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-49",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Temperature Regimes",
    "title": "Three Temperature Regimes of Extrinsic Semiconductors",
    "latex": "n(T): \\quad \\text{Freeze-out (low } T) \\to \\text{Extrinsic Saturation (moderate } T) \\to \\text{Intrinsic (high } T)",
    "description": "As temperature increases: 1. Low T (T < 100 K): dopants freeze out (n < N_D). 2. Moderate T (100 K to 450 K): all dopants ionised (n ~ N_D = const). 3. High T (T > 500 K): intrinsic generation dominates (n ~ n_i >> N_D).",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "K"
      },
      {
        "symbol": "n",
        "meaning": "Free electron concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Extrinsic semiconductor over wide temperature span (0 K to 800 K)"
    ],
    "examApplication": "High-yield conceptual question: What happens to a doped semiconductor at very high temperatures? It loses its extrinsic identity and behaves like an INTRINSIC semiconductor!",
    "iiserTips": "In the extrinsic plateau, n is constant, so resistivity actually increases with T due to lattice phonon scattering (positive temp coefficient over a limited range).",
    "commonTrap": "Assuming extrinsic semiconductors always have a negative temperature coefficient. In the extrinsic saturation regime, rho increases with T like a metal!",
    "crossRefs": [
      "vault-28-12",
      "vault-28-26",
      "vault-28-35"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-50",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Impurity Classification",
    "title": "Dopant Impurity Table for Silicon",
    "latex": "\\text{Donors (Pentavalent, Gr 15): P, As, Sb} \\quad | \\quad \\text{Acceptors (Trivalent, Gr 13): B, Al, Ga, In}",
    "description": "Classification of electrically active shallow dopants for group 14 tetravalent semiconductors (Silicon and Germanium).",
    "variables": [
      {
        "symbol": "\\text{Group 15}",
        "meaning": "5 valence electrons: 4 bond, 1 donated",
        "unit": "dopants"
      },
      {
        "symbol": "\\text{Group 13}",
        "meaning": "3 valence electrons: 3 bond, 1 hole created",
        "unit": "dopants"
      }
    ],
    "validity": [
      "Substitutional doping in diamond-cubic crystal lattice"
    ],
    "examApplication": "Direct matching question: Doping Silicon with Indium yields p-type; doping with Arsenic yields n-type.",
    "iiserTips": "Mnemonics: 'PAN' (Phosphorus, Arsenic -> N-type); 'BAG' (Boron, Aluminum, Gallium -> P-type).",
    "commonTrap": "Confusing group numbers: Group 15 are pentavalent donors; Group 13 are trivalent acceptors.",
    "crossRefs": [
      "vault-28-35",
      "vault-28-36"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-51",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Extrinsic Resistivity",
    "title": "n-Type and p-Type Resistivity Formulas",
    "latex": "\\rho_n \\approx \\frac{1}{e N_D \\mu_n}, \\qquad \\rho_p \\approx \\frac{1}{e N_A \\mu_p}",
    "description": "Simplified resistivity formulas for extrinsic semiconductors in the complete ionization regime.",
    "variables": [
      {
        "symbol": "\\rho_n",
        "meaning": "n-type resistivity",
        "unit": "\\Omega\\cdot m"
      },
      {
        "symbol": "\\rho_p",
        "meaning": "p-type resistivity",
        "unit": "\\Omega\\cdot m"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Uncompensated doping, room temperature, N_D or N_A >> n_i"
    ],
    "examApplication": "Quick conversion formula for calculating resistance R = rho * L / A of integrated circuit diffused resistors.",
    "iiserTips": "For N_D = 10^{22} m^{-3} in Si: rho_n = 1 / (1.6e-19 * 1e22 * 0.135) = 0.0463 Ohm.m (or 4.63 Ohm.cm).",
    "commonTrap": "Mixing up units: semiconductor literature often uses Ohm.cm instead of Ohm.m (1 Ohm.m = 100 Ohm.cm). Always use SI units (Ohm.m) in IAT!",
    "crossRefs": [
      "vault-28-04",
      "vault-28-40",
      "vault-28-41"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-52",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Doping Ratio",
    "title": "Doping Ratio in Practical Silicon Devices",
    "latex": "\\text{Doping Ratio} = \\frac{N_D}{N_{\\text{Si}}} = \\frac{10^{22}\\text{ m}^{-3}}{5 \\times 10^{28}\\text{ m}^{-3}} = 2 \\times 10^{-7} \\quad (\\sim 1\\text{ in } 5\\text{ million})",
    "description": "Ratio of dopant atoms to host silicon atoms in typical semiconductor devices, highlighting how ultra-low impurity levels completely transform electrical properties.",
    "variables": [
      {
        "symbol": "N_{\\text{Si}}",
        "meaning": "Atomic density of crystalline silicon (~ 5 x 10^{28} m^{-3})",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Moderate doping regime in silicon integrated circuits"
    ],
    "examApplication": "Conceptual insight: Semiconductors are extremely sensitive to impurities. A purity of 99.9999999% ('nine nines') is required for semiconductor grade silicon!",
    "iiserTips": "Adding just 1 part per billion of boron or phosphorus changes silicon's conductivity by orders of magnitude.",
    "commonTrap": "Thinking semiconductors contain massive percentages of dopants. Dopants make up less than 0.001% of the crystal!",
    "crossRefs": [
      "vault-28-35",
      "vault-28-40"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-53",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Carrier Conservation",
    "title": "Carrier Concentration Product Independence from Doping",
    "latex": "n(N_D) \\cdot p(N_D) = n(N_A) \\cdot p(N_A) = n_i^2(T)",
    "description": "Re-emphasizes that doping shifts the individual carrier concentrations inversely while their product is strictly dictated by temperature and band gap.",
    "variables": [
      {
        "symbol": "n \\cdot p",
        "meaning": "Equilibrium carrier product",
        "unit": "m^{-6}"
      },
      {
        "symbol": "n_i^2(T)",
        "meaning": "Constant dependent only on temperature T and material Eg",
        "unit": "m^{-6}"
      }
    ],
    "validity": [
      "Thermal equilibrium across all doping levels below degeneracy"
    ],
    "examApplication": "Key invariant in semiconductor physics: doping does NOT change n_i or the product n*p; it only alters the individual ratio n/p.",
    "iiserTips": "If an exam question asks: 'By how much does the product n*p change when Silicon is doped with 10^{22} donors at 300 K?', the answer is: ZERO CHANGE (it remains n_i^2).",
    "commonTrap": "Answering that the product n*p increases with doping. The product remains strictly invariant at constant temperature!",
    "crossRefs": [
      "vault-28-17",
      "vault-28-37"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-54",
    "chapterId": 28,
    "moduleId": 3,
    "category": "Carrier Statistics",
    "title": "Quadratic Equation for Majority Carrier with Low Doping",
    "latex": "n = \\frac{N_D + \\sqrt{N_D^2 + 4 n_i^2}}{2}",
    "description": "Exact solution for electron concentration in n-type semiconductor valid across all doping levels, including when N_D is comparable to or smaller than n_i.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Exact electron concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Uncompensated semiconductor at thermal equilibrium",
      "Derived from charge neutrality n = N_D + p = N_D + n_i^2 / n => n^2 - N_D n - n_i^2 = 0"
    ],
    "examApplication": "When N_D >> n_i, this simplifies to n ~ N_D. When N_D = 0 (intrinsic), this simplifies to n = n_i.",
    "iiserTips": "Essential when calculating carrier concentrations at elevated temperatures where N_D is comparable to n_i.",
    "commonTrap": "Using n ~ N_D when N_D is close to n_i (e.g. N_D = 2 x 10^{16} m^{-3} in silicon at 300 K). You must use the quadratic formula when N_D < 10 n_i.",
    "crossRefs": [
      "vault-28-35",
      "vault-28-46"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-55",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Diffusion Dynamics",
    "title": "Carrier Diffusion Current Density (Fick's Law)",
    "latex": "J_{\\text{diff},n} = +e D_n \\frac{dn}{dx}, \\qquad J_{\\text{diff},p} = -e D_p \\frac{dp}{dx}",
    "description": "Diffusion current densities driven by carrier concentration gradients across space. Notice the opposite signs due to negative electron charge vs positive hole charge.",
    "variables": [
      {
        "symbol": "J_{\\text{diff},n}",
        "meaning": "Electron diffusion current density",
        "unit": "A/m^2"
      },
      {
        "symbol": "J_{\\text{diff},p}",
        "meaning": "Hole diffusion current density",
        "unit": "A/m^2"
      },
      {
        "symbol": "D_n",
        "meaning": "Electron diffusion coefficient (diffusivity)",
        "unit": "m^2/s"
      },
      {
        "symbol": "D_p",
        "meaning": "Hole diffusion coefficient (diffusivity)",
        "unit": "m^2/s"
      },
      {
        "symbol": "dn/dx",
        "meaning": "Electron concentration gradient",
        "unit": "m^{-4}"
      },
      {
        "symbol": "dp/dx",
        "meaning": "Hole concentration gradient",
        "unit": "m^{-4}"
      }
    ],
    "validity": [
      "Carrier concentration gradients in 1D transport",
      "Fickian diffusion approximation"
    ],
    "examApplication": "Explains why diffusion occurs during p-n junction formation: huge concentration gradients exist between p-side and n-side.",
    "iiserTips": "Sign explanation: Holes diffuse down gradient (dp/dx < 0). Since holes are positive, current flows along diffusion: J_diff,p = -e D_p (dp/dx) > 0. Electrons diffuse down dn/dx < 0, but carry -e, so J_diff,n = -(-e) D_n (dn/dx) = +e D_n (dn/dx) > 0.",
    "commonTrap": "Putting negative signs on both diffusion currents. In the standard convention, electron diffusion has a PLUS sign: J_{diff,n} = +e D_n (dn/dx).",
    "crossRefs": [
      "vault-28-56",
      "vault-28-57",
      "vault-28-58"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-56",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Einstein Relation",
    "title": "Einstein Relation for Carrier Diffusivity and Mobility",
    "latex": "\\frac{D_n}{\\mu_n} = \\frac{D_p}{\\mu_p} = \\frac{k_B T}{e} = V_T",
    "description": "Fundamental thermodynamic relation linking carrier diffusion coefficient D to carrier mobility mu via thermal voltage V_T.",
    "variables": [
      {
        "symbol": "D",
        "meaning": "Diffusion coefficient",
        "unit": "m^2/s"
      },
      {
        "symbol": "\\mu",
        "meaning": "Mobility",
        "unit": "m^2/(V\\cdot s)"
      },
      {
        "symbol": "V_T",
        "meaning": "Thermal voltage (k_B T / e ~ 0.0259 V at 300 K)",
        "unit": "V"
      }
    ],
    "validity": [
      "Nondegenerate semiconductor under thermal equilibrium",
      "Classical Boltzmann carrier statistics"
    ],
    "examApplication": "Standard calculation: given mobility mu_n = 0.135 m^2/(V.s) at 300 K, find diffusivity D_n = mu_n * V_T = 0.135 * 0.02585 ~ 3.49 x 10^{-3} m^2/s (~ 34.9 cm^2/s).",
    "iiserTips": "Shows that diffusion and drift are governed by the exact same underlying microscopic scattering processes.",
    "commonTrap": "Inverting the ratio: D / mu = V_T. D is proportional to mobility and temperature (D = mu k_B T / e).",
    "crossRefs": [
      "vault-28-20",
      "vault-28-55"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-57",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Junction Formation",
    "title": "Initial Carrier Diffusion Directions During Formation",
    "latex": "\\text{Electrons: } n \\longrightarrow p, \\qquad \\text{Holes: } p \\longrightarrow n",
    "description": "When p-type and n-type semiconductors meet, majority electrons diffuse from n-side to p-side, and majority holes diffuse from p-side to n-side.",
    "variables": [
      {
        "symbol": "n \\to p",
        "meaning": "Diffusion of majority electrons across metallurgical junction",
        "unit": "direction"
      },
      {
        "symbol": "p \\to n",
        "meaning": "Diffusion of majority holes across metallurgical junction",
        "unit": "direction"
      }
    ],
    "validity": [
      "Initial formation of p-n junction before equilibrium is established"
    ],
    "examApplication": "High-yield IISER IAT conceptual question: Which way do electrons and holes diffuse when a p-n junction is formed?",
    "iiserTips": "Both diffusion currents flow from p to n! Holes (p -> n) create current p -> n. Electrons (n -> p) carry negative charge, so their current also flows p -> n!",
    "commonTrap": "Saying electron diffusion current flows n to p. Physical electrons move n to p, but their conventional electrical current flows p to n!",
    "crossRefs": [
      "vault-28-55",
      "vault-28-58",
      "vault-28-60"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-58",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Depletion Region",
    "title": "Depletion Region Fixed Ion Space Charge",
    "latex": "\\text{Depleted n-side: Fixed } N_D^+ \\text{ (Positive ions)} \\quad | \\quad \\text{Depleted p-side: Fixed } N_A^- \\text{ (Negative ions)}",
    "description": "As mobile electrons and holes diffuse across the junction and recombine, they unmask uncompensated ionised donor atoms (+e) on the n-side and acceptor atoms (-e) on the p-side.",
    "variables": [
      {
        "symbol": "N_D^+",
        "meaning": "Fixed positive ionised donor cores in n-depletion layer",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_A^-",
        "meaning": "Fixed negative ionised acceptor cores in p-depletion layer",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Depletion approximation: mobile carriers are completely swept out of the space-charge layer"
    ],
    "examApplication": "Identifies the signs of fixed space charge in the depletion region.",
    "iiserTips": "The depletion region is depleted of MOBILE charge carriers (electrons and holes), but is filled with IMMOBILE fixed ionic charges locked in the crystal lattice.",
    "commonTrap": "Assuming the depletion region is uncharged. The depletion region has a strong net space charge density: +e N_D on n-side and -e N_A on p-side!",
    "crossRefs": [
      "vault-28-59",
      "vault-28-60"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-59",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Built-in Electric Field",
    "title": "Built-in Electric Field Direction",
    "latex": "\\vec{E}_{\\text{bi}} \\text{ points strictly from depleted } n\\text{-side } (+N_D^+) \\text{ to depleted } p\\text{-side } (-N_A^-)",
    "description": "The electrostatic field established by unmasked fixed ions inside the depletion region points from the positive donor ions on the n-side to the negative acceptor ions on the p-side.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{bi}}",
        "meaning": "Built-in electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "All p-n junctions at thermal equilibrium or under external bias"
    ],
    "examApplication": "CRITICAL IAT RULE: Built-in electric field points from n to p. It opposes further diffusion of majority carriers and drives minority carriers across.",
    "iiserTips": "Because E points n -> p, it pushes majority electrons (in n) backward into n, and majority holes (in p) backward into p, halting further diffusion!",
    "commonTrap": "Drawing the electric field pointing from p to n. It ALWAYS points from positive charges (n-side) to negative charges (p-side), i.e., from n to p!",
    "crossRefs": [
      "vault-28-58",
      "vault-28-60",
      "vault-28-63"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-60",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Junction Equilibrium",
    "title": "Equilibrium Detailed Balance of Drift and Diffusion",
    "latex": "I_{\\text{net}} = I_{\\text{diffusion}} + I_{\\text{drift}} = 0",
    "description": "At thermal equilibrium in an isolated p-n junction, forward majority-carrier diffusion current is exactly canceled by reverse minority-carrier drift current for both electrons and holes individually.",
    "variables": [
      {
        "symbol": "I_{\\text{diffusion}}",
        "meaning": "Majority carrier diffusion current (p to n)",
        "unit": "A"
      },
      {
        "symbol": "I_{\\text{drift}}",
        "meaning": "Minority carrier drift current (n to p)",
        "unit": "A"
      },
      {
        "symbol": "I_{\\text{net}}",
        "meaning": "Net terminal current = 0",
        "unit": "A"
      }
    ],
    "validity": [
      "Thermal equilibrium with zero applied external bias (V_D = 0)"
    ],
    "examApplication": "Fundamental law: An isolated unbiased p-n junction produces zero net electric current. A voltmeter connected across an isolated diode reads 0 V.",
    "iiserTips": "Detailed balance holds for both carriers separately: J_{n,\\text{diff}} + J_{n,\\text{drift}} = 0 and J_{p,\\text{diff}} + J_{p,\\text{drift}} = 0.",
    "commonTrap": "Thinking you can extract power or current from the built-in potential barrier with a wire. Metal-semiconductor contact potentials cancel V_bi exactly in a closed loop!",
    "crossRefs": [
      "vault-28-55",
      "vault-28-59",
      "vault-28-61"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-61",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Built-in Potential",
    "title": "Built-in Potential Barrier Equation",
    "latex": "V_{\\text{bi}} = \\frac{k_B T}{e} \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right) = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)",
    "description": "Equilibrium contact potential barrier developed across an abrupt p-n junction under nondegenerate conditions.",
    "variables": [
      {
        "symbol": "V_{\\text{bi}}",
        "meaning": "Built-in potential barrier",
        "unit": "V"
      },
      {
        "symbol": "V_T",
        "meaning": "Thermal voltage (~ 0.02585 V at 300 K)",
        "unit": "V"
      },
      {
        "symbol": "N_A",
        "meaning": "Acceptor concentration on p-side",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "Donor concentration on n-side",
        "unit": "m^{-3}"
      },
      {
        "symbol": "n_i",
        "meaning": "Intrinsic carrier concentration",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Abrupt uniformly doped p-n junction",
      "Thermal equilibrium, nondegenerate doping"
    ],
    "examApplication": "Numerical validation: N_A = N_D = 10^{22} m^{-3}, n_i = 10^{16} m^{-3} at 300 K: V_{bi} = 0.025852 ln(10^{44} / 10^{32}) = 0.025852 ln(10^{12}) = 0.025852 x 27.631 = 0.7143 V.",
    "iiserTips": "Notice V_{bi} increases logarithmically with doping product N_A * N_D, and decreases with temperature (because n_i^2 increases exponentially with T).",
    "commonTrap": "Confusing V_{bi} with the diode knee voltage 0.7 V. V_{bi} is an electrostatic potential barrier inside the crystal that depends on doping; 0.7 V is an approximate circuit benchmark.",
    "crossRefs": [
      "vault-28-20",
      "vault-28-37",
      "vault-28-64"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-62",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Depletion Width",
    "title": "Depletion Region Space-Charge Neutrality",
    "latex": "q N_A x_p = q N_D x_n \\implies \\frac{x_p}{x_n} = \\frac{N_D}{N_A}",
    "description": "Total uncompensated negative charge on p-side equals total uncompensated positive charge on n-side. Therefore, depletion width extends deeper into the more lightly doped side.",
    "variables": [
      {
        "symbol": "x_p",
        "meaning": "Depletion width penetrating into p-side",
        "unit": "m or \\mu m"
      },
      {
        "symbol": "x_n",
        "meaning": "Depletion width penetrating into n-side",
        "unit": "m or \\mu m"
      },
      {
        "symbol": "N_A",
        "meaning": "p-side acceptor doping",
        "unit": "m^{-3}"
      },
      {
        "symbol": "N_D",
        "meaning": "n-side donor doping",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Abrupt step junction under depletion approximation"
    ],
    "examApplication": "High-yield calculation: In a p^+ - n junction where N_A >> N_D, x_p << x_n: the depletion layer penetrates almost entirely into the lightly doped n-side!",
    "iiserTips": "Golden Rule of Depletion: Heavy doping = narrow depletion; Light doping = wide depletion. x_p / x_n = N_D / N_A.",
    "commonTrap": "Assuming the metallurgical junction lies in the exact middle of the depletion region. It is only in the middle if N_A = N_D (symmetrically doped).",
    "crossRefs": [
      "vault-28-58",
      "vault-28-63"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-63",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Depletion Width",
    "title": "Total Equilibrium Depletion Width",
    "latex": "W = x_n + x_p = \\sqrt{\\frac{2 \\varepsilon_s V_{\\text{bi}}}{e} \\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)}",
    "description": "Total width of the space charge depletion region at zero external bias.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Total depletion layer width",
        "unit": "m (typically 0.1 to 1 \\mu m)"
      },
      {
        "symbol": "\\varepsilon_s",
        "meaning": "Semiconductor permittivity (\\varepsilon_s = \\varepsilon_r \\varepsilon_0 \\approx 11.7 \\times 8.854 \\times 10^{-12} \\text{ F/m})",
        "unit": "F/m"
      },
      {
        "symbol": "V_{\\text{bi}}",
        "meaning": "Built-in potential barrier",
        "unit": "V"
      }
    ],
    "validity": [
      "Abrupt junction at zero applied bias (thermal equilibrium)"
    ],
    "examApplication": "Shows that depletion width W is inversely proportional to square root of doping: heavier doping creates narrower depletion widths.",
    "iiserTips": "For heavily doped junctions (e.g. Zener diodes with N_A, N_D ~ 10^{24} m^{-3}), W is extremely narrow (< 10 nm), enabling quantum mechanical electron tunneling!",
    "commonTrap": "Using vacuum permittivity epsilon_0 alone. You must multiply by the relative permittivity of silicon: epsilon_s = 11.7 * epsilon_0.",
    "crossRefs": [
      "vault-28-61",
      "vault-28-62",
      "vault-28-65",
      "vault-28-66"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-64",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Biased Junction",
    "title": "Effective Potential Barrier Under Bias",
    "latex": "V_{\\text{eff}} = \\begin{cases} V_{\\text{bi}} - V_F & (\\text{Forward Bias, } V_F > 0) \\\\[6pt] V_{\\text{bi}} + V_R & (\\text{Reverse Bias, } V_R > 0) \\end{cases}",
    "description": "External bias modulates the height of the potential barrier opposing majority carrier diffusion.",
    "variables": [
      {
        "symbol": "V_{\\text{eff}}",
        "meaning": "Effective potential barrier height",
        "unit": "V"
      },
      {
        "symbol": "V_F",
        "meaning": "Forward bias voltage (anode positive)",
        "unit": "V"
      },
      {
        "symbol": "V_R",
        "meaning": "Reverse bias voltage magnitude (anode negative)",
        "unit": "V"
      }
    ],
    "validity": [
      "Biased p-n junction with low series resistance drop"
    ],
    "examApplication": "Forward bias lowers the barrier (V_bi - V_F), allowing exponential diffusion current. Reverse bias raises the barrier (V_bi + V_R), blocking diffusion.",
    "iiserTips": "Forward bias connects external '+' to p-side and '-' to n-side, creating an external field opposite to E_{bi}, reducing the net barrier.",
    "commonTrap": "Thinking reverse bias reduces the barrier. Reverse bias STRENGTHENS the field and INCREASES the barrier height to V_bi + V_R.",
    "crossRefs": [
      "vault-28-61",
      "vault-28-65",
      "vault-28-66"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-65",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Biased Depletion Width",
    "title": "Depletion Width Under Forward Bias (Narrowing)",
    "latex": "W(V_F) = W_0 \\sqrt{1 - \\frac{V_F}{V_{\\text{bi}}}} < W_0",
    "description": "Forward bias reduces the net barrier across the junction, causing the depletion region to shrink and narrow.",
    "variables": [
      {
        "symbol": "W(V_F)",
        "meaning": "Depletion width under forward bias",
        "unit": "m"
      },
      {
        "symbol": "W_0",
        "meaning": "Equilibrium zero-bias depletion width",
        "unit": "m"
      },
      {
        "symbol": "V_F",
        "meaning": "Applied forward voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Forward bias below flat-band (V_F < V_{bi})"
    ],
    "examApplication": "High-yield IISER IAT concept: Under forward bias, the depletion layer becomes NARROWER.",
    "iiserTips": "As V_F approaches V_bi, the barrier collapses and the depletion region nearly vanishes, allowing massive diffusion current.",
    "commonTrap": "Confusing forward bias with reverse bias. Forward bias NARROWS the depletion width; reverse bias WIDENS it.",
    "crossRefs": [
      "vault-28-63",
      "vault-28-64",
      "vault-28-66"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-66",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Biased Depletion Width",
    "title": "Depletion Width Under Reverse Bias (Widening)",
    "latex": "W(V_R) = W_0 \\sqrt{1 + \\frac{V_R}{V_{\\text{bi}}}} > W_0",
    "description": "Reverse bias pulls majority carriers away from the metallurgical junction, expanding the depletion region and widening the space charge layer.",
    "variables": [
      {
        "symbol": "W(V_R)",
        "meaning": "Depletion width under reverse bias",
        "unit": "m"
      },
      {
        "symbol": "V_R",
        "meaning": "Applied reverse voltage magnitude",
        "unit": "V"
      }
    ],
    "validity": [
      "Reverse bias below breakdown voltage (V_R < V_{BR})"
    ],
    "examApplication": "Under reverse bias, depletion layer width W INCREASES proportionally to \\sqrt{V_{\\text{bi}} + V_R}.",
    "iiserTips": "Widening the depletion layer increases transition capacitance plate separation, decreasing depletion capacitance C_j.",
    "commonTrap": "Thinking reverse bias shrinks the depletion region. Reverse bias drives carriers further away from the junction, WIDENING the depletion zone.",
    "crossRefs": [
      "vault-28-63",
      "vault-28-64",
      "vault-28-67"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-67",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Junction Capacitance",
    "title": "Junction (Depletion) Transition Capacitance",
    "latex": "C_j = \\frac{\\varepsilon_s A}{W} = \\frac{C_{j0}}{\\sqrt{1 + V_R / V_{\\text{bi}}}}",
    "description": "Capacitance arising from the dipole space-charge layer of fixed ions in the reverse-biased depletion region, behaving as a parallel-plate capacitor of width W.",
    "variables": [
      {
        "symbol": "C_j",
        "meaning": "Junction capacitance",
        "unit": "F (typically pF)"
      },
      {
        "symbol": "C_{j0}",
        "meaning": "Zero-bias junction capacitance",
        "unit": "F"
      },
      {
        "symbol": "W",
        "meaning": "Depletion width",
        "unit": "m"
      },
      {
        "symbol": "V_R",
        "meaning": "Reverse bias voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Reverse-biased p-n junction",
      "Basis of varactor (varicap) diodes"
    ],
    "examApplication": "Varactor diodes exploit C_j \\propto 1/\\sqrt{V_R} as a voltage-variable tuning capacitor in RF oscillators and radio receivers.",
    "iiserTips": "As reverse bias V_R increases, W widens, so capacitance C_j decreases.",
    "commonTrap": "Confusing transition capacitance C_j (dominant in reverse bias) with diffusion capacitance C_d (dominant in forward bias).",
    "crossRefs": [
      "vault-28-63",
      "vault-28-66",
      "vault-28-68"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-68",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Junction Capacitance",
    "title": "Diffusion Capacitance Under Forward Bias",
    "latex": "C_d = \\frac{d Q_d}{d V_D} = \\frac{\\tau_T I_D}{\\eta V_T}",
    "description": "Capacitance caused by the storage of injected minority carriers in the neutral regions adjacent to the forward-biased junction.",
    "variables": [
      {
        "symbol": "C_d",
        "meaning": "Diffusion capacitance",
        "unit": "F (often nF to \\mu F)"
      },
      {
        "symbol": "\\tau_T",
        "meaning": "Minority carrier transit time / lifetime",
        "unit": "s"
      },
      {
        "symbol": "I_D",
        "meaning": "Forward diode current",
        "unit": "A"
      },
      {
        "symbol": "V_T",
        "meaning": "Thermal voltage (~ 26 mV)",
        "unit": "V"
      }
    ],
    "validity": [
      "Forward-biased p-n junction with significant forward current I_D"
    ],
    "examApplication": "Notice that C_d is directly proportional to forward current I_D: at high currents, C_d >> C_j by thousands of times.",
    "iiserTips": "Diffusion capacitance limits the high-frequency switching speed of rectifier diodes due to reverse recovery time.",
    "commonTrap": "Expecting C_d in reverse bias. Under reverse bias, I_D ~ 0, so C_d vanishes and only C_j exists.",
    "crossRefs": [
      "vault-28-67",
      "vault-28-69"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-69",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Maximum Electric Field",
    "title": "Maximum Built-in Electric Field at Metallurgical Junction",
    "latex": "E_{\\max} = -\\frac{2 V_{\\text{bi}}}{W} = -\\frac{e N_D x_n}{\\varepsilon_s}",
    "description": "The peak electric field inside an abrupt p-n junction occurs precisely at the metallurgical junction (x = 0) where space-charge changes sign.",
    "variables": [
      {
        "symbol": "E_{\\max}",
        "meaning": "Maximum electric field magnitude",
        "unit": "V/m"
      },
      {
        "symbol": "V_{\\text{bi}}",
        "meaning": "Built-in potential",
        "unit": "V"
      },
      {
        "symbol": "W",
        "meaning": "Total depletion width",
        "unit": "m"
      }
    ],
    "validity": [
      "Abrupt step junction with triangular electric field profile"
    ],
    "examApplication": "For V_{bi} ~ 0.7 V and W ~ 0.5 \\mu m: E_{max} = 2(0.7) / (0.5 x 10^{-6}) = 2.8 x 10^6 V/m (nearly 3 million volts per metre!).",
    "iiserTips": "Electric field inside a microscopic junction is enormous (~ millions of V/m) because the voltage drop occurs across a sub-micron distance.",
    "commonTrap": "Assuming electric field is constant across the depletion layer. In a uniformly doped abrupt junction, E(x) is triangular: zero at the edges, peaking at x = 0.",
    "crossRefs": [
      "vault-28-59",
      "vault-28-61",
      "vault-28-63"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-70",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Energy Band Alignment",
    "title": "Energy Band Diagram at Thermal Equilibrium",
    "latex": "q V_{\\text{bi}} = (E_{Fi} - E_F)_p + (E_F - E_{Fi})_n = E_g - (E_C - E_F)_n - (E_F - E_V)_p",
    "description": "At thermal equilibrium, the Fermi level E_F is constant and flat throughout the entire p-n structure. This forces the conduction and valence band edges to bend smoothly across the depletion region by total energy q*V_bi.",
    "variables": [
      {
        "symbol": "q V_{\\text{bi}}",
        "meaning": "Total band bending energy barrier",
        "unit": "eV"
      },
      {
        "symbol": "E_F",
        "meaning": "Universal flat Fermi level at equilibrium",
        "unit": "eV"
      }
    ],
    "validity": [
      "Thermal equilibrium with zero applied bias"
    ],
    "examApplication": "Universal solid-state physics rule: At thermal equilibrium, the Fermi level MUST be horizontal and flat across all regions in contact.",
    "iiserTips": "Under forward bias, the p-side Fermi level drops relative to the n-side by q*V_F, reducing the band bending to q(V_bi - V_F).",
    "commonTrap": "Drawing a discontinuous step in the Fermi level at equilibrium. The Fermi level is flat; the band edges E_C and E_V bend smoothly!",
    "crossRefs": [
      "vault-28-05",
      "vault-28-28",
      "vault-28-61"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-71",
    "chapterId": 28,
    "moduleId": 4,
    "category": "One-Sided Junction",
    "title": "One-Sided Abrupt Junction Approximation (p^+ n)",
    "latex": "W \\approx x_n \\approx \\sqrt{\\frac{2 \\varepsilon_s V_{\\text{bi}}}{e N_D}} \\quad (\\text{when } N_A \\gg N_D)",
    "description": "In a heavily doped p-side (p^+ - n) junction, the depletion layer on the heavily doped side is negligible, and the depletion region extends almost exclusively into the lightly doped n-side.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Total depletion width",
        "unit": "m"
      },
      {
        "symbol": "N_D",
        "meaning": "Lightly doped n-side donor density",
        "unit": "m^{-3}"
      }
    ],
    "validity": [
      "Asymmetric one-sided junction (N_A / N_D > 100)"
    ],
    "examApplication": "Standard architecture for solar cells, power diodes, and Zener junctions.",
    "iiserTips": "The lightly doped side completely dominates the depletion width W, breakdown voltage V_{BR}, and junction capacitance C_j.",
    "commonTrap": "Using N_A in the denominator when calculating W for a p^+ - n junction. The lightly doped side (N_D) controls the width!",
    "crossRefs": [
      "vault-28-62",
      "vault-28-63"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-72",
    "chapterId": 28,
    "moduleId": 4,
    "category": "Built-in Potential Dependence",
    "title": "Temperature Dependence of Built-in Potential",
    "latex": "\\frac{d V_{\\text{bi}}}{dT} < 0 \\quad (\\approx -1.5\\text{ to } -2.0\\text{ mV/K})",
    "description": "As temperature rises, intrinsic concentration n_i increases exponentially (n_i^2 \\propto e^{-E_g / k_B T}), which overwhelms the linear T factor in V_T, causing V_bi to decrease with temperature.",
    "variables": [
      {
        "symbol": "d V_{\\text{bi}} / dT",
        "meaning": "Temperature coefficient of built-in potential",
        "unit": "V/K or mV/K"
      }
    ],
    "validity": [
      "Moderate operating temperatures (200 K to 400 K)"
    ],
    "examApplication": "Explains why diode forward knee voltage decreases by approximately 2 mV per degree Celsius temperature rise.",
    "iiserTips": "A silicon diode forward voltage decreases by ~ 2 mV/K (dV_F / dT ~ -2 mV/degC), making forward-biased diodes useful as linear cryogenic temperature sensors.",
    "commonTrap": "Assuming V_{bi} increases with T because V_T = k_B T / e is proportional to T. The term inside the log n_i^2 increases exponentially with T, dominating and giving a net negative slope!",
    "crossRefs": [
      "vault-28-20",
      "vault-28-26",
      "vault-28-61"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-73",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Equation",
    "title": "Shockley Ideal Diode Equation",
    "latex": "I_D = I_s \\left[\\exp\\left(\\frac{V_D}{\\eta V_T}\\right) - 1\\right]",
    "description": "Fundamental non-linear current-voltage characteristic of an idealized p-n junction diode under both forward and reverse bias.",
    "variables": [
      {
        "symbol": "I_D",
        "meaning": "Diode current",
        "unit": "A (or mA)"
      },
      {
        "symbol": "I_s",
        "meaning": "Reverse saturation current",
        "unit": "A (typically 10^{-12} to 10^{-9} A)"
      },
      {
        "symbol": "V_D",
        "meaning": "Applied diode voltage (anode to cathode)",
        "unit": "V"
      },
      {
        "symbol": "\\eta",
        "meaning": "Diode ideality factor (1 to 2)",
        "unit": "dimensionless"
      },
      {
        "symbol": "V_T",
        "meaning": "Thermal voltage (k_B T / e ~ 25.85 mV at 300 K)",
        "unit": "V"
      }
    ],
    "validity": [
      "Low-injection regime",
      "Below reverse breakdown (V_D > -V_{BR})",
      "Neglects series resistance drop I_D * R_s"
    ],
    "examApplication": "Numerical validation: for I_s = 1 nA, V_D = 0.6 V, \\eta = 2, T = 300 K (V_T = 0.025852 V): V_D / (\\eta V_T) = 0.6 / 0.051704 = 11.6045 => I_D = 10^{-9} (e^{11.6045} - 1) = 0.1096 mA.",
    "iiserTips": "At zero bias (V_D = 0): exp(0) - 1 = 0, so I_D = 0. At reverse bias (V_D < -0.1 V): exp(neg) -> 0, so I_D -> -I_s.",
    "commonTrap": "Confusing V_T (~ 26 mV) with knee voltage (~ 700 mV). V_T is inside the exponent denominator; knee voltage is the visible curve turn-on.",
    "crossRefs": [
      "vault-28-30",
      "vault-28-74",
      "vault-28-75"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-74",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Forward Conduction",
    "title": "Forward Exponential Conduction Approximation",
    "latex": "I_D \\approx I_s \\exp\\left(\\frac{V_D}{\\eta V_T}\\right) \\quad (\\text{for } V_D \\gg \\eta V_T)",
    "description": "When forward voltage exceeds a few thermal voltages (V_D > 0.1 V), the exponential term overwhelmingly exceeds 1, giving pure exponential growth.",
    "variables": [
      {
        "symbol": "I_D",
        "meaning": "Forward current",
        "unit": "A"
      },
      {
        "symbol": "I_s",
        "meaning": "Reverse saturation current",
        "unit": "A"
      },
      {
        "symbol": "V_D",
        "meaning": "Forward bias voltage",
        "unit": "V"
      },
      {
        "symbol": "\\eta V_T",
        "meaning": "Effective thermal scale (~ 0.026 to 0.052 V)",
        "unit": "V"
      }
    ],
    "validity": [
      "V_D > 4 \\eta V_T (~ 0.1 to 0.2 V)",
      "Moderate currents below series resistance limitation"
    ],
    "examApplication": "Voltage difference required to increase current by a factor of 10 (one decade): \\Delta V_D = \\eta V_T \\ln(10) \\approx 2.303 \\eta V_T (~ 60 mV/decade for \\eta = 1).",
    "iiserTips": "An increase of just ~ 60 mV across the junction increases diode current by 10 times!",
    "commonTrap": "Assuming the exponential continues to infinity. At high currents (> 50 mA), series resistance R_s causes I-V to become linear (I_D ~ (V - V_\\gamma) / R_s).",
    "crossRefs": [
      "vault-28-73",
      "vault-28-76",
      "vault-28-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-75",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Reverse Conduction",
    "title": "Reverse Saturation Current Limit",
    "latex": "I_D \\approx -I_s \\quad (\\text{for } V_D < -3 \\eta V_T)",
    "description": "Under ordinary reverse bias below breakdown, the exponential term decays to zero, leaving a constant, voltage-independent reverse saturation leakage current -I_s.",
    "variables": [
      {
        "symbol": "-I_s",
        "meaning": "Reverse saturation current limit",
        "unit": "A (nA or pA)"
      },
      {
        "symbol": "V_D",
        "meaning": "Reverse voltage (negative)",
        "unit": "V"
      }
    ],
    "validity": [
      "-V_{BR} < V_D < -0.1 V",
      "Diffusion-dominated reverse leakage"
    ],
    "examApplication": "Numerical test: for I_s = 1 nA and V_D = -0.2 V with \\eta = 2: I_D = 1 nA [exp(-0.2 / 0.0517) - 1] = 1 nA [0.0209 - 1] = -0.9791 nA.",
    "iiserTips": "I_s is called 'saturation' current because it saturates to a flat constant value that does not increase with larger reverse voltage (until breakdown).",
    "commonTrap": "Thinking reverse current is strictly zero. An ideal diode has I_reverse = 0; real diodes leak a tiny current I_s due to thermally generated minority carriers.",
    "crossRefs": [
      "vault-28-73",
      "vault-28-76",
      "vault-28-85"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-76",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Temperature Sensitivity",
    "title": "Reverse Saturation Current Temperature Dependence",
    "latex": "I_s(T) \\propto T^3 \\exp\\left(-\\frac{E_g}{k_B T}\\right)",
    "description": "Reverse saturation current is governed by minority carrier generation in the neutral bulk regions and increases exponentially with temperature, doubling approximately every 5 to 7 degC.",
    "variables": [
      {
        "symbol": "I_s(T)",
        "meaning": "Temperature-dependent reverse saturation current",
        "unit": "A"
      },
      {
        "symbol": "E_g",
        "meaning": "Semiconductor band gap",
        "unit": "eV or J"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Non-breakdown reverse bias across standard operating temperatures"
    ],
    "examApplication": "Rule of thumb: I_s approximately doubles for every 5 degC rise in Germanium, and every 7 to 10 degC rise in Silicon.",
    "iiserTips": "Notice the exponent has Eg / k_B T (not Eg / 2 k_B T) because I_s is proportional to n_i^2: I_s \\propto n_i^2 = N_C N_V exp(-Eg / k_B T)!",
    "commonTrap": "Writing Eg / (2 k_B T) for I_s. n_i has Eg / (2 k_B T), but I_s scales as n_i^2, so the factor of 2 cancels in the exponent!",
    "crossRefs": [
      "vault-28-26",
      "vault-28-37",
      "vault-28-75"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-77",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Parameters",
    "title": "Diode Ideality Factor",
    "latex": "\\eta = \\begin{cases} 1 & (\\text{Diffusion current dominated, high forward bias or Ge}) \\\\[4pt] 2 & (\\text{Recombination current dominated, low forward bias in Si}) \\end{cases}",
    "description": "Dimensionless empirical fitting factor reflecting the dominant microscopic charge transport mechanism inside the junction.",
    "variables": [
      {
        "symbol": "\\eta",
        "meaning": "Ideality factor",
        "unit": "dimensionless (1 \\le \\eta \\le 2)"
      }
    ],
    "validity": [
      "Shockley diode transport formulation"
    ],
    "examApplication": "For Silicon at low forward currents, recombination in the depletion layer dominates (\\eta ~ 2); at higher currents, diffusion across the neutral regions dominates (\\eta ~ 1).",
    "iiserTips": "In Germanium, because Eg is smaller, diffusion current dominates over recombination even at low currents, so \\eta ~ 1 over most of its operating range.",
    "commonTrap": "Assuming \\eta is always 1. For silicon at ordinary test bench currents (~ 0.1 to 10 mA), \\eta is frequently close to 2 or 1.5.",
    "crossRefs": [
      "vault-28-73",
      "vault-28-74"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-78",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Knee Voltage",
    "title": "Silicon Diode Cut-in (Knee) Voltage Approximation",
    "latex": "V_\\gamma(\\text{Si}) \\approx 0.7\\text{ V} \\quad (\\text{typical range: } 0.6\\text{ to } 0.75\\text{ V})",
    "description": "The forward voltage at which diode current begins to increase rapidly and steeply on a linear milliampere scale.",
    "variables": [
      {
        "symbol": "V_\\gamma",
        "meaning": "Cut-in / knee / threshold voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Silicon p-n junction at room temperature (300 K) under ordinary circuit currents (1 mA to 20 mA)"
    ],
    "examApplication": "Standard engineering assumption for solving diode rectifier and wave-shaping circuits with practical diodes.",
    "iiserTips": "0.7 V is NOT a physical step discontinuity. The current is a smooth exponential I_s [exp(V/\\eta V_T) - 1]. 0.7 V is simply where the exponential appears to turn on rapidly on a linear mA graph.",
    "commonTrap": "Treating 0.7 V as an exact universal law. At 1 \\mu A, a silicon diode conducts at ~ 0.4 V; at 1 A, it conducts at ~ 0.9 V. Furthermore, V_\\gamma decreases by ~ 2 mV/degC with temperature!",
    "crossRefs": [
      "vault-28-72",
      "vault-28-79",
      "vault-28-82"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-79",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Knee Voltage",
    "title": "Germanium Diode Cut-in (Knee) Voltage Approximation",
    "latex": "V_\\gamma(\\text{Ge}) \\approx 0.2\\text{ to } 0.3\\text{ V} \\quad (\\approx 0.3\\text{ V})",
    "description": "The forward voltage at which a germanium diode exhibits steep current rise on a milliampere scale.",
    "variables": [
      {
        "symbol": "V_\\gamma(\\text{Ge})",
        "meaning": "Germanium knee voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Germanium junction at 300 K"
    ],
    "examApplication": "Direct comparison in IAT: Silicon turn-on is ~ 0.7 V; Germanium turn-on is ~ 0.3 V. Germanium turns on at much lower forward voltage because of its smaller band gap and larger I_s.",
    "iiserTips": "Because V_\\gamma(Ge) < V_\\gamma(Si), Ge diodes cause lower voltage drops in low-voltage detector circuits, but have much higher leakage currents.",
    "commonTrap": "Using 0.7 V for a Germanium diode. Germanium is ALWAYS ~ 0.2 to 0.3 V!",
    "crossRefs": [
      "vault-28-10",
      "vault-28-78"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-80",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Resistance",
    "title": "Static (DC) Diode Resistance",
    "latex": "R_{\\text{static}} = \\frac{V_D}{I_D}",
    "description": "The ratio of total DC voltage across the diode to the resulting DC current at a specified operating Q-point.",
    "variables": [
      {
        "symbol": "R_{\\text{static}}",
        "meaning": "Static (DC) resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "V_D",
        "meaning": "DC operating voltage",
        "unit": "V"
      },
      {
        "symbol": "I_D",
        "meaning": "DC operating current",
        "unit": "A"
      }
    ],
    "validity": [
      "DC operating point with I_D > 0"
    ],
    "examApplication": "Numerical test: if V_D = 0.7 V and I_D = 10 mA, R_{static} = 0.7 / (10 x 10^{-3}) = 70 \\Omega. If V_D = -10 V and I_D = -1 \\mu A, R_{static} = 10 M\\Omega.",
    "iiserTips": "R_{static} is simply the slope of the secant line connecting the origin (0, 0) to the operating point (V_D, I_D) on the I-V curve.",
    "commonTrap": "Confusing static resistance with dynamic resistance. R_{static} = V/I; dynamic resistance is the derivative dV/dI!",
    "crossRefs": [
      "vault-28-81",
      "vault-28-82"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-81",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Resistance",
    "title": "Dynamic (AC / Small-Signal) Diode Resistance",
    "latex": "r_d = \\frac{d V_D}{d I_D} \\approx \\frac{\\eta V_T}{I_D}",
    "description": "Reciprocal slope of the forward I-V characteristic at the operating point, representing the resistance seen by small AC signals.",
    "variables": [
      {
        "symbol": "r_d",
        "meaning": "Dynamic (incremental) resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\eta V_T",
        "meaning": "Effective thermal scale (~ 0.02585 V for \\eta = 1)",
        "unit": "V"
      },
      {
        "symbol": "I_D",
        "meaning": "DC bias current",
        "unit": "A"
      }
    ],
    "validity": [
      "Forward conduction regime with I_D >> I_s",
      "Small AC amplitude (v_{ac} << V_T)"
    ],
    "examApplication": "Numerical test: for T = 300 K, \\eta = 1, and I_D = 10 mA: r_d = 0.025852 / 0.010 = 2.585 \\Omega (vastly smaller than R_{static} = 70 \\Omega!).",
    "iiserTips": "Notice that dynamic resistance r_d is INVERSELY proportional to bias current I_D: doubling the DC bias current cuts AC resistance in half!",
    "commonTrap": "Using R_{static} in AC small-signal circuit analysis. Small AC signals see r_d = dV/dI, NOT V/I!",
    "crossRefs": [
      "vault-28-30",
      "vault-28-74",
      "vault-28-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-82",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Circuit Models",
    "title": "Piecewise Linear Diode Model",
    "latex": "V_D = V_\\gamma + I_D \\cdot r_f \\quad (\\text{for } V_D \\ge V_\\gamma)",
    "description": "Linear approximation modeling a conducting diode as an ideal battery of voltage V_gamma in series with a forward resistance r_f.",
    "variables": [
      {
        "symbol": "V_D",
        "meaning": "Diode terminal voltage",
        "unit": "V"
      },
      {
        "symbol": "V_\\gamma",
        "meaning": "Cut-in voltage (0.7 V for Si)",
        "unit": "V"
      },
      {
        "symbol": "r_f",
        "meaning": "Forward dynamic slope resistance (typically 5 to 20 \\Omega)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Forward conducting state (I_D > 0)"
    ],
    "examApplication": "Standard engineering model for calculating precise load currents in rectifiers when diode internal resistance cannot be neglected.",
    "iiserTips": "Load current: I = (V_{in} - V_\\gamma) / (R_L + r_f).",
    "commonTrap": "Using the battery V_gamma as a source of energy. V_gamma is a voltage DROP opposing current flow, not an active power source!",
    "crossRefs": [
      "vault-28-78",
      "vault-28-83"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-83",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Circuit Models",
    "title": "Ideal Diode Circuit Approximation",
    "latex": "\\text{Forward: } V_D = 0, \\; I_D > 0 \\text{ (Closed switch)} \\quad | \\quad \\text{Reverse: } I_D = 0, \\; V_D < 0 \\text{ (Open switch)}",
    "description": "The simplest circuit approximation: an ideal diode acts as a perfect short circuit (0 V drop) when forward biased, and a perfect open circuit (0 A current) when reverse biased.",
    "variables": [
      {
        "symbol": "V_D = 0",
        "meaning": "Zero forward drop in ideal conduction",
        "unit": "V"
      },
      {
        "symbol": "I_D = 0",
        "meaning": "Zero leakage current in ideal reverse blocking",
        "unit": "A"
      }
    ],
    "validity": [
      "High-voltage circuits where input voltage V_m >> 0.7 V (e.g. mains rectifiers with V_m = 325 V)"
    ],
    "examApplication": "Default model used in introductory NCERT physics rectifier derivation formulas (V_{DC} = V_m / \\pi, V_{rms} = V_m / 2).",
    "iiserTips": "When V_m is large (e.g. 50 V), neglecting 0.7 V introduces only ~ 1% error.",
    "commonTrap": "Using the ideal diode model when input peak is small (e.g. V_m = 1.5 V). In low-voltage circuits, the 0.7 V drop consumes half the signal!",
    "crossRefs": [
      "vault-28-78",
      "vault-28-82",
      "vault-28-94"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-84",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Breakdown Mechanisms",
    "title": "Zener Breakdown Criterion",
    "latex": "V_Z < 6\\text{ V} \\quad (\\text{Heavily doped } p^+ n^+ \\text{ junction, direct quantum tunneling})",
    "description": "Zener breakdown occurs in very heavily doped junctions with extremely narrow depletion width (W < 10 nm), where electric field exceeds 10^8 V/m, allowing valence electrons to tunnel directly into conduction band.",
    "variables": [
      {
        "symbol": "V_Z",
        "meaning": "Zener breakdown voltage (< 6 V)",
        "unit": "V"
      },
      {
        "symbol": "E_{\\text{field}}",
        "meaning": "Electric field (> 10^8 V/m)",
        "unit": "V/m"
      },
      {
        "symbol": "W",
        "meaning": "Depletion width (< 10 nm)",
        "unit": "m"
      }
    ],
    "validity": [
      "Heavily doped p-n junctions (impurity density > 10^{24} m^{-3})"
    ],
    "examApplication": "Key distinction: Zener breakdown has a NEGATIVE temperature coefficient (as T rises, Eg shrinks, so tunneling occurs at lower reverse voltage).",
    "iiserTips": "Zener = Tunneling (narrow W, V_Z < 6 V, negative temp coefficient); Avalanche = Impact ionization (wide W, V_Z > 6 V, positive temp coefficient).",
    "commonTrap": "Believing Zener breakdown destroys the diode. Breakdown is fully reversible and non-destructive as long as external circuit limits power dissipation below P_max!",
    "crossRefs": [
      "vault-28-85",
      "vault-28-86"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-85",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Breakdown Mechanisms",
    "title": "Avalanche Breakdown Criterion",
    "latex": "V_{BR} > 6\\text{ V} \\quad (\\text{Lightly doped junction, carrier multiplication by impact ionization})",
    "description": "Avalanche breakdown occurs in lightly to moderately doped junctions with wider depletion widths: minority carriers accelerate to high kinetic energies, colliding with lattice atoms to knock out new electron-hole pairs in a runaway cascade.",
    "variables": [
      {
        "symbol": "V_{BR}",
        "meaning": "Avalanche breakdown voltage (> 6 V)",
        "unit": "V"
      }
    ],
    "validity": [
      "Lightly/moderately doped p-n junctions"
    ],
    "examApplication": "Key distinction: Avalanche breakdown has a POSITIVE temperature coefficient (higher T increases lattice scattering, requiring larger reverse voltage to accelerate carriers to impact ionization threshold).",
    "iiserTips": "At ~ 5.6 V, Zener and Avalanche mechanisms cancel each other's temperature coefficients, creating ultra-stable voltage references.",
    "commonTrap": "Confusing Avalanche (impact ionization) with Zener (tunneling).",
    "crossRefs": [
      "vault-28-84",
      "vault-28-86"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-86",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Maximum Power Dissipation",
    "title": "Maximum Diode Power Dissipation Rating",
    "latex": "P_{\\max} = V_D \\cdot I_D \\le P_{\\text{rated}}",
    "description": "Maximum thermal power a diode package can safely dissipate into ambient air without exceeding its maximum junction temperature T_j,max (typically 150 to 175 degC).",
    "variables": [
      {
        "symbol": "P_{\\max}",
        "meaning": "Power dissipation",
        "unit": "W (or mW)"
      },
      {
        "symbol": "V_D",
        "meaning": "Diode voltage",
        "unit": "V"
      },
      {
        "symbol": "I_D",
        "meaning": "Diode current",
        "unit": "A"
      }
    ],
    "validity": [
      "Thermal steady-state operation with appropriate heat sinking"
    ],
    "examApplication": "Calculating current limit: if a 1 W Zener diode regulates at 10 V, maximum allowable current I_max = P / V_Z = 1 W / 10 V = 100 mA.",
    "iiserTips": "Exceeding P_rated causes thermal runaway: increased temperature increases reverse current, which increases power dissipation, ultimately melting the semiconductor crystal.",
    "commonTrap": "Neglecting power dissipation in reverse breakdown. Even a small current (10 mA) at 50 V reverse bias dissipates 0.5 W!",
    "crossRefs": [
      "vault-28-84",
      "vault-28-85"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-87",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Diode Terminals",
    "title": "Diode Symbol and Terminal Polarities",
    "latex": "\\text{Anode: } p\\text{-side (Triangle base)} \\quad | \\quad \\text{Cathode: } n\\text{-side (Vertical bar)}",
    "description": "In the standard schematic diode symbol, the triangle points in the forward direction of conventional current (from anode to cathode); the vertical bar represents the cathode barrier.",
    "variables": [
      {
        "symbol": "\\text{Anode (A)}",
        "meaning": "p-type semiconductor terminal",
        "unit": "terminal"
      },
      {
        "symbol": "\\text{Cathode (K)}",
        "meaning": "n-type semiconductor terminal",
        "unit": "terminal"
      }
    ],
    "validity": [
      "Standard IEEE / IEC circuit symbology"
    ],
    "examApplication": "CRITICAL RULE: Anode = p-side, Cathode = n-side. In physical diode components, the cathode is marked with a painted band or stripe.",
    "iiserTips": "Mnemonic: The triangle in the diode symbol acts like an arrow pointing in the direction of easy conventional current flow (Anode -> Cathode).",
    "commonTrap": "Confusing cathode with anode: Cathode is the n-side with the bar, Anode is the p-side with the triangle base.",
    "crossRefs": [
      "vault-28-88",
      "vault-28-89"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-88",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Biasing Circuits",
    "title": "Forward-Bias Electrical Circuit Condition",
    "latex": "V_A > V_K \\implies V_D = V_A - V_K > 0",
    "description": "A diode is forward biased when its anode (p-side) is held at a higher electric potential than its cathode (n-side).",
    "variables": [
      {
        "symbol": "V_A",
        "meaning": "Anode potential",
        "unit": "V"
      },
      {
        "symbol": "V_K",
        "meaning": "Cathode potential",
        "unit": "V"
      },
      {
        "symbol": "V_D",
        "meaning": "Net forward diode voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "External circuit connections"
    ],
    "examApplication": "Example: If Anode is at -2 V and Cathode is at -5 V, then V_D = (-2) - (-5) = +3 V: DIODE IS FORWARD BIASED!",
    "iiserTips": "Forward bias does NOT require positive absolute voltages! It only requires the anode potential to be MORE POSITIVE than the cathode potential.",
    "commonTrap": "Assuming negative potentials mean reverse bias. In the example above (-2 V and -5 V), both potentials are negative, but the diode is FORWARD BIASED because -2 > -5!",
    "crossRefs": [
      "vault-28-87",
      "vault-28-89"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-89",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Biasing Circuits",
    "title": "Reverse-Bias Electrical Circuit Condition",
    "latex": "V_A < V_K \\implies V_D = V_A - V_K < 0",
    "description": "A diode is reverse biased when its anode (p-side) is at a lower electric potential than its cathode (n-side).",
    "variables": [
      {
        "symbol": "V_A",
        "meaning": "Anode potential",
        "unit": "V"
      },
      {
        "symbol": "V_K",
        "meaning": "Cathode potential",
        "unit": "V"
      },
      {
        "symbol": "V_D",
        "meaning": "Diode voltage (< 0)",
        "unit": "V"
      }
    ],
    "validity": [
      "Circuit analysis with ideal or real diodes"
    ],
    "examApplication": "Example: Anode at +3 V, Cathode at +7 V => V_D = 3 - 7 = -4 V: DIODE IS REVERSE BIASED!",
    "iiserTips": "When reverse biased, an ideal diode blocks all current (I = 0) and acts as an open circuit.",
    "commonTrap": "Seeing positive voltages (+3 V and +7 V) and assuming forward bias. Because anode is lower than cathode, it is strictly REVERSE BIASED.",
    "crossRefs": [
      "vault-28-87",
      "vault-28-88"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-90",
    "chapterId": 28,
    "moduleId": 5,
    "category": "High-Frequency Switching",
    "title": "Diode Reverse Recovery Time",
    "latex": "t_{rr} = t_s + t_t",
    "description": "Total time required for a conducting diode to clear its stored minority carrier charge and transition into the non-conducting reverse blocking state.",
    "variables": [
      {
        "symbol": "t_{rr}",
        "meaning": "Reverse recovery time",
        "unit": "s (typically ns to \\mu s)"
      },
      {
        "symbol": "t_s",
        "meaning": "Storage time (excess minority carriers swept out)",
        "unit": "s"
      },
      {
        "symbol": "t_t",
        "meaning": "Transition time (depletion capacitance charging)",
        "unit": "s"
      }
    ],
    "validity": [
      "Switching from forward conduction to reverse blocking"
    ],
    "examApplication": "Explains why standard 50 Hz power rectifier diodes (e.g. 1N4007 with t_rr ~ 2 \\mu s) cannot be used in high-frequency SMPS converters (> 100 kHz).",
    "iiserTips": "Fast recovery diodes and Schottky barrier diodes (majority carrier devices with t_rr < 100 ps) are used for high-frequency rectification.",
    "commonTrap": "Assuming diodes switch off instantaneously. During t_rr, a diode actually conducts in the REVERSE direction temporarily!",
    "crossRefs": [
      "vault-28-68",
      "vault-28-91"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-91",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Series Bulk Resistance",
    "title": "Series Bulk and Contact Resistance Effect",
    "latex": "V_{\\text{terminal}} = V_{\\text{junction}} + I_D R_s",
    "description": "At large forward currents, the ohmic resistance of the neutral semiconductor bulk and metal contacts creates a voltage drop, causing the I-V curve to become linear.",
    "variables": [
      {
        "symbol": "V_{\\text{terminal}}",
        "meaning": "External applied voltage across diode pins",
        "unit": "V"
      },
      {
        "symbol": "V_{\\text{junction}}",
        "meaning": "Internal voltage drop across depletion barrier",
        "unit": "V"
      },
      {
        "symbol": "R_s",
        "meaning": "Series resistance (typically 0.1 to 2 \\Omega)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "High forward current regime (I_D > 20 mA)"
    ],
    "examApplication": "Explains why diode voltage at 1 A can reach 0.9 V or 1.1 V: the extra 0.2 to 0.4 V drop occurs across the bulk resistance R_s.",
    "iiserTips": "On a semi-log plot of ln(I) vs V, series resistance causes the curve to bend downward away from a straight line at high currents.",
    "commonTrap": "Assuming the junction voltage alone can increase to 2 or 3 volts in silicon. V_junction saturates near V_bi (~ 0.8 V); any additional voltage drops across R_s.",
    "crossRefs": [
      "vault-28-61",
      "vault-28-74",
      "vault-28-82"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-92",
    "chapterId": 28,
    "moduleId": 5,
    "category": "Photodiode Mode",
    "title": "Reverse-Biased Photodiode Current",
    "latex": "I_D = I_s \\left[\\exp\\left(\\frac{V_D}{\\eta V_T}\\right) - 1\\right] - I_{\\text{ph}} \\approx -(I_s + I_{\\text{ph}})",
    "description": "Photodiodes are operated under reverse bias where optically generated electron-hole pairs inside the depletion region create a reverse photocurrent I_ph directly proportional to light intensity.",
    "variables": [
      {
        "symbol": "I_{\\text{ph}}",
        "meaning": "Optically generated photocurrent",
        "unit": "A"
      },
      {
        "symbol": "I_s",
        "meaning": "Dark reverse saturation current",
        "unit": "A"
      }
    ],
    "validity": [
      "Reverse-biased photodiode (V_D < 0)"
    ],
    "examApplication": "High-yield IISER IAT concept: Why are photodiodes operated under REVERSE bias rather than forward bias? Because the fractional change in current (\\Delta I / I) is vastly larger against the tiny reverse current I_s than against a huge forward current!",
    "iiserTips": "Under reverse bias, dark current is ~ nA, so adding a 1 \\mu A photocurrent is easily detected (1000x change!). Under forward bias (10 mA), adding 1 \\mu A is completely lost in noise (0.01% change).",
    "commonTrap": "Answering that photodiodes are operated in forward bias. Photodiodes are ALWAYS operated in reverse bias (3rd quadrant) for linear light sensing!",
    "crossRefs": [
      "vault-28-13",
      "vault-28-75"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-93",
    "chapterId": 28,
    "moduleId": 6,
    "category": "AC Input Waveform",
    "title": "Sinusoidal AC Input Voltage",
    "latex": "v_{\\text{in}}(t) = V_m \\sin(\\omega t) = \\sqrt{2} V_{\\text{rms,in}} \\sin(2\\pi f_{\\text{in}} t)",
    "description": "Standard alternating current sinusoidal input waveform delivered to rectifier circuits from a step-down transformer secondary winding.",
    "variables": [
      {
        "symbol": "v_{\\text{in}}(t)",
        "meaning": "Instantaneous AC input voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage amplitude (V_m = \\sqrt{2} V_{rms})",
        "unit": "V"
      },
      {
        "symbol": "V_{\\text{rms,in}}",
        "meaning": "Root-mean-square input voltage",
        "unit": "V"
      },
      {
        "symbol": "f_{\\text{in}}",
        "meaning": "Input AC line frequency (50 Hz in India / 60 Hz in US)",
        "unit": "Hz"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency (\\omega = 2\\pi f_{in})",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Pure sinusoidal supply from transformer secondary"
    ],
    "examApplication": "Numerical test: for a 12 V RMS transformer secondary: V_m = \\sqrt{2} x 12 V = 16.97 V.",
    "iiserTips": "Always check whether given voltage is Peak (V_m) or RMS (V_rms). Domestic mains (220 V) is RMS; its peak is 220 * \\sqrt{2} = 311 V!",
    "commonTrap": "Using 220 V or 12 V as V_m directly without multiplying by \\sqrt{2}.",
    "crossRefs": [
      "vault-28-94",
      "vault-28-103"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-94",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave Rectifier",
    "title": "Half-Wave Rectifier Instantaneous Output Waveform",
    "latex": "v_o(t) = \\begin{cases} V_m \\sin(\\omega t) & (0 \\le \\omega t < \\pi, \\text{ Diode Conducts}) \\\\[6pt] 0 & (\\pi \\le \\omega t < 2\\pi, \\text{ Diode Blocks}) \\end{cases}",
    "description": "Piecewise mathematical output of an ideal half-wave rectifier across a resistive load R_L.",
    "variables": [
      {
        "symbol": "v_o(t)",
        "meaning": "Instantaneous load voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage",
        "unit": "V"
      },
      {
        "symbol": "\\omega t",
        "meaning": "Phase angle in radians",
        "unit": "rad"
      }
    ],
    "validity": [
      "Ideal diode (zero forward drop, zero reverse leakage)",
      "Purely resistive load R_L, no filter capacitor"
    ],
    "examApplication": "Transmits exclusively the positive half-cycle; completely suppresses the negative half-cycle.",
    "iiserTips": "Conventional current flows through load resistor R_L during the positive half-cycle only.",
    "commonTrap": "Drawing output as constant DC. It is a PULSATING sequence of half-sine waves, NOT smooth constant DC!",
    "crossRefs": [
      "vault-28-93",
      "vault-28-95",
      "vault-28-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-95",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave DC Output",
    "title": "Half-Wave Rectifier Average (DC) Output Voltage",
    "latex": "V_{\\text{DC}} = \\frac{1}{2\\pi} \\int_0^\\pi V_m \\sin(\\omega t) d(\\omega t) = \\frac{V_m}{\\pi} \\approx 0.3183 V_m",
    "description": "Time-averaged direct-current voltage delivered to a resistive load by an unfiltered half-wave rectifier over a complete input cycle.",
    "variables": [
      {
        "symbol": "V_{\\text{DC}}",
        "meaning": "Average (DC) output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak AC input voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal diode, sinusoidal input, resistive load R_L, unfiltered"
    ],
    "examApplication": "Numerical test: for V_m = 10 V: V_{DC} = 10 / \\pi = 3.183 V. If measured with a moving-coil DC voltmeter, it reads 3.18 V.",
    "iiserTips": "A moving-coil DC voltmeter measures the average value V_{DC} = V_m / \\pi. A hot-wire or true-RMS AC voltmeter measures V_{rms} = V_m / 2.",
    "commonTrap": "Using V_{DC} = 2 V_m / \\pi for half-wave. 2 V_m / \\pi is for FULL-WAVE; half-wave has only ONE pulse, so it is V_m / \\pi!",
    "crossRefs": [
      "vault-28-96",
      "vault-28-97",
      "vault-28-104"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-96",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave RMS Output",
    "title": "Half-Wave Rectifier RMS Output Voltage",
    "latex": "V_{\\text{rms,out}} = \\sqrt{\\frac{1}{2\\pi} \\int_0^\\pi [V_m \\sin(\\omega t)]^2 d(\\omega t)} = \\frac{V_m}{2} = 0.500 V_m",
    "description": "Root-mean-square voltage of the half-wave rectified waveform, governing total Joule heating in load resistor R_L.",
    "variables": [
      {
        "symbol": "V_{\\text{rms,out}}",
        "meaning": "RMS output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal diode, unfiltered half-wave sinusoid"
    ],
    "examApplication": "Numerical test: for V_m = 10 V: V_{rms,out} = 10 / 2 = 5.0 V. Total power dissipated in load P_L = V_{rms}^2 / R_L = 25 / R_L.",
    "iiserTips": "Notice V_{rms} (V_m / 2 = 0.5 V_m) is significantly larger than V_{DC} (V_m / \\pi = 0.318 V_m) because of the strong AC ripple component.",
    "commonTrap": "Using V_m / \\sqrt{2} for half-wave RMS. V_m / \\sqrt{2} is the RMS of a full sine wave or full-wave rectifier; half-wave RMS is V_m / 2!",
    "crossRefs": [
      "vault-28-95",
      "vault-28-101",
      "vault-28-105"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-97",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave Currents",
    "title": "Half-Wave Average and RMS Load Currents",
    "latex": "I_{\\text{DC}} = \\frac{I_m}{\\pi} = \\frac{V_m}{\\pi R_L}, \\qquad I_{\\text{rms}} = \\frac{I_m}{2} = \\frac{V_m}{2 R_L}",
    "description": "Average DC current and RMS current passing through load resistor R_L in an ideal half-wave rectifier.",
    "variables": [
      {
        "symbol": "I_{\\text{DC}}",
        "meaning": "Average DC load current",
        "unit": "A"
      },
      {
        "symbol": "I_{\\text{rms}}",
        "meaning": "RMS load current",
        "unit": "A"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak load current (V_m / R_L)",
        "unit": "A"
      },
      {
        "symbol": "R_L",
        "meaning": "Load resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal diode, purely resistive load R_L"
    ],
    "examApplication": "Numerical test: for V_m = 10 V and R_L = 1000 \\Omega: I_m = 10 mA => I_{DC} = 10 / \\pi = 3.183 mA; I_{rms} = 10 / 2 = 5.000 mA.",
    "iiserTips": "If diode has forward resistance r_f, replace R_L with (R_L + r_f) in all current equations.",
    "commonTrap": "Calculating power as P = I_{DC}^2 * R_L. Total heating power is strictly P = I_{rms}^2 * R_L!",
    "crossRefs": [
      "vault-28-95",
      "vault-28-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-98",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave Frequency",
    "title": "Half-Wave Rectifier Output Ripple Pulse Frequency",
    "latex": "f_r = f_{\\text{in}}",
    "description": "In a half-wave rectifier, exactly one output voltage pulse is produced for every full cycle of the input AC supply. Therefore, output ripple frequency equals input line frequency.",
    "variables": [
      {
        "symbol": "f_r",
        "meaning": "Output pulse frequency",
        "unit": "Hz"
      },
      {
        "symbol": "f_{\\text{in}}",
        "meaning": "Input AC line frequency (e.g. 50 Hz)",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Half-wave rectifier topology"
    ],
    "examApplication": "Numerical test: If input AC frequency is 50 Hz, half-wave output ripple frequency is 50 Hz.",
    "iiserTips": "Half-wave pulse period T_r = T_{in} = 1 / f_{in} = 20 ms (at 50 Hz).",
    "commonTrap": "Doubling frequency for half-wave. Doubling (2 f_{in}) occurs ONLY in FULL-WAVE rectifiers!",
    "crossRefs": [
      "vault-28-94",
      "vault-28-108"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-99",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave PIV",
    "title": "Half-Wave Peak Inverse Voltage (PIV)",
    "latex": "\\text{PIV} = V_m",
    "description": "Maximum reverse bias voltage appearing across the diode during the negative non-conducting half-cycle in an ideal unfiltered half-wave rectifier.",
    "variables": [
      {
        "symbol": "\\text{PIV}",
        "meaning": "Peak inverse voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input AC voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Unfiltered half-wave rectifier circuit"
    ],
    "examApplication": "Diode selection rule: Diode breakdown rating V_{BR} must exceed PIV (V_{BR} > V_m) to prevent destructive reverse breakdown.",
    "iiserTips": "With a capacitor filter, the diode PIV in a half-wave circuit doubles to 2 V_m (because capacitor holds +V_m while negative input swings to -V_m)!",
    "commonTrap": "Confusing unfiltered PIV (= V_m) with capacitor-filtered PIV (= 2 V_m). In NCERT, unless a filter is specified, assume unfiltered: PIV = V_m.",
    "crossRefs": [
      "vault-28-85",
      "vault-28-109",
      "vault-28-110"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-100",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave Ripple",
    "title": "Half-Wave Rectifier Ripple Factor",
    "latex": "\\gamma_r = \\sqrt{\\left(\\frac{V_{\\text{rms,out}}}{V_{\\text{DC}}}\\right)^2 - 1} = \\sqrt{\\frac{(V_m/2)^2}{(V_m/\\pi)^2} - 1} = \\sqrt{\\frac{\\pi^2}{4} - 1} \\approx 1.211",
    "description": "Dimensionless figure of merit measuring the AC ripple content relative to the DC component in the unfiltered half-wave output.",
    "variables": [
      {
        "symbol": "\\gamma_r",
        "meaning": "Ripple factor",
        "unit": "dimensionless (1.211 or 121.1\\%)"
      },
      {
        "symbol": "V_{\\text{rms,out}}",
        "meaning": "Total RMS output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_{\\text{DC}}",
        "meaning": "Average DC output voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Unfiltered ideal half-wave rectified sinusoid"
    ],
    "examApplication": "Numerical test: \\gamma_r = \\sqrt{(\\pi^2 / 4) - 1} = \\sqrt{2.4674 - 1} = \\sqrt{1.4674} = 1.21136.",
    "iiserTips": "Because \\gamma_r = 1.21 > 1, the AC ripple fluctuations are actually LARGER than the DC output voltage! This makes half-wave rectifiers very poor DC supplies without heavy filtering.",
    "commonTrap": "Confusing half-wave ripple factor (1.21) with full-wave ripple factor (0.482).",
    "crossRefs": [
      "vault-28-95",
      "vault-28-96",
      "vault-28-111"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-101",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Half-Wave Efficiency",
    "title": "Half-Wave Maximum Theoretical Rectification Efficiency",
    "latex": "\\eta_{\\text{rect}} = \\frac{P_{\\text{DC}}}{P_{\\text{total}}} = \\frac{I_{\\text{DC}}^2 R_L}{I_{\\text{rms}}^2 R_L} = \\frac{(I_m/\\pi)^2}{(I_m/2)^2} = \\frac{4}{\\pi^2} \\approx 40.53\\%",
    "description": "Standard textbook metric defining ratio of DC output power to total AC input power dissipated in the load for an ideal half-wave rectifier.",
    "variables": [
      {
        "symbol": "\\eta_{\\text{rect}}",
        "meaning": "Rectification efficiency",
        "unit": "\\% (maximum 40.53\\%)"
      },
      {
        "symbol": "P_{\\text{DC}}",
        "meaning": "Useful DC component power (V_{DC}^2 / R_L)",
        "unit": "W"
      },
      {
        "symbol": "P_{\\text{total}}",
        "meaning": "Total delivered power (V_{rms}^2 / R_L)",
        "unit": "W"
      }
    ],
    "validity": [
      "Textbook definition with ideal diode and resistive load"
    ],
    "examApplication": "High-yield standard question: What is the maximum theoretical efficiency of a half-wave rectifier? Answer: 40.53% (or 40.6%).",
    "iiserTips": "The remaining ~ 59.5% of delivered power resides in the unused AC harmonic ripple components.",
    "commonTrap": "Confusing rectification efficiency with physical energy conservation efficiency. An ideal diode dissipates ZERO heat; \\eta_{rect} measures how much delivered power is in the DC fundamental.",
    "crossRefs": [
      "vault-28-95",
      "vault-28-96",
      "vault-28-112"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-102",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave Rectifier",
    "title": "Centre-Tapped Full-Wave Output Waveform",
    "latex": "v_o(t) = |V_m \\sin(\\omega t)| \\quad (\\text{both half-cycles conduct through } R_L \\text{ in same direction})",
    "description": "Output voltage across load resistor R_L in a centre-tapped full-wave rectifier: diode D1 conducts during positive half-cycle, diode D2 conducts during negative half-cycle.",
    "variables": [
      {
        "symbol": "v_o(t)",
        "meaning": "Full-wave rectified output",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage of EACH half-secondary winding",
        "unit": "V"
      }
    ],
    "validity": [
      "Centre-tapped transformer with two matched ideal diodes",
      "Purely resistive load R_L"
    ],
    "examApplication": "CRITICAL DIRECTION RULE: Current flows through the load resistor R_L in the EXACT SAME DIRECTION during both half-cycles!",
    "iiserTips": "In a centre-tapped secondary, total secondary peak voltage end-to-end is 2 V_m. Each diode sees an AC input peak of V_m relative to the grounded centre tap.",
    "commonTrap": "Assuming load current reverses. In rectification, load current is UNIDIRECTIONAL (same direction in both half-cycles).",
    "crossRefs": [
      "vault-28-103",
      "vault-28-104",
      "vault-28-108"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-103",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave DC Output",
    "title": "Full-Wave Rectifier Average (DC) Output Voltage",
    "latex": "V_{\\text{DC}} = \\frac{1}{\\pi} \\int_0^\\pi V_m \\sin(\\omega t) d(\\omega t) = \\frac{2 V_m}{\\pi} \\approx 0.6366 V_m",
    "description": "Average DC voltage of an ideal full-wave rectifier, exactly twice that of a half-wave rectifier for the same input peak voltage.",
    "variables": [
      {
        "symbol": "V_{\\text{DC}}",
        "meaning": "Average DC output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage per half-winding (centre-tap) or full input (bridge)",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal diodes, resistive load R_L, unfiltered full-wave sinusoid"
    ],
    "examApplication": "Numerical test: for V_m = 10 V: V_{DC} = 2(10) / \\pi = 6.3662 V (exactly 2 x 3.1831 V).",
    "iiserTips": "V_{DC} = 2 V_m / \\pi applies to BOTH centre-tapped and bridge rectifiers (provided V_m is defined as the input peak across the conducting circuit).",
    "commonTrap": "Using V_m / \\pi for full-wave. Full-wave has two pulses per period, so average is 2 V_m / \\pi!",
    "crossRefs": [
      "vault-28-95",
      "vault-28-104",
      "vault-28-105"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-104",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave RMS Output",
    "title": "Full-Wave Rectifier RMS Output Voltage",
    "latex": "V_{\\text{rms,out}} = \\sqrt{\\frac{1}{\\pi} \\int_0^\\pi [V_m \\sin(\\omega t)]^2 d(\\omega t)} = \\frac{V_m}{\\sqrt{2}} \\approx 0.7071 V_m",
    "description": "RMS output voltage of a full-wave rectified sinusoid across load resistor R_L.",
    "variables": [
      {
        "symbol": "V_{\\text{rms,out}}",
        "meaning": "RMS output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal full-wave rectifier, resistive load R_L"
    ],
    "examApplication": "Numerical test: for V_m = 10 V: V_{rms,out} = 10 / \\sqrt{2} = 7.0711 V.",
    "iiserTips": "Notice that because squaring eliminates negative signs, the RMS value of |V_m sin(\\omega t)| is IDENTICAL to the RMS value of the original AC sine wave V_m sin(\\omega t) (= V_m / \\sqrt{2})!",
    "commonTrap": "Dividing by 2 instead of \\sqrt{2}. Dividing by 2 is for HALF-WAVE (V_m / 2); full-wave RMS is V_m / \\sqrt{2}!",
    "crossRefs": [
      "vault-28-96",
      "vault-28-103",
      "vault-28-105"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-105",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave Currents",
    "title": "Full-Wave Average and RMS Load Currents",
    "latex": "I_{\\text{DC}} = \\frac{2 I_m}{\\pi} = \\frac{2 V_m}{\\pi R_L}, \\qquad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} = \\frac{V_m}{\\sqrt{2} R_L}",
    "description": "DC and RMS currents delivered to resistive load R_L in an ideal full-wave rectifier.",
    "variables": [
      {
        "symbol": "I_{\\text{DC}}",
        "meaning": "Average DC load current",
        "unit": "A"
      },
      {
        "symbol": "I_{\\text{rms}}",
        "meaning": "RMS load current",
        "unit": "A"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak load current (V_m / R_L)",
        "unit": "A"
      }
    ],
    "validity": [
      "Ideal diodes, resistive load R_L"
    ],
    "examApplication": "Numerical test: for V_m = 10 V and R_L = 1000 \\Omega: I_{DC} = 6.366 mA; I_{rms} = 7.071 mA.",
    "iiserTips": "Comparing currents: for identical V_m and R_L, full-wave provides exactly TWICE the DC current of half-wave (6.37 mA vs 3.18 mA).",
    "commonTrap": "Thinking full-wave RMS current is double half-wave RMS current. I_{rms}(full) = I_m / \\sqrt{2} ~ 0.707 I_m, which is \\sqrt{2} times (1.414x) larger than half-wave RMS (0.500 I_m), NOT 2x!",
    "crossRefs": [
      "vault-28-97",
      "vault-28-103",
      "vault-28-104"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-106",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave Frequency",
    "title": "Full-Wave Output Ripple Frequency Doubling",
    "latex": "f_r = 2 f_{\\text{in}}",
    "description": "Because a full-wave rectifier produces two positive pulses for every one AC input cycle, the output pulse repetition frequency is exactly twice the line frequency.",
    "variables": [
      {
        "symbol": "f_r",
        "meaning": "Output ripple frequency",
        "unit": "Hz"
      },
      {
        "symbol": "f_{\\text{in}}",
        "meaning": "Input AC line frequency",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Full-wave rectifiers (both centre-tapped and bridge)"
    ],
    "examApplication": "Numerical test: For standard Indian mains supply (f_{in} = 50 Hz), full-wave ripple frequency is 2 x 50 = 100 Hz! For US mains (60 Hz), f_r = 120 Hz.",
    "iiserTips": "Doubling ripple frequency cuts ripple period in half (T_r = 10 ms at 50 Hz), making smoothing filter capacitors twice as effective!",
    "commonTrap": "Answering 50 Hz for full-wave. 50 Hz is for HALF-WAVE; full-wave ripple is ALWAYS 2 x 50 = 100 Hz!",
    "crossRefs": [
      "vault-28-98",
      "vault-28-102"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-107",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Centre-Tapped PIV",
    "title": "Centre-Tapped Full-Wave Peak Inverse Voltage (PIV)",
    "latex": "\\text{PIV} = 2 V_m \\quad (\\text{where } V_m \\text{ is peak of ONE half-winding})",
    "description": "In a centre-tapped rectifier, when diode D1 is conducting (+V_m), the non-conducting diode D2 sees the full end-to-end secondary voltage minus D1 drop, subjecting it to a reverse voltage of 2 V_m.",
    "variables": [
      {
        "symbol": "\\text{PIV}",
        "meaning": "Peak inverse voltage per diode",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage across one half-secondary winding",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal unfiltered centre-tapped full-wave circuit"
    ],
    "examApplication": "Numerical test: If peak voltage of each half-secondary is 10 V, each diode must have PIV rating >= 2 x 10 = 20 V!",
    "iiserTips": "PIV in centre-tapped circuit is TWICE the PIV of a bridge rectifier for the same DC output voltage.",
    "commonTrap": "Using PIV = V_m for centre-tapped. The centre-tapped circuit requires 2 V_m PIV rating; the bridge rectifier requires only V_m!",
    "crossRefs": [
      "vault-28-99",
      "vault-28-108"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-108",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Bridge Rectifier",
    "title": "Bridge Rectifier Circuit and Peak Inverse Voltage",
    "latex": "\\text{PIV}_{\\text{bridge}} \\approx V_m \\quad (4\\text{ diodes, } 2\\text{ conducting per half-cycle, no centre tap required})",
    "description": "Full-wave bridge rectifier uses four diodes arranged in a bridge. In each half-cycle, a diagonal pair of diodes conducts in series with the load. Peak inverse voltage across each non-conducting diode is only V_m.",
    "variables": [
      {
        "symbol": "\\text{PIV}_{\\text{bridge}}",
        "meaning": "Peak inverse voltage per diode in bridge",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage across full secondary",
        "unit": "V"
      }
    ],
    "validity": [
      "Standard full-wave bridge rectifier"
    ],
    "examApplication": "Comparison: Bridge uses 4 diodes, requires no centre-tap transformer, has PIV = V_m, but introduces 2 diode voltage drops (~ 1.4 V for Si).",
    "iiserTips": "Bridge rectifier is by far the most widely used rectifier topology in modern electronics power supplies.",
    "commonTrap": "Thinking all 4 diodes conduct simultaneously. Diodes conduct in alternate DIAGONAL PAIRS: (D1, D3) in positive half-cycle; (D2, D4) in negative half-cycle.",
    "crossRefs": [
      "vault-28-102",
      "vault-28-107",
      "vault-28-114"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-109",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave Ripple",
    "title": "Full-Wave Rectifier Ripple Factor",
    "latex": "\\gamma_r = \\sqrt{\\left(\\frac{V_{\\text{rms,out}}}{V_{\\text{DC}}}\\right)^2 - 1} = \\sqrt{\\frac{(V_m/\\sqrt{2})^2}{(2V_m/\\pi)^2} - 1} = \\sqrt{\\frac{\\pi^2}{8} - 1} \\approx 0.4834",
    "description": "Ripple factor of an ideal unfiltered full-wave rectifier, showing ripple content is less than half that of a half-wave rectifier.",
    "variables": [
      {
        "symbol": "\\gamma_r",
        "meaning": "Ripple factor",
        "unit": "dimensionless (0.483 or 48.3\\%)"
      }
    ],
    "validity": [
      "Unfiltered ideal full-wave rectified sinusoid"
    ],
    "examApplication": "Numerical test: \\gamma_r = \\sqrt{(\\pi^2 / 8) - 1} = \\sqrt{1.2337 - 1} = \\sqrt{0.2337} = 0.4834.",
    "iiserTips": "Full-wave ripple factor (0.483) is vastly smaller than half-wave (1.211), meaning full-wave output is far smoother even before capacitor filtering.",
    "commonTrap": "Believing unfiltered full-wave has zero ripple. It still has 48.3% AC ripple; a smoothing filter capacitor is still required for clean DC.",
    "crossRefs": [
      "vault-28-100",
      "vault-28-103",
      "vault-28-104"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-110",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Full-Wave Efficiency",
    "title": "Full-Wave Maximum Theoretical Rectification Efficiency",
    "latex": "\\eta_{\\text{rect}} = \\frac{P_{\\text{DC}}}{P_{\\text{total}}} = \\frac{I_{\\text{DC}}^2 R_L}{I_{\\text{rms}}^2 R_L} = \\frac{(2I_m/\\pi)^2}{(I_m/\\sqrt{2})^2} = \\frac{8}{\\pi^2} \\approx 81.06\\%",
    "description": "Maximum theoretical rectification efficiency of an ideal full-wave rectifier, exactly twice that of a half-wave rectifier.",
    "variables": [
      {
        "symbol": "\\eta_{\\text{rect}}",
        "meaning": "Maximum rectification efficiency",
        "unit": "\\% (maximum 81.06\\%)"
      }
    ],
    "validity": [
      "Ideal full-wave rectifier with resistive load"
    ],
    "examApplication": "High-yield standard question: What is the maximum theoretical efficiency of a full-wave rectifier? Answer: 81.06% (or 81.2% / ~ 81%).",
    "iiserTips": "Full-wave efficiency (81.06%) is exactly 2 times half-wave efficiency (40.53%): \\eta_{full} = 2 \\times \\eta_{half}.",
    "commonTrap": "Expecting 100% efficiency. Because the unfiltered waveform contains AC harmonic ripple, the DC component cannot exceed 81.06% without a smoothing filter.",
    "crossRefs": [
      "vault-28-101",
      "vault-28-103",
      "vault-28-104"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-111",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Practical Diode Drop",
    "title": "Practical Diode Forward Voltage Drop in Rectifiers",
    "latex": "V_{\\text{peak,out}} = \\begin{cases} V_m - V_\\gamma & (\\text{Half-Wave and Centre-Tapped: } 1\\text{ diode conducts}) \\\\[6pt] V_m - 2 V_\\gamma & (\\text{Bridge Rectifier: } 2\\text{ diodes conduct in series}) \\end{cases}",
    "description": "Reduction in peak load voltage caused by practical diode barrier drops (V_gamma ~ 0.7 V for silicon).",
    "variables": [
      {
        "symbol": "V_{\\text{peak,out}}",
        "meaning": "Actual peak output voltage across load",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "AC input peak voltage",
        "unit": "V"
      },
      {
        "symbol": "V_\\gamma",
        "meaning": "Diode forward drop (~ 0.7 V for Si)",
        "unit": "V"
      }
    ],
    "validity": [
      "Conducting diodes under constant-voltage-drop model (V_m > V_\\gamma or 2 V_\\gamma)"
    ],
    "examApplication": "Numerical test: If V_m = 10 V in a Silicon bridge rectifier, peak load voltage is 10 - 2(0.7) = 8.6 V. In a centre-tapped circuit, peak load voltage is 10 - 0.7 = 9.3 V.",
    "iiserTips": "Bridge rectifier loses two diode drops (1.4 V) while centre-tap loses only one diode drop (0.7 V). At low voltages (e.g. 5 V), this 0.7 V difference is significant.",
    "commonTrap": "Subtracting only one diode drop for a bridge rectifier. A bridge circuit conducts through TWO diodes in series in every half-cycle, so you must subtract 2 V_gamma!",
    "crossRefs": [
      "vault-28-78",
      "vault-28-82",
      "vault-28-108"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-28-112",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Transformer Utilization",
    "title": "Transformer Utilization Factor (TUF)",
    "latex": "\\text{TUF} = \\frac{P_{\\text{DC}}}{P_{\\text{AC,rated}}} = \\begin{cases} 0.287 & (\\text{Half-Wave}) \\\\[4pt] 0.672 & (\\text{Centre-Tapped Full-Wave}) \\\\[4pt] 0.812 & (\\text{Bridge Full-Wave}) \\end{cases}",
    "description": "Measures how effectively the transformer secondary winding is utilized to deliver DC power to the load.",
    "variables": [
      {
        "symbol": "\\text{TUF}",
        "meaning": "Transformer utilization factor",
        "unit": "dimensionless"
      },
      {
        "symbol": "P_{\\text{DC}}",
        "meaning": "DC output power",
        "unit": "W"
      },
      {
        "symbol": "P_{\\text{AC,rated}}",
        "meaning": "Transformer secondary VA rating",
        "unit": "VA"
      }
    ],
    "validity": [
      "Resistive load without filtering"
    ],
    "examApplication": "Bridge rectifier has the highest TUF (0.812), meaning it requires the smallest, lightest transformer for a given DC power output.",
    "iiserTips": "Half-wave TUF is very poor (0.287) and causes DC core saturation due to unidirectional secondary current pulses.",
    "commonTrap": "Thinking centre-tapped has higher TUF than bridge. Centre-tapped secondary is utilized only 50% of the time per half-winding, so its TUF (0.672) is lower than bridge (0.812)!",
    "crossRefs": [
      "vault-28-101",
      "vault-28-108",
      "vault-28-110"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-113",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Capacitor Filter",
    "title": "Shunt Capacitor Filter Peak-to-Peak Ripple Voltage",
    "latex": "V_r \\approx \\frac{I_{\\text{DC}}}{2 f_{\\text{in}} C} = \\frac{V_{\\text{DC}}}{2 f_{\\text{in}} R_L C} \\quad (\\text{for Full-Wave Rectifier})",
    "description": "Peak-to-peak ripple voltage across a smoothing filter capacitor C placed in parallel with load resistor R_L.",
    "variables": [
      {
        "symbol": "V_r",
        "meaning": "Peak-to-peak ripple voltage",
        "unit": "V"
      },
      {
        "symbol": "I_{\\text{DC}}",
        "meaning": "Load current",
        "unit": "A"
      },
      {
        "symbol": "f_{\\text{in}}",
        "meaning": "AC line frequency (50 Hz)",
        "unit": "Hz"
      },
      {
        "symbol": "C",
        "meaning": "Filter capacitance",
        "unit": "F (typically \\mu F or mF)"
      },
      {
        "symbol": "R_L",
        "meaning": "Load resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Light ripple approximation (V_r << V_m, R_L C >> T_r)"
    ],
    "examApplication": "Higher capacitance C and higher frequency f reduce ripple voltage: V_r \\propto 1/(f C).",
    "iiserTips": "For half-wave: ripple period is twice as long, so V_r = I_{DC} / (f_{in} C), which is TWICE the ripple of a full-wave filter!",
    "commonTrap": "Confusing peak-to-peak ripple V_r with RMS ripple V_{r,rms} = V_r / (2 \\sqrt{3}) for triangular ripple.",
    "crossRefs": [
      "vault-28-106",
      "vault-28-109",
      "vault-28-114"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-28-114",
    "chapterId": 28,
    "moduleId": 6,
    "category": "Capacitor Filter",
    "title": "Filtered Full-Wave DC Voltage",
    "latex": "V_{\\text{DC}} \\approx V_m - \\frac{V_r}{2} = V_m - \\frac{I_{\\text{DC}}}{4 f_{\\text{in}} C}",
    "description": "Average DC output voltage of a full-wave rectifier with a shunt capacitor filter under light load.",
    "variables": [
      {
        "symbol": "V_{\\text{DC}}",
        "meaning": "Filtered DC output voltage",
        "unit": "V"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak input voltage",
        "unit": "V"
      },
      {
        "symbol": "V_r",
        "meaning": "Peak-to-peak ripple voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Capacitor filter under moderate load (R_L C >> 1/(2 f_{in}))"
    ],
    "examApplication": "At zero load current (I_{DC} = 0, open circuit), capacitor charges to peak voltage and stays there: V_{DC} = V_m!",
    "iiserTips": "Adding a capacitor filter INCREASES the DC voltage from 0.637 V_m up to nearly V_m, while drastically reducing ripple.",
    "commonTrap": "Assuming filtered output is 2 V_m / \\pi. With a capacitor filter, the output does NOT drop to zero; it stays near V_m!",
    "crossRefs": [
      "vault-28-103",
      "vault-28-113"
    ],
    "isHighYield": false
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "table-28-01",
    "title": "Table 01: Semiconductor Material Classification",
    "subtitle": "Comparison of Electrical Conductors, Semiconductors, and Insulators by Band Structure and Transport",
    "headers": [
      "Property",
      "Metals / Conductors",
      "Semiconductors",
      "Insulators"
    ],
    "rows": [
      [
        "Energy Band Gap (E_g)",
        "E_g \\approx 0 \\text{ (Overlapping or partially filled)}",
        "0 < E_g \\lesssim 3\\text{ eV} \\text{ (Si: 1.12 eV, Ge: 0.66 eV)}",
        "E_g > 3\\text{ eV} \\text{ (Diamond: 5.4 eV, SiO}_2\\text{: 9 eV)}"
      ],
      [
        "Electrical Conductivity (\\sigma)",
        "10^6 \\text{ to } 10^8\\text{ S/m} \\text{ (Very High)}",
        "10^{-6} \\text{ to } 10^4\\text{ S/m} \\text{ (Intermediate)}",
        "< 10^{-10}\\text{ S/m} \\text{ (Extremely Low)}"
      ],
      [
        "Electrical Resistivity (\\rho)",
        "10^{-8} \\text{ to } 10^{-6}\\ \\Omega\\cdot\\text{m}",
        "10^{-4} \\text{ to } 10^4\\ \\Omega\\cdot\\text{m}",
        "10^{10} \\text{ to } 10^{18}\\ \\Omega\\cdot\\text{m}"
      ],
      [
        "Charge Carriers",
        "Free conduction electrons only",
        "Both free electrons (CB) and holes (VB)",
        "Negligible free carriers under normal fields"
      ],
      [
        "Carrier Concentration (n)",
        "\\sim 10^{28} \\text{ to } 10^{29}\\text{ m}^{-3} \\text{ (Constant)}",
        "\\sim 10^{16}\\text{ m}^{-3} \\text{ (Si intrinsic at 300 K)}",
        "< 10^7\\text{ m}^{-3} \\text{ at room temperature}"
      ],
      [
        "Temperature Coefficient (\\alpha)",
        "\\text{Positive (PTC): } \\rho \\text{ increases with } T",
        "\\text{Negative (NTC): } \\rho \\text{ decreases exponentially}",
        "\\text{Negative (NTC) until breakdown occurs}"
      ],
      [
        "Behavior at T = 0 K",
        "Superb electrical conductor",
        "Perfect electrical insulator",
        "Perfect electrical insulator"
      ],
      [
        "Doping Sensitivity",
        "Negligible effect from ppm impurities",
        "Vastly modulated (1 ppm increases } \\sigma \\text{ by } 10^5\\text{)}",
        "Negligible effect from small impurities"
      ],
      [
        "Representative Examples",
        "\\text{Cu, Al, Ag, Au, Na, Mg}",
        "\\text{Si, Ge, GaAs, InP, CdS, GaN}",
        "\\text{Diamond, Quartz, Glass, Mica, Rubber}"
      ]
    ],
    "keyTakeaway": "Band gap determines carrier availability: overlapping bands in metals yield constant carrier density; modest band gaps in semiconductors allow thermal and impurity modulation."
  },
  {
    "id": "table-28-02",
    "title": "Table 02: Silicon versus Germanium Comparative Reference",
    "subtitle": "Authoritative Physical, Electrical, and Device Constants at 300 K",
    "headers": [
      "Characteristic Parameter",
      "Silicon (Si)",
      "Germanium (Ge)",
      "Physical Significance"
    ],
    "rows": [
      [
        "Atomic Number (Z)",
        "14",
        "32",
        "\\text{Both Group 14 (IV-A) tetravalent elements}"
      ],
      [
        "Crystal Structure",
        "\\text{Diamond cubic (lattice const } 5.43\\text{ \\AA)}",
        "\\text{Diamond cubic (lattice const } 5.66\\text{ \\AA)}",
        "\\text{4 covalent tetrahedral bonds per atom}"
      ],
      [
        "Atomic Density",
        "5.0 \\times 10^{28}\\text{ atoms/m}^3",
        "4.4 \\times 10^{28}\\text{ atoms/m}^3",
        "\\text{Host lattice atomic reference density}"
      ],
      [
        "Band Gap at 300 K (E_g)",
        "1.12\\text{ eV}",
        "0.66\\text{ eV}",
        "\\text{Si has larger gap; better high-temperature stability}"
      ],
      [
        "Band Gap at 0 K (E_g0)",
        "1.17\\text{ eV}",
        "0.74\\text{ eV}",
        "\\text{Both gaps decrease with rising temperature}"
      ],
      [
        "Intrinsic Density at 300 K (n_i)",
        "\\approx 1.5 \\times 10^{16}\\text{ m}^{-3}",
        "\\approx 2.4 \\times 10^{19}\\text{ m}^{-3}",
        "n_i(\\text{Ge}) \\approx 1600 \\times n_i(\\text{Si}) \\text{ at room temperature}"
      ],
      [
        "Electron Mobility (\\mu_n)",
        "0.135\\text{ m}^2/(\\text{V}\\cdot\\text{s}) \\; (1350\\text{ cm}^2/\\text{Vs})",
        "0.390\\text{ m}^2/(\\text{V}\\cdot\\text{s}) \\; (3900\\text{ cm}^2/\\text{Vs})",
        "\\text{Ge has } \\sim 3\\times \\text{ higher electron mobility}"
      ],
      [
        "Hole Mobility (\\mu_p)",
        "0.048\\text{ m}^2/(\\text{V}\\cdot\\text{s}) \\; (480\\text{ cm}^2/\\text{Vs})",
        "0.190\\text{ m}^2/(\\text{V}\\cdot\\text{s}) \\; (1900\\text{ cm}^2/\\text{Vs})",
        "\\text{Ge has } \\sim 4\\times \\text{ higher hole mobility}"
      ],
      [
        "Mobility Ratio (\\mu_n / \\mu_p)",
        "\\approx 2.81",
        "\\approx 2.05",
        "\\text{Electrons are faster than holes in both}"
      ],
      [
        "Intrinsic Resistivity (\\rho_i)",
        "\\approx 3400\\ \\Omega\\cdot\\text{m}",
        "\\approx 0.46\\ \\Omega\\cdot\\text{m}",
        "\\text{Pure Si is } \\sim 7400\\times \\text{ more resistive than pure Ge}"
      ],
      [
        "Diode Knee Voltage (V_\\gamma)",
        "\\approx 0.7\\text{ V} \\; (0.6\\text{ to } 0.75\\text{ V})",
        "\\approx 0.2\\text{ to } 0.3\\text{ V} \\; (\\approx 0.3\\text{ V})",
        "\\text{Ge diodes turn on at lower forward voltage}"
      ],
      [
        "Reverse Saturation Current (I_s)",
        "\\sim \\text{pA to nA (Very Low)}",
        "\\sim \\mu\\text{A (Higher by } 10^3\\text{ to } 10^4\\text{)}",
        "\\text{Si rectifiers have vastly superior leakage blocking}"
      ],
      [
        "Max Operating Temperature",
        "\\sim 150^\\circ\\text{C to } 200^\\circ\\text{C}",
        "\\sim 75^\\circ\\text{C to } 85^\\circ\\text{C}",
        "\\text{Ge becomes intrinsic at modest operating heat}"
      ]
    ],
    "keyTakeaway": "Silicon dominates modern electronics because its wider band gap (1.12 eV vs 0.66 eV) keeps thermal leakage current I_s thousands of times lower and permits operation up to 200 degC."
  },
  {
    "id": "table-28-03",
    "title": "Table 03: Intrinsic Semiconductor Parameters and Drift Relations",
    "subtitle": "Transport Equations, Carrier Statistics, and Electrostatic Balance in Pure Crystals",
    "headers": [
      "Physical Quantity",
      "Symbol",
      "Governing Formula",
      "Typical Value (Si at 300 K)"
    ],
    "rows": [
      [
        "Carrier Equality",
        "n, p",
        "n = p = n_i",
        "1.5 \\times 10^{16}\\text{ m}^{-3}"
      ],
      [
        "Electron Drift Velocity",
        "\\vec{v}_{dn}",
        "\\vec{v}_{dn} = -\\mu_n \\vec{E}",
        "135\\text{ m/s at } E = 10^3\\text{ V/m}"
      ],
      [
        "Hole Drift Velocity",
        "\\vec{v}_{dp}",
        "\\vec{v}_{dp} = +\\mu_p \\vec{E}",
        "48\\text{ m/s at } E = 10^3\\text{ V/m}"
      ],
      [
        "Electron Current Density",
        "\\vec{J}_n",
        "\\vec{J}_n = e n \\mu_n \\vec{E}",
        "e n_i \\mu_n \\vec{E}"
      ],
      [
        "Hole Current Density",
        "\\vec{J}_p",
        "\\vec{J}_p = e p \\mu_p \\vec{E}",
        "e n_i \\mu_p \\vec{E}"
      ],
      [
        "Total Drift Current Density",
        "\\vec{J}",
        "\\vec{J} = e (n\\mu_n + p\\mu_p) \\vec{E}",
        "e n_i (\\mu_n + \\mu_p) \\vec{E}"
      ],
      [
        "Intrinsic Conductivity",
        "\\sigma_i",
        "\\sigma_i = e n_i (\\mu_n + \\mu_p)",
        "\\approx 2.93 \\times 10^{-4}\\text{ S/m}"
      ],
      [
        "Intrinsic Resistivity",
        "\\rho_i",
        "\\rho_i = 1 / \\sigma_i",
        "\\approx 3410\\ \\Omega\\cdot\\text{m}"
      ],
      [
        "Electron Current Share",
        "f_n",
        "f_n = \\mu_n / (\\mu_n + \\mu_p)",
        "\\approx 73.8\\%"
      ],
      [
        "Hole Current Share",
        "f_p",
        "f_p = \\mu_p / (\\mu_n + \\mu_p)",
        "\\approx 26.2\\%"
      ],
      [
        "Thermal Voltage",
        "V_T",
        "V_T = k_B T / e",
        "\\approx 25.85\\text{ mV}"
      ],
      [
        "Net Space Charge",
        "\\rho_{\\text{net}}",
        "\\rho_{\\text{net}} = e(p - n) = 0",
        "0\\text{ C/m}^3 \\text{ (Strictly neutral)}"
      ]
    ],
    "keyTakeaway": "Even though electron and hole densities are equal in pure crystals (n = p = n_i), electrons carry ~ 74% of the current because electron mobility is 2.8x higher than hole mobility."
  },
  {
    "id": "table-28-04",
    "title": "Table 04: Extrinsic Semiconductor Carrier and Doping Matrix",
    "subtitle": "Systematic Comparison of Intrinsic, n-Type, and p-Type Semiconductor Characteristics",
    "headers": [
      "Characteristic",
      "Intrinsic Semiconductor",
      "n-Type Extrinsic",
      "p-Type Extrinsic"
    ],
    "rows": [
      [
        "Doping Impurity",
        "\\text{None (High Purity } > 99.9999999\\%\\text{)}",
        "\\text{Group 15 (Pentavalent): P, As, Sb}",
        "\\text{Group 13 (Trivalent): B, Al, Ga, In}"
      ],
      [
        "Impurity Nature",
        "\\text{None}",
        "\\text{Donor atoms (contribute 1 electron)}",
        "\\text{Acceptor atoms (create 1 hole)}"
      ],
      [
        "Fixed Lattice Ions",
        "\\text{None}",
        "\\text{Fixed Positive Ions } (N_D^+)",
        "\\text{Fixed Negative Ions } (N_A^-)"
      ],
      [
        "Majority Carriers",
        "\\text{None (Electrons = Holes)}",
        "\\text{Electrons in Conduction Band}",
        "\\text{Holes in Valence Band}"
      ],
      [
        "Minority Carriers",
        "\\text{None (Electrons = Holes)}",
        "\\text{Holes in Valence Band}",
        "\\text{Electrons in Conduction Band}"
      ],
      [
        "Majority Density",
        "n = n_i",
        "n \\approx N_D \\; (\\text{for } N_D \\gg n_i)",
        "p \\approx N_A \\; (\\text{for } N_A \\gg n_i)"
      ],
      [
        "Minority Density",
        "p = n_i",
        "p \\approx n_i^2 / N_D",
        "n \\approx n_i^2 / N_A"
      ],
      [
        "Mass-Action Law",
        "n \\cdot p = n_i^2",
        "n_n \\cdot p_n = n_i^2",
        "n_p \\cdot p_p = n_i^2"
      ],
      [
        "Conductivity Formula",
        "\\sigma_i = e n_i (\\mu_n + \\mu_p)",
        "\\sigma_n \\approx e N_D \\mu_n",
        "\\sigma_p \\approx e N_A \\mu_p"
      ],
      [
        "Fermi Level Position",
        "\\approx \\text{Middle of forbidden band gap}",
        "\\text{Shifted UP toward conduction band}",
        "\\text{Shifted DOWN toward valence band}"
      ],
      [
        "Net Macroscopic Charge",
        "\\text{ZERO (Neutral)}",
        "\\text{ZERO (Neutral: } n = N_D^+ \\text{)}",
        "\\text{ZERO (Neutral: } p = N_A^- \\text{)}"
      ],
      [
        "Current Carrier Ratio",
        "n/p = 1",
        "n/p = (N_D / n_i)^2 \\gg 1",
        "p/n = (N_A / n_i)^2 \\gg 1"
      ]
    ],
    "keyTakeaway": "Both n-type and p-type semiconductors are 100% macroscopically electrically neutral. Doping creates mobile majority carriers accompanied by immobile oppositely charged ionic lattice cores."
  },
  {
    "id": "table-28-05",
    "title": "Table 05: p\u2013n Junction Electrostatics and Depletion Metrics",
    "subtitle": "Behavior of Space Charge, Electric Field, Energy Barrier, and Capacitance Across Bias States",
    "headers": [
      "Junction Metric",
      "Thermal Equilibrium (V_D = 0)",
      "Forward Bias (V_D = +V_F > 0)",
      "Reverse Bias (V_D = -V_R < 0)"
    ],
    "rows": [
      [
        "External Battery Connection",
        "\\text{None (Open circuit)}",
        "\\text{p-side to (+), n-side to (-)}",
        "\\text{p-side to (-), n-side to (+)}"
      ],
      [
        "Net Potential Barrier",
        "V_{\\text{bi}} = V_T \\ln(N_A N_D / n_i^2)",
        "V_{\\text{eff}} = V_{\\text{bi}} - V_F \\text{ (Reduced)}",
        "V_{\\text{eff}} = V_{\\text{bi}} + V_R \\text{ (Increased)}"
      ],
      [
        "Depletion Width (W)",
        "W_0 = \\sqrt{\\frac{2\\varepsilon_s V_{\\text{bi}}}{e}\\left(\\frac{1}{N_A}+\\frac{1}{N_D}\\right)}",
        "W(V_F) = W_0 \\sqrt{1 - V_F/V_{\\text{bi}}} \\text{ (Narrows)}",
        "W(V_R) = W_0 \\sqrt{1 + V_R/V_{\\text{bi}}} \\text{ (Widens)}"
      ],
      [
        "Built-in Electric Field",
        "\\vec{E}_{\\text{bi}} \\text{ points } n \\to p",
        "\\vec{E}_{\\text{net}} = \\vec{E}_{\\text{bi}} - \\vec{E}_{\\text{ext}} \\text{ (Weakens)}",
        "\\vec{E}_{\\text{net}} = \\vec{E}_{\\text{bi}} + \\vec{E}_{\\text{ext}} \\text{ (Strengthens)}"
      ],
      [
        "Diffusion Current (I_diff)",
        "I_{\\text{diff}} = I_{\\text{drift}} \\text{ (Balanced)}",
        "\\text{Increases exponentially: } I_s e^{V_F / \\eta V_T}",
        "\\text{Suppressed to essentially zero}"
      ],
      [
        "Drift Current (I_drift)",
        "I_{\\text{drift}} = I_s \\text{ (Minority carriers)}",
        "\\approx I_s \\text{ (Unchanged, thermal rate)}",
        "I_{\\text{drift}} = I_s \\text{ (Saturates to } -I_s\\text{)}"
      ],
      [
        "Net Terminal Current",
        "I_{\\text{net}} = 0",
        "I_D \\approx I_s e^{V_F / \\eta V_T} \\text{ (Large mA)}",
        "I_D \\approx -I_s \\text{ (Tiny nA leakage)}"
      ],
      [
        "Dominant Capacitance",
        "C_{j0} \\text{ (Junction transition)}",
        "C_d = \\tau_T I_D / (\\eta V_T) \\text{ (Diffusion, large)}",
        "C_j = C_{j0} / \\sqrt{1 + V_R/V_{\\text{bi}}} \\text{ (Depletion)}"
      ],
      [
        "Band Bending",
        "q V_{\\text{bi}} \\text{ (Flat Fermi level)}",
        "\\text{Band bending reduced by } q V_F",
        "\\text{Band bending increased by } q V_R"
      ]
    ],
    "keyTakeaway": "Forward bias lowers the junction barrier and narrows the depletion layer, allowing massive majority diffusion; reverse bias widens the depletion layer and blocks diffusion, leaving only tiny minority drift."
  },
  {
    "id": "table-28-06",
    "title": "Table 06: Semiconductor Diode Characteristics, Models and Resistance",
    "subtitle": "Comparison of Ideal, Piecewise Linear, and Shockley Exponential Diode Formulations",
    "headers": [
      "Model / Parameter",
      "Ideal Diode Model",
      "Piecewise Linear Model",
      "Shockley Exponential Model"
    ],
    "rows": [
      [
        "Forward Characteristic",
        "V_D = 0 \\text{ for all } I_D > 0",
        "V_D = V_\\gamma + I_D r_f \\; (V_D \\ge V_\\gamma)",
        "I_D = I_s [e^{V_D / \\eta V_T} - 1] \\approx I_s e^{V_D / \\eta V_T}"
      ],
      [
        "Reverse Characteristic",
        "I_D = 0 \\text{ for all } V_D < 0",
        "I_D = 0 \\; (-V_{BR} < V_D < V_\\gamma)",
        "I_D = -I_s \\; (-V_{BR} < V_D < -0.1\\text{ V})"
      ],
      [
        "Turn-on Voltage",
        "0\\text{ V}",
        "V_\\gamma \\approx 0.7\\text{ V (Si), } 0.3\\text{ V (Ge)}",
        "\\text{Continuous exponential knee region}"
      ],
      [
        "Forward Resistance",
        "0\\ \\Omega",
        "r_f \\approx 5 \\text{ to } 20\\ \\Omega \\text{ (Constant slope)}",
        "r_d = \\eta V_T / I_D \\text{ (Inversely prop to current)}"
      ],
      [
        "Reverse Resistance",
        "\\infty \\; (\\text{Perfect open circuit})",
        "\\infty \\; (\\text{Open circuit below } V_{BR})",
        "R_{\\text{rev}} = |V_D| / I_s \\sim 10^7 \\text{ to } 10^9\\ \\Omega"
      ],
      [
        "Static Resistance (R_DC)",
        "0\\ \\Omega",
        "R_{\\text{static}} = V_\\gamma / I_D + r_f",
        "R_{\\text{static}} = V_D / I_D"
      ],
      [
        "Dynamic Resistance (r_d)",
        "0\\ \\Omega",
        "r_d = r_f",
        "r_d = dV_D / dI_D \\approx 26\\text{ mV} / I_D \\text{ (for } \\eta = 1\\text{)}"
      ],
      [
        "Circuit Application",
        "\\text{High-voltage power rectifiers}",
        "\\text{Accurate load current calculations}",
        "\\text{Small-signal RF, precision analog, detectors}"
      ]
    ],
    "keyTakeaway": "Dynamic AC resistance r_d = eta*V_T / I_D is inversely proportional to bias current (e.g. 2.6 Ohms at 10 mA), whereas static DC resistance R_static = V/I is substantially larger (e.g. 70 Ohms)."
  },
  {
    "id": "table-28-07",
    "title": "Table 07: Rectifier Mathematical Equations and Derivations Summary",
    "subtitle": "Definitive Formulas for Unfiltered Ideal Rectifier Circuits with Resistive Load R_L",
    "headers": [
      "Circuit Parameter",
      "Half-Wave Rectifier",
      "Full-Wave Centre-Tapped",
      "Full-Wave Bridge Rectifier"
    ],
    "rows": [
      [
        "Number of Diodes",
        "1 \\text{ diode}",
        "2 \\text{ diodes}",
        "4 \\text{ diodes}"
      ],
      [
        "Transformer Secondary",
        "\\text{Standard 2-wire winding}",
        "\\text{Centre-tapped 3-wire winding}",
        "\\text{Standard 2-wire winding (No tap)}"
      ],
      [
        "Diodes Conducting per Half-Cycle",
        "1 \\text{ diode (positive cycle only)}",
        "1 \\text{ diode per half-cycle}",
        "2 \\text{ diodes in series per half-cycle}"
      ],
      [
        "Instantaneous Output v_o(t)",
        "\\max(0, V_m \\sin \\omega t)",
        "|V_m \\sin \\omega t| \\text{ (per half-winding)}",
        "|V_m \\sin \\omega t| \\text{ (full winding)}"
      ],
      [
        "Average (DC) Output Voltage",
        "V_{\\text{DC}} = V_m / \\pi \\approx 0.318 V_m",
        "V_{\\text{DC}} = 2 V_m / \\pi \\approx 0.637 V_m",
        "V_{\\text{DC}} = 2 V_m / \\pi \\approx 0.637 V_m"
      ],
      [
        "RMS Output Voltage",
        "V_{\\text{rms}} = V_m / 2 = 0.500 V_m",
        "V_{\\text{rms}} = V_m / \\sqrt{2} \\approx 0.707 V_m",
        "V_{\\text{rms}} = V_m / \\sqrt{2} \\approx 0.707 V_m"
      ],
      [
        "Average (DC) Load Current",
        "I_{\\text{DC}} = I_m / \\pi = V_m / (\\pi R_L)",
        "I_{\\text{DC}} = 2 I_m / \\pi = 2 V_m / (\\pi R_L)",
        "I_{\\text{DC}} = 2 I_m / \\pi = 2 V_m / (\\pi R_L)"
      ],
      [
        "RMS Load Current",
        "I_{\\text{rms}} = I_m / 2 = V_m / (2 R_L)",
        "I_{\\text{rms}} = I_m / \\sqrt{2} = V_m / (\\sqrt{2} R_L)",
        "I_{\\text{rms}} = I_m / \\sqrt{2} = V_m / (\\sqrt{2} R_L)"
      ],
      [
        "Output Ripple Frequency (f_r)",
        "f_r = f_{\\text{in}} \\; (50\\text{ Hz in India})",
        "f_r = 2 f_{\\text{in}} \\; (100\\text{ Hz in India})",
        "f_r = 2 f_{\\text{in}} \\; (100\\text{ Hz in India})"
      ],
      [
        "Peak Inverse Voltage (PIV)",
        "\\text{PIV} = V_m",
        "\\text{PIV} = 2 V_m \\text{ (High!)}",
        "\\text{PIV} = V_m \\text{ (Moderate)}"
      ],
      [
        "Ripple Factor (\\gamma_r)",
        "\\sqrt{\\pi^2/4 - 1} \\approx 1.211",
        "\\sqrt{\\pi^2/8 - 1} \\approx 0.483",
        "\\sqrt{\\pi^2/8 - 1} \\approx 0.483"
      ],
      [
        "Max Rectification Efficiency",
        "\\eta = 4/\\pi^2 \\approx 40.53\\%",
        "\\eta = 8/\\pi^2 \\approx 81.06\\%",
        "\\eta = 8/\\pi^2 \\approx 81.06\\%"
      ],
      [
        "Practical Diode Drop Deduction",
        "V_{\\text{peak}} = V_m - V_\\gamma",
        "V_{\\text{peak}} = V_m - V_\\gamma",
        "V_{\\text{peak}} = V_m - 2 V_\\gamma \\text{ (Two diode drops)}"
      ]
    ],
    "keyTakeaway": "Full-wave rectifiers deliver exactly twice the average DC voltage (2Vm/pi vs Vm/pi) and double the ripple frequency (2*fin vs fin) with less than half the ripple factor (0.483 vs 1.211) compared to half-wave rectifiers."
  },
  {
    "id": "table-28-08",
    "title": "Table 08: Half-Wave vs Full-Wave Centre-Tapped vs Bridge Rectifier Master Comparison",
    "subtitle": "Comprehensive Design and Trade-Off Analysis for Engineering Implementation",
    "headers": [
      "Selection Criterion",
      "Half-Wave Rectifier",
      "Centre-Tapped Full-Wave",
      "Full-Wave Bridge Rectifier"
    ],
    "rows": [
      [
        "Diode Count & Cost",
        "1 \\text{ diode (Lowest cost)}",
        "2 \\text{ diodes (Moderate)}",
        "4 \\text{ diodes (Low cost in modern ICs)}"
      ],
      [
        "Transformer Complexity",
        "\\text{Standard secondary (Simple)}",
        "\\text{Bulky, expensive centre-tapped secondary}",
        "\\text{Standard 2-wire secondary (Economical)}"
      ],
      [
        "Transformer Utilization (TUF)",
        "0.287 \\text{ (Very poor; core saturates)}",
        "0.672 \\text{ (Moderate; half-windings idle)}",
        "0.812 \\text{ (Highest; best transformer sizing)}"
      ],
      [
        "DC Core Saturation Risk",
        "\\text{High (Unidirectional DC flux)}",
        "\\text{Zero (Opposing half-cycle currents)}",
        "\\text{Zero (Pure AC in secondary winding)}"
      ],
      [
        "Diode Voltage Rating (PIV)",
        "\\text{PIV} = V_m",
        "\\text{PIV} = 2 V_m \\text{ (Requires high-PIV diodes)}",
        "\\text{PIV} = V_m \\text{ (Economical diode rating)}"
      ],
      [
        "Internal Diode Drop Loss",
        "1 V_\\gamma \\; (\\approx 0.7\\text{ V})",
        "1 V_\\gamma \\; (\\approx 0.7\\text{ V})",
        "2 V_\\gamma \\; (\\approx 1.4\\text{ V, higher at low voltages})"
      ],
      [
        "Filtering Requirement",
        "\\text{Very large capacitor required}",
        "\\text{Moderate capacitor (ripple freq } 2f\\text{)}",
        "\\text{Moderate capacitor (ripple freq } 2f\\text{)}"
      ],
      [
        "Common Modern Usage",
        "\\text{Low-cost non-critical signal circuits}",
        "\\text{Dual-polarity supplies (}+V, 0, -V\\text{)}",
        "\\text{Universal standard for AC/DC power adapters}"
      ]
    ],
    "keyTakeaway": "The Bridge Rectifier is universally preferred in modern electronics because it achieves full-wave performance and low PIV (= Vm) without requiring an expensive, bulky centre-tapped transformer."
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-28-01",
    "category": "Classification & Bands",
    "severity": "critical",
    "title": "n-Type and p-Type Material Macroscopic Neutrality",
    "description": "An extrinsic semiconductor piece (n-type or p-type) is strictly electrically neutral macroscopically. In n-type, every free electron is paired with an immobile positively charged donor ion in the lattice.",
    "wrongAssumption": "Believing n-type semiconductor has a net negative charge and p-type has a net positive charge.",
    "correctRule": "Both n-type and p-type bulk semiconductors have ZERO net electric charge: total positive charge equals total negative charge (n + N_A^- = p + N_D^+).",
    "trapScenario": "Question asking for the charge on an n-type silicon crystal: students commonly select 'negative', but the correct answer is strictly NEUTRAL."
  },
  {
    "id": "trap-28-02",
    "category": "Classification & Bands",
    "severity": "critical",
    "title": "Hole Nature: Not a Proton or Positron",
    "description": "A hole is not an elementary particle, proton, or positron. It is a vacant electron state in the valence band that behaves dynamically as an effective quasiparticle with charge +e and positive effective mass.",
    "wrongAssumption": "Thinking a hole is a physical proton escaping from the nucleus, or an anti-matter positron.",
    "correctRule": "Hole motion is the collective motion of surrounding valence electrons jumping into empty covalent bond vacancies.",
    "trapScenario": "A question asking what particle moves during hole conduction: it is valence electrons jumping into vacancies, NOT protons!"
  },
  {
    "id": "trap-28-03",
    "category": "Classification & Bands",
    "severity": "critical",
    "title": "Depletion Region Fixed Charge vs Mobile Carriers",
    "description": "The depletion layer is depleted of mobile carriers (electrons and holes), but is filled with uncompensated fixed positive donor ions on the n-side and fixed negative acceptor ions on the p-side.",
    "wrongAssumption": "Assuming the depletion region is electrically neutral or devoid of any charges.",
    "correctRule": "The depletion region has a strong net space-charge density creating a built-in electric field pointing from n-side to p-side.",
    "trapScenario": "Selecting 'no charge in depletion region' instead of 'depleted of mobile carriers but contains fixed ions'."
  },
  {
    "id": "trap-28-04",
    "category": "p\u2013n Junction",
    "severity": "critical",
    "title": "Built-in Electric Field Points from n to p",
    "description": "The built-in electric field established across the depletion layer points from positive donor ions on the n-side to negative acceptor ions on the p-side.",
    "wrongAssumption": "Believing the electric field points from p to n because p is associated with positive carriers.",
    "correctRule": "Electric fields always point from positive source charges (+N_D on n-side) to negative sink charges (-N_A on p-side), so E points n -> p.",
    "trapScenario": "Drawing or selecting an electric field vector pointing from p to n."
  },
  {
    "id": "trap-28-05",
    "category": "p\u2013n Junction",
    "severity": "critical",
    "title": "Detailed Balance: Zero Net Current at Thermal Equilibrium",
    "description": "At thermal equilibrium with no external bias, majority carrier diffusion current is exactly canceled by minority carrier drift current for both electrons and holes.",
    "wrongAssumption": "Expecting a net current to flow through an isolated p-n junction due to carrier concentration gradients.",
    "correctRule": "I_net = I_diffusion + I_drift = 0. An isolated p-n diode cannot act as a battery or source of electrical power.",
    "trapScenario": "A student thinks connecting a wire across an isolated diode produces continuous current."
  },
  {
    "id": "trap-28-06",
    "category": "Diode Biasing",
    "severity": "critical",
    "title": "Forward Bias Polarity Definition (Anode > Cathode)",
    "description": "Forward bias strictly requires the anode (p-side) to be at a higher electrical potential than the cathode (n-side): V_A > V_K.",
    "wrongAssumption": "Assuming forward bias requires both voltages to be positive numbers.",
    "correctRule": "If Anode = -2 V and Cathode = -5 V, V_D = -2 - (-5) = +3 V: the diode is strongly FORWARD BIASED even though both potentials are negative!",
    "trapScenario": "Circuit problem with negative supply rails where students mistakenly label negative-rail diodes as reverse biased."
  },
  {
    "id": "trap-28-07",
    "category": "Diode Characteristics",
    "severity": "critical",
    "title": "Silicon 0.7 V is an Approximation, Not an Exact Threshold",
    "description": "The 0.7 V knee voltage is an engineering approximation on a linear mA graph. The underlying current is a continuous exponential: I_D = I_s [exp(V_D / \\eta V_T) - 1].",
    "wrongAssumption": "Believing a silicon diode conducts exactly zero current below 0.7 V and infinite current above 0.7 V.",
    "correctRule": "The diode conducts microampere currents at 0.4 V and tens of milliamperes at 0.75 V without any mathematical discontinuity.",
    "trapScenario": "Assuming no current flows at 0.5 V in a sensitive microampere detector circuit."
  },
  {
    "id": "trap-28-08",
    "category": "Rectifiers",
    "severity": "critical",
    "title": "Half-Wave Average Voltage is Vm/pi, NOT 2Vm/pi",
    "description": "A half-wave rectifier transmits only one half-cycle per full period of 2\\pi. The average DC voltage is V_m / \\pi (~ 0.318 V_m).",
    "wrongAssumption": "Using 2 V_m / \\pi for half-wave rectifiers.",
    "correctRule": "V_{DC}(half) = V_m / \\pi. V_{DC}(full) = 2 V_m / \\pi.",
    "trapScenario": "Direct formula recall question where students confuse half-wave average with full-wave average."
  },
  {
    "id": "trap-28-09",
    "category": "Rectifiers",
    "severity": "critical",
    "title": "Full-Wave Ripple Frequency Doubling (2 f_in)",
    "description": "A full-wave rectifier produces two pulses per input AC cycle. Therefore, output ripple frequency is 2 f_in (100 Hz in India for 50 Hz mains).",
    "wrongAssumption": "Assuming full-wave ripple frequency equals input line frequency (50 Hz).",
    "correctRule": "Half-wave: f_r = f_in (50 Hz). Full-wave: f_r = 2 f_in (100 Hz).",
    "trapScenario": "Question: 'What is the ripple frequency of a full-wave rectifier connected to 50 Hz mains?' Answer is 100 Hz, NOT 50 Hz."
  },
  {
    "id": "trap-28-10",
    "category": "Rectifiers",
    "severity": "critical",
    "title": "Centre-Tapped PIV is 2 Vm vs Bridge PIV is Vm",
    "description": "In a centre-tapped rectifier, each non-conducting diode sees 2 V_m across it. In a bridge rectifier, each non-conducting diode sees only V_m.",
    "wrongAssumption": "Assuming all full-wave rectifiers have the same PIV rating.",
    "correctRule": "Centre-tapped diodes require PIV >= 2 V_m; Bridge diodes require PIV >= V_m (where V_m is the applicable peak input).",
    "trapScenario": "Diode voltage rating selection question for a centre-tapped power supply."
  },
  {
    "id": "trap-28-11",
    "category": "Classification & Bands",
    "severity": "high",
    "title": "Zero Kelvin Behavior of Pure Semiconductors",
    "description": "At absolute zero (T = 0 K), thermal energy is zero, so no electrons are excited across Eg into the conduction band. The valence band is completely full and conduction band is completely empty.",
    "wrongAssumption": "Thinking semiconductors conduct at 0 K like metals.",
    "correctRule": "At T = 0 K, a pure intrinsic semiconductor is an IDEAL ELECTRICAL INSULATOR with zero conductivity.",
    "trapScenario": "Question on the electrical conductivity of pure germanium at 0 K: it is exactly zero."
  },
  {
    "id": "trap-28-12",
    "category": "Classification & Bands",
    "severity": "high",
    "title": "Negative Temperature Coefficient of Resistance in Semiconductors",
    "description": "As temperature rises in an intrinsic semiconductor, carrier density increases exponentially (n_i \\propto e^{-E_g / 2k_B T}), causing resistance to drop exponentially.",
    "wrongAssumption": "Assuming semiconductor resistance increases with temperature like copper or aluminum.",
    "correctRule": "Metals have positive temperature coefficient (PTC: dR/dT > 0); intrinsic semiconductors have negative temperature coefficient (NTC: dR/dT < 0).",
    "trapScenario": "Predicting resistance change when a carbon or silicon resistor is heated: its resistance DECREASES."
  },
  {
    "id": "trap-28-13",
    "category": "Intrinsic Statistics",
    "severity": "high",
    "title": "Electrons Carry More Current than Holes in Intrinsic Silicon",
    "description": "In pure silicon, n = p, but electron mobility mu_n (~ 0.135 m^2/Vs) is ~ 2.8 times higher than hole mobility mu_p (~ 0.048 m^2/Vs).",
    "wrongAssumption": "Assuming electrons and holes carry equal currents (50% each) in intrinsic material.",
    "correctRule": "Electrons carry ~ 74% of the current and holes carry ~ 26% of the current in intrinsic silicon at 300 K.",
    "trapScenario": "A conceptual question asking which carrier transports the majority of electric current in intrinsic silicon."
  },
  {
    "id": "trap-28-14",
    "category": "Extrinsic Carriers",
    "severity": "high",
    "title": "Mass-Action Law Holds Only at Thermal Equilibrium",
    "description": "The equation n * p = n_i^2 requires thermal equilibrium. Under forward bias injection or optical illumination, excess carriers are present.",
    "wrongAssumption": "Using n * p = n_i^2 inside a forward-biased diode or under intense laser illumination.",
    "correctRule": "Under forward bias or optical excitation, n * p > n_i^2.",
    "trapScenario": "Calculating minority carrier concentration under forward bias using equilibrium mass-action law."
  },
  {
    "id": "trap-28-15",
    "category": "Extrinsic Carriers",
    "severity": "high",
    "title": "Minority Carrier Suppression by Doping",
    "description": "When donors are added to silicon, electron concentration increases, which vastly increases the recombination rate, reducing hole concentration far below intrinsic n_i.",
    "wrongAssumption": "Thinking minority carrier concentration remains at n_i when dopants are added.",
    "correctRule": "p_n = n_i^2 / N_D << n_i. Doping with 10^{21} donors suppresses holes from 10^{16} down to 10^{11} m^{-3}!",
    "trapScenario": "Assuming hole density in n-type silicon is 10^{16} m^{-3} (n_i)."
  },
  {
    "id": "trap-28-16",
    "category": "Extrinsic Carriers",
    "severity": "high",
    "title": "Compensated Semiconductor Carrier Calculation",
    "description": "When both donors and acceptors are present, donors first fill the acceptor states: n ~ N_D - N_A (for N_D > N_A).",
    "wrongAssumption": "Adding dopants together: n = N_D + N_A.",
    "correctRule": "Acceptors trap donor electrons, so donor and acceptor concentrations SUBTRACT.",
    "trapScenario": "A semiconductor with 5 x 10^{21} donors and 2 x 10^{21} acceptors has net electron concentration 3 x 10^{21} m^{-3}, NOT 7 x 10^{21}."
  },
  {
    "id": "trap-28-17",
    "category": "p\u2013n Junction",
    "severity": "high",
    "title": "Depletion Penetration Asymmetry (x_p / x_n = N_D / N_A)",
    "description": "Total positive fixed charge on n-side must equal total negative fixed charge on p-side: q N_A x_p = q N_D x_n.",
    "wrongAssumption": "Assuming the depletion region is symmetric and centered on the metallurgical boundary.",
    "correctRule": "Depletion layer penetrates deeper into the LIGHTLY doped side. In a p^+ - n junction, depletion lies almost entirely on the n-side.",
    "trapScenario": "Assuming depletion width is equal on both sides of a heavily asymmetric junction."
  },
  {
    "id": "trap-28-18",
    "category": "p\u2013n Junction",
    "severity": "high",
    "title": "Forward Bias Narrows Depletion Width; Reverse Bias Widens It",
    "description": "Forward bias injects majority carriers into the junction, neutralizing fixed edge ions and shrinking W. Reverse bias pulls majority carriers away, exposing more ions and widening W.",
    "wrongAssumption": "Confusing which bias narrows or widens the depletion layer.",
    "correctRule": "Forward bias: W shrinks; Reverse bias: W expands.",
    "trapScenario": "Question asking how depletion width changes when a diode is forward biased: it DECREASES."
  },
  {
    "id": "trap-28-19",
    "category": "Diode Characteristics",
    "severity": "high",
    "title": "Static Resistance V/I vs Dynamic Resistance dV/dI",
    "description": "Static resistance R_static = V_D / I_D is the secant line from the origin. Dynamic resistance r_d = dV_D / dI_D is the tangent slope representing AC resistance.",
    "wrongAssumption": "Using V/I to calculate the AC resistance of a forward-biased diode.",
    "correctRule": "For a diode at 10 mA: R_static ~ 70 Ohms, but dynamic resistance r_d ~ 2.6 Ohms (vastly smaller!).",
    "trapScenario": "Calculating small-signal AC gain using static resistance R_static instead of r_d."
  },
  {
    "id": "trap-28-20",
    "category": "Diode Characteristics",
    "severity": "high",
    "title": "Photodiode Reverse Bias Operation Principle",
    "description": "Photodiodes are operated under reverse bias because the fractional change in current (\\Delta I / I) upon illumination is orders of magnitude larger against a nanoampere dark current than against a milliampere forward current.",
    "wrongAssumption": "Thinking photodiodes are operated in forward bias to get more current.",
    "correctRule": "Photodiodes are strictly operated under REVERSE bias for high sensitivity and linear optical response.",
    "trapScenario": "Explaining why photodiodes are reverse biased in an IAT conceptual question."
  },
  {
    "id": "trap-28-21",
    "category": "Rectifiers",
    "severity": "high",
    "title": "Bridge Rectifier Has TWO Diode Drops in Series",
    "description": "In a bridge rectifier, current flows through two diodes in series during each half-cycle: V_{peak,out} = V_m - 2 V_\\gamma.",
    "wrongAssumption": "Subtracting only one diode drop (0.7 V) for a bridge rectifier.",
    "correctRule": "Bridge rectifier peak output is V_m - 1.4 V (for silicon). Centre-tapped peak output is V_m - 0.7 V.",
    "trapScenario": "Finding peak load voltage for a 10 V peak input bridge rectifier: it is 10 - 1.4 = 8.6 V, NOT 9.3 V."
  },
  {
    "id": "trap-28-22",
    "category": "Rectifiers",
    "severity": "high",
    "title": "RMS Output Voltage vs Average DC Voltage",
    "description": "V_{rms} measures total heating capability in a resistive load. V_{DC} is the pure time-average DC component.",
    "wrongAssumption": "Equating RMS output to DC output in rectifier calculations.",
    "correctRule": "For half-wave: V_{rms} = V_m/2 = 0.5 V_m while V_{DC} = V_m/\\pi = 0.318 V_m. Total load power is strictly V_{rms}^2 / R_L, NOT V_{DC}^2 / R_L!",
    "trapScenario": "Calculating total power dissipated in a load resistor using V_{DC} instead of V_{rms}."
  },
  {
    "id": "trap-28-23",
    "category": "Classification & Bands",
    "severity": "medium",
    "title": "Diamond vs Silicon: Same Lattice, Vastly Different Eg",
    "description": "Both Diamond and Silicon share the identical diamond-cubic crystal lattice with 4 valence electrons, but Diamond has smaller lattice spacing and tighter covalent bonds, giving Eg = 5.4 eV (insulator) vs Silicon Eg = 1.12 eV (semiconductor).",
    "wrongAssumption": "Assuming elements in the same periodic column with the same crystal structure must both be semiconductors.",
    "correctRule": "Carbon (diamond) is an insulator, Silicon and Germanium are semiconductors, and Tin (grey tin) is a semimetal.",
    "trapScenario": "Classifying diamond as a semiconductor because it has 4 valence electrons."
  },
  {
    "id": "trap-28-24",
    "category": "Intrinsic Statistics",
    "severity": "medium",
    "title": "Factor of 2 in Intrinsic Carrier Exponent",
    "description": "The formula for n_i is n_i = \\sqrt{N_C N_V} exp(-E_g / 2 k_B T). The factor of 2 arises because thermal excitation creates TWO carriers simultaneously (an electron and a hole).",
    "wrongAssumption": "Omitting the factor of 2 and writing exp(-E_g / k_B T).",
    "correctRule": "Thermal activation energy per carrier is E_g / 2. (The factor of 2 disappears only when squaring to get n_i^2).",
    "trapScenario": "Selecting the temperature slope on an Arrhenius plot of ln(n_i) vs 1/T: slope is -E_g / (2 k_B), NOT -E_g / k_B."
  },
  {
    "id": "trap-28-25",
    "category": "Extrinsic Carriers",
    "severity": "medium",
    "title": "Extrinsic Semiconductor Temperature Plateau",
    "description": "Over typical operating temperatures (100 K to 450 K), all dopant impurities are fully ionised, so majority carrier concentration is CONSTANT (n ~ N_D).",
    "wrongAssumption": "Believing majority carrier concentration continues to increase exponentially with temperature across all temperatures.",
    "correctRule": "Majority carrier density is flat/constant over the extrinsic plateau; only at high T (> 500 K) does intrinsic excitation take over.",
    "trapScenario": "Graph interpretation: flat region of carrier concentration versus temperature represents the extrinsic exhaustion/saturation zone."
  },
  {
    "id": "trap-28-26",
    "category": "p\u2013n Junction",
    "severity": "medium",
    "title": "Built-in Potential Decreases with Temperature",
    "description": "Although V_T = k_B T / e increases linearly with temperature, n_i^2 increases exponentially inside the logarithm, causing V_bi = V_T ln(N_A N_D / n_i^2) to DECREASE with rising temperature.",
    "wrongAssumption": "Assuming V_bi increases with temperature because V_T is proportional to T.",
    "correctRule": "V_bi decreases with temperature at a rate of approximately -1.5 to -2.0 mV/K in silicon.",
    "trapScenario": "Predicting the shift in diode forward turn-on voltage when temperature rises: it decreases by ~ 2 mV/degC."
  },
  {
    "id": "trap-28-27",
    "category": "Breakdown Mechanisms",
    "severity": "medium",
    "title": "Zener (< 6 V) vs Avalanche (> 6 V) Temperature Coefficients",
    "description": "Zener breakdown (tunneling) has a negative temperature coefficient; Avalanche breakdown (impact ionization) has a positive temperature coefficient.",
    "wrongAssumption": "Assuming all Zener diodes have positive or zero temperature coefficients.",
    "correctRule": "Below 6 V, breakdown voltage decreases with heat (negative TC); above 6 V, breakdown voltage increases with heat (positive TC).",
    "trapScenario": "Identifying temperature coefficient of an 8.2 V Zener diode: it is POSITIVE because avalanche breakdown dominates."
  },
  {
    "id": "trap-28-28",
    "category": "Rectifiers",
    "severity": "medium",
    "title": "Capacitor Filter Output Voltage Stays Near Vm",
    "description": "When a smoothing shunt capacitor filter is added to a rectifier, the output does NOT drop to zero; it charges to peak voltage V_m and discharges slightly between peaks.",
    "wrongAssumption": "Using unfiltered formulas V_{DC} = 2 V_m / \\pi for capacitor-filtered rectifiers.",
    "correctRule": "With a capacitor filter, average DC voltage is approximately V_m - V_r/2, which is significantly HIGHER than 2 V_m / \\pi.",
    "trapScenario": "Estimating DC voltage of a filtered 12 V RMS rectifier: it is ~ 12\\sqrt{2} ~ 17 V, NOT (2 x 17) / \\pi = 10.8 V."
  },
  {
    "id": "trap-28-29",
    "category": "Diode Characteristics",
    "severity": "critical",
    "title": "Series Resistance Causes Linear I-V at High Currents",
    "description": "At large forward currents (> 50 mA), ohmic resistance of the neutral bulk semiconductor and metal contacts creates an internal IR drop: V_terminal = V_junction + I_D * R_s.",
    "wrongAssumption": "Assuming the exponential curve I_D \\propto e^{V/\\eta V_T} continues indefinitely to hundreds of amperes.",
    "correctRule": "At high forward currents, the I-V curve straightens out into a linear resistor line with slope 1/R_s.",
    "trapScenario": "Predicting diode voltage at 5 A: it will exceed 1.0 V because of internal ohmic series resistance R_s."
  },
  {
    "id": "trap-28-30",
    "category": "Optoelectronic Diodes",
    "severity": "critical",
    "title": "LEDs Require Direct Band Gap Semiconductors",
    "description": "Light Emitting Diodes require direct band gap materials (e.g. GaAs, InP, GaN) where electron-hole recombination is radiative and conserves crystal momentum directly without phonon assistance.",
    "wrongAssumption": "Thinking silicon or germanium can be used to fabricate bright visible LEDs.",
    "correctRule": "Silicon and Germanium have indirect band gaps where recombination predominantly releases heat (phonons) rather than light. LEDs are made from compound semiconductors (III-V).",
    "trapScenario": "Question: 'Why is silicon not suitable for making light emitting diodes?' Answer: It is an indirect bandgap semiconductor."
  },
  {
    "id": "trap-28-31",
    "category": "Optoelectronic Diodes",
    "severity": "critical",
    "title": "Solar Cell Operates in the Fourth Quadrant Without External Bias",
    "description": "A solar cell generates electrical power and operates in the fourth quadrant of the I-V plane (V > 0, I < 0) delivering power to an external load without any external battery.",
    "wrongAssumption": "Assuming solar cells need an external power supply to operate like a photodiode.",
    "correctRule": "Solar cells are self-powered photovoltaic energy generators operating in the 4th quadrant.",
    "trapScenario": "Identifying the operating quadrant of a solar cell on an I-V diagram."
  },
  {
    "id": "trap-28-32",
    "category": "Diode Characteristics",
    "severity": "high",
    "title": "Zener Diode Regulates Under Reverse Breakdown ONLY",
    "description": "A Zener diode acts as a precision voltage regulator only when connected in REVERSE bias beyond its breakdown voltage V_Z. In forward bias, it acts merely like an ordinary forward-biased diode (~ 0.7 V).",
    "wrongAssumption": "Connecting a Zener diode in forward bias to regulate voltage at V_Z.",
    "correctRule": "Zener voltage regulation occurs strictly in the reverse breakdown region.",
    "trapScenario": "Circuit where a Zener diode is placed backward (forward biased): it clamps at 0.7 V instead of regulating at V_Z!"
  },
  {
    "id": "trap-28-33",
    "category": "Carrier Statistics",
    "severity": "high",
    "title": "Intrinsic Concentration n_i is Independent of Doping",
    "description": "Intrinsic carrier concentration n_i depends strictly on temperature T and material band gap E_g. Adding dopant impurities does NOT change n_i at a given temperature.",
    "wrongAssumption": "Believing n_i increases when donor dopants are added to the crystal.",
    "correctRule": "Doping changes n and p individually, but n_i is an invariant material constant at a fixed temperature.",
    "trapScenario": "An exam question asks for the percentage change in n_i after adding 10^{22} donors: it is ZERO percent."
  },
  {
    "id": "trap-28-34",
    "category": "Rectifiers",
    "severity": "high",
    "title": "Half-Wave Capacitor Filter PIV Doubles to 2 Vm",
    "description": "When a smoothing capacitor filter is added to a half-wave rectifier, the capacitor charges to +V_m. During the negative half-cycle, input swings to -V_m, subjecting the diode to a total peak inverse voltage of 2 V_m.",
    "wrongAssumption": "Assuming half-wave PIV is always V_m even with a filter capacitor.",
    "correctRule": "With a capacitor filter, half-wave diode PIV doubles to 2 V_m.",
    "trapScenario": "Selecting PIV rating for a capacitor-filtered half-wave rectifier diode: it must be at least 2 V_m."
  },
  {
    "id": "trap-28-35",
    "category": "Rectifiers",
    "severity": "high",
    "title": "Transformer Core Saturation in Half-Wave Rectifiers",
    "description": "In a half-wave rectifier, secondary current flows in unidirectional pulses during one half-cycle only, establishing a net DC magnetic flux that can saturate the transformer iron core.",
    "wrongAssumption": "Assuming transformers operate equally well with half-wave and full-wave loads.",
    "correctRule": "Full-wave rectifiers avoid core saturation because alternating half-cycle currents produce opposing magnetic fluxes.",
    "trapScenario": "Explaining why half-wave rectifiers are not used in high-power mains transformers."
  },
  {
    "id": "trap-28-36",
    "category": "Diode Characteristics",
    "severity": "high",
    "title": "Reverse Saturation Current Scales as n_i^2, NOT n_i",
    "description": "Reverse saturation current I_s is proportional to minority carrier density, which scales as n_i^2: I_s \\propto n_i^2 \\propto e^{-E_g / k_B T}.",
    "wrongAssumption": "Thinking I_s is proportional to n_i with activation energy E_g / (2 k_B T).",
    "correctRule": "I_s has activation energy E_g, making it twice as temperature-sensitive as n_i (doubling every ~ 7 degC).",
    "trapScenario": "Finding the temperature activation slope of reverse leakage current I_s: slope is -E_g / k_B."
  },
  {
    "id": "trap-28-37",
    "category": "p\u2013n Junction",
    "severity": "high",
    "title": "Varactor Diode Operates Exclusively Under Reverse Bias",
    "description": "A varactor (tuning) diode utilizes the voltage-variable depletion layer capacitance C_j \\propto 1/\\sqrt{V_{bi} + V_R} and must be kept in reverse bias to prevent conduction.",
    "wrongAssumption": "Using a varactor diode in forward bias where diffusion capacitance overwhelms the junction capacitance.",
    "correctRule": "Varactor diodes must remain strictly reverse biased to function as voltage-controlled capacitors.",
    "trapScenario": "Question on the polarity of bias voltage applied to an FM tuner varactor diode: it is reverse biased."
  },
  {
    "id": "trap-28-38",
    "category": "Classification & Bands",
    "severity": "high",
    "title": "Hall Effect Sign Identifies Majority Carrier Type",
    "description": "When a current-carrying semiconductor is placed in a perpendicular magnetic field, Lorentz force deflects carriers to one side, developing a Hall voltage V_H whose sign reveals whether majority carriers are electrons (negative V_H) or holes (positive V_H).",
    "wrongAssumption": "Believing Hall voltage has the same sign for both n-type and p-type materials.",
    "correctRule": "Hall coefficient R_H is negative for n-type (electrons) and positive for p-type (holes).",
    "trapScenario": "Determining whether an unknown semiconductor sample is n-type or p-type using the sign of the Hall voltage."
  },
  {
    "id": "trap-28-39",
    "category": "Carrier Transport",
    "severity": "medium",
    "title": "Diffusion and Drift in Same Direction for Holes vs Electrons",
    "description": "In an electric field along +x, holes drift along +x and electrons drift along -x, but BOTH produce conventional electrical current along +x.",
    "wrongAssumption": "Thinking electron and hole drift currents subtract.",
    "correctRule": "Electrons carry negative charge and drift backward, so (-e) * (-v) = +e*v: their current ADDS to hole current.",
    "trapScenario": "Total conductivity formula: sigma = e(n mu_n + p mu_p), always added."
  },
  {
    "id": "trap-28-40",
    "category": "Diode Models",
    "severity": "medium",
    "title": "Recombination Lifetime Limits Switching Speed",
    "description": "When a forward-biased diode is switched to reverse bias, stored minority carriers in the neutral regions must be swept out or recombine, delaying turn-off by reverse recovery time t_rr.",
    "wrongAssumption": "Assuming a p-n diode switches off instantaneously when voltage reverses.",
    "correctRule": "A real p-n diode continues conducting in the reverse direction for a brief interval t_rr before turning off.",
    "trapScenario": "Explaining why 1N4007 diodes fail to rectify high-frequency 100 kHz signals in switching power supplies."
  },
  {
    "id": "trap-28-41",
    "category": "Energy Band Theory",
    "severity": "medium",
    "title": "Nondegenerate Assumption Bounds",
    "description": "The mass-action law n*p = n_i^2 and Boltzmann statistics require the Fermi level to remain at least 3 k_B T (~ 0.078 eV) away from the band edges.",
    "wrongAssumption": "Applying n*p = n_i^2 to degenerate semiconductors (doping > 10^{25} m^{-3}).",
    "correctRule": "In degenerate semiconductors, Fermi-Dirac integral statistics must be used.",
    "trapScenario": "Validity check on mass-action law at extreme doping levels."
  },
  {
    "id": "trap-28-42",
    "category": "Diode Parameters",
    "severity": "medium",
    "title": "Dynamic Resistance Decreases as Forward Current Increases",
    "description": "Dynamic AC resistance r_d = \\eta V_T / I_D is inversely proportional to current: at 1 mA, r_d ~ 26 Ohms; at 10 mA, r_d ~ 2.6 Ohms; at 100 mA, r_d ~ 0.26 Ohms.",
    "wrongAssumption": "Assuming diode dynamic resistance is constant like a resistor.",
    "correctRule": "Higher forward DC bias current dramatically lowers the incremental AC dynamic resistance.",
    "trapScenario": "Calculating dynamic resistance when diode forward current is increased from 2 mA to 20 mA: r_d drops by factor of 10."
  },
  {
    "id": "trap-28-43",
    "category": "Rectifiers",
    "severity": "medium",
    "title": "Pulsating DC is NOT Pure DC",
    "description": "The output of an unfiltered rectifier is unidirectional but pulsates periodically from zero to peak. It contains both a DC average component and strong AC harmonic ripple.",
    "wrongAssumption": "Assuming a rectifier directly delivers steady, battery-like DC voltage without filtering.",
    "correctRule": "Rectification converts bidirectional AC into unidirectional pulsating DC; a filter capacitor is needed to produce smooth constant DC.",
    "trapScenario": "Describing the output waveform of a simple diode and resistor circuit connected to AC mains."
  },
  {
    "id": "trap-28-44",
    "category": "p\u2013n Junction",
    "severity": "medium",
    "title": "Depletion Layer Charge is Immobile in the Lattice",
    "description": "The positive donor ions (+e) and negative acceptor ions (-e) in the depletion layer are bonded into the silicon crystal lattice and CANNOT move or conduct current.",
    "wrongAssumption": "Thinking the ions in the depletion layer can drift under an external electric field.",
    "correctRule": "Fixed lattice ions do not move; only free electrons and holes are mobile charge carriers.",
    "trapScenario": "A question on which charges move when bias is applied to a p-n junction: only mobile carriers move."
  },
  {
    "id": "trap-28-45",
    "category": "Extrinsic Doping",
    "severity": "medium",
    "title": "Complete Ionization Regime at Room Temperature",
    "description": "Because donor and acceptor ionization energies in silicon are ~ 0.045 eV, which is comparable to k_B T ~ 0.026 eV, virtually 100% of dopants are ionised at 300 K.",
    "wrongAssumption": "Assuming only a tiny fraction of dopants are ionised at room temperature.",
    "correctRule": "At 300 K, N_D^+ ~ N_D and N_A^- ~ N_A (extrinsic exhaustion/saturation regime).",
    "trapScenario": "Confirming the assumption n ~ N_D in room-temperature silicon problems."
  },
  {
    "id": "trap-28-46",
    "category": "Classification & Bands",
    "severity": "medium",
    "title": "Gallium Arsenide (GaAs) Higher Electron Mobility",
    "description": "GaAs is a direct band gap semiconductor with Eg ~ 1.42 eV and electron mobility mu_n ~ 8500 cm^2/(Vs), which is more than 6 times higher than silicon.",
    "wrongAssumption": "Assuming silicon has the highest electron mobility among common semiconductors.",
    "correctRule": "Compound semiconductors like GaAs and InP have much higher electron mobilities, making them preferred for ultra-high-frequency radar and satellite communications.",
    "trapScenario": "Explaining why GaAs is preferred for microwave and optoelectronic applications."
  },
  {
    "id": "trap-28-47",
    "category": "Rectifiers",
    "severity": "medium",
    "title": "Bridge Rectifier Has Lowest Transformer Utilization Factor Cost",
    "description": "The bridge rectifier has the highest transformer utilization factor (TUF = 0.812) among all rectifiers, requiring the smallest transformer core for a given DC power output.",
    "wrongAssumption": "Assuming centre-tapped rectifiers use transformers more efficiently.",
    "correctRule": "Bridge rectifiers utilize both secondary half-cycles across the entire winding, giving TUF = 0.812 vs 0.672 for centre-tapped.",
    "trapScenario": "Choosing the best rectifier circuit for an efficient, compact power adapter."
  },
  {
    "id": "trap-28-48",
    "category": "Diode Characteristics",
    "severity": "medium",
    "title": "Diode Reverse Breakdown is Non-Destructive if Current is Limited",
    "description": "Reverse breakdown in a diode does NOT inherently damage the crystal. Damage occurs ONLY if excessive current causes internal overheating exceeding P_max = V_D * I_D.",
    "wrongAssumption": "Believing any diode that enters reverse breakdown is permanently burned out.",
    "correctRule": "Reverse breakdown is completely reversible and safe as long as an external resistor limits power dissipation below P_rated.",
    "trapScenario": "Analyzing Zener diode voltage regulation circuits where the diode operates continuously in reverse breakdown."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A: Conductivity from Resistivity",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "\\rho = 2\\ \\Omega\\cdot\\text{m}",
    "formula": "\\sigma = \\frac{1}{\\rho}",
    "calculation": "\\sigma = \\frac{1}{2\\ \\Omega\\cdot\\text{m}} = 0.5\\text{ S/m}",
    "result": "0.5 S/m",
    "unit": "\\pm 0.001 S/m",
    "keyTakeaway": "Status: PASSED | Verified reciprocal relationship: \\sigma = 1/\\rho"
  },
  {
    "id": "test-b",
    "title": "Test B: Resistivity from Resistance and Geometry",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "R = 10\\ \\Omega, L = 2\\text{ m}, A = 0.01\\text{ m}^2",
    "formula": "\\rho = R \\frac{A}{L}",
    "calculation": "\\rho = 10 \\times \\frac{0.01}{2} = 0.05\\ \\Omega\\cdot\\text{m}",
    "result": "0.05 \\Omega.m",
    "unit": "\\pm 0.001 \\Omega.m",
    "keyTakeaway": "Status: PASSED | Verified geometry formula \\rho = R A / L"
  },
  {
    "id": "test-c",
    "title": "Test C: Current Density",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "I = 2\\text{ A}, A = 0.01\\text{ m}^2",
    "formula": "J = \\frac{I}{A}",
    "calculation": "J = \\frac{2\\text{ A}}{0.01\\text{ m}^2} = 200\\text{ A/m}^2",
    "result": "200 A/m^2",
    "unit": "\\pm 0.1 A/m^2",
    "keyTakeaway": "Status: PASSED | Verified uniform current density: J = I / A"
  },
  {
    "id": "test-d",
    "title": "Test D: Intrinsic Carrier Equality",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "n_i = 10^{16}\\text{ m}^{-3}",
    "formula": "n = p = n_i",
    "calculation": "n = 10^{16}\\text{ m}^{-3}, \\quad p = 10^{16}\\text{ m}^{-3}",
    "result": "n = p = 10^16 m^-3",
    "unit": "Exact equality",
    "keyTakeaway": "Status: PASSED | Verified intrinsic carrier balance n = p = n_i"
  },
  {
    "id": "test-e",
    "title": "Test E: Intrinsic Semiconductor Conductivity",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "n_i = 10^{16}\\text{ m}^{-3}, \\mu_n = 0.135\\text{ m}^2/(\\text{Vs}), \\mu_p = 0.048\\text{ m}^2/(\\text{Vs}), e = 1.60218 \\times 10^{-19}\\text{ C}",
    "formula": "\\sigma_i = e n_i (\\mu_n + \\mu_p)",
    "calculation": "\\sigma_i = (1.60218 \\times 10^{-19}) \\times 10^{16} \\times (0.135 + 0.048) = 1.60218 \\times 10^{-3} \\times 0.183 \\approx 2.9320 \\times 10^{-4}\\text{ S/m}",
    "result": "2.932 x 10^-4 S/m",
    "unit": "\\pm 0.005 x 10^-4 S/m",
    "keyTakeaway": "Status: PASSED | Verified intrinsic conductivity formula"
  },
  {
    "id": "test-f",
    "title": "Test F: Intrinsic Semiconductor Resistivity",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "\\sigma_i = 2.9320 \\times 10^{-4}\\text{ S/m}",
    "formula": "\\rho_i = \\frac{1}{\\sigma_i}",
    "calculation": "\\rho_i = \\frac{1}{2.9320 \\times 10^{-4}} \\approx 3410.66\\ \\Omega\\cdot\\text{m}",
    "result": "3410.7 \\Omega.m",
    "unit": "\\pm 1.0 \\Omega.m",
    "keyTakeaway": "Status: PASSED | Verified intrinsic resistivity inversion"
  },
  {
    "id": "test-g",
    "title": "Test G: Electron Drift Direction",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "\\vec{E} = +E_0 \\hat{i} \\text{ (along }+x\\text{)}",
    "formula": "\\vec{v}_{dn} = -\\mu_n \\vec{E}",
    "calculation": "\\vec{v}_{dn} = -\\mu_n (E_0 \\hat{i}) = -(\\mu_n E_0) \\hat{i} \\text{ (along }-x\\text{)}",
    "result": "Drift along -x (opposite to E)",
    "unit": "Vector sign verified",
    "keyTakeaway": "Status: PASSED | Electrons drift opposite to electric field vector"
  },
  {
    "id": "test-h",
    "title": "Test H: Hole Drift Direction",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "\\vec{E} = +E_0 \\hat{i} \\text{ (along }+x\\text{)}",
    "formula": "\\vec{v}_{dp} = +\\mu_p \\vec{E}",
    "calculation": "\\vec{v}_{dp} = +\\mu_p (E_0 \\hat{i}) = +(\\mu_p E_0) \\hat{i} \\text{ (along }+x\\text{)}",
    "result": "Drift along +x (along E)",
    "unit": "Vector sign verified",
    "keyTakeaway": "Status: PASSED | Holes drift along the applied electric field"
  },
  {
    "id": "test-i",
    "title": "Test I: n-Type Majority Carrier Identification",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "N_D \\gg n_i, N_A = 0",
    "formula": "n \\approx N_D \\gg p = n_i^2 / N_D",
    "calculation": "n \\gg p \\implies \\text{Electrons are majority carriers, holes are minority carriers}",
    "result": "Electrons = Majority, Holes = Minority",
    "unit": "Doping rule verified",
    "keyTakeaway": "Status: PASSED | Pentavalent donor doping yields n-type semiconductor"
  },
  {
    "id": "test-j",
    "title": "Test J: p-Type Majority Carrier Identification",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "N_A \\gg n_i, N_D = 0",
    "formula": "p \\approx N_A \\gg n = n_i^2 / N_A",
    "calculation": "p \\gg n \\implies \\text{Holes are majority carriers, electrons are minority carriers}",
    "result": "Holes = Majority, Electrons = Minority",
    "unit": "Doping rule verified",
    "keyTakeaway": "Status: PASSED | Trivalent acceptor doping yields p-type semiconductor"
  },
  {
    "id": "test-k",
    "title": "Test K: Minority Hole Concentration in n-Type Semiconductor",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "n_i = 10^{16}\\text{ m}^{-3}, n = 10^{21}\\text{ m}^{-3}",
    "formula": "p = \\frac{n_i^2}{n}",
    "calculation": "p = \\frac{(10^{16})^2}{10^{21}} = \\frac{10^{32}}{10^{21}} = 10^{11}\\text{ m}^{-3}",
    "result": "1.0 x 10^11 m^-3",
    "unit": "Exact power",
    "keyTakeaway": "Status: PASSED | Mass-action law minority suppression verified"
  },
  {
    "id": "test-l",
    "title": "Test L: Minority Electron Concentration in p-Type Semiconductor",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "n_i = 10^{16}\\text{ m}^{-3}, p = 2 \\times 10^{21}\\text{ m}^{-3}",
    "formula": "n = \\frac{n_i^2}{p}",
    "calculation": "n = \\frac{10^{32}}{2 \\times 10^{21}} = 0.5 \\times 10^{11} = 5 \\times 10^{10}\\text{ m}^{-3}",
    "result": "5.0 x 10^10 m^-3",
    "unit": "Exact value",
    "keyTakeaway": "Status: PASSED | Verified minority electron calculation"
  },
  {
    "id": "test-m",
    "title": "Test M: n-Type Conductivity Approximation",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "N_D = 10^{21}\\text{ m}^{-3}, \\mu_n = 0.135\\text{ m}^2/(\\text{Vs}), e = 1.60218 \\times 10^{-19}\\text{ C}",
    "formula": "\\sigma_n \\approx e N_D \\mu_n",
    "calculation": "\\sigma_n = 1.60218 \\times 10^{-19} \\times 10^{21} \\times 0.135 = 160.218 \\times 0.135 \\approx 21.6294\\text{ S/m}",
    "result": "21.629 S/m",
    "unit": "\\pm 0.01 S/m",
    "keyTakeaway": "Status: PASSED | Verified extrinsic n-type conductivity formula"
  },
  {
    "id": "test-n",
    "title": "Test N: p-Type Conductivity Approximation",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "N_A = 2 \\times 10^{21}\\text{ m}^{-3}, \\mu_p = 0.048\\text{ m}^2/(\\text{Vs}), e = 1.60218 \\times 10^{-19}\\text{ C}",
    "formula": "\\sigma_p \\approx e N_A \\mu_p",
    "calculation": "\\sigma_p = 1.60218 \\times 10^{-19} \\times (2 \\times 10^{21}) \\times 0.048 = 320.436 \\times 0.048 \\approx 15.3809\\text{ S/m}",
    "result": "15.381 S/m",
    "unit": "\\pm 0.01 S/m",
    "keyTakeaway": "Status: PASSED | Verified extrinsic p-type conductivity formula"
  },
  {
    "id": "test-o",
    "title": "Test O: Thermal Voltage at 300 K",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "T = 300\\text{ K}, k_B = 1.380649 \\times 10^{-23}\\text{ J/K}, e = 1.6021766 \\times 10^{-19}\\text{ C}",
    "formula": "V_T = \\frac{k_B T}{e}",
    "calculation": "V_T = \\frac{1.380649 \\times 10^{-23} \\times 300}{1.6021766 \\times 10^{-19}} = \\frac{4.141947 \\times 10^{-21}}{1.6021766 \\times 10^{-19}} \\approx 0.0258520\\text{ V} = 25.852\\text{ mV}",
    "result": "0.02585 V (25.85 mV)",
    "unit": "\\pm 0.00005 V",
    "keyTakeaway": "Status: PASSED | Verified universal thermal voltage constant V_T"
  },
  {
    "id": "test-p",
    "title": "Test P: Ideal Built-in Junction Voltage",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "N_A = N_D = 10^{22}\\text{ m}^{-3}, n_i = 10^{16}\\text{ m}^{-3}, T = 300\\text{ K} (V_T = 0.025852\\text{ V})",
    "formula": "V_{\\text{bi}} = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)",
    "calculation": "\\frac{N_A N_D}{n_i^2} = \\frac{10^{44}}{10^{32}} = 10^{12} \\implies \\ln(10^{12}) = 12 \\ln(10) \\approx 27.63102 \\implies V_{\\text{bi}} = 0.025852 \\times 27.63102 \\approx 0.714317\\text{ V}",
    "result": "0.7143 V",
    "unit": "\\pm 0.001 V",
    "keyTakeaway": "Status: PASSED | Verified built-in potential barrier derivation"
  },
  {
    "id": "test-q",
    "title": "Test Q: Equilibrium Net Junction Current",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Unbiased junction at thermal equilibrium (V_D = 0)",
    "formula": "I_{\\text{net}} = I_{\\text{diffusion}} + I_{\\text{drift}} = 0",
    "calculation": "I_{\\text{diffusion}} = +I_s, \\quad I_{\\text{drift}} = -I_s \\implies I_{\\text{net}} = 0\\text{ A}",
    "result": "0 A (Strict zero)",
    "unit": "Detailed balance verified",
    "keyTakeaway": "Status: PASSED | Drift and diffusion cancel exactly at thermal equilibrium"
  },
  {
    "id": "test-r",
    "title": "Test R: Depletion Region Electric Field Direction",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "+N_D^+ \\text{ on depleted n-side}, -N_A^- \\text{ on depleted p-side}",
    "formula": "\\vec{E} \\text{ points from positive source charge to negative charge}",
    "calculation": "\\vec{E} \\text{ points strictly from n-side to p-side inside the depletion layer}",
    "result": "Points from n to p",
    "unit": "Field direction verified",
    "keyTakeaway": "Status: PASSED | Built-in field points from n to p, opposing diffusion"
  },
  {
    "id": "test-s",
    "title": "Test S: Forward-Bias Polarity Verification",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Anode (p-side) connected to (+) terminal, Cathode (n-side) connected to (-) terminal",
    "formula": "V_D = V_A - V_K > 0",
    "calculation": "V_A > V_K \\implies \\text{Forward biased (barrier reduced, majority carriers conduct)}",
    "result": "Forward Biased",
    "unit": "Polarity verified",
    "keyTakeaway": "Status: PASSED | Forward bias confirmed"
  },
  {
    "id": "test-t",
    "title": "Test T: Reverse-Bias Polarity Verification",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Anode (p-side) connected to (-) terminal, Cathode (n-side) connected to (+) terminal",
    "formula": "V_D = V_A - V_K < 0",
    "calculation": "V_A < V_K \\implies \\text{Reverse biased (barrier increased, depletion layer widens)}",
    "result": "Reverse Biased",
    "unit": "Polarity verified",
    "keyTakeaway": "Status: PASSED | Reverse bias confirmed"
  },
  {
    "id": "test-u",
    "title": "Test U: Ideal Diode Forward Conduction",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Forward-biased ideal diode in series with 10 V source and 1 k\\Omega resistor",
    "formula": "V_D = 0\\text{ V}, \\quad I = \\frac{V_{\\text{source}}}{R}",
    "calculation": "V_D = 0\\text{ V} \\implies I = \\frac{10\\text{ V}}{1000\\ \\Omega} = 10\\text{ mA}",
    "result": "V_D = 0 V, I = 10 mA",
    "unit": "Ideal model verified",
    "keyTakeaway": "Status: PASSED | Ideal diode conducts with zero forward voltage drop"
  },
  {
    "id": "test-v",
    "title": "Test V: Ideal Diode Reverse Blocking",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Reverse-biased ideal diode with -10 V applied across terminals",
    "formula": "I_D = 0\\text{ A} \\; (\\text{Open switch})",
    "calculation": "I_D = 0\\text{ A}, \\quad V_{\\text{diode}} = -10\\text{ V}",
    "result": "I_D = 0 A",
    "unit": "Zero leakage",
    "keyTakeaway": "Status: PASSED | Ideal diode blocks reverse current completely"
  },
  {
    "id": "test-w",
    "title": "Test W: Shockley Forward Diode Current",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "I_s = 1\\text{ nA}, V_D = 0.6\\text{ V}, \\eta = 2, T = 300\\text{ K} (V_T = 0.025852\\text{ V})",
    "formula": "I_D = I_s \\left[\\exp\\left(\\frac{V_D}{\\eta V_T}\\right) - 1\\right]",
    "calculation": "\\frac{V_D}{\\eta V_T} = \\frac{0.6}{2 \\times 0.025852} = \\frac{0.6}{0.051704} \\approx 11.6045 \\implies e^{11.6045} \\approx 109592 \\implies I_D = 10^{-9} \\times (109592 - 1) \\approx 0.109591\\text{ mA}",
    "result": "0.1096 mA",
    "unit": "\\pm 0.001 mA",
    "keyTakeaway": "Status: PASSED | Verified Shockley forward current calculation"
  },
  {
    "id": "test-x",
    "title": "Test X: Reverse Shockley Current",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "I_s = 1\\text{ nA}, V_D = -0.2\\text{ V}, \\eta = 2, T = 300\\text{ K}",
    "formula": "I_D = I_s \\left[\\exp\\left(\\frac{V_D}{\\eta V_T}\\right) - 1\\right]",
    "calculation": "\\frac{-0.2}{0.051704} \\approx -3.8682 \\implies e^{-3.8682} \\approx 0.020897 \\implies I_D = 1\\text{ nA} \\times (0.020897 - 1) \\approx -0.979103\\text{ nA}",
    "result": "-0.9791 nA",
    "unit": "\\pm 0.001 nA",
    "keyTakeaway": "Status: PASSED | Reverse current approaches -I_s = -1 nA"
  },
  {
    "id": "test-y",
    "title": "Test Y: Static Diode Resistance",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_D = 0.7\\text{ V}, I_D = 10\\text{ mA} = 0.010\\text{ A}",
    "formula": "R_{\\text{static}} = \\frac{V_D}{I_D}",
    "calculation": "R_{\\text{static}} = \\frac{0.7\\text{ V}}{0.010\\text{ A}} = 70\\ \\Omega",
    "result": "70.0 \\Omega",
    "unit": "\\pm 0.1 \\Omega",
    "keyTakeaway": "Status: PASSED | Verified static DC resistance R_static = V/I"
  },
  {
    "id": "test-z",
    "title": "Test Z: Dynamic Diode Resistance",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "T = 300\\text{ K}, \\eta = 1, I_D = 10\\text{ mA} = 0.010\\text{ A} \\gg I_s",
    "formula": "r_d = \\frac{\\eta V_T}{I_D}",
    "calculation": "r_d = \\frac{1 \\times 0.025852\\text{ V}}{0.010\\text{ A}} \\approx 2.5852\\ \\Omega",
    "result": "2.585 \\Omega",
    "unit": "\\pm 0.005 \\Omega",
    "keyTakeaway": "Status: PASSED | Verified dynamic AC resistance r_d = eta*V_T / I_D"
  },
  {
    "id": "test-aa",
    "title": "Test AA: Sinusoidal Input Peak from RMS",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_{\\text{rms,in}} = 12\\text{ V}",
    "formula": "V_m = \\sqrt{2} V_{\\text{rms,in}}",
    "calculation": "V_m = \\sqrt{2} \\times 12 \\approx 1.41421 \\times 12 \\approx 16.9706\\text{ V}",
    "result": "16.97 V",
    "unit": "\\pm 0.01 V",
    "keyTakeaway": "Status: PASSED | Peak voltage is \\sqrt{2} times RMS voltage"
  },
  {
    "id": "test-ab",
    "title": "Test AB: Half-Wave Average DC Output Voltage",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}, \\text{Ideal diode, resistive load}",
    "formula": "V_{\\text{DC}} = \\frac{V_m}{\\pi}",
    "calculation": "V_{\\text{DC}} = \\frac{10}{\\pi} \\approx 3.18310\\text{ V}",
    "result": "3.183 V",
    "unit": "\\pm 0.001 V",
    "keyTakeaway": "Status: PASSED | Half-wave average output equals V_m / \\pi"
  },
  {
    "id": "test-ac",
    "title": "Test AC: Half-Wave RMS Output Voltage",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}",
    "formula": "V_{\\text{rms,out}} = \\frac{V_m}{2}",
    "calculation": "V_{\\text{rms,out}} = \\frac{10}{2} = 5.0\\text{ V}",
    "result": "5.000 V",
    "unit": "Exact value",
    "keyTakeaway": "Status: PASSED | Half-wave RMS output equals V_m / 2"
  },
  {
    "id": "test-ad",
    "title": "Test AD: Half-Wave Load Currents",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}, R_L = 1000\\ \\Omega",
    "formula": "I_{\\text{DC}} = \\frac{V_m}{\\pi R_L}, \\quad I_{\\text{rms}} = \\frac{V_m}{2 R_L}",
    "calculation": "I_{\\text{DC}} = \\frac{10}{\\pi \\times 1000} \\approx 3.18310\\text{ mA}, \\quad I_{\\text{rms}} = \\frac{10}{2000} = 5.000\\text{ mA}",
    "result": "I_DC = 3.183 mA, I_rms = 5.0 mA",
    "unit": "\\pm 0.001 mA",
    "keyTakeaway": "Status: PASSED | Verified half-wave DC and RMS current calculations"
  },
  {
    "id": "test-ae",
    "title": "Test AE: Half-Wave Output Pulse Frequency",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "f_{\\text{in}} = 50\\text{ Hz}",
    "formula": "f_r = f_{\\text{in}}",
    "calculation": "f_r = 50\\text{ Hz}",
    "result": "50 Hz",
    "unit": "Exact equality",
    "keyTakeaway": "Status: PASSED | Half-wave ripple frequency equals input line frequency"
  },
  {
    "id": "test-af",
    "title": "Test AF: Full-Wave Average DC Output Voltage",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}, \\text{Ideal full-wave circuit}",
    "formula": "V_{\\text{DC}} = \\frac{2 V_m}{\\pi}",
    "calculation": "V_{\\text{DC}} = \\frac{2 \\times 10}{\\pi} = \\frac{20}{\\pi} \\approx 6.36620\\text{ V}",
    "result": "6.366 V",
    "unit": "\\pm 0.001 V",
    "keyTakeaway": "Status: PASSED | Full-wave average output equals 2 V_m / \\pi"
  },
  {
    "id": "test-ag",
    "title": "Test AG: Full-Wave RMS Output Voltage",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}",
    "formula": "V_{\\text{rms,out}} = \\frac{V_m}{\\sqrt{2}}",
    "calculation": "V_{\\text{rms,out}} = \\frac{10}{\\sqrt{2}} \\approx 7.07107\\text{ V}",
    "result": "7.071 V",
    "unit": "\\pm 0.001 V",
    "keyTakeaway": "Status: PASSED | Full-wave RMS output equals V_m / \\sqrt{2}"
  },
  {
    "id": "test-ah",
    "title": "Test AH: Full-Wave Load Currents",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}, R_L = 1000\\ \\Omega",
    "formula": "I_{\\text{DC}} = \\frac{2 V_m}{\\pi R_L}, \\quad I_{\\text{rms}} = \\frac{V_m}{\\sqrt{2} R_L}",
    "calculation": "I_{\\text{DC}} = \\frac{20}{1000\\pi} \\approx 6.36620\\text{ mA}, \\quad I_{\\text{rms}} = \\frac{10}{1000\\sqrt{2}} \\approx 7.07107\\text{ mA}",
    "result": "I_DC = 6.366 mA, I_rms = 7.071 mA",
    "unit": "\\pm 0.001 mA",
    "keyTakeaway": "Status: PASSED | Verified full-wave DC and RMS current calculations"
  },
  {
    "id": "test-ai",
    "title": "Test AI: Full-Wave Output Pulse Frequency",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "f_{\\text{in}} = 50\\text{ Hz}",
    "formula": "f_r = 2 f_{\\text{in}}",
    "calculation": "f_r = 2 \\times 50\\text{ Hz} = 100\\text{ Hz}",
    "result": "100 Hz",
    "unit": "Exact doubling",
    "keyTakeaway": "Status: PASSED | Full-wave ripple frequency doubles the input line frequency"
  },
  {
    "id": "test-aj",
    "title": "Test AJ: Half-Wave Ripple Factor",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_{\\text{rms}} = V_m/2, V_{\\text{DC}} = V_m/\\pi",
    "formula": "\\gamma_r = \\sqrt{\\frac{\\pi^2}{4} - 1}",
    "calculation": "\\frac{\\pi^2}{4} \\approx 2.467401 \\implies \\gamma_r = \\sqrt{2.467401 - 1} = \\sqrt{1.467401} \\approx 1.21136",
    "result": "1.211",
    "unit": "\\pm 0.001",
    "keyTakeaway": "Status: PASSED | Half-wave ripple factor verified at 1.211"
  },
  {
    "id": "test-ak",
    "title": "Test AK: Full-Wave Ripple Factor",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_{\\text{rms}} = V_m/\\sqrt{2}, V_{\\text{DC}} = 2V_m/\\pi",
    "formula": "\\gamma_r = \\sqrt{\\frac{\\pi^2}{8} - 1}",
    "calculation": "\\frac{\\pi^2}{8} \\approx 1.233701 \\implies \\gamma_r = \\sqrt{1.233701 - 1} = \\sqrt{0.233701} \\approx 0.483426",
    "result": "0.483",
    "unit": "\\pm 0.001",
    "keyTakeaway": "Status: PASSED | Full-wave ripple factor verified at 0.483"
  },
  {
    "id": "test-al",
    "title": "Test AL: Half-Wave Maximum Theoretical Efficiency",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "I_{\\text{DC}} = I_m/\\pi, I_{\\text{rms}} = I_m/2",
    "formula": "\\eta_{\\text{rect}} = \\frac{I_{\\text{DC}}^2}{I_{\\text{rms}}^2} = \\frac{4}{\\pi^2}",
    "calculation": "\\eta = \\frac{4}{\\pi^2} = \\frac{4}{9.869604} \\approx 0.405285 = 40.5285\\%",
    "result": "40.53%",
    "unit": "\\pm 0.01%",
    "keyTakeaway": "Status: PASSED | Half-wave maximum efficiency verified at 40.53%"
  },
  {
    "id": "test-am",
    "title": "Test AM: Full-Wave Maximum Theoretical Efficiency",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "I_{\\text{DC}} = 2I_m/\\pi, I_{\\text{rms}} = I_m/\\sqrt{2}",
    "formula": "\\eta_{\\text{rect}} = \\frac{I_{\\text{DC}}^2}{I_{\\text{rms}}^2} = \\frac{8}{\\pi^2}",
    "calculation": "\\eta = \\frac{8}{\\pi^2} = \\frac{8}{9.869604} \\approx 0.810569 = 81.0569\\%",
    "result": "81.06%",
    "unit": "\\pm 0.01%",
    "keyTakeaway": "Status: PASSED | Full-wave maximum efficiency verified at 81.06%"
  },
  {
    "id": "test-an",
    "title": "Test AN: Half-Wave Peak Inverse Voltage (PIV)",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "10 V peak sinusoidal input, unfiltered ideal circuit",
    "formula": "\\text{PIV} = V_m",
    "calculation": "\\text{PIV} = 10\\text{ V}",
    "result": "10 V",
    "unit": "Exact peak",
    "keyTakeaway": "Status: PASSED | Half-wave PIV equals V_m"
  },
  {
    "id": "test-ao",
    "title": "Test AO: Centre-Tapped Full-Wave PIV",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "10 V peak per half-secondary winding",
    "formula": "\\text{PIV} = 2 V_m",
    "calculation": "\\text{PIV} = 2 \\times 10 = 20\\text{ V}",
    "result": "20 V",
    "unit": "Exact doubling",
    "keyTakeaway": "Status: PASSED | Centre-tapped PIV equals 2 V_m"
  },
  {
    "id": "test-ap",
    "title": "Test AP: Bridge Rectifier PIV",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "10 V peak across full bridge input",
    "formula": "\\text{PIV} = V_m",
    "calculation": "\\text{PIV} = 10\\text{ V}",
    "result": "10 V",
    "unit": "Exact peak",
    "keyTakeaway": "Status: PASSED | Bridge rectifier PIV equals V_m"
  },
  {
    "id": "test-aq",
    "title": "Test AQ: Full-Wave Conducting Diode Count",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Standard full-wave topologies",
    "formula": "\\text{Centre-Tap: 1 diode per half-cycle; Bridge: 2 diodes in series per half-cycle}",
    "calculation": "\\text{Centre-Tap} = 1, \\quad \\text{Bridge} = 2",
    "result": "1 diode (CT) / 2 diodes (Bridge)",
    "unit": "Count verified",
    "keyTakeaway": "Status: PASSED | Conduction paths verified"
  },
  {
    "id": "test-ar",
    "title": "Test AR: Full-Wave Load Current Direction",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Full-wave rectifier operating over full input cycle",
    "formula": "\\text{Current enters same terminal of } R_L \\text{ in both positive and negative half-cycles}",
    "calculation": "I_{L}(t) \\ge 0 \\text{ for all } t \\implies \\text{Unidirectional DC}",
    "result": "Same direction in both half-cycles",
    "unit": "Direction verified",
    "keyTakeaway": "Status: PASSED | Load current direction is strictly unidirectional"
  },
  {
    "id": "test-as",
    "title": "Test AS: Negative Half-Cycle Output in Half-Wave Rectifier",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "Positive-output half-wave rectifier, negative input half-cycle",
    "formula": "v_o(t) = 0 \\text{ while diode is reverse biased}",
    "calculation": "v_o(t) = 0\\text{ V} \\; (\\pi \\le \\omega t < 2\\pi)",
    "result": "0 V (Blocked)",
    "unit": "Blocking verified",
    "keyTakeaway": "Status: PASSED | Half-wave diode blocks negative half-cycle"
  },
  {
    "id": "test-at",
    "title": "Test AT: Bridge Practical Diode Drop",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "V_m = 10\\text{ V}, V_\\gamma = 0.7\\text{ V} \\text{ per diode, 2 diodes in series}",
    "formula": "V_{\\text{peak,out}} = V_m - 2 V_\\gamma",
    "calculation": "V_{\\text{peak,out}} = 10 - 2(0.7) = 10 - 1.4 = 8.6\\text{ V}",
    "result": "8.6 V",
    "unit": "\\pm 0.05 V",
    "keyTakeaway": "Status: PASSED | Bridge circuit subtracts two diode drops (1.4 V)"
  },
  {
    "id": "test-au",
    "title": "Test AU: Threshold Absorption Wavelength in Silicon",
    "module": "Chapter 28: Semiconductor Electronics",
    "given": "E_g(\\text{Si}) = 1.12\\text{ eV}, hc \\approx 1240\\text{ eV}\\cdot\\text{nm}",
    "formula": "\\lambda_g = \\frac{hc}{E_g}",
    "calculation": "\\lambda_g = \\frac{1240}{1.12} \\approx 1107.14\\text{ nm}",
    "result": "1107 nm (Near Infrared)",
    "unit": "\\pm 5 nm",
    "keyTakeaway": "Status: PASSED | Silicon threshold absorption wavelength is in the near IR"
  }
];
