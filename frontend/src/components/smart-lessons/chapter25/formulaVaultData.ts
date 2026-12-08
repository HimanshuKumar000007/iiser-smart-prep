// =======================================================================
// IISER SmartPrep — Chapter 25: Dual Nature of Radiation and Matter
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 11 • IISER IAT 2026 Official Syllabus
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

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: "mod-1",
    number: 1,
    title: "Electron Emission",
    shortTitle: "Electron Emission",
    cardCount: 14,
    icon: "Zap",
    accent: "amber"
  },
  {
    id: "mod-2",
    number: 2,
    title: "Photoelectric Effect",
    shortTitle: "Photoelectric Effect",
    cardCount: 14,
    icon: "Sun",
    accent: "sky"
  },
  {
    id: "mod-3",
    number: 3,
    title: "Experimental Study of Photoelectric Effect",
    shortTitle: "Experimental Study",
    cardCount: 14,
    icon: "Sliders",
    accent: "emerald"
  },
  {
    id: "mod-4",
    number: 4,
    title: "Photoelectric Effect and Wave Theory of Light",
    shortTitle: "Wave Theory Limitations",
    cardCount: 13,
    icon: "Waves",
    accent: "rose"
  },
  {
    id: "mod-5",
    number: 5,
    title: "Einstein's Photoelectric Equation: Energy Quantum of Radiation",
    shortTitle: "Einstein Equation",
    cardCount: 15,
    icon: "Atom",
    accent: "purple"
  },
  {
    id: "mod-6",
    number: 6,
    title: "Particle Nature of Light: The Photon",
    shortTitle: "The Photon",
    cardCount: 15,
    icon: "Radio",
    accent: "cyan"
  },
  {
    id: "mod-7",
    number: 7,
    title: "Wave Nature of Matter",
    shortTitle: "Matter Waves",
    cardCount: 16,
    icon: "Activity",
    accent: "indigo"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "vault-25-01",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Definition of Work Function",
    "latex": "W_0 = h \\nu_0 = \\frac{hc}{\\lambda_0}",
    "description": "The minimum energy required by an electron to escape from the metal surface against the attractive Coulomb forces of positive ion lattice cores.",
    "variables": [
      {
        "symbol": "W_0",
        "meaning": "Work function of the metal",
        "unit": "J or eV"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant (6.626 x 10^-34 J s)",
        "unit": "J s"
      },
      {
        "symbol": "nu_0",
        "meaning": "Threshold / cutoff frequency",
        "unit": "Hz (s^-1)"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum (3 x 10^8 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "lambda_0",
        "meaning": "Threshold / cutoff wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Surface property of clean conductor",
      "Temperature dependent (weakly)",
      "Clean vacuum conditions"
    ],
    "examApplication": "Direct conversion between work function in eV, threshold frequency in Hz, and threshold wavelength in nm.",
    "iiserTips": "Work function is a surface and material property; it is NOT altered by incident light intensity or frequency.",
    "commonTrap": "Confusing threshold frequency (minimum) with threshold wavelength (maximum allowed for emission).",
    "crossRefs": [
      "vault-25-03",
      "vault-25-04",
      "vault-25-09"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-02",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Electron Volt to Joule Equivalence",
    "latex": "1\\text{ eV} = 1.602176634 \\times 10^{-19}\\text{ J}",
    "description": "The kinetic energy gained or lost by an electron when it accelerates through an electrical potential difference of exactly one volt.",
    "variables": [
      {
        "symbol": "1 eV",
        "meaning": "One electron-volt energy unit",
        "unit": "eV"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602 x 10^-19 C)",
        "unit": "C"
      },
      {
        "symbol": "V",
        "meaning": "Potential difference (1 V)",
        "unit": "V = J/C"
      }
    ],
    "validity": [
      "Universal physical constant conversion",
      "Exact definition since SI redefinition 2019"
    ],
    "examApplication": "Essential bridge when converting energy in Joules to eV in atomic and photoelectric calculations.",
    "iiserTips": "Always check units in formulas: if using h in J s, W_0 must be in Joules! 1 eV = 1.602 x 10^-19 J.",
    "commonTrap": "Multiplying by e when dividing is needed, or vice-versa. (To get eV from J, divide by 1.602 x 10^-19).",
    "crossRefs": [
      "vault-25-01",
      "vault-25-14"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-03",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Threshold Frequency for Photoelectric Emission",
    "latex": "\\nu_0 = \\frac{W_0}{h}",
    "description": "The strictly minimum frequency of incident radiation below which no photoelectrons can be emitted from a metal surface, regardless of the intensity of illumination.",
    "variables": [
      {
        "symbol": "nu_0",
        "meaning": "Threshold frequency",
        "unit": "Hz"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the emitter",
        "unit": "J"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant",
        "unit": "J s"
      }
    ],
    "validity": [
      "Single-photon absorption regime",
      "Unperturbed ground state metal surface"
    ],
    "examApplication": "Finding the onset boundary frequency of the photoelectric effect for any given cathode metal.",
    "iiserTips": "If incident frequency nu < nu_0, photocurrent is identically zero even with million-watt lasers (in single photon regime).",
    "commonTrap": "Forgetting to convert W_0 from eV into Joules before dividing by h = 6.626 x 10^-34 J s.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-04",
      "vault-25-58"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-04",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Threshold Wavelength / Cutoff Wavelength",
    "latex": "\\lambda_0 = \\frac{hc}{W_0} \\approx \\frac{1239.84\\text{ eV}\\cdot\\text{nm}}{W_0(\\text{eV})}",
    "description": "The maximum wavelength of incident radiation capable of causing photoelectric emission from the metal surface.",
    "variables": [
      {
        "symbol": "lambda_0",
        "meaning": "Threshold wavelength",
        "unit": "m or nm"
      },
      {
        "symbol": "hc",
        "meaning": "Product of Planck's constant and speed of light (~1240 eV nm)",
        "unit": "eV nm"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the metal",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Emission occurs only when lambda <= lambda_0",
      "Vacuum or air propagation"
    ],
    "examApplication": "Quick calculation of the longest wavelength capable of triggering photocurrent in a photo-cell.",
    "iiserTips": "Use hc ~ 1240 eV nm for rapid mental math on IISER IAT. If lambda > lambda_0, emission is impossible.",
    "commonTrap": "Writing lambda >= lambda_0 for emission; wavelength is inversely related to frequency, so lambda <= lambda_0!",
    "crossRefs": [
      "vault-25-01",
      "vault-25-03",
      "vault-25-62"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-05",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Thermionic Emission & Richardson-Dushman Law",
    "latex": "J = A_R T^2 \\exp\\left(-\\frac{W_0}{k_B T}\\right)",
    "description": "Thermal energy imparted to conduction electrons overcomes the surface work function barrier, emitting electrons at high temperatures.",
    "variables": [
      {
        "symbol": "J",
        "meaning": "Thermionic emission current density",
        "unit": "A/m^2"
      },
      {
        "symbol": "A_R",
        "meaning": "Richardson constant (~1.20 x 10^6 A m^-2 K^-2)",
        "unit": "A/(m^2 K^2)"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature of filament",
        "unit": "K"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of cathode material",
        "unit": "J or eV"
      },
      {
        "symbol": "k_B",
        "meaning": "Boltzmann constant (1.381 x 10^-23 J/K)",
        "unit": "J/K"
      }
    ],
    "validity": [
      "High temperatures (typically > 1500 K)",
      "Clean refractory metals (e.g., Tungsten, Thoriated Tungsten)"
    ],
    "examApplication": "Cathode ray tubes, electron guns, vacuum tube diodes, and thermal electron sources.",
    "iiserTips": "The exponential factor exp(-W_0 / k_B T) dominates: small decrease in W_0 dramatically increases emission current.",
    "commonTrap": "Confusing thermionic emission with photoelectric emission; thermionic requires heating, photoelectric requires photon absorption.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-06"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-06",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Field / Cold Emission & Fowler-Nordheim Relation",
    "latex": "J = C_1 E^2 \\exp\\left(-\\frac{C_2 W_0^{3/2}}{E}\\right)",
    "description": "Emission of electrons induced by an extremely strong external electrostatic field (~10^8 V/m) that narrows and bends the surface barrier, allowing quantum mechanical tunneling.",
    "variables": [
      {
        "symbol": "J",
        "meaning": "Field emission current density",
        "unit": "A/m^2"
      },
      {
        "symbol": "E",
        "meaning": "Applied surface electric field strength",
        "unit": "V/m"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the emitter tip",
        "unit": "eV"
      },
      {
        "symbol": "C_1, C_2",
        "meaning": "Fowler-Nordheim electrodynamic constants",
        "unit": "varies"
      }
    ],
    "validity": [
      "Requires ultra-high electric field (~10^8 to 10^9 V/m)",
      "Sharp cathode tip geometry to concentrate field lines"
    ],
    "examApplication": "Field emission electron microscopes (FE-SEM), scanning tunneling microscopy (STM), cold cathode emitters.",
    "iiserTips": "Field emission is a pure quantum tunneling phenomenon; electrons do NOT go over the barrier, they tunnel THROUGH it.",
    "commonTrap": "Assuming field emission requires heat; it is cold emission occurring even at 0 Kelvin.",
    "crossRefs": [
      "vault-25-05",
      "vault-25-07"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-07",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Secondary Emission & Emission Yield",
    "latex": "\\delta = \\frac{I_s}{I_p} = \\frac{N_s}{N_p}",
    "description": "High-velocity primary electrons or ions striking a metal surface impart kinetic energy to lattice electrons, knocking out one or more secondary electrons.",
    "variables": [
      {
        "symbol": "delta",
        "meaning": "Secondary emission coefficient (yield)",
        "unit": "dimensionless"
      },
      {
        "symbol": "I_s",
        "meaning": "Secondary emitted electron current",
        "unit": "A"
      },
      {
        "symbol": "I_p",
        "meaning": "Primary incident beam current",
        "unit": "A"
      },
      {
        "symbol": "N_s, N_p",
        "meaning": "Number of secondary and primary electrons",
        "unit": "count"
      }
    ],
    "validity": [
      "Primary beam kinetic energy typically 100 eV to 1 keV",
      "Yield delta depends on primary energy and surface condition"
    ],
    "examApplication": "Photomultiplier tubes (PMT dynodes) where delta > 1 enables exponential signal amplification.",
    "iiserTips": "In PMTs, each dynode has delta ~ 4 to 6. For n dynodes, total electron gain is G = delta^n.",
    "commonTrap": "Assuming delta cannot exceed 1; secondary emission can release several electrons per single incident electron.",
    "crossRefs": [
      "vault-25-05",
      "vault-25-06"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-08",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Photoelectric Threshold Energy Condition",
    "latex": "E_\\gamma = h\\nu \\ge W_0 \\iff \\nu \\ge \\nu_0 \\iff \\lambda \\le \\lambda_0",
    "description": "Necessary and sufficient condition for single-photon photoelectric emission to take place from a metal in vacuum.",
    "variables": [
      {
        "symbol": "E_gamma",
        "meaning": "Energy of a single incident photon",
        "unit": "J or eV"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the emitter",
        "unit": "J or eV"
      },
      {
        "symbol": "nu, nu_0",
        "meaning": "Incident and threshold frequencies",
        "unit": "Hz"
      },
      {
        "symbol": "lambda, lambda_0",
        "meaning": "Incident and threshold wavelengths",
        "unit": "m"
      }
    ],
    "validity": [
      "Single photon absorption process",
      "Ground state target electron"
    ],
    "examApplication": "Determining whether light of a given wavelength can eject electrons from a specified metal surface.",
    "iiserTips": "Condition is lambda <= lambda_0 (NOT >=). For visible light (400-700 nm), only alkali metals (Cs, K, Na) emit.",
    "commonTrap": "Thinking that high intensity can compensate for E_gamma < W_0 in standard photoemission.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-03",
      "vault-25-04"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-09",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Work Function Chemical & Surface Dependence",
    "latex": "W_0(\\text{Cs}) \\approx 2.14\\text{ eV} \\quad < \\quad W_0(\\text{Pt}) \\approx 5.65\\text{ eV}",
    "description": "Work function depends sensitively on the element, its crystal plane face, and surface cleanliness. Alkali metals exhibit lowest work functions; noble metals exhibit highest.",
    "variables": [
      {
        "symbol": "W_0(Cs)",
        "meaning": "Cesium work function (lowest among elemental metals)",
        "unit": "eV (~2.14 eV)"
      },
      {
        "symbol": "W_0(Pt)",
        "meaning": "Platinum work function (highest among standard metals)",
        "unit": "eV (~5.65 eV)"
      }
    ],
    "validity": [
      "Atomically clean surfaces in ultra-high vacuum",
      "Varies with crystallographic orientation (e.g., (100) vs (111))"
    ],
    "examApplication": "Explaining why Cesium is chosen for photocells responding to visible light, while Zinc and Platinum require UV light.",
    "iiserTips": "Cesium responds even to red light (lambda_0 ~ 580 nm). Zinc (W_0 ~ 4.3 eV) and Platinum require ultraviolet radiation.",
    "commonTrap": "Assuming work function is identical for all faces of a crystal; it varies slightly with crystal orientation.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-10"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-10",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Surface Potential Barrier Height",
    "latex": "V_B = \\frac{W_0}{e} + E_F",
    "description": "The electrostatic potential barrier that confines conduction electrons inside the metal crystal lattice, where E_F is the Fermi energy.",
    "variables": [
      {
        "symbol": "V_B",
        "meaning": "Total surface barrier height above bottom of conduction band",
        "unit": "eV"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function (barrier height above Fermi level)",
        "unit": "eV"
      },
      {
        "symbol": "E_F",
        "meaning": "Fermi energy of the conduction electrons",
        "unit": "eV"
      }
    ],
    "validity": [
      "Sommerfeld free electron gas model of metals",
      "Zero temperature approximation (T = 0 K)"
    ],
    "examApplication": "Connecting solid state physics and band theory with the external work function.",
    "iiserTips": "Work function is strictly the energy from the Fermi level E_F to the vacuum level E_vac, not from band bottom.",
    "commonTrap": "Confusing the Fermi level with the vacuum zero potential level.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-09"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-11",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Contact Potential Difference Between Dissimilar Metals",
    "latex": "V_{\\text{CPD}} = \\frac{W_{0,\\text{collector}} - W_{0,\\text{emitter}}}{e}",
    "description": "When two different metals are connected electrically, electrons flow until their Fermi levels align, establishing an intrinsic electrostatic contact potential difference.",
    "variables": [
      {
        "symbol": "V_CPD",
        "meaning": "Contact potential difference",
        "unit": "V"
      },
      {
        "symbol": "W_{0,c}",
        "meaning": "Work function of collector metal",
        "unit": "eV"
      },
      {
        "symbol": "W_{0,e}",
        "meaning": "Work function of emitter metal",
        "unit": "eV"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Metals in thermal and electrical equilibrium",
      "Direct metallic contact through external circuit"
    ],
    "examApplication": "Explaining the horizontal offset in experimental stopping potential graphs when collector and emitter differ.",
    "iiserTips": "Millikan had to account meticulously for contact potential differences in his 1916 photoelectric measurements.",
    "commonTrap": "Ignoring V_CPD when precision experimental I-V curves do not intercept the voltage axis at exactly -W_0/e.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-31",
      "vault-25-41"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-12",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Work Function Modification by Surface Monolayers",
    "latex": "W_0' = W_0 \\pm \\Delta W = W_0 - \\frac{e N_d \\mu_{\\text{dipole}}}{\\epsilon_0}",
    "description": "Adsorption of an electropositive monolayer (e.g., Ba or Cs on Tungsten) creates an outward dipole layer that lowers the work function dramatically.",
    "variables": [
      {
        "symbol": "W_0'",
        "meaning": "Effective modified work function",
        "unit": "eV"
      },
      {
        "symbol": "N_d",
        "meaning": "Surface dipole density",
        "unit": "m^-2"
      },
      {
        "symbol": "mu_dipole",
        "meaning": "Electric dipole moment of adsorbed atom",
        "unit": "C m"
      },
      {
        "symbol": "epsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Sub-monolayer to single monolayer coverage",
      "Clean vacuum environment"
    ],
    "examApplication": "Thoriated tungsten filaments (W_0 drops from 4.5 eV to 2.6 eV) and cesium-coated photocathodes.",
    "iiserTips": "Oxidation usually increases work function; alkali coating lowers work function, boosting photoelectric sensitivity.",
    "commonTrap": "Assuming surface contamination always lowers work function; oxides typically raise it.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-09"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-13",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Non-Emission Invariance Under High Light Intensity",
    "latex": "\\text{If } \\nu < \\nu_0 \\implies I_{\\text{ph}} = 0 \\quad \\forall \\mathcal{I}",
    "description": "If incident radiation frequency is less than the threshold frequency, no photoelectrons are emitted no matter how intense the beam is or how long it illuminates the surface.",
    "variables": [
      {
        "symbol": "nu",
        "meaning": "Incident frequency",
        "unit": "Hz"
      },
      {
        "symbol": "nu_0",
        "meaning": "Threshold frequency",
        "unit": "Hz"
      },
      {
        "symbol": "I_ph",
        "meaning": "Photocurrent",
        "unit": "A"
      },
      {
        "symbol": "I",
        "meaning": "Beam intensity (irradiance)",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Linear single-photon photoelectric regime",
      "Standard non-focused optical sources"
    ],
    "examApplication": "Conceptual questions testing the failure of wave theory and the strict quantum nature of emission.",
    "iiserTips": "Zero times a million is still zero. A 1000 W red lamp emits zero electrons from zinc, while a 1 mW UV LED triggers instant emission.",
    "commonTrap": "Thinking that high intensity light will accumulate energy over time to eject an electron.",
    "crossRefs": [
      "vault-25-03",
      "vault-25-08",
      "vault-25-48"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-14",
    "chapterId": 25,
    "moduleId": 1,
    "category": "Electron Emission",
    "title": "Practical hc Energy-Wavelength Form",
    "latex": "W_0(\\text{eV}) \\approx \\frac{1239.84}{\\lambda_0(\\text{nm})} \\approx \\frac{12400}{\\lambda_0(\\text{\\AA})}",
    "description": "Universal numerical shortcut linking work function in electron-volts directly with threshold wavelength in nanometers or angstroms.",
    "variables": [
      {
        "symbol": "W_0",
        "meaning": "Work function",
        "unit": "eV"
      },
      {
        "symbol": "lambda_0",
        "meaning": "Cutoff threshold wavelength",
        "unit": "nm or Angstrom"
      }
    ],
    "validity": [
      "Vacuum speed of light and standard physical constants",
      "Precision: 1239.84 eV nm (error < 0.02% with 1240)"
    ],
    "examApplication": "Instant numerical calculations under strict 60-second IISER IAT time constraints.",
    "iiserTips": "Memorize: 1240 eV nm. Example: for Cs with W_0 = 2.14 eV, lambda_0 = 1240 / 2.14 ~ 579 nm.",
    "commonTrap": "Mixing units: if lambda is in Angstroms, use 12400; if in nm, use 1240.",
    "crossRefs": [
      "vault-25-02",
      "vault-25-04",
      "vault-25-62"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-15",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Photocurrent Definition & Electron Emission Rate",
    "latex": "I_{\\text{ph}} = e \\frac{dN_e}{dt} = e \\dot{N}_e",
    "description": "Photocurrent equals the elementary charge multiplied by the net number of photoelectrons collected by the anode per unit time.",
    "variables": [
      {
        "symbol": "I_ph",
        "meaning": "Photocurrent",
        "unit": "A (C/s)"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602 x 10^-19 C)",
        "unit": "C"
      },
      {
        "symbol": "dN_e/dt",
        "meaning": "Rate of photoelectron collection",
        "unit": "electrons/s"
      }
    ],
    "validity": [
      "Steady state continuous illumination",
      "All emitted electrons successfully collected by anode"
    ],
    "examApplication": "Calculating current given photoelectron count rate, or determining electron emission rate from microammeter readings.",
    "iiserTips": "A photocurrent of 1.602 microamperes corresponds to exactly 10^13 electrons collected per second.",
    "commonTrap": "Forgetting that emitted electrons only contribute to current if they reach the collector plate.",
    "crossRefs": [
      "vault-25-16",
      "vault-25-21",
      "vault-25-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-16",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Saturation Current Proportionality to Incident Intensity",
    "latex": "I_{\\text{sat}} \\propto \\mathcal{I} \\quad (\\text{at constant frequency } \\nu \\ge \\nu_0)",
    "description": "At sufficiently high accelerating collector potential, every emitted photoelectron reaches the collector; the saturation current is directly proportional to incident light intensity.",
    "variables": [
      {
        "symbol": "I_sat",
        "meaning": "Saturation photocurrent",
        "unit": "A"
      },
      {
        "symbol": "I",
        "meaning": "Intensity of incident radiation",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Constant frequency nu >= nu_0",
      "Sufficiently positive collector potential V_C >> 0"
    ],
    "examApplication": "Doubling light intensity doubles photon flux, which doubles electron ejection rate and doubles saturation current.",
    "iiserTips": "Intensity means number of photons per second per unit area. More photons = more ejected electrons = higher I_sat.",
    "commonTrap": "Thinking that increasing intensity increases stopping potential; intensity only increases current, NEVER stopping potential.",
    "crossRefs": [
      "vault-25-15",
      "vault-25-24",
      "vault-25-29"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-17",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Stopping Potential Definition",
    "latex": "e V_s = K_{\\max}",
    "description": "The minimum retarding potential applied to the collector plate relative to the emitter required to stop even the fastest emitted photoelectron, reducing photocurrent to zero.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential (cutoff potential)",
        "unit": "V"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy of photoelectrons",
        "unit": "J (or in eV if divided by e)"
      }
    ],
    "validity": [
      "Vacuum phototube",
      "Retarding potential V_collector = -V_s"
    ],
    "examApplication": "Direct experimental determination of maximum photoelectron kinetic energy.",
    "iiserTips": "If K_max = 2.5 eV, then stopping potential V_s is exactly 2.5 V. The collector is maintained at -2.5 V relative to cathode.",
    "commonTrap": "Writing negative sign carelessly: V_s is conventionally reported as a positive magnitude (e.g. 2.5 V), applied as -V_s.",
    "crossRefs": [
      "vault-25-18",
      "vault-25-19",
      "vault-25-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-18",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Maximum Kinetic Energy of Photoelectrons",
    "latex": "K_{\\max} = \\frac{1}{2} m_e v_{\\max}^2",
    "description": "The kinetic energy possessed by electrons ejected from the very surface of the metal without undergoing any inelastic collisions with lattice ions.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J or eV"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass (9.109 x 10^-31 kg)",
        "unit": "kg"
      },
      {
        "symbol": "v_max",
        "meaning": "Maximum photoelectron speed",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Non-relativistic speeds (v_max << c, typically < 10^6 m/s)",
      "Surface electrons escaping without collision"
    ],
    "examApplication": "Relating maximum speed of emitted electrons to the measured kinetic energy.",
    "iiserTips": "Most emitted electrons have K < K_max because they emerge from deeper layers and lose energy in collisions.",
    "commonTrap": "Assuming all emitted electrons have energy K_max; K_max is only the upper bound of a continuous energy spectrum from 0 to K_max.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-19",
      "vault-25-26"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-19",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Maximum Photoelectron Speed from Stopping Potential",
    "latex": "v_{\\max} = \\sqrt{\\frac{2 e V_s}{m_e}} \\approx 5.93 \\times 10^5 \\sqrt{V_s(\\text{V})}\\text{ m/s}",
    "description": "Explicit formula for the maximum speed of photoelectrons derived by equating the maximum mechanical kinetic energy to electrostatic stopping work.",
    "variables": [
      {
        "symbol": "v_max",
        "meaning": "Maximum photoelectron speed",
        "unit": "m/s"
      },
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "e/m_e",
        "meaning": "Specific charge of electron (~1.7588 x 10^11 C/kg)",
        "unit": "C/kg"
      }
    ],
    "validity": [
      "Non-relativistic limit (V_s < 1000 V)",
      "Clean vacuum envelope"
    ],
    "examApplication": "Direct calculation of electron maximum ejection velocity given the stopping potential.",
    "iiserTips": "Useful benchmark: for V_s = 1 V, v_max ~ 5.93 x 10^5 m/s (~ 600 km/s). For V_s = 4 V, v_max ~ 1.19 x 10^6 m/s.",
    "commonTrap": "Forgetting the square root or forgetting to multiply by 2.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-18"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-20",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Prompt Emission / Instantaneous Nature",
    "latex": "\\Delta t_{\\text{exp}} < 10^{-9}\\text{ s} \\quad (\\sim 10^{-15}\\text{ s to } 10^{-11}\\text{ s})",
    "description": "Photoelectric emission occurs instantaneously upon illumination with frequency nu >= nu_0; the observed time lag between photon arrival and electron ejection is strictly sub-nanosecond.",
    "variables": [
      {
        "symbol": "Delta t_exp",
        "meaning": "Experimental time lag between illumination and emission",
        "unit": "s"
      }
    ],
    "validity": [
      "Universal across all photoelectric emitters",
      "Holds even at ultra-low light intensities of 1 photon per second"
    ],
    "examApplication": "Decisive experimental refutation of the classical wave theory of light.",
    "iiserTips": "Even at extremely low intensities where classical wave energy accumulation would take months, emission occurs in < 1 ns.",
    "commonTrap": "Believing low intensity causes a perceptible delay before photocurrent starts; it does not, it only lowers the current rate.",
    "crossRefs": [
      "vault-25-47",
      "vault-25-48"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-21",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Collector Polarity & Photocurrent Dependence",
    "latex": "I(V_C) = \\begin{cases} 0 & V_C \\le -V_s \\\\ I_{\\text{retarding}} & -V_s < V_C < 0 \\\\ I_0 & V_C = 0 \\\\ I_{\\text{sat}} & V_C \\ge V_{\\text{sat}} \\end{cases}",
    "description": "Photocurrent as a piecewise function of the collector anode potential V_C relative to the photosensitive cathode.",
    "variables": [
      {
        "symbol": "V_C",
        "meaning": "Collector potential relative to emitter",
        "unit": "V"
      },
      {
        "symbol": "V_s",
        "meaning": "Stopping potential magnitude",
        "unit": "V"
      },
      {
        "symbol": "I_0",
        "meaning": "Photocurrent at zero applied external bias",
        "unit": "A"
      },
      {
        "symbol": "I_sat",
        "meaning": "Saturation photocurrent",
        "unit": "A"
      }
    ],
    "validity": [
      "Constant illumination intensity and monochromatic frequency",
      "Monolithic planar cathode-anode geometry"
    ],
    "examApplication": "Interpreting experimental I-V curves across all bias regimes.",
    "iiserTips": "Photocurrent is NOT zero at V_C = 0 because photoelectrons leave the cathode with finite kinetic energy.",
    "commonTrap": "Assuming photocurrent is zero when applied voltage is zero.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-22",
      "vault-25-23"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-22",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Cutoff Collector Potential",
    "latex": "V_{\\text{collector}} = -V_s \\implies I_{\\text{ph}} = 0",
    "description": "The exact negative voltage on the collector plate at which the electric field does work equal to K_max, preventing the fastest electron from landing.",
    "variables": [
      {
        "symbol": "V_collector",
        "meaning": "Potential of anode with respect to cathode",
        "unit": "V"
      },
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      }
    ],
    "validity": [
      "Negligible thermal leakage currents",
      "Complete dark shielding"
    ],
    "examApplication": "Setting the boundary condition for solving photoelectric circuit equations.",
    "iiserTips": "Collector is at -V_s relative to cathode. If asked for stopping potential, state the magnitude V_s > 0.",
    "commonTrap": "Confusing the sign: stopping potential magnitude V_s is positive, but the collector potential is negative (-V_s).",
    "crossRefs": [
      "vault-25-17",
      "vault-25-21"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-23",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Photocurrent at Zero Collector Bias",
    "latex": "I(V_C = 0) > 0 \\quad (\\text{finite current without external battery})",
    "description": "Even without any accelerating external voltage, photoelectrons emitted with kinetic energy directed towards the collector reach it, producing a non-zero current.",
    "variables": [
      {
        "symbol": "I(V_C = 0)",
        "meaning": "Zero-bias photocurrent",
        "unit": "A"
      }
    ],
    "validity": [
      "nu > nu_0",
      "Collector is positioned to intercept emitted electron trajectories"
    ],
    "examApplication": "Explaining the y-intercept of the I-V photoelectric curve.",
    "iiserTips": "To stop these electrons, an active opposing (retarding) electric field must be applied.",
    "commonTrap": "Thinking that a battery is required to get any photocurrent at all.",
    "crossRefs": [
      "vault-25-21",
      "vault-25-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-24",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Independence of Stopping Potential from Light Intensity",
    "latex": "\\frac{\\partial V_s}{\\partial \\mathcal{I}} = 0 \\quad (\\text{for constant frequency } \\nu)",
    "description": "Stopping potential depends solely on the frequency of incident radiation and the cathode material; it is completely independent of the intensity of illumination.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Intensity of incident radiation",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Linear single-photon interaction regime",
      "Constant monochromatic frequency"
    ],
    "examApplication": "Comparing I-V curves for different intensities: all curves intersect the voltage axis at the EXACT SAME -V_s point.",
    "iiserTips": "Number 1 conceptual trap on IISER IAT! If intensity is tripled, V_s remains completely unchanged.",
    "commonTrap": "Assuming more intense light delivers more energy per electron, which would increase V_s (classical wave myth).",
    "crossRefs": [
      "vault-25-16",
      "vault-25-17",
      "vault-25-29"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-25",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Independence of Maximum Speed from Light Intensity",
    "latex": "\\frac{\\partial v_{\\max}}{\\partial \\mathcal{I}} = 0 \\quad (\\text{for constant frequency } \\nu)",
    "description": "The maximum speed of emitted photoelectrons depends exclusively on the photon energy (h*nu) and metal work function, never on light intensity.",
    "variables": [
      {
        "symbol": "v_max",
        "meaning": "Maximum photoelectron speed",
        "unit": "m/s"
      },
      {
        "symbol": "I",
        "meaning": "Intensity of incident radiation",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Single-photon absorption limit",
      "Fixed illumination wavelength"
    ],
    "examApplication": "Conceptual assertion-reason questions on electron velocities under varied lamp power.",
    "iiserTips": "Moving the light source closer increases intensity (photocurrent), but does NOT change v_max or K_max at all.",
    "commonTrap": "Believing a laser ejects faster electrons than a weak lamp of the same wavelength.",
    "crossRefs": [
      "vault-25-19",
      "vault-25-24"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-26",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Electron Energy & Velocity Distribution",
    "latex": "0 \\le K_e \\le K_{\\max} \\iff 0 \\le v_e \\le v_{\\max}",
    "description": "Due to scattering, collision with deeper lattice ions, and oblique escape angles, emitted electrons form a broad energy spectrum bounded strictly by K_max.",
    "variables": [
      {
        "symbol": "K_e",
        "meaning": "Kinetic energy of an individual emitted electron",
        "unit": "eV or J"
      },
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy (surface electrons)",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Real three-dimensional cathode surfaces",
      "Bulk metallic targets"
    ],
    "examApplication": "Explaining why the retarding I-V curve drops smoothly to zero rather than abruptly falling as a vertical step.",
    "iiserTips": "Only electrons right at the surface with normal velocity escape with K_max. Deeper electrons lose energy.",
    "commonTrap": "Assuming monochromatic light produces monochromatic (single energy) photoelectrons.",
    "crossRefs": [
      "vault-25-18",
      "vault-25-21"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-27",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Hallwachs & Lenard Clean Zinc Plate Electroscope Law",
    "latex": "\\begin{cases} \\text{Negatively charged Zn} \\xrightarrow{\\text{UV}} \\text{Discharges rapidly} \\\\ \\text{Uncharged Zn} \\xrightarrow{\\text{UV}} \\text{Acquires positive charge} \\\\ \\text{Positively charged Zn} \\xrightarrow{\\text{UV}} \\text{Remains charged / more positive} \\end{cases}",
    "description": "Historic experiments proving that ultraviolet illumination causes the loss of negative charge carriers (electrons) from metallic zinc.",
    "variables": [
      {
        "symbol": "Zn",
        "meaning": "Clean zinc plate connected to gold leaf electroscope",
        "unit": "material"
      },
      {
        "symbol": "UV",
        "meaning": "Ultraviolet radiation (h nu > W_0(Zn) ~ 4.3 eV)",
        "unit": "light"
      }
    ],
    "validity": [
      "Freshly scraped zinc surface (unoxidized)",
      "Wavelength lambda < 288 nm (UV)"
    ],
    "examApplication": "Classic IISER conceptual questions on electroscope behavior under UV vs visible light.",
    "iiserTips": "Visible light cannot discharge zinc because W_0(Zn) ~ 4.3 eV requires UV (lambda < 288 nm). Glass absorbs UV!",
    "commonTrap": "Thinking a glass sheet placed between the arc lamp and zinc plate will still allow discharge; glass blocks UV!",
    "crossRefs": [
      "vault-25-08",
      "vault-25-28"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-28",
    "chapterId": 25,
    "moduleId": 2,
    "category": "Photoelectric Effect",
    "title": "Hertz's Spark Gap Observation (1887)",
    "latex": "V_{\\text{breakdown}}(\\text{with UV}) < V_{\\text{breakdown}}(\\text{in dark})",
    "description": "Heinrich Hertz discovered that sparks occurred more readily across the secondary spark-gap of his receiver loop when illuminated with ultraviolet light from the transmitter spark.",
    "variables": [
      {
        "symbol": "V_breakdown",
        "meaning": "Voltage required to initiate spark discharge",
        "unit": "V"
      }
    ],
    "validity": [
      "Historical genesis of photoelectric discovery (1887)",
      "Open spark gap electrodes"
    ],
    "examApplication": "Historical physics context questions often featured in IISER IAT conceptual sections.",
    "iiserTips": "Hertz discovered electromagnetic waves and the photoelectric effect in the very same set of experiments in 1887.",
    "commonTrap": "Crediting Einstein with the experimental discovery; Hertz discovered it, Hallwachs/Lenard quantified it, Einstein explained it.",
    "crossRefs": [
      "vault-25-27",
      "vault-25-56"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-29",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "I-V Characteristic Curves at Constant Frequency",
    "latex": "I_{\\text{sat},3} > I_{\\text{sat},2} > I_{\\text{sat},1} \\quad \\text{for } \\mathcal{I}_3 > \\mathcal{I}_2 > \\mathcal{I}_1 \\quad (\\text{same } -V_s)",
    "description": "For radiation of fixed frequency, increasing light intensity increases the saturation current proportionally, while the stopping potential -V_s remains strictly identical for all curves.",
    "variables": [
      {
        "symbol": "I_sat",
        "meaning": "Saturation photocurrent levels",
        "unit": "A"
      },
      {
        "symbol": "I",
        "meaning": "Incident light intensities",
        "unit": "W/m^2"
      },
      {
        "symbol": "-V_s",
        "meaning": "Common retarding potential where current vanishes",
        "unit": "V"
      }
    ],
    "validity": [
      "Monochromatic light source",
      "Fixed emitter surface"
    ],
    "examApplication": "Recognizing family of photoelectric curves with shared x-intercept but differing plateaus.",
    "iiserTips": "Curves meet at exactly one point on the negative voltage axis: -V_s.",
    "commonTrap": "Drawing different stopping potentials for different intensities of the same color light.",
    "crossRefs": [
      "vault-25-16",
      "vault-25-17",
      "vault-25-24"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-30",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "I-V Characteristic Curves at Constant Intensity",
    "latex": "V_{s,3} > V_{s,2} > V_{s,1} \\quad \\text{for } \\nu_3 > \\nu_2 > \\nu_1 \\quad (\\text{same } I_{\\text{sat}})",
    "description": "For constant incident light intensity, higher frequencies shift the stopping potential further negative (-V_s3 < -V_s2 < -V_s1), while the saturation current remains identical.",
    "variables": [
      {
        "symbol": "nu",
        "meaning": "Incident radiation frequencies",
        "unit": "Hz"
      },
      {
        "symbol": "V_s",
        "meaning": "Stopping potentials",
        "unit": "V"
      },
      {
        "symbol": "I_sat",
        "meaning": "Constant saturation current level",
        "unit": "A"
      }
    ],
    "validity": [
      "Fixed photon flux or energy flux (intensity held constant)",
      "Same photocathode"
    ],
    "examApplication": "Recognizing family of photoelectric curves with separated x-intercepts but a shared saturation ceiling.",
    "iiserTips": "Higher frequency photons give electrons more kinetic energy, needing a larger retarding potential to stop them.",
    "commonTrap": "Thinking higher frequency increases saturation current; at constant photon flux, I_sat is unchanged.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-29",
      "vault-25-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-31",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Stopping Potential vs Incident Frequency Linear Equation",
    "latex": "V_s = \\left(\\frac{h}{e}\\right)\\nu - \\frac{W_0}{e} = \\left(\\frac{h}{e}\\right)(\\nu - \\nu_0)",
    "description": "The fundamental linear relationship between stopping potential and incident frequency, experimentally established by Millikan in 1916.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "h/e",
        "meaning": "Slope of the line (universal constant ~ 4.136 x 10^-15 V s)",
        "unit": "V s"
      },
      {
        "symbol": "nu",
        "meaning": "Incident frequency",
        "unit": "Hz"
      },
      {
        "symbol": "W_0/e",
        "meaning": "Work function in volts (magnitude of vertical intercept)",
        "unit": "V"
      },
      {
        "symbol": "nu_0",
        "meaning": "Threshold frequency (horizontal intercept)",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Linear single-photon photoelectric effect",
      "nu >= nu_0"
    ],
    "examApplication": "Determining Planck's constant from the slope and work function from intercepts.",
    "iiserTips": "Slope is h/e for ALL metals: lines for sodium, copper, cesium are strictly PARALLEL!",
    "commonTrap": "Assuming different metals have different slopes; all slopes are identical (h/e), only intercepts shift.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-32",
      "vault-25-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-32",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Universal Slope of Stopping Potential vs Frequency",
    "latex": "\\frac{dV_s}{d\\nu} = \\frac{h}{e} \\approx 4.135667 \\times 10^{-15}\\text{ V}\\cdot\\text{s}",
    "description": "The slope of the V_s versus nu graph is a universal constant of nature, completely independent of the material of the photocathode, surface temperature, or geometry.",
    "variables": [
      {
        "symbol": "h/e",
        "meaning": "Ratio of Planck's constant to electron charge",
        "unit": "V s or J s/C"
      },
      {
        "symbol": "dV_s/d nu",
        "meaning": "Slope of stopping potential vs frequency",
        "unit": "V/Hz = V s"
      }
    ],
    "validity": [
      "Universal across all photoelectric materials",
      "Fundamental quantum constant"
    ],
    "examApplication": "Proving that lines for two different metals in a V_s vs nu plot must be parallel.",
    "iiserTips": "IISER Favorite: If metal A has W_0 = 2 eV and metal B has W_0 = 4 eV, the ratio of their slopes is EXACTLY 1:1.",
    "commonTrap": "Claiming slope depends on work function; work function only shifts the line horizontally and vertically.",
    "crossRefs": [
      "vault-25-31",
      "vault-25-34",
      "vault-25-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-33",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Maximum Kinetic Energy vs Frequency",
    "latex": "K_{\\max} = h\\nu - W_0 = h(\\nu - \\nu_0)",
    "description": "Maximum kinetic energy of photoelectrons plotted as a function of incident radiation frequency yields a straight line with slope equal to Planck's constant h.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J (or eV)"
      },
      {
        "symbol": "h",
        "meaning": "Slope of line (Planck's constant)",
        "unit": "J s (or eV s)"
      },
      {
        "symbol": "nu",
        "meaning": "Incident frequency",
        "unit": "Hz"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function (negative y-intercept)",
        "unit": "J (or eV)"
      }
    ],
    "validity": [
      "Single photon absorption",
      "nu >= nu_0"
    ],
    "examApplication": "Differentiating between K_max vs nu plots (slope h) and V_s vs nu plots (slope h/e).",
    "iiserTips": "Look at the y-axis label! If y-axis is in Joules, slope is h. If y-axis is in Volts, slope is h/e.",
    "commonTrap": "Confusing slope h (in J s) with slope h/e (in V s).",
    "crossRefs": [
      "vault-25-18",
      "vault-25-31",
      "vault-25-34"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-34",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Slope of Maximum Kinetic Energy vs Frequency",
    "latex": "\\frac{dK_{\\max}}{d\\nu} = h \\approx 6.62607015 \\times 10^{-34}\\text{ J}\\cdot\\text{s} \\approx 4.1357 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}",
    "description": "The rate of increase of maximum photoelectron kinetic energy per unit increase in incident frequency equals Planck's constant h universally.",
    "variables": [
      {
        "symbol": "h",
        "meaning": "Planck's constant",
        "unit": "J s or eV s"
      }
    ],
    "validity": [
      "Universal across all elements and alloys",
      "Fundamental constant of quantum mechanics"
    ],
    "examApplication": "Calculating Planck's constant directly from kinetic energy data points.",
    "iiserTips": "If K_max is measured in eV, the numerical slope is 4.14 x 10^-15 eV s.",
    "commonTrap": "Using h = 6.63 x 10^-34 when energy is given in eV instead of Joules.",
    "crossRefs": [
      "vault-25-32",
      "vault-25-33"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-35",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Stopping Potential vs Inverse Wavelength",
    "latex": "V_s = \\left(\\frac{hc}{e}\\right)\\frac{1}{\\lambda} - \\frac{W_0}{e}",
    "description": "Stopping potential plotted against inverse wavelength (1/lambda) yields a straight line with slope hc/e and horizontal intercept 1/lambda_0.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "hc/e",
        "meaning": "Slope of the line (~1239.84 V nm)",
        "unit": "V m or V nm"
      },
      {
        "symbol": "1/lambda",
        "meaning": "Inverse wavelength (proportional to wave number)",
        "unit": "m^-1 or nm^-1"
      },
      {
        "symbol": "1/lambda_0",
        "meaning": "Cutoff inverse wavelength (x-intercept)",
        "unit": "m^-1"
      }
    ],
    "validity": [
      "Vacuum propagation",
      "lambda <= lambda_0"
    ],
    "examApplication": "Spectroscopic plots where spectrometer measures wavelength rather than frequency directly.",
    "iiserTips": "Slope is hc/e ~ 1240 V nm. The horizontal intercept is the reciprocal of the threshold wavelength: 1/lambda_0.",
    "commonTrap": "Plotting V_s vs lambda directly; that yields a hyperbola, NOT a straight line!",
    "crossRefs": [
      "vault-25-04",
      "vault-25-31",
      "vault-25-36"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-36",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Slope of Stopping Potential vs Inverse Wavelength",
    "latex": "\\frac{dV_s}{d(1/\\lambda)} = \\frac{hc}{e} \\approx 1.23984 \\times 10^{-6}\\text{ V}\\cdot\\text{m} = 1239.84\\text{ V}\\cdot\\text{nm}",
    "description": "Universal slope of the V_s vs 1/lambda graph, which depends only on h, c, and e, making it identical for all photosensitive materials.",
    "variables": [
      {
        "symbol": "hc/e",
        "meaning": "Universal slope constant",
        "unit": "V m or V nm"
      }
    ],
    "validity": [
      "Universal for all metals and semiconductor photocathodes"
    ],
    "examApplication": "Quick slope questions in competitive entrance exams.",
    "iiserTips": "Slope in V nm units is 1240 V nm. Parallel lines for different metals in 1/lambda plots as well!",
    "commonTrap": "Forgetting the factor of c: slope of V_s vs nu is h/e, but slope of V_s vs 1/lambda is hc/e.",
    "crossRefs": [
      "vault-25-32",
      "vault-25-35"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-37",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Maximum Kinetic Energy vs Inverse Wavelength",
    "latex": "K_{\\max} = hc \\left(\\frac{1}{\\lambda}\\right) - W_0",
    "description": "Plot of maximum photoelectron kinetic energy in Joules against inverse wavelength yields a straight line with slope equal to hc.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J"
      },
      {
        "symbol": "hc",
        "meaning": "Slope of line (~ 1.986 x 10^-25 J m)",
        "unit": "J m"
      },
      {
        "symbol": "1/lambda",
        "meaning": "Inverse wavelength",
        "unit": "m^-1"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function (negative y-intercept)",
        "unit": "J"
      }
    ],
    "validity": [
      "Single photon absorption",
      "lambda <= lambda_0"
    ],
    "examApplication": "Determining hc directly from the slope of kinetic energy versus inverse wavelength.",
    "iiserTips": "In eV nm units, slope is 1240 eV nm. At 1/lambda = 0, K_max extrapolates to -W_0.",
    "commonTrap": "Extrapolating below 1/lambda_0 into unphysical negative kinetic energy territory.",
    "crossRefs": [
      "vault-25-33",
      "vault-25-35"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-38",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Determination of Planck's Constant from Graph Slope",
    "latex": "h = e \\times \\left(\\text{Slope of } V_s \\text{ vs } \\nu\\right) = e \\times \\frac{\\Delta V_s}{\\Delta \\nu}",
    "description": "Millikan's breakthrough method to extract Planck's constant h experimentally with extreme precision, winning the 1923 Nobel Prize.",
    "variables": [
      {
        "symbol": "h",
        "meaning": "Planck's constant",
        "unit": "J s"
      },
      {
        "symbol": "e",
        "meaning": "Electron charge",
        "unit": "C"
      },
      {
        "symbol": "Delta V_s / Delta nu",
        "meaning": "Measured slope of experimental graph",
        "unit": "V s"
      }
    ],
    "validity": [
      "Precision stopping potential measurements over multiple spectral lines",
      "Monochromatic arc lamp sources"
    ],
    "examApplication": "Laboratory experimental physics questions on finding h from graphical data.",
    "iiserTips": "If given two frequencies nu_1, nu_2 and stopping potentials V_s1, V_s2: h = e (V_s2 - V_s1) / (nu_2 - nu_1).",
    "commonTrap": "Inverting the delta: ensure Delta V_s / Delta nu is used, not Delta nu / Delta V_s.",
    "crossRefs": [
      "vault-25-31",
      "vault-25-32",
      "vault-25-41"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-39",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Determination of Work Function from Frequency Intercept",
    "latex": "W_0 = h \\times \\nu_{\\text{intercept}} = h \\nu_0",
    "description": "The point where the V_s vs nu straight line crosses the horizontal frequency axis (V_s = 0) gives the threshold frequency nu_0; multiplying by h yields W_0.",
    "variables": [
      {
        "symbol": "W_0",
        "meaning": "Work function",
        "unit": "J (or eV if h in eV s)"
      },
      {
        "symbol": "nu_intercept",
        "meaning": "Horizontal intercept on frequency axis",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Extrapolated to V_s = 0",
      "Clean monotonic linear fit"
    ],
    "examApplication": "Reading threshold frequency directly off the x-axis of an exam graph.",
    "iiserTips": "The x-intercept gives nu_0 directly; a line further to the right indicates a metal with HIGHER work function.",
    "commonTrap": "Reading the intercept as wavelength; the x-axis is frequency, so larger intercept means HIGHER work function.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-03",
      "vault-25-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-40",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Determination of Work Function from Voltage Intercept",
    "latex": "W_0 = e \\times |V_{\\text{intercept}}| = e \\times \\left(\\frac{W_0}{e}\\right)",
    "description": "Extrapolating the V_s vs nu line backwards to nu = 0 gives a negative vertical intercept whose magnitude in volts is numerically equal to W_0 in electron-volts.",
    "variables": [
      {
        "symbol": "V_intercept",
        "meaning": "Vertical intercept on stopping potential axis (-W_0/e)",
        "unit": "V"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function",
        "unit": "eV"
      }
    ],
    "validity": [
      "Mathematical linear extrapolation to zero frequency",
      "Physical emission is zero for nu < nu_0"
    ],
    "examApplication": "Reading work function in eV directly as the absolute value of the y-intercept in Volts.",
    "iiserTips": "If the line crosses the y-axis at -2.75 V, the work function of that metal is IMMEDIATELY 2.75 eV!",
    "commonTrap": "Forgetting the negative sign of the intercept: the line crosses below the origin.",
    "crossRefs": [
      "vault-25-31",
      "vault-25-39"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-41",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Millikan's Photoelectric Apparatus & Surface Shaving",
    "latex": "\\text{Ultra-High Vacuum} + \\text{In-situ Rotating Knife} \\implies \\text{Pristine Metal Surface}",
    "description": "Millikan spent a decade building an evacuated 'machine shop in vacuo' to scrape sodium and lithium surfaces clean inside the vacuum tube, achieving 0.5% precision on h.",
    "variables": [
      {
        "symbol": "h_Millikan",
        "meaning": "Millikan's measured value (6.57 x 10^-34 J s)",
        "unit": "J s"
      }
    ],
    "validity": [
      "Pristine oxide-free metallic surfaces in high vacuum"
    ],
    "examApplication": "Understanding experimental rigor in verifying Einstein's photoelectric equation.",
    "iiserTips": "Millikan originally set out to disprove Einstein's photon hypothesis, but ended up confirming it with the highest experimental precision.",
    "commonTrap": "Assuming simple atmospheric setup works; air oxidation ruins photoelectric threshold measurements immediately.",
    "crossRefs": [
      "vault-25-11",
      "vault-25-38"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-42",
    "chapterId": 25,
    "moduleId": 3,
    "category": "Experimental Study",
    "title": "Photocurrent Asymptote at High Accelerating Bias",
    "latex": "\\lim_{V_C \\to +\\infty} I(V_C) = I_{\\text{sat}} = \\text{constant}",
    "description": "Beyond a moderate positive accelerating collector voltage, the photocurrent reaches a constant saturation ceiling I_sat, as 100% of emitted electrons are collected.",
    "variables": [
      {
        "symbol": "I_sat",
        "meaning": "Saturation plateau current",
        "unit": "A"
      },
      {
        "symbol": "V_C",
        "meaning": "Positive collector accelerating voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Constant light intensity",
      "No secondary emission from collector"
    ],
    "examApplication": "Explaining the flat horizontal plateau on the right side of the photoelectric I-V graph.",
    "iiserTips": "Once all emitted electrons are collected, increasing voltage further CANNOT increase current (limited by emission rate).",
    "commonTrap": "Thinking Ohm's law applies here; phototubes do NOT obey Ohm's law (I does not increase linearly with V).",
    "crossRefs": [
      "vault-25-16",
      "vault-25-21"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-43",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Wave Energy Density of Light",
    "latex": "u = \\frac{1}{2}\\epsilon_0 E_0^2 + \\frac{1}{2\\mu_0} B_0^2 = \\epsilon_0 E_0^2",
    "description": "In classical Maxwellian electromagnetic theory, light energy is distributed continuously throughout space with uniform volume energy density u.",
    "variables": [
      {
        "symbol": "u",
        "meaning": "Total electromagnetic energy density",
        "unit": "J/m^3"
      },
      {
        "symbol": "epsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "F/m"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Classical Maxwell electrodynamics",
      "Continuous wave propagation"
    ],
    "examApplication": "Calculating energy delivered per unit wavefront area in wave theory calculations.",
    "iiserTips": "In wave theory, energy is spread smoothly over the entire wavefront rather than concentrated in packets.",
    "commonTrap": "Applying classical continuous energy density to individual microscopic quantum absorption events.",
    "crossRefs": [
      "vault-25-44",
      "vault-25-51"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-44",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Wave Intensity & Poynting Vector",
    "latex": "\\mathcal{I} = \\langle S \\rangle = \\frac{1}{2}\\epsilon_0 c E_0^2 = \\frac{E_0^2}{2\\mu_0 c}",
    "description": "Classical radiant flux density (intensity) is proportional to the square of the electric field amplitude E_0^2.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Intensity (energy per unit area per second)",
        "unit": "W/m^2"
      },
      {
        "symbol": "E_0",
        "meaning": "Electric field amplitude of the light wave",
        "unit": "V/m"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Plane electromagnetic wave in vacuum"
    ],
    "examApplication": "Connecting wave amplitude to classical rate of energy delivery to a target surface.",
    "iiserTips": "Classical theory asserts that brighter light (larger E_0) exerts larger forces on electrons, which should impart greater kinetic energy. Experiment completely refuted this!",
    "commonTrap": "Assuming intensity in quantum theory means larger wave amplitude; quantum intensity means MORE PHOTONS per second.",
    "crossRefs": [
      "vault-25-43",
      "vault-25-49",
      "vault-25-78"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-45",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Target Atomic Cross-Section Area",
    "latex": "A_{\\text{atom}} \\approx \\pi r_{\\text{atom}}^2 \\sim 10^{-20}\\text{ to } 10^{-19}\\text{ m}^2",
    "description": "In classical wave absorption modeling, an individual target electron or atom can capture energy only from a cross-sectional area roughly equal to the atomic radius squared (~0.1 nm).",
    "variables": [
      {
        "symbol": "A_atom",
        "meaning": "Effective cross-sectional area of target atom",
        "unit": "m^2"
      },
      {
        "symbol": "r_atom",
        "meaning": "Bohr / atomic radius (~ 10^-10 m)",
        "unit": "m"
      }
    ],
    "validity": [
      "Classical absorption model across surface layer"
    ],
    "examApplication": "Computing the tiny fraction of continuous wave power intercepted by an individual electron.",
    "iiserTips": "Because A_atom is so microscopically tiny (~10^-20 m^2), continuous wave power absorbed per electron is vanishingly small.",
    "commonTrap": "Assuming the whole beam power is available to one electron in classical theory; classical energy must be distributed across all atoms.",
    "crossRefs": [
      "vault-25-46",
      "vault-25-47"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-46",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Power Absorbed per Target Atom",
    "latex": "P_{\\text{atom}} = \\mathcal{I} \\cdot A_{\\text{atom}} \\approx \\mathcal{I} \\cdot \\pi r_{\\text{atom}}^2",
    "description": "The rate at which an individual atom can absorb energy continuously from an incident light wave of intensity I.",
    "variables": [
      {
        "symbol": "P_atom",
        "meaning": "Power intercepted by an individual atom",
        "unit": "W (J/s)"
      },
      {
        "symbol": "I",
        "meaning": "Incident light intensity",
        "unit": "W/m^2"
      },
      {
        "symbol": "A_atom",
        "meaning": "Atomic area (~ 10^-20 m^2)",
        "unit": "m^2"
      }
    ],
    "validity": [
      "Continuous wave absorption hypothesis"
    ],
    "examApplication": "Calculating the denominator for classical photoelectric accumulation time.",
    "iiserTips": "For I = 1 W/m^2 and A = 10^-20 m^2, P_atom is only 10^-20 W! It would take ~30 seconds just to accumulate 2 eV.",
    "commonTrap": "Forgetting that at low intensities (e.g. 10^-5 W/m^2), classical P_atom is 10^-25 W, requiring years of accumulation.",
    "crossRefs": [
      "vault-25-45",
      "vault-25-47"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-47",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Theoretical Time Lag for Electron Ejection",
    "latex": "\\Delta t_{\\text{classical}} = \\frac{W_0}{P_{\\text{atom}}} = \\frac{W_0}{\\mathcal{I} \\cdot \\pi r_{\\text{atom}}^2}",
    "description": "According to continuous wave theory, an electron must accumulate energy continuously over an extended duration before accumulating enough to overcome the work function W_0.",
    "variables": [
      {
        "symbol": "Delta t_classical",
        "meaning": "Classical accumulation time lag",
        "unit": "s (hours to days)"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the metal",
        "unit": "J"
      },
      {
        "symbol": "I",
        "meaning": "Light intensity",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Hypothetical classical continuous absorption model (empirically falsified)"
    ],
    "examApplication": "Proving why wave theory catastrophically fails: predicted time lag is hours or days, but actual time lag is < 10^-9 s.",
    "iiserTips": "NCERT Example: For Potassium (W_0 = 2.25 eV) illuminated at 10^-5 W/m^2, classical time lag is ~ 1.5 YEARS! Experimentally, electrons eject INSTANTLY.",
    "commonTrap": "Stating that wave theory predicts instant emission; wave theory predicts a substantial time lag.",
    "crossRefs": [
      "vault-25-20",
      "vault-25-46",
      "vault-25-48"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-48",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Failure 1: The Enormous Time Lag Discrepancy",
    "latex": "\\Delta t_{\\text{classical}} \\sim 10^3\\text{ s to } 10^7\\text{ s} \\quad \\gg \\quad \\Delta t_{\\text{exp}} < 10^{-9}\\text{ s}",
    "description": "First catastrophic failure of wave theory: classical physics predicts a huge delay for energy accumulation, whereas experiment shows instantaneous emission (< 1 ns) even under dimmest starlight.",
    "variables": [
      {
        "symbol": "Delta t_classical",
        "meaning": "Predicted classical delay",
        "unit": "s"
      },
      {
        "symbol": "Delta t_exp",
        "meaning": "Observed experimental time lag (< 10^-9 s)",
        "unit": "s"
      }
    ],
    "validity": [
      "All experimental observations"
    ],
    "examApplication": "High-yield conceptual assertion-reason questions comparing wave and quantum models.",
    "iiserTips": "Photon absorption is an all-or-nothing single quantum event occurring within ~ 10^-15 s.",
    "commonTrap": "Assuming high sensitivity equipment can detect the classical time lag; there is no classical time lag to detect.",
    "crossRefs": [
      "vault-25-20",
      "vault-25-47"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-49",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Failure 2: Classical Prediction of K_max Proportional to Intensity",
    "latex": "\\text{Classical Wave Theory: } K_{\\max} \\propto \\mathcal{I} \\quad \\text{vs} \\quad \\text{Experiment: } \\frac{\\partial K_{\\max}}{\\partial \\mathcal{I}} = 0",
    "description": "Second catastrophic failure: wave theory predicts greater electric field amplitude E_0 imparts more kinetic energy to electrons, whereas experiment proves K_max is completely independent of intensity.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J"
      },
      {
        "symbol": "I",
        "meaning": "Light wave intensity",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Contradiction between classical wave theory and observed reality"
    ],
    "examApplication": "Highlighting the direct experimental refutation of Maxwellian wave mechanics in photoelectric interactions.",
    "iiserTips": "In quantum theory, intensity determines photon flux (number of electrons ejected per second), NOT the energy of each electron.",
    "commonTrap": "Thinking brighter light makes photoelectrons move faster; brighter light only creates MORE photoelectrons with the SAME speed.",
    "crossRefs": [
      "vault-25-16",
      "vault-25-24",
      "vault-25-25"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-50",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Failure 3: Classical Inability to Explain Threshold Frequency",
    "latex": "\\text{Classical Wave Theory: No } \\nu_0 \\text{ exists} \\quad \\text{vs} \\quad \\text{Experiment: Strict } \\nu \\ge \\nu_0 \\text{ cutoff}",
    "description": "Third catastrophic failure: wave theory predicts any frequency of light can eject electrons if the beam is made intense enough or shines long enough; experiment proves no emission occurs if nu < nu_0, regardless of intensity.",
    "variables": [
      {
        "symbol": "nu_0",
        "meaning": "Threshold frequency",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Linear photoelectric effect"
    ],
    "examApplication": "Core theoretical question on why Einstein was awarded the 1921 Nobel Prize.",
    "iiserTips": "Wave theory has no mechanism for a frequency threshold because in wave theory, energy delivered is governed by amplitude squared, not frequency.",
    "commonTrap": "Believing wave theory can account for threshold frequency by resonance; resonant atomic frequencies do not match work function thresholds.",
    "crossRefs": [
      "vault-25-03",
      "vault-25-13",
      "vault-25-56"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-51",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Continuous Wavefront Energy Dilution",
    "latex": "\\mathcal{I}(r) = \\frac{P}{4\\pi r^2} \\implies \\text{Energy on area } A = \\frac{P A}{4\\pi r^2}",
    "description": "As a spherical classical wave expands outward, its energy dilutes continuously over the surface of expanding spheres, requiring immense waiting time for distant detectors.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Distance from source",
        "unit": "m"
      },
      {
        "symbol": "P",
        "meaning": "Source power",
        "unit": "W"
      },
      {
        "symbol": "A",
        "meaning": "Detector / atom area",
        "unit": "m^2"
      }
    ],
    "validity": [
      "Classical spherical wave expansion"
    ],
    "examApplication": "Demonstrating how distance diminishes continuous wave energy vs localized photon packets.",
    "iiserTips": "Photons do NOT dilute their energy with distance: a 5 eV photon at 1 meter has the EXACT same 5 eV energy at 1000 kilometers!",
    "commonTrap": "Thinking individual photons lose energy as they travel away from the source; photon energy remains h*nu, only photon flux density drops.",
    "crossRefs": [
      "vault-25-44",
      "vault-25-71",
      "vault-25-77"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-52",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Wave vs Quantum: Discrete Energy Localization",
    "latex": "E_{\\text{photon}} = h\\nu \\quad (\\text{absorbed as an indivisible bundle at a point})",
    "description": "Einstein resolved all three wave failures by postulating that electromagnetic energy is localized in discrete quanta (photons) that are created or destroyed as whole units.",
    "variables": [
      {
        "symbol": "E_photon",
        "meaning": "Energy of single light quantum",
        "unit": "J or eV"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant",
        "unit": "J s"
      },
      {
        "symbol": "nu",
        "meaning": "Frequency of radiation",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Quantum electrodynamics and photon theory"
    ],
    "examApplication": "Explaining instant absorption without energy accumulation delays.",
    "iiserTips": "A photon is either absorbed completely by a single electron or not at all. There is no partial photon absorption in the photoelectric effect.",
    "commonTrap": "Picturing photons as small classical marbles; they are quantum excitations of the electromagnetic field.",
    "crossRefs": [
      "vault-25-56",
      "vault-25-71"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-53",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Single-Photon Single-Electron Collision Principle",
    "latex": "1 \\text{ Photon} + 1 \\text{ Bound Electron} \\longrightarrow 1 \\text{ Free Photoelectron} + \\text{Lattice Reaction}",
    "description": "In normal linear photoelectric emission, one electron absorbs exactly one incident photon; multiphoton events have negligibly low probability under non-laser illumination.",
    "variables": [
      {
        "symbol": "1:1",
        "meaning": "One-to-one quantum particle interaction ratio",
        "unit": "ratio"
      }
    ],
    "validity": [
      "Standard optical intensities (< 10^10 W/m^2)",
      "Single-photon perturbation regime"
    ],
    "examApplication": "Explaining why photocurrent is strictly linear with light intensity.",
    "iiserTips": "Doubling intensity doubles the number of photons per second, which doubles the number of single-electron collisions, doubling photocurrent.",
    "commonTrap": "Thinking two low-energy photons can combine energies to eject an electron; in standard linear regime, two-photon absorption is negligible.",
    "crossRefs": [
      "vault-25-15",
      "vault-25-56"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-54",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Classical Electron Motion in Oscillating Field",
    "latex": "m_e \\frac{d^2 x}{dt^2} = -e E_0 \\cos(\\omega t) \\implies x(t) = \\frac{e E_0}{m_e \\omega^2}\\cos(\\omega t)",
    "description": "Classical Lorentz model of an electron driven by an alternating electric field of angular frequency omega; the electron merely sloshes sinusoidally without escaping unless field exceeds barrier.",
    "variables": [
      {
        "symbol": "x(t)",
        "meaning": "Displacement of electron",
        "unit": "m"
      },
      {
        "symbol": "E_0",
        "meaning": "Electric field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "omega",
        "meaning": "Angular frequency of light wave",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Classical electron oscillator in electromagnetic wave"
    ],
    "examApplication": "Showing the mathematical inadequacy of classical forced oscillation to explain escape across work function.",
    "iiserTips": "In classical motion, electron maximum kinetic energy would be proportional to E_0^2 / omega^2, contradicting experiment completely.",
    "commonTrap": "Trying to derive the photoelectric effect from classical harmonic oscillator equations.",
    "crossRefs": [
      "vault-25-44",
      "vault-25-49"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-55",
    "chapterId": 25,
    "moduleId": 4,
    "category": "Wave Theory Limitations",
    "title": "Complementarity: Wave vs Particle Domains",
    "latex": "\\begin{cases} \\text{Propagation, Interference, Diffraction} & \\implies \\text{Wave Nature} \\\\ \\text{Emission, Absorption, Photoelectric, Compton} & \\implies \\text{Particle Nature} \\end{cases}",
    "description": "Bohr's Principle of Complementarity: light behaves as a wave during propagation and spatial interference, but behaves as localized particles (photons) during emission and absorption.",
    "variables": [
      {
        "symbol": "Wave aspect",
        "meaning": "Governed by Maxwell wave equations and phase interference",
        "unit": "field"
      },
      {
        "symbol": "Particle aspect",
        "meaning": "Governed by localized photon energy and momentum conservation",
        "unit": "quantum"
      }
    ],
    "validity": [
      "Both aspects are mutually exclusive in any single measurement, but mutually complementary"
    ],
    "examApplication": "Categorizing physical phenomena into wave-nature evidence versus particle-nature evidence.",
    "iiserTips": "Interference, diffraction, polarization prove wave nature. Photoelectric effect, Compton scattering, Raman effect prove particle nature.",
    "commonTrap": "Thinking light is either 'only a wave' or 'only a particle'; it displays complementary dual characteristics depending on the experimental probe.",
    "crossRefs": [
      "vault-25-52",
      "vault-25-86"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-56",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Fundamental Einstein Photoelectric Equation",
    "latex": "h\\nu = W_0 + K_{\\max}",
    "description": "Conservation of energy in a single quantum interaction: the entire energy of the absorbed photon (h*nu) is split into the work function W_0 to liberate the electron and its remaining kinetic energy K_max.",
    "variables": [
      {
        "symbol": "h nu",
        "meaning": "Energy of incident photon",
        "unit": "J or eV"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the emitter surface",
        "unit": "J or eV"
      },
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy of ejected photoelectron",
        "unit": "J or eV"
      }
    ],
    "validity": [
      "Single photon absorption process",
      "nu >= nu_0"
    ],
    "examApplication": "The most important equation in the chapter; basis of virtually all numerical problems.",
    "iiserTips": "Einstein won the 1921 Nobel Prize specifically for this equation and his discovery of the law of the photoelectric effect.",
    "commonTrap": "Forgetting that this equation gives K_max; real electrons can emerge with ANY energy between 0 and K_max.",
    "crossRefs": [
      "vault-25-01",
      "vault-25-18",
      "vault-25-57"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-57",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Explicit Maximum Kinetic Energy Form",
    "latex": "K_{\\max} = h\\nu - W_0",
    "description": "Direct expression for maximum photoelectron kinetic energy as the difference between incident photon energy and metal work function.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J or eV"
      },
      {
        "symbol": "h nu",
        "meaning": "Incident photon energy",
        "unit": "J or eV"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function",
        "unit": "J or eV"
      }
    ],
    "validity": [
      "nu >= nu_0",
      "If nu < nu_0, K_max = 0 (no emission)"
    ],
    "examApplication": "Calculating the maximum kinetic energy given light frequency and work function.",
    "iiserTips": "If calculated value is negative, it means NO EMISSION occurs. Do not report negative kinetic energy!",
    "commonTrap": "Reporting negative K_max when h*nu < W_0.",
    "crossRefs": [
      "vault-25-56",
      "vault-25-58",
      "vault-25-67"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-58",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Threshold Frequency Form of Einstein's Equation",
    "latex": "K_{\\max} = h(\\nu - \\nu_0)",
    "description": "Form expressing maximum kinetic energy in terms of the frequency excess over the threshold frequency nu_0.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J (or eV)"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant",
        "unit": "J s (or eV s)"
      },
      {
        "symbol": "nu",
        "meaning": "Incident radiation frequency",
        "unit": "Hz"
      },
      {
        "symbol": "nu_0",
        "meaning": "Threshold frequency of emitter",
        "unit": "Hz"
      }
    ],
    "validity": [
      "nu >= nu_0"
    ],
    "examApplication": "Direct calculation when threshold frequency is known without computing work function explicitly.",
    "iiserTips": "K_max is directly proportional to the difference (nu - nu_0), NOT to nu alone.",
    "commonTrap": "Assuming K_max is proportional to nu; doubling nu does NOT double K_max, it multiplies K_max by more than 2!",
    "crossRefs": [
      "vault-25-03",
      "vault-25-57",
      "vault-25-65"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-59",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Wavelength Form of Einstein's Equation",
    "latex": "K_{\\max} = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0} = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right) = hc\\left(\\frac{\\lambda_0 - \\lambda}{\\lambda \\lambda_0}\\right)",
    "description": "Formulation of Einstein's equation in terms of incident wavelength lambda and threshold cutoff wavelength lambda_0.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Maximum kinetic energy",
        "unit": "J or eV"
      },
      {
        "symbol": "hc",
        "meaning": "Planck's constant times speed of light (~1240 eV nm)",
        "unit": "eV nm or J m"
      },
      {
        "symbol": "lambda",
        "meaning": "Incident wavelength",
        "unit": "m or nm"
      },
      {
        "symbol": "lambda_0",
        "meaning": "Threshold wavelength",
        "unit": "m or nm"
      }
    ],
    "validity": [
      "lambda <= lambda_0"
    ],
    "examApplication": "Solving problems where wavelengths of light are given instead of frequencies.",
    "iiserTips": "Notice the term (lambda_0 - lambda): emission requires lambda < lambda_0 so that this difference is positive.",
    "commonTrap": "Writing (lambda - lambda_0) instead of (lambda_0 - lambda).",
    "crossRefs": [
      "vault-25-04",
      "vault-25-58",
      "vault-25-62"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-60",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Stopping Potential Form in Volts",
    "latex": "V_s = \\left(\\frac{h}{e}\\right)\\nu - \\frac{W_0}{e} = \\left(\\frac{h}{e}\\right)(\\nu - \\nu_0)",
    "description": "Expressing stopping potential directly in Volts by dividing Einstein's photoelectric equation by the elementary charge e.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "h/e",
        "meaning": "Universal slope ratio (4.136 x 10^-15 V s)",
        "unit": "V s"
      },
      {
        "symbol": "W_0/e",
        "meaning": "Work function in electron-volts converted to Volts",
        "unit": "V"
      }
    ],
    "validity": [
      "nu >= nu_0"
    ],
    "examApplication": "Direct calculation of required retarding voltage to extinguish photocurrent.",
    "iiserTips": "If incident photon energy is 4.0 eV and W_0 is 2.2 eV, then K_max = 1.8 eV, which means V_s = 1.8 V directly!",
    "commonTrap": "Multiplying or dividing by e unnecessarily when working with eV; numerically V_s in Volts equals K_max in eV.",
    "crossRefs": [
      "vault-25-17",
      "vault-25-31",
      "vault-25-61"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-61",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Stopping Potential in Wavelength Form",
    "latex": "V_s = \\frac{hc}{e}\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right) = \\frac{hc}{e}\\left(\\frac{\\lambda_0 - \\lambda}{\\lambda \\lambda_0}\\right)",
    "description": "Stopping potential as a function of incident and threshold wavelengths.",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Stopping potential",
        "unit": "V"
      },
      {
        "symbol": "hc/e",
        "meaning": "Constant (~1239.84 V nm)",
        "unit": "V nm"
      },
      {
        "symbol": "lambda, lambda_0",
        "meaning": "Incident and cutoff wavelengths",
        "unit": "nm"
      }
    ],
    "validity": [
      "lambda <= lambda_0"
    ],
    "examApplication": "Finding stopping potential directly when incident light is given in nanometers.",
    "iiserTips": "Quick formula: V_s (Volts) = 1240 / lambda(nm) - W_0(eV). Extremely fast in exams!",
    "commonTrap": "Confusing V_s with wavelength itself; check dimensional consistency.",
    "crossRefs": [
      "vault-25-35",
      "vault-25-60",
      "vault-25-62"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-62",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Convenient Numerical eV-nm Form",
    "latex": "K_{\\max}(\\text{eV}) \\approx \\frac{1239.84}{\\lambda(\\text{nm})} - W_0(\\text{eV}) \\approx \\frac{1240}{\\lambda(\\text{nm})} - W_0(\\text{eV})",
    "description": "Standard numerical calculation formula that avoids cumbersome SI powers of ten (10^-34, 10^-19, 10^8) by operating directly in eV and nanometers.",
    "variables": [
      {
        "symbol": "K_max(eV)",
        "meaning": "Maximum kinetic energy in electron-volts",
        "unit": "eV"
      },
      {
        "symbol": "lambda(nm)",
        "meaning": "Incident wavelength in nanometers",
        "unit": "nm"
      },
      {
        "symbol": "W_0(eV)",
        "meaning": "Work function in electron-volts",
        "unit": "eV"
      }
    ],
    "validity": [
      "Vacuum/air optical wavelength",
      "Precision within 0.01% with 1239.84, within 0.013% with 1240"
    ],
    "examApplication": "Essential for solving any IISER IAT numerical problem in under 30 seconds.",
    "iiserTips": "Memorize: 1240 eV nm. Example: lambda = 310 nm on Sodium (W_0 = 2.75 eV): E = 1240/310 = 4.00 eV, K_max = 4.00 - 2.75 = 1.25 eV.",
    "commonTrap": "Plugging lambda in Angstroms into 1240; if lambda is in Angstroms (e.g. 3100 A), use 12400!",
    "crossRefs": [
      "vault-25-04",
      "vault-25-14",
      "vault-25-57"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-63",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Stopping Potential Shift Under Frequency Change",
    "latex": "\\Delta V_s = V_{s,2} - V_{s,1} = \\left(\\frac{h}{e}\\right)(\\nu_2 - \\nu_1) = \\left(\\frac{h}{e}\\right)\\Delta\\nu",
    "description": "When the frequency of incident radiation is changed from nu_1 to nu_2 on the same metal, the shift in stopping potential is completely independent of the work function.",
    "variables": [
      {
        "symbol": "Delta V_s",
        "meaning": "Change in stopping potential",
        "unit": "V"
      },
      {
        "symbol": "h/e",
        "meaning": "Slope constant (4.136 x 10^-15 V s)",
        "unit": "V s"
      },
      {
        "symbol": "Delta nu",
        "meaning": "Change in incident frequency",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Both nu_1, nu_2 >= nu_0",
      "Same photocathode material"
    ],
    "examApplication": "Solving differential problems where frequency is increased by a certain delta without knowing work function.",
    "iiserTips": "Notice that W_0 completely cancels out! Delta V_s depends ONLY on Delta nu and the universal constant h/e.",
    "commonTrap": "Trying to find W_0 first when asked for Delta V_s; W_0 is unnecessary because it cancels out.",
    "crossRefs": [
      "vault-25-31",
      "vault-25-60",
      "vault-25-64"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-64",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Stopping Potential Shift Under Wavelength Change",
    "latex": "\\Delta V_s = V_{s,2} - V_{s,1} = \\frac{hc}{e}\\left(\\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_1}\\right) = \\frac{hc}{e}\\left(\\frac{\\lambda_1 - \\lambda_2}{\\lambda_1 \\lambda_2}\\right)",
    "description": "Shift in stopping potential when incident wavelength is changed from lambda_1 to lambda_2; independent of the cathode work function.",
    "variables": [
      {
        "symbol": "Delta V_s",
        "meaning": "Shift in stopping potential",
        "unit": "V"
      },
      {
        "symbol": "hc/e",
        "meaning": "Constant (~1240 V nm)",
        "unit": "V nm"
      },
      {
        "symbol": "lambda_1, lambda_2",
        "meaning": "Initial and final wavelengths",
        "unit": "nm"
      }
    ],
    "validity": [
      "Both lambda_1, lambda_2 <= lambda_0"
    ],
    "examApplication": "Finding the increase in stopping voltage when switching filters (e.g. from blue 400 nm to UV 300 nm).",
    "iiserTips": "Example: lambda_1 = 400 nm, lambda_2 = 300 nm -> Delta V_s = 1240 * (1/300 - 1/400) = 1240 * (100 / 120000) = 1.033 V.",
    "commonTrap": "Inverting the subtraction order: shorter wavelength has HIGHER stopping potential, so (1/lambda_2 - 1/lambda_1) > 0 for lambda_2 < lambda_1.",
    "crossRefs": [
      "vault-25-61",
      "vault-25-63"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-65",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Effect of Frequency Doubling on Maximum Kinetic Energy",
    "latex": "K_{\\max}' = h(2\\nu) - W_0 = 2(h\\nu - W_0) + W_0 = 2 K_{\\max} + W_0 > 2 K_{\\max}",
    "description": "When the frequency of incident radiation is doubled, the new maximum kinetic energy becomes MORE THAN DOUBLE the original maximum kinetic energy.",
    "variables": [
      {
        "symbol": "K_max'",
        "meaning": "New maximum kinetic energy after frequency is doubled",
        "unit": "eV or J"
      },
      {
        "symbol": "K_max",
        "meaning": "Original maximum kinetic energy",
        "unit": "eV or J"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the metal (> 0)",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "nu >= nu_0"
    ],
    "examApplication": "One of the most famous multiple-choice conceptual traps in competitive entrance exams.",
    "iiserTips": "Since W_0 > 0, K_max' = 2*K_max + W_0 is strictly GREATER than 2*K_max! Never select 'doubles'.",
    "commonTrap": "Option 'Maximum kinetic energy is doubled' is a classic distractor trap; the correct answer is 'more than doubled'.",
    "crossRefs": [
      "vault-25-57",
      "vault-25-58",
      "vault-25-66"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-66",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Effect of Frequency Doubling on Stopping Potential",
    "latex": "V_s' = 2 V_s + \\frac{W_0}{e} > 2 V_s",
    "description": "Doubling incident radiation frequency results in a stopping potential that is strictly more than twice the original stopping potential.",
    "variables": [
      {
        "symbol": "V_s'",
        "meaning": "New stopping potential",
        "unit": "V"
      },
      {
        "symbol": "V_s",
        "meaning": "Initial stopping potential",
        "unit": "V"
      },
      {
        "symbol": "W_0/e",
        "meaning": "Work function in volts",
        "unit": "V"
      }
    ],
    "validity": [
      "nu >= nu_0"
    ],
    "examApplication": "Quick identification of correct option in ratio and scaling questions.",
    "iiserTips": "Analogous to K_max: V_s' = 2*V_s + W_0/e. Stopping potential is more than doubled.",
    "commonTrap": "Assuming stopping potential scales linearly from origin; because of the non-zero intercept -W_0/e, it does not scale proportionally.",
    "crossRefs": [
      "vault-25-60",
      "vault-25-65"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-67",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Physical Non-Negative Kinetic Energy Constraint",
    "latex": "K_{\\max} = \\max\\left(0, \\, h\\nu - W_0\\right) = \\begin{cases} h\\nu - W_0 & \\nu \\ge \\nu_0 \\\\ 0 & \\nu < \\nu_0 \\end{cases}",
    "description": "Kinetic energy cannot physically be negative; if photon energy is less than the work function, no electron escape is physically possible.",
    "variables": [
      {
        "symbol": "K_max",
        "meaning": "Physical maximum kinetic energy",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Fundamental physical law: kinetic energy is semi-positive definite"
    ],
    "examApplication": "Catching trick questions where photon energy is deliberately chosen smaller than work function.",
    "iiserTips": "If h*nu = 2.0 eV and W_0 = 3.5 eV, K_max is NOT -1.5 eV; it is 0 (no emission occurs).",
    "commonTrap": "Blindly plugging numbers into formula and getting a negative answer without realizing emission ceased.",
    "crossRefs": [
      "vault-25-08",
      "vault-25-13",
      "vault-25-57"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-68",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Kinetic Energy Distribution Inside Real Metals",
    "latex": "K_e = h\\nu - W_0 - E_{\\text{loss}} \\implies 0 \\le K_e \\le K_{\\max}",
    "description": "Photoelectrons excited beneath the surface lose energy E_loss through inelastic electron-electron and electron-phonon scattering before reaching the vacuum interface.",
    "variables": [
      {
        "symbol": "K_e",
        "meaning": "Kinetic energy of escaping electron",
        "unit": "eV or J"
      },
      {
        "symbol": "E_loss",
        "meaning": "Energy dissipated in inelastic collisions (E_loss >= 0)",
        "unit": "eV"
      },
      {
        "symbol": "K_max",
        "meaning": "Upper bound corresponding to E_loss = 0",
        "unit": "eV"
      }
    ],
    "validity": [
      "Bulk metal targets under UV/visible illumination"
    ],
    "examApplication": "Explaining why photoelectron spectroscopy (PES) reveals a continuous energy distribution.",
    "iiserTips": "K_max corresponds to electrons from the Fermi level that experience zero collision loss (E_loss = 0).",
    "commonTrap": "Assuming all electrons come from the Fermi edge with zero energy loss.",
    "crossRefs": [
      "vault-25-18",
      "vault-25-26",
      "vault-25-56"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-69",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Maximum Speed of Ejected Photoelectron",
    "latex": "v_{\\max} = \\sqrt{\\frac{2(h\\nu - W_0)}{m_e}} = \\sqrt{\\frac{2hc}{m_e}\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)}",
    "description": "Complete kinematic expression relating the incident photon frequency or wavelength directly to the maximum ejection speed of the photoelectron.",
    "variables": [
      {
        "symbol": "v_max",
        "meaning": "Maximum photoelectron speed",
        "unit": "m/s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass (9.109 x 10^-31 kg)",
        "unit": "kg"
      },
      {
        "symbol": "h nu - W_0",
        "meaning": "Net kinetic energy in Joules",
        "unit": "J"
      }
    ],
    "validity": [
      "Non-relativistic limit (v_max << c)",
      "Vacuum environment"
    ],
    "examApplication": "Calculating the speed of the fastest photoelectrons emitted from a metallic target.",
    "iiserTips": "Always convert net energy (h*nu - W_0) to Joules before computing speed in m/s!",
    "commonTrap": "Plugging (h*nu - W_0) in eV directly into sqrt(2*E/m_e) without multiplying by 1.602 x 10^-19 J/eV.",
    "crossRefs": [
      "vault-25-18",
      "vault-25-19",
      "vault-25-57"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-70",
    "chapterId": 25,
    "moduleId": 5,
    "category": "Einstein Equation",
    "title": "Threshold Wavelength Criterion for Specified Metal",
    "latex": "\\lambda_{\\text{incident}} \\le \\lambda_{\\max} = \\lambda_0 = \\frac{hc}{W_0} \\approx \\frac{1240\\text{ eV}\\cdot\\text{nm}}{W_0(\\text{eV})}",
    "description": "The exact threshold cutoff wavelength for any target metal above which photoelectric emission is strictly forbidden.",
    "variables": [
      {
        "symbol": "lambda_incident",
        "meaning": "Incident radiation wavelength",
        "unit": "nm"
      },
      {
        "symbol": "lambda_0",
        "meaning": "Maximum allowable wavelength for emission",
        "unit": "nm"
      },
      {
        "symbol": "W_0",
        "meaning": "Work function of the target metal",
        "unit": "eV"
      }
    ],
    "validity": [
      "Single photon photoelectric effect"
    ],
    "examApplication": "Determining if a given light source (e.g. red 650 nm, yellow 580 nm, violet 400 nm) can eject electrons.",
    "iiserTips": "If lambda_0 = 450 nm, only light with lambda <= 450 nm will cause emission. 500 nm will fail completely.",
    "commonTrap": "Thinking lambda >= lambda_0 causes emission; remember lambda and energy are INVERSELY related.",
    "crossRefs": [
      "vault-25-04",
      "vault-25-08",
      "vault-25-14"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-71",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Energy of a Photon",
    "latex": "E = h\\nu = \\frac{hc}{\\lambda} = \\hbar \\omega",
    "description": "The fundamental quantum of energy carried by a single photon of electromagnetic radiation.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Energy of photon",
        "unit": "J or eV"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant (6.626 x 10^-34 J s)",
        "unit": "J s"
      },
      {
        "symbol": "hbar",
        "meaning": "Reduced Planck's constant (h / 2 pi ~ 1.055 x 10^-34 J s)",
        "unit": "J s"
      },
      {
        "symbol": "omega",
        "meaning": "Angular frequency (2 pi nu)",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Universal across all electromagnetic frequencies from radio to gamma rays",
      "Vacuum and medium propagation"
    ],
    "examApplication": "Direct conversion between wavelength, frequency, and photon energy.",
    "iiserTips": "When light passes into a medium of refractive index n, frequency nu remains CONSTANT, so photon energy E = h*nu is UNCHANGED!",
    "commonTrap": "Thinking photon energy decreases in water because wavelength shortens; frequency remains constant so energy is invariant.",
    "crossRefs": [
      "vault-25-72",
      "vault-25-73",
      "vault-25-75"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-72",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Linear Momentum of a Photon",
    "latex": "p = \\frac{E}{c} = \\frac{h}{\\lambda} = \\hbar k",
    "description": "Although a photon has zero rest mass, it carries well-defined linear momentum proportional to its frequency and inversely proportional to its wavelength.",
    "variables": [
      {
        "symbol": "p",
        "meaning": "Photon linear momentum",
        "unit": "kg m/s (or N s)"
      },
      {
        "symbol": "E",
        "meaning": "Photon energy",
        "unit": "J"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light (3 x 10^8 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "k",
        "meaning": "Wave number (2 pi / lambda)",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Electromagnetic radiation in vacuum",
      "Relativistic energy-momentum relation with m_0 = 0"
    ],
    "examApplication": "Calculating recoil momentum of atoms upon photon emission/absorption, and radiation pressure.",
    "iiserTips": "For a photon, p = E/c. For a massive particle, p = m*v = sqrt(2*m*K) (non-relativistic). Do NOT confuse the two!",
    "commonTrap": "Using p = m*v for a photon; a photon has no rest mass, so p must be computed as h/lambda or E/c.",
    "crossRefs": [
      "vault-25-71",
      "vault-25-73",
      "vault-25-86"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-73",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Zero Invariant Rest Mass of Photon",
    "latex": "m_0 = 0 \\implies E^2 = p^2 c^2 + m_0^2 c^4 = p^2 c^2 \\implies E = pc",
    "description": "A photon has strictly zero invariant rest mass. It always travels at the speed of light c in vacuum in all inertial reference frames.",
    "variables": [
      {
        "symbol": "m_0",
        "meaning": "Invariant rest mass of photon",
        "unit": "kg (strictly 0)"
      },
      {
        "symbol": "E",
        "meaning": "Total relativistic energy",
        "unit": "J"
      },
      {
        "symbol": "p",
        "meaning": "Relativistic momentum",
        "unit": "kg m/s"
      }
    ],
    "validity": [
      "Special relativity and Standard Model of particle physics",
      "Experimental upper limit m_photon < 10^-54 kg"
    ],
    "examApplication": "Questions testing the relativistic relation between energy and momentum for massless vs massive particles.",
    "iiserTips": "A stationary photon cannot exist. Rest mass is strictly zero. If asked for 'effective moving mass', it is m_eff = E/c^2 = h*nu/c^2.",
    "commonTrap": "Saying photon mass is zero without specifying REST mass; its rest mass is zero, but it carries momentum and energy.",
    "crossRefs": [
      "vault-25-71",
      "vault-25-72",
      "vault-25-74"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-74",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Speed Invariance & Frame Independence",
    "latex": "v_{\\text{photon}} = c \\approx 2.99792458 \\times 10^8\\text{ m/s} \\quad (\\text{independent of source or observer velocity})",
    "description": "The speed of a photon in vacuum is an absolute universal constant, completely independent of the motion of the emitting source or the detecting observer.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "m/s"
      }
    ],
    "validity": [
      "All inertial frames (Einstein's second postulate of special relativity)"
    ],
    "examApplication": "Testing relativistic misconceptions: a rocket moving at 0.5c fires a laser; the speed of the emitted photons is c, NOT 1.5c!",
    "iiserTips": "Photons travel at c regardless of source velocity. Only frequency and wavelength Doppler shift; speed is strictly invariant.",
    "commonTrap": "Adding source velocity to photon speed (e.g. c + v); photon speed is always c in vacuum.",
    "crossRefs": [
      "vault-25-71",
      "vault-25-73"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-75",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Total Energy of N Photons",
    "latex": "E_{\\text{total}} = N h\\nu = N \\frac{hc}{\\lambda}",
    "description": "The total electromagnetic energy carried by an ensemble of N monochromatic photons of frequency nu.",
    "variables": [
      {
        "symbol": "E_total",
        "meaning": "Total optical energy",
        "unit": "J"
      },
      {
        "symbol": "N",
        "meaning": "Number of photons",
        "unit": "count"
      },
      {
        "symbol": "h nu",
        "meaning": "Energy of a single photon",
        "unit": "J"
      }
    ],
    "validity": [
      "Monochromatic light beam"
    ],
    "examApplication": "Calculating the number of photons in a laser pulse or emitted per second by a light bulb.",
    "iiserTips": "N = E_total / (h*nu) = (E_total * lambda) / (hc).",
    "commonTrap": "Forgetting to convert single photon energy to Joules before dividing total energy in Joules.",
    "crossRefs": [
      "vault-25-71",
      "vault-25-76"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-76",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Photon Emission Rate from Monochromatic Source",
    "latex": "\\dot{N}_\\gamma = \\frac{dN_\\gamma}{dt} = \\frac{P}{h\\nu} = \\frac{P \\lambda}{hc}",
    "description": "The number of photons emitted per second by a light source of optical radiant power P at wavelength lambda.",
    "variables": [
      {
        "symbol": "dN_gamma / dt",
        "meaning": "Photon emission rate",
        "unit": "photons/s"
      },
      {
        "symbol": "P",
        "meaning": "Optical power of the source",
        "unit": "W (J/s)"
      },
      {
        "symbol": "lambda",
        "meaning": "Wavelength of emitted light",
        "unit": "m or nm"
      },
      {
        "symbol": "hc",
        "meaning": "hc product (~1.986 x 10^-25 J m)",
        "unit": "J m"
      }
    ],
    "validity": [
      "Steady state continuous emission",
      "Monochromatic output"
    ],
    "examApplication": "Standard numerical calculation on lamp output and photon arrival rates.",
    "iiserTips": "Quick mental shortcut: at lambda = 600 nm, 1 Watt of optical power corresponds to ~ 3.0 x 10^18 photons per second.",
    "commonTrap": "Using electrical input power of bulb instead of radiant optical power when efficiency is specified.",
    "crossRefs": [
      "vault-25-75",
      "vault-25-78",
      "vault-25-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-77",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Inverse-Square Law for Point Source Intensity",
    "latex": "\\mathcal{I}(r) = \\frac{P}{4\\pi r^2} \\implies \\mathcal{I} \\propto \\frac{1}{r^2}",
    "description": "For an isotropic point source emitting power P, the intensity (energy flux) at distance r drops inversely as the square of the distance.",
    "variables": [
      {
        "symbol": "I(r)",
        "meaning": "Intensity at distance r",
        "unit": "W/m^2"
      },
      {
        "symbol": "P",
        "meaning": "Total emitted radiant power",
        "unit": "W"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from point source",
        "unit": "m"
      }
    ],
    "validity": [
      "Point source in uniform isotropic 3D medium",
      "No atmospheric attenuation"
    ],
    "examApplication": "Relating photocurrent to the distance of a point lamp from the photocathode.",
    "iiserTips": "If distance is doubled (r -> 2r), intensity drops to 1/4, so saturation photocurrent drops to 1/4! But V_s is unchanged.",
    "commonTrap": "Thinking doubling distance changes stopping potential; stopping potential is completely unaffected by distance.",
    "crossRefs": [
      "vault-25-16",
      "vault-25-24",
      "vault-25-78"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-78",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Photon Flux Density",
    "latex": "\\Phi_\\gamma = \\frac{\\mathcal{I}}{h\\nu} = \\frac{\\mathcal{I}\\lambda}{hc} = \\frac{P}{4\\pi r^2 h\\nu}",
    "description": "The number of photons striking a unit area of target per second; directly governs the collision rate with target electrons.",
    "variables": [
      {
        "symbol": "Phi_gamma",
        "meaning": "Photon flux density",
        "unit": "photons / (m^2 s)"
      },
      {
        "symbol": "I",
        "meaning": "Beam intensity",
        "unit": "W/m^2"
      },
      {
        "symbol": "h nu",
        "meaning": "Energy of a single photon",
        "unit": "J"
      }
    ],
    "validity": [
      "Normal incidence on detector surface"
    ],
    "examApplication": "Calculating photon strike rate on photocells and solar cells.",
    "iiserTips": "Photocurrent is directly proportional to photon flux density Phi_gamma.",
    "commonTrap": "Confusing total photon rate (photons/s) with photon flux density (photons/m^2/s).",
    "crossRefs": [
      "vault-25-76",
      "vault-25-77",
      "vault-25-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-79",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Quantum Efficiency of Photocathode",
    "latex": "\\eta_q = \\frac{\\dot{N}_e}{\\dot{N}_\\gamma} = \\frac{\\text{Photoelectrons emitted per second}}{\\text{Photons incident per second}} \\times 100\\%",
    "description": "The fraction of incident photons that successfully eject a photoelectron into the vacuum; typically ranges from 0.1% to 10% for standard metal photocathodes.",
    "variables": [
      {
        "symbol": "eta_q",
        "meaning": "Quantum efficiency",
        "unit": "dimensionless (or %)"
      },
      {
        "symbol": "N_e_dot",
        "meaning": "Rate of emitted photoelectrons",
        "unit": "electrons/s"
      },
      {
        "symbol": "N_gamma_dot",
        "meaning": "Rate of incident photons",
        "unit": "photons/s"
      }
    ],
    "validity": [
      "nu >= nu_0",
      "Monochromatic incident beam"
    ],
    "examApplication": "Calculating actual photocurrent when a realistic efficiency (e.g. 1 in 1000 photons ejections) is specified.",
    "iiserTips": "Most photons are reflected or dissipate energy as heat via electron collisions without ejecting an electron.",
    "commonTrap": "Assuming 100% quantum efficiency unless explicitly stated in the problem.",
    "crossRefs": [
      "vault-25-15",
      "vault-25-76",
      "vault-25-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-80",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Saturation Current from Incident Optical Power",
    "latex": "I_{\\text{sat}} = \\eta_q \\cdot e \\cdot \\dot{N}_\\gamma = \\eta_q \\cdot e \\cdot \\left(\\frac{P \\lambda}{hc}\\right) = \\eta_q \\cdot e \\cdot \\left(\\frac{P}{h\\nu}\\right)",
    "description": "Master equation connecting optical power, incident wavelength, quantum efficiency, and the resulting saturation photocurrent.",
    "variables": [
      {
        "symbol": "I_sat",
        "meaning": "Saturation photocurrent",
        "unit": "A"
      },
      {
        "symbol": "eta_q",
        "meaning": "Quantum efficiency (e.g. 0.01 for 1%)",
        "unit": "fraction"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "P",
        "meaning": "Optical power incident on cathode",
        "unit": "W"
      },
      {
        "symbol": "lambda",
        "meaning": "Wavelength of radiation",
        "unit": "m"
      }
    ],
    "validity": [
      "nu >= nu_0",
      "Sufficiently positive collector bias V_C >> 0"
    ],
    "examApplication": "Comprehensive numerical problem linking power to microamperes.",
    "iiserTips": "At fixed optical power P, saturation current is proportional to lambda: longer wavelength = lower photon energy = MORE photons = higher current (as long as lambda <= lambda_0)!",
    "commonTrap": "Thinking shorter wavelength gives more current at fixed power; shorter wavelength photons have MORE energy, so FEWER photons exist at fixed power!",
    "crossRefs": [
      "vault-25-15",
      "vault-25-16",
      "vault-25-76",
      "vault-25-79"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-81",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Radiation Force & Pressure on Normal Absorbing Surface",
    "latex": "F_{\\text{abs}} = \\frac{P}{c} \\quad \\text{and} \\quad P_{\\text{rad,abs}} = \\frac{\\mathcal{I}}{c}",
    "description": "When a beam of light is completely absorbed by a surface at normal incidence, each photon transfers its full momentum p = E/c.",
    "variables": [
      {
        "symbol": "F_abs",
        "meaning": "Radiation force on absorbing surface",
        "unit": "N"
      },
      {
        "symbol": "P_rad,abs",
        "meaning": "Radiation pressure on absorbing surface",
        "unit": "N/m^2 (Pa)"
      },
      {
        "symbol": "P",
        "meaning": "Incident optical power",
        "unit": "W"
      },
      {
        "symbol": "I",
        "meaning": "Beam intensity",
        "unit": "W/m^2"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Normal incidence (theta = 0)",
      "Perfect blackbody absorption (absorptivity A = 1, reflectivity R = 0)"
    ],
    "examApplication": "Calculating the mechanical force exerted by laser beams or solar radiation on absorbing targets.",
    "iiserTips": "Momentum transferred per photon is Delta p = p_initial - 0 = h/lambda. Force = rate of momentum change = P/c.",
    "commonTrap": "Using 2P/c for an absorbing surface; factor of 2 applies ONLY for reflecting surfaces.",
    "crossRefs": [
      "vault-25-72",
      "vault-25-82",
      "vault-25-83"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-82",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Radiation Force & Pressure on Normal Reflecting Surface",
    "latex": "F_{\\text{refl}} = \\frac{2P}{c} \\quad \\text{and} \\quad P_{\\text{rad,refl}} = \\frac{2\\mathcal{I}}{c}",
    "description": "When light reflects normally from a perfect mirror, each photon reverses its momentum: Delta p = p - (-p) = 2p, doubling the force and radiation pressure compared to an absorbing surface.",
    "variables": [
      {
        "symbol": "F_refl",
        "meaning": "Radiation force on perfect mirror",
        "unit": "N"
      },
      {
        "symbol": "P_rad,refl",
        "meaning": "Radiation pressure on perfect mirror",
        "unit": "Pa"
      },
      {
        "symbol": "P",
        "meaning": "Incident optical power",
        "unit": "W"
      },
      {
        "symbol": "I",
        "meaning": "Incident intensity",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Normal incidence (theta = 0)",
      "100% specular reflection (reflectivity R = 1)"
    ],
    "examApplication": "Solar sails, laser levitation of mirrors, and optical tweezers.",
    "iiserTips": "Reflecting surfaces experience TWICE the force of absorbing surfaces because photons bounce back, imparting double momentum.",
    "commonTrap": "Forgetting the factor of 2 for reflecting surfaces.",
    "crossRefs": [
      "vault-25-72",
      "vault-25-81",
      "vault-25-83"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-83",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Radiation Force on Surface with Arbitrary Reflectivity",
    "latex": "F = \\frac{P}{c}(1 + R) \\quad \\text{and} \\quad P_{\\text{rad}} = \\frac{\\mathcal{I}}{c}(1 + R)",
    "description": "Generalized formula for normal incidence on a surface with reflection coefficient R (where 0 <= R <= 1) and absorption fraction (1 - R).",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Net radiation force",
        "unit": "N"
      },
      {
        "symbol": "P_rad",
        "meaning": "Net radiation pressure",
        "unit": "Pa"
      },
      {
        "symbol": "R",
        "meaning": "Reflection coefficient (fraction of energy reflected)",
        "unit": "fraction"
      },
      {
        "symbol": "P",
        "meaning": "Total incident beam power",
        "unit": "W"
      }
    ],
    "validity": [
      "Normal incidence",
      "No transmission (opaque surface: R + A = 1)"
    ],
    "examApplication": "Real-world surfaces where reflectivity is between 0 and 1 (e.g. R = 0.6).",
    "iiserTips": "Check boundary cases: R = 0 gives P/c (absorbing), R = 1 gives 2P/c (reflecting).",
    "commonTrap": "Confusing reflectivity R with radius; R is the fraction of energy reflected.",
    "crossRefs": [
      "vault-25-81",
      "vault-25-82",
      "vault-25-84"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-84",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Radiation Pressure at Oblique Incidence",
    "latex": "P_{\\text{rad}} = \\frac{\\mathcal{I}}{c}\\cos^2\\theta \\, (1 + R)",
    "description": "Pressure exerted by light incident at angle theta with the surface normal. One cos(theta) factor comes from projected area; the second cos(theta) factor comes from momentum component normal to the surface.",
    "variables": [
      {
        "symbol": "P_rad",
        "meaning": "Normal radiation pressure",
        "unit": "Pa"
      },
      {
        "symbol": "theta",
        "meaning": "Angle of incidence measured from surface normal",
        "unit": "rad or deg"
      },
      {
        "symbol": "R",
        "meaning": "Surface reflectivity",
        "unit": "fraction"
      },
      {
        "symbol": "I",
        "meaning": "Beam intensity (in beam cross-section)",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Specular reflection",
      "Planar boundary"
    ],
    "examApplication": "Calculating pressure on tilted solar panels and angled reflective sails.",
    "iiserTips": "Notice the cos^2(theta) dependence! For normal incidence (theta = 0), cos^2(0) = 1. For grazing incidence (theta = 90 deg), pressure vanishes.",
    "commonTrap": "Using cos(theta) instead of cos^2(theta); the double cosine arises because both effective area and normal momentum component project as cos(theta).",
    "crossRefs": [
      "vault-25-81",
      "vault-25-82",
      "vault-25-83"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-85",
    "chapterId": 25,
    "moduleId": 6,
    "category": "The Photon",
    "title": "Compton Scattering Formula",
    "latex": "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta) = \\lambda_C (1 - \\cos\\theta)",
    "description": "Relativistic elastic collision between an X-ray/gamma-ray photon and an essentially free electron, resulting in wavelength shift Delta lambda.",
    "variables": [
      {
        "symbol": "Delta lambda",
        "meaning": "Compton wavelength shift",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "lambda_C",
        "meaning": "Compton wavelength of electron (h / (m_e c) ~ 0.02426 Angstrom)",
        "unit": "Angstrom"
      },
      {
        "symbol": "theta",
        "meaning": "Photon scattering angle",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Free or loosely bound electron (binding energy << photon energy)",
      "Relativistic momentum-energy conservation"
    ],
    "examApplication": "Proving that photons carry momentum and obey relativistic elastic collision mechanics.",
    "iiserTips": "Maximum wavelength shift occurs for backward scattering (theta = 180 deg): Delta lambda_max = 2 * lambda_C ~ 0.0485 Angstrom.",
    "commonTrap": "Thinking Compton shift depends on incident wavelength; Delta lambda depends ONLY on scattering angle theta!",
    "crossRefs": [
      "vault-25-72",
      "vault-25-73"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-86",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "The Fundamental de Broglie Hypothesis",
    "latex": "\\lambda_{\\text{dB}} = \\frac{h}{p} = \\frac{h}{m v}",
    "description": "Louis de Broglie's revolutionary 1924 postulate: every moving material particle with momentum p possesses an associated wave nature with wavelength lambda = h/p.",
    "variables": [
      {
        "symbol": "lambda_dB",
        "meaning": "de Broglie wavelength of matter wave",
        "unit": "m"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant (6.626 x 10^-34 J s)",
        "unit": "J s"
      },
      {
        "symbol": "p",
        "meaning": "Linear momentum of particle (m * v)",
        "unit": "kg m/s"
      },
      {
        "symbol": "m",
        "meaning": "Mass of moving particle",
        "unit": "kg"
      },
      {
        "symbol": "v",
        "meaning": "Speed of particle",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Universal across all matter: electrons, protons, atoms, macro objects",
      "Non-relativistic speed (v << c) for p = m*v"
    ],
    "examApplication": "The core governing equation for all matter-wave questions in IISER IAT.",
    "iiserTips": "Symmetry of nature: if radiation has particle nature, matter must have wave nature. Nobel Prize 1929.",
    "commonTrap": "Using relativistic formula when non-relativistic suffices, or confusing particle velocity with speed of light c.",
    "crossRefs": [
      "vault-25-72",
      "vault-25-87",
      "vault-25-88"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-87",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "de Broglie Wavelength via Kinetic Energy",
    "latex": "\\lambda_{\\text{dB}} = \\frac{h}{\\sqrt{2mK}}",
    "description": "Expressing matter wavelength in terms of particle mass and mechanical kinetic energy K, using the non-relativistic relation p = sqrt(2*m*K).",
    "variables": [
      {
        "symbol": "lambda_dB",
        "meaning": "de Broglie wavelength",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Mass of particle",
        "unit": "kg"
      },
      {
        "symbol": "K",
        "meaning": "Kinetic energy of particle",
        "unit": "J"
      }
    ],
    "validity": [
      "Non-relativistic domain (K << m c^2)"
    ],
    "examApplication": "Comparing wavelengths of different particles having the same kinetic energy.",
    "iiserTips": "For particles of EQUAL kinetic energy, lambda is inversely proportional to sqrt(m): lambda_1 / lambda_2 = sqrt(m_2 / m_1). Lighter particles have longer matter wavelengths!",
    "commonTrap": "Plugging K in eV directly into the formula without multiplying by 1.602 x 10^-19 J.",
    "crossRefs": [
      "vault-25-86",
      "vault-25-88",
      "vault-25-95"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-88",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Charged Particle Accelerated Through Potential Difference",
    "latex": "\\lambda_{\\text{dB}} = \\frac{h}{\\sqrt{2 m q V}}",
    "description": "General formula for any particle of mass m and charge q accelerated from rest through an electric potential difference V.",
    "variables": [
      {
        "symbol": "lambda_dB",
        "meaning": "de Broglie wavelength",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Mass of charged particle",
        "unit": "kg"
      },
      {
        "symbol": "q",
        "meaning": "Magnitude of electric charge",
        "unit": "C"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating potential difference",
        "unit": "V"
      }
    ],
    "validity": [
      "Accelerated from rest (initial K = 0)",
      "Non-relativistic speeds (q*V << m*c^2)"
    ],
    "examApplication": "Universal starting point for deriving electron, proton, deuteron, and alpha particle formulas.",
    "iiserTips": "For same accelerating voltage V, lambda is inversely proportional to sqrt(m * q).",
    "commonTrap": "Forgetting the particle charge q (e.g. for alpha particle, q = 2e, m = 4m_p).",
    "crossRefs": [
      "vault-25-87",
      "vault-25-89",
      "vault-25-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-89",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Accelerated Electron Wavelength Formula",
    "latex": "\\lambda_e = \\frac{h}{\\sqrt{2 m_e e V}} \\approx \\frac{1.227}{\\sqrt{V(\\text{V})}}\\text{ nm} = \\frac{12.27}{\\sqrt{V(\\text{V})}}\\text{ \\AA}",
    "description": "Standard numerical formula for electrons accelerated from rest through potential difference V in Volts.",
    "variables": [
      {
        "symbol": "lambda_e",
        "meaning": "Electron de Broglie wavelength",
        "unit": "Angstrom or nm"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating voltage in Volts",
        "unit": "V"
      }
    ],
    "validity": [
      "Electrons accelerated from rest",
      "Non-relativistic domain (V < 10 kV)"
    ],
    "examApplication": "Used in ~80% of all de Broglie wavelength numerical problems on IISER IAT and JEE.",
    "iiserTips": "Memorize: 12.27 / sqrt(V) in Angstroms, or 1.227 / sqrt(V) in nm. Example: for V = 100 V, lambda = 12.27 / 10 = 1.227 Angstrom = 0.1227 nm.",
    "commonTrap": "Applying 12.27 / sqrt(V) to protons or alpha particles; this constant applies ONLY to electrons!",
    "crossRefs": [
      "vault-25-88",
      "vault-25-90",
      "vault-25-97"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-90",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Accelerated Proton Wavelength Formula",
    "latex": "\\lambda_p = \\frac{h}{\\sqrt{2 m_p e V}} \\approx \\frac{0.286}{\\sqrt{V(\\text{V})}}\\text{ \\AA} = \\frac{0.0286}{\\sqrt{V(\\text{V})}}\\text{ nm}",
    "description": "Numerical shortcut for a proton (mass m_p ~ 1836 m_e, charge +e) accelerated from rest through potential difference V.",
    "variables": [
      {
        "symbol": "lambda_p",
        "meaning": "Proton de Broglie wavelength",
        "unit": "Angstrom"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Proton accelerated from rest",
      "Non-relativistic domain"
    ],
    "examApplication": "Quick calculation for proton beams in particle accelerators.",
    "iiserTips": "Since m_p ~ 1836 m_e, lambda_p = lambda_e / sqrt(1836) = 12.27 / 42.85 ~ 0.286 Angstrom / sqrt(V).",
    "commonTrap": "Forgetting that proton is ~1836 times heavier than electron, giving a wavelength ~43 times smaller.",
    "crossRefs": [
      "vault-25-88",
      "vault-25-89",
      "vault-25-91"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-91",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Accelerated Deuteron Wavelength Formula",
    "latex": "\\lambda_d = \\frac{h}{\\sqrt{2 m_d e V}} \\approx \\frac{h}{\\sqrt{2(2m_p) e V}} \\approx \\frac{0.202}{\\sqrt{V(\\text{V})}}\\text{ \\AA}",
    "description": "Numerical shortcut for a deuteron (1 proton + 1 neutron, mass ~ 2 m_p, charge +e) accelerated from rest.",
    "variables": [
      {
        "symbol": "lambda_d",
        "meaning": "Deuteron de Broglie wavelength",
        "unit": "Angstrom"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Deuteron accelerated from rest",
      "Non-relativistic domain"
    ],
    "examApplication": "Comparing proton vs deuteron matter wavelengths under identical accelerating voltages.",
    "iiserTips": "lambda_d = lambda_p / sqrt(2) = 0.286 / 1.414 ~ 0.202 Angstrom / sqrt(V).",
    "commonTrap": "Confusing deuteron charge: deuteron charge is +1e (same as proton), only mass is doubled.",
    "crossRefs": [
      "vault-25-90",
      "vault-25-92",
      "vault-25-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-92",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Accelerated Alpha Particle Wavelength Formula",
    "latex": "\\lambda_\\alpha = \\frac{h}{\\sqrt{2 m_\\alpha q_\\alpha V}} \\approx \\frac{h}{\\sqrt{2(4m_p)(2e)V}} \\approx \\frac{0.101}{\\sqrt{V(\\text{V})}}\\text{ \\AA}",
    "description": "Numerical formula for an alpha particle (Helium-4 nucleus, mass ~ 4 m_p, charge +2e) accelerated through voltage V.",
    "variables": [
      {
        "symbol": "lambda_alpha",
        "meaning": "Alpha particle de Broglie wavelength",
        "unit": "Angstrom"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Alpha particle accelerated from rest",
      "Non-relativistic domain"
    ],
    "examApplication": "Ranking wavelength ratios across electron, proton, deuteron, and alpha particle.",
    "iiserTips": "The product m*q for alpha is (4 m_p) * (2 e) = 8 m_p e. Therefore lambda_alpha = lambda_p / sqrt(8) = 0.286 / 2.828 ~ 0.101 Angstrom / sqrt(V).",
    "commonTrap": "Using q = 1e for alpha particle instead of q = 2e, leading to wrong factor of sqrt(4) instead of sqrt(8).",
    "crossRefs": [
      "vault-25-90",
      "vault-25-91",
      "vault-25-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-93",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Thermal de Broglie Wavelength for Gas Molecule",
    "latex": "\\lambda_{\\text{thermal}} = \\frac{h}{\\sqrt{3 m k_B T}}",
    "description": "The matter wavelength of an uncharged atom or gas molecule at absolute temperature T, based on mean 3D thermal kinetic energy K = (3/2) k_B T.",
    "variables": [
      {
        "symbol": "lambda_thermal",
        "meaning": "Thermal de Broglie wavelength",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "m",
        "meaning": "Mass of single atom/molecule",
        "unit": "kg"
      },
      {
        "symbol": "k_B",
        "meaning": "Boltzmann constant (1.381 x 10^-23 J/K)",
        "unit": "J/K"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Thermal equilibrium at temperature T",
      "Monoatomic ideal gas approximation"
    ],
    "examApplication": "Bose-Einstein condensation onset criterion (when lambda_thermal ~ interatomic spacing) and thermal neutron physics.",
    "iiserTips": "Substitute K = (3/2) k_B T into lambda = h / sqrt(2 m K) -> the 2 cancels: sqrt(2 * m * (3/2) k_B T) = sqrt(3 m k_B T).",
    "commonTrap": "Using 1/2 k_B T instead of 3/2 k_B T; in 3D translational motion, average kinetic energy is 3/2 k_B T.",
    "crossRefs": [
      "vault-25-87",
      "vault-25-94"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-94",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Thermal Neutron de Broglie Wavelength",
    "latex": "\\lambda_n \\approx \\frac{0.286}{\\sqrt{E_n(\\text{eV})}}\\text{ \\AA} \\approx \\frac{1.78\\text{ \\AA}}{\\sqrt{T(\\text{K})/300\\text{ K}}} \\approx \\frac{30.8}{\\sqrt{T(\\text{K})}}\\text{ \\AA}",
    "description": "Neutrons in thermal equilibrium with a moderator at 300 K possess kinetic energy ~ 0.025 eV, producing de Broglie wavelengths ~ 1.78 Angstrom, matching crystal lattice spacing.",
    "variables": [
      {
        "symbol": "lambda_n",
        "meaning": "Thermal neutron wavelength",
        "unit": "Angstrom"
      },
      {
        "symbol": "E_n",
        "meaning": "Kinetic energy of neutron",
        "unit": "eV"
      },
      {
        "symbol": "T",
        "meaning": "Moderator temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Thermalized neutrons in reactor beamports"
    ],
    "examApplication": "Explaining why thermal neutrons are ideal probes for crystal diffraction and neutron scattering spectroscopy.",
    "iiserTips": "Neutrons are uncharged so they cannot be accelerated by electric fields; their energy is controlled by temperature moderators.",
    "commonTrap": "Attempting to use q*V for neutrons; neutrons have zero charge (q = 0) so electric fields do no work on them!",
    "crossRefs": [
      "vault-25-87",
      "vault-25-93",
      "vault-25-98"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-95",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Wavelength Comparison at Equal Kinetic Energy",
    "latex": "\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{m_2}{m_1}} \\quad (\\text{for } K_1 = K_2)",
    "description": "When two particles possess the exact same mechanical kinetic energy, their de Broglie wavelengths are inversely proportional to the square root of their masses.",
    "variables": [
      {
        "symbol": "lambda_1, lambda_2",
        "meaning": "Matter wavelengths of particles 1 and 2",
        "unit": "m"
      },
      {
        "symbol": "m_1, m_2",
        "meaning": "Masses of the two particles",
        "unit": "kg"
      }
    ],
    "validity": [
      "Equal kinetic energy K_1 = K_2",
      "Non-relativistic speeds"
    ],
    "examApplication": "Rapidly finding ratios of electron to proton or alpha particle wavelengths.",
    "iiserTips": "For equal KE, electron vs proton: lambda_e / lambda_p = sqrt(m_p / m_e) ~ sqrt(1836) ~ 42.85. The electron has a ~43 times longer wavelength!",
    "commonTrap": "Inverting the mass ratio; remember that the lighter particle has the LONGER wavelength for equal KE.",
    "crossRefs": [
      "vault-25-87",
      "vault-25-96"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-96",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Wavelength Comparison at Equal Accelerating Potential",
    "latex": "\\lambda_p : \\lambda_d : \\lambda_\\alpha = \\frac{1}{\\sqrt{m_p q_p}} : \\frac{1}{\\sqrt{m_d q_d}} : \\frac{1}{\\sqrt{m_\\alpha q_\\alpha}} = 1 : \\frac{1}{\\sqrt{2}} : \\frac{1}{\\sqrt{8}} = 2\\sqrt{2} : 2 : 1",
    "description": "Master ratio of de Broglie wavelengths for proton, deuteron, and alpha particle accelerated from rest through the exact same potential difference V.",
    "variables": [
      {
        "symbol": "m_p, m_d, m_alpha",
        "meaning": "Masses in ratio 1 : 2 : 4",
        "unit": "m_p"
      },
      {
        "symbol": "q_p, q_d, q_alpha",
        "meaning": "Charges in ratio 1 : 1 : 2",
        "unit": "e"
      },
      {
        "symbol": "m * q",
        "meaning": "Mass-charge products in ratio 1 : 2 : 8",
        "unit": "m_p e"
      }
    ],
    "validity": [
      "Same accelerating potential V applied to all particles",
      "Initial kinetic energy = 0"
    ],
    "examApplication": "Classic IISER IAT / JEE question testing ratios of matter wavelengths.",
    "iiserTips": "Memorize: lambda_p : lambda_d : lambda_alpha = 1 : 1/sqrt(2) : 1/(2*sqrt(2)). Proton has the longest, alpha has the shortest.",
    "commonTrap": "Forgetting that alpha has charge +2e, leading to wrong 1:2:4 ratio instead of 1:2:8 in the radicand.",
    "crossRefs": [
      "vault-25-90",
      "vault-25-91",
      "vault-25-92"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-97",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Relativistic de Broglie Wavelength of Electron",
    "latex": "\\lambda_{\\text{rel}} = \\frac{h}{\\sqrt{2 m_0 e V \\left(1 + \\frac{e V}{2 m_0 c^2}\\right)}} = \\frac{\\lambda_{\\text{non-rel}}}{\\sqrt{1 + \\frac{V}{1.022 \\times 10^6\\text{ V}}}}",
    "description": "Relativistic correction to the electron de Broglie wavelength required when accelerating voltage exceeds 10 kV (e.g. in transmission electron microscopes at 100-300 kV).",
    "variables": [
      {
        "symbol": "lambda_rel",
        "meaning": "Exact relativistic de Broglie wavelength",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "m_0 c^2",
        "meaning": "Electron rest mass energy (~ 0.511 MeV = 511 keV)",
        "unit": "eV"
      },
      {
        "symbol": "V",
        "meaning": "Accelerating voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "High voltage electron accelerators (V > 10 kV)",
      "Exact for all voltages"
    ],
    "examApplication": "Calculating accurate wavelengths in Transmission Electron Microscopy (TEM) operating at 100 kV to 300 kV.",
    "iiserTips": "At V = 100 kV, non-rel formula gives 0.0388 Angstrom, but relativistic formula gives 0.0370 Angstrom (~ 5% error).",
    "commonTrap": "Using non-relativistic formula 12.27 / sqrt(V) for 100 kV electrons; relativistic correction is significant (~5%).",
    "crossRefs": [
      "vault-25-89",
      "vault-25-100"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-25-98",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Davisson-Germer Experiment Bragg Condition",
    "latex": "2 d \\sin\\phi = n \\lambda_{\\text{dB}} \\quad (\\text{with } n = 1)",
    "description": "The historic 1927 experiment confirming the wave nature of electrons by scattering an electron beam off the atomic crystal lattice planes of Nickel, verifying Bragg's diffraction law.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "Interplanar lattice spacing of Nickel crystal (0.91 Angstrom)",
        "unit": "Angstrom"
      },
      {
        "symbol": "phi",
        "meaning": "Glancing angle with the atomic Bragg planes (65 deg at resonance)",
        "unit": "deg"
      },
      {
        "symbol": "n",
        "meaning": "Order of diffraction (n = 1)",
        "unit": "integer"
      },
      {
        "symbol": "lambda_dB",
        "meaning": "Calculated electron matter wavelength",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "Davisson-Germer apparatus with single crystal Nickel target",
      "Accelerating potential V = 54 V"
    ],
    "examApplication": "Experimental proof of de Broglie hypothesis (1937 Nobel Prize in Physics).",
    "iiserTips": "Bragg wavelength: lambda = 2 * (0.91 A) * sin(65 deg) = 1.65 Angstrom. de Broglie theoretical wavelength: lambda = 12.27 / sqrt(54) = 1.67 Angstrom! Stunning 1% agreement.",
    "commonTrap": "Using the scattering angle theta = 50 deg in Bragg's law instead of the glancing angle phi = 65 deg!",
    "crossRefs": [
      "vault-25-89",
      "vault-25-99"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-99",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Scattering Angle vs Glancing Angle in Davisson-Germer",
    "latex": "\\phi = 90^\\circ - \\frac{\\theta}{2} = \\frac{180^\\circ - \\theta}{2} \\implies \\text{For } \\theta = 50^\\circ, \\, \\phi = 65^\\circ",
    "description": "Crucial geometric relation between the detector scattering angle theta (angle between incident and scattered beams) and the glancing angle phi (angle with the crystal Bragg lattice planes).",
    "variables": [
      {
        "symbol": "theta",
        "meaning": "Scattering angle measured by the movable Faraday collector",
        "unit": "deg (50 deg)"
      },
      {
        "symbol": "phi",
        "meaning": "Glancing angle with atomic lattice planes",
        "unit": "deg (65 deg)"
      }
    ],
    "validity": [
      "Specular reflection geometry from atomic surface planes"
    ],
    "examApplication": "Avoiding the #1 calculation trap in Davisson-Germer questions.",
    "iiserTips": "In Davisson-Germer: theta + 2*phi = 180 deg -> phi = (180 - theta)/2. For theta = 50 deg, phi = 65 deg.",
    "commonTrap": "Plugging theta = 50 deg directly into 2*d*sin(theta); that will give the wrong answer and lose 4 marks!",
    "crossRefs": [
      "vault-25-98"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-100",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Electron Microscope Resolving Power",
    "latex": "\\text{Limit of Resolution } d_{\\min} \\approx \\frac{\\lambda_e}{2 \\text{NA}} \\implies \\text{Resolving Power } R = \\frac{1}{d_{\\min}} \\propto \\frac{1}{\\lambda_e} \\propto \\sqrt{V}",
    "description": "Because accelerated electrons have wavelengths ~10^5 times shorter than visible light, electron microscopes achieve magnification up to 10^6x and sub-angstrom spatial resolution.",
    "variables": [
      {
        "symbol": "d_min",
        "meaning": "Minimum resolvable distance (Abbe diffraction limit)",
        "unit": "nm or Angstrom"
      },
      {
        "symbol": "R",
        "meaning": "Resolving power",
        "unit": "m^-1"
      },
      {
        "symbol": "lambda_e",
        "meaning": "Electron de Broglie wavelength (~ 0.04 Angstrom at 100 kV)",
        "unit": "Angstrom"
      },
      {
        "symbol": "NA",
        "meaning": "Numerical aperture of electromagnetic lens",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Transmission Electron Microscope (TEM) and Scanning Electron Microscope (SEM)"
    ],
    "examApplication": "Explaining the technological superiority of electron microscopy over optical microscopy.",
    "iiserTips": "Resolving power is directly proportional to sqrt(V): quadrupling accelerating voltage doubles resolving power.",
    "commonTrap": "Confusing limit of resolution (smaller is better) with resolving power (larger is better).",
    "crossRefs": [
      "vault-25-89",
      "vault-25-97"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-25-101",
    "chapterId": 25,
    "moduleId": 7,
    "category": "Matter Waves",
    "title": "Heisenberg Uncertainty Relation for Matter Waves",
    "latex": "\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi} \\quad \\text{and} \\quad \\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}",
    "description": "Direct consequence of the wave nature of matter: it is impossible to determine simultaneously both the exact position and exact momentum of a quantum particle.",
    "variables": [
      {
        "symbol": "Delta x",
        "meaning": "Uncertainty in position",
        "unit": "m"
      },
      {
        "symbol": "Delta p_x",
        "meaning": "Uncertainty in linear momentum",
        "unit": "kg m/s"
      },
      {
        "symbol": "hbar",
        "meaning": "h / (2 pi) ~ 1.05457 x 10^-34 J s",
        "unit": "J s"
      },
      {
        "symbol": "Delta E",
        "meaning": "Uncertainty in energy state",
        "unit": "J"
      },
      {
        "symbol": "Delta t",
        "meaning": "Lifetime of state",
        "unit": "s"
      }
    ],
    "validity": [
      "Fundamental principle of quantum mechanics",
      "Holds for all particles and fields"
    ],
    "examApplication": "Proving why electrons cannot reside inside the atomic nucleus, and calculating zero-point energies.",
    "iiserTips": "If an electron is confined inside a nucleus of radius 10^-14 m, Delta p implies a kinetic energy > 20 MeV, ruling out nuclear electrons.",
    "commonTrap": "Attributing uncertainty to clumsy experimental instruments; it is an intrinsic physical property of matter waves.",
    "crossRefs": [
      "vault-25-86",
      "vault-25-87"
    ],
    "isHighYield": true
  }
];

export const TABLE_01_WORK_FUNCTIONS = [
  {
    "metal": "Cesium (Cs)",
    "workFunctionEV": 2.14,
    "workFunctionJ": "3.43 x 10^-19",
    "thresholdFreqHz": "5.16 x 10^14",
    "thresholdWavelengthNM": 579.4,
    "thresholdWavelengthA": 5794,
    "spectralRegion": "Visible (Yellow-Green)",
    "notes": "Lowest work function among elemental metals; highly responsive to visible light"
  },
  {
    "metal": "Potassium (K)",
    "workFunctionEV": 2.3,
    "workFunctionJ": "3.68 x 10^-19",
    "thresholdFreqHz": "5.55 x 10^14",
    "thresholdWavelengthNM": 539.1,
    "thresholdWavelengthA": 5391,
    "spectralRegion": "Visible (Green)",
    "notes": "Alkali metal photocathode standard in phototubes"
  },
  {
    "metal": "Sodium (Na)",
    "workFunctionEV": 2.75,
    "workFunctionJ": "4.41 x 10^-19",
    "thresholdFreqHz": "6.65 x 10^14",
    "thresholdWavelengthNM": 450.9,
    "thresholdWavelengthA": 4509,
    "spectralRegion": "Visible (Blue)",
    "notes": "Millikan's primary target for his 1916 precision determination of Planck's constant"
  },
  {
    "metal": "Calcium (Ca)",
    "workFunctionEV": 3.2,
    "workFunctionJ": "5.13 x 10^-19",
    "thresholdFreqHz": "7.73 x 10^14",
    "thresholdWavelengthNM": 387.5,
    "thresholdWavelengthA": 3875,
    "spectralRegion": "Near Ultraviolet",
    "notes": "Alkaline earth metal, boundary between visible and UV response"
  },
  {
    "metal": "Magnesium (Mg)",
    "workFunctionEV": 3.68,
    "workFunctionJ": "5.90 x 10^-19",
    "thresholdFreqHz": "8.89 x 10^14",
    "thresholdWavelengthNM": 337.0,
    "thresholdWavelengthA": 3370,
    "spectralRegion": "Near Ultraviolet",
    "notes": "Requires ultraviolet radiation; immune to visible illumination"
  },
  {
    "metal": "Aluminum (Al)",
    "workFunctionEV": 4.28,
    "workFunctionJ": "6.86 x 10^-19",
    "thresholdFreqHz": "1.03 x 10^15",
    "thresholdWavelengthNM": 289.7,
    "thresholdWavelengthA": 2897,
    "spectralRegion": "Mid Ultraviolet",
    "notes": "Readily forms insulating oxide layer in air, raising apparent threshold"
  },
  {
    "metal": "Zinc (Zn)",
    "workFunctionEV": 4.31,
    "workFunctionJ": "6.91 x 10^-19",
    "thresholdFreqHz": "1.04 x 10^15",
    "thresholdWavelengthNM": 287.7,
    "thresholdWavelengthA": 2877,
    "spectralRegion": "Mid Ultraviolet",
    "notes": "Hertz & Hallwachs historical plate; glass envelope blocks discharge"
  },
  {
    "metal": "Iron (Fe)",
    "workFunctionEV": 4.5,
    "workFunctionJ": "7.21 x 10^-19",
    "thresholdFreqHz": "1.09 x 10^15",
    "thresholdWavelengthNM": 275.5,
    "thresholdWavelengthA": 2755,
    "spectralRegion": "Mid Ultraviolet",
    "notes": "Transition metal with dense d-band conduction states"
  },
  {
    "metal": "Copper (Cu)",
    "workFunctionEV": 4.65,
    "workFunctionJ": "7.45 x 10^-19",
    "thresholdFreqHz": "1.12 x 10^15",
    "thresholdWavelengthNM": 266.6,
    "thresholdWavelengthA": 2666,
    "spectralRegion": "Deep Ultraviolet",
    "notes": "Widely used in electron guns and photocathodes driven by quadrupled Nd:YAG lasers"
  },
  {
    "metal": "Silver (Ag)",
    "workFunctionEV": 4.7,
    "workFunctionJ": "7.53 x 10^-19",
    "thresholdFreqHz": "1.14 x 10^15",
    "thresholdWavelengthNM": 263.8,
    "thresholdWavelengthA": 2638,
    "spectralRegion": "Deep Ultraviolet",
    "notes": "High electrical conductivity; UV photoemission used in surface science"
  },
  {
    "metal": "Gold (Au)",
    "workFunctionEV": 5.1,
    "workFunctionJ": "8.17 x 10^-19",
    "thresholdFreqHz": "1.23 x 10^15",
    "thresholdWavelengthNM": 243.1,
    "thresholdWavelengthA": 2431,
    "spectralRegion": "Deep Ultraviolet",
    "notes": "Chemically inert; reference electrode in contact potential difference measurements"
  },
  {
    "metal": "Platinum (Pt)",
    "workFunctionEV": 5.65,
    "workFunctionJ": "9.05 x 10^-19",
    "thresholdFreqHz": "1.36 x 10^15",
    "thresholdWavelengthNM": 219.5,
    "thresholdWavelengthA": 2195,
    "spectralRegion": "Far Ultraviolet",
    "notes": "Highest work function among standard elemental metals; completely unaffected by visible light"
  }
];

export const TABLE_02_EMISSION_MECHANISMS = [
  {
    "mechanism": "Thermionic Emission",
    "energySource": "Thermal energy (high filament temperature)",
    "governingEquation": "J = A_R T^2 exp(-W_0 / (k_B T))",
    "typicalOperatingScale": "T > 1800 K to 2500 K",
    "controllingFactor": "Filament temperature and cathode work function",
    "practicalApplications": "Cathode Ray Tubes (CRT), vacuum triodes, X-ray tube filaments, electron guns",
    "iiserTrap": "Confusing heating with light illumination; thermionic current varies exponentially with T, not light intensity"
  },
  {
    "mechanism": "Field / Cold Emission",
    "energySource": "Intense electrostatic field (~10^8 V/m)",
    "governingEquation": "J = C_1 E^2 exp(-C_2 W_0^(3/2) / E)",
    "typicalOperatingScale": "E ~ 10^8 to 10^9 V/m at sharp nanotip",
    "controllingFactor": "Tip radius of curvature and applied high voltage",
    "practicalApplications": "Field Emission Scanning Electron Microscopes (FE-SEM), Scanning Tunneling Microscopes (STM)",
    "iiserTrap": "Assuming field emission requires heat; it is cold emission relying on quantum mechanical tunneling"
  },
  {
    "mechanism": "Photoelectric Emission",
    "energySource": "Electromagnetic radiation (photons)",
    "governingEquation": "h nu = W_0 + K_max",
    "typicalOperatingScale": "nu >= nu_0 (optical, UV, or X-ray photons)",
    "controllingFactor": "Photon energy (frequency) and photon arrival rate (intensity)",
    "practicalApplications": "Phototubes, solar photovoltaic cells, light meters, night vision image intensifiers",
    "iiserTrap": "Believing high intensity can cause emission if nu < nu_0; single photon condition is strictly nu >= nu_0"
  },
  {
    "mechanism": "Secondary Emission",
    "energySource": "Kinetic energy of incident primary electrons/ions",
    "governingEquation": "delta = I_secondary / I_primary",
    "typicalOperatingScale": "Primary beam energy 100 eV to 1000 eV",
    "controllingFactor": "Primary particle kinetic energy and target surface work function",
    "practicalApplications": "Photomultiplier Tube (PMT) dynode cascades, electron multipliers, image orthicons",
    "iiserTrap": "Assuming yield delta cannot exceed 1; PMT dynodes typically achieve delta = 4 to 6 per stage"
  }
];

export const TABLE_03_WAVE_VS_QUANTUM = [
  {
    "parameter": "Time Lag (Illumination to Emission)",
    "classicalWavePrediction": "Continuous wave energy spreads across millions of atoms. Significant time lag Delta t ~ hours to days required to accumulate W_0.",
    "experimentalReality": "Instantaneous emission: Delta t < 10^-9 s (~10^-15 s to 10^-11 s) even at extremely weak light intensities.",
    "quantumExplanation": "Energy is localized in discrete quanta (photons). A photon transfers its entire energy h*nu to a single electron in a single instantaneous collision.",
    "criticalDiscrepancy": "Factor of ~ 10^12 discrepancy between classical expectation and experimental reality."
  },
  {
    "parameter": "Dependence of K_max on Intensity",
    "classicalWavePrediction": "Greater light intensity means larger electric field amplitude E_0, which should impart greater acceleration and higher K_max to electrons.",
    "experimentalReality": "K_max is completely independent of light intensity. Brighter light produces identical maximum kinetic energy.",
    "quantumExplanation": "Increasing intensity increases photon flux (photons per second), ejecting more electrons, but each individual photon still carries the same energy h*nu.",
    "criticalDiscrepancy": "Classical predicts dK_max/dI > 0; experiment proves dK_max/dI = 0."
  },
  {
    "parameter": "Threshold Frequency (nu_0)",
    "classicalWavePrediction": "No threshold frequency exists. Radiation of ANY frequency should cause emission if light is made sufficiently intense or allowed to shine long enough.",
    "experimentalReality": "Strict cutoff frequency nu_0. If nu < nu_0, zero electrons are emitted regardless of intensity, exposure time, or beam focus.",
    "quantumExplanation": "Each photon must possess energy h*nu >= W_0 in a single quantum event. If h*nu < W_0, no individual photon can liberate an electron.",
    "criticalDiscrepancy": "Classical theory completely fails to provide any mathematical mechanism for a frequency threshold."
  },
  {
    "parameter": "Photocurrent vs Intensity",
    "classicalWavePrediction": "Continuous absorption implies current should increase nonlinearly and exhibit complex threshold dynamics depending on illumination time.",
    "experimentalReality": "Photocurrent I_ph is strictly linear with incident intensity I across many orders of magnitude.",
    "quantumExplanation": "One photon ejects one electron. Doubling photon arrival rate doubles the number of single-electron ejections per second: I_sat proportional to I.",
    "criticalDiscrepancy": "Exact one-to-one linear quantum proportionality verified experimentally."
  }
];

export const TABLE_04_PHOTOELECTRIC_SLOPES = [
  {
    "graphPlot": "V_s vs nu (Stopping potential vs frequency)",
    "equationForm": "V_s = (h/e) nu - (W_0/e)",
    "slopeExpression": "h / e",
    "numericalSlope": "4.136 x 10^-15 V s",
    "slopeUniversality": "UNIVERSAL (Identical for all materials)",
    "xIntercept": "nu_0 (Threshold frequency)",
    "yIntercept": "-W_0 / e (Negative work function in Volts)",
    "iiserPitfall": "Assuming different metals have different slopes; all lines are strictly parallel!"
  },
  {
    "graphPlot": "K_max vs nu (Kinetic energy vs frequency in Joules)",
    "equationForm": "K_max = h nu - W_0",
    "slopeExpression": "h",
    "numericalSlope": "6.626 x 10^-34 J s",
    "slopeUniversality": "UNIVERSAL (Universal constant h)",
    "xIntercept": "nu_0 (Threshold frequency)",
    "yIntercept": "-W_0 (Negative work function in Joules)",
    "iiserPitfall": "Confusing slope h (in J s) with slope h/e (in V s); check y-axis units carefully!"
  },
  {
    "graphPlot": "K_max vs nu (Kinetic energy vs frequency in eV)",
    "equationForm": "K_max(eV) = (h/e) nu - W_0(eV)",
    "slopeExpression": "h / e",
    "numericalSlope": "4.136 x 10^-15 eV s",
    "slopeUniversality": "UNIVERSAL",
    "xIntercept": "nu_0 (Threshold frequency)",
    "yIntercept": "-W_0(eV)",
    "iiserPitfall": "Notice that when energy is in eV, the numerical slope equals h/e!"
  },
  {
    "graphPlot": "V_s vs 1/lambda (Stopping potential vs inverse wavelength)",
    "equationForm": "V_s = (hc/e)(1/lambda) - (W_0/e)",
    "slopeExpression": "hc / e",
    "numericalSlope": "1239.84 V nm = 1.24 x 10^-6 V m",
    "slopeUniversality": "UNIVERSAL (Identical for all materials)",
    "xIntercept": "1 / lambda_0 (Inverse threshold wavelength)",
    "yIntercept": "-W_0 / e",
    "iiserPitfall": "Plotting V_s vs lambda yields a hyperbola; only V_s vs 1/lambda gives a straight line!"
  },
  {
    "graphPlot": "K_max vs 1/lambda (Kinetic energy vs inverse wavelength in Joules)",
    "equationForm": "K_max = hc(1/lambda) - W_0",
    "slopeExpression": "hc",
    "numericalSlope": "1.986 x 10^-25 J m",
    "slopeUniversality": "UNIVERSAL",
    "xIntercept": "1 / lambda_0",
    "yIntercept": "-W_0",
    "iiserPitfall": "In eV nm units, the slope is simply 1240 eV nm."
  },
  {
    "graphPlot": "Photocurrent vs Anode Voltage (I-V curve family)",
    "equationForm": "I = I(V_C) parameterized by Intensity I",
    "slopeExpression": "dI/dV near V_C = 0",
    "numericalSlope": "Dynamical phototube conductance",
    "slopeUniversality": "Geometry dependent",
    "xIntercept": "-V_s (Identical for all intensities of same frequency)",
    "yIntercept": "I(0) > 0 (Finite current at zero bias)",
    "iiserPitfall": "Thinking I-V curves start at origin; current is non-zero at V=0 and vanishes only at -V_s."
  }
];

export const TABLE_05_PHOTON_PROPERTIES = [
  {
    "quantity": "Energy",
    "formula": "E = h nu = hc / lambda = hbar omega",
    "siUnit": "Joule (J) [or eV]",
    "electronComparison": "E_total = gamma m_e c^2 (includes rest mass energy 511 keV)",
    "relativisticStatus": "Frame dependent (Doppler shifts with observer velocity)",
    "examPitfall": "Energy in a refractive medium remains h*nu because frequency nu does not change upon refraction"
  },
  {
    "quantity": "Linear Momentum",
    "formula": "p = E / c = h / lambda = hbar k",
    "siUnit": "kg m/s (or N s)",
    "electronComparison": "p = gamma m_e v (non-rel: p = m_e v = sqrt(2 m_e K))",
    "relativisticStatus": "Frame dependent; strictly non-zero for any finite energy",
    "examPitfall": "Do NOT use p = m*v for a photon; photon has zero rest mass, so p = h/lambda = E/c"
  },
  {
    "quantity": "Invariant Rest Mass",
    "formula": "m_0 = 0",
    "siUnit": "kg (strictly zero)",
    "electronComparison": "m_e = 9.10938 x 10^-31 kg = 0.511 MeV/c^2",
    "relativisticStatus": "Lorentz invariant scalar",
    "examPitfall": "Photons can never be at rest; they always travel at speed c in vacuum in all inertial reference frames"
  },
  {
    "quantity": "Vacuum Speed",
    "formula": "v = c = 1 / sqrt(mu_0 epsilon_0)",
    "siUnit": "m/s (2.99792458 x 10^8 m/s)",
    "electronComparison": "v_e < c strictly (bounded by speed of light)",
    "relativisticStatus": "Absolute universal invariant across all inertial frames",
    "examPitfall": "Adding source velocity to photon speed (c + v) violates special relativity; speed is always c in vacuum"
  },
  {
    "quantity": "Electric Charge",
    "formula": "q = 0",
    "siUnit": "Coulomb (strictly neutral)",
    "electronComparison": "q_e = -e = -1.60218 x 10^-19 C",
    "relativisticStatus": "Invariant scalar",
    "examPitfall": "Photons are NOT deflected by static electric or magnetic fields; electrons are readily deflected"
  },
  {
    "quantity": "Spin Angular Momentum",
    "formula": "S = 1 hbar (Boson)",
    "siUnit": "J s",
    "electronComparison": "S = 1/2 hbar (Fermion)",
    "relativisticStatus": "Intrinsic quantum number",
    "examPitfall": "Photons obey Bose-Einstein statistics (can occupy same quantum state, as in lasers); electrons obey Pauli exclusion"
  },
  {
    "quantity": "Photon Number Conservation",
    "formula": "NOT conserved (can be created/absorbed)",
    "siUnit": "Count",
    "electronComparison": "Conserved (electron lepton number conservation)",
    "relativisticStatus": "Variable in quantum electrodynamics",
    "examPitfall": "In photoelectric and Compton scattering, photon count is NOT conserved (unlike particle collisions)"
  }
];

export const TABLE_06_MATTER_WAVES_MASTER = [
  {
    "particle": "General Particle (known velocity v)",
    "givenParameters": "Mass m, speed v",
    "exactFormula": "lambda = h / (m v)",
    "practicalFormula": "lambda = h / (m v)",
    "numericalCoefficient": "h = 6.626 x 10^-34 J s",
    "typicalRegime": "v << c (non-relativistic)",
    "trap": "Do not substitute c for v; v is the actual mechanical particle speed"
  },
  {
    "particle": "General Particle (known kinetic energy K)",
    "givenParameters": "Mass m, kinetic energy K",
    "exactFormula": "lambda = h / sqrt(2 m K)",
    "practicalFormula": "lambda = h / sqrt(2 m K)",
    "numericalCoefficient": "sqrt(2m)",
    "typicalRegime": "K in Joules: multiply eV by 1.602 x 10^-19",
    "trap": "Plugging K in eV directly into sqrt without converting to Joules"
  },
  {
    "particle": "Accelerated Electron",
    "givenParameters": "Accelerating voltage V",
    "exactFormula": "lambda_e = h / sqrt(2 m_e e V)",
    "practicalFormula": "lambda_e = 12.27 / sqrt(V) Angstrom = 1.227 / sqrt(V) nm",
    "numericalCoefficient": "12.27 V^(1/2) Angstrom",
    "typicalRegime": "V < 10 kV (non-relativistic)",
    "trap": "Applying 12.27 / sqrt(V) to protons or alpha particles; it applies ONLY to electrons"
  },
  {
    "particle": "Accelerated Proton",
    "givenParameters": "Accelerating voltage V",
    "exactFormula": "lambda_p = h / sqrt(2 m_p e V)",
    "practicalFormula": "lambda_p = 0.286 / sqrt(V) Angstrom = 0.0286 / sqrt(V) nm",
    "numericalCoefficient": "0.286 V^(1/2) Angstrom",
    "typicalRegime": "m_p = 1836.15 m_e",
    "trap": "Wavelength is 42.85 times smaller than electron at same voltage V"
  },
  {
    "particle": "Accelerated Deuteron",
    "givenParameters": "Accelerating voltage V",
    "exactFormula": "lambda_d = h / sqrt(2 (2m_p) e V)",
    "practicalFormula": "lambda_d = 0.202 / sqrt(V) Angstrom",
    "numericalCoefficient": "0.202 V^(1/2) Angstrom",
    "typicalRegime": "m_d = 2 m_p, q_d = +e",
    "trap": "Deuteron charge is +1e, NOT +2e; only mass is doubled"
  },
  {
    "particle": "Accelerated Alpha Particle",
    "givenParameters": "Accelerating voltage V",
    "exactFormula": "lambda_alpha = h / sqrt(2 (4m_p) (2e) V)",
    "practicalFormula": "lambda_alpha = 0.101 / sqrt(V) Angstrom",
    "numericalCoefficient": "0.101 V^(1/2) Angstrom",
    "typicalRegime": "m_alpha = 4 m_p, q_alpha = +2e",
    "trap": "Product m*q = 8 m_p e, so lambda_alpha = lambda_p / sqrt(8) = lambda_p / 2.828"
  },
  {
    "particle": "Thermal Gas Molecule / Atom",
    "givenParameters": "Temperature T (Kelvin)",
    "exactFormula": "lambda = h / sqrt(3 m k_B T)",
    "practicalFormula": "lambda = h / sqrt(3 m k_B T)",
    "numericalCoefficient": "k_B = 1.381 x 10^-23 J/K",
    "typicalRegime": "Translational 3D KE: K = (3/2) k_B T",
    "trap": "Using (1/2) k_B T instead of (3/2) k_B T; the factor 2 cancels under the square root"
  },
  {
    "particle": "Thermal Neutron",
    "givenParameters": "Moderator temperature T",
    "exactFormula": "lambda_n = h / sqrt(3 m_n k_B T)",
    "practicalFormula": "lambda_n ~ 1.78 Angstrom / sqrt(T / 300 K)",
    "numericalCoefficient": "1.78 Angstrom at 300 K",
    "typicalRegime": "Thermal energy ~ 0.025 eV",
    "trap": "Neutrons have zero charge, so they CANNOT be accelerated by electric voltage V"
  }
];

export const TABLE_07_DAVISSON_GERMER = [
  {
    "parameter": "Target Crystal",
    "valueOrFormula": "High-purity Nickel (single crystal)",
    "physicalSignificance": "Regular periodic lattice acts as a three-dimensional reflection diffraction grating for electron matter waves",
    "methodRole": "Experimental apparatus setup"
  },
  {
    "parameter": "Lattice Interplanar Spacing (d)",
    "valueOrFormula": "d = 0.91 Angstrom = 0.091 nm",
    "physicalSignificance": "Determined independently using X-ray diffraction techniques (Bragg spectrometry)",
    "methodRole": "Structural constant of Ni crystal"
  },
  {
    "parameter": "Accelerating Potential Difference (V)",
    "valueOrFormula": "V = 54 Volts",
    "physicalSignificance": "Specific accelerating voltage where the prominent diffraction peak (constructive interference) reaches maximum intensity",
    "methodRole": "Tuned electron kinetic energy (54 eV)"
  },
  {
    "parameter": "Scattering Angle (theta)",
    "valueOrFormula": "theta = 50 degrees",
    "physicalSignificance": "Angle between the incident electron beam and the scattered electron beam detected by the movable Faraday collector",
    "methodRole": "Measured directly on protractor scale"
  },
  {
    "parameter": "Glancing Angle (phi)",
    "valueOrFormula": "phi = (180 - theta) / 2 = 65 degrees",
    "physicalSignificance": "Angle made by the electron beam with the atomic Bragg reflecting lattice planes",
    "methodRole": "Geometric conversion: phi = 90 - theta/2"
  },
  {
    "parameter": "Bragg's Law Diffraction Order",
    "valueOrFormula": "n = 1 (First-order principal maximum)",
    "physicalSignificance": "Constructive interference condition for path difference between adjacent crystal atomic planes",
    "methodRole": "2 d sin(phi) = n lambda"
  },
  {
    "parameter": "Experimental Wavelength from Bragg's Law",
    "valueOrFormula": "lambda = 2 d sin(phi) = 2(0.91 A) sin(65 deg) = 1.65 Angstrom",
    "physicalSignificance": "Direct experimental measurement of electron matter wavelength purely from diffraction geometry",
    "methodRole": "Experimental verification of wave behavior"
  },
  {
    "parameter": "Theoretical de Broglie Wavelength",
    "valueOrFormula": "lambda = 12.27 / sqrt(54 V) = 12.27 / 7.348 = 1.67 Angstrom",
    "physicalSignificance": "Pure theoretical prediction based on de Broglie's lambda = h / p hypothesis",
    "methodRole": "Theoretical benchmark"
  },
  {
    "parameter": "Experimental vs Theoretical Agreement",
    "valueOrFormula": "|1.65 A - 1.67 A| / 1.67 A ~ 1.2% error",
    "physicalSignificance": "Spectacular experimental confirmation of wave mechanics; earned Davisson and G.P. Thomson the 1937 Nobel Prize",
    "methodRole": "Definitive validation of de Broglie hypothesis"
  }
];

export const TABLE_08_PHYSICAL_CONSTANTS = [
  {
    "constant": "Planck's Constant",
    "symbol": "h",
    "siValue": "6.62607015 x 10^-34 J s",
    "atomicValue": "4.135667 x 10^-15 eV s",
    "handyCombination": "hc = 1239.84 eV nm = 1240 eV nm",
    "speedMentalShortcut": "Use 1240 eV nm for wavelength-energy conversions"
  },
  {
    "constant": "Reduced Planck Constant",
    "symbol": "hbar = h / (2 pi)",
    "siValue": "1.0545718 x 10^-34 J s",
    "atomicValue": "6.582119 x 10^-16 eV s",
    "handyCombination": "hbar c = 197.327 eV nm",
    "speedMentalShortcut": "Essential in Heisenberg uncertainty: Delta x Delta p >= hbar / 2"
  },
  {
    "constant": "Speed of Light in Vacuum",
    "symbol": "c",
    "siValue": "299792458 m/s (~ 3 x 10^8 m/s)",
    "atomicValue": "3.00 x 10^17 nm/s",
    "handyCombination": "c = 1 / sqrt(mu_0 epsilon_0)",
    "speedMentalShortcut": "Exact defined constant since 1983 SI definition"
  },
  {
    "constant": "Elementary Charge",
    "symbol": "e",
    "siValue": "1.602176634 x 10^-19 C",
    "atomicValue": "1 e",
    "handyCombination": "h / e = 4.1357 x 10^-15 V s",
    "speedMentalShortcut": "Slope of V_s vs nu is numerically 4.14 x 10^-15 V s"
  },
  {
    "constant": "Electron Rest Mass",
    "symbol": "m_e",
    "siValue": "9.1093837 x 10^-31 kg",
    "atomicValue": "0.5109989 MeV/c^2 = 511 keV/c^2",
    "handyCombination": "m_e c^2 = 511 keV",
    "speedMentalShortcut": "Relativistic effects negligible if electron energy < 10 keV"
  },
  {
    "constant": "Proton Rest Mass",
    "symbol": "m_p",
    "siValue": "1.6726219 x 10^-27 kg",
    "atomicValue": "938.272 MeV/c^2",
    "handyCombination": "m_p / m_e = 1836.15",
    "speedMentalShortcut": "sqrt(m_p / m_e) ~ 42.85: electron matter wave is ~43x larger than proton at same KE"
  },
  {
    "constant": "Neutron Rest Mass",
    "symbol": "m_n",
    "siValue": "1.6749275 x 10^-27 kg",
    "atomicValue": "939.565 MeV/c^2",
    "handyCombination": "m_n ~ m_p (within 0.14%)",
    "speedMentalShortcut": "Thermal neutron at 300 K has lambda ~ 1.78 Angstrom"
  },
  {
    "constant": "Boltzmann Constant",
    "symbol": "k_B",
    "siValue": "1.380649 x 10^-23 J/K",
    "atomicValue": "8.617333 x 10^-5 eV/K",
    "handyCombination": "k_B T (at 300 K) = 0.02585 eV (~ 1/40 eV)",
    "speedMentalShortcut": "Thermal energy at room temperature is ~ 26 meV = 0.026 eV"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "insight-01",
    "category": "Intensity vs Frequency",
    "severity": "critical",
    "title": "Intensity Does Not Change Stopping Potential",
    "description": "Increasing the intensity of monochromatic light increases the number of photons per second, which increases the saturation photocurrent, but leaves the stopping potential V_s and maximum kinetic energy K_max completely unchanged.",
    "wrongAssumption": "Brighter light imparts more energy to each electron, increasing the required stopping voltage.",
    "correctRule": "Stopping potential depends solely on incident frequency nu and the metal work function W_0: V_s = (h/e)nu - W_0/e. Intensity has zero effect on V_s.",
    "trapScenario": "A student doubles the intensity of UV light on a sodium cathode and predicts stopping potential will double. In reality, V_s remains exactly the same."
  },
  {
    "id": "insight-02",
    "category": "Frequency Doubling",
    "severity": "critical",
    "title": "Doubling Frequency More Than Doubles K_max",
    "description": "Because K_max = h*nu - W_0 with W_0 > 0, doubling the frequency yields K_max' = h(2nu) - W_0 = 2(h*nu - W_0) + W_0 = 2*K_max + W_0 > 2*K_max.",
    "wrongAssumption": "Maximum kinetic energy is proportional to frequency, so doubling frequency doubles K_max.",
    "correctRule": "K_max' = 2*K_max + W_0. Because W_0 > 0, K_max' is strictly GREATER than twice K_max.",
    "trapScenario": "An exam question asks: 'If frequency of incident light is doubled, what happens to maximum kinetic energy?' Options often include 'doubles'. The correct choice is 'more than doubles'."
  },
  {
    "id": "insight-03",
    "category": "Threshold Condition",
    "severity": "critical",
    "title": "Sub-Threshold Light Never Emits Regardless of Intensity or Time",
    "description": "If incident frequency is below the threshold frequency (nu < nu_0) or wavelength is above threshold (lambda > lambda_0), no photoelectric emission occurs, even with a megawatt laser shining for days.",
    "wrongAssumption": "A very intense beam or long exposure time will allow electrons to accumulate enough energy to escape.",
    "correctRule": "Photoelectric absorption is a single-photon event: if h*nu < W_0, no individual photon has sufficient energy to liberate an electron.",
    "trapScenario": "High-power 1000 W red laser (650 nm, 1.91 eV) directed at zinc plate (W_0 = 4.31 eV). Zero electrons are emitted, whereas a 0.001 W UV source causes instant emission."
  },
  {
    "id": "insight-04",
    "category": "Stopping Potential Sign",
    "severity": "high",
    "title": "Stopping Potential Magnitude vs Collector Voltage",
    "description": "Stopping potential V_s is conventionally reported as a positive magnitude in Volts. However, the potential applied to the collector relative to the cathode must be negative: V_collector = -V_s.",
    "wrongAssumption": "Applying a positive voltage of +V_s to the collector will stop electrons.",
    "correctRule": "The collector must be at a negative potential relative to the cathode to retard and repel arriving electrons.",
    "trapScenario": "If K_max = 2.0 eV, stopping potential is V_s = 2.0 V, but collector potential is V_collector = -2.0 V relative to emitter."
  },
  {
    "id": "insight-05",
    "category": "Energy Distribution",
    "severity": "high",
    "title": "Photoelectrons Emerge with an Energy Spectrum (0 to K_max)",
    "description": "Einstein's equation gives the UPPER LIMIT K_max. Real photoelectrons are ejected with a continuous distribution of kinetic energies from 0 up to K_max due to inelastic scattering in subsurface layers.",
    "wrongAssumption": "All emitted electrons emerge with the exact same kinetic energy equal to K_max.",
    "correctRule": "Only surface electrons with zero collision loss possess K_max. Electrons liberated from deeper within the metal emerge with 0 <= K < K_max.",
    "trapScenario": "Predicting all electrons in a magnetic field will circle with a single radius; in reality there is a distribution of orbit radii bounded by r_max."
  },
  {
    "id": "insight-06",
    "category": "Zero Bias Photocurrent",
    "severity": "medium",
    "title": "Photocurrent is Non-Zero at Zero External Bias (V = 0)",
    "description": "When no external voltage is applied across the tube (V = 0), electrons emitted with finite kinetic energy directed toward the collector reach it, establishing a measurable current I(0) > 0.",
    "wrongAssumption": "Photocurrent requires an external battery voltage to flow.",
    "correctRule": "A retarding voltage V_collector = -V_s is required to push the current all the way down to zero.",
    "trapScenario": "Drawing the photoelectric I-V characteristic passing through the origin (0, 0). The curve must cross the y-axis at I > 0."
  },
  {
    "id": "insight-07",
    "category": "Universal Slope",
    "severity": "critical",
    "title": "The Slope of V_s vs nu is Material-Independent",
    "description": "The slope of the stopping potential vs frequency graph is h/e, which is a universal constant. The lines for sodium, potassium, platinum, and copper are all strictly parallel.",
    "wrongAssumption": "Different cathode metals have different slopes in a V_s vs nu plot.",
    "correctRule": "Slope dV_s/dnu = h/e for all metals without exception. Work function changes only the intercepts (horizontal and vertical shifts).",
    "trapScenario": "A question shows two parallel lines for metals A and B and asks which has larger slope. The slopes are identical (ratio 1:1)."
  },
  {
    "id": "insight-08",
    "category": "Units in Einstein Equation",
    "severity": "critical",
    "title": "Unit Inconsistency: Joules vs Electron-Volts",
    "description": "Planck's constant h is 6.626 x 10^-34 in J s, but 4.136 x 10^-15 in eV s. Mixing Joules and eV without converting by e = 1.602 x 10^-19 leads to catastrophic 19 orders of magnitude errors.",
    "wrongAssumption": "Subtracting W_0 in eV directly from h*nu calculated in Joules.",
    "correctRule": "Either convert everything to Joules first, or use the convenient hc ~ 1240 eV nm formula to work purely in eV.",
    "trapScenario": "Calculating K_max = (6.63 x 10^-34 * 10^15) - 2.5 without converting 2.5 eV to Joules."
  },
  {
    "id": "insight-09",
    "category": "Photon vs Classical Wave",
    "severity": "high",
    "title": "Point Source Distance Drops Current, Not Stopping Potential",
    "description": "Moving a point lamp farther from the photocathode from r to 2r reduces intensity by 1/4 (inverse square law), which reduces saturation current to 1/4, but leaves stopping potential V_s completely unaffected.",
    "wrongAssumption": "Greater distance reduces the energy delivered to electrons, reducing stopping potential.",
    "correctRule": "Intensity determines photon flux (electrons per second), not photon energy. V_s remains strictly constant.",
    "trapScenario": "A light source is moved from 10 cm to 20 cm away. Saturation current drops to I_sat/4, while stopping potential remains unchanged."
  },
  {
    "id": "insight-10",
    "category": "Davisson-Germer Geometry",
    "severity": "critical",
    "title": "Scattering Angle theta vs Glancing Angle phi in Bragg's Law",
    "description": "In the Davisson-Germer experiment, the detector measures the scattering angle theta = 50 degrees. However, Bragg's law 2*d*sin(phi) = n*lambda requires the glancing angle with the crystal planes: phi = (180 - theta)/2 = 65 degrees.",
    "wrongAssumption": "Using theta = 50 degrees directly inside Bragg's law 2*d*sin(50 deg).",
    "correctRule": "phi = 90 - theta/2 = 65 degrees. Use sin(65 deg) ~ 0.9063 in 2*d*sin(phi) = n*lambda.",
    "trapScenario": "Using 50 degrees yields lambda = 2(0.91 A)sin(50 deg) = 1.39 A (incorrect), whereas using 65 degrees yields 1.65 A, matching de Broglie's 1.67 A."
  },
  {
    "id": "insight-11",
    "category": "Matter Waves",
    "severity": "critical",
    "title": "Accelerated Particle Formula Applies Only to Electrons",
    "description": "The formula lambda = 12.27 / sqrt(V) in Angstroms is derived specifically using the electron's mass and charge. It cannot be used directly for protons, deuterons, or alpha particles.",
    "wrongAssumption": "Using 12.27 / sqrt(V) for a proton accelerated through V Volts.",
    "correctRule": "For protons: lambda_p = 0.286 / sqrt(V) A. For alpha particles: lambda_alpha = 0.101 / sqrt(V) A.",
    "trapScenario": "A proton accelerated through 100 V has lambda = 0.286 / 10 = 0.0286 A, NOT 1.227 A."
  },
  {
    "id": "insight-12",
    "category": "Matter Waves",
    "severity": "high",
    "title": "Equal Kinetic Energy vs Equal Momentum",
    "description": "Particles with equal momentum have identical de Broglie wavelengths (lambda = h/p). But particles with equal kinetic energy have lambda proportional to 1/sqrt(m).",
    "wrongAssumption": "An electron and proton with the same kinetic energy have the same matter wavelength.",
    "correctRule": "lambda = h / sqrt(2 m K). For equal K, lambda_e / lambda_p = sqrt(m_p / m_e) ~ 42.85. The electron has a ~43 times longer wavelength.",
    "trapScenario": "An electron and a proton have the same kinetic energy of 10 eV. The electron's wavelength is 42.85 times larger."
  },
  {
    "id": "insight-13",
    "category": "Radiation Pressure",
    "severity": "high",
    "title": "Reflecting Surface Experiences Twice the Force of Absorbing Surface",
    "description": "A completely absorbing surface absorbs photon momentum (Delta p = p), yielding F = P/c. A completely reflecting surface reverses photon momentum (Delta p = 2p), yielding F = 2P/c.",
    "wrongAssumption": "Reflecting surfaces experience less force because light bounces off without transferring energy.",
    "correctRule": "Force equals rate of momentum transfer. Reversing momentum imparts DOUBLE the momentum of merely absorbing it.",
    "trapScenario": "A laser beam hits a mirror vs a black velvet screen. The mirror experiences twice the force and radiation pressure."
  },
  {
    "id": "insight-14",
    "category": "Photon Characteristics",
    "severity": "high",
    "title": "Photon Rest Mass is Zero, But Momentum is Non-Zero",
    "description": "A photon has strictly zero invariant rest mass (m_0 = 0), but carries momentum p = h/lambda = E/c. It cannot be brought to rest.",
    "wrongAssumption": "Since momentum is p = m*v and photon mass is zero, photon momentum must be zero.",
    "correctRule": "In relativistic mechanics, E^2 = p^2 c^2 + m_0^2 c^4. When m_0 = 0, E = pc, so p = E/c > 0.",
    "trapScenario": "Claiming light cannot exert pressure because light particles have no mass. Photons carry momentum and exert genuine mechanical pressure."
  },
  {
    "id": "insight-15",
    "category": "Photon in Medium",
    "severity": "medium",
    "title": "Photon Energy Does Not Change in a Refractive Medium",
    "description": "When a photon enters glass or water from vacuum, its speed drops to c/n and its wavelength compresses to lambda/n, but its frequency nu remains strictly constant. Therefore, photon energy E = h*nu is unchanged.",
    "wrongAssumption": "Since speed and wavelength decrease in glass, the energy of each photon decreases.",
    "correctRule": "Frequency is an invariant determined by the source. Photon energy E = h*nu is identical inside glass and vacuum.",
    "trapScenario": "A 3.0 eV violet photon enters water (n = 4/3). Its energy inside water is still exactly 3.0 eV."
  },
  {
    "id": "insight-16",
    "category": "Saturation Current",
    "severity": "high",
    "title": "Fixed Power: Longer Wavelength Gives Higher Saturation Current",
    "description": "For a light source of fixed optical power P, photon rate is N_dot = P / (h*nu) = P*lambda / (hc). Longer wavelength photons carry less energy each, so there are MORE photons per second, yielding higher saturation current (provided lambda <= lambda_0).",
    "wrongAssumption": "Shorter wavelength (higher frequency) light carries more energy, so it must produce more photocurrent.",
    "correctRule": "At fixed total power, number of photons is proportional to lambda. More photons = more ejected electrons = higher I_sat.",
    "trapScenario": "Comparing 1 W of 400 nm light vs 1 W of 500 nm light on cesium (lambda_0 = 580 nm): the 500 nm beam produces 25% MORE photocurrent!"
  },
  {
    "id": "insight-17",
    "category": "Quantum Efficiency",
    "severity": "medium",
    "title": "Quantum Efficiency is Typically Far Below 100%",
    "description": "In real metals, only about 1 in 100 to 1 in 1000 incident photons successfully liberates a photoelectron (eta_q ~ 0.1% to 1%). Most photons are reflected or lose energy heating the lattice.",
    "wrongAssumption": "Every photon striking the cathode ejects an electron (100% conversion).",
    "correctRule": "Saturation current is I_sat = eta_q * e * (P*lambda / hc). If efficiency is 0.5%, only 5 electrons are emitted per 1000 photons.",
    "trapScenario": "Calculating photocurrent from beam power without multiplying by the specified quantum efficiency."
  },
  {
    "id": "insight-18",
    "category": "Relativistic Matter Waves",
    "severity": "medium",
    "title": "Relativistic Correction for High-Voltage Electrons",
    "description": "For accelerating voltages V > 10 kV, the non-relativistic formula lambda = 12.27 / sqrt(V) A begins to diverge. At 100 kV (standard TEM), the relativistic wavelength is 0.0370 A vs 0.0388 A non-relativistic (5% error).",
    "wrongAssumption": "12.27 / sqrt(V) is exact for all electron energies up to MeV scales.",
    "correctRule": "Use relativistic formula: lambda = h / sqrt(2*m_0*e*V * (1 + eV / (2*m_0*c^2))).",
    "trapScenario": "Calculating resolving limit in a 200 kV TEM using non-relativistic formula yields noticeable error."
  },
  {
    "id": "insight-19",
    "category": "Work Function & Cutoff",
    "severity": "high",
    "title": "Cutoff Frequency is a Minimum, Cutoff Wavelength is a Maximum",
    "description": "Photoelectric emission requires frequency nu >= nu_0 (nu_0 is the MINIMUM threshold frequency). In terms of wavelength, emission requires lambda <= lambda_0 (lambda_0 is the MAXIMUM threshold wavelength).",
    "wrongAssumption": "Emission occurs when lambda >= lambda_0.",
    "correctRule": "nu >= nu_0 translates to c/lambda >= c/lambda_0, which inverts to lambda <= lambda_0.",
    "trapScenario": "Given threshold wavelength 500 nm, a student incorrectly claims 600 nm light will cause emission. 600 nm has less energy and fails."
  },
  {
    "id": "insight-20",
    "category": "Classical vs Quantum",
    "severity": "high",
    "title": "Time Lag in Classical Wave Theory is Hours to Days",
    "description": "Wave theory assumes light energy spreads smoothly over wavefronts. For an atom of area ~ 10^-20 m^2 in a 1 W/m^2 beam, collecting 2 eV would take ~ 30 seconds to hours. Experimentally, emission occurs in < 10^-9 s.",
    "wrongAssumption": "Classical wave theory predicts instantaneous emission through atomic resonance.",
    "correctRule": "Classical continuous wave absorption strictly predicts an enormous time delay, which was decisively disproved by experiment.",
    "trapScenario": "Theoretical question on why wave theory fails: the predicted time lag is ~ 10^4 s to 10^7 s, while observed time lag is < 10^-9 s."
  },
  {
    "id": "insight-21",
    "category": "Alkali Metals",
    "severity": "medium",
    "title": "Only Alkali Metals Respond to Visible Light",
    "description": "Cesium (2.14 eV), Potassium (2.30 eV), and Sodium (2.75 eV) have threshold wavelengths in the visible spectrum. Most other metals (Zn, Al, Cu, Pt) require ultraviolet light.",
    "wrongAssumption": "Any metal will exhibit photoelectric effect when illuminated by ordinary incandescent white light.",
    "correctRule": "Ordinary visible light (400 - 700 nm) has photon energies between 1.77 eV and 3.10 eV. Only metals with W_0 < 3.1 eV emit under visible light.",
    "trapScenario": "Illuminating a zinc plate (W_0 = 4.31 eV) with intense violet light (400 nm, 3.10 eV) causes zero emission because photon energy is insufficient."
  },
  {
    "id": "insight-22",
    "category": "Electroscope Experiment",
    "severity": "medium",
    "title": "Clean Zinc Electroscope Discharges Only Negative Charge",
    "description": "A negatively charged electroscope with a zinc plate discharges rapidly under UV light because excess electrons are ejected. An uncharged electroscope becomes positively charged. A positively charged electroscope does not discharge.",
    "wrongAssumption": "A positively charged electroscope will discharge under UV light.",
    "correctRule": "UV light knocks out negative electrons. If the plate is already positively charged, electrons are pulled back by electrostatic attraction, preventing discharge.",
    "trapScenario": "Predicting that a positively charged electroscope discharges under UV illumination; it remains charged or becomes slightly more positive."
  },
  {
    "id": "insight-23",
    "category": "Thermal Neutrons",
    "severity": "high",
    "title": "Thermal Neutrons Have Zero Charge and Cannot Be Accelerated by Voltage",
    "description": "Neutrons have mass m_n ~ 1.675 x 10^-27 kg but zero charge (q = 0). They cannot be accelerated by electric potential differences; their kinetic energy is governed by thermal moderation: K = (3/2) k_B T.",
    "wrongAssumption": "Applying lambda = h / sqrt(2 m q V) to a neutron accelerated through 100 V.",
    "correctRule": "Electric fields do zero work on neutrons. Use thermal de Broglie formula: lambda = h / sqrt(3 m k_B T).",
    "trapScenario": "A question asks for the wavelength of a neutron accelerated through 50 V. Since q = 0, the premise is unphysical unless thermalized."
  },
  {
    "id": "insight-24",
    "category": "Matter Waves",
    "severity": "high",
    "title": "Equal Momentum Means Identical Matter Wavelengths",
    "description": "By definition, lambda = h/p. If an electron, a proton, and a bowling ball all have the exact same linear momentum p, their de Broglie wavelengths are IDENTICAL.",
    "wrongAssumption": "Heavier particles always have shorter wavelengths even if momentum is the same.",
    "correctRule": "lambda depends strictly on momentum p. If p is identical, lambda is identical, regardless of rest mass.",
    "trapScenario": "An electron and an alpha particle have equal momentum. The ratio of their de Broglie wavelengths is exactly 1:1."
  },
  {
    "id": "insight-25",
    "category": "Photoelectric Graphs",
    "severity": "high",
    "title": "K_max vs 1/lambda Slope is hc",
    "description": "In a plot of K_max (in Joules) vs 1/lambda, the slope is hc ~ 1.986 x 10^-25 J m. In a plot of V_s (in Volts) vs 1/lambda, the slope is hc/e ~ 1240 V nm.",
    "wrongAssumption": "The slope of V_s vs 1/lambda is h/e.",
    "correctRule": "Slope of V_s vs nu is h/e. Slope of V_s vs 1/lambda is hc/e.",
    "trapScenario": "Reading slope off a V_s vs 1/lambda graph and reporting it as h/e instead of hc/e."
  },
  {
    "id": "insight-26",
    "category": "Uncertainty Principle",
    "severity": "high",
    "title": "Confinement Kinetic Energy via Uncertainty Principle",
    "description": "If a particle is confined to a region of size Delta x, its minimum momentum uncertainty is Delta p ~ hbar / (2 Delta x), giving minimum kinetic energy K_min ~ (Delta p)^2 / (2m).",
    "wrongAssumption": "A particle can be at rest at a precise location with zero kinetic energy.",
    "correctRule": "Zero-point energy is enforced by the wave nature of matter: tighter spatial confinement forces higher kinetic energy.",
    "trapScenario": "Proving electrons cannot exist inside atomic nucleus: Delta x ~ 10^-14 m requires K > 20 MeV, far exceeding observed beta decay energies (~ a few MeV)."
  },
  {
    "id": "insight-27",
    "category": "Heisenberg & Slit",
    "severity": "medium",
    "title": "Narrowing a Slit Increases Momentum Spread of Matter Waves",
    "description": "Passing an electron beam through a slit of width a defines its position uncertainty Delta x = a. Narrowing the slit decreases Delta x, which forces a wider momentum spread Delta p_y and a broader diffraction pattern.",
    "wrongAssumption": "Making a slit narrower makes the beam narrower on the screen.",
    "correctRule": "Narrower slit = wider angular diffraction spread theta ~ lambda / a, demonstrating Heisenberg uncertainty.",
    "trapScenario": "Predicting beam width on detector decreases when slit width is halved; diffraction pattern actually doubles in angular width."
  },
  {
    "id": "insight-28",
    "category": "Compton Effect",
    "severity": "medium",
    "title": "Compton Shift is Maximum at Backscattering (180 deg)",
    "description": "Compton shift is Delta lambda = lambda_C * (1 - cos(theta)). At theta = 0 deg, Delta lambda = 0. At theta = 90 deg, Delta lambda = lambda_C ~ 0.0243 A. At theta = 180 deg, Delta lambda = 2*lambda_C ~ 0.0485 A.",
    "wrongAssumption": "Compton shift is largest when photon is scattered at 90 degrees.",
    "correctRule": "Maximum shift occurs when the photon bounces straight back (theta = 180 deg, cos(180) = -1, 1 - (-1) = 2).",
    "trapScenario": "Calculating maximum possible wavelength increase for scattered X-rays: it is exactly 2*h / (m_e * c)."
  },
  {
    "id": "insight-29",
    "category": "Matter Wave Phase Velocity",
    "severity": "medium",
    "title": "Phase Velocity of Matter Wave Exceeds Speed of Light",
    "description": "For a relativistic matter wave, phase velocity is v_p = omega / k = E / p = c^2 / v > c. However, phase velocity carries no information. Physical information travels at the group velocity v_g = d(omega)/dk = v < c.",
    "wrongAssumption": "Since phase velocity exceeds c, de Broglie matter waves violate special relativity.",
    "correctRule": "The physical particle velocity equals the GROUP velocity v_g = v_particle < c. Group velocity never exceeds c.",
    "trapScenario": "Assertion-Reason question on whether de Broglie wave packets violate relativity: False, because signal velocity is group velocity."
  },
  {
    "id": "insight-30",
    "category": "Photocell Circuit",
    "severity": "medium",
    "title": "Photocurrent Direction in External Circuit",
    "description": "Electrons are emitted from the cathode and travel across the vacuum tube to the anode. Therefore, conventional current inside the tube flows from anode to cathode, and in the external circuit flows from cathode to anode.",
    "wrongAssumption": "Conventional current flows in the same direction as electron motion.",
    "correctRule": "Conventional current flows opposite to electron motion. Electrons move cathode -> anode; current flows anode -> cathode.",
    "trapScenario": "Connecting a galvanometer in a phototube circuit: correctly determining needle deflection polarity."
  },
  {
    "id": "insight-31",
    "category": "Stopping Potential Difference",
    "severity": "high",
    "title": "Delta V_s Between Two Wavelengths is Independent of Metal",
    "description": "If light wavelength is changed from lambda_1 to lambda_2 on any metal, Delta V_s = (hc/e) * (1/lambda_2 - 1/lambda_1). Work function W_0 completely cancels out.",
    "wrongAssumption": "The change in stopping potential depends on whether cesium or sodium is used.",
    "correctRule": "Delta V_s depends solely on the two wavelengths and universal constants h, c, e (provided both emit).",
    "trapScenario": "An exam problem asks for Delta V_s for lambda changing from 400 nm to 300 nm on unknown metal X. W_0 is not needed: Delta V_s = 1240(1/300 - 1/400) = 1.033 V."
  },
  {
    "id": "insight-32",
    "category": "Alpha vs Proton",
    "severity": "high",
    "title": "Wavelength Ratio of Proton to Alpha Particle at Same Voltage",
    "description": "For same accelerating potential V, lambda is proportional to 1 / sqrt(m * q). For proton, m*q = 1. For alpha, m*q = 4 * 2 = 8. Thus lambda_p / lambda_alpha = sqrt(8) = 2*sqrt(2) ~ 2.828.",
    "wrongAssumption": "lambda_p / lambda_alpha = sqrt(4) = 2 (forgetting charge factor 2 for alpha).",
    "correctRule": "Alpha particle has double the charge (q = 2e) as well as 4 times the mass (m = 4 m_p), giving a factor of 8 under the radical.",
    "trapScenario": "Selecting ratio 2:1 instead of 2*sqrt(2):1 for proton vs alpha wavelength at same accelerating voltage."
  },
  {
    "id": "insight-33",
    "category": "Laser vs Sun",
    "severity": "medium",
    "title": "Laser vs Sun: Coherence vs Photon Energy",
    "description": "A 5 mW red laser (633 nm, 1.96 eV) has extreme spatial and temporal coherence, but cannot eject electrons from sodium (2.75 eV). A dim 1 mW UV lamp (254 nm, 4.88 eV) instantly ejects electrons.",
    "wrongAssumption": "Lasers can overcome work function because laser light is highly coherent and focused.",
    "correctRule": "Coherence does not alter single-photon energy E = h*nu. Photoemission is strictly governed by single-photon energy in linear regime.",
    "trapScenario": "Assuming a focused red laser beam can trigger photoelectric emission from high work function metals."
  },
  {
    "id": "insight-34",
    "category": "Radiation Force Oblique",
    "severity": "high",
    "title": "Double Cosine in Oblique Radiation Pressure",
    "description": "For light incident at angle theta with the surface normal, radiation pressure is P_rad = (I/c) * cos^2(theta) * (1 + R). One cos(theta) comes from projected beam area; the second comes from momentum normal component.",
    "wrongAssumption": "Pressure varies as cos(theta).",
    "correctRule": "Normal pressure varies strictly as cos^2(theta). At 60 degrees incidence, pressure is cos^2(60 deg) = 1/4 of normal incidence.",
    "trapScenario": "Using cos(45 deg) = 0.707 instead of cos^2(45 deg) = 0.50 in solar sail pressure calculations."
  },
  {
    "id": "insight-35",
    "category": "Non-Relativistic Speed Check",
    "severity": "medium",
    "title": "Verifying v_max << c in Photoelectric Calculations",
    "description": "Typical photoelectrons have kinetic energies of a few eV (v ~ 10^5 to 10^6 m/s), which is less than 1% of the speed of light c (3 x 10^8 m/s). Non-relativistic mechanics is fully justified.",
    "wrongAssumption": "Photoelectrons travel at relativistic speeds near c.",
    "correctRule": "At K = 2.0 eV, v_max = sqrt(2 * 2 * 1.6e-19 / 9.11e-31) ~ 8.4 x 10^5 m/s (~ 0.28% of c). Non-relativistic formulas are accurate to 99.999%.",
    "trapScenario": "Unnecessarily applying relativistic momentum to 2 eV photoelectrons."
  },
  {
    "id": "insight-36",
    "category": "Threshold vs Wavelength",
    "severity": "critical",
    "title": "Doubling Incident Wavelength May Completely Halt Emission",
    "description": "Doubling incident wavelength halves photon energy: E' = E/2. If initial photon energy was between W_0 and 2*W_0, halving it drops E' below W_0, halting emission entirely.",
    "wrongAssumption": "Doubling wavelength simply halves the kinetic energy.",
    "correctRule": "K_max' = hc/(2*lambda) - W_0 = (E/2) - W_0. If E < 2*W_0, K_max' < 0, meaning emission ceases completely.",
    "trapScenario": "Light with lambda = 400 nm ejects electrons with K_max = 0.5 eV from a metal (E = 3.1 eV, W_0 = 2.6 eV). Doubling lambda to 800 nm gives E = 1.55 eV < 2.6 eV: emission is completely zero!"
  },
  {
    "id": "insight-37",
    "category": "Thermal Wavelength",
    "severity": "medium",
    "title": "Thermal de Broglie Wavelength of Macro Objects is Imperceptible",
    "description": "A 0.15 kg baseball thrown at 40 m/s has lambda = 6.63 x 10^-34 / (0.15 * 40) ~ 1.1 x 10^-34 m. This is ~ 10^19 times smaller than a proton, explaining why macroscopic objects never show wave interference.",
    "wrongAssumption": "de Broglie hypothesis applies only to subatomic particles.",
    "correctRule": "The hypothesis applies universally to all matter, but the wavelength of macroscopic objects is far below any physically detectable scale.",
    "trapScenario": "Calculating matter wavelength of a dust particle or bullet to show why quantum effects are masked in classical mechanics."
  },
  {
    "id": "insight-38",
    "category": "Frequency vs Saturation Current",
    "severity": "high",
    "title": "Increasing Frequency at Constant Intensity Lowers Saturation Current",
    "description": "At constant light intensity I (Watts/m^2), higher frequency nu means each photon carries more energy (h*nu). Therefore, fewer photons strike the surface per second: N_dot = I / (h*nu). Saturation photocurrent actually DECREASES!",
    "wrongAssumption": "Higher frequency light is more energetic, so it must create a larger saturation current.",
    "correctRule": "At fixed intensity (energy flux), photon arrival rate is inversely proportional to frequency. Higher frequency = fewer photons = lower saturation current.",
    "trapScenario": "Frequency of incident radiation is doubled while maintaining constant intensity. Saturation current is HALVED."
  },
  {
    "id": "insight-39",
    "category": "Electron Microscope",
    "severity": "medium",
    "title": "Resolving Power Scales with Square Root of Accelerating Voltage",
    "description": "Electron microscope resolving power is R = 1/d_min proportional to 1/lambda_e proportional to sqrt(V). Increasing accelerating voltage from 25 kV to 100 kV doubles resolving power.",
    "wrongAssumption": "Resolving power is proportional to voltage V.",
    "correctRule": "Wavelength scales as 1/sqrt(V), so resolving power scales as sqrt(V). Quadrupling voltage doubles resolving power.",
    "trapScenario": "To double the resolving power of an electron microscope, accelerating voltage must be multiplied by 4, not 2."
  },
  {
    "id": "insight-40",
    "category": "Contact Potential",
    "severity": "medium",
    "title": "Contact Potential Difference Offsets Apparent Stopping Potential",
    "description": "If emitter and collector are made of different metals, an intrinsic contact potential difference V_CPD = (W_0,collector - W_0,emitter) / e exists, shifting the measured external stopping voltage.",
    "wrongAssumption": "Stopping potential measured on the external voltmeter always equals K_max/e exactly.",
    "correctRule": "V_ext = V_s + V_CPD. In precision experiments, contact potential difference must be subtracted to extract true work function.",
    "trapScenario": "Explaining why Millikan used sodium for both the target and the collector knife in his 1916 precision experiments."
  },
  {
    "id": "insight-41",
    "category": "Photon Collision Conservation",
    "severity": "high",
    "title": "Total Energy and Momentum are Conserved, But Photon Number is Not",
    "description": "In all photon-matter interactions (photoelectric effect, pair production, blackbody radiation), total relativistic energy and linear momentum are strictly conserved, but the number of photons can change.",
    "wrongAssumption": "Photon collisions must conserve the total number of photons like billiard ball collisions.",
    "correctRule": "Photons can be absorbed (disappear entirely) or emitted (created from vacuum). Photon number is not a conserved quantum number.",
    "trapScenario": "In photoelectric absorption, 1 photon is absorbed and 0 photons emerge. In Compton scattering, 1 photon in gives 1 photon out."
  },
  {
    "id": "insight-42",
    "category": "Matter Wave Velocity",
    "severity": "medium",
    "title": "Particle Velocity Equals Group Velocity of Matter Wave Packet",
    "description": "A localized matter wave is represented as a wave packet (superposition of waves with slightly different frequencies and wave numbers). The group velocity v_g = d(omega)/dk exactly matches the physical particle velocity v.",
    "wrongAssumption": "The particle moves at the phase velocity v_p = omega/k.",
    "correctRule": "v_particle = v_group = d(omega)/dk. The envelope of the wave packet travels with the physical particle.",
    "trapScenario": "Deriving v_g = dE/dp = d(p^2/2m)/dp = p/m = v for non-relativistic particles."
  },
  {
    "id": "insight-43",
    "category": "G.P. Thomson vs Davisson-Germer",
    "severity": "medium",
    "title": "Transmission Diffraction (Thomson) vs Reflection Diffraction (Davisson)",
    "description": "Davisson and Germer proved wave nature using reflection diffraction from a single nickel crystal. G.P. Thomson proved it independently using transmission diffraction through thin polycrystalline gold foil, producing concentric circular rings.",
    "wrongAssumption": "Davisson and Germer used thin foils to produce circular diffraction rings.",
    "correctRule": "Davisson-Germer used reflection off single crystal nickel; G.P. Thomson used transmission through thin gold foil. Both shared the 1937 Nobel Prize.",
    "trapScenario": "J.J. Thomson discovered the electron as a particle (1906 Nobel Prize); his son G.P. Thomson proved the electron is a wave (1937 Nobel Prize)!"
  },
  {
    "id": "insight-44",
    "category": "Radiation Force Vector",
    "severity": "medium",
    "title": "Direction of Radiation Force on a Reflector",
    "description": "When light reflects from a planar mirror, the tangential momentum components cancel out, while normal components add up. The net radiation force is directed strictly NORMAL to the mirror surface, regardless of incidence angle.",
    "wrongAssumption": "Radiation force points along the direction of the incident light beam.",
    "correctRule": "For specular reflection, net force vector is perpendicular to the reflecting plane.",
    "trapScenario": "Calculating torque on a tilted solar sail: force is perpendicular to the sail surface, not parallel to sunlight."
  },
  {
    "id": "insight-45",
    "category": "Pair Production Threshold",
    "severity": "medium",
    "title": "Photoelectric Effect vs Pair Production Threshold",
    "description": "Photoelectric effect occurs at eV energy scales (visible/UV). Pair production (creating an electron-positron pair from a photon in a nuclear Coulomb field) requires minimum photon energy 2*m_e*c^2 = 1.022 MeV (gamma rays).",
    "wrongAssumption": "Pair production can occur with ultraviolet light.",
    "correctRule": "Pair production threshold is 1.022 MeV. UV photons (~ a few eV) are five orders of magnitude below threshold.",
    "trapScenario": "Classifying interaction regimes: photoelectric dominates at low energies (< 0.1 MeV), Compton at intermediate (0.1 - 5 MeV), pair production at high energies (> 1.022 MeV)."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-A",
    "title": "Work Function & Cutoff Wavelength of Sodium",
    "module": "Electron Emission",
    "given": "Work function of Sodium W_0 = 2.75 eV, h = 6.626 x 10^-34 J s, c = 3.00 x 10^8 m/s",
    "formula": "lambda_0 = hc / W_0 = 1239.84 / W_0(eV) nm",
    "calculation": "lambda_0 = 1239.84 / 2.75 = 450.85 nm = 4509 A; nu_0 = W_0 / h = (2.75 * 1.602 x 10^-19) / (6.626 x 10^-34) = 6.65 x 10^14 Hz",
    "result": "450.9",
    "unit": "nm",
    "keyTakeaway": "Cutoff wavelength of sodium lies in the blue visible spectrum; green and red light cannot emit electrons from sodium."
  },
  {
    "id": "test-B",
    "title": "Photoelectron Maximum Kinetic Energy with UV Light on Sodium",
    "module": "Einstein Equation",
    "given": "Incident wavelength lambda = 300 nm, Sodium work function W_0 = 2.75 eV",
    "formula": "K_max = (1240 / lambda(nm)) - W_0 = (1240 / 300) - 2.75",
    "calculation": "Photon energy E = 1239.84 / 300 = 4.133 eV; K_max = 4.133 - 2.75 = 1.383 eV = 2.216 x 10^-19 J",
    "result": "1.38",
    "unit": "eV",
    "keyTakeaway": "Direct application of convenient 1240/lambda form gives K_max instantly without cumbersome power-of-ten algebra."
  },
  {
    "id": "test-C",
    "title": "Stopping Potential for Violet Light on Cesium",
    "module": "Einstein Equation",
    "given": "Incident wavelength lambda = 400 nm, Cesium work function W_0 = 2.14 eV",
    "formula": "V_s = (1240 / lambda(nm)) - W_0 = (1240 / 400) - 2.14",
    "calculation": "E = 1240 / 400 = 3.10 eV; V_s = 3.10 - 2.14 = 0.96 V (collector at -0.96 V relative to cathode)",
    "result": "0.96",
    "unit": "V",
    "keyTakeaway": "Stopping potential in Volts numerically equals K_max in eV. Collector must be biased at -0.96 V."
  },
  {
    "id": "test-D",
    "title": "Maximum Speed of Photoelectrons from Stopping Potential",
    "module": "Photoelectric Effect",
    "given": "Stopping potential V_s = 1.50 V, electron mass m_e = 9.109 x 10^-31 kg, e = 1.602 x 10^-19 C",
    "formula": "v_max = sqrt(2 * e * V_s / m_e)",
    "calculation": "v_max = sqrt(2 * 1.602 x 10^-19 * 1.50 / 9.109 x 10^-31) = sqrt(5.276 x 10^11) = 7.264 x 10^5 m/s",
    "result": "7.26 x 10^5",
    "unit": "m/s",
    "keyTakeaway": "Maximum speed is ~ 726 km/s, which is ~ 0.24% of speed of light c; non-relativistic formula is highly accurate."
  },
  {
    "id": "test-E",
    "title": "Planck's Constant from Stopping Potential Slope",
    "module": "Experimental Study",
    "given": "Measured slope of V_s vs nu is 4.14 x 10^-15 V s, elementary charge e = 1.602 x 10^-19 C",
    "formula": "h = e * Slope = 1.60218 x 10^-19 * 4.1357 x 10^-15",
    "calculation": "h = 1.60218 x 10^-19 * 4.1357 x 10^-15 = 6.626 x 10^-34 J s",
    "result": "6.63 x 10^-34",
    "unit": "J s",
    "keyTakeaway": "Millikan's Nobel Prize method: multiplying measured graph slope in V s by electronic charge e yields Planck's constant."
  },
  {
    "id": "test-F",
    "title": "Frequency Doubling Effect on Maximum Kinetic Energy",
    "module": "Einstein Equation",
    "given": "Initial frequency nu_1 = 1.5 nu_0, final frequency nu_2 = 3.0 nu_0 (doubled)",
    "formula": "K_max1 = h(1.5 nu_0 - nu_0) = 0.5 h nu_0; K_max2 = h(3.0 nu_0 - nu_0) = 2.0 h nu_0",
    "calculation": "Ratio K_max2 / K_max1 = 2.0 h nu_0 / (0.5 h nu_0) = 4.0",
    "result": "4.0",
    "unit": "ratio",
    "keyTakeaway": "Doubling frequency quadrupled K_max in this case! Confirms that K_max is strictly MORE than doubled."
  },
  {
    "id": "test-G",
    "title": "Photon Rate from a 100 W Sodium Lamp",
    "module": "The Photon",
    "given": "Radiant optical power P = 100 W, wavelength lambda = 589 nm (yellow sodium D line)",
    "formula": "N_dot = P * lambda / (h * c)",
    "calculation": "Single photon energy E = (6.626 x 10^-34 * 3.00 x 10^8) / (589 x 10^-9) = 3.375 x 10^-19 J (2.107 eV); N_dot = 100 / (3.375 x 10^-19) = 2.963 x 10^20 photons/s",
    "result": "2.96 x 10^20",
    "unit": "photons/s",
    "keyTakeaway": "A modest 100 W bulb emits almost 300 billion billion photons every single second, explaining why classical light appears continuous."
  },
  {
    "id": "test-H",
    "title": "Saturation Current on Photocathode from Incident Power",
    "module": "The Photon",
    "given": "Optical power P = 10.0 mW, lambda = 400 nm, quantum efficiency eta_q = 0.5% (0.005)",
    "formula": "I_sat = eta_q * e * (P * lambda / (h * c))",
    "calculation": "E_photon = 1240 / 400 = 3.10 eV = 4.966 x 10^-19 J; N_gamma_dot = 0.010 / (4.966 x 10^-19) = 2.014 x 10^16 photons/s; I_sat = 0.005 * 1.602 x 10^-19 * 2.014 x 10^16 = 1.613 x 10^-5 A = 16.13 microamperes",
    "result": "16.1",
    "unit": "uA",
    "keyTakeaway": "Practical laboratory photocurrents are typically in the microampere range."
  },
  {
    "id": "test-I",
    "title": "Radiation Force on Perfect Mirror from 30 W Laser",
    "module": "The Photon",
    "given": "Continuous laser power P = 30.0 W, normal incidence on perfect mirror (R = 1)",
    "formula": "F = 2 * P / c",
    "calculation": "F = (2 * 30.0) / (3.00 x 10^8) = 2.00 x 10^-7 N = 0.20 micronewtons",
    "result": "2.00 x 10^-7",
    "unit": "N",
    "keyTakeaway": "Radiation forces from lab lasers are tiny (~ 0.2 uN), but measurable with torsion balances and optical tweezers."
  },
  {
    "id": "test-J",
    "title": "Solar Radiation Pressure on Absorbing Satellite Panel",
    "module": "The Photon",
    "given": "Solar constant at Earth orbit I = 1361 W/m^2, completely absorbing black surface (R = 0)",
    "formula": "P_rad = I / c",
    "calculation": "P_rad = 1361 / (2.998 x 10^8) = 4.540 x 10^-6 N/m^2 = 4.54 microPascals",
    "result": "4.54",
    "unit": "uPa",
    "keyTakeaway": "Solar radiation pressure exerts measurable perturbation on satellite orbits and powers solar sails."
  },
  {
    "id": "test-K",
    "title": "de Broglie Wavelength of 100 V Accelerated Electron",
    "module": "Matter Waves",
    "given": "Accelerating potential difference V = 100 Volts",
    "formula": "lambda_e = 12.27 / sqrt(V) Angstrom = 1.227 / sqrt(V) nm",
    "calculation": "lambda_e = 12.27 / sqrt(100) = 12.27 / 10 = 1.227 Angstrom = 0.1227 nm",
    "result": "1.227",
    "unit": "Angstrom",
    "keyTakeaway": "100 V electrons have de Broglie wavelengths comparable to atomic crystal plane spacings (~ 1 A), enabling electron diffraction."
  },
  {
    "id": "test-L",
    "title": "de Broglie Wavelength in Davisson-Germer Experiment",
    "module": "Matter Waves",
    "given": "Accelerating voltage V = 54 Volts (peak resonance voltage)",
    "formula": "lambda_dB = 12.27 / sqrt(54)",
    "calculation": "sqrt(54) = 7.34847; lambda_dB = 12.27 / 7.34847 = 1.6697 Angstrom ~ 1.67 Angstrom",
    "result": "1.67",
    "unit": "Angstrom",
    "keyTakeaway": "Theoretical prediction matches Bragg crystal diffraction measurement of 1.65 Angstrom to within 1.2%."
  },
  {
    "id": "test-M",
    "title": "Bragg Diffraction Verification in Davisson-Germer",
    "module": "Matter Waves",
    "given": "Nickel lattice spacing d = 0.91 Angstrom, glancing angle phi = 65 degrees, order n = 1",
    "formula": "lambda = 2 * d * sin(phi) / n",
    "calculation": "sin(65 deg) = 0.90631; lambda = 2 * 0.91 * 0.90631 = 1.6495 Angstrom ~ 1.65 Angstrom",
    "result": "1.65",
    "unit": "Angstrom",
    "keyTakeaway": "Decisive verification: Bragg's X-ray law applied to scattered electrons yields 1.65 A, matching de Broglie's 1.67 A."
  },
  {
    "id": "test-N",
    "title": "Wavelength Ratio of Electron to Proton at Equal Kinetic Energy",
    "module": "Matter Waves",
    "given": "Equal kinetic energy K_e = K_p, proton mass m_p = 1.6726 x 10^-27 kg, electron mass m_e = 9.1094 x 10^-31 kg",
    "formula": "lambda_e / lambda_p = sqrt(m_p / m_e)",
    "calculation": "m_p / m_e = 1.6726 x 10^-27 / (9.1094 x 10^-31) = 1836.15; sqrt(1836.15) = 42.850",
    "result": "42.85",
    "unit": "ratio",
    "keyTakeaway": "At the same kinetic energy, the lighter electron has a ~ 43 times longer de Broglie wavelength than the proton."
  },
  {
    "id": "test-O",
    "title": "Wavelength Ratio of Proton to Alpha Particle at Same Voltage",
    "module": "Matter Waves",
    "given": "Same accelerating potential V applied to proton (m_p, +e) and alpha particle (4 m_p, +2e)",
    "formula": "lambda_p / lambda_alpha = sqrt(m_alpha * q_alpha / (m_p * q_p))",
    "calculation": "lambda_p / lambda_alpha = sqrt((4 m_p * 2 e) / (m_p * e)) = sqrt(8) = 2.8284",
    "result": "2.83",
    "unit": "ratio",
    "keyTakeaway": "Proton wavelength is 2*sqrt(2) ~ 2.83 times larger than alpha particle wavelength when accelerated across identical voltage."
  },
  {
    "id": "test-P",
    "title": "Thermal de Broglie Wavelength of Room Temperature Neutron",
    "module": "Matter Waves",
    "given": "Temperature T = 300 K, neutron mass m_n = 1.675 x 10^-27 kg, k_B = 1.381 x 10^-23 J/K",
    "formula": "lambda_n = h / sqrt(3 * m_n * k_B * T)",
    "calculation": "Denominator = sqrt(3 * 1.675 x 10^-27 * 1.381 x 10^-23 * 300) = sqrt(2.081 x 10^-47) = 4.562 x 10^-24 kg m/s; lambda = 6.626 x 10^-34 / (4.562 x 10^-24) = 1.452 x 10^-10 m = 1.45 Angstrom (or 1.78 A using 3/2 average velocity)",
    "result": "1.45",
    "unit": "Angstrom",
    "keyTakeaway": "Thermal neutrons have wavelengths comparable to interatomic spacing (~ 1.5 A), making them premier probes for crystal structures."
  },
  {
    "id": "test-Q",
    "title": "de Broglie Wavelength of a Pitched Baseball",
    "module": "Matter Waves",
    "given": "Mass of baseball m = 0.150 kg, pitching speed v = 40.0 m/s (144 km/h)",
    "formula": "lambda = h / (m * v)",
    "calculation": "p = 0.150 * 40.0 = 6.00 kg m/s; lambda = 6.626 x 10^-34 / 6.00 = 1.104 x 10^-34 m",
    "result": "1.10 x 10^-34",
    "unit": "m",
    "keyTakeaway": "Wavelength is 10^-34 m, which is 10^20 times smaller than an atomic nucleus; wave properties of macroscopic objects are completely imperceptible."
  },
  {
    "id": "test-R",
    "title": "Classical Time Lag vs Observed Instantaneous Emission",
    "module": "Wave Theory Limitations",
    "given": "Light intensity I = 1.0 W/m^2, atomic target area A = 10^-19 m^2, work function W_0 = 2.0 eV",
    "formula": "Delta t_classical = W_0 / (I * A)",
    "calculation": "W_0 = 2.0 * 1.602 x 10^-19 = 3.204 x 10^-19 J; Power per atom P = 1.0 * 10^-19 = 1.0 x 10^-19 W; Delta t = 3.204 x 10^-19 / 1.0 x 10^-19 = 3.204 s (at I = 10^-4 W/m^2, Delta t = 32,040 s ~ 8.9 hours!)",
    "result": "3.2",
    "unit": "s",
    "keyTakeaway": "Classical wave theory predicts seconds to hours of delay; experiment demonstrates instant emission in less than 1 nanosecond."
  },
  {
    "id": "test-S",
    "title": "Threshold Wavelength for Zero Stopping Potential",
    "module": "Einstein Equation",
    "given": "Photocathode work function W_0 = 2.48 eV",
    "formula": "lambda_0 = 1240 / W_0(eV)",
    "calculation": "lambda_0 = 1240 / 2.48 = 500.0 nm",
    "result": "500",
    "unit": "nm",
    "keyTakeaway": "At lambda = 500 nm, stopping potential is exactly V_s = 0; for lambda > 500 nm, no emission occurs."
  },
  {
    "id": "test-T",
    "title": "Stopping Potential Shift for Wavelength Change from 400 nm to 300 nm",
    "module": "Einstein Equation",
    "given": "Initial wavelength lambda_1 = 400 nm, final wavelength lambda_2 = 300 nm on same metal",
    "formula": "Delta V_s = 1240 * (1/lambda_2 - 1/lambda_1)",
    "calculation": "Delta V_s = 1240 * (1/300 - 1/400) = 1240 * ((400 - 300) / 120000) = 1240 * (100 / 120000) = 1.033 V",
    "result": "1.03",
    "unit": "V",
    "keyTakeaway": "Shift in stopping potential depends only on the two wavelengths; cathode work function completely cancels out."
  },
  {
    "id": "test-U",
    "title": "Accelerating Voltage for Electron to Match 100 keV X-Ray Photon Momentum",
    "module": "The Photon",
    "given": "Photon energy E_gamma = 100 keV = 1.00 x 10^5 eV",
    "formula": "p_photon = E / c; V_e = p^2 / (2 * m_e * e) = E_gamma^2 / (2 * m_e * c^2 * e)",
    "calculation": "E_gamma = 100 keV; m_e c^2 = 511 keV; V_e = (100 keV)^2 / (2 * 511 keV) = 10000 / 1022 keV = 9.785 keV = 9785 V",
    "result": "9.78",
    "unit": "kV",
    "keyTakeaway": "An electron needs ~ 9.78 kV accelerating voltage to acquire the same momentum as a 100 keV X-ray photon."
  },
  {
    "id": "test-V",
    "title": "Energy and Momentum of a Green Photon",
    "module": "The Photon",
    "given": "Wavelength lambda = 550 nm (peak human eye sensitivity)",
    "formula": "E = hc / lambda; p = h / lambda",
    "calculation": "E = 1240 / 550 = 2.255 eV = 3.612 x 10^-19 J; p = 6.626 x 10^-34 / (550 x 10^-9) = 1.205 x 10^-27 kg m/s",
    "result": "2.25",
    "unit": "eV",
    "keyTakeaway": "A single green photon carries 2.25 eV of energy and 1.20 x 10^-27 kg m/s of linear momentum."
  },
  {
    "id": "test-W",
    "title": "Minimum Accelerating Voltage to Resolve 0.05 nm in Electron Microscope",
    "module": "Matter Waves",
    "given": "Desired wavelength lambda = 0.050 nm = 0.50 Angstrom",
    "formula": "V = (12.27 / lambda(A))^2",
    "calculation": "V = (12.27 / 0.50)^2 = (24.54)^2 = 602.2 Volts",
    "result": "602",
    "unit": "V",
    "keyTakeaway": "Even a modest voltage of ~ 600 V yields electron matter wavelength of 0.05 nm, outperforming optical microscopes by a factor of 10,000."
  },
  {
    "id": "test-X",
    "title": "Relativistic Correction Percentage for 50 kV Electron",
    "module": "Matter Waves",
    "given": "Accelerating voltage V = 50.0 kV, electron rest energy m_0 c^2 = 511 keV",
    "formula": "lambda_rel / lambda_nonrel = 1 / sqrt(1 + eV / (2 m_0 c^2))",
    "calculation": "eV / (2 m_0 c^2) = 50 / (2 * 511) = 50 / 1022 = 0.0489; sqrt(1 + 0.0489) = sqrt(1.0489) = 1.0242; lambda_rel = lambda_nonrel / 1.0242 (2.36% shorter)",
    "result": "2.36",
    "unit": "%",
    "keyTakeaway": "At 50 kV, relativistic effect shortens the de Broglie wavelength by ~ 2.4%; at 100 kV, correction reaches ~ 5%."
  },
  {
    "id": "test-Y",
    "title": "Radiation Force on 45 Degree Oblique Mirror",
    "module": "The Photon",
    "given": "Incident laser power P = 100 W, angle of incidence theta = 45 degrees, perfect mirror R = 1",
    "formula": "F_normal = (2 * P / c) * cos^2(theta)",
    "calculation": "cos^2(45 deg) = (1/sqrt(2))^2 = 0.50; F_normal = (2 * 100 / (3.00 x 10^8)) * 0.50 = 3.333 x 10^-7 N",
    "result": "3.33 x 10^-7",
    "unit": "N",
    "keyTakeaway": "Oblique incidence at 45 degrees halves the normal radiation force compared to normal incidence."
  },
  {
    "id": "test-Z",
    "title": "Ratio of de Broglie Wavelength of Electron to Photon of Same Energy",
    "module": "Matter Waves",
    "given": "Same kinetic energy E = 100 eV for both electron and photon",
    "formula": "lambda_e / lambda_photon = (h / sqrt(2 m_e E)) / (hc / E) = sqrt(E / (2 m_e c^2))",
    "calculation": "E = 100 eV; 2 m_e c^2 = 1.022 x 10^6 eV; ratio = sqrt(100 / 1.022 x 10^6) = sqrt(9.785 x 10^-5) = 0.00989 ~ 0.0099",
    "result": "0.0099",
    "unit": "ratio",
    "keyTakeaway": "At 100 eV, an electron's de Broglie wavelength is ~ 100 times shorter than a photon of the same energy!"
  },
  {
    "id": "test-AA",
    "title": "Photocurrent Attenuation with Increased Distance from Lamp",
    "module": "The Photon",
    "given": "Point lamp distance increased from r_1 = 0.50 m to r_2 = 1.50 m (tripled)",
    "formula": "I_sat2 / I_sat1 = (r_1 / r_2)^2",
    "calculation": "Ratio = (0.50 / 1.50)^2 = (1/3)^2 = 1/9 ~ 0.111 (saturation current drops to 11.1% of original value)",
    "result": "0.111",
    "unit": "ratio",
    "keyTakeaway": "Saturation photocurrent follows inverse-square law with point source distance; stopping potential remains unchanged."
  },
  {
    "id": "test-AB",
    "title": "Secondary Electron Emission Multiplier Gain",
    "module": "Electron Emission",
    "given": "PMT with n = 10 dynode stages, secondary emission coefficient delta = 4.0 per stage",
    "formula": "Gain G = delta^n",
    "calculation": "G = 4.0^10 = 1,048,576 ~ 1.05 x 10^6",
    "result": "1.05 x 10^6",
    "unit": "gain",
    "keyTakeaway": "Secondary emission cascades in photomultiplier tubes provide over a million-fold current amplification."
  },
  {
    "id": "test-AC",
    "title": "Thermionic Emission Ratio for 100 K Temperature Increase",
    "module": "Electron Emission",
    "given": "Tungsten filament W_0 = 4.54 eV, T_1 = 2400 K, T_2 = 2500 K, k_B = 8.617 x 10^-5 eV/K",
    "formula": "J_2 / J_1 ~ (T_2/T_1)^2 * exp((W_0 / k_B) * (1/T_1 - 1/T_2))",
    "calculation": "W_0 / k_B = 4.54 / 8.617 x 10^-5 = 52686 K; (1/2400 - 1/2500) = 1.667 x 10^-5 K^-1; exponent = 52686 * 1.667 x 10^-5 = 0.878; exp(0.878) = 2.406; (2500/2400)^2 = 1.085; ratio = 1.085 * 2.406 = 2.61",
    "result": "2.61",
    "unit": "ratio",
    "keyTakeaway": "A modest 4% increase in filament temperature more than doubles the thermionic emission current due to exponential Boltzmann factor."
  },
  {
    "id": "test-AD",
    "title": "Field Emission Critical Electrostatic Field",
    "module": "Electron Emission",
    "given": "Tungsten tip radius r = 50 nm, applied voltage V = 5000 V",
    "formula": "E_tip ~ V / r",
    "calculation": "E_tip = 5000 / (50 x 10^-9) = 1.00 x 10^11 V/m (exceeds critical field ~ 10^8 - 10^9 V/m needed for cold field emission tunneling)",
    "result": "1.0 x 10^11",
    "unit": "V/m",
    "keyTakeaway": "Sharp nanotip geometry concentrates electric field by thousands of times, triggering cold field electron tunneling."
  },
  {
    "id": "test-AE",
    "title": "Threshold Frequency and Wavelength of Platinum",
    "module": "Electron Emission",
    "given": "Platinum work function W_0 = 5.65 eV (highest among common metals)",
    "formula": "lambda_0 = 1240 / W_0; nu_0 = c / lambda_0",
    "calculation": "lambda_0 = 1239.84 / 5.65 = 219.44 nm ~ 219.5 nm (deep ultraviolet); nu_0 = 3.00 x 10^8 / (219.44 x 10^-9) = 1.367 x 10^15 Hz",
    "result": "219.5",
    "unit": "nm",
    "keyTakeaway": "Platinum requires deep UV light (lambda < 220 nm); completely non-responsive to visible or near-UV light."
  },
  {
    "id": "test-AF",
    "title": "Radiation Momentum Imparted to Hand by Flashlight",
    "module": "The Photon",
    "given": "Flashlight power P = 10.0 W, beam completely absorbed by human hand (R = 0) for t = 1.0 s",
    "formula": "F = P / c; Delta p = F * t",
    "calculation": "F = 10.0 / (3.00 x 10^8) = 3.333 x 10^-8 N; Delta p = 3.333 x 10^-8 N s",
    "result": "3.33 x 10^-8",
    "unit": "N",
    "keyTakeaway": "Light force is ~ 33 nanonewtons, which is undetectable by human nerves, but measurable with atomic force micro-cantilevers."
  },
  {
    "id": "test-AG",
    "title": "Uncertainty Principle Minimum Velocity Spread in Atomic Confinement",
    "module": "Matter Waves",
    "given": "Electron confined within an atom of dimension Delta x = 0.10 nm = 1.0 x 10^-10 m",
    "formula": "Delta v >= hbar / (2 * m_e * Delta x)",
    "calculation": "Delta v = 1.0546 x 10^-34 / (2 * 9.109 x 10^-31 * 1.0 x 10^-10) = 1.0546 x 10^-34 / (1.8218 x 10^-40) = 5.789 x 10^5 m/s ~ 579 km/s",
    "result": "5.79 x 10^5",
    "unit": "m/s",
    "keyTakeaway": "Confinement of an electron to atomic dimensions automatically demands an intrinsic velocity spread of ~ 580 km/s."
  }
];


// ── MASTER REFERENCE TABLES (UNIFIED SCHEMA ADAPTER) ───────────────────────
export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

function adaptObjectTable(
  id: string,
  title: string,
  subtitle: string,
  data: any[],
  keyTakeaway: string
): MasterReferenceTable {
  if (!data || data.length === 0) return { id, title, subtitle, headers: [], rows: [], keyTakeaway };
  const keys = Object.keys(data[0]);
  const headers = keys.map(k => k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()));
  const rows = data.map(item => keys.map(k => String(item[k] ?? '')));
  return { id, title, subtitle, headers, rows, keyTakeaway };
}

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  adaptObjectTable('t01', 'T01: Work Functions of Common Elements', 'Alkali metals, transition metals, and threshold wavelengths', TABLE_01_WORK_FUNCTIONS, 'Cesium has the lowest work function (~2.14 eV); Platinum has the highest (~5.65 eV).'),
  adaptObjectTable('t02', 'T02: Electron Emission Mechanisms', 'Thermionic, field, secondary, and photoelectric emission compared', TABLE_02_EMISSION_MECHANISMS, 'Photoelectric emission is instantaneous (< 10^-9 s) and quantum-governed.'),
  adaptObjectTable('t03', 'T03: Classical Wave vs Quantum Photon Predictions', 'Threshold frequency, instantaneous emission, and intensity dependence', TABLE_03_WAVE_VS_QUANTUM, 'Classical wave theory cannot explain threshold frequency or zero time delay.'),
  adaptObjectTable('t04', 'T04: Photoelectric Graphs & Slope Interpretations', 'V_0 vs nu, I vs V, and saturation current vs intensity', TABLE_04_PHOTOELECTRIC_SLOPES, 'Slope of V_0 vs nu graph is h/e, a universal constant independent of target material.'),
  adaptObjectTable('t05', 'T05: Photon Fundamental Properties', 'Energy E = h nu, momentum p = h / lambda, rest mass zero, and speed c', TABLE_05_PHOTON_PROPERTIES, 'Photon energy depends only on frequency; intensity determines photon flux density.'),
  adaptObjectTable('t06', 'T06: de Broglie Matter Waves Master', 'Electron, proton, alpha particle, thermal neutron, and macroscopic bodies', TABLE_06_MATTER_WAVES_MASTER, 'Electron de Broglie wavelength is lambda = 1.227 / sqrt(V) nm.'),
  adaptObjectTable('t07', 'T07: Davisson-Germer Experiment Landmarks', 'Nickel crystal Bragg diffraction, peak voltage 54 V, and 50 deg angle', TABLE_07_DAVISSON_GERMER, 'Bragg diffraction peak confirmed electron wave nature with lambda = 0.166 nm.'),
  adaptObjectTable('t08', 'T08: Quantum & Photoelectric Constants', 'Planck constant, electron charge, electron mass, and hc product', TABLE_08_PHYSICAL_CONSTANTS, 'hc = 1239.84 eV.nm; 1 eV = 1.602 x 10^-19 J.')
];
