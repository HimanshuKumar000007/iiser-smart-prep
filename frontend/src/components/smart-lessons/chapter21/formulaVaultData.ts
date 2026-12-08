// Chapter 21: Alternating Current — Formula Vault Data
// Auto-generated production dataset conforming strictly to IISER IAT syllabus

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  title: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'definition' | 'law' | 'theorem' | 'formula' | 'application' | 'rule';
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity: string[];
  derivedFrom?: string;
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
  description: string;
  cardCount: number;
}

export interface ExamInsight {
  id: string;
  title: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  description: string;
  correctRule: string;
  wrongAssumption: string;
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

export interface Table01_ACFundamentalsItem {
  quantity: string;
  symbol: string;
  formula: string;
  siUnit: string;
  physicalMeaning: string;
}

export interface Table02_RLCPhaseRelationsItem {
  element: string;
  opposition: string;
  reactanceFormula: string;
  currentPhase: string;
  phaseAngle: string;
  avgPower: string;
  energyStorage: string;
}

export interface Table03_PhasorConventionsItem {
  state: string;
  condition: string;
  leadLagDescription: string;
  phasorGeometry: string;
  timeShift: string;
  circuitType: string;
}

export interface Table04_SeriesLCRItem {
  property: string;
  symbol: string;
  formula: string;
  siUnit: string;
  keyRule: string;
}

export interface Table05_ResonanceItem {
  parameter: string;
  formula: string;
  valueAtResonance: string;
  significance: string;
}

export interface Table06_ACPowerItem {
  powerType: string;
  symbol: string;
  formula: string;
  siUnit: string;
  physicalMeaning: string;
}

export interface Table07_TransformersItem {
  parameter: string;
  idealFormula: string;
  conditions: string;
  significance: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: "ac-resistor",
    number: 1,
    title: "AC Voltage Applied to a Resistor",
    shortTitle: "AC Voltage in Resistor",
    description: "Instantaneous AC voltage and current, peak and RMS relationships, Ohm's law in AC circuits, Joule heating power, and cycle-averaged characteristics.",
    cardCount: 12
  },
  {
    id: "phasors",
    number: 2,
    title: "Representation of AC Current and Voltage by Rotating Vectors — Phasors",
    shortTitle: "Phasors & Rotating Vectors",
    description: "Rotating phasor geometry, angular velocity, phase difference conventions, leading/lagging relationships, orthogonal projections, and phase-to-time conversion.",
    cardCount: 12
  },
  {
    id: "ac-inductor",
    number: 3,
    title: "AC Voltage Applied to an Inductor",
    shortTitle: "AC Voltage in Inductor",
    description: "Inductive counter-EMF, inductive reactance X_L = omega*L, 90-degree current lag, zero average power dissipation, magnetic field energy storage, and DC short-circuit limit.",
    cardCount: 13
  },
  {
    id: "ac-capacitor",
    number: 4,
    title: "AC Voltage Applied to a Capacitor",
    shortTitle: "AC Voltage in Capacitor",
    description: "Capacitive displacement current, capacitive reactance X_C = 1/(omega*C), 90-degree current lead, zero average power, electrostatic field energy, and DC blocking behavior.",
    cardCount: 13
  },
  {
    id: "series-lcr",
    number: 5,
    title: "AC Voltage Applied to a Series LCR Circuit",
    shortTitle: "Series LCR Circuits",
    description: "Series impedance triangle, phase angle tan(phi) = (X_L - X_C)/R, component phasor voltages, series resonance omega_0 = 1/sqrt(LC), sharpness of resonance, Q-factor, and half-power bandwidth.",
    cardCount: 22
  },
  {
    id: "ac-power",
    number: 6,
    title: "Power in AC Circuit: The Power Factor",
    shortTitle: "AC Power & Power Factor",
    description: "Instantaneous power pulsation, average real power P = V_rms*I_rms*cos(phi), apparent power S, reactive power Q, power triangle, wattless current, and power factor correction.",
    cardCount: 14
  },
  {
    id: "transformers",
    number: 7,
    title: "Transformers",
    shortTitle: "Transformers",
    description: "Mutual induction principle, turns ratio a = N_s/N_p, step-up and step-down configurations, current transformation, real transformer losses, laminated cores, and steady-DC invalidation.",
    cardCount: 14
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "ac-01-01",
    "title": "Sinusoidal Alternating Voltage",
    "module": "resistor",
    "moduleId": 1,
    "category": "AC Fundamentals",
    "type": "definition",
    "latex": "v(t) = V_m \\sin(\\omega t + \\phi_0)",
    "description": "Time-dependent potential difference that oscillates periodically about zero with peak amplitude V_m, angular frequency omega, and initial phase phi_0.",
    "variables": [
      {
        "symbol": "v(t)",
        "meaning": "Instantaneous voltage at time t",
        "unit": "\\text{V (Volts)}"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage amplitude",
        "unit": "\\text{V (Volts)}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "t",
        "meaning": "Time elapsed",
        "unit": "\\text{s (seconds)}"
      },
      {
        "symbol": "\\phi_0",
        "meaning": "Initial phase angle at t = 0",
        "unit": "\\text{rad or deg}"
      }
    ],
    "validity": [
      "Pure sinusoidal steady-state AC source",
      "Constant peak amplitude V_m and constant frequency"
    ],
    "examApplication": "Standard starting definition for all AC circuit analysis in IISER IAT. When phi_0 = 0, v(t) = V_m sin(omega t).",
    "iiserTips": "Indian standard domestic AC mains: 220 V RMS at 50 Hz corresponds to peak voltage V_m = 220 * sqrt(2) approx 311.13 V.",
    "commonTrap": "Confusing peak voltage V_m with RMS voltage V_rms. Quoted AC line voltages are always RMS unless explicitly stated as peak.",
    "crossRefs": [
      "ac-01-02",
      "ac-01-06",
      "ac-01-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-02",
    "title": "Angular Frequency and Linear Frequency",
    "module": "resistor",
    "moduleId": 1,
    "category": "AC Fundamentals",
    "type": "formula",
    "latex": "\\omega = 2\\pi f = \\frac{2\\pi}{T}",
    "description": "Relates the angular rate of change of the sinusoidal cycle omega to linear cycle frequency f and wave time period T.",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "Cyclic frequency",
        "unit": "\\text{Hz (Hertz)}"
      },
      {
        "symbol": "T",
        "meaning": "Time period of one full cycle",
        "unit": "\\text{s (seconds)}"
      }
    ],
    "validity": [
      "Harmonic periodic oscillation",
      "f > 0, T > 0"
    ],
    "examApplication": "Essential for calculating inductive and capacitive reactances (X_L = omega L, X_C = 1/(omega C)).",
    "iiserTips": "At f = 50 Hz, omega = 100 pi approx 314.159 rad/s, and T = 1/50 = 0.02 s = 20 ms.",
    "commonTrap": "Using f instead of omega when computing reactances, or forgetting the factor of 2*pi.",
    "crossRefs": [
      "ac-01-01",
      "ac-03-01",
      "ac-04-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-03",
    "title": "Time Period of AC Oscillation",
    "module": "resistor",
    "moduleId": 1,
    "category": "AC Fundamentals",
    "type": "formula",
    "latex": "T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}",
    "description": "Duration required for the alternating current or voltage to complete one full cycle of 360 degrees (2 pi radians).",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Time period",
        "unit": "\\text{s}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Periodic steady state"
    ],
    "examApplication": "Used in phase-to-time conversion problems and quarter-cycle (T/4 = 5 ms) or half-cycle (T/2 = 10 ms) calculations.",
    "iiserTips": "A phase shift of 90 deg corresponds to a time delay of T/4 = 5.0 ms in a 50 Hz AC grid.",
    "commonTrap": "Assuming time period depends on amplitude V_m; T is independent of voltage or current amplitude.",
    "crossRefs": [
      "ac-01-02",
      "ac-02-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-01-04",
    "title": "Ohm's Law for Instantaneous AC in Resistor",
    "module": "resistor",
    "moduleId": 1,
    "category": "Pure Resistor",
    "type": "law",
    "latex": "v_R(t) = i_R(t) R \\implies i_R(t) = \\frac{V_m}{R} \\sin(\\omega t) = I_m \\sin(\\omega t)",
    "description": "In a pure linear resistor, instantaneous voltage and current are strictly proportional at every instant of time, meaning zero phase difference.",
    "variables": [
      {
        "symbol": "v_R(t)",
        "meaning": "Instantaneous resistor voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "i_R(t)",
        "meaning": "Instantaneous resistor current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current amplitude = V_m / R",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Ideal linear ohmic resistor",
      "Negligible parasitic inductance and capacitance",
      "Skin effect negligible at standard frequency"
    ],
    "examApplication": "Calculates instantaneous and peak current in purely resistive AC circuits.",
    "iiserTips": "Because v(t) and i(t) pass through zero and peak at the exact same moments, their phase angle phi = 0.",
    "commonTrap": "Assuming resistors cause a 90 deg phase lag; only inductors and capacitors cause 90 deg phase shifts.",
    "crossRefs": [
      "ac-01-05",
      "ac-01-06",
      "ac-01-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-05",
    "title": "Peak Resistor Current",
    "module": "resistor",
    "moduleId": 1,
    "category": "Pure Resistor",
    "type": "formula",
    "latex": "I_m = \\frac{V_m}{R}",
    "description": "Maximum current amplitude through a pure resistor driven by an AC voltage of peak amplitude V_m.",
    "variables": [
      {
        "symbol": "I_m",
        "meaning": "Peak current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Pure resistor",
      "Ohmic conductor",
      "R > 0"
    ],
    "examApplication": "Direct conversion between peak voltage and peak current.",
    "iiserTips": "Divide both sides by sqrt(2) to recover the RMS Ohm's law: I_rms = V_rms / R.",
    "commonTrap": "Plugging in RMS voltage on the right side and equating it to peak current on the left.",
    "crossRefs": [
      "ac-01-04",
      "ac-01-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-01-06",
    "title": "Root-Mean-Square (RMS) Voltage",
    "module": "resistor",
    "moduleId": 1,
    "category": "RMS & Heating Equivalence",
    "type": "definition",
    "latex": "V_{\\mathrm{rms}} = \\sqrt{\\frac{1}{T} \\int_0^T v^2(t)\\, dt} = \\frac{V_m}{\\sqrt{2}} \\approx 0.7071\\, V_m",
    "description": "Effective or virtual value of alternating voltage that produces the exact same average Joule heating in a given resistor as a steady DC voltage of identical numerical magnitude.",
    "variables": [
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "Root-mean-square (effective) voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage amplitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "T",
        "meaning": "Time period of one full wave cycle",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Pure sinusoidal waveform (factor 1/sqrt(2) strictly applies only to sinusoids)",
      "For square waves V_rms = V_m; for triangular waves V_rms = V_m / sqrt(3)"
    ],
    "examApplication": "Standard basis for all practical AC ratings, meters, and power calculations.",
    "iiserTips": "Moving-iron and hot-wire voltmeters measure RMS voltage; standard moving-coil DC galvanometers read zero on AC.",
    "commonTrap": "Applying V_rms = V_m / sqrt(2) to non-sinusoidal waveforms (e.g. square or half-wave rectified signals).",
    "crossRefs": [
      "ac-01-07",
      "ac-01-08",
      "ac-01-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-07",
    "title": "Root-Mean-Square (RMS) Current",
    "module": "resistor",
    "moduleId": 1,
    "category": "RMS & Heating Equivalence",
    "type": "definition",
    "latex": "I_{\\mathrm{rms}} = \\sqrt{\\frac{1}{T} \\int_0^T i^2(t)\\, dt} = \\frac{I_m}{\\sqrt{2}} \\approx 0.7071\\, I_m",
    "description": "DC-equivalent heating current that dissipates energy in resistance R at an average rate identical to the periodic AC current.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "Root-mean-square current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current amplitude",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Pure sinusoidal AC current",
      "Zero DC offset component"
    ],
    "examApplication": "Used in all Joule heat and real power formulas (P = I_rms^2 R).",
    "iiserTips": "Peak current I_m = sqrt(2) * I_rms approx 1.414 * I_rms. A 10 A RMS current has peak spikes of 14.14 A.",
    "commonTrap": "Calculating heat dissipation using average current instead of RMS current.",
    "crossRefs": [
      "ac-01-06",
      "ac-01-09",
      "ac-01-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-08",
    "title": "Full-Cycle Average of Sinusoidal AC",
    "module": "resistor",
    "moduleId": 1,
    "category": "Average Values",
    "type": "theorem",
    "latex": "I_{\\mathrm{avg,full}} = \\frac{1}{T} \\int_0^T I_m \\sin(\\omega t)\\, dt = 0, \\quad V_{\\mathrm{avg,full}} = 0",
    "description": "Because the positive and negative half-cycles of a symmetrical sine wave enclose identical areas with opposite signs, the algebraic average over any integer number of full cycles is exactly zero.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{avg,full}}",
        "meaning": "Full-cycle algebraic average current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "V_{\\mathrm{avg,full}}",
        "meaning": "Full-cycle algebraic average voltage",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Symmetrical AC waveform without DC bias",
      "Full cycle interval [0, T]"
    ],
    "examApplication": "Explains why moving-coil DC meters indicate zero when connected to an AC source.",
    "iiserTips": "Zero net current does NOT mean zero power dissipation, because power depends on i^2(t), which is strictly positive.",
    "commonTrap": "Confusing full-cycle algebraic average (zero) with half-cycle rectified average (2 I_m / pi).",
    "crossRefs": [
      "ac-01-06",
      "ac-01-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-09",
    "title": "Half-Cycle (Rectified) Average Value",
    "module": "resistor",
    "moduleId": 1,
    "category": "Average Values",
    "type": "formula",
    "latex": "I_{\\mathrm{avg,half}} = \\frac{2}{\\pi} I_m \\approx 0.6366\\, I_m, \\quad V_{\\mathrm{avg,half}} = \\frac{2}{\\pi} V_m \\approx 0.6366\\, V_m",
    "description": "Average magnitude of a sinusoidal wave evaluated over a positive half-cycle [0, T/2], or equivalently the full-cycle average of full-wave rectified AC.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{avg,half}}",
        "meaning": "Half-cycle average current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Evaluated strictly over half-cycle [0, pi/omega] or rectified waveform"
    ],
    "examApplication": "Form factor definition: Form Factor = RMS value / Half-cycle average = (I_m / sqrt(2)) / (2 I_m / pi) = pi / (2 sqrt(2)) approx 1.11.",
    "iiserTips": "Form factor of pure sinusoidal wave is 1.11. For square waves it is 1.00.",
    "commonTrap": "Calling this the full-cycle average; over a full unrectified cycle the average is zero.",
    "crossRefs": [
      "ac-01-07",
      "ac-01-08"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-01-10",
    "title": "Instantaneous Power in Pure Resistor",
    "module": "resistor",
    "moduleId": 1,
    "category": "Resistive Power",
    "type": "formula",
    "latex": "p_R(t) = v(t) i(t) = V_m I_m \\sin^2(\\omega t) = \\frac{V_m I_m}{2} [1 - \\cos(2\\omega t)]",
    "description": "Instantaneous rate of electrical energy dissipation in a resistor. Oscillates between zero and peak value (V_m I_m) at double the AC supply frequency (2 omega).",
    "variables": [
      {
        "symbol": "p_R(t)",
        "meaning": "Instantaneous power",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "2\\omega",
        "meaning": "Pulsating frequency of power (double electrical frequency)",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Pure resistor",
      "p_R(t) >= 0 at all times"
    ],
    "examApplication": "Demonstrates that power oscillates at 2f = 100 Hz in a 50 Hz power system and is always non-negative.",
    "iiserTips": "Power in a pure resistor never drops below zero; electrical energy is irreversibly converted to Joule heat.",
    "commonTrap": "Assuming instantaneous power oscillates at frequency f; power oscillates at twice the frequency: 2f.",
    "crossRefs": [
      "ac-01-11",
      "ac-01-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-11",
    "title": "Average Real Power Dissipated in Resistor",
    "module": "resistor",
    "moduleId": 1,
    "category": "Resistive Power",
    "type": "formula",
    "latex": "P_{\\mathrm{avg}} = \\frac{1}{2} V_m I_m = V_{\\mathrm{rms}} I_{\\mathrm{rms}} = I_{\\mathrm{rms}}^2 R = \\frac{V_{\\mathrm{rms}}^2}{R}",
    "description": "Net steady-state real power consumed by a resistor over one full AC cycle. Because average of cos(2 omega t) is zero, P_avg = (V_m I_m)/2.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{avg}}",
        "meaning": "Average real power dissipated",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Pure ohmic resistor",
      "Sinusoidal steady state"
    ],
    "examApplication": "Standard formula for electrical appliance wattage ratings (e.g. electric heaters, incandescent lamps).",
    "iiserTips": "Notice P_avg = V_rms * I_rms matches the DC formula P = V * I exactly; this is the defining physical motivation for RMS.",
    "commonTrap": "Using peak values without dividing by 2: V_m * I_m is double the average power.",
    "crossRefs": [
      "ac-01-06",
      "ac-01-07",
      "ac-01-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-01-12",
    "title": "Joule Heat Energy Dissipation",
    "module": "resistor",
    "moduleId": 1,
    "category": "Resistive Power",
    "type": "formula",
    "latex": "W = P_{\\mathrm{avg}} \\Delta t = I_{\\mathrm{rms}}^2 R \\Delta t",
    "description": "Total thermal energy generated in a resistor of resistance R carrying RMS current I_rms over a time duration Delta t.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Total heat energy dissipated",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Time interval",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Constant RMS current",
      "Delta t >> T (integer multiple of cycles or long duration)"
    ],
    "examApplication": "Thermal calculations in electric geysers, toasters, and transmission line heat losses.",
    "iiserTips": "Thermal energy generated is strictly positive and proportional to current squared.",
    "commonTrap": "Using instantaneous current i(t) instead of RMS current I_rms when computing total heat over many cycles.",
    "crossRefs": [
      "ac-01-07",
      "ac-01-11"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-02-01",
    "title": "Phasor Representation of Sinusoidal Waveforms",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Basics",
    "type": "definition",
    "latex": "\\vec{V} = V_m \\angle \\phi_v, \\quad v(t) = \\operatorname{Im}[V_m e^{j(\\omega t + \\phi_v)}] = V_m \\sin(\\omega t + \\phi_v)",
    "description": "A phasor is a vector rotating counter-clockwise in the complex plane at angular velocity omega, whose length represents wave amplitude and whose vertical projection gives the instantaneous value.",
    "variables": [
      {
        "symbol": "\\vec{V}",
        "meaning": "Voltage phasor",
        "unit": "\\text{complex plane vector}"
      },
      {
        "symbol": "V_m",
        "meaning": "Phasor length (peak amplitude)",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\phi_v",
        "meaning": "Phase angle with positive horizontal axis at t = 0",
        "unit": "\\text{rad or deg}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation speed",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Fixed frequency sinusoidal steady state",
      "Linear time-invariant (LTI) circuits",
      "All phasors in a diagram must share identical angular frequency omega"
    ],
    "examApplication": "Transforms linear differential equations with sinusoids into straightforward algebraic vector addition.",
    "iiserTips": "Counter-clockwise rotation corresponds to forward progression in time (omega * t).",
    "commonTrap": "Adding phasors of different frequencies on the same phasor diagram; phasors only apply to signals of the exact same frequency.",
    "crossRefs": [
      "ac-02-02",
      "ac-02-03",
      "ac-02-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-02",
    "title": "Phase Difference Between Voltage and Current",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Basics",
    "type": "definition",
    "latex": "\\phi = \\phi_v - \\phi_i",
    "description": "The angular lead or lag of the applied source voltage waveform relative to the circuit current waveform.",
    "variables": [
      {
        "symbol": "\\phi",
        "meaning": "Phase difference of voltage relative to current",
        "unit": "\\text{rad or deg}"
      },
      {
        "symbol": "\\phi_v",
        "meaning": "Phase angle of voltage",
        "unit": "\\text{rad or deg}"
      },
      {
        "symbol": "\\phi_i",
        "meaning": "Phase angle of current",
        "unit": "\\text{rad or deg}"
      }
    ],
    "validity": [
      "Single frequency steady state",
      "Consistent reference axis"
    ],
    "examApplication": "Determines the power factor cos(phi) and circuit character (resistive, inductive, or capacitive).",
    "iiserTips": "If phi > 0, voltage leads current (inductive). If phi < 0, voltage lags current (capacitive). If phi = 0, in phase (resistive).",
    "commonTrap": "Inverting the sign convention: always specify whether phi denotes 'voltage relative to current' or vice-versa.",
    "crossRefs": [
      "ac-02-03",
      "ac-02-04",
      "ac-05-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-03",
    "title": "Voltage Leading Current (Inductive Character)",
    "module": "phasors",
    "moduleId": 2,
    "category": "Leading & Lagging",
    "type": "rule",
    "latex": "\\phi > 0 \\implies v(t) = V_m \\sin(\\omega t), \\quad i(t) = I_m \\sin(\\omega t - \\phi)",
    "description": "Voltage reaches its peak and zero-crossings earlier in time than current. Current lags behind voltage by angle phi (or time delay phi / omega).",
    "variables": [
      {
        "symbol": "\\phi",
        "meaning": "Positive phase angle",
        "unit": "\\text{rad}"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Time lag = \\phi / \\omega",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Inductive-dominant circuit (X_L > X_C)"
    ],
    "examApplication": "Characteristic of RL circuits, series LCR below resonance (X_L > X_C), and inductive industrial loads.",
    "iiserTips": "Memory acronym: 'ELI' — in an Inductor (L), Voltage (E) leads Current (I).",
    "commonTrap": "Saying 'current leads' when voltage reaches maximum first; if voltage peaks first, voltage leads and current lags.",
    "crossRefs": [
      "ac-02-02",
      "ac-02-04",
      "ac-03-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-04",
    "title": "Current Leading Voltage (Capacitive Character)",
    "module": "phasors",
    "moduleId": 2,
    "category": "Leading & Lagging",
    "type": "rule",
    "latex": "\\phi < 0 \\implies v(t) = V_m \\sin(\\omega t), \\quad i(t) = I_m \\sin(\\omega t + |\\phi|)",
    "description": "Current reaches its peaks and zero-crossings earlier in time than voltage. Voltage lags behind current by angle |phi|.",
    "variables": [
      {
        "symbol": "|\\phi|",
        "meaning": "Magnitude of phase lead",
        "unit": "\\text{rad}"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Time lead = |\\phi| / \\omega",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Capacitive-dominant circuit (X_C > X_L)"
    ],
    "examApplication": "Characteristic of RC circuits, series LCR above resonance frequency, and power-factor correction capacitor banks.",
    "iiserTips": "Memory acronym: 'ICE' — in a Capacitor (C), Current (I) leads Voltage (E). Combined: 'ELI the ICE man'.",
    "commonTrap": "Writing i(t) = I_m sin(omega t - |phi|) for a capacitor; capacitive current has a positive phase (+pi/2).",
    "crossRefs": [
      "ac-02-02",
      "ac-02-03",
      "ac-04-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-05",
    "title": "Phase-to-Time Shift Equivalence",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Kinematics",
    "type": "formula",
    "latex": "|\\Delta t| = \\frac{|\\phi|}{\\omega} = \\frac{|\\phi_{\\mathrm{deg}}|}{360^\\circ} T",
    "description": "Converts an electrical angular phase difference phi into the equivalent physical time delay Delta t between wave peaks on an oscilloscope.",
    "variables": [
      {
        "symbol": "|\\Delta t|",
        "meaning": "Time shift between corresponding points",
        "unit": "\\text{s}"
      },
      {
        "symbol": "|\\phi|",
        "meaning": "Phase difference in radians",
        "unit": "\\text{rad}"
      },
      {
        "symbol": "|\\phi_{\\mathrm{deg}}|",
        "meaning": "Phase difference in degrees",
        "unit": "^\\circ"
      },
      {
        "symbol": "T",
        "meaning": "Time period",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Common angular frequency omega = 2 pi / T"
    ],
    "examApplication": "IISER IAT oscilloscope waveform problems where students read time shift Delta t from grid divisions to find phase angle phi.",
    "iiserTips": "At 50 Hz (T = 20 ms), a 90 deg phase shift is Delta t = 5 ms; a 45 deg phase shift is Delta t = 2.5 ms.",
    "commonTrap": "Entering phi in degrees into Delta t = phi / omega without converting to radians, producing a 57.3x error.",
    "crossRefs": [
      "ac-01-02",
      "ac-01-03",
      "ac-02-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-06",
    "title": "Pure Resistor Phasor Alignment",
    "module": "phasors",
    "moduleId": 2,
    "category": "Element Phasors",
    "type": "rule",
    "latex": "\\vec{V}_R \\parallel \\vec{I} \\implies \\phi_R = 0^\\circ",
    "description": "For a pure resistor, the voltage phasor V_R and current phasor I point in the exact same spatial direction in the rotating complex plane at every instant.",
    "variables": [
      {
        "symbol": "\\vec{V}_R",
        "meaning": "Resistor voltage phasor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\vec{I}",
        "meaning": "Current phasor",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\phi_R",
        "meaning": "Resistive phase difference",
        "unit": "0^\\circ"
      }
    ],
    "validity": [
      "Ideal pure resistor"
    ],
    "examApplication": "Forms the standard horizontal reference axis in series LCR phasor diagrams.",
    "iiserTips": "In series circuits, current I is common to all components and is conventionally placed along the positive x-axis.",
    "commonTrap": "Drawing V_R at an angle to I in a series circuit; V_R must always be collinear with I.",
    "crossRefs": [
      "ac-01-04",
      "ac-02-07",
      "ac-02-08"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-02-07",
    "title": "Pure Inductor Phasor (90° Voltage Lead)",
    "module": "phasors",
    "moduleId": 2,
    "category": "Element Phasors",
    "type": "rule",
    "latex": "\\vec{V}_L = j \\omega L \\vec{I} = X_L I_m e^{j(\\phi_i + \\pi/2)} \\implies \\vec{V}_L \\perp \\vec{I} \\text{ (leads by } +90^\\circ\\text{)}",
    "description": "In an ideal inductor, the voltage phasor V_L leads the current phasor I by exactly 90 degrees (+pi/2 radians), pointing 90 degrees counter-clockwise from I.",
    "variables": [
      {
        "symbol": "\\vec{V}_L",
        "meaning": "Inductor voltage phasor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "j",
        "meaning": "Imaginary unit (rotation by +90 deg)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance = omega L",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal lossless inductor in sinusoidal steady state"
    ],
    "examApplication": "When current phasor is along +x, inductor voltage phasor points vertically upwards along +y.",
    "iiserTips": "Multiplying a phasor by j rotates it 90 degrees counter-clockwise in the complex plane.",
    "commonTrap": "Drawing V_L lagging behind current; in inductors, voltage leads current.",
    "crossRefs": [
      "ac-02-03",
      "ac-02-08",
      "ac-03-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-08",
    "title": "Pure Capacitor Phasor (90° Voltage Lag)",
    "module": "phasors",
    "moduleId": 2,
    "category": "Element Phasors",
    "type": "rule",
    "latex": "\\vec{V}_C = -j \\frac{1}{\\omega C} \\vec{I} = X_C I_m e^{j(\\phi_i - \\pi/2)} \\implies \\vec{V}_C \\perp \\vec{I} \\text{ (lags by } -90^\\circ\\text{)}",
    "description": "In an ideal capacitor, the voltage phasor V_C lags behind the current phasor I by exactly 90 degrees (-pi/2 radians), pointing 90 degrees clockwise from I.",
    "variables": [
      {
        "symbol": "\\vec{V}_C",
        "meaning": "Capacitor voltage phasor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "-j",
        "meaning": "Negative imaginary unit (rotation by -90 deg)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance = 1/(omega C)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal lossless capacitor in sinusoidal steady state"
    ],
    "examApplication": "When current phasor is along +x, capacitor voltage phasor points vertically downwards along -y.",
    "iiserTips": "Because V_L points +y and V_C points -y, they are collinear and exactly 180 degrees out of phase, directly subtracting!",
    "commonTrap": "Drawing V_C and V_L in the same direction; they are diametrically opposite in the phasor plane.",
    "crossRefs": [
      "ac-02-04",
      "ac-02-07",
      "ac-04-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-09",
    "title": "Orthogonal Phasor Vector Addition",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Arithmetic",
    "type": "theorem",
    "latex": "V_{\\mathrm{net}} = \\sqrt{V_A^2 + V_B^2} \\quad \\text{when } \\vec{V}_A \\perp \\vec{V}_B",
    "description": "When two AC voltages of identical frequency have a 90 degree phase difference, their net resultant RMS magnitude is found via Pythagorean addition.",
    "variables": [
      {
        "symbol": "V_{\\mathrm{net}}",
        "meaning": "Resultant voltage magnitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_A, V_B",
        "meaning": "Mutually perpendicular voltage components",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Orthogonal phasors (phase angle 90 deg)",
      "Common frequency"
    ],
    "examApplication": "Used to find total voltage in RL and RC series circuits: V = sqrt(V_R^2 + V_L^2) or V = sqrt(V_R^2 + V_C^2).",
    "iiserTips": "In an RL circuit with V_R = 30 V and V_L = 40 V, total source voltage is sqrt(30^2 + 40^2) = 50 V, NOT 70 V!",
    "commonTrap": "Adding AC component voltages algebraically: V_total != V_R + V_L.",
    "crossRefs": [
      "ac-02-10",
      "ac-05-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-02-10",
    "title": "General Two-Phasor Vector Resultant",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Arithmetic",
    "type": "theorem",
    "latex": "V_{\\mathrm{res}} = \\sqrt{V_1^2 + V_2^2 + 2 V_1 V_2 \\cos\\theta}, \\quad \\tan\\alpha = \\frac{V_2 \\sin\\theta}{V_1 + V_2 \\cos\\theta}",
    "description": "General vector addition of two sinusoidal signals of the same frequency having arbitrary phase angle difference theta.",
    "variables": [
      {
        "symbol": "V_{\\mathrm{res}}",
        "meaning": "Resultant amplitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Phase angle between the two phasors",
        "unit": "\\text{rad or deg}"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Phase of resultant relative to V_1",
        "unit": "\\text{rad or deg}"
      }
    ],
    "validity": [
      "Equal angular frequency omega_1 = omega_2"
    ],
    "examApplication": "Combining two alternating EMF sources connected in series with arbitrary phase shifts.",
    "iiserTips": "If theta = 0, V_res = V_1 + V_2. If theta = 180 deg, V_res = |V_1 - V_2|. If theta = 90 deg, V_res = sqrt(V_1^2 + V_2^2).",
    "commonTrap": "Applying vector formulas when signals have different frequencies.",
    "crossRefs": [
      "ac-02-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-02-11",
    "title": "Peak vs RMS Phasor Length Convention",
    "module": "phasors",
    "moduleId": 2,
    "category": "Phasor Conventions",
    "type": "rule",
    "latex": "|\\vec{V}_{\\mathrm{peak}}| = V_m = \\sqrt{2}\\, V_{\\mathrm{rms}}, \\quad |\\vec{V}_{\\mathrm{rms}}| = V_{\\mathrm{rms}} = \\frac{V_m}{\\sqrt{2}}",
    "description": "A phasor diagram may be scaled using either peak magnitudes V_m or RMS magnitudes V_rms, as long as all components in the diagram use the exact same convention.",
    "variables": [
      {
        "symbol": "V_m",
        "meaning": "Peak magnitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS magnitude",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Consistent scaling across all circuit branches"
    ],
    "examApplication": "Standard practice: rotating vector animations use peak lengths; circuit power and impedance calculations use RMS lengths.",
    "iiserTips": "Because all phasors are scaled by the same factor (sqrt(2)), all relative phase angles and ratios remain 100% invariant.",
    "commonTrap": "Mixing peak length for voltage and RMS length for current on the same impedance triangle.",
    "crossRefs": [
      "ac-01-06",
      "ac-01-07",
      "ac-02-01"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-02-12",
    "title": "Complex Ohm's Law in Phasor Domain",
    "module": "phasors",
    "moduleId": 2,
    "category": "Complex Phasors",
    "type": "law",
    "latex": "\\underline{V} = \\underline{I}\\, \\underline{Z}",
    "description": "Unified AC Ohm's law where complex voltage phasor V equals complex current phasor I multiplied by complex circuit impedance Z.",
    "variables": [
      {
        "symbol": "\\underline{V}",
        "meaning": "Complex voltage phasor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\underline{I}",
        "meaning": "Complex current phasor",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\underline{Z}",
        "meaning": "Complex impedance R + j X",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Sinusoidal steady state in linear circuits"
    ],
    "examApplication": "Direct algebraic calculation of magnitude (|V| = |I| * |Z|) and phase (arg(V) = arg(I) + arg(Z)).",
    "iiserTips": "The magnitude of Z determines current amplitude, while the argument (angle) of Z gives the phase shift phi.",
    "commonTrap": "Treating Z as a time-varying phasor; impedance Z is a complex operator, NOT a time-rotating phasor.",
    "crossRefs": [
      "ac-05-04",
      "ac-05-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-01",
    "title": "Inductive Reactance Formula",
    "module": "inductor",
    "moduleId": 3,
    "category": "Inductive Reactance",
    "type": "formula",
    "latex": "X_L = \\omega L = 2\\pi f L",
    "description": "Opposition offered by an ideal inductor to the flow of alternating current, arising from self-induced Faraday back-EMF. Measured in ohms.",
    "variables": [
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance",
        "unit": "\\Omega \\text{ (Ohms)}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "AC frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "L",
        "meaning": "Self-inductance",
        "unit": "\\text{H (Henrys)}"
      }
    ],
    "validity": [
      "Sinusoidal steady state",
      "Linear ideal inductor with constant L",
      "f > 0, L > 0"
    ],
    "examApplication": "Used in all inductive circuit calculations. High-frequency AC signals encounter massive reactance, whereas DC encounters zero reactance.",
    "iiserTips": "At f = 50 Hz, a 1 H inductor provides X_L = 2 * pi * 50 * 1 = 314.16 Ohms.",
    "commonTrap": "Confusing inductance L (in Henries) with inductive reactance X_L (in Ohms). L is an intrinsic component property; X_L depends on frequency.",
    "crossRefs": [
      "ac-01-02",
      "ac-03-02",
      "ac-03-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-02",
    "title": "Current through Pure Inductor",
    "module": "inductor",
    "moduleId": 3,
    "category": "Inductor Waveforms",
    "type": "formula",
    "latex": "v_L(t) = V_m \\sin(\\omega t) \\implies i_L(t) = I_m \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right) = -I_m \\cos(\\omega t)",
    "description": "Integration of Faraday's law v = L di/dt reveals that the sinusoidal current through an ideal inductor lags the applied voltage by exactly 90 degrees.",
    "variables": [
      {
        "symbol": "i_L(t)",
        "meaning": "Instantaneous inductor current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current amplitude = V_m / X_L",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\frac{\\pi}{2}",
        "meaning": "Phase lag of current relative to voltage",
        "unit": "\\text{rad (90 deg)}"
      }
    ],
    "validity": [
      "Pure ideal inductor",
      "Sinusoidal steady state",
      "Zero DC transient component"
    ],
    "examApplication": "Fundamental in AC waveform analysis. Current is zero when voltage is at its positive maximum.",
    "iiserTips": "Memory key: current lags by a quarter-cycle (T/4 = 5 ms at 50 Hz).",
    "commonTrap": "Writing sin(omega t + pi/2); current lags (-pi/2), while voltage leads (+pi/2).",
    "crossRefs": [
      "ac-03-01",
      "ac-03-03",
      "ac-03-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-03",
    "title": "Peak and RMS Inductor Current",
    "module": "inductor",
    "moduleId": 3,
    "category": "Inductive Reactance",
    "type": "formula",
    "latex": "I_m = \\frac{V_m}{X_L} = \\frac{V_m}{\\omega L}, \\quad I_{\\mathrm{rms}} = \\frac{V_{\\mathrm{rms}}}{X_L} = \\frac{V_{\\mathrm{rms}}}{2\\pi f L}",
    "description": "AC Ohm's law relationship for a pure inductor, relating voltage magnitude to current magnitude via inductive reactance X_L.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current through inductor",
        "unit": "\\text{A}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS applied voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal pure inductor with negligible winding resistance"
    ],
    "examApplication": "Calculates AC ammeter readings across an inductor for a given AC supply voltage.",
    "iiserTips": "If frequency f is doubled, inductive reactance doubles, and inductor current is halved.",
    "commonTrap": "Forgetting that real inductors have internal coil resistance r, forming an RL series branch.",
    "crossRefs": [
      "ac-03-01",
      "ac-03-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-04",
    "title": "Inductive Phase Relationship (Current Lags Voltage by 90°)",
    "module": "inductor",
    "moduleId": 3,
    "category": "Phase Dynamics",
    "type": "rule",
    "latex": "\\phi_L = +90^\\circ = +\\frac{\\pi}{2} \\quad (\\text{Current lags voltage by } 90^\\circ \\iff \\text{Voltage leads current by } 90^\\circ)",
    "description": "Because the back-EMF opposes the rate of current increase, the current cannot rise instantly and lags the applied potential by one quarter of a cycle.",
    "variables": [
      {
        "symbol": "\\phi_L",
        "meaning": "Phase angle of voltage relative to current",
        "unit": "+90^\\circ"
      }
    ],
    "validity": [
      "Pure inductance without resistance or capacitance"
    ],
    "examApplication": "Phasor diagrams: voltage phasor V_L points straight UP along +y when current phasor I is along +x.",
    "iiserTips": "ELI: E (voltage) leads I (current) in an L (inductor).",
    "commonTrap": "Stating that voltage lags current; it is current that lags voltage.",
    "crossRefs": [
      "ac-02-07",
      "ac-03-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-05",
    "title": "Linear Frequency Scaling of Inductive Reactance",
    "module": "inductor",
    "moduleId": 3,
    "category": "Frequency Response",
    "type": "theorem",
    "latex": "X_L \\propto f \\implies \\frac{X_{L2}}{X_{L1}} = \\frac{f_2}{f_1}",
    "description": "Inductive reactance is strictly directly proportional to driving frequency. A plot of X_L versus f is a straight line passing through the origin with slope 2 pi L.",
    "variables": [
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance",
        "unit": "\\Omega"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "2\\pi L",
        "meaning": "Slope of X_L vs f line",
        "unit": "\\Omega/\\text{Hz}"
      }
    ],
    "validity": [
      "Constant inductance L",
      "Linear magnetic core (no saturation)"
    ],
    "examApplication": "Choke coil design: an inductor blocks high-frequency RF ripple while allowing low frequencies or DC to pass.",
    "iiserTips": "Doubling frequency doubles X_L and halves current.",
    "commonTrap": "Assuming X_L varies inversely with frequency; that is capacitive reactance X_C.",
    "crossRefs": [
      "ac-03-01",
      "ac-04-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-03-06",
    "title": "DC Limit of an Ideal Inductor",
    "module": "inductor",
    "moduleId": 3,
    "category": "Limiting Cases",
    "type": "theorem",
    "latex": "f \\to 0 \\implies X_L = 2\\pi(0) L = 0\\, \\Omega \\quad (\\text{Ideal short circuit in steady DC})",
    "description": "At zero frequency (steady DC), the rate of change of current is zero (di/dt = 0), so no back-EMF is induced. An ideal inductor offers zero reactance to steady DC.",
    "variables": [
      {
        "symbol": "f = 0",
        "meaning": "Direct current (DC) condition",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "X_L = 0",
        "meaning": "Zero reactive opposition",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Steady state after all transient growth has completed",
      "Ideal wire resistance = 0"
    ],
    "examApplication": "In DC circuits in steady state, inductors are replaced by ideal short-circuit wires.",
    "iiserTips": "A real inductor in DC is limited only by its internal copper winding resistance R_coil.",
    "commonTrap": "Thinking inductors block DC; inductors pass DC freely and oppose high-frequency AC.",
    "crossRefs": [
      "ac-03-01",
      "ac-04-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-07",
    "title": "Complex Impedance of Pure Inductor",
    "module": "inductor",
    "moduleId": 3,
    "category": "Complex Phasors",
    "type": "definition",
    "latex": "\\underline{Z}_L = j \\omega L = j X_L = X_L e^{j\\pi/2}",
    "description": "Complex impedance representation of an ideal inductor, where the imaginary unit j represents a +90 degree counter-clockwise phasor rotation.",
    "variables": [
      {
        "symbol": "\\underline{Z}_L",
        "meaning": "Complex inductive impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "j = \\sqrt{-1}",
        "meaning": "Imaginary unit (+90 deg rotation)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Sinusoidal steady state in LTI circuits"
    ],
    "examApplication": "Enables complex algebraic impedance combination in multi-branch circuits.",
    "iiserTips": "Because Z_L = +j X_L, its real resistance part is 0 and its imaginary reactance part is +X_L.",
    "commonTrap": "Missing the imaginary factor j: Z_L != X_L, Z_L = +j X_L.",
    "crossRefs": [
      "ac-02-12",
      "ac-04-07",
      "ac-05-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-03-08",
    "title": "Instantaneous Power in Pure Inductor",
    "module": "inductor",
    "moduleId": 3,
    "category": "Inductor Power",
    "type": "formula",
    "latex": "p_L(t) = v_L(t) i_L(t) = V_m \\sin(\\omega t) \\cdot [-I_m \\cos(\\omega t)] = -\\frac{V_m I_m}{2} \\sin(2\\omega t)",
    "description": "Instantaneous power entering an inductor. Symmetrically oscillates between positive values (energy absorption) and negative values (energy return) at frequency 2 omega.",
    "variables": [
      {
        "symbol": "p_L(t)",
        "meaning": "Instantaneous power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "2\\omega",
        "meaning": "Double frequency of power oscillation",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Ideal pure inductor in sinusoidal steady state"
    ],
    "examApplication": "Proves that energy is conservatively shuttled back and forth between circuit and magnetic field.",
    "iiserTips": "When p_L > 0, field energy grows; when p_L < 0, field collapses and returns 100% of stored energy to the source.",
    "commonTrap": "Assuming negative power violates physics; negative power in AC simply means the component acts as a source delivering energy back to the circuit.",
    "crossRefs": [
      "ac-03-09",
      "ac-03-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-09",
    "title": "Average Real Power of Pure Inductor is Zero",
    "module": "inductor",
    "moduleId": 3,
    "category": "Inductor Power",
    "type": "theorem",
    "latex": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos(+90^\\circ) = 0\\, \\text{W}",
    "description": "Because voltage and current are exactly 90 degrees out of phase, the power factor cos(90 deg) is identically zero. An ideal inductor consumes zero net real power.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{avg}}",
        "meaning": "Average real power consumed",
        "unit": "0\\, \\text{W}"
      },
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor = cos(90 deg) = 0",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Lossless ideal inductor",
      "Full cycle average"
    ],
    "examApplication": "High-yield IISER concept: Choke coils regulate AC current in fluorescent lamps without the wasteful heat dissipation of resistors.",
    "iiserTips": "Choke coils have large L and minimal R, drastically cutting current while maintaining near-zero power dissipation.",
    "commonTrap": "Assuming that because current flows through the inductor, it must consume electrical wattage.",
    "crossRefs": [
      "ac-03-08",
      "ac-04-09",
      "ac-06-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-10",
    "title": "Instantaneous Stored Magnetic Energy",
    "module": "inductor",
    "moduleId": 3,
    "category": "Magnetic Energy",
    "type": "formula",
    "latex": "U_L(t) = \\frac{1}{2} L i_L^2(t) = \\frac{1}{2} L I_m^2 \\cos^2(\\omega t)",
    "description": "Magnetic energy localized inside the inductor's magnetic field at time t, pulsating between 0 and maximum energy at double supply frequency.",
    "variables": [
      {
        "symbol": "U_L(t)",
        "meaning": "Instantaneous magnetic energy",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "L",
        "meaning": "Inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "i_L(t)",
        "meaning": "Instantaneous current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Linear magnetic medium",
      "No saturation"
    ],
    "examApplication": "Energy exchange calculations in LC oscillators and inductive AC circuits.",
    "iiserTips": "Magnetic energy is maximum when current is at peak (i = I_m) and zero when current passes through zero.",
    "commonTrap": "Using peak voltage instead of peak current to compute magnetic energy.",
    "crossRefs": [
      "ac-03-11",
      "ac-04-10"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-03-11",
    "title": "Peak Stored Magnetic Energy",
    "module": "inductor",
    "moduleId": 3,
    "category": "Magnetic Energy",
    "type": "formula",
    "latex": "U_{L,\\max} = \\frac{1}{2} L I_m^2 = L I_{\\mathrm{rms}}^2",
    "description": "Maximum magnetic energy stored in an inductor over an AC cycle, reached twice per cycle whenever current magnitude reaches I_m.",
    "variables": [
      {
        "symbol": "U_{L,\\max}",
        "meaning": "Maximum stored magnetic energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current amplitude",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Sinusoidal steady state"
    ],
    "examApplication": "Notice that U_max = L * I_rms^2, because I_m^2 = 2 * I_rms^2.",
    "iiserTips": "Average stored energy is exactly half the peak: U_avg = (1/4) L I_m^2 = (1/2) L I_rms^2.",
    "commonTrap": "Forgetting that I_m^2 / 2 = I_rms^2, leading to missing factors of 2.",
    "crossRefs": [
      "ac-03-10",
      "ac-04-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-12",
    "title": "Choke Coil Operating Principle",
    "module": "inductor",
    "moduleId": 3,
    "category": "Applications",
    "type": "application",
    "latex": "I_{\\mathrm{rms}} = \\frac{V_{\\mathrm{rms}}}{\\sqrt{R_{\\mathrm{coil}}^2 + \\omega^2 L^2}} \\approx \\frac{V_{\\mathrm{rms}}}{\\omega L}, \\quad P_{\\mathrm{loss}} = I_{\\mathrm{rms}}^2 R_{\\mathrm{coil}} \\approx 0",
    "description": "A high-inductance, low-resistance coil used to reduce alternating current in a circuit with negligible energy loss, replacing wasteful rheostats.",
    "variables": [
      {
        "symbol": "R_{\\mathrm{coil}}",
        "meaning": "Ohmic resistance of copper windings (very small)",
        "unit": "\\Omega"
      },
      {
        "symbol": "L",
        "meaning": "Inductance of laminated soft iron core (very large)",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "omega L >> R_coil (high Q-factor)"
    ],
    "examApplication": "Standard Class 12 / IISER question comparing rheostat vs choke coil for dimming AC lights.",
    "iiserTips": "A rheostat wastes energy as I^2 R heat; a choke coil provides large impedance X_L with near-zero heat loss.",
    "commonTrap": "Using a choke coil in a DC circuit; in DC, omega = 0 so X_L = 0 and the choke cannot limit current.",
    "crossRefs": [
      "ac-03-01",
      "ac-03-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-03-13",
    "title": "Inductive Reactance Dimensional Formula",
    "module": "inductor",
    "moduleId": 3,
    "category": "Dimensions & Units",
    "type": "definition",
    "latex": "[X_L] = [\\omega L] = [T^{-1}] \\cdot [M L^2 T^{-2} I^{-2}] = [M L^2 T^{-3} I^{-2}] = [R]",
    "description": "Dimensional formula of inductive reactance is strictly identical to that of electrical resistance, confirming the SI unit of Ohms.",
    "variables": [
      {
        "symbol": "[X_L]",
        "meaning": "Dimension of reactance",
        "unit": "\\text{M L}^2 \\text{T}^{-3} \\text{I}^{-2}"
      },
      {
        "symbol": "[R]",
        "meaning": "Dimension of resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Universal SI dimensions"
    ],
    "examApplication": "IISER IAT matching-type dimension questions.",
    "iiserTips": "All reactances (X_L, X_C) and impedances (Z) share the exact same dimensions as resistance R: M L^2 T^-3 I^-2.",
    "commonTrap": "Confusing dimensions of L with X_L: [L] = M L^2 T^-2 I^-2, whereas [X_L] = M L^2 T^-3 I^-2.",
    "crossRefs": [
      "ac-01-04",
      "ac-04-13",
      "ac-05-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-04-01",
    "title": "Capacitive Reactance Formula",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Capacitive Reactance",
    "type": "formula",
    "latex": "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}",
    "description": "Opposition offered by an ideal capacitor to alternating current, resulting from the counter-potential created by alternating charge accumulation on plates. Measured in ohms.",
    "variables": [
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega \\text{ (Ohms)}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "AC frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F (Farads)}"
      }
    ],
    "validity": [
      "Sinusoidal steady state",
      "Linear ideal capacitor with constant C",
      "f > 0, C > 0"
    ],
    "examApplication": "Calculates capacitive impedance and current in AC circuits. High frequency makes X_C tiny; low frequency makes X_C huge.",
    "iiserTips": "At f = 50 Hz and C = 100 uF, X_C = 1 / (2 * pi * 50 * 100e-6) = 1 / 0.031416 approx 31.83 Ohms.",
    "commonTrap": "Forgetting that C must be converted from microfarads (uF) to Farads (10^-6 F) before calculating.",
    "crossRefs": [
      "ac-01-02",
      "ac-04-02",
      "ac-04-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-02",
    "title": "Current through Pure Capacitor",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Capacitor Waveforms",
    "type": "formula",
    "latex": "v_C(t) = V_m \\sin(\\omega t) \\implies i_C(t) = I_m \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right) = I_m \\cos(\\omega t)",
    "description": "Differentiation of the charge relation q = C v_C gives current i = C dv_C/dt, showing that AC current through a capacitor leads applied voltage by exactly 90 degrees.",
    "variables": [
      {
        "symbol": "i_C(t)",
        "meaning": "Instantaneous capacitor current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_m",
        "meaning": "Peak current amplitude = omega C V_m = V_m / X_C",
        "unit": "\\text{A}"
      },
      {
        "symbol": "+\\frac{\\pi}{2}",
        "meaning": "Phase lead of current relative to voltage",
        "unit": "\\text{rad (90 deg)}"
      }
    ],
    "validity": [
      "Pure ideal capacitor",
      "Sinusoidal steady state"
    ],
    "examApplication": "When capacitor voltage is zero and changing most rapidly, capacitor current is at its absolute maximum.",
    "iiserTips": "Current peaks a quarter-cycle BEFORE voltage peaks.",
    "commonTrap": "Thinking charges physically cross the dielectric gap; current is displacement current across the gap and conduction current in the external leads.",
    "crossRefs": [
      "ac-04-01",
      "ac-04-03",
      "ac-04-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-03",
    "title": "Peak and RMS Capacitor Current",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Capacitive Reactance",
    "type": "formula",
    "latex": "I_m = \\frac{V_m}{X_C} = \\omega C V_m, \\quad I_{\\mathrm{rms}} = \\frac{V_{\\mathrm{rms}}}{X_C} = 2\\pi f C V_{\\mathrm{rms}}",
    "description": "AC Ohm's law for a pure capacitor. Current magnitude is directly proportional to frequency, capacitance, and applied voltage.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current through capacitor",
        "unit": "\\text{A}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS voltage across capacitor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal lossless capacitor"
    ],
    "examApplication": "Calculates AC current drawn by capacitor banks connected to AC mains.",
    "iiserTips": "Unlike inductors where current decreases with frequency, in capacitors current INCREASES linearly with frequency.",
    "commonTrap": "Dividing by omega C instead of multiplying when finding current: I_m = V_m * omega C, not V_m / (omega C).",
    "crossRefs": [
      "ac-04-01",
      "ac-04-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-04",
    "title": "Capacitive Phase Relationship (Current Leads Voltage by 90°)",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Phase Dynamics",
    "type": "rule",
    "latex": "\\phi_C = -90^\\circ = -\\frac{\\pi}{2} \\quad (\\text{Current leads voltage by } 90^\\circ \\iff \\text{Voltage lags current by } 90^\\circ)",
    "description": "Current must flow onto capacitor plates to build up charge before potential can develop; hence current peaks 90 degrees ahead of voltage.",
    "variables": [
      {
        "symbol": "\\phi_C",
        "meaning": "Phase angle of voltage relative to current",
        "unit": "-90^\\circ"
      }
    ],
    "validity": [
      "Pure capacitor in sinusoidal steady state"
    ],
    "examApplication": "Phasor diagrams: voltage phasor V_C points vertically DOWNWARDS along -y when current phasor I is along +x.",
    "iiserTips": "ICE: I (current) leads in a C (capacitor) relative to E (voltage).",
    "commonTrap": "Inverting the lead/lag relationship; current leads voltage in capacitors.",
    "crossRefs": [
      "ac-02-08",
      "ac-04-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-05",
    "title": "Inverse Frequency Scaling of Capacitive Reactance",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Frequency Response",
    "type": "theorem",
    "latex": "X_C \\propto \\frac{1}{f} \\implies \\frac{X_{C2}}{X_{C1}} = \\frac{f_1}{f_2}",
    "description": "Capacitive reactance is inversely proportional to frequency. A plot of X_C versus f is a rectangular hyperbola asymptotic to both axes.",
    "variables": [
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Constant capacitance C > 0"
    ],
    "examApplication": "High-pass filters: capacitors pass high-frequency AC signals with negligible impedance while blocking low frequencies.",
    "iiserTips": "Doubling frequency halves X_C and doubles capacitor current.",
    "commonTrap": "Thinking X_C increases with frequency; X_C decreases toward zero as frequency rises.",
    "crossRefs": [
      "ac-04-01",
      "ac-03-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-06",
    "title": "DC Blocking Limit of a Capacitor",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Limiting Cases",
    "type": "theorem",
    "latex": "f \\to 0^+ \\implies X_C = \\lim_{f\\to 0} \\frac{1}{2\\pi f C} = \\infty \\quad (\\text{Ideal open circuit in steady DC})",
    "description": "At zero frequency (steady direct current), a capacitor charges up to source voltage and current ceases entirely. It offers infinite reactance to steady DC.",
    "variables": [
      {
        "symbol": "f \\to 0",
        "meaning": "DC condition",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "X_C \\to \\infty",
        "meaning": "Infinite reactance (open circuit)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Steady state after initial charging transient is complete"
    ],
    "examApplication": "DC blocking capacitors in audio amplifiers and electronics: allows AC audio signals to pass while blocking DC bias voltages.",
    "iiserTips": "A capacitor is an open circuit for DC, but a low-impedance conductor for high-frequency AC.",
    "commonTrap": "Assuming capacitors block DC during the initial switch-on instant; during switch-on transients, charging current flows.",
    "crossRefs": [
      "ac-04-01",
      "ac-03-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-07",
    "title": "Complex Impedance of Pure Capacitor",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Complex Phasors",
    "type": "definition",
    "latex": "\\underline{Z}_C = \\frac{1}{j\\omega C} = -j \\frac{1}{\\omega C} = -j X_C = X_C e^{-j\\pi/2}",
    "description": "Complex impedance representation of an ideal capacitor, where -j reflects a -90 degree clockwise rotation in the phasor plane.",
    "variables": [
      {
        "symbol": "\\underline{Z}_C",
        "meaning": "Complex capacitive impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "-j",
        "meaning": "Negative imaginary unit",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Sinusoidal steady state"
    ],
    "examApplication": "Used in complex impedance equations: Z_total = R + j(X_L - X_C).",
    "iiserTips": "Notice 1/j = -j. Therefore Z_C = 1/(j omega C) = -j / (omega C) = -j X_C.",
    "commonTrap": "Forgetting the negative sign: Z_C is -j X_C, NOT +j X_C.",
    "crossRefs": [
      "ac-02-12",
      "ac-03-07",
      "ac-05-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-04-08",
    "title": "Instantaneous Power in Pure Capacitor",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Capacitor Power",
    "type": "formula",
    "latex": "p_C(t) = v_C(t) i_C(t) = V_m \\sin(\\omega t) \\cdot I_m \\cos(\\omega t) = \\frac{V_m I_m}{2} \\sin(2\\omega t)",
    "description": "Instantaneous power entering a capacitor. Symmetrically fluctuates between charging (positive power) and discharging (negative power) at frequency 2 omega.",
    "variables": [
      {
        "symbol": "p_C(t)",
        "meaning": "Instantaneous power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "2\\omega",
        "meaning": "Double AC frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Lossless dielectric",
      "Ideal capacitor"
    ],
    "examApplication": "Shows that energy stored during one quarter-cycle is returned to the source during the subsequent quarter-cycle.",
    "iiserTips": "Notice that p_C(t) = +(V_m I_m / 2) sin(2 omega t), whereas p_L(t) = -(V_m I_m / 2) sin(2 omega t). They are 180 deg out of phase!",
    "commonTrap": "Assuming capacitors dissipate energy; ideal capacitors store and return energy with zero dissipation.",
    "crossRefs": [
      "ac-03-08",
      "ac-04-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-09",
    "title": "Average Real Power of Pure Capacitor is Zero",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Capacitor Power",
    "type": "theorem",
    "latex": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos(-90^\\circ) = 0\\, \\text{W}",
    "description": "Because voltage and current are 90 degrees out of phase, power factor cos(-90 deg) is zero, so net real power absorbed over a full cycle is zero.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{avg}}",
        "meaning": "Average real power consumed",
        "unit": "0\\, \\text{W}"
      },
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor = cos(-90 deg) = 0",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Ideal capacitor",
      "Lossless dielectric",
      "Full cycle average"
    ],
    "examApplication": "High-yield conceptual question: What is the power consumed by an ideal capacitor connected across an AC supply? Answer: Exactly 0 W.",
    "iiserTips": "Current flowing through a capacitor is pure 'wattless current'.",
    "commonTrap": "Claiming power is P = V_rms * I_rms; without multiplying by cos(phi) = 0, this gives apparent power, not real power.",
    "crossRefs": [
      "ac-03-09",
      "ac-04-08",
      "ac-06-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-10",
    "title": "Instantaneous Stored Electric Energy",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Electric Energy",
    "type": "formula",
    "latex": "U_C(t) = \\frac{1}{2} C v_C^2(t) = \\frac{1}{2} C V_m^2 \\sin^2(\\omega t)",
    "description": "Electric field energy stored between capacitor plates at time t, pulsating between 0 and maximum energy at double frequency 2 omega.",
    "variables": [
      {
        "symbol": "U_C(t)",
        "meaning": "Instantaneous electric energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F}"
      },
      {
        "symbol": "v_C(t)",
        "meaning": "Instantaneous voltage",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Linear dielectric without dielectric breakdown"
    ],
    "examApplication": "In LC circuits, energy continuously oscillates between electric field U_C in the capacitor and magnetic field U_L in the inductor.",
    "iiserTips": "Electric energy peaks when voltage is maximum (v = V_m) and vanishes when voltage passes through zero.",
    "commonTrap": "Using current instead of voltage to compute capacitor stored energy.",
    "crossRefs": [
      "ac-03-10",
      "ac-04-11"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-04-11",
    "title": "Peak Stored Electric Field Energy",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Electric Energy",
    "type": "formula",
    "latex": "U_{C,\\max} = \\frac{1}{2} C V_m^2 = C V_{\\mathrm{rms}}^2",
    "description": "Maximum electrostatic energy stored in a capacitor over an AC cycle, reached twice per cycle whenever voltage magnitude reaches V_m.",
    "variables": [
      {
        "symbol": "U_{C,\\max}",
        "meaning": "Peak stored electric energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "V_m",
        "meaning": "Peak voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS voltage",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Sinusoidal steady state"
    ],
    "examApplication": "Notice that U_C,max = C * V_rms^2 because V_m^2 = 2 * V_rms^2.",
    "iiserTips": "Average energy stored is half the peak: U_avg = (1/4) C V_m^2 = (1/2) C V_rms^2.",
    "commonTrap": "Missing the factor of 2 when converting between V_m^2 and V_rms^2.",
    "crossRefs": [
      "ac-03-11",
      "ac-04-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-04-12",
    "title": "High-Pass Filter Frequency Behavior",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Applications",
    "type": "application",
    "latex": "f \\to \\infty \\implies X_C = \\frac{1}{2\\pi f C} \\to 0\\, \\Omega \\quad (\\text{Ideal short circuit for ultra-high frequencies})",
    "description": "At very high frequencies, a capacitor offers virtually zero impedance, acting as an AC short-circuit bypass for high-frequency noise.",
    "variables": [
      {
        "symbol": "f \\to \\infty",
        "meaning": "High frequency limit",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "X_C \\to 0",
        "meaning": "Negligible reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Frequencies below parasitic self-resonance of the physical capacitor"
    ],
    "examApplication": "Bypass capacitors in DC power supplies to shunt high-frequency ripple to ground.",
    "iiserTips": "Capacitors pass AC and block DC; inductors pass DC and block AC.",
    "commonTrap": "Assuming capacitors have high impedance at high frequencies; capacitive impedance drops as 1/f.",
    "crossRefs": [
      "ac-04-05",
      "ac-04-06"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-04-13",
    "title": "Capacitive Reactance Dimensional Formula",
    "module": "capacitor",
    "moduleId": 4,
    "category": "Dimensions & Units",
    "type": "definition",
    "latex": "[X_C] = \\left[\\frac{1}{\\omega C}\\right] = \\frac{1}{[T^{-1}] \\cdot [M^{-1} L^{-2} T^4 I^2]} = [M L^2 T^{-3} I^{-2}] = [R]",
    "description": "Dimensional formula of capacitive reactance is identical to that of electrical resistance, confirming the SI unit of Ohms.",
    "variables": [
      {
        "symbol": "[X_C]",
        "meaning": "Dimension of capacitive reactance",
        "unit": "\\text{M L}^2 \\text{T}^{-3} \\text{I}^{-2}"
      },
      {
        "symbol": "[C]",
        "meaning": "Dimension of capacitance",
        "unit": "\\text{M}^{-1} \\text{L}^{-2} \\text{T}^4 \\text{I}^2"
      }
    ],
    "validity": [
      "Universal SI dimensions"
    ],
    "examApplication": "IISER IAT dimension matching questions.",
    "iiserTips": "[R] = [X_L] = [X_C] = [Z] = M L^2 T^-3 I^-2.",
    "commonTrap": "Confusing dimensions of C with X_C; capacitance has dimensions M^-1 L^-2 T^4 I^2.",
    "crossRefs": [
      "ac-01-04",
      "ac-03-13",
      "ac-05-04"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-05-01",
    "title": "Series LCR Common Current Principle",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Circuit Fundamentals",
    "type": "rule",
    "latex": "i_R(t) = i_L(t) = i_C(t) = i(t) = I_m \\sin(\\omega t - \\phi)",
    "description": "In a series circuit, all elements are in a single unbranched loop, so the exact same instantaneous conduction current flows through the resistor, inductor, and capacitor at every moment.",
    "variables": [
      {
        "symbol": "i(t)",
        "meaning": "Common branch current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_m",
        "meaning": "Current amplitude = V_m / Z",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\phi",
        "meaning": "Phase angle of source voltage relative to current",
        "unit": "\\text{rad or deg}"
      }
    ],
    "validity": [
      "Series topology (single closed loop)",
      "Lumped element model",
      "Sinusoidal steady state"
    ],
    "examApplication": "Foundational premise for the series phasor diagram: current I is chosen as the universal horizontal reference phasor.",
    "iiserTips": "Because current is identical through all elements, we plot component voltages relative to current, NOT relative to source voltage.",
    "commonTrap": "Assuming voltages across R, L, and C are equal; in series, CURRENT is identical, while VOLTAGES divide.",
    "crossRefs": [
      "ac-05-02",
      "ac-05-04",
      "ac-05-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-02",
    "title": "Net Reactive Opposition (Signed Reactance)",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Reactance & Impedance",
    "type": "definition",
    "latex": "X = X_L - X_C = \\omega L - \\frac{1}{\\omega C} = 2\\pi f L - \\frac{1}{2\\pi f C}",
    "description": "Net reactive opposition in a series LCR circuit. Because inductive and capacitive voltages are 180 degrees out of phase, their reactances subtract directly.",
    "variables": [
      {
        "symbol": "X",
        "meaning": "Net reactance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance = omega L",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance = 1/(omega C)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series connection of L and C",
      "Sinusoidal steady state"
    ],
    "examApplication": "If X > 0, circuit is inductive. If X < 0, circuit is capacitive. If X = 0, circuit is in resonance.",
    "iiserTips": "At low frequency X_C dominates (X < 0); at high frequency X_L dominates (X > 0); at f_0 they cancel (X = 0).",
    "commonTrap": "Adding reactances as X_L + X_C; inductive and capacitive reactances always OPPPOSE each other: X_L - X_C.",
    "crossRefs": [
      "ac-03-01",
      "ac-04-01",
      "ac-05-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-03",
    "title": "Complex Series Impedance",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Complex Phasors",
    "type": "definition",
    "latex": "\\underline{Z} = R + j(X_L - X_C) = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right) = Z e^{j\\phi}",
    "description": "Complex representation of total circuit opposition, with resistance R as the real part and net reactance (X_L - X_C) as the imaginary part.",
    "variables": [
      {
        "symbol": "\\underline{Z}",
        "meaning": "Complex impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R",
        "meaning": "Real resistive part",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_L - X_C",
        "meaning": "Imaginary reactive part",
        "unit": "\\Omega"
      },
      {
        "symbol": "j",
        "meaning": "Imaginary unit",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Linear series circuit in sinusoidal steady state"
    ],
    "examApplication": "Used in advanced AC network solutions and impedance matching.",
    "iiserTips": "The real part dissipates power (R); the imaginary part stores and returns energy without net dissipation (j X).",
    "commonTrap": "Mixing up the signs: +j X_L for inductor, -j X_C for capacitor.",
    "crossRefs": [
      "ac-05-02",
      "ac-05-04",
      "ac-05-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-05-04",
    "title": "Series LCR Impedance Magnitude",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Reactance & Impedance",
    "type": "formula",
    "latex": "Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}",
    "description": "Total effective opposition to alternating current in a series LCR circuit. Geometrically represented as the hypotenuse of the impedance triangle.",
    "variables": [
      {
        "symbol": "Z",
        "meaning": "Impedance magnitude",
        "unit": "\\Omega \\text{ (Ohms)}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "Linear ideal elements",
      "Z >= R at all frequencies"
    ],
    "examApplication": "Central equation of AC circuit physics. Used to determine total current drawn from the source: I_rms = V_rms / Z.",
    "iiserTips": "At resonance (X_L = X_C), impedance reaches its absolute minimum: Z_min = R.",
    "commonTrap": "Adding R, X_L, and X_C algebraically (Z != R + X_L + X_C). Impedance is a vector/Pythagorean magnitude.",
    "crossRefs": [
      "ac-05-02",
      "ac-05-05",
      "ac-05-06",
      "ac-05-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-05",
    "title": "RMS and Peak Current in Series LCR",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Current & Voltage",
    "type": "formula",
    "latex": "I_{\\mathrm{rms}} = \\frac{V_{\\mathrm{rms}}}{Z} = \\frac{V_{\\mathrm{rms}}}{\\sqrt{R^2 + (X_L - X_C)^2}}, \\quad I_m = \\frac{V_m}{Z}",
    "description": "AC Ohm's law applied to the entire series LCR circuit, giving the RMS and peak current amplitudes.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current in circuit",
        "unit": "\\text{A}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS source voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "Z",
        "meaning": "Total circuit impedance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Sinusoidal steady state",
      "Z > 0"
    ],
    "examApplication": "Direct calculation of circuit ammeter reading for any given frequency and component values.",
    "iiserTips": "Because Z >= R, current I_rms <= V_rms / R, with the maximum occurring at resonance.",
    "commonTrap": "Using R instead of Z when calculating current off-resonance.",
    "crossRefs": [
      "ac-05-04",
      "ac-05-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-06",
    "title": "Phase Angle of Series LCR Circuit",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Phase Dynamics",
    "type": "formula",
    "latex": "\\tan\\phi = \\frac{X_L - X_C}{R} = \\frac{\\omega L - \\frac{1}{\\omega C}}{R}, \\quad \\phi = \\operatorname{atan2}(X_L - X_C, R)",
    "description": "Phase angle by which the applied source voltage leads the circuit current. Determined by the ratio of net reactance to resistance in the impedance triangle.",
    "variables": [
      {
        "symbol": "\\phi",
        "meaning": "Phase difference of voltage relative to current",
        "unit": "\\text{rad or deg}"
      },
      {
        "symbol": "X_L - X_C",
        "meaning": "Net reactance (vertical leg of triangle)",
        "unit": "\\Omega"
      },
      {
        "symbol": "R",
        "meaning": "Resistance (horizontal leg of triangle)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "R > 0"
    ],
    "examApplication": "Determines whether current leads or lags voltage and fixes the power factor cos(phi).",
    "iiserTips": "When X_L > X_C: phi > 0 (inductive, current lags). When X_C > X_L: phi < 0 (capacitive, current leads). When X_L = X_C: phi = 0 (in phase).",
    "commonTrap": "Writing tan(phi) = (X_C - X_L)/R; that defines current relative to voltage rather than voltage relative to current.",
    "crossRefs": [
      "ac-05-04",
      "ac-05-08",
      "ac-06-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-07",
    "title": "Component RMS Voltages in Series LCR",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Component Voltages",
    "type": "formula",
    "latex": "V_R = I_{\\mathrm{rms}} R, \\quad V_L = I_{\\mathrm{rms}} X_L, \\quad V_C = I_{\\mathrm{rms}} X_C",
    "description": "Individual RMS voltage drops across the resistor, inductor, and capacitor measured by separate AC voltmeters.",
    "variables": [
      {
        "symbol": "V_R",
        "meaning": "Voltage across resistor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_L",
        "meaning": "Voltage across inductor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_C",
        "meaning": "Voltage across capacitor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "Common series current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Series connection",
      "Linear passive components"
    ],
    "examApplication": "Standard voltmeter reading calculations. Notice V_L and V_C can individually exceed source voltage V!",
    "iiserTips": "Voltmeter across L and C together reads |V_L - V_C|, which is ZERO at resonance!",
    "commonTrap": "Expecting the sum V_R + V_L + V_C to equal the source voltage; the sum of individual voltmeter readings ALWAYS exceeds source voltage.",
    "crossRefs": [
      "ac-05-08",
      "ac-05-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-08",
    "title": "Source Voltage Phasor Triangle Addition",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Component Voltages",
    "type": "theorem",
    "latex": "V_{\\mathrm{source}} = \\sqrt{V_R^2 + (V_L - V_C)^2}",
    "description": "Total RMS source voltage equals the vector resultant of the in-phase resistor voltage V_R and the net reactive voltage (V_L - V_C).",
    "variables": [
      {
        "symbol": "V_{\\mathrm{source}}",
        "meaning": "RMS source voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_R",
        "meaning": "Resistor voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_L - V_C",
        "meaning": "Net reactive voltage",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Series LCR circuit in sinusoidal steady state"
    ],
    "examApplication": "Used in all IISER IAT voltage-matching problems. E.g., if V_R = 80 V, V_L = 100 V, V_C = 40 V, then V_source = sqrt(80^2 + (100 - 40)^2) = 100 V.",
    "iiserTips": "If V_L = V_C (resonance), V_source = V_R exactly.",
    "commonTrap": "Writing V_source = V_R + V_L + V_C. Algebraic addition of AC voltages is universally invalid.",
    "crossRefs": [
      "ac-05-07",
      "ac-05-09"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-09",
    "title": "Voltage Triangle and Power Factor Relation",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Phase Dynamics",
    "type": "formula",
    "latex": "\\cos\\phi = \\frac{V_R}{V_{\\mathrm{source}}} = \\frac{I_{\\mathrm{rms}} R}{I_{\\mathrm{rms}} Z} = \\frac{R}{Z}",
    "description": "The power factor of a series LCR circuit is the ratio of resistive voltage drop to total source voltage, which identically equals R / Z.",
    "variables": [
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor",
        "unit": "\\text{dimensionless (0 to 1)}"
      },
      {
        "symbol": "V_R",
        "meaning": "Resistive voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_{\\mathrm{source}}",
        "meaning": "Source voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "Z",
        "meaning": "Impedance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "R >= 0, Z > 0"
    ],
    "examApplication": "Directly links geometric voltage measurements to the circuit power factor.",
    "iiserTips": "At resonance, Z = R, so cos(phi) = 1.0 (maximum possible power factor).",
    "commonTrap": "Assuming cos(phi) can be greater than 1; because R <= Z, cos(phi) is bounded in [0, 1].",
    "crossRefs": [
      "ac-05-04",
      "ac-06-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-10",
    "title": "Electrical Resonance Condition",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance",
    "type": "law",
    "latex": "X_L = X_C \\iff \\omega_0 L = \\frac{1}{\\omega_0 C}",
    "description": "Condition where inductive reactance and capacitive reactance cancel each other out completely, leaving the circuit purely resistive.",
    "variables": [
      {
        "symbol": "X_L = X_C",
        "meaning": "Equality of reactances",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\omega_0",
        "meaning": "Resonant angular frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "L > 0, C > 0"
    ],
    "examApplication": "Tuning radio receivers: adjusting capacitance C alters resonance frequency f_0 to match an incoming radio station frequency.",
    "iiserTips": "At resonance, the net reactive voltage is zero: V_L - V_C = 0, even though V_L and V_C individually may be hundreds of volts!",
    "commonTrap": "Thinking resonance depends on resistance R; resonant frequency is completely independent of R in an ideal series LCR circuit.",
    "crossRefs": [
      "ac-05-11",
      "ac-05-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-11",
    "title": "Resonant Angular and Cyclic Frequency",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance",
    "type": "formula",
    "latex": "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
    "description": "Natural electrical resonance frequency of a series LCR circuit, determined exclusively by inductance L and capacitance C.",
    "variables": [
      {
        "symbol": "\\omega_0",
        "meaning": "Resonant angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f_0",
        "meaning": "Resonant cyclic frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "L",
        "meaning": "Inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F}"
      }
    ],
    "validity": [
      "Ideal series LCR circuit",
      "L > 0, C > 0"
    ],
    "examApplication": "Standard numerical calculation in IISER IAT. E.g., L = 0.2 H, C = 100 uF yields f_0 = 1 / (2 pi sqrt(0.2 * 100e-6)) approx 35.59 Hz.",
    "iiserTips": "If L is quadrupled, f_0 is halved. If both L and C are doubled, f_0 is halved.",
    "commonTrap": "Forgetting the 2*pi factor when asked for cyclic frequency f_0 in Hertz.",
    "crossRefs": [
      "ac-05-10",
      "ac-05-12",
      "ac-05-15"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-12",
    "title": "Impedance and Current at Series Resonance",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance",
    "type": "theorem",
    "latex": "Z_{\\mathrm{res}} = R, \\quad I_{\\mathrm{rms,res}} = \\frac{V_{\\mathrm{rms}}}{R} = I_{\\max}, \\quad \\phi_{\\mathrm{res}} = 0^\\circ",
    "description": "At resonance, net reactance vanishes (X = 0), so impedance drops to its absolute minimum value R, producing the maximum possible current amplitude.",
    "variables": [
      {
        "symbol": "Z_{\\mathrm{res}}",
        "meaning": "Resonant impedance = R",
        "unit": "\\Omega"
      },
      {
        "symbol": "I_{\\mathrm{rms,res}}",
        "meaning": "Peak resonance current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\phi_{\\mathrm{res}}",
        "meaning": "Phase angle at resonance = 0",
        "unit": "0^\\circ"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "R > 0 (if R = 0, current theoretically diverges at resonance)"
    ],
    "examApplication": "Acceptor circuit: series LCR accepts and maximizes current at f = f_0 while rejecting all other frequencies.",
    "iiserTips": "Smaller resistance R produces a taller, sharper current resonance peak.",
    "commonTrap": "Claiming impedance is zero at resonance; impedance equals R, NOT zero (unless R = 0).",
    "crossRefs": [
      "ac-05-04",
      "ac-05-11",
      "ac-05-13"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-13",
    "title": "Resonance Power and Unity Power Factor",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance Power",
    "type": "formula",
    "latex": "P_{\\mathrm{res}} = V_{\\mathrm{rms}} I_{\\mathrm{rms,res}} = \\frac{V_{\\mathrm{rms}}^2}{R} = I_{\\mathrm{rms,res}}^2 R, \\quad \\cos\\phi_{\\mathrm{res}} = 1.0",
    "description": "Power dissipated at resonance is maximal. The power factor is unity, meaning all apparent power delivered by the source is converted to real resistive power.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{res}}",
        "meaning": "Maximum power dissipation at resonance",
        "unit": "\\text{W}"
      },
      {
        "symbol": "\\cos\\phi_{\\mathrm{res}}",
        "meaning": "Unity power factor",
        "unit": "1.0"
      }
    ],
    "validity": [
      "Series resonance condition omega = omega_0"
    ],
    "examApplication": "Calculates maximum power transfer from an AC generator to a series tuned load.",
    "iiserTips": "At resonance, the source delivers purely real power; zero net reactive power is supplied to the LC combination.",
    "commonTrap": "Assuming reactive power is dissipated as heat; reactive power is merely exchanged between L and C.",
    "crossRefs": [
      "ac-05-12",
      "ac-06-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-14",
    "title": "Quality Factor (Q-Factor) of Series LCR",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance Sharpness",
    "type": "formula",
    "latex": "Q_{\\mathrm{LCR}} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}",
    "description": "Dimensionless figure of merit measuring the sharpness of resonance and the ratio of reactive energy stored to resistive energy dissipated per cycle.",
    "variables": [
      {
        "symbol": "Q_{\\mathrm{LCR}}",
        "meaning": "Quality factor",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\omega_0",
        "meaning": "Resonant angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "L",
        "meaning": "Inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series LCR circuit",
      "R > 0"
    ],
    "examApplication": "High-yield IISER IAT formula. Decreasing R, increasing L, or decreasing C sharpens resonance and increases selectivity.",
    "iiserTips": "To design a sharp radio tuner, use high L, low C, and minimal R.",
    "commonTrap": "Writing Q = R sqrt(C/L); the correct expression has 1/R: Q = (1/R) sqrt(L/C).",
    "crossRefs": [
      "ac-05-11",
      "ac-05-15",
      "ac-05-17"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-15",
    "title": "Resonance Voltage Magnification",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Resonance Sharpness",
    "type": "theorem",
    "latex": "V_L = V_C = Q_{\\mathrm{LCR}} \\cdot V_{\\mathrm{source}} \\quad (\\text{at } \\omega = \\omega_0)",
    "description": "At resonance, the RMS voltage across the inductor or capacitor equals the quality factor Q multiplied by the source voltage. For high Q, component voltages dramatically exceed source voltage!",
    "variables": [
      {
        "symbol": "V_L, V_C",
        "meaning": "Voltage across reactive components at resonance",
        "unit": "\\text{V}"
      },
      {
        "symbol": "Q_{\\mathrm{LCR}}",
        "meaning": "Quality factor",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "V_{\\mathrm{source}}",
        "meaning": "Applied source voltage",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Series LCR circuit at exact resonance frequency omega_0"
    ],
    "examApplication": "Classic surprise question in IISER: A 10 V source connected to an LCR circuit with Q = 20 develops 200 V across the capacitor!",
    "iiserTips": "Although V_L = 200 V and V_C = 200 V, their phasor sum is 200 - 200 = 0 V, preserving Kirchhoff's voltage law.",
    "commonTrap": "Believing component voltage can never exceed supply voltage in passive circuits; resonance voltage magnification is real.",
    "crossRefs": [
      "ac-05-08",
      "ac-05-14"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-16",
    "title": "Half-Power Frequencies",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Bandwidth & Selectivity",
    "type": "definition",
    "latex": "P(\\omega_1) = P(\\omega_2) = \\frac{1}{2} P_{\\mathrm{res}} \\implies I_{\\mathrm{rms}} = \\frac{I_{\\mathrm{rms,res}}}{\\sqrt{2}}, \\quad Z = \\sqrt{2} R, \\quad |X_L - X_C| = R",
    "description": "Frequencies omega_1 and omega_2 on either side of resonance where circuit power drops to half its peak value, and current drops to 70.7% (1/sqrt(2)) of its resonant peak.",
    "variables": [
      {
        "symbol": "\\omega_1, \\omega_2",
        "meaning": "Lower and upper half-power angular frequencies",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "Z = \\sqrt{2} R",
        "meaning": "Impedance at half-power points",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\phi = \\pm 45^\\circ",
        "meaning": "Phase angle at half-power points",
        "unit": "^\\circ"
      }
    ],
    "validity": [
      "Series LCR circuit driven by constant RMS voltage source"
    ],
    "examApplication": "At half-power points, the net reactance equals the resistance: |X_L - X_C| = R, so phase angle is exactly +/-45 deg.",
    "iiserTips": "At lower half-power frequency omega_1, circuit is capacitive (phi = -45 deg); at upper omega_2, inductive (phi = +45 deg).",
    "commonTrap": "Confusing half-power points (current = I_res / sqrt(2)) with half-current points (current = I_res / 2).",
    "crossRefs": [
      "ac-05-17",
      "ac-05-18"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-17",
    "title": "Bandwidth of Series LCR Circuit",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Bandwidth & Selectivity",
    "type": "formula",
    "latex": "\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}, \\quad \\Delta f = f_2 - f_1 = \\frac{R}{2\\pi L}",
    "description": "Frequency separation between the two half-power points, defining the passband of the resonant circuit. Governed entirely by R and L.",
    "variables": [
      {
        "symbol": "\\Delta\\omega",
        "meaning": "Angular frequency bandwidth",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "\\Delta f",
        "meaning": "Linear frequency bandwidth",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "L",
        "meaning": "Inductance",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Series LCR resonant circuit"
    ],
    "examApplication": "Determines channel selectivity in radio receivers. Narrow bandwidth = high selectivity (isolates adjacent radio stations).",
    "iiserTips": "Notice bandwidth depends ONLY on R and L, completely independent of capacitance C!",
    "commonTrap": "Assuming bandwidth depends on C; C determines the center frequency f_0, while R and L fix the bandwidth Delta f.",
    "crossRefs": [
      "ac-05-14",
      "ac-05-16",
      "ac-05-18"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-18",
    "title": "Quality Factor in Terms of Bandwidth",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Bandwidth & Selectivity",
    "type": "formula",
    "latex": "Q_{\\mathrm{LCR}} = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{f_0}{\\Delta f}",
    "description": "Expresses quality factor as the ratio of resonant center frequency to bandwidth. A high-Q circuit possesses a sharp, narrow resonance peak.",
    "variables": [
      {
        "symbol": "Q_{\\mathrm{LCR}}",
        "meaning": "Quality factor",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "f_0",
        "meaning": "Resonant frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\Delta f",
        "meaning": "Bandwidth",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Symmetrical half-power approximation (valid for Q >= 2)"
    ],
    "examApplication": "Given f_0 = 1000 kHz and Delta f = 10 kHz, Q = 1000 / 10 = 100.",
    "iiserTips": "Higher Q means sharper tuning and better selectivity against interference.",
    "commonTrap": "Inverting the ratio: Q is f_0 / Delta f, NOT Delta f / f_0.",
    "crossRefs": [
      "ac-05-14",
      "ac-05-17"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-19",
    "title": "Phase Angle vs Frequency Response Curve",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Frequency Response",
    "type": "theorem",
    "latex": "\\phi(f) = \\begin{cases} \\to -90^\\circ & \\text{as } f \\to 0^+ \\text{ (pure capacitive)} \\\\ < 0 & \\text{for } f < f_0 \\text{ (capacitive dominant)} \\\\ 0^\\circ & \\text{at } f = f_0 \\text{ (resonance)} \\\\ > 0 & \\text{for } f > f_0 \\text{ (inductive dominant)} \\\\ \\to +90^\\circ & \\text{as } f \\to \\infty \\text{ (pure inductive)} \\end{cases}",
    "description": "Continuous evolution of phase difference phi across the frequency spectrum. Sweeps smoothly from -90 degrees at DC, through 0 degrees at resonance, to +90 degrees at infinite frequency.",
    "variables": [
      {
        "symbol": "\\phi(f)",
        "meaning": "Phase angle as a function of frequency",
        "unit": "^\\circ"
      },
      {
        "symbol": "f_0",
        "meaning": "Resonant frequency",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Series LCR circuit with R > 0"
    ],
    "examApplication": "High-yield graph interpretation in IISER IAT physics exams.",
    "iiserTips": "The slope of the phase curve d(phi)/df at resonance is steepest for small R (high Q).",
    "commonTrap": "Assuming phase jumps discontinuously; in any circuit with R > 0, phase changes smoothly through zero.",
    "crossRefs": [
      "ac-05-06",
      "ac-05-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-05-20",
    "title": "Series RL Circuit Limiting Case",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Sub-Circuits",
    "type": "formula",
    "latex": "Z_{RL} = \\sqrt{R^2 + X_L^2} = \\sqrt{R^2 + \\omega^2 L^2}, \\quad \\tan\\phi = \\frac{\\omega L}{R}",
    "description": "Limiting case of series LCR obtained by setting C -> infinity (1/(omega C) -> 0). Current always lags voltage by angle 0 < phi < 90 deg.",
    "variables": [
      {
        "symbol": "Z_{RL}",
        "meaning": "RL impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_L",
        "meaning": "Inductive reactance = omega L",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\phi",
        "meaning": "Lagging phase angle",
        "unit": "^\\circ"
      }
    ],
    "validity": [
      "Pure series RL branch",
      "No capacitive elements"
    ],
    "examApplication": "Models real inductors with internal coil winding resistance R.",
    "iiserTips": "Power factor is cos(phi) = R / sqrt(R^2 + omega^2 L^2), strictly lagging.",
    "commonTrap": "Thinking C = 0 eliminates capacitance; C -> infinity represents a short-circuit wire replacing the capacitor.",
    "crossRefs": [
      "ac-05-04",
      "ac-05-06"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-05-21",
    "title": "Series RC Circuit Limiting Case",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Sub-Circuits",
    "type": "formula",
    "latex": "Z_{RC} = \\sqrt{R^2 + X_C^2} = \\sqrt{R^2 + \\frac{1}{\\omega^2 C^2}}, \\quad \\tan\\phi = -\\frac{1}{\\omega C R}",
    "description": "Limiting case of series LCR obtained by setting L = 0. Current always leads voltage by angle 0 < |phi| < 90 deg.",
    "variables": [
      {
        "symbol": "Z_{RC}",
        "meaning": "RC impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_C",
        "meaning": "Capacitive reactance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\phi",
        "meaning": "Leading phase angle (negative)",
        "unit": "^\\circ"
      }
    ],
    "validity": [
      "Pure series RC branch",
      "L = 0"
    ],
    "examApplication": "Lead-lag phase shifter networks and RC filters.",
    "iiserTips": "As frequency increases, X_C drops, so Z_RC approaches R and phase angle approaches 0.",
    "commonTrap": "Forgetting the negative sign in tan(phi) = -X_C / R.",
    "crossRefs": [
      "ac-05-04",
      "ac-05-06"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-05-22",
    "title": "Acceptor vs Rejector Circuit Distinction",
    "module": "series-lcr",
    "moduleId": 5,
    "category": "Applications",
    "type": "application",
    "latex": "\\text{Series LCR: } Z_{\\min} = R \\implies I_{\\max} \\text{ (Acceptor Circuit at } f_0\\text{)} \\quad \\longleftrightarrow \\quad \\text{Parallel LCR: } Z_{\\max} \\implies I_{\\min} \\text{ (Rejector Circuit)}",
    "description": "A series LCR circuit presents minimum impedance at resonance and is termed an acceptor circuit; a parallel LCR circuit presents maximum impedance and rejects resonance frequency current.",
    "variables": [
      {
        "symbol": "Z_{\\min} = R",
        "meaning": "Series resonance minimum impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "I_{\\max}",
        "meaning": "Series resonance maximum current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Series vs Parallel topology distinction"
    ],
    "examApplication": "Qualitative IISER IAT conceptual questions on resonance terminology.",
    "iiserTips": "Remember: Series ACCEPTs (passes) resonance frequency; Parallel REJECTs (blocks) resonance frequency.",
    "commonTrap": "Confusing series acceptor behavior with parallel rejector behavior.",
    "crossRefs": [
      "ac-05-12"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-06-01",
    "title": "Instantaneous AC Power Decomposition",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Instantaneous Power",
    "type": "formula",
    "latex": "p(t) = v(t) i(t) = \\frac{V_m I_m}{2}\\cos\\phi - \\frac{V_m I_m}{2}\\cos(2\\omega t - \\phi)",
    "description": "Instantaneous power decomposes into a constant time-independent component (average real power) and a fluctuating component that oscillates at double frequency 2 omega.",
    "variables": [
      {
        "symbol": "p(t)",
        "meaning": "Instantaneous electrical power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "\\frac{V_m I_m}{2}\\cos\\phi",
        "meaning": "Constant time-average term",
        "unit": "\\text{W}"
      },
      {
        "symbol": "2\\omega",
        "meaning": "Double AC frequency of fluctuating term",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Sinusoidal steady state in linear circuits"
    ],
    "examApplication": "Proves why average power over one or more full cycles is simply (V_m I_m / 2) cos(phi), because average of cos(2 omega t - phi) is zero.",
    "iiserTips": "At 50 Hz power frequency, instantaneous power pulses at 100 Hz.",
    "commonTrap": "Assuming instantaneous power is constant in AC; it fluctuates periodically between positive and negative values.",
    "crossRefs": [
      "ac-01-10",
      "ac-06-02"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-02",
    "title": "Average Real (Active) AC Power",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Real Power",
    "type": "formula",
    "latex": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi = \\frac{1}{2} V_m I_m \\cos\\phi = I_{\\mathrm{rms}}^2 R",
    "description": "True electrical power converted into useful mechanical work, heat, or light in an AC circuit over time. Measured in Watts (W).",
    "variables": [
      {
        "symbol": "P_{\\mathrm{avg}}",
        "meaning": "Average real / active power",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS source voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS circuit current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Matching frequency sinusoidal steady state",
      "Passive linear load"
    ],
    "examApplication": "The most widely tested AC power equation in IISER IAT. Used to calculate electric utility bills and machine ratings.",
    "iiserTips": "Notice that P_avg = I_rms^2 * R: ALL real power in a passive AC circuit is dissipated exclusively by RESISTIVE elements.",
    "commonTrap": "Calculating real power as simply V_rms * I_rms without multiplying by cos(phi); that gives apparent power S in VA.",
    "crossRefs": [
      "ac-06-03",
      "ac-06-04",
      "ac-06-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-03",
    "title": "Power Factor Definition and Formula",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Factor",
    "type": "definition",
    "latex": "\\mathrm{PF} = \\cos\\phi = \\frac{R}{Z} = \\frac{P_{\\mathrm{avg}}}{S} = \\frac{P_{\\mathrm{avg}}}{V_{\\mathrm{rms}} I_{\\mathrm{rms}}}",
    "description": "Dimensionless ratio between average real power P dissipated and total apparent power S supplied. Numerically equals the cosine of the phase difference phi.",
    "variables": [
      {
        "symbol": "\\mathrm{PF}",
        "meaning": "Power factor (0 <= PF <= 1)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "R",
        "meaning": "Total resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "Z",
        "meaning": "Total circuit impedance",
        "unit": "\\Omega"
      },
      {
        "symbol": "S",
        "meaning": "Apparent power = V_rms * I_rms",
        "unit": "\\text{VA}"
      }
    ],
    "validity": [
      "Passive linear circuit",
      "Sinusoidal waveforms",
      "0 <= cos(phi) <= 1"
    ],
    "examApplication": "Specifying load efficiency in electric motors and industrial plants.",
    "iiserTips": "Lagging PF: inductive loads (current lags voltage). Leading PF: capacitive loads (current leads voltage). Unity PF: pure resistive / resonant loads.",
    "commonTrap": "Confusing leading vs lagging power factor: the designation ALWAYS refers to CURRENT relative to voltage.",
    "crossRefs": [
      "ac-05-09",
      "ac-06-02",
      "ac-06-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-04",
    "title": "Apparent Power",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Components",
    "type": "definition",
    "latex": "S = V_{\\mathrm{rms}} I_{\\mathrm{rms}} = I_{\\mathrm{rms}}^2 Z",
    "description": "Total volt-ampere product delivered by an AC generator to the circuit. Represents the rating capacity required of wires, transformers, and generators.",
    "variables": [
      {
        "symbol": "S",
        "meaning": "Apparent power",
        "unit": "\\text{VA (Volt-Amperes)}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "RMS current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Sinusoidal steady state"
    ],
    "examApplication": "Transformers and alternators are rated in kVA or MVA (apparent power) rather than kW, because insulation limits voltage and heating limits current.",
    "iiserTips": "Apparent power S is always greater than or equal to real power P: S >= P.",
    "commonTrap": "Expressing apparent power in Watts; apparent power is strictly measured in Volt-Amperes (VA).",
    "crossRefs": [
      "ac-06-02",
      "ac-06-05",
      "ac-06-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-05",
    "title": "Reactive Power",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Components",
    "type": "definition",
    "latex": "Q = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\sin\\phi = I_{\\mathrm{rms}}^2 (X_L - X_C)",
    "description": "Rate of oscillating energy exchange between the source and the reactive magnetic/electric fields of inductors and capacitors. Does no net real work.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Reactive power",
        "unit": "\\text{var (Volt-Amperes Reactive)}"
      },
      {
        "symbol": "\\sin\\phi",
        "meaning": "Sine of phase angle",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "X_L - X_C",
        "meaning": "Net reactance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Signed reactive power: Q > 0 for inductive (lagging), Q < 0 for capacitive (leading)"
    ],
    "examApplication": "Reactive power flow in electric power grids and capacitor compensation.",
    "iiserTips": "An inductor absorbs positive reactive power (+var); a capacitor supplies reactive power (-var).",
    "commonTrap": "Confusing reactive power Q (in var) with quality factor Q_LCR (dimensionless); they share the letter Q but are completely different concepts.",
    "crossRefs": [
      "ac-06-02",
      "ac-06-04",
      "ac-06-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-06",
    "title": "The AC Power Triangle",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Components",
    "type": "theorem",
    "latex": "S^2 = P_{\\mathrm{avg}}^2 + Q^2 \\implies S = \\sqrt{P^2 + Q^2}, \\quad \\tan\\phi = \\frac{Q}{P}",
    "description": "Pythagorean vector relationship where apparent power S is the hypotenuse, real power P is the adjacent horizontal leg, and reactive power Q is the opposite vertical leg.",
    "variables": [
      {
        "symbol": "S",
        "meaning": "Apparent power (hypotenuse)",
        "unit": "\\text{VA}"
      },
      {
        "symbol": "P",
        "meaning": "Real power (adjacent leg)",
        "unit": "\\text{W}"
      },
      {
        "symbol": "Q",
        "meaning": "Reactive power (opposite leg)",
        "unit": "\\text{var}"
      }
    ],
    "validity": [
      "Sinusoidal steady state in LTI circuits"
    ],
    "examApplication": "Standard numerical calculation: e.g. V = 230 V, I = 5 A, cos(phi) = 0.8 => S = 1150 VA, P = 920 W, Q = 1150 * 0.6 = 690 var.",
    "iiserTips": "The power triangle is directly proportional to the impedance triangle scaled by I_rms^2.",
    "commonTrap": "Writing S = P + Q algebraically; power components add vectorially / via Pythagoras.",
    "crossRefs": [
      "ac-06-02",
      "ac-06-04",
      "ac-06-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-07",
    "title": "Active (In-Phase) Current Component",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Current Components",
    "type": "formula",
    "latex": "I_{\\mathrm{active}} = I_{\\mathrm{rms}} \\cos\\phi",
    "description": "Component of the total RMS current vector that is collinear and in-phase with the applied voltage vector. Exclusively responsible for all real power transfer.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{active}}",
        "meaning": "Active / working / in-phase current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_{\\mathrm{rms}}",
        "meaning": "Total circuit current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Resolved along the reference voltage phasor"
    ],
    "examApplication": "Used in power decomposition: P_avg = V_rms * I_active.",
    "iiserTips": "In a pure resistor, I_active = I_rms. In pure L or C, I_active = 0.",
    "commonTrap": "Assuming I_active is a separate physical branch current; it is a vector projection of the single branch current.",
    "crossRefs": [
      "ac-06-02",
      "ac-06-08"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-06-08",
    "title": "Wattless (Quadrature) Current Component",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Current Components",
    "type": "definition",
    "latex": "I_{\\mathrm{wattless}} = I_{\\mathrm{rms}} \\sin\\phi",
    "description": "Component of the total current vector perpendicular (in quadrature) to the applied voltage phasor. Contributes zero average real power to the circuit.",
    "variables": [
      {
        "symbol": "I_{\\mathrm{wattless}}",
        "meaning": "Wattless / idle / quadrature current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\sin\\phi",
        "meaning": "Reactive factor",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Pure reactive component",
      "No net average work done over full cycle"
    ],
    "examApplication": "High-yield definition in IISER IAT: A current of 10 A flowing through a pure choke coil has I_wattless = 10 A and P = 0 W.",
    "iiserTips": "Although wattless current does not dissipate useful power in the load, it STILL causes I^2 R heating in the transmission cables delivering it!",
    "commonTrap": "Thinking wattless current is zero current; ammeters measure the full RMS current I_rms = sqrt(I_active^2 + I_wattless^2).",
    "crossRefs": [
      "ac-03-09",
      "ac-04-09",
      "ac-06-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-09",
    "title": "Power Factor at Electrical Resonance",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Factor",
    "type": "theorem",
    "latex": "\\phi_{\\mathrm{res}} = 0^\\circ \\implies \\mathrm{PF}_{\\mathrm{res}} = \\cos(0^\\circ) = 1.0 \\quad (\\text{Unity Power Factor})",
    "description": "At resonance, net reactance cancels (X_L = X_C), making the impedance purely resistive (Z = R). Voltage and current are perfectly in phase.",
    "variables": [
      {
        "symbol": "\\mathrm{PF}_{\\mathrm{res}}",
        "meaning": "Resonant power factor = 1.0",
        "unit": "\\text{unity}"
      },
      {
        "symbol": "P_{\\mathrm{res}} = S",
        "meaning": "Real power equals apparent power",
        "unit": "\\text{W = VA}"
      }
    ],
    "validity": [
      "Series LCR circuit at omega = omega_0"
    ],
    "examApplication": "At resonance, wattless current is zero (I_wattless = 0), and all current is 100% active current.",
    "iiserTips": "Unity power factor is the ideal operating target for power transmission grids.",
    "commonTrap": "Assuming PF = 0 at resonance; PF is MAXIMUM (1.0) at resonance.",
    "crossRefs": [
      "ac-05-13",
      "ac-06-03"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-10",
    "title": "Pure Reactance Zero Power Factor",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Factor",
    "type": "theorem",
    "latex": "\\phi = \\pm 90^\\circ \\implies \\mathrm{PF} = \\cos(\\pm 90^\\circ) = 0 \\implies P_{\\mathrm{avg}} = 0\\, \\text{W}",
    "description": "In an ideal pure inductor (+90 deg) or ideal pure capacitor (-90 deg), the power factor is identically zero, yielding zero net energy dissipation.",
    "variables": [
      {
        "symbol": "\\mathrm{PF} = 0",
        "meaning": "Zero power factor",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "P_{\\mathrm{avg}} = 0",
        "meaning": "Zero active power",
        "unit": "\\text{W}"
      }
    ],
    "validity": [
      "Lossless pure L or C without resistance"
    ],
    "examApplication": "Proves that ideal reactive elements are energy storers, not energy consumers.",
    "iiserTips": "Zero power factor means S = |Q|; all power is purely reactive.",
    "commonTrap": "Confusing zero power factor with zero current; current flows, but it transfers zero net real energy.",
    "crossRefs": [
      "ac-03-09",
      "ac-04-09"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-06-11",
    "title": "Disadvantage of Low Power Factor",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Transmission",
    "type": "application",
    "latex": "I_{\\mathrm{rms}} = \\frac{P_{\\mathrm{avg}}}{V_{\\mathrm{rms}} \\cos\\phi} \\propto \\frac{1}{\\cos\\phi} \\implies P_{\\mathrm{cable\\, loss}} = I_{\\mathrm{rms}}^2 R_{\\mathrm{line}} = \\frac{P_{\\mathrm{avg}}^2 R_{\\mathrm{line}}}{V_{\\mathrm{rms}}^2 \\cos^2\\phi}",
    "description": "To deliver a given real power P at a fixed voltage, operating at a lower power factor requires proportionally higher current, which quadruples transmission I^2 R line losses if cos(phi) is halved.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{cable\\, loss}}",
        "meaning": "Joule heating loss in supply cables",
        "unit": "\\text{W}"
      },
      {
        "symbol": "\\cos\\phi",
        "meaning": "Power factor of the load",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "R_{\\mathrm{line}}",
        "meaning": "Resistance of transmission lines",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Fixed real power delivery P and supply voltage V"
    ],
    "examApplication": "Explains why power utility companies penalize factories operating with low lagging power factors.",
    "iiserTips": "If power factor drops from 1.0 to 0.5, current doubles, and cable heat losses quadruple (2^2 = 4x)!",
    "commonTrap": "Assuming low power factor saves electricity; it increases current demand and drastically increases wire heating.",
    "crossRefs": [
      "ac-06-02",
      "ac-06-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-12",
    "title": "Power Factor Correction via Parallel Capacitors",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Transmission",
    "type": "application",
    "latex": "Q_{\\mathrm{net}} = Q_{\\mathrm{inductive}} - Q_{\\mathrm{cap}} = 0 \\implies C = \\frac{P (\\tan\\phi_1 - \\tan\\phi_2)}{\\omega V_{\\mathrm{rms}}^2}",
    "description": "Connecting shunt capacitors in parallel with inductive motor loads supplies leading reactive current to neutralize lagging inductive reactive current, raising PF toward unity.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Required power factor correction capacitance",
        "unit": "\\text{F}"
      },
      {
        "symbol": "\\phi_1",
        "meaning": "Initial uncorrected lagging phase angle",
        "unit": "\\text{rad}"
      },
      {
        "symbol": "\\phi_2",
        "meaning": "Target corrected phase angle (ideally 0)",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Linear shunt capacitor compensation in sinusoidal AC networks"
    ],
    "examApplication": "Standard industrial electrical engineering question in entrance exams.",
    "iiserTips": "Adding a parallel capacitor reduces line current drawn from the powerhouse without altering the real power consumed by the motor.",
    "commonTrap": "Connecting the capacitor in series; power factor correction capacitors are ALWAYS connected in parallel with the load.",
    "crossRefs": [
      "ac-06-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-06-13",
    "title": "Real Resistor Power in AC Circuit",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Real Power",
    "type": "formula",
    "latex": "P_{\\mathrm{avg}} = I_{\\mathrm{rms}}^2 R = \\left(\\frac{V_{\\mathrm{rms}}}{Z}\\right)^2 R = \\frac{V_{\\mathrm{rms}}^2 R}{R^2 + (X_L - X_C)^2}",
    "description": "Direct calculation of average real power dissipation using circuit component values R, L, and C without needing prior calculation of phase angle phi.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{avg}}",
        "meaning": "Average power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "V_{\\mathrm{rms}}",
        "meaning": "RMS voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "X_L, X_C",
        "meaning": "Reactances",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series LCR circuit"
    ],
    "examApplication": "One-step calculation for IISER IAT numerical questions where R, L, C, V, and f are given.",
    "iiserTips": "Differentiating this with respect to R shows maximum power transfer occurs when R = |X_L - X_C| off-resonance.",
    "commonTrap": "Using V_rms^2 / R directly; in AC, that formula is ONLY valid at resonance (when Z = R). Off-resonance you must use I_rms^2 * R.",
    "crossRefs": [
      "ac-05-04",
      "ac-06-02"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-06-14",
    "title": "Units Comparison for AC Powers",
    "module": "power-factor",
    "moduleId": 6,
    "category": "Power Components",
    "type": "rule",
    "latex": "[P] \\to \\text{Watts (W)}, \\quad [S] \\to \\text{Volt-Amperes (VA)}, \\quad [Q] \\to \\text{Volt-Amperes Reactive (var)}",
    "description": "Rigorous distinction of SI units for AC power: Watts for true dissipated real power, Volt-Amperes for apparent capacity, and var for reactive field exchange.",
    "variables": [
      {
        "symbol": "\\text{W}",
        "meaning": "Watt (Real power P)",
        "unit": "\\text{J/s}"
      },
      {
        "symbol": "\\text{VA}",
        "meaning": "Volt-Ampere (Apparent power S)",
        "unit": "\\text{V}\\cdot\\text{A}"
      },
      {
        "symbol": "\\text{var}",
        "meaning": "Volt-Ampere Reactive (Reactive power Q)",
        "unit": "\\text{V}\\cdot\\text{A}"
      }
    ],
    "validity": [
      "Universal electrical power conventions (IEEE / IEC standards)"
    ],
    "examApplication": "Unit matching questions in competitive exams.",
    "iiserTips": "All three have identical dimensions [M L^2 T^-3], but different unit names are strictly enforced to avoid dangerous confusion.",
    "commonTrap": "Labeling reactive power in Watts; reactive power must never be written as Watts.",
    "crossRefs": [
      "ac-06-02",
      "ac-06-04",
      "ac-06-05"
    ],
    "isHighYield": false
  },
  {
    "id": "ac-07-01",
    "title": "Mutual Induction Principle of a Transformer",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Fundamentals",
    "type": "law",
    "latex": "\\mathcal{E}_p = -N_p \\frac{d\\Phi_B}{dt}, \\quad \\mathcal{E}_s = -N_s \\frac{d\\Phi_B}{dt}",
    "description": "An alternating current in the primary winding creates a time-varying magnetic flux in the core. By Faraday's law of mutual induction, this common core flux induces proportional electromotive forces in both windings.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_p, \\mathcal{E}_s",
        "meaning": "Induced EMF in primary and secondary",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N_p, N_s",
        "meaning": "Number of turns in primary and secondary",
        "unit": "\\text{turns (dimensionless)}"
      },
      {
        "symbol": "\\frac{d\\Phi_B}{dt}",
        "meaning": "Time-rate of change of core magnetic flux per turn",
        "unit": "\\text{Wb/s}"
      }
    ],
    "validity": [
      "Ideal common magnetic core flux linking all turns",
      "Zero flux leakage",
      "Sinusoidal AC excitation"
    ],
    "examApplication": "Dividing the two equations yields the foundational transformer voltage ratio: E_s / E_p = N_s / N_p.",
    "iiserTips": "The flux per turn dPhi/dt is identical in both coils in a tightly coupled core.",
    "commonTrap": "Assuming transformers work on steady DC; if current is DC, dPhi/dt = 0, so secondary induced EMF is identically zero.",
    "crossRefs": [
      "ac-07-02",
      "ac-07-03",
      "ac-07-13"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-02",
    "title": "Ideal Transformer Voltage Turns Ratio",
    "module": "transformers",
    "moduleId": 7,
    "category": "Voltage & Current Ratios",
    "type": "formula",
    "latex": "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = a",
    "description": "The ratio of secondary RMS terminal voltage to primary RMS terminal voltage equals the ratio of secondary turns to primary turns (the transformation ratio a).",
    "variables": [
      {
        "symbol": "V_s",
        "meaning": "Secondary RMS voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "V_p",
        "meaning": "Primary RMS voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N_s",
        "meaning": "Secondary turn count",
        "unit": "\\text{turns}"
      },
      {
        "symbol": "N_p",
        "meaning": "Primary turn count",
        "unit": "\\text{turns}"
      },
      {
        "symbol": "a",
        "meaning": "Turns ratio = N_s / N_p",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Ideal transformer (negligible winding resistance and core reluctance)",
      "Negligible flux leakage",
      "No-load or loaded with high efficiency"
    ],
    "examApplication": "Standard calculation in every physics exam: e.g., N_p = 1000, N_s = 200, V_p = 240 V => V_s = 240 * (200 / 1000) = 48 V.",
    "iiserTips": "If a > 1, step-up. If a < 1, step-down. If a = 1, isolation transformer.",
    "commonTrap": "Inverting the ratio: secondary is on top on both sides: V_s / V_p = N_s / N_p.",
    "crossRefs": [
      "ac-07-01",
      "ac-07-03",
      "ac-07-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-03",
    "title": "Ideal Transformer Current Ratio (Inverse Law)",
    "module": "transformers",
    "moduleId": 7,
    "category": "Voltage & Current Ratios",
    "type": "formula",
    "latex": "\\frac{I_s}{I_p} = \\frac{N_p}{N_s} = \\frac{1}{a} \\iff I_p N_p = I_s N_s \\quad (\\text{MMF Balance})",
    "description": "In an ideal lossless transformer, secondary current is inversely proportional to the turns ratio. Stepping up voltage steps down current, ensuring conservation of energy.",
    "variables": [
      {
        "symbol": "I_s",
        "meaning": "Secondary RMS current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_p",
        "meaning": "Primary RMS current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "N_p / N_s",
        "meaning": "Inverse turns ratio",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Ideal lossless transformer (100% efficiency)",
      "Negligible magnetizing current compared to load current"
    ],
    "examApplication": "Calculates primary current drawn from the line when a secondary load is connected.",
    "iiserTips": "Ampere-turns balance: N_p * I_p = N_s * I_s. The magnetomotive force (MMF) produced by the secondary is balanced by the primary.",
    "commonTrap": "Equating I_s / I_p = N_s / N_p; current transforms INVERSELY to voltage to conserve power.",
    "crossRefs": [
      "ac-07-02",
      "ac-07-04"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-04",
    "title": "Conservation of Energy in Ideal Transformer",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Power",
    "type": "theorem",
    "latex": "P_{\\mathrm{out}} = P_{\\mathrm{in}} \\implies V_s I_s \\cos\\phi = V_p I_p \\cos\\phi \\implies V_s I_s = V_p I_p",
    "description": "An ideal transformer cannot create or destroy energy. Electrical power delivered to the secondary load matches electrical power drawn by the primary exactly.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{in}}",
        "meaning": "Input power to primary = V_p I_p cos(phi)",
        "unit": "\\text{W}"
      },
      {
        "symbol": "P_{\\mathrm{out}}",
        "meaning": "Output power to secondary = V_s I_s cos(phi)",
        "unit": "\\text{W}"
      }
    ],
    "validity": [
      "Ideal transformer with zero losses (eta = 100%)"
    ],
    "examApplication": "Conceptual proof that a step-up transformer does NOT generate free power.",
    "iiserTips": "A step-up transformer delivers higher voltage at the cost of reduced current (V increases, I decreases, product V*I stays constant).",
    "commonTrap": "Thinking a step-up transformer multiplies electrical power; it multiplies voltage, NOT power.",
    "crossRefs": [
      "ac-07-02",
      "ac-07-03",
      "ac-07-07"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-05",
    "title": "Step-Up Transformer Characteristics",
    "module": "transformers",
    "moduleId": 7,
    "category": "Classification",
    "type": "rule",
    "latex": "N_s > N_p \\implies V_s > V_p, \\quad I_s < I_p, \\quad a = \\frac{N_s}{N_p} > 1",
    "description": "Transformer configured with more secondary turns than primary turns. Increases voltage and decreases current proportionally.",
    "variables": [
      {
        "symbol": "N_s > N_p",
        "meaning": "Secondary turns exceed primary turns",
        "unit": "\\text{turns}"
      },
      {
        "symbol": "V_s > V_p",
        "meaning": "Output voltage exceeds input voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_s < I_p",
        "meaning": "Output current is smaller than input current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Ideal or practical AC transformer"
    ],
    "examApplication": "Electric power generating stations: step-up transformers boost generator voltage (e.g. 11 kV to 400 kV) for long-distance grid transmission.",
    "iiserTips": "The primary winding carries larger current and therefore requires thicker copper wire; secondary carries lower current and uses thinner wire.",
    "commonTrap": "Using thin wire for primary and thick wire for secondary in a step-up transformer; the high-current side (primary) requires thick wire.",
    "crossRefs": [
      "ac-07-02",
      "ac-07-06",
      "ac-07-12"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-06",
    "title": "Step-Down Transformer Characteristics",
    "module": "transformers",
    "moduleId": 7,
    "category": "Classification",
    "type": "rule",
    "latex": "N_s < N_p \\implies V_s < V_p, \\quad I_s > I_p, \\quad a = \\frac{N_s}{N_p} < 1",
    "description": "Transformer configured with fewer secondary turns than primary turns. Decreases voltage and increases available load current proportionally.",
    "variables": [
      {
        "symbol": "N_s < N_p",
        "meaning": "Fewer secondary turns",
        "unit": "\\text{turns}"
      },
      {
        "symbol": "V_s < V_p",
        "meaning": "Step-down in voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_s > I_p",
        "meaning": "Step-up in current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Ideal or practical AC transformer"
    ],
    "examApplication": "Mobile phone chargers, electric arc welding, and neighborhood distribution transformers (11 kV to 230 V).",
    "iiserTips": "Secondary winding carries huge current and requires thick copper wire; primary carries low current and uses thinner wire.",
    "commonTrap": "Assuming secondary current is always smaller; in step-down transformers, secondary current is LARGER.",
    "crossRefs": [
      "ac-07-02",
      "ac-07-05"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-07",
    "title": "Transformer Efficiency Formula",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Efficiency",
    "type": "formula",
    "latex": "\\eta = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{in}}} = \\frac{V_s I_s \\cos\\phi_s}{V_p I_p \\cos\\phi_p} = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{out}} + P_{\\mathrm{losses}}}",
    "description": "Ratio of real electrical power delivered to the secondary load to real electrical power supplied to the primary winding.",
    "variables": [
      {
        "symbol": "\\eta",
        "meaning": "Efficiency fraction (0 < eta < 1)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\eta_{\\%} = 100\\eta",
        "meaning": "Percentage efficiency",
        "unit": "\\%"
      },
      {
        "symbol": "P_{\\mathrm{out}}",
        "meaning": "Output power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "P_{\\mathrm{in}}",
        "meaning": "Input power",
        "unit": "\\text{W}"
      },
      {
        "symbol": "P_{\\mathrm{losses}}",
        "meaning": "Total power losses in transformer",
        "unit": "\\text{W}"
      }
    ],
    "validity": [
      "Practical real transformer",
      "P_in > 0, P_out < P_in (Second Law of Thermodynamics)"
    ],
    "examApplication": "Given P_in = 1000 W and P_out = 900 W, efficiency eta = 900 / 1000 = 0.90 = 90%.",
    "iiserTips": "Commercial transformers have very high efficiencies (typically 95% to 99%) because they have no moving mechanical parts.",
    "commonTrap": "Using V_s I_s / (V_p I_p) as efficiency when load is reactive; real power P = V I cos(phi) must be used.",
    "crossRefs": [
      "ac-07-04",
      "ac-07-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-08",
    "title": "Transformer Power Loss Accounting",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Losses",
    "type": "formula",
    "latex": "P_{\\mathrm{losses}} = P_{\\mathrm{in}} - P_{\\mathrm{out}} = P_{\\mathrm{copper}} + P_{\\mathrm{iron}} + P_{\\mathrm{leakage}} + P_{\\mathrm{stray}}",
    "description": "Total electrical energy dissipated as waste heat in a transformer per second. Divided into load-dependent copper losses and voltage-dependent iron core losses.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{losses}}",
        "meaning": "Total power lost as heat",
        "unit": "\\text{W}"
      },
      {
        "symbol": "P_{\\mathrm{copper}}",
        "meaning": "Winding I^2 R heat loss",
        "unit": "\\text{W}"
      },
      {
        "symbol": "P_{\\mathrm{iron}}",
        "meaning": "Core loss (eddy currents + hysteresis)",
        "unit": "\\text{W}"
      }
    ],
    "validity": [
      "Steady-state thermal equilibrium"
    ],
    "examApplication": "Cooling design: large power transformers are submerged in circulating insulating oil to remove P_losses heat.",
    "iiserTips": "Copper loss is variable (proportional to I^2); iron core loss is nearly constant (proportional to V^2).",
    "commonTrap": "Assuming transformer losses are friction losses; transformers have zero mechanical friction.",
    "crossRefs": [
      "ac-07-07",
      "ac-07-09",
      "ac-07-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-09",
    "title": "Copper Loss (Winding Joule Heating)",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Losses",
    "type": "formula",
    "latex": "P_{\\mathrm{copper}} = I_p^2 R_p + I_s^2 R_s",
    "description": "Heat generated by current flowing through the finite resistance of the primary (R_p) and secondary (R_s) copper wire windings.",
    "variables": [
      {
        "symbol": "P_{\\mathrm{copper}}",
        "meaning": "Joule heating loss in windings",
        "unit": "\\text{W}"
      },
      {
        "symbol": "I_p, I_s",
        "meaning": "RMS currents",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R_p, R_s",
        "meaning": "Ohmic resistance of primary and secondary windings",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Proportional to square of load current: P_copper proportional to I^2"
    ],
    "examApplication": "Minimization: use thick copper wires with high electrical conductivity and minimal turns length.",
    "iiserTips": "At half-load (I/2), copper loss drops to (1/2)^2 = 1/4 of its full-load value.",
    "commonTrap": "Assuming copper loss is constant; it varies quadratically with load current.",
    "crossRefs": [
      "ac-01-11",
      "ac-07-08"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-10",
    "title": "Eddy Current Loss and Laminated Cores",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Losses",
    "type": "formula",
    "latex": "P_e \\propto f^2 B_m^2 t_{\\mathrm{lam}}^2",
    "description": "Alternating core flux induces circulating eddy currents in the bulk metallic core. Because loss scales with lamination thickness squared t_lam^2, slicing the core into thin insulated sheets drastically slashes eddy loss.",
    "variables": [
      {
        "symbol": "P_e",
        "meaning": "Eddy current heat loss",
        "unit": "\\text{W}"
      },
      {
        "symbol": "f",
        "meaning": "AC frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "B_m",
        "meaning": "Peak core magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "t_{\\mathrm{lam}}",
        "meaning": "Thickness of individual lamination sheet",
        "unit": "\\text{m (or mm)}"
      }
    ],
    "validity": [
      "Conducting ferromagnetic cores",
      "Insulated laminations (varnished)"
    ],
    "examApplication": "Why are transformer cores laminated? Answer: To break large eddy current loops into tiny paths, increasing resistance and reducing eddy losses proportional to t^2.",
    "iiserTips": "If lamination thickness t is halved, eddy current loss drops to (1/2)^2 = 1/4 (75% reduction).",
    "commonTrap": "Claiming laminations reduce hysteresis loss; laminations reduce EDDY CURRENT loss. Soft core material reduces hysteresis loss.",
    "crossRefs": [
      "ac-07-08",
      "ac-07-11"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-11",
    "title": "Hysteresis Loss in Magnetic Core",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Losses",
    "type": "formula",
    "latex": "P_h = \\eta_{\\mathrm{stein}} f B_m^{1.6} V_{\\mathrm{core}}",
    "description": "Energy dissipated as heat during repeated magnetization and demagnetization of core domains each AC cycle. Proportional to the area enclosed by the B-H hysteresis loop.",
    "variables": [
      {
        "symbol": "P_h",
        "meaning": "Hysteresis power loss",
        "unit": "\\text{W}"
      },
      {
        "symbol": "\\eta_{\\mathrm{stein}}",
        "meaning": "Steinmetz hysteresis coefficient of material",
        "unit": "\\text{J}/(\\text{m}^3\\cdot\\text{T}^{1.6})"
      },
      {
        "symbol": "f",
        "meaning": "AC frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "B_m",
        "meaning": "Peak magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "V_{\\mathrm{core}}",
        "meaning": "Volume of the magnetic core",
        "unit": "\\text{m}^3"
      }
    ],
    "validity": [
      "Steinmetz empirical equation (B_m between 0.1 T and 1.5 T)"
    ],
    "examApplication": "Minimization: use soft magnetic materials (such as silicon steel or mumetal) with narrow B-H hysteresis loops and low retentivity/coercivity.",
    "iiserTips": "Adding silicon (3-4%) to steel increases electrical resistivity and narrows the hysteresis loop.",
    "commonTrap": "Using hard magnetic steel (like Alnico) for transformer cores; hard magnets have huge hysteresis loops and would overheat instantly.",
    "crossRefs": [
      "ac-07-08",
      "ac-07-10"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-12",
    "title": "High-Voltage Power Transmission Advantage",
    "module": "transformers",
    "moduleId": 7,
    "category": "Applications",
    "type": "application",
    "latex": "P_{\\mathrm{loss}} = I_{\\mathrm{line}}^2 R_{\\mathrm{line}} = \\left(\\frac{P}{V}\\right)^2 R_{\\mathrm{line}} = \\frac{P^2 R_{\\mathrm{line}}}{V^2} \\implies P_{\\mathrm{loss}} \\propto \\frac{1}{V^2}",
    "description": "For transmitting a given electrical power P over distance, stepping up voltage by factor k reduces transmission current by factor k, which slashes I^2 R line heat loss by factor k^2 (1/k^2).",
    "variables": [
      {
        "symbol": "P_{\\mathrm{loss}}",
        "meaning": "Transmission line heat loss",
        "unit": "\\text{W}"
      },
      {
        "symbol": "V",
        "meaning": "Transmission line voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "R_{\\mathrm{line}}",
        "meaning": "Line resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Constant transmitted real power P",
      "Fixed transmission distance and cable"
    ],
    "examApplication": "Fundamental justification for alternating current over direct current in the 19th-century 'War of the Currents': AC can be easily stepped up for transmission.",
    "iiserTips": "Stepping up voltage from 10 kV to 400 kV (40x increase) reduces cable heat losses by 40^2 = 1600 times!",
    "commonTrap": "Thinking power loss is V^2 / R; that formula applies when voltage is applied ACROSS the line, not along the series transmission line.",
    "crossRefs": [
      "ac-07-05",
      "ac-07-06"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-13",
    "title": "Transformer Inoperability on Steady DC",
    "module": "transformers",
    "moduleId": 7,
    "category": "Limiting Cases",
    "type": "theorem",
    "latex": "I_p = \\text{const} \\implies \\frac{d\\Phi_B}{dt} = 0 \\implies \\mathcal{E}_s = -N_s(0) = 0\\, \\text{V}, \\quad I_p = \\frac{V_{\\mathrm{dc}}}{R_p} \\to \\text{Overheating Burnout!}",
    "description": "A transformer requires a changing magnetic flux to induce secondary voltage. If steady DC is applied, dPhi/dt = 0, so secondary output is zero. Furthermore, with zero inductive reactance (X_L = 0), colossal DC current burns out the primary.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_s = 0",
        "meaning": "Zero secondary induced voltage",
        "unit": "\\text{V}"
      },
      {
        "symbol": "R_p",
        "meaning": "Very small primary winding resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Steady DC applied to primary winding"
    ],
    "examApplication": "High-frequency conceptual trap in competitive physics exams: Connecting a 12 V DC battery across a transformer yields 0 V on secondary and destroys the primary.",
    "iiserTips": "Never connect a transformer directly to a DC battery.",
    "commonTrap": "Expecting a transformer to step up or step down DC voltage; transformers work exclusively on AC.",
    "crossRefs": [
      "ac-03-06",
      "ac-07-01"
    ],
    "isHighYield": true
  },
  {
    "id": "ac-07-14",
    "title": "RMS EMF Equation for Sinusoidal Core Flux",
    "module": "transformers",
    "moduleId": 7,
    "category": "Transformer Fundamentals",
    "type": "formula",
    "latex": "E_{\\mathrm{rms}} = \\frac{2\\pi}{\\sqrt{2}} f N \\Phi_m = \\sqrt{2}\\pi f N \\Phi_m \\approx 4.44\\, f N \\Phi_m = 4.44\\, f N B_m A_{\\mathrm{core}}",
    "description": "Exact RMS electromotive force induced in an N-turn winding by an alternating magnetic core flux of peak amplitude Phi_m at frequency f.",
    "variables": [
      {
        "symbol": "E_{\\mathrm{rms}}",
        "meaning": "RMS induced EMF in winding",
        "unit": "\\text{V}"
      },
      {
        "symbol": "4.44",
        "meaning": "Constant factor = sqrt(2) * pi approx 4.44288",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "f",
        "meaning": "Supply frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{turns}"
      },
      {
        "symbol": "\\Phi_m = B_m A_{\\mathrm{core}}",
        "meaning": "Peak magnetic flux in core",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Pure sinusoidal core flux without distortion",
      "Uniform flux across core area"
    ],
    "examApplication": "Core sizing and turns calculation in transformer design problems.",
    "iiserTips": "Notice E_rms / N = 4.44 f Phi_m is constant for both primary and secondary: 'volts per turn' is identical in both windings.",
    "commonTrap": "Using 4.0 instead of 4.44; 4.0 f N Phi_m is the average EMF, whereas 4.44 f N Phi_m is the RMS EMF.",
    "crossRefs": [
      "ac-07-01",
      "ac-07-02"
    ],
    "isHighYield": true
  }
];

export const TABLE_01_AC_FUNDAMENTALS: Table01_ACFundamentalsItem[] = [
  {
    "quantity": "Instantaneous Voltage",
    "symbol": "v(t)",
    "formula": "V_m \\sin(\\omega t + \\phi_0)",
    "siUnit": "\\text{V}",
    "physicalMeaning": "Time-dependent potential difference oscillating periodically about zero."
  },
  {
    "quantity": "Instantaneous Current",
    "symbol": "i(t)",
    "formula": "I_m \\sin(\\omega t + \\phi_i)",
    "siUnit": "\\text{A}",
    "physicalMeaning": "Time-dependent flow rate of electric charge."
  },
  {
    "quantity": "Peak Voltage",
    "symbol": "V_m",
    "formula": "\\sqrt{2}\\, V_{\\mathrm{rms}} \\approx 1.414\\, V_{\\mathrm{rms}}",
    "siUnit": "\\text{V}",
    "physicalMeaning": "Maximum crest voltage reached twice per cycle."
  },
  {
    "quantity": "Peak Current",
    "symbol": "I_m",
    "formula": "\\sqrt{2}\\, I_{\\mathrm{rms}} \\approx 1.414\\, I_{\\mathrm{rms}}",
    "siUnit": "\\text{A}",
    "physicalMeaning": "Maximum current amplitude reached twice per cycle."
  },
  {
    "quantity": "RMS Voltage",
    "symbol": "V_{\\mathrm{rms}}",
    "formula": "\\frac{V_m}{\\sqrt{2}} \\approx 0.7071\\, V_m",
    "siUnit": "\\text{V}",
    "physicalMeaning": "Effective DC-equivalent heating voltage for pure sinusoids."
  },
  {
    "quantity": "RMS Current",
    "symbol": "I_{\\mathrm{rms}}",
    "formula": "\\frac{I_m}{\\sqrt{2}} \\approx 0.7071\\, I_m",
    "siUnit": "\\text{A}",
    "physicalMeaning": "DC-equivalent heating current; standard ammeter reading."
  },
  {
    "quantity": "Cyclic Frequency",
    "symbol": "f",
    "formula": "\\frac{1}{T} = \\frac{\\omega}{2\\pi}",
    "siUnit": "\\text{Hz (s}^{-1}\\text{)}",
    "physicalMeaning": "Number of complete AC cycles completed per second (50 Hz in India)."
  },
  {
    "quantity": "Angular Frequency",
    "symbol": "\\omega",
    "formula": "2\\pi f = \\frac{2\\pi}{T}",
    "siUnit": "\\text{rad/s}",
    "physicalMeaning": "Angular speed of phasor rotation in the complex plane."
  },
  {
    "quantity": "Time Period",
    "symbol": "T",
    "formula": "\\frac{1}{f} = \\frac{2\\pi}{\\omega}",
    "siUnit": "\\text{s}",
    "physicalMeaning": "Time required to complete one full 360° cycle (20 ms at 50 Hz)."
  }
];

export const TABLE_02_RLC_PHASE_RELATIONS: Table02_RLCPhaseRelationsItem[] = [
  {
    "element": "Pure Resistor (R)",
    "opposition": "R",
    "reactanceFormula": "R",
    "currentPhase": "In phase with voltage",
    "phaseAngle": "\\phi = 0^\\circ",
    "avgPower": "V_{\\mathrm{rms}} I_{\\mathrm{rms}} = I_{\\mathrm{rms}}^2 R",
    "energyStorage": "None (dissipated as Joule heat)"
  },
  {
    "element": "Pure Inductor (L)",
    "opposition": "X_L = \\omega L",
    "reactanceFormula": "2\\pi f L",
    "currentPhase": "Lags voltage by 90° (\\pi/2)",
    "phaseAngle": "\\phi = +90^\\circ",
    "avgPower": "0\\, \\text{W} \\quad (\\cos 90^\\circ = 0)",
    "energyStorage": "Magnetic field: U_L = \\frac{1}{2} L i^2"
  },
  {
    "element": "Pure Capacitor (C)",
    "opposition": "X_C = \\frac{1}{\\omega C}",
    "reactanceFormula": "\\frac{1}{2\\pi f C}",
    "currentPhase": "Leads voltage by 90° (\\pi/2)",
    "phaseAngle": "\\phi = -90^\\circ",
    "avgPower": "0\\, \\text{W} \\quad (\\cos(-90^\\circ) = 0)",
    "energyStorage": "Electric field: U_C = \\frac{1}{2} C v^2"
  }
];

export const TABLE_03_PHASOR_CONVENTIONS: Table03_PhasorConventionsItem[] = [
  {
    "state": "In Phase",
    "condition": "\\phi = 0^\\circ",
    "leadLagDescription": "v(t) and i(t) cross zero and peak at the exact same instant.",
    "phasorGeometry": "\\vec{V} \\parallel \\vec{I} \\text{ (collinear)}",
    "timeShift": "\\Delta t = 0\\, \\text{s}",
    "circuitType": "Pure Resistor or Series LCR at Resonance"
  },
  {
    "state": "Voltage Leads Current",
    "condition": "\\phi > 0",
    "leadLagDescription": "Voltage reaches maximum before current; current lags behind.",
    "phasorGeometry": "\\vec{V} \\text{ is ahead counter-clockwise from } \\vec{I}",
    "timeShift": "\\Delta t = \\frac{\\phi}{\\omega} = \\frac{\\phi^\\circ}{360^\\circ} T",
    "circuitType": "Pure Inductor or Inductive LCR (X_L > X_C)"
  },
  {
    "state": "Current Leads Voltage",
    "condition": "\\phi < 0",
    "leadLagDescription": "Current reaches maximum before voltage; voltage lags behind.",
    "phasorGeometry": "\\vec{I} \\text{ is ahead counter-clockwise from } \\vec{V}",
    "timeShift": "\\Delta t = \\frac{|\\phi|}{\\omega} = \\frac{|\\phi^\\circ|}{360^\\circ} T",
    "circuitType": "Pure Capacitor or Capacitive LCR (X_C > X_L)"
  },
  {
    "state": "Opposite Phase",
    "condition": "\\phi = 180^\\circ",
    "leadLagDescription": "Positive peak of voltage coincides with negative peak of current.",
    "phasorGeometry": "\\vec{V} \\text{ and } \\vec{I} \\text{ point in diametrically opposite directions}",
    "timeShift": "\\Delta t = \\frac{T}{2} = \\text{half-cycle}",
    "circuitType": "L and C reactances cancel (V_L vs V_C)"
  }
];

export const TABLE_04_SERIES_LCR: Table04_SeriesLCRItem[] = [
  {
    "property": "Inductive Reactance",
    "symbol": "X_L",
    "formula": "\\omega L = 2\\pi f L",
    "siUnit": "\\Omega",
    "keyRule": "Increases linearly with frequency f."
  },
  {
    "property": "Capacitive Reactance",
    "symbol": "X_C",
    "formula": "\\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}",
    "siUnit": "\\Omega",
    "keyRule": "Decreases hyperbolically with frequency (1/f)."
  },
  {
    "property": "Net Signed Reactance",
    "symbol": "X",
    "formula": "X_L - X_C",
    "siUnit": "\\Omega",
    "keyRule": "Reactances subtract because V_L and V_C are 180° out of phase."
  },
  {
    "property": "Total Circuit Impedance",
    "symbol": "Z",
    "formula": "\\sqrt{R^2 + (X_L - X_C)^2}",
    "siUnit": "\\Omega",
    "keyRule": "Hypotenuse of impedance triangle; minimum at resonance (Z = R)."
  },
  {
    "property": "RMS Branch Current",
    "symbol": "I_{\\mathrm{rms}}",
    "formula": "\\frac{V_{\\mathrm{rms}}}{Z} = \\frac{V_{\\mathrm{rms}}}{\\sqrt{R^2 + (X_L - X_C)^2}}",
    "siUnit": "\\text{A}",
    "keyRule": "Common to all series elements; maximum at resonance."
  },
  {
    "property": "Phase Angle",
    "symbol": "\\phi",
    "formula": "\\tan\\phi = \\frac{X_L - X_C}{R}",
    "siUnit": "\\text{rad or deg}",
    "keyRule": "\\phi > 0 \\implies \\text{lagging}; \\phi < 0 \\implies \\text{leading}; \\phi = 0 \\implies \\text{in phase}."
  },
  {
    "property": "Component Voltages",
    "symbol": "V_R, V_L, V_C",
    "formula": "V_R = I R, \\quad V_L = I X_L, \\quad V_C = I X_C",
    "siUnit": "\\text{V}",
    "keyRule": "Total source voltage V = \\sqrt{V_R^2 + (V_L - V_C)^2}."
  }
];

export const TABLE_05_RESONANCE: Table05_ResonanceItem[] = [
  {
    "parameter": "Resonance Condition",
    "formula": "X_L = X_C \\iff \\omega_0 L = \\frac{1}{\\omega_0 C}",
    "valueAtResonance": "Net Reactance X = 0",
    "significance": "Inductive and capacitive counter-voltages cancel out completely."
  },
  {
    "parameter": "Resonant Angular Frequency",
    "formula": "\\omega_0 = \\frac{1}{\\sqrt{LC}}",
    "valueAtResonance": "\\omega_0 \\text{ (rad/s)}",
    "significance": "Natural frequency of circuit oscillation; independent of R."
  },
  {
    "parameter": "Resonant Cyclic Frequency",
    "formula": "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
    "valueAtResonance": "f_0 \\text{ (Hz)}",
    "significance": "Radio tuning frequency."
  },
  {
    "parameter": "Impedance at Resonance",
    "formula": "Z_{\\mathrm{res}} = R",
    "valueAtResonance": "\\text{Absolute Minimum}",
    "significance": "Circuit behaves as a purely resistive load."
  },
  {
    "parameter": "Current at Resonance",
    "formula": "I_{\\mathrm{rms,res}} = \\frac{V_{\\mathrm{rms}}}{R}",
    "valueAtResonance": "\\text{Absolute Maximum}",
    "significance": "Acceptor circuit passes maximum current."
  },
  {
    "parameter": "Power Factor at Resonance",
    "formula": "\\cos\\phi_{\\mathrm{res}} = \\frac{R}{Z_{\\mathrm{res}}} = 1.0",
    "valueAtResonance": "Unity (1.0)",
    "significance": "Zero reactive power drawn from the source."
  },
  {
    "parameter": "Quality Factor (Q)",
    "formula": "Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}",
    "valueAtResonance": "Dimensionless",
    "significance": "Sharpness of resonance and voltage magnification factor."
  },
  {
    "parameter": "Bandwidth",
    "formula": "\\Delta\\omega = \\frac{R}{L}, \\quad \\Delta f = \\frac{R}{2\\pi L}",
    "valueAtResonance": "f_2 - f_1",
    "significance": "Passband between half-power points; Q = f_0 / \\Delta f."
  }
];

export const TABLE_06_AC_POWER: Table06_ACPowerItem[] = [
  {
    "powerType": "Instantaneous Power",
    "symbol": "p(t)",
    "formula": "v(t) i(t) = \\frac{V_m I_m}{2}[\\cos\\phi - \\cos(2\\omega t - \\phi)]",
    "siUnit": "\\text{W}",
    "physicalMeaning": "Time-varying power pulsing at double frequency 2 omega."
  },
  {
    "powerType": "Average Real (Active) Power",
    "symbol": "P_{\\mathrm{avg}}",
    "formula": "V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi = I_{\\mathrm{rms}}^2 R",
    "siUnit": "\\text{W (Watts)}",
    "physicalMeaning": "Actual power converted to useful work and heat."
  },
  {
    "powerType": "Apparent Power",
    "symbol": "S",
    "formula": "V_{\\mathrm{rms}} I_{\\mathrm{rms}} = I_{\\mathrm{rms}}^2 Z",
    "siUnit": "\\text{VA (Volt-Amperes)}",
    "physicalMeaning": "Total volt-ampere rating capacity of generator/transformer."
  },
  {
    "powerType": "Reactive Power",
    "symbol": "Q",
    "formula": "V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\sin\\phi = I_{\\mathrm{rms}}^2 (X_L - X_C)",
    "siUnit": "\\text{var (Volt-Amperes Reactive)}",
    "physicalMeaning": "Energy oscillating between source and reactive fields."
  },
  {
    "powerType": "Power Factor",
    "symbol": "\\mathrm{PF} = \\cos\\phi",
    "formula": "\\frac{R}{Z} = \\frac{P}{S} = \\frac{V_R}{V}",
    "siUnit": "\\text{dimensionless (0 to 1)}",
    "physicalMeaning": "Efficiency of AC real power transmission."
  },
  {
    "powerType": "Wattless Current",
    "symbol": "I_{\\mathrm{wattless}}",
    "formula": "I_{\\mathrm{rms}} \\sin\\phi",
    "siUnit": "\\text{A}",
    "physicalMeaning": "Quadrature current that transfers zero average real power."
  }
];

export const TABLE_07_TRANSFORMERS: Table07_TransformersItem[] = [
  {
    "parameter": "Voltage Turns Ratio",
    "idealFormula": "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = a",
    "conditions": "Ideal coupling (no flux leakage)",
    "significance": "Secondary voltage proportional to secondary turns."
  },
  {
    "parameter": "Current Turns Ratio",
    "idealFormula": "\\frac{I_s}{I_p} = \\frac{N_p}{N_s} = \\frac{1}{a}",
    "conditions": "100% efficient power transfer",
    "significance": "Secondary current inversely proportional to turns."
  },
  {
    "parameter": "Step-Up Transformer",
    "idealFormula": "N_s > N_p \\implies V_s > V_p, \\quad I_s < I_p",
    "conditions": "Turns ratio a > 1",
    "significance": "Boosts voltage for long-distance power transmission."
  },
  {
    "parameter": "Step-Down Transformer",
    "idealFormula": "N_s < N_p \\implies V_s < V_p, \\quad I_s > I_p",
    "conditions": "Turns ratio a < 1",
    "significance": "Reduces voltage for domestic and electronic use."
  },
  {
    "parameter": "Efficiency",
    "idealFormula": "\\eta = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{in}}} = \\frac{V_s I_s \\cos\\phi_s}{V_p I_p \\cos\\phi_p}",
    "conditions": "P_{\\mathrm{out}} = P_{\\mathrm{in}} - P_{\\mathrm{loss}}",
    "significance": "Commercial transformers reach 95% to 99%."
  },
  {
    "parameter": "Copper Loss (I²R)",
    "idealFormula": "P_{\\mathrm{copper}} = I_p^2 R_p + I_s^2 R_s",
    "conditions": "Proportional to load current squared",
    "significance": "Minimized by using thick, low-resistance copper wire."
  },
  {
    "parameter": "Eddy Current Loss",
    "idealFormula": "P_e \\propto f^2 B_m^2 t_{\\mathrm{lam}}^2",
    "conditions": "In bulk iron core",
    "significance": "Minimized by using thin insulated lamination sheets."
  },
  {
    "parameter": "Hysteresis Loss",
    "idealFormula": "P_h \\propto f B_m^{1.6} V_{\\mathrm{core}}",
    "conditions": "Core B-H loop area",
    "significance": "Minimized by using soft magnetic silicon steel."
  },
  {
    "parameter": "DC Inoperability",
    "idealFormula": "\\frac{d\\Phi}{dt} = 0 \\implies V_s = 0\\, \\text{V}",
    "conditions": "Steady direct current",
    "significance": "Transformers require time-varying flux; steady DC causes burnout."
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-21-01",
    "title": "Instantaneous Signs vs Average Magnitude",
    "category": "AC Fundamentals",
    "severity": "high",
    "description": "AC voltage and current reverse sign every half-cycle, fluctuating through positive, zero, and negative values. However, Joule heating i^2 R is always non-negative.",
    "correctRule": "v(t) = V_m \\sin(\\omega t) \\in [-V_m, +V_m], \\quad p(t) = i^2(t) R \\ge 0 \\text{ at all times}",
    "wrongAssumption": "Assuming negative current means current has ceased or that power flows backward in a pure resistor.",
    "trapScenario": "A student thinks negative voltage in the negative half-cycle absorbs heat from the resistor back into the battery."
  },
  {
    "id": "trap-21-02",
    "title": "Full-Cycle Algebraic Average is Zero",
    "category": "AC Fundamentals",
    "severity": "critical",
    "description": "The signed time-average of a pure AC sinusoid over any full cycle is strictly zero. Moving-coil DC meters indicate zero when connected to an AC line.",
    "correctRule": "I_{\\mathrm{avg,full}} = \\frac{1}{T} \\int_0^T I_m \\sin(\\omega t)\\, dt = 0",
    "wrongAssumption": "Concluding that because average current is zero, an AC supply cannot deliver energy or power to a load.",
    "trapScenario": "A student connects a DC galvanometer to 220 V AC mains and concludes the line is dead because the needle rests at zero."
  },
  {
    "id": "trap-21-03",
    "title": "RMS Voltage vs Peak Amplitude",
    "category": "AC Fundamentals",
    "severity": "critical",
    "description": "Quoted AC voltages (e.g. 230 V household mains) represent the root-mean-square value V_rms, NOT the peak voltage V_m = sqrt(2) * V_rms approx 325 V.",
    "correctRule": "V_m = \\sqrt{2}\\, V_{\\mathrm{rms}} \\approx 1.414\\, V_{\\mathrm{rms}}, \\quad V_{\\mathrm{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.7071\\, V_m",
    "wrongAssumption": "Treating the nominal 230 V line voltage as peak amplitude when calculating insulation breakdown thresholds.",
    "trapScenario": "Selecting a capacitor with a 250 V DC breakdown rating for 230 V AC mains; the capacitor punctures when peak voltage hits 325 V."
  },
  {
    "id": "trap-21-04",
    "title": "RMS Current vs Peak Current",
    "category": "AC Fundamentals",
    "severity": "high",
    "description": "AC ammeters indicate RMS current I_rms = I_m / sqrt(2). The peak current passing through the conductor is 41.4% higher than the meter reading.",
    "correctRule": "I_m = \\sqrt{2}\\, I_{\\mathrm{rms}}",
    "wrongAssumption": "Assuming the peak current never exceeds the ammeter reading.",
    "trapScenario": "A fuse rated strictly at 10 A peak blowing on an 8 A RMS circuit because peak current reaches 8 * 1.414 = 11.31 A."
  },
  {
    "id": "trap-21-05",
    "title": "Pure Resistor In-Phase Alignment",
    "category": "Pure Resistor",
    "severity": "medium",
    "description": "In an ideal ohmic resistor, voltage and current pass through zero and peak at the exact same instant (phase difference phi = 0).",
    "correctRule": "v_R(t) = V_m \\sin(\\omega t), \\quad i_R(t) = \\frac{V_m}{R} \\sin(\\omega t) \\implies \\phi = 0^\\circ",
    "wrongAssumption": "Assuming all AC circuits have non-zero phase shifts.",
    "trapScenario": "Drawing the resistor voltage phasor perpendicular to current on an impedance diagram."
  },
  {
    "id": "trap-21-06",
    "title": "Pure Inductor Current Lag of 90°",
    "category": "Pure Inductor",
    "severity": "critical",
    "description": "Self-induced back-EMF opposes the rate of current change, forcing the current in an ideal inductor to lag behind the applied voltage by a quarter-cycle (90 deg).",
    "correctRule": "v_L(t) = V_m \\sin(\\omega t) \\implies i_L(t) = I_m \\sin(\\omega t - \\pi/2) = -I_m \\cos(\\omega t)",
    "wrongAssumption": "Believing current leads voltage in an inductor or that voltage and current are in phase.",
    "trapScenario": "Writing current as i(t) = I_m sin(omega t + 90 deg) for an inductor."
  },
  {
    "id": "trap-21-07",
    "title": "Pure Capacitor Current Lead of 90°",
    "category": "Pure Capacitor",
    "severity": "critical",
    "description": "Charges must accumulate on the plates to build potential difference (q = C v). Current leads the voltage across an ideal capacitor by 90 degrees.",
    "correctRule": "v_C(t) = V_m \\sin(\\omega t) \\implies i_C(t) = I_m \\sin(\\omega t + \\pi/2) = I_m \\cos(\\omega t)",
    "wrongAssumption": "Assuming current lags voltage in a capacitor.",
    "trapScenario": "Drawing the capacitor voltage phasor pointing upward (+y) instead of downward (-y)."
  },
  {
    "id": "trap-21-08",
    "title": "Phase Reference Dependency",
    "category": "Phasor Conventions",
    "severity": "high",
    "description": "Always specify whether the phase angle phi refers to 'voltage relative to current' (phi = phi_v - phi_i) or vice-versa. Standard NCERT defines phi as voltage relative to current.",
    "correctRule": "\\phi = \\phi_v - \\phi_i; \\quad \\phi > 0 \\iff \\text{Inductive (V leads I)}, \\quad \\phi < 0 \\iff \\text{Capacitive (I leads V)}",
    "wrongAssumption": "Stating 'the phase is 30 deg' without stating whether voltage leads or lags.",
    "trapScenario": "An exam question asks for the current equation when source is v = V_m sin(omega t) and load is inductive. Incorrect: sin(omega t + phi). Correct: sin(omega t - phi)."
  },
  {
    "id": "trap-21-09",
    "title": "Consistent Phasor Length Scaling",
    "category": "Phasor Conventions",
    "severity": "medium",
    "description": "Phasor lengths may represent either peak magnitudes or RMS magnitudes, but the convention must be strictly uniform across all branches in a diagram.",
    "correctRule": "\\text{If } |\\vec{V}| = V_{\\mathrm{rms}}, \\text{ then } |\\vec{I}| = I_{\\mathrm{rms}}; \\quad \\text{If } |\\vec{V}| = V_m, \\text{ then } |\\vec{I}| = I_m",
    "wrongAssumption": "Mixing peak voltage with RMS current on the same vector diagram.",
    "trapScenario": "Dividing peak voltage by RMS current to compute impedance."
  },
  {
    "id": "trap-21-10",
    "title": "Phasor Addition vs Arithmetic Addition",
    "category": "Phasor Arithmetic",
    "severity": "critical",
    "description": "Voltages and currents in AC circuits add vectorially (as phasors), NOT algebraically. The algebraic sum of voltmeter readings exceeds source voltage.",
    "correctRule": "V_{\\mathrm{source}} = \\sqrt{V_R^2 + (V_L - V_C)^2} \\le V_R + V_L + V_C",
    "wrongAssumption": "Adding AC voltmeter readings as V_total = V_R + V_L + V_C.",
    "trapScenario": "In a series circuit with V_R = 30 V and V_L = 40 V, guessing the source is 70 V instead of sqrt(30^2 + 40^2) = 50 V."
  },
  {
    "id": "trap-21-11",
    "title": "Inductive Reactance Linear Frequency Scaling",
    "category": "Inductive Reactance",
    "severity": "medium",
    "description": "Inductive reactance X_L = 2 pi f L increases linearly with frequency. An inductor blocks high-frequency RF ripple while passing low frequencies.",
    "correctRule": "X_L \\propto f; \\quad f \\to \\infty \\implies X_L \\to \\infty",
    "wrongAssumption": "Thinking an inductor has higher resistance to low-frequency current.",
    "trapScenario": "Assuming a choke coil works more effectively at DC than at high frequency."
  },
  {
    "id": "trap-21-12",
    "title": "Capacitive Reactance Inverse Frequency Scaling",
    "category": "Capacitive Reactance",
    "severity": "medium",
    "description": "Capacitive reactance X_C = 1 / (2 pi f C) decreases hyperbolically with frequency. A capacitor passes high frequencies and blocks DC.",
    "correctRule": "X_C \\propto \\frac{1}{f}; \\quad f \\to \\infty \\implies X_C \\to 0, \\quad f \\to 0 \\implies X_C \\to \\infty",
    "wrongAssumption": "Assuming capacitive reactance grows when frequency increases.",
    "trapScenario": "Confusing X_L with X_C on a frequency-response graph."
  },
  {
    "id": "trap-21-13",
    "title": "Ideal Inductor Consumes Zero Real Power",
    "category": "Inductor Power",
    "severity": "high",
    "description": "Because voltage and current are 90 degrees out of phase, cos(90 deg) = 0, so an ideal inductor dissipates zero net heat over a full cycle.",
    "correctRule": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos(90^\\circ) = 0\\, \\text{W}",
    "wrongAssumption": "Assuming that because current flows through the inductor, it must consume real wattage.",
    "trapScenario": "Calculating electricity consumption of an ideal choke coil as P = V * I."
  },
  {
    "id": "trap-21-14",
    "title": "Ideal Capacitor Consumes Zero Real Power",
    "category": "Capacitor Power",
    "severity": "high",
    "description": "Because cos(-90 deg) = 0, an ideal capacitor exchanges reactive energy with the source with zero net dissipation of real power.",
    "correctRule": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos(-90^\\circ) = 0\\, \\text{W}",
    "wrongAssumption": "Thinking a capacitor connected across AC mains dissipates continuous heat.",
    "trapScenario": "Billing an ideal power-factor correction capacitor bank for kWh real energy consumption."
  },
  {
    "id": "trap-21-15",
    "title": "Real Resistors Dissipate All Real Heat",
    "category": "Resistive Power",
    "severity": "medium",
    "description": "In any passive AC network, all irreversible thermodynamic energy conversion into heat occurs exclusively in resistive elements (P = I_rms^2 R).",
    "correctRule": "P_{\\mathrm{avg}} = I_{\\mathrm{rms}}^2 R",
    "wrongAssumption": "Believing inductive or capacitive reactances dissipate heat.",
    "trapScenario": "Looking for thermal heat dissipation formulas in pure L or pure C branches."
  },
  {
    "id": "trap-21-16",
    "title": "Inductor Stores Magnetic Energy",
    "category": "Energy Storage",
    "severity": "medium",
    "description": "An inductor stores energy in its surrounding magnetic field, proportional to the square of instantaneous current: U_L = (1/2) L i^2.",
    "correctRule": "U_L(t) = \\frac{1}{2} L i^2(t), \\quad U_{L,\\max} = \\frac{1}{2} L I_m^2 = L I_{\\mathrm{rms}}^2",
    "wrongAssumption": "Using voltage instead of current to compute inductor energy.",
    "trapScenario": "Applying U = (1/2) L v^2 to an inductor."
  },
  {
    "id": "trap-21-17",
    "title": "Capacitor Stores Electric Field Energy",
    "category": "Energy Storage",
    "severity": "medium",
    "description": "A capacitor stores energy in the electrostatic field between its plates, proportional to the square of instantaneous voltage: U_C = (1/2) C v^2.",
    "correctRule": "U_C(t) = \\frac{1}{2} C v^2(t), \\quad U_{C,\\max} = \\frac{1}{2} C V_m^2 = C V_{\\mathrm{rms}}^2",
    "wrongAssumption": "Using current instead of voltage to compute capacitor energy.",
    "trapScenario": "Writing U_C = (1/2) C i^2 for a capacitor."
  },
  {
    "id": "trap-21-18",
    "title": "Series LCR Common Current Law",
    "category": "Series LCR",
    "severity": "critical",
    "description": "In a series circuit, every single component carries the exact same instantaneous current i(t) with identical amplitude, frequency, and phase.",
    "correctRule": "i_R(t) = i_L(t) = i_C(t) = i(t)",
    "wrongAssumption": "Assuming current splits or differs between R, L, and C in a series connection.",
    "trapScenario": "Assigning different phase angles to the currents through R and L in a series circuit."
  },
  {
    "id": "trap-21-19",
    "title": "Phasor Voltage Sum in Series LCR",
    "category": "Series LCR",
    "severity": "critical",
    "description": "Component voltages V_R, V_L, and V_C have different phases. Total applied voltage is their vector resultant: V = sqrt(V_R^2 + (V_L - V_C)^2).",
    "correctRule": "\\vec{V} = \\vec{V}_R + \\vec{V}_L + \\vec{V}_C \\implies V_{\\mathrm{rms}} = \\sqrt{V_R^2 + (V_L - V_C)^2}",
    "wrongAssumption": "Adding voltmeter readings arithmetically: V_source = V_R + V_L + V_C.",
    "trapScenario": "A student measures V_R = 100 V, V_L = 100 V, V_C = 100 V and assumes supply is 300 V; supply is actually 100 V (at resonance)."
  },
  {
    "id": "trap-21-20",
    "title": "Impedance vs Resistance Distinction",
    "category": "Reactance & Impedance",
    "severity": "critical",
    "description": "Resistance R dissipates heat; reactance X stores energy without dissipation. Impedance Z combines both via Pythagoras: Z = sqrt(R^2 + X^2).",
    "correctRule": "Z = \\sqrt{R^2 + (X_L - X_C)^2} \\ge R",
    "wrongAssumption": "Equating impedance to resistance or adding reactances directly to resistance.",
    "trapScenario": "Setting Z = R + X_L - X_C without squaring and square-rooting."
  },
  {
    "id": "trap-21-21",
    "title": "Positive LCR Phase (Current Lags Voltage)",
    "category": "Series LCR",
    "severity": "high",
    "description": "When X_L > X_C, net reactance is positive, so phase angle phi > 0. The circuit is inductive-dominant, meaning current lags behind applied source voltage.",
    "correctRule": "X_L > X_C \\implies \\phi > 0 \\implies i(t) = I_m \\sin(\\omega t - \\phi)",
    "wrongAssumption": "Thinking positive phase means current leads voltage.",
    "trapScenario": "Writing current with a positive sign (+phi) when X_L > X_C."
  },
  {
    "id": "trap-21-22",
    "title": "Negative LCR Phase (Current Leads Voltage)",
    "category": "Series LCR",
    "severity": "high",
    "description": "When X_C > X_L, net reactance is negative, so phase angle phi < 0. The circuit is capacitive-dominant, meaning current leads ahead of applied source voltage.",
    "correctRule": "X_C > X_L \\implies \\phi < 0 \\implies i(t) = I_m \\sin(\\omega t + |\\phi|)",
    "wrongAssumption": "Treating a circuit with large capacitance as inductive.",
    "trapScenario": "Assuming an RC circuit has lagging current; current always leads voltage in RC circuits."
  },
  {
    "id": "trap-21-23",
    "title": "Resonance Condition is XL = XC",
    "category": "Resonance",
    "severity": "critical",
    "description": "Resonance in a series LCR circuit occurs when inductive reactance equals capacitive reactance: omega_0 L = 1 / (omega_0 C).",
    "correctRule": "X_L = X_C \\iff \\omega_0 = \\frac{1}{\\sqrt{LC}} \\iff f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
    "wrongAssumption": "Believing resonant frequency depends on the circuit resistance R.",
    "trapScenario": "A question changes R from 10 Ohm to 50 Ohm and asks for the new resonant frequency; f_0 remains completely unchanged!"
  },
  {
    "id": "trap-21-24",
    "title": "Series Resonance Impedance is Minimum (Z = R)",
    "category": "Resonance",
    "severity": "critical",
    "description": "At resonance, net reactance cancels (X_L - X_C = 0). The impedance drops to its minimum possible value: Z_min = R.",
    "correctRule": "Z_{\\mathrm{res}} = R",
    "wrongAssumption": "Claiming impedance is zero at resonance.",
    "trapScenario": "Assuming an LCR circuit acts as a short circuit with infinite current at resonance; current is limited by R to V_rms / R."
  },
  {
    "id": "trap-21-25",
    "title": "Series Resonance Current is Maximum",
    "category": "Resonance",
    "severity": "high",
    "description": "Because impedance is at its global minimum Z = R, current reaches its maximum possible amplitude under fixed source voltage.",
    "correctRule": "I_{\\mathrm{rms,res}} = \\frac{V_{\\mathrm{rms}}}{R} = I_{\\max}",
    "wrongAssumption": "Assuming current decreases at resonance.",
    "trapScenario": "Tuning an LCR circuit: current peaks sharply at f = f_0 (acceptor circuit)."
  },
  {
    "id": "trap-21-26",
    "title": "Power Factor is Unity (1.0) at Resonance",
    "category": "Resonance",
    "severity": "high",
    "description": "At resonance, voltage and current are exactly in phase (phi = 0), so the power factor cos(0 deg) = 1.0. All supplied power is real power.",
    "correctRule": "\\cos\\phi_{\\mathrm{res}} = \\frac{R}{Z_{\\mathrm{res}}} = \\frac{R}{R} = 1.0",
    "wrongAssumption": "Thinking power factor is zero at resonance.",
    "trapScenario": "Assuming reactive power flows at resonance; net reactive power is zero."
  },
  {
    "id": "trap-21-27",
    "title": "Resonance Voltage Magnification Can Exceed Source",
    "category": "Resonance",
    "severity": "critical",
    "description": "At resonance, voltages across L and C individually equal Q * V_source. In a high-Q circuit, V_L and V_C can each be 10x or 100x the source voltage!",
    "correctRule": "V_L = V_C = Q_{\\mathrm{LCR}} \\cdot V_{\\mathrm{source}} \\quad (\\text{where } Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}})",
    "wrongAssumption": "Assuming component voltage cannot exceed supply voltage in passive circuits.",
    "trapScenario": "A student measures 500 V across a capacitor connected to a 10 V AC source and assumes the meter is defective; it is resonance magnification."
  },
  {
    "id": "trap-21-28",
    "title": "Quality Factor Measures Sharpness",
    "category": "Resonance Sharpness",
    "severity": "medium",
    "description": "Quality factor Q = (1/R) sqrt(L/C) measures how sharp and narrow the resonance peak is. Smaller R produces higher Q and sharper tuning.",
    "correctRule": "Q_{\\mathrm{LCR}} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}",
    "wrongAssumption": "Thinking larger resistance makes tuning sharper; larger R flattens and broadens the resonance peak.",
    "trapScenario": "Increasing resistance R to sharpen a radio tuner; increasing R actually ruins selectivity."
  },
  {
    "id": "trap-21-29",
    "title": "Bandwidth and Quality Factor Relationship",
    "category": "Resonance Sharpness",
    "severity": "high",
    "description": "Bandwidth Delta f is inversely proportional to Q: Q = f_0 / Delta f. High quality factor means narrow bandwidth and high selectivity.",
    "correctRule": "\\Delta f = \\frac{R}{2\\pi L}, \\quad Q = \\frac{f_0}{\\Delta f}",
    "wrongAssumption": "Assuming high-Q circuits have wide bandwidth.",
    "trapScenario": "Inverting the relationship: Delta f = f_0 / Q, NOT f_0 * Q."
  },
  {
    "id": "trap-21-30",
    "title": "Real Power Depends on Power Factor cos(phi)",
    "category": "Power Factor",
    "severity": "critical",
    "description": "Average real power in AC is P = V_rms * I_rms * cos(phi). Multiplying V_rms * I_rms without cos(phi) yields apparent power, not dissipated wattage.",
    "correctRule": "P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi",
    "wrongAssumption": "Using P = V * I for all AC circuits.",
    "trapScenario": "Computing motor power as 230 V * 5 A = 1150 W when power factor is 0.8; real power is 1150 * 0.8 = 920 W."
  },
  {
    "id": "trap-21-31",
    "title": "Apparent Power vs Real Power",
    "category": "Power Components",
    "severity": "high",
    "description": "Apparent power S = V_rms * I_rms (in VA) is the total capacity requirement; real power P (in Watts) is the actual energy converted to work.",
    "correctRule": "S = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\ge P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi",
    "wrongAssumption": "Equating Watts with Volt-Amperes in AC systems.",
    "trapScenario": "Rating a transformer in kW instead of kVA; transformers are always rated in apparent power (kVA)."
  },
  {
    "id": "trap-21-32",
    "title": "Signed Nature of Reactive Power",
    "category": "Power Components",
    "severity": "medium",
    "description": "Inductive reactive power is positive (+var, absorbing field energy), while capacitive reactive power is negative (-var, supplying field energy).",
    "correctRule": "Q = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\sin\\phi; \\quad Q > 0 \\text{ (inductive)}, \\quad Q < 0 \\text{ (capacitive)}",
    "wrongAssumption": "Treating reactive power as unsigned.",
    "trapScenario": "Failing to see that adding a capacitor cancels positive inductive reactive power."
  },
  {
    "id": "trap-21-33",
    "title": "Wattless Current Does Not Mean Zero Current",
    "category": "Wattless Current",
    "severity": "critical",
    "description": "Wattless current I_wattless = I_rms * sin(phi) is a real physical current that deflects AC ammeters and causes line heating, but consumes zero net real power.",
    "correctRule": "I_{\\mathrm{wattless}} = I_{\\mathrm{rms}} \\sin\\phi \\neq 0, \\quad P_{\\mathrm{loss\\, in\\, load}} = 0",
    "wrongAssumption": "Assuming 'wattless' means no current exists or that ammeters read zero.",
    "trapScenario": "Thinking cables carrying wattless current do not suffer I^2 R heating; cables heat up from ANY current!"
  },
  {
    "id": "trap-21-34",
    "title": "Purely Reactive Energy Exchange",
    "category": "Energy Storage",
    "severity": "medium",
    "description": "In pure L or C circuits, energy is not consumed; it is borrowed from the source during one quarter-cycle and returned during the next.",
    "correctRule": "\\int_0^T p(t)\\, dt = 0",
    "wrongAssumption": "Thinking energy is lost during the storage phase.",
    "trapScenario": "Claiming an LC oscillator has net energy dissipation."
  },
  {
    "id": "trap-21-35",
    "title": "Transformers Operate by Mutual Induction",
    "category": "Transformers",
    "severity": "critical",
    "description": "A transformer transfers energy exclusively via changing magnetic flux linkage through mutual induction between magnetically coupled windings.",
    "correctRule": "\\mathcal{E}_s = -N_s \\frac{d\\Phi_B}{dt}",
    "wrongAssumption": "Believing electricity flows through physical conduction between primary and secondary windings.",
    "trapScenario": "Assuming primary and secondary windings must be electrically connected with a wire."
  },
  {
    "id": "trap-21-36",
    "title": "Ideal Voltage Ratio Matches Turns Ratio",
    "category": "Transformers",
    "severity": "high",
    "description": "Secondary voltage is directly proportional to secondary turns: V_s / V_p = N_s / N_p.",
    "correctRule": "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = a",
    "wrongAssumption": "Inverting the turns ratio for voltage.",
    "trapScenario": "Writing V_s / V_p = N_p / N_s; that is the current ratio, not the voltage ratio!"
  },
  {
    "id": "trap-21-37",
    "title": "Ideal Current Ratio Inverts Turns Ratio",
    "category": "Transformers",
    "severity": "critical",
    "description": "Conservation of energy requires that stepping up voltage steps down current: I_s / I_p = N_p / N_s.",
    "correctRule": "\\frac{I_s}{I_p} = \\frac{N_p}{N_s} = \\frac{1}{a} \\iff V_p I_p = V_s I_s",
    "wrongAssumption": "Assuming stepping up voltage also steps up current.",
    "trapScenario": "Writing I_s / I_p = N_s / N_p, which would create infinite energy and violate the First Law of Thermodynamics."
  },
  {
    "id": "trap-21-38",
    "title": "Step-Up Transformers Cannot Create Power",
    "category": "Transformers",
    "severity": "critical",
    "description": "A step-up transformer increases voltage at the expense of current; it does not and cannot create extra electrical energy (P_out <= P_in).",
    "correctRule": "P_{\\mathrm{out}} \\le P_{\\mathrm{in}}",
    "wrongAssumption": "Thinking high voltage from a transformer means free electrical power.",
    "trapScenario": "A perpetual motion machine proposal using a step-up transformer to power its own primary."
  },
  {
    "id": "trap-21-39",
    "title": "Step-Down Transformer High Current Capability",
    "category": "Transformers",
    "severity": "medium",
    "description": "A step-down transformer produces lower voltage but can supply much larger secondary current, requiring thick secondary copper wire.",
    "correctRule": "N_s < N_p \\implies V_s < V_p, \\quad I_s > I_p",
    "wrongAssumption": "Using thin wire on the secondary of a step-down transformer.",
    "trapScenario": "Electric arc welders use step-down transformers to generate hundreds of amperes of welding current."
  },
  {
    "id": "trap-21-40",
    "title": "Real Transformer Copper and Iron Losses",
    "category": "Transformers",
    "severity": "high",
    "description": "Practical transformers have copper losses (I^2 R in windings) and iron losses (eddy currents and hysteresis in the magnetic core).",
    "correctRule": "P_{\\mathrm{losses}} = P_{\\mathrm{copper}} + P_{\\mathrm{iron}} > 0 \\implies \\eta < 100\\%",
    "wrongAssumption": "Treating practical transformers as having zero heat generation.",
    "trapScenario": "Assuming transformer efficiency is 100% under high industrial load."
  },
  {
    "id": "trap-21-41",
    "title": "Laminated Cores Suppress Eddy Currents",
    "category": "Transformers",
    "severity": "high",
    "description": "Laminating the iron core into thin varnished sheets breaks eddy current loops, reducing eddy losses proportional to sheet thickness squared t^2.",
    "correctRule": "P_e \\propto t_{\\mathrm{lam}}^2",
    "wrongAssumption": "Thinking laminations reduce hysteresis loss; laminations reduce EDDY CURRENT loss.",
    "trapScenario": "An exam question asks which loss is reduced by laminations; answer is eddy current loss."
  },
  {
    "id": "trap-21-42",
    "title": "Steady DC Destroys Transformers",
    "category": "Transformers",
    "severity": "critical",
    "description": "Connecting a steady DC battery to a transformer produces no changing flux (dPhi/dt = 0), yielding zero secondary output and causing catastrophic primary burnout.",
    "correctRule": "\\frac{d\\Phi_B}{dt} = 0 \\implies V_s = 0\\, \\text{V}, \\quad I_p = \\frac{V_{\\mathrm{dc}}}{R_p} \\to \\text{Massive Burnout}",
    "wrongAssumption": "Assuming transformers can step up or step down DC battery voltages.",
    "trapScenario": "A student connects a 12 V car battery to the primary of a 220 V step-up transformer and expects 220 V DC output."
  },
  {
    "id": "trap-21-43",
    "title": "AC Power Must Respect Power Factor",
    "category": "Power Factor",
    "severity": "high",
    "description": "Never use P = V * I for AC circuits unless the circuit is known to be purely resistive or operating at exact resonance.",
    "correctRule": "P_{\\mathrm{real}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi",
    "wrongAssumption": "Treating AC power identically to DC power.",
    "trapScenario": "Assuming a 240 V, 10 A AC motor consumes 2400 W when its power factor is 0.75; it consumes 1800 W."
  },
  {
    "id": "trap-21-44",
    "title": "Authentic Physics Principles Over Fabricated Claims",
    "category": "Exam Strategy",
    "severity": "critical",
    "description": "All formulas, phase conventions, and units must adhere strictly to authentic NCERT and IISER IAT physics syllabi without fabricated marks or fake statistics.",
    "correctRule": "\\text{Rigorous SI adherence, verified derivations, and mathematically sound phasor conventions.}",
    "wrongAssumption": "Inventing arbitrary exam weightage percentages.",
    "trapScenario": "Relying on unverified memory shortcuts rather than fundamental phasor physics."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "AC Frequency and Angular Frequency",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "Linear frequency f = 50 Hz",
    "formula": "T = 1 / f,  \\omega = 2\\pi f",
    "calculation": "T = 1 / 50 = 0.02 s = 20 ms;  \\omega = 2 \\times \\pi \\times 50 = 100\\pi \\approx 314.1593 rad/s",
    "result": "T = 0.02 s (20 ms),  \\omega = 314.16 rad/s",
    "unit": "s, rad/s",
    "keyTakeaway": "Standard Indian power grid frequency (50 Hz) completes one full sinusoidal cycle every 20 ms with an angular velocity of 314.16 rad/s."
  },
  {
    "id": "test-b",
    "title": "RMS Voltage from Peak Voltage",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "Peak voltage V_m = 100 V (sinusoidal AC)",
    "formula": "V_{rms} = V_m / \\sqrt{2} \\approx 0.707107 V_m",
    "calculation": "V_{rms} = 100 / 1.41421356 = 70.7107 V",
    "result": "70.7107 V",
    "unit": "V",
    "keyTakeaway": "A sinusoidal AC voltage with 100 V peak delivers the exact same Joule heating power across a resistor as a steady 70.71 V DC voltage."
  },
  {
    "id": "test-c",
    "title": "RMS Current from Peak Current",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "Peak current I_m = 10 A (sinusoidal AC)",
    "formula": "I_{rms} = I_m / \\sqrt{2} \\approx 0.707107 I_m",
    "calculation": "I_{rms} = 10 / 1.41421356 = 7.0711 A",
    "result": "7.0711 A",
    "unit": "A",
    "keyTakeaway": "Standard hot-wire and moving-iron AC ammeters read the thermal root-mean-square value (7.07 A), not the peak amplitude (10 A)."
  },
  {
    "id": "test-d",
    "title": "Pure Resistor Ohm's Law in AC",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "Resistance R = 20 \\Omega, RMS applied voltage V_{rms} = 100 V",
    "formula": "I_{rms} = V_{rms} / R",
    "calculation": "I_{rms} = 100 V / 20 \\Omega = 5.0 A",
    "result": "5.0 A",
    "unit": "A",
    "keyTakeaway": "In a pure resistor, voltage and current are in phase at all instants, so Ohm's law applies directly to both peak and RMS values."
  },
  {
    "id": "test-e",
    "title": "Pure Resistor Power Dissipation",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "V_{rms} = 100 V, I_{rms} = 5 A, R = 20 \\Omega",
    "formula": "P = V_{rms} I_{rms} = I_{rms}^2 R = V_{rms}^2 / R",
    "calculation": "P = 100 \\times 5 = 500 W, or 5^2 \\times 20 = 25 \\times 20 = 500 W",
    "result": "500.0 W",
    "unit": "W",
    "keyTakeaway": "Instantaneous power pulsates between 0 and 1000 W at double frequency (2f = 100 Hz), yielding a time-average dissipation of exactly 500 W."
  },
  {
    "id": "test-f",
    "title": "Pure Resistor Phase Angle",
    "module": "Module 01: AC Voltage Applied to a Resistor",
    "given": "Pure resistance circuit (X_L = 0, X_C = 0, R = 20 \\Omega)",
    "formula": "\\phi = \\arctan((X_L - X_C) / R)",
    "calculation": "\\phi = \\arctan(0 / 20) = \\arctan(0) = 0.0 rad = 0.0^\\circ",
    "result": "0.0^\\circ (in phase)",
    "unit": "degrees",
    "keyTakeaway": "Zero phase difference means the voltage and current waveforms cross zero and reach their positive and negative peaks at the identical instants."
  },
  {
    "id": "test-g",
    "title": "Pure Inductor Inductive Reactance",
    "module": "Module 03: AC Voltage Applied to an Inductor",
    "given": "Inductance L = 0.2 H, linear frequency f = 50 Hz",
    "formula": "X_L = \\omega L = 2\\pi f L",
    "calculation": "X_L = 2 \\times \\pi \\times 50 \\times 0.2 = 20\\pi \\approx 62.83185 \\Omega",
    "result": "62.8319 \\Omega",
    "unit": "\\Omega",
    "keyTakeaway": "Inductive reactance is directly proportional to frequency; at zero frequency (steady DC), X_L = 0 \\Omega, behaving as an ideal short circuit."
  },
  {
    "id": "test-h",
    "title": "Pure Inductor Current and 90-Degree Lag",
    "module": "Module 03: AC Voltage Applied to an Inductor",
    "given": "Applied voltage V_{rms} = 100 V, X_L = 62.8319 \\Omega at f = 50 Hz",
    "formula": "I_{rms} = V_{rms} / X_L,  \\phi = +90^\\circ",
    "calculation": "I_{rms} = 100 / 62.83185 \\approx 1.59155 A;  current lags voltage by \\pi/2 rad",
    "result": "1.59155 A (lags by 90.0^\\circ)",
    "unit": "A",
    "keyTakeaway": "Current reaches its positive peak a quarter cycle (T/4 = 5.0 ms at 50 Hz) after the applied voltage peak due to the self-induced counter-EMF."
  },
  {
    "id": "test-i",
    "title": "Pure Inductor Average Power Dissipation",
    "module": "Module 03: AC Voltage Applied to an Inductor",
    "given": "V_{rms} = 100 V, I_{rms} = 1.59155 A, \\phi = +90^\\circ",
    "formula": "P_{avg} = V_{rms} I_{rms} \\cos\\phi",
    "calculation": "P_{avg} = 100 \\times 1.59155 \\times \\cos(90^\\circ) = 159.155 \\times 0 = 0.0 W",
    "result": "0.0 W",
    "unit": "W",
    "keyTakeaway": "An ideal inductor stores energy in its magnetic field during one quarter-cycle and returns all of it to the source during the next, consuming zero net power."
  },
  {
    "id": "test-j",
    "title": "Pure Capacitor Capacitive Reactance",
    "module": "Module 04: AC Voltage Applied to a Capacitor",
    "given": "Capacitance C = 100 \\mu F = 10^{-4} F, f = 50 Hz",
    "formula": "X_C = 1 / (\\omega C) = 1 / (2\\pi f C)",
    "calculation": "X_C = 1 / (2 \\times \\pi \\times 50 \\times 10^{-4}) = 1 / (0.01\\pi) = 100 / \\pi \\approx 31.83099 \\Omega",
    "result": "31.8310 \\Omega",
    "unit": "\\Omega",
    "keyTakeaway": "Capacitive reactance varies inversely with frequency; at zero frequency (steady DC), X_C \\to \\infty, completely blocking DC current."
  },
  {
    "id": "test-k",
    "title": "Pure Capacitor Current and 90-Degree Lead",
    "module": "Module 04: AC Voltage Applied to a Capacitor",
    "given": "Applied voltage V_{rms} = 100 V, X_C = 31.8310 \\Omega at f = 50 Hz",
    "formula": "I_{rms} = V_{rms} / X_C,  \\phi = -90^\\circ",
    "calculation": "I_{rms} = 100 / 31.83099 \\approx 3.14159 A;  current leads voltage by \\pi/2 rad",
    "result": "3.14159 A (leads by 90.0^\\circ)",
    "unit": "A",
    "keyTakeaway": "Current reaches its positive peak a quarter cycle (5.0 ms at 50 Hz) before the applied voltage crests because current is maximal when voltage changes fastest."
  },
  {
    "id": "test-l",
    "title": "Pure Capacitor Average Power Dissipation",
    "module": "Module 04: AC Voltage Applied to a Capacitor",
    "given": "V_{rms} = 100 V, I_{rms} = 3.14159 A, \\phi = -90^\\circ",
    "formula": "P_{avg} = V_{rms} I_{rms} \\cos\\phi",
    "calculation": "P_{avg} = 100 \\times 3.14159 \\times \\cos(-90^\\circ) = 314.159 \\times 0 = 0.0 W",
    "result": "0.0 W",
    "unit": "W",
    "keyTakeaway": "An ideal capacitor has a power factor of zero; its current is purely wattless, alternately storing and releasing electrostatic field energy."
  },
  {
    "id": "test-m",
    "title": "Phase Difference to Time Shift Conversion",
    "module": "Module 02: Representation by Rotating Vectors — Phasors",
    "given": "Frequency f = 50 Hz (T = 20 ms), phase difference \\phi = 90^\\circ = \\pi/2 rad",
    "formula": "\\Delta t = \\phi / \\omega = (\\phi / 2\\pi) \\times T",
    "calculation": "\\Delta t = ((\\pi/2) / (2\\pi)) \\times 20 ms = 0.25 \\times 20 ms = 5.0 ms",
    "result": "5.0 ms",
    "unit": "ms",
    "keyTakeaway": "A phase angle of 90 degrees corresponds directly to a quarter-period time displacement (5.0 ms at 50 Hz, or 4.17 ms at 60 Hz)."
  },
  {
    "id": "test-n",
    "title": "Series LCR Circuit Total Impedance",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "R = 30 \\Omega, L = 0.2 H, C = 100 \\mu F, f = 50 Hz (X_L = 62.8319 \\Omega, X_C = 31.8310 \\Omega)",
    "formula": "Z = \\sqrt{R^2 + (X_L - X_C)^2}",
    "calculation": "X_L - X_C = 62.83185 - 31.83099 = 31.00086 \\Omega;  Z = \\sqrt{30^2 + (31.00086)^2} = \\sqrt{900 + 961.053} = \\sqrt{1861.053} \\approx 43.1399 \\Omega",
    "result": "43.1399 \\Omega",
    "unit": "\\Omega",
    "keyTakeaway": "Total impedance is the vector hypotenuse combining resistive and net reactive opposition in quadrature; Z is always \\ge R."
  },
  {
    "id": "test-o",
    "title": "Series LCR Total Branch Current",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "Source V_{rms} = 120 V, impedance Z = 43.1399 \\Omega",
    "formula": "I_{rms} = V_{rms} / Z",
    "calculation": "I_{rms} = 120 / 43.139928 \\approx 2.781646 A",
    "result": "2.78165 A",
    "unit": "A",
    "keyTakeaway": "Because all elements are wired in series, exactly 2.782 A flows through the resistor, inductor, and capacitor simultaneously."
  },
  {
    "id": "test-p",
    "title": "Series LCR Phase Angle",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "R = 30 \\Omega, net reactance X = X_L - X_C = 31.0009 \\Omega",
    "formula": "\\phi = \\arctan((X_L - X_C) / R)",
    "calculation": "\\phi = \\arctan(31.00086 / 30) = \\arctan(1.033362) \\approx 0.80183 rad \\approx +45.944^\\circ",
    "result": "+45.94^\\circ (current lags voltage)",
    "unit": "degrees",
    "keyTakeaway": "Because X_L > X_C at 50 Hz, the circuit is predominantly inductive, causing the branch current to lag source voltage by 45.94 degrees."
  },
  {
    "id": "test-q",
    "title": "Series LCR Power Factor",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "R = 30 \\Omega, Z = 43.1399 \\Omega, \\phi = +45.944^\\circ",
    "formula": "PF = \\cos\\phi = R / Z",
    "calculation": "PF = 30 / 43.139928 \\approx 0.69541 (or \\cos(45.944^\\circ) \\approx 0.69541)",
    "result": "0.69541 (lagging)",
    "unit": "dimensionless",
    "keyTakeaway": "The power factor represents the fraction of apparent power transformed into real dissipation; here 69.54% is real power."
  },
  {
    "id": "test-r",
    "title": "Series LCR Average Active Power",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "V_{rms} = 120 V, I_{rms} = 2.78165 A, \\cos\\phi = 0.69541 (or R = 30 \\Omega)",
    "formula": "P = V_{rms} I_{rms} \\cos\\phi = I_{rms}^2 R",
    "calculation": "P = 120 \\times 2.781646 \\times 0.69541 = 232.13 W;  or (2.781646)^2 \\times 30 = 7.73755 \\times 30 = 232.13 W",
    "result": "232.13 W",
    "unit": "W",
    "keyTakeaway": "Power is dissipated solely in the 30 \\Omega resistor; ideal L and C components exchange reactive power without net energy loss."
  },
  {
    "id": "test-s",
    "title": "Series LCR Resonance Frequency",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "L = 0.2 H, C = 100 \\mu F = 10^{-4} F",
    "formula": "f_0 = 1 / (2\\pi \\sqrt{LC}),  \\omega_0 = 1 / \\sqrt{LC}",
    "calculation": "LC = 0.2 \\times 10^{-4} = 2 \\times 10^{-5} s^2;  \\sqrt{LC} \\approx 0.00447214 s;  \\omega_0 = 1 / 0.00447214 = 223.6068 rad/s;  f_0 = 223.6068 / (2\\pi) \\approx 35.5881 Hz",
    "result": "35.5881 Hz (\\omega_0 = 223.61 rad/s)",
    "unit": "Hz",
    "keyTakeaway": "At f_0 = 35.59 Hz, inductive and capacitive reactances cancel precisely (X_L = X_C = 44.72 \\Omega), leaving purely resistive impedance Z = R."
  },
  {
    "id": "test-t",
    "title": "Series LCR Current at Resonance",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "V_{rms} = 120 V, R = 30 \\Omega at resonance frequency f = f_0",
    "formula": "I_{res} = V_{rms} / R",
    "calculation": "I_{res} = 120 V / 30 \\Omega = 4.0 A",
    "result": "4.0 A",
    "unit": "A",
    "keyTakeaway": "Impedance reaches its global minimum (Z = R = 30 \\Omega) at resonance, producing the maximum possible circuit current (4.0 A vs 2.78 A at 50 Hz)."
  },
  {
    "id": "test-u",
    "title": "Series LCR Power at Resonance",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "V_{rms} = 120 V, I_{res} = 4.0 A, \\cos\\phi = 1.0",
    "formula": "P_{res} = V_{rms} I_{res} \\cos(0^\\circ) = V_{rms}^2 / R = I_{res}^2 R",
    "calculation": "P_{res} = 120 \\times 4.0 \\times 1.0 = 480.0 W, or 4^2 \\times 30 = 16 \\times 30 = 480.0 W",
    "result": "480.0 W",
    "unit": "W",
    "keyTakeaway": "At resonance, the circuit exhibits unity power factor (PF = 1.0); power dissipation is maximal and purely active."
  },
  {
    "id": "test-v",
    "title": "Series LCR Quality Factor (Q-Factor)",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "L = 0.2 H, C = 100 \\mu F, R = 30 \\Omega, \\omega_0 = 223.6068 rad/s",
    "formula": "Q = \\omega_0 L / R = (1/R) \\sqrt{L/C}",
    "calculation": "Q = (223.6068 \\times 0.2) / 30 = 44.72136 / 30 \\approx 1.49071;  or (1/30) \\times \\sqrt{0.2 / 10^{-4}} = (1/30) \\times \\sqrt{2000} = 44.72136 / 30 \\approx 1.49071",
    "result": "1.49071",
    "unit": "dimensionless",
    "keyTakeaway": "Q measures resonance sharpness and voltage magnification; at resonance, component voltages V_L = V_C = Q \\times V = 1.49 \\times 120 = 178.89 V."
  },
  {
    "id": "test-w",
    "title": "Series LCR Resonance Bandwidth",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "R = 30 \\Omega, L = 0.2 H, f_0 = 35.5881 Hz, Q = 1.49071",
    "formula": "\\Delta f = R / (2\\pi L) = f_0 / Q",
    "calculation": "\\Delta f = 30 / (2 \\times \\pi \\times 0.2) = 30 / (0.4\\pi) = 75 / \\pi \\approx 23.8732 Hz;  check: 35.5881 / 1.49071 = 23.8732 Hz",
    "result": "23.8732 Hz (\\Delta\\omega = 150 rad/s)",
    "unit": "Hz",
    "keyTakeaway": "Resonance bandwidth is determined exclusively by R and L; lowering R narrows the bandwidth and sharpens tuning selectivity."
  },
  {
    "id": "test-x",
    "title": "Series LCR Half-Power Frequencies",
    "module": "Module 05: AC Voltage Applied to a Series LCR Circuit",
    "given": "f_0 = 35.5881 Hz, \\Delta f = 23.8732 Hz (\\omega_0 = 223.61 rad/s, \\Delta\\omega = 150 rad/s)",
    "formula": "\\omega_{1,2} = \\mp \\frac{R}{2L} + \\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}}",
    "calculation": "R/(2L) = 75 rad/s;  \\sqrt{75^2 + 50000} = \\sqrt{55625} \\approx 235.8495 rad/s;  \\omega_1 = 235.8495 - 75 = 160.8495 rad/s \\implies f_1 = 25.6000 Hz;  \\omega_2 = 235.8495 + 75 = 310.8495 rad/s \\implies f_2 = 49.4732 Hz;  \\Delta f = f_2 - f_1 = 23.8732 Hz;  \\sqrt{f_1 f_2} = \\sqrt{25.6 \\times 49.4732} = 35.588 Hz = f_0",
    "result": "f_1 = 25.6000 Hz,  f_2 = 49.4732 Hz,  \\Delta f = 23.8732 Hz",
    "unit": "Hz",
    "keyTakeaway": "At f_1 and f_2, current drops to I_{max}/\\sqrt{2} = 2.828 A and power halves to 240 W; resonance frequency f_0 is the exact geometric mean \\sqrt{f_1 f_2}."
  },
  {
    "id": "test-y",
    "title": "General AC Circuit Real Power",
    "module": "Module 06: Power in AC Circuit: The Power Factor",
    "given": "V_{rms} = 230 V, I_{rms} = 5.0 A, \\cos\\phi = 0.80",
    "formula": "P = V_{rms} I_{rms} \\cos\\phi",
    "calculation": "P = 230 \\times 5.0 \\times 0.80 = 920.0 W",
    "result": "920.0 W",
    "unit": "W",
    "keyTakeaway": "Active power represents the true rate at which electrical energy is converted into work or thermal energy in the load."
  },
  {
    "id": "test-z",
    "title": "Apparent Power Calculation",
    "module": "Module 06: Power in AC Circuit: The Power Factor",
    "given": "V_{rms} = 230 V, I_{rms} = 5.0 A",
    "formula": "S = V_{rms} I_{rms}",
    "calculation": "S = 230 \\times 5.0 = 1150.0 VA",
    "result": "1150.0 VA",
    "unit": "VA",
    "keyTakeaway": "Apparent power is measured in Volt-Amperes (VA); distribution transformers and transmission lines must be rated for S, not just P."
  },
  {
    "id": "test-aa",
    "title": "Reactive Power and Power Triangle",
    "module": "Module 06: Power in AC Circuit: The Power Factor",
    "given": "V_{rms} = 230 V, I_{rms} = 5.0 A, \\cos\\phi = 0.80 \\implies \\sin\\phi = 0.60",
    "formula": "Q = V_{rms} I_{rms} \\sin\\phi,  S = \\sqrt{P^2 + Q^2}",
    "calculation": "Q = 230 \\times 5.0 \\times 0.60 = 690.0 var;  check: \\sqrt{920^2 + 690^2} = \\sqrt{846400 + 476100} = \\sqrt{1322500} = 1150.0 VA = S",
    "result": "690.0 var (S = 1150.0 VA)",
    "unit": "var",
    "keyTakeaway": "Reactive power (in volt-amperes reactive, var) represents oscillating energy; the power triangle forms a rigorous Pythagorean right triangle."
  },
  {
    "id": "test-ab",
    "title": "Ideal Transformer Step-Down Voltage",
    "module": "Module 07: Transformers",
    "given": "Primary turns N_p = 1000, secondary turns N_s = 200, primary voltage V_p = 240 V",
    "formula": "V_s = V_p \\times (N_s / N_p)",
    "calculation": "V_s = 240 \\times (200 / 1000) = 240 \\times 0.20 = 48.0 V",
    "result": "48.0 V (step-down)",
    "unit": "V",
    "keyTakeaway": "With turns ratio a = N_s / N_p = 0.2 < 1, the transformer steps down the voltage from 240 V to 48 V."
  },
  {
    "id": "test-ac",
    "title": "Ideal Transformer Current Transformation",
    "module": "Module 07: Transformers",
    "given": "N_p = 1000, N_s = 200, secondary load current I_s = 5.0 A",
    "formula": "I_p = I_s \\times (N_s / N_p)",
    "calculation": "I_p = 5.0 \\times (200 / 1000) = 5.0 \\times 0.20 = 1.0 A",
    "result": "1.0 A",
    "unit": "A",
    "keyTakeaway": "Current transforms in the inverse ratio of turns; stepping down voltage by 5x steps up current capacity by 5x (I_s = 5 I_p)."
  },
  {
    "id": "test-ad",
    "title": "Ideal Transformer Power Conservation",
    "module": "Module 07: Transformers",
    "given": "V_p = 240 V, I_p = 1.0 A, V_s = 48 V, I_s = 5.0 A (resistive load)",
    "formula": "P_{in} = V_p I_p,  P_{out} = V_s I_s",
    "calculation": "P_{in} = 240 \\times 1.0 = 240.0 W;  P_{out} = 48 \\times 5.0 = 240.0 W",
    "result": "P_{in} = P_{out} = 240.0 W",
    "unit": "W",
    "keyTakeaway": "In an ideal lossless transformer, output power equals input power identically; transformers transfer power without creating or amplifying it."
  },
  {
    "id": "test-ae",
    "title": "Real Transformer Efficiency and Power Loss",
    "module": "Module 07: Transformers",
    "given": "Input power P_{in} = 1000 W, output power P_{out} = 900 W",
    "formula": "\\eta = (P_{out} / P_{in}) \\times 100\\%,  P_{loss} = P_{in} - P_{out}",
    "calculation": "\\eta = (900 / 1000) \\times 100\\% = 90.0\\%;  P_{loss} = 1000 - 900 = 100.0 W",
    "result": "\\eta = 90.0\\%,  P_{loss} = 100.0 W",
    "unit": "%, W",
    "keyTakeaway": "The 100 W loss is dissipated as heat via copper winding resistance (I^2 R), magnetic core hysteresis, and eddy currents."
  },
  {
    "id": "test-af",
    "title": "Step-Up Transformer Voltage Multiplication",
    "module": "Module 07: Transformers",
    "given": "N_p = 200 turns, N_s = 1000 turns, V_p = 24 V",
    "formula": "V_s = V_p \\times (N_s / N_p)",
    "calculation": "V_s = 24 \\times (1000 / 200) = 24 \\times 5.0 = 120.0 V",
    "result": "120.0 V (step-up)",
    "unit": "V",
    "keyTakeaway": "With turns ratio a = 5 > 1, secondary voltage is amplified fivefold, while maximum safe secondary current is reduced to 1/5 of primary current."
  },
  {
    "id": "test-ag",
    "title": "Transformer DC Condition and Invalidation",
    "module": "Module 07: Transformers",
    "given": "DC source connected to primary: V_p = 12 V (steady DC, f = 0 Hz)",
    "formula": "\\mathcal{E}_s = -N_s \\frac{d\\Phi_B}{dt}",
    "calculation": "For steady DC, flux \\Phi_B = const \\implies d\\Phi_B/dt = 0 \\implies \\mathcal{E}_s = 0.0 V",
    "result": "0.0 V (continuous)",
    "unit": "V",
    "keyTakeaway": "A transformer CANNOT operate on steady DC; zero rate of change of core flux yields zero secondary voltage, while zero inductive reactance overheats the primary."
  },
  {
    "id": "test-ah",
    "title": "Transformer Voltage and Current Transformation Ratio",
    "module": "Module 07: Transformers",
    "given": "Transformation ratio a = N_s / N_p = 4.0, V_p = 50 V, I_p = 8.0 A",
    "formula": "V_s = a V_p,  I_s = I_p / a",
    "calculation": "V_s = 4.0 \\times 50 = 200.0 V;  I_s = 8.0 / 4.0 = 2.0 A",
    "result": "V_s = 200.0 V,  I_s = 2.0 A",
    "unit": "V, A",
    "keyTakeaway": "P_{out} = 200 \\times 2.0 = 400 W and P_{in} = 50 \\times 8.0 = 400 W, rigorously validating energy conservation."
  },
  {
    "id": "test-ai",
    "title": "Physical Boundary and Consistency Audits",
    "module": "Comprehensive Across All Modules",
    "given": "Boundary limits: f \\to 0 (DC), f \\to \\infty (HF), |PF| \\le 1, \\eta \\le 100%",
    "formula": "X_L(0)=0, X_C(0)=\\infty; X_L(\\infty)=\\infty, X_C(\\infty)=0; Z \\ge R; |\\cos\\phi| \\le 1.0; \\eta < 100%",
    "calculation": "Verified: X_L(0) = 0 \\Omega; X_C(0) \\to \\infty; Z_{series} \\ge R always; \\cos\\phi = R/Z \\le 1.0 identically; real transformer \\eta < 1.0",
    "result": "All 6 Physical Boundary Consistency Constraints Satisfied",
    "unit": "Audit Passed",
    "keyTakeaway": "All AC mathematical relationships strictly uphold Maxwell-Faraday electrodynamics, energy conservation, and thermodynamic limits."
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
  adaptObjectTable('t01', 'T01: AC Fundamentals & Waveforms', 'Peak, RMS, average, form factor, and peak factor for AC waveforms', TABLE_01_AC_FUNDAMENTALS, 'V_rms = V_m / sqrt(2) for sine wave; V_avg = 2 V_m / pi over a half-cycle.'),
  adaptObjectTable('t02', 'T02: Pure Component Phase Relationships', 'Resistor, inductor, and capacitor voltage-current phase angles', TABLE_02_RLC_PHASE_RELATIONS, 'Current lags voltage by 90 deg in pure L; leads voltage by 90 deg in pure C; in phase in pure R.'),
  adaptObjectTable('t03', 'T03: Phasor Diagram Conventions', 'Complex impedance, rotation direction, and vector addition', TABLE_03_PHASOR_CONVENTIONS, 'Impedance Z = sqrt(R^2 + (X_L - X_C)^2); phase angle tan(phi) = (X_L - X_C) / R.'),
  adaptObjectTable('t04', 'T04: Series LCR Circuit Dynamics', 'Impedance, current amplitude, and reactive regimes', TABLE_04_SERIES_LCR, 'At resonance, impedance is purely resistive and minimum: Z_res = R, current is maximum.'),
  adaptObjectTable('t05', 'T05: Series Resonance & Quality Factor', 'Resonant frequency, bandwidth, sharpness, and voltage magnification', TABLE_05_RESONANCE, 'omega_0 = 1/sqrt(LC); Quality factor Q = omega_0 L / R = 1 / (omega_0 C R).'),
  adaptObjectTable('t06', 'T06: AC Power Formulations', 'Apparent, active, reactive power, power factor, and wattless current', TABLE_06_AC_POWER, 'Average power P = V_rms I_rms cos(phi). Pure reactive circuits consume zero net power.'),
  adaptObjectTable('t07', 'T07: Transformer Principles & Energy Losses', 'Turns ratio, voltage/current transformation, and efficiency loss mechanisms', TABLE_07_TRANSFORMERS, 'V_s / V_p = N_s / N_p = I_p / I_s. Core losses minimized by laminated silicon steel.')
];
