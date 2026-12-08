// Chapter 20: Electromagnetic Induction — Formula Vault Data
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

export interface Table01_FaradayHenryItem {
  experimentalSetup: string;
  fluxCondition: string;
  galvanometerResponse: string;
  nearFacePolarity: string;
  physicalRule: string;
}

export interface Table02_MagneticFluxItem {
  fluxCategory: string;
  formula: string;
  conditions: string;
  siUnit: string;
  keyInsight: string;
}

export interface Table03_FaradaysLawItem {
  regime: string;
  formula: string;
  physicalMeaning: string;
  units: string;
}

export interface Table04_LenzsLawItem {
  scenario: string;
  fluxChange: string;
  inducedField: string;
  currentDirection: string;
  energyConservation: string;
}

export interface Table05_MotionalEMFItem {
  configuration: string;
  formula: string;
  conditions: string;
  siUnit: string;
  keyRule: string;
}

export interface Table06_InductanceItem {
  quantity: string;
  formula: string;
  conditions: string;
  siUnit: string;
  keyRule: string;
}

export interface Table07_ACGeneratorItem {
  metric: string;
  formula: string;
  phaseState: string;
  siUnit: string;
  keyRule: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "faraday-henry",
    "number": 1,
    "title": "The Experiments of Faraday and Henry",
    "shortTitle": "Faraday & Henry Experiments",
    "description": "Discovery of electromagnetic induction, relative motion of magnets and coils, mutual induction between primary and secondary circuits, and galvanometer deflection dynamics.",
    "cardCount": 10
  },
  {
    "id": "magnetic-flux",
    "number": 2,
    "title": "Magnetic Flux",
    "shortTitle": "Magnetic Flux",
    "description": "Definition of magnetic flux Phi_B = int B.dA = BA cos(theta), oriented area vector, surface orientation conventions, flux linkage Lambda = N*Phi_B, and flux variation through B, A, or theta.",
    "cardCount": 12
  },
  {
    "id": "faraday-law",
    "number": 3,
    "title": "Faraday's Law of Induction",
    "shortTitle": "Faraday's Law",
    "description": "Induced electromotive force E = -dLambda/dt = -N(dPhi/dt), average vs instantaneous EMF, total induced charge Delta q = Delta Lambda / R, and non-conservative induced electric fields oint E.dl = -dPhi/dt.",
    "cardCount": 14
  },
  {
    "id": "lenz-law",
    "number": 4,
    "title": "Lenz's Law and Conservation of Energy",
    "shortTitle": "Lenz's Law & Energy",
    "description": "Direction of induced current opposing flux change, polarity of approaching vs receding poles, mechanical power vs Joule dissipation P_mech = F*v = I^2*R, and eddy currents with magnetic damping.",
    "cardCount": 12
  },
  {
    "id": "motional-emf",
    "number": 5,
    "title": "Motional Electromotive Force",
    "shortTitle": "Motional EMF",
    "description": "Lorentz force origin F_B = q(v x B), sliding rod on parallel rails |E| = B*l*v, induced current, retarding magnetic drag F_drag = B^2*l^2*v/R, power balance, and rotating conducting rod E = 1/2 B*omega*l^2.",
    "cardCount": 12
  },
  {
    "id": "inductance",
    "number": 6,
    "title": "Inductance",
    "shortTitle": "Self & Mutual Inductance",
    "description": "Self-inductance Lambda = L*I, back EMF E_L = -L(dI/dt), long solenoid L = mu_0*N^2*A/l, mutual inductance M_12 = M_21, coupling coefficient k = M/sqrt(L1*L2), stored energy U = 1/2 L*I^2, and energy density u_B = B^2/(2*mu_0).",
    "cardCount": 14
  },
  {
    "id": "ac-generator",
    "number": 7,
    "title": "AC Generator",
    "shortTitle": "AC Generator",
    "description": "Armature coil rotating in magnetic field, slip rings and carbon brushes, sinusoidal flux Lambda(t) = NBA cos(omega*t), sinusoidal EMF E(t) = NBA*omega*sin(omega*t), peak EMF E_max = NBA*omega, quarter-cycle phase shift, RMS EMF, and frequency.",
    "cardCount": 12
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f20_emi_fundamental_principle",
    "name": "Electromagnetic Induction Fundamental Principle",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Experimental Discovery",
    "type": "core",
    "latex": "\\mathcal{E} = -\\frac{d\\Lambda}{dt} \\quad \\text{where } \\Lambda = N\\Phi_B",
    "description": "Electromagnetic induction is the phenomenon of generating an electromotive force (EMF) in a circuit whenever the magnetic flux linkage through the circuit changes with time.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced electromotive force",
        "unit": "\\text{V (Volts) or Wb/s}"
      },
      {
        "symbol": "\\Lambda",
        "meaning": "Total magnetic flux linkage",
        "unit": "\\text{Wb-turn or Wb}"
      },
      {
        "symbol": "t",
        "meaning": "Time elapsed",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Universally valid for all changing magnetic configurations",
      "Circuit can be open (EMF exists without current) or closed (drives current)"
    ],
    "signConvention": "The negative sign expresses Lenz's law with consistent right-handed loop orientation.",
    "whenToUse": "Explaining the foundational discovery of Faraday and Henry linking changing magnetism to electricity.",
    "examInsight": "IISER Trap: An induced EMF results from CHANGING magnetic flux linkage, not from merely having a strong static magnetic field nearby!",
    "relatedIds": [
      "f20_faraday_law_general",
      "f20_flux_linkage_definition",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_magnet_approaching_coil",
    "name": "Bar Magnet Approaching Closed Conducting Coil",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Magnet-Coil Experiments",
    "type": "rule",
    "latex": "\\frac{d\\Phi_B}{dt} > 0 \\implies \\mathcal{E}_{\\text{ind}} \\ne 0 \\implies I_{\\text{ind}} = \\frac{\\mathcal{E}}{R} \\quad (\\text{Deflection in Galvanometer})",
    "description": "When the North pole of a magnet approaches a coil, magnetic flux increases through the coil, inducing a transient current that makes the near face act as a North pole, resisting the approach.",
    "variables": [
      {
        "symbol": "I_{\\text{ind}}",
        "meaning": "Induced electric current in closed coil",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Total circuit resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux through single turn",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Closed circuit with finite resistance R",
      "Transient deflection lasts strictly during relative motion"
    ],
    "signConvention": "Viewed from the magnet side, approaching North pole produces counterclockwise (anticlockwise) current.",
    "whenToUse": "Determining galvanometer deflection and near-face magnetic polarity when a magnet moves toward a coil.",
    "examInsight": "If the magnet moves faster, the rate of flux change dΦ/dt is larger, producing a larger galvanometer deflection.",
    "relatedIds": [
      "f20_magnet_receding_coil",
      "f20_stationary_magnet_zero_emf"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f20_magnet_receding_coil",
    "name": "Bar Magnet Receding from Closed Conducting Coil",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Magnet-Coil Experiments",
    "type": "rule",
    "latex": "\\frac{d\\Phi_B}{dt} < 0 \\implies \\text{Galvanometer Deflection Reverses Polarity}",
    "description": "When the North pole of a magnet is withdrawn from a coil, magnetic flux decreases, inducing a current that makes the near face act as a South pole to attract and oppose withdrawal.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced electromotive force",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux linkage",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Withdrawing magnet along coil axis",
      "Closed conducting loop"
    ],
    "signConvention": "Viewed from the magnet side, receding North pole produces clockwise current.",
    "whenToUse": "Predicting reversal of galvanometer deflection upon changing motion direction.",
    "examInsight": "Reversing the direction of motion strictly reverses the polarity of the induced EMF and galvanometer needle deflection.",
    "relatedIds": [
      "f20_magnet_approaching_coil",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_stationary_magnet_zero_emf",
    "name": "Stationary Magnet Relative to Coil (Zero Induced EMF)",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Magnet-Coil Experiments",
    "type": "rule",
    "latex": "\\vec{v}_{\\text{rel}} = 0 \\implies \\frac{d\\Lambda}{dt} = 0 \\implies \\mathcal{E} = 0, \\quad I = 0",
    "description": "Even in an extremely strong magnetic field, if there is no relative motion and no time variation of magnetic field, flux linkage is constant and induced EMF is identically zero.",
    "variables": [
      {
        "symbol": "\\vec{v}_{\\text{rel}}",
        "meaning": "Relative velocity between magnet and coil",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Time-invariant magnetic field and rigid stationary circuit"
    ],
    "signConvention": "Galvanometer pointer remains at zero center position.",
    "whenToUse": "Addressing questions where a strong magnet is placed at rest inside or near a coil.",
    "examInsight": "Guaranteed IISER Question: A 10 Tesla magnet sits motionless inside a 1000-turn coil. The induced current is strictly ZERO!",
    "relatedIds": [
      "f20_magnet_approaching_coil",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_pole_reversal_effect",
    "name": "Reversing Magnetic Pole in Induction Experiment",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Magnet-Coil Experiments",
    "type": "rule",
    "latex": "\\text{South Pole Approach} \\equiv -(\\text{North Pole Approach}) \\implies I_{\\text{ind}} \\text{ Reverses}",
    "description": "Approaching a coil with a South pole decreases the algebraic flux along the North normal, inducing a clockwise current (near face South pole), opposite to an approaching North pole.",
    "variables": [
      {
        "symbol": "I_{\\text{ind}}",
        "meaning": "Induced current direction",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Coaxial motion of magnetic pole toward or away from coil"
    ],
    "signConvention": "Approaching South pole: near face becomes South (clockwise current from magnet viewpoint).",
    "whenToUse": "Tracing current direction under pole inversion in electromagnetic induction experiments.",
    "examInsight": "Two reversals cancel out: receding South pole produces the SAME direction of induced current as an approaching North pole!",
    "relatedIds": [
      "f20_magnet_approaching_coil",
      "f20_magnet_receding_coil"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_speed_dependence_emf",
    "name": "Dependence of Induced EMF on Relative Speed",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Experimental Discovery",
    "type": "equation",
    "latex": "|\\mathcal{E}| = \\left| \\frac{d\\Lambda}{dt} \\right| = \\left| \\frac{d\\Lambda}{dx} \\frac{dx}{dt} \\right| = \\left| \\frac{d\\Lambda}{dx} \\right| v_{\\text{rel}}",
    "description": "The magnitude of induced EMF is directly proportional to the relative speed of the magnet along the spatial gradient of flux linkage.",
    "variables": [
      {
        "symbol": "|\\mathcal{E}|",
        "meaning": "Induced EMF magnitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "v_{\\text{rel}}",
        "meaning": "Relative speed between magnet and coil",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "d\\Lambda/dx",
        "meaning": "Spatial gradient of flux linkage",
        "unit": "\\text{Wb/m}"
      }
    ],
    "validity": [
      "Rigid magnet moving along axis of fixed coil"
    ],
    "signConvention": "Faster movement yields greater instantaneous peak deflection.",
    "whenToUse": "Analyzing the effect of magnet velocity on galvanometer deflection and induced charge.",
    "examInsight": "Total induced charge q = ΔΛ / R is INDEPENDENT of speed! But peak induced EMF and peak current are directly proportional to speed v.",
    "relatedIds": [
      "f20_total_induced_charge",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_moving_coil_equivalence",
    "name": "Equivalence of Moving Coil Relative to Stationary Magnet",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Experimental Discovery",
    "type": "rule",
    "latex": "\\mathcal{E}(\\text{moving magnet, fixed coil}) = \\mathcal{E}(\\text{fixed magnet, moving coil})",
    "description": "Electromagnetic induction depends only on relative motion between the magnetic field and the conducting loop. The physical cause is changing flux linkage in both frames.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced electromotive force",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Non-relativistic relative velocities (v << c)"
    ],
    "signConvention": "In magnet frame: motional EMF (Lorentz force). In coil frame: induced electric field (Faraday-Maxwell). Both yield identical EMF!",
    "whenToUse": "Relativity of induction between laboratory frame and conductor frame.",
    "examInsight": "Einstein's 1905 special relativity paper began precisely with this asymmetry in Maxwell-Lorentz electrodynamics!",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_induced_electric_field_circulation"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f20_switching_primary_current_on",
    "name": "Henry's Two-Coil Experiment: Current Switch-On",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Two-Coil Induction",
    "type": "rule",
    "latex": "\\frac{dI_1}{dt} > 0 \\implies \\frac{d\\Phi_{21}}{dt} > 0 \\implies \\mathcal{E}_2 = -M\\frac{dI_1}{dt} \\quad (\\text{Transient Kick})",
    "description": "When the switch in a primary circuit is closed, primary current surges from 0 to steady state, producing a transient magnetic flux increase that induces a momentary current kick in the adjacent secondary coil.",
    "variables": [
      {
        "symbol": "I_1",
        "meaning": "Current in primary coil",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\mathcal{E}_2",
        "meaning": "Transient EMF in secondary coil",
        "unit": "\\text{V}"
      },
      {
        "symbol": "M",
        "meaning": "Mutual inductance between coils",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Transient duration during circuit closing (fractions of a millisecond to milliseconds)"
    ],
    "signConvention": "Secondary current is induced in the direction opposing the primary current's magnetic field growth.",
    "whenToUse": "Explaining mutual induction without any moving parts.",
    "examInsight": "No physical motion is required for electromagnetic induction! A time-varying current in one coil induces an EMF in a neighboring coil.",
    "relatedIds": [
      "f20_steady_primary_current_zero_emf",
      "f20_switching_primary_current_off",
      "f20_mutual_induced_emf_def"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_steady_primary_current_zero_emf",
    "name": "Steady Primary Current in Two-Coil Experiment (Zero Secondary EMF)",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Two-Coil Induction",
    "type": "rule",
    "latex": "I_1 = \\text{constant} \\implies \\frac{dI_1}{dt} = 0 \\implies \\frac{d\\Phi_{21}}{dt} = 0 \\implies \\mathcal{E}_2 = 0",
    "description": "Once the primary current reaches a steady DC value, the magnetic field is constant in time; hence secondary flux linkage does not change and secondary EMF vanishes.",
    "variables": [
      {
        "symbol": "I_1",
        "meaning": "Steady primary current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\mathcal{E}_2",
        "meaning": "Secondary induced EMF",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Steady DC current state with stationary coils"
    ],
    "signConvention": "Secondary galvanometer needle returns to and rests at zero.",
    "whenToUse": "Analyzing DC transformer behavior (transformers cannot operate on steady DC).",
    "examInsight": "A transformer requires AC because steady DC produces zero time derivative of flux, yielding zero secondary output!",
    "relatedIds": [
      "f20_switching_primary_current_on",
      "f20_switching_primary_current_off"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_switching_primary_current_off",
    "name": "Henry's Two-Coil Experiment: Current Switch-Off",
    "module": "faraday-henry",
    "moduleId": 1,
    "category": "Two-Coil Induction",
    "type": "rule",
    "latex": "\\frac{dI_1}{dt} < 0 \\implies \\frac{d\\Phi_{21}}{dt} < 0 \\implies \\mathcal{E}_2 \\text{ Deflects in Opposite Direction}",
    "description": "When the primary switch is opened, the collapse of primary current causes secondary flux to rapidly drop to zero, inducing a momentary EMF in the opposite direction to that during switch-on.",
    "variables": [
      {
        "symbol": "dI_1/dt",
        "meaning": "Rate of collapse of primary current",
        "unit": "\\text{A/s}"
      },
      {
        "symbol": "\\mathcal{E}_2",
        "meaning": "Induced secondary EMF",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Opening primary circuit"
    ],
    "signConvention": "The induced current attempts to maintain the collapsing magnetic field (same direction as primary).",
    "whenToUse": "Analyzing switch break transients and spark generation in inductive circuits.",
    "examInsight": "Because circuit break is typically faster than circuit make, switch-off often produces a sharper, higher-voltage spike than switch-on!",
    "relatedIds": [
      "f20_switching_primary_current_on",
      "f20_steady_primary_current_zero_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_magnetic_flux_planar_uniform",
    "name": "Magnetic Flux Through Planar Surface in Uniform Field",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "core",
    "latex": "\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta",
    "description": "Scalar product of uniform magnetic flux density vector B and oriented area vector A, where θ is the angle between B and the surface unit normal vector n̂.",
    "variables": [
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux",
        "unit": "\\text{Wb (Weber) or T}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "A",
        "meaning": "Surface area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between field vector B and surface unit normal n̂",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Uniform magnetic field B over flat planar surface of area A",
      "Normal orientation chosen by right-hand rule around boundary contour"
    ],
    "signConvention": "Positive when B has a component along n̂; negative when opposing n̂.",
    "whenToUse": "Calculate magnetic flux passing through loops, coils, or planar boundaries.",
    "examInsight": "IAT TRAP ALERT: The angle θ in BA cos θ is with the NORMAL to the loop plane! If the question states 'field makes 30° with the plane of the coil', then θ = 90° - 30° = 60°!",
    "relatedIds": [
      "f20_area_vector_definition",
      "f20_general_flux_surface_integral",
      "f20_flux_linkage_definition"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_area_vector_definition",
    "name": "Oriented Area Vector Definition",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "equation",
    "latex": "\\vec{A} = A \\,\\hat{n}",
    "description": "The vector representation of a planar surface whose magnitude equals surface area A and whose direction is perpendicular to the surface along unit normal n̂.",
    "variables": [
      {
        "symbol": "\\vec{A}",
        "meaning": "Area vector",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "A",
        "meaning": "Scalar surface area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward or chosen unit normal vector",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Planar surfaces",
      "Orientation for open loops follows right-hand grip rule around designated positive current sense"
    ],
    "signConvention": "Fingers curl along positive circuit circulation, thumb points along n̂.",
    "whenToUse": "Converting scalar geometric area into vector form for dot products with magnetic field.",
    "examInsight": "For an open loop, you are free to choose either normal direction, but once chosen, the positive direction of induced EMF is fixed by the right-hand rule!",
    "relatedIds": [
      "f20_magnetic_flux_planar_uniform"
    ],
    "dimensions": "[M^0 L^2 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_general_flux_surface_integral",
    "name": "General Magnetic Flux Surface Integral",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "core",
    "latex": "\\Phi_B = \\iint_S \\vec{B} \\cdot d\\vec{A} = \\iint_S B_n \\, dA",
    "description": "General definition of magnetic flux across an arbitrary curved or non-uniform surface S immersed in an inhomogeneous magnetic field B.",
    "variables": [
      {
        "symbol": "\\Phi_B",
        "meaning": "Total magnetic flux across surface S",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Local magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Vector differential area element (dA n̂)",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "B_n",
        "meaning": "Normal component of magnetic field (B · n̂)",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Any smooth oriented open or closed surface S and non-uniform B(x,y,z)"
    ],
    "signConvention": "Consistent orientation across connected surface elements.",
    "whenToUse": "Integrating flux in non-uniform fields or over curved surfaces (cylindrical or hemispherical boundaries).",
    "examInsight": "Units equivalence: 1 Wb = 1 T·m² = 1 V·s = 1 J/A = 10⁸ Maxwell.",
    "relatedIds": [
      "f20_magnetic_flux_planar_uniform",
      "f20_gauss_law_magnetism_flux"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_maximum_positive_flux",
    "name": "Maximum Positive Magnetic Flux (Normal Alignment)",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Orientation & Extremes",
    "type": "equation",
    "latex": "\\theta = 0^\\circ \\implies \\Phi_{B, \\max} = +B A",
    "description": "Magnetic flux reaches its maximum positive value when the magnetic field B is perpendicular to the surface plane, meaning B is parallel to the surface normal n̂.",
    "variables": [
      {
        "symbol": "\\Phi_{B, \\max}",
        "meaning": "Maximum positive magnetic flux",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "A",
        "meaning": "Surface area",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Coil plane strictly perpendicular to B field lines"
    ],
    "signConvention": "Maximum number of field lines pierce the surface in the forward direction.",
    "whenToUse": "Identifying orientation of peak flux linkage in AC generators and rotating coils.",
    "examInsight": "At the instant of maximum flux in an AC generator, the rate of change of flux dΦ/dt is ZERO, so induced EMF is ZERO!",
    "relatedIds": [
      "f20_zero_magnetic_flux",
      "f20_maximum_negative_flux"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_zero_magnetic_flux",
    "name": "Zero Magnetic Flux Condition (Field in Plane of Surface)",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Orientation & Extremes",
    "type": "equation",
    "latex": "\\theta = 90^\\circ \\implies \\cos 90^\\circ = 0 \\implies \\Phi_B = 0 \\quad (\\text{with } B \\ne 0)",
    "description": "When the magnetic field lies entirely within the plane of the loop, it is perpendicular to the surface normal vector, resulting in zero magnetic flux threading the surface.",
    "variables": [
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between B and normal vector",
        "unit": "90^\\circ"
      }
    ],
    "validity": [
      "Field parallel to the plane of the coil"
    ],
    "signConvention": "No field lines pierce across the surface boundary.",
    "whenToUse": "Analyzing zero-flux orientations in rotating generators or perpendicular field geometries.",
    "examInsight": "CRITICAL TRAP: Zero flux does NOT mean zero magnetic field! When a coil plane is parallel to B = 2 T, flux is 0 Wb, but the field is intensely present.",
    "relatedIds": [
      "f20_maximum_positive_flux",
      "f20_maximum_negative_flux"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_maximum_negative_flux",
    "name": "Maximum Negative Magnetic Flux (Antiparallel Alignment)",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Orientation & Extremes",
    "type": "equation",
    "latex": "\\theta = 180^\\circ \\implies \\cos 180^\\circ = -1 \\implies \\Phi_B = -B A",
    "description": "When the magnetic field B is directed opposite to the chosen unit normal vector n̂, magnetic flux attains its maximum negative value -BA.",
    "variables": [
      {
        "symbol": "\\Phi_B",
        "meaning": "Negative magnetic flux",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "B antiparallel to chosen area normal"
    ],
    "signConvention": "A negative flux signifies field lines piercing against the chosen normal vector.",
    "whenToUse": "Evaluating flux change when a coil is flipped by 180° in a magnetic field: ΔΦ = (-BA) - (+BA) = -2BA.",
    "examInsight": "Flipping a coil by 180° creates a flux change of ΔΦ = 2BA, doubling the induced charge compared to a 90° rotation!",
    "relatedIds": [
      "f20_maximum_positive_flux",
      "f20_zero_magnetic_flux"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_flux_linkage_definition",
    "name": "Magnetic Flux Linkage for N Identical Turns",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Flux Linkage",
    "type": "core",
    "latex": "\\Lambda = N \\Phi_B = N B A \\cos\\theta",
    "description": "Total magnetic flux linkage of a tightly wound coil of N turns, where each individual turn encloses identical magnetic flux Φ_B.",
    "variables": [
      {
        "symbol": "\\Lambda",
        "meaning": "Magnetic flux linkage",
        "unit": "\\text{Wb-turn or Wb}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns in coil",
        "unit": "\\text{dimensionless integer}"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux per single turn",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "All N turns closely packed so each encloses identical flux Φ_B"
    ],
    "signConvention": "Turns N is a positive scalar integer. Dimensionally, [Λ] = [Φ_B] = M L² T⁻² I⁻¹.",
    "whenToUse": "Calculating total flux linked with multi-turn coils, solenoids, transformers, and AC generators.",
    "examInsight": "NEVER DOUBLE-COUNT TURNS: In Faraday's law, write E = -dΛ/dt = -N(dΦ/dt). If you already computed flux linkage Λ, do not multiply by N again!",
    "relatedIds": [
      "f20_general_flux_linkage_sum",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_general_flux_linkage_sum",
    "name": "General Flux Linkage for Non-Uniform or Spread Turns",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Flux Linkage",
    "type": "equation",
    "latex": "\\Lambda = \\sum_{i=1}^N \\Phi_i = \\sum_{i=1}^N \\iint_{S_i} \\vec{B} \\cdot d\\vec{A}_i",
    "description": "General total flux linkage of a coil when individual turns experience differing local magnetic fields or have differing cross-sectional areas.",
    "variables": [
      {
        "symbol": "\\Lambda",
        "meaning": "Total flux linkage",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\Phi_i",
        "meaning": "Magnetic flux threading the i-th individual turn",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Arbitrary coil geometry, distributed windings, and non-uniform magnetic fields"
    ],
    "signConvention": "Algebraic sum taking into account the winding sense of each turn.",
    "whenToUse": "Tapered coils, long solenoids with end-leakage, or real non-ideal transformers.",
    "examInsight": "In a real finite solenoid, turns near the center link more flux than turns near the open ends (where field drops to B/2).",
    "relatedIds": [
      "f20_flux_linkage_definition",
      "f20_solenoid_self_inductance_ideal"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f20_flux_variation_b_field",
    "name": "Rate of Flux Change via Time-Varying Magnetic Field",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Flux Variation",
    "type": "equation",
    "latex": "\\frac{d\\Phi_B}{dt} = A \\cos\\theta \\frac{dB}{dt} \\quad (A, \\theta \\text{ constant})",
    "description": "Time derivative of magnetic flux when a fixed, stationary planar loop of constant area A and orientation θ is exposed to a changing magnetic field dB/dt.",
    "variables": [
      {
        "symbol": "d\\Phi_B/dt",
        "meaning": "Rate of magnetic flux change",
        "unit": "\\text{Wb/s or V}"
      },
      {
        "symbol": "dB/dt",
        "meaning": "Time rate of change of magnetic field",
        "unit": "\\text{T/s}"
      },
      {
        "symbol": "A",
        "meaning": "Loop area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between B and normal",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Stationary loop of rigid unchanging geometry",
      "Spatially uniform B across area A at each instant"
    ],
    "signConvention": "If dB/dt > 0, flux is increasing; if dB/dt < 0, flux is decreasing.",
    "whenToUse": "Solenoid coils with ramping current, AC electromagnets, or pulsed magnetic fields.",
    "examInsight": "Produces an induced non-conservative electric field with non-zero curl: ∇ × E = -∂B/∂t.",
    "relatedIds": [
      "f20_faraday_law_changing_b",
      "f20_flux_variation_area"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_flux_variation_area",
    "name": "Rate of Flux Change via Time-Varying Loop Area",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Flux Variation",
    "type": "equation",
    "latex": "\\frac{d\\Phi_B}{dt} = B \\cos\\theta \\frac{dA}{dt} \\quad (B, \\theta \\text{ constant})",
    "description": "Time derivative of magnetic flux when loop area changes at rate dA/dt in a steady uniform magnetic field (e.g. expanding elastic loop or sliding conductor rod).",
    "variables": [
      {
        "symbol": "dA/dt",
        "meaning": "Rate of change of enclosed circuit area",
        "unit": "\\text{m}^2\\text{/s}"
      },
      {
        "symbol": "B",
        "meaning": "Constant magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Moving or deformable boundary in steady magnetic field"
    ],
    "signConvention": "dA/dt = ℓ v for a straight sliding rod of length ℓ moving with velocity v.",
    "whenToUse": "Sliding conductor rods on rails, collapsing or expanding circular wire loops.",
    "examInsight": "For sliding rod on rails: dΦ/dt = B (dA/dt) = B (ℓ v). This directly derives motional EMF from flux change!",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_flux_variation_b_field"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_flux_variation_orientation",
    "name": "Rate of Flux Change via Rotating Orientation",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Flux Variation",
    "type": "equation",
    "latex": "\\frac{d\\Phi_B}{dt} = -B A \\sin\\theta \\frac{d\\theta}{dt} = -B A \\omega \\sin(\\omega t + \\phi_0)",
    "description": "Time derivative of magnetic flux when a rigid loop of constant area A rotates at angular velocity ω = dθ/dt in a constant uniform magnetic field.",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation speed (dθ/dt)",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "\\theta(t)",
        "meaning": "Time-varying orientation angle (ωt + φ₀)",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Rigid loop rotating in uniform magnetic field",
      "Constant B and constant A"
    ],
    "signConvention": "Negative sign arises from differentiation of cos θ with respect to time.",
    "whenToUse": "The foundational mechanism of all rotating AC generators and alternators.",
    "examInsight": "When θ = 0° (maximum flux), dΦ/dt = 0. When θ = 90° (zero flux), |dΦ/dt| = BAω is MAXIMUM!",
    "relatedIds": [
      "f20_ac_generator_induced_emf",
      "f20_ac_generator_peak_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_gauss_law_magnetism_flux",
    "name": "Closed Surface Magnetic Flux (Gauss's Law for Magnetism)",
    "module": "magnetic-flux",
    "moduleId": 2,
    "category": "Closed Surfaces",
    "type": "theorem",
    "latex": "\\oint_S \\vec{B} \\cdot d\\vec{A} = 0 \\quad (\\text{for any closed Gaussian surface } S)",
    "description": "The net magnetic flux through any closed Gaussian surface is identically zero because magnetic field lines form continuous closed loops without isolated monopole sources or sinks.",
    "variables": [
      {
        "symbol": "\\oint_S",
        "meaning": "Surface integral evaluated over closed boundary",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic flux density",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universally valid for all closed surfaces in classical electrodynamics"
    ],
    "signConvention": "Outward flux strictly balances inward flux.",
    "whenToUse": "Distinguishing the zero net flux of a closed surface from the time-varying flux across an open surface bounded by a circuit loop.",
    "examInsight": "DO NOT CONFUSE: ∮ B·dA = 0 applies ONLY to closed surfaces (like a balloon). In electromagnetic induction, the loop spans an OPEN surface where flux changes with time!",
    "relatedIds": [
      "f20_general_flux_surface_integral",
      "f20_magnetic_flux_planar_uniform"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_faraday_law_general",
    "name": "Faraday's Law of Induction — General Differential Form",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Core Laws",
    "type": "core",
    "latex": "\\mathcal{E} = -\\frac{d\\Lambda}{dt} = -\\frac{d}{dt}\\left( \\iint_S \\vec{B} \\cdot d\\vec{A} \\right)",
    "description": "The induced electromotive force around any closed loop is equal to the negative time rate of change of total magnetic flux linkage threading the loop boundary.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced electromotive force",
        "unit": "\\text{V (Volts) or Wb/s}"
      },
      {
        "symbol": "\\Lambda",
        "meaning": "Total magnetic flux linkage",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Universal Maxwell equation valid for stationary loops in varying fields or moving loops",
      "Consistent choice of loop circulation direction and surface normal n̂"
    ],
    "signConvention": "The minus sign specifies orientation according to Lenz's law.",
    "whenToUse": "The primary governing equation for all induction problems, coils, transformers, and generators.",
    "examInsight": "Remember: 1 Volt = 1 Weber per second (1 V = 1 Wb/s). Dimensional formula: [M L² T⁻³ I⁻¹].",
    "relatedIds": [
      "f20_faraday_law_n_turns",
      "f20_lenz_law_definition",
      "f20_induced_electric_field_circulation"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_faraday_law_n_turns",
    "name": "Faraday's Law for N Identical Stationary Turns",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Core Laws",
    "type": "core",
    "latex": "\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}",
    "description": "When an N-turn tightly wound coil links identical magnetic flux Φ_B through each turn, the total induced EMF is N times the rate of change of flux through a single turn.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Total induced electromotive force",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns in coil",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "d\\Phi_B/dt",
        "meaning": "Time rate of change of magnetic flux per turn",
        "unit": "\\text{Wb/s}"
      }
    ],
    "validity": [
      "N closely wound turns sharing equal flux linkage Φ_B"
    ],
    "signConvention": "EMF across terminals of series-connected turns adds constructively: E_total = N E_turn.",
    "whenToUse": "Coils, solenoids, generator windings, and transformer primary/secondary coils.",
    "examInsight": "If you already use flux linkage Λ = NΦ_B, write E = -dΛ/dt. Do NOT multiply by N twice!",
    "relatedIds": [
      "f20_faraday_law_general",
      "f20_induced_emf_magnitude",
      "f20_average_induced_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_induced_emf_magnitude",
    "name": "Induced EMF Magnitude",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Core Laws",
    "type": "equation",
    "latex": "|\\mathcal{E}| = N \\left| \\frac{d\\Phi_B}{dt} \\right| = \\left| \\frac{d\\Lambda}{dt} \\right|",
    "description": "Scalar magnitude of the induced electromotive force, determined solely by the absolute rate of change of magnetic flux linkage.",
    "variables": [
      {
        "symbol": "|\\mathcal{E}|",
        "meaning": "Induced EMF magnitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N",
        "meaning": "Turn count",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "|d\\Phi_B/dt|",
        "meaning": "Absolute rate of flux change",
        "unit": "\\text{Wb/s}"
      }
    ],
    "validity": [
      "Valid for any physical rate of flux linkage change"
    ],
    "signConvention": "Always non-negative. Use Lenz's law separately to establish direction and polarity.",
    "whenToUse": "Calculate voltmeter readings or current magnitudes without tracking sign conventions.",
    "examInsight": "Voltmeters measure positive potential difference magnitude |E|.",
    "relatedIds": [
      "f20_faraday_law_n_turns",
      "f20_average_induced_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_average_induced_emf",
    "name": "Average Induced EMF over Finite Time Interval",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Finite Variations",
    "type": "core",
    "latex": "\\mathcal{E}_{\\text{avg}} = -N \\frac{\\Delta\\Phi_B}{\\Delta t} = -N \\frac{\\Phi_{B2} - \\Phi_{B1}}{t_2 - t_1}",
    "description": "The average induced electromotive force across a finite time interval Δt when magnetic flux changes from initial value Φ_B1 to final value Φ_B2.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{avg}}",
        "meaning": "Average induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\Delta\\Phi_B",
        "meaning": "Net change in magnetic flux per turn (Φ_B2 - Φ_B1)",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Time interval elapsed (t_2 - t_1)",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Finite time interval Δt > 0",
      "Same orientation used for Φ_B1 and Φ_B2"
    ],
    "signConvention": "If flux increases (ΔΦ > 0), E_avg is negative; if flux decreases (ΔΦ < 0), E_avg is positive.",
    "whenToUse": "Calculate average EMF when field is switched on/off, or coil is rotated or removed from field over time Δt.",
    "examInsight": "IISER Trap: Watch for sign of ΔΦ = Φ_final - Φ_initial! If a coil with Φ = +0.04 Wb is flipped by 180° so Φ = -0.04 Wb, ΔΦ = -0.04 - 0.04 = -0.08 Wb!",
    "relatedIds": [
      "f20_total_induced_charge",
      "f20_faraday_law_n_turns"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_total_induced_charge",
    "name": "Total Induced Charge Flowing in Circuit",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Charge and Current",
    "type": "theorem",
    "latex": "\\Delta q = \\int I \\, dt = \\frac{1}{R} \\int |\\mathcal{E}| \\, dt = \\frac{|\\Delta\\Lambda|}{R} = \\frac{N |\\Delta\\Phi_B|}{R}",
    "description": "Total electric charge passing through any cross-section of a closed circuit of resistance R depends ONLY on total flux change, completely independent of the time taken or speed of motion.",
    "variables": [
      {
        "symbol": "\\Delta q",
        "meaning": "Total induced electric charge transferred",
        "unit": "\\text{C (Coulombs)}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\Delta\\Phi_B",
        "meaning": "Net flux change per turn",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "R",
        "meaning": "Total closed-circuit resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Closed circuit with total resistance R",
      "Negligible self-inductance delay"
    ],
    "signConvention": "Charge magnitude is positive; total coulombs moved by transient current pulse.",
    "whenToUse": "Ballistic galvanometer measurements, finding charge transferred when a coil is pulled out of a field.",
    "examInsight": "TOP IISER FAVORITE: Whether a magnet is pulled out slowly in 10 seconds or yanked out in 0.01 seconds, the total charge Δq transferred through the circuit is IDENTICAL!",
    "relatedIds": [
      "f20_average_induced_emf",
      "f20_speed_dependence_emf"
    ],
    "dimensions": "[M^0 L^0 T^1 I^1]",
    "isHighYield": true
  },
  {
    "id": "f20_faraday_law_changing_b",
    "name": "Induced EMF from Time-Varying Magnetic Field",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Field Induction",
    "type": "equation",
    "latex": "\\mathcal{E} = -N A \\cos\\theta \\frac{dB}{dt}",
    "description": "Electromotive force induced in a stationary N-turn flat coil of fixed area A inclined at angle θ to a changing magnetic field B(t).",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "dB/dt",
        "meaning": "Time rate of change of magnetic field",
        "unit": "\\text{T/s}"
      },
      {
        "symbol": "N",
        "meaning": "Turn count",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "A",
        "meaning": "Coil cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between field and normal",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Fixed stationary coil with constant geometry and orientation"
    ],
    "signConvention": "Opposes increase in B along normal.",
    "whenToUse": "AC transformers, betatrons, induction cooktops, and ramping solenoids.",
    "examInsight": "If B(t) = B₀ sin(ωt), then dB/dt = B₀ω cos(ωt), creating a cosinusoidal induced EMF shifted by 90°.",
    "relatedIds": [
      "f20_flux_variation_b_field",
      "f20_induced_electric_field_circulation"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_faraday_law_changing_area",
    "name": "Induced EMF from Time-Varying Loop Area",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Area Induction",
    "type": "equation",
    "latex": "\\mathcal{E} = -N B \\cos\\theta \\frac{dA}{dt}",
    "description": "Induced electromotive force produced when the physical area of a circuit loop expands or contracts inside a constant magnetic field.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "dA/dt",
        "meaning": "Time rate of area change",
        "unit": "\\text{m}^2\\text{/s}"
      },
      {
        "symbol": "B",
        "meaning": "Constant magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Deformable loop or moving boundary in steady field B"
    ],
    "signConvention": "For a sliding rod on rails: dA/dt = ℓ v, giving |E| = Bℓv.",
    "whenToUse": "Sliding conductor rods, elastic loops collapsing in magnetic field.",
    "examInsight": "For a circular loop of radius r(t) expanding at dr/dt: dA/dt = 2πr (dr/dt), so E = -B (2πr dr/dt).",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_flux_variation_area"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_rotating_loop_induced_emf",
    "name": "Sinusoidal EMF in Rotating Loop (AC Generator Principle)",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Rotating Coils",
    "type": "core",
    "latex": "\\mathcal{E}(t) = N B A \\omega \\sin(\\omega t + \\phi_0) = \\mathcal{E}_{\\max} \\sin(\\omega t + \\phi_0)",
    "description": "Alternating sinusoidal electromotive force induced in an N-turn coil of area A rotating with uniform angular velocity ω in a constant magnetic field B.",
    "variables": [
      {
        "symbol": "\\mathcal{E}(t)",
        "meaning": "Instantaneous induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\mathcal{E}_{\\max}",
        "meaning": "Peak induced EMF (NBAω)",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency of rotation",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\phi_0",
        "meaning": "Initial phase angle",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Uniform rotation at constant angular velocity ω",
      "Uniform magnetic field B"
    ],
    "signConvention": "Derived from E(t) = -d/dt [NBA cos(ωt + φ₀)] = NBAω sin(ωt + φ₀).",
    "whenToUse": "The fundamental mathematical model of AC generators and alternators.",
    "examInsight": "Phase relationship: Magnetic flux follows cos(ωt); induced EMF follows sin(ωt). They are 90° (quarter-cycle) out of phase!",
    "relatedIds": [
      "f20_ac_generator_peak_emf",
      "f20_flux_variation_orientation"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_ac_generator_peak_emf",
    "name": "Peak Induced EMF of AC Generator",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Rotating Coils",
    "type": "core",
    "latex": "\\mathcal{E}_{\\max} = N B A \\omega = 2\\pi N B A f",
    "description": "Maximum (amplitude) of the induced electromotive force generated during a full rotation cycle.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\max}",
        "meaning": "Peak induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N",
        "meaning": "Total turn count",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength",
        "unit": "\\text{T}"
      },
      {
        "symbol": "A",
        "meaning": "Area of each turn",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular speed",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "Linear frequency in Hertz (ω / 2π)",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Single-phase AC generator with 1 pole pair"
    ],
    "signConvention": "Peak value is always positive scalar amplitude.",
    "whenToUse": "Calculate maximum generator voltage, design generator specifications.",
    "examInsight": "Peak EMF scales linearly with N, B, A, and rotation frequency f. Doubling rotation speed DOUBLES peak EMF!",
    "relatedIds": [
      "f20_rotating_loop_induced_emf",
      "f20_ac_generator_rms_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_flux_rate_vs_magnitude",
    "name": "Flux Rate of Change vs Flux Magnitude Distinction",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Conceptual Theorems",
    "type": "theorem",
    "latex": "\\Phi_B = \\text{Large} \\not\\implies \\mathcal{E} = \\text{Large}; \\quad \\Phi_B = 0 \\not\\implies \\mathcal{E} = 0",
    "description": "Induced EMF is determined strictly by the time derivative dΛ/dt, not by the absolute magnitude of magnetic flux linkage.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF (-dΛ/dt)",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Instantaneous flux",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Universal across all electromagnetic systems"
    ],
    "signConvention": "At flux extrema (peaks), dΦ/dt = 0 so E = 0. At flux zero crossings, |dΦ/dt| is maximum so |E| is peak!",
    "whenToUse": "Answering IISER multi-statement conceptual questions about flux and EMF phases.",
    "examInsight": "Classic trap question: 'At the instant flux through a loop is zero, must the induced EMF also be zero?' NO! In an AC generator, EMF is at its MAXIMUM when flux is zero!",
    "relatedIds": [
      "f20_faraday_law_general",
      "f20_rotating_loop_induced_emf"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_open_vs_closed_circuit_induction",
    "name": "Open Circuit vs Closed Circuit Induced Current",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Charge and Current",
    "type": "rule",
    "latex": "\\text{Open Circuit: } \\mathcal{E} \\ne 0, \\, I = 0; \\quad \\text{Closed Circuit: } \\mathcal{E} \\ne 0, \\, I = \\frac{\\mathcal{E}}{R}",
    "description": "A changing magnetic flux always induces an EMF regardless of whether the conducting loop is complete. Current flows only if there is a complete closed conducting path.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF across open terminals or loop",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I",
        "meaning": "Induced electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Closed loop resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Quasi-steady approximation for closed resistive path"
    ],
    "signConvention": "In an open conductor, charge accumulates at the ends until electrostatic electric field cancels induction.",
    "whenToUse": "Explaining why moving an open metallic rod through a magnetic field creates a potential difference without continuous current.",
    "examInsight": "A broken aluminum ring dropped through a magnetic field experiences NO magnetic braking, because no continuous eddy currents can circulate!",
    "relatedIds": [
      "f20_motional_emf_open_rod_potential",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_induced_electric_field_circulation",
    "name": "Induced Non-Conservative Electric Field Circulation",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Field Theory",
    "type": "theorem",
    "latex": "\\mathcal{E} = \\oint_C \\vec{E}_{\\text{ind}} \\cdot d\\vec{\\ell} = -\\frac{d\\Phi_B}{dt} = -\\iint_S \\frac{\\partial\\vec{B}}{\\partial t} \\cdot d\\vec{A}",
    "description": "A time-varying magnetic field creates an induced non-electrostatic electric field whose line integral around a closed loop is non-zero (non-conservative).",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{ind}}",
        "meaning": "Induced non-conservative electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "d\\vec{\\ell}",
        "meaning": "Contour line element around closed loop C",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux through spanning surface S",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Fixed stationary closed contour C in time-varying magnetic field"
    ],
    "signConvention": "Right-hand rule connects surface normal n̂ to contour line direction dℓ.",
    "whenToUse": "Analyzing betatron acceleration, induced fields inside cylindrical solenoids, and Maxwell's equations.",
    "examInsight": "CRITICAL CONCEPTUAL TRAP: In electrostatics, ∮ E · dl = 0 always. BUT for induced electric fields produced by changing magnetic fields, ∮ E · dl = -dΦ/dt != 0! The induced E-field is NON-CONSERVATIVE!",
    "relatedIds": [
      "f20_maxwell_faraday_curl_equation",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_maxwell_faraday_curl_equation",
    "name": "Maxwell-Faraday Differential Curl Equation",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Field Theory",
    "type": "theorem",
    "latex": "\\nabla \\times \\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}",
    "description": "Differential (point) form of Faraday's law of induction, stating that the spatial curl of the electric field equals the negative time rate of change of the magnetic field.",
    "variables": [
      {
        "symbol": "\\nabla \\times \\vec{E}",
        "meaning": "Curl of electric field vector",
        "unit": "\\text{V/m}^2"
      },
      {
        "symbol": "\\partial\\vec{B}/\\partial t",
        "meaning": "Partial time derivative of magnetic flux density",
        "unit": "\\text{T/s}"
      }
    ],
    "validity": [
      "Exact Maxwell equation valid at every point in space, in vacuum and in all materials"
    ],
    "signConvention": "Right-hand rule curl relation.",
    "whenToUse": "Advanced electromagnetic field theory and derivation of electromagnetic wave equations.",
    "examInsight": "Proves that a changing magnetic field is a fundamental source of an electric field with closed circular field lines.",
    "relatedIds": [
      "f20_induced_electric_field_circulation"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f20_flux_time_graph_slope",
    "name": "Flux-Time Graph Interpretation (EMF as Negative Slope)",
    "module": "faraday-law",
    "moduleId": 3,
    "category": "Graph Interpretation",
    "type": "rule",
    "latex": "\\mathcal{E}(t) = -\\left( \\text{Slope of } \\Lambda(t) \\text{ vs } t \\right) = -N \\left( \\text{Slope of } \\Phi_B(t) \\text{ vs } t \\right)",
    "description": "On a graph of magnetic flux linkage versus time, the instantaneous induced EMF at any time t is equal to the negative of the geometric slope (tangent derivative).",
    "variables": [
      {
        "symbol": "\\mathcal{E}(t)",
        "meaning": "Instantaneous induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\text{Slope}",
        "meaning": "Tangent derivative dΛ/dt or dΦ/dt",
        "unit": "\\text{Wb/s}"
      }
    ],
    "validity": [
      "Any piecewise smooth flux-time plot"
    ],
    "signConvention": "Positive slope (rising flux) -> Negative EMF. Negative slope (falling flux) -> Positive EMF. Zero slope (horizontal) -> Zero EMF.",
    "whenToUse": "Deducing induced EMF waveforms from piecewise linear, triangular, or sinusoidal flux graphs.",
    "examInsight": "IISER Graph Questions: If flux increases linearly (constant positive slope), induced EMF is a CONSTANT NEGATIVE step!",
    "relatedIds": [
      "f20_faraday_law_general",
      "f20_average_induced_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_lenz_law_definition",
    "name": "Lenz's Law Fundamental Definition",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Lenz's Law",
    "type": "core",
    "latex": "\\text{Direction of Induced Current Opposes the Change in Magnetic Flux Linkage}",
    "description": "The polarity of the induced electromotive force is such that it tends to produce a current that creates a magnetic field that opposes the change in magnetic flux producing it.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Induced EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "d\\Phi_B/dt",
        "meaning": "Rate of change of magnetic flux",
        "unit": "\\text{Wb/s}"
      }
    ],
    "validity": [
      "Universally holds in classical electrodynamics",
      "A direct manifestation of the principle of conservation of energy"
    ],
    "signConvention": "Expressed mathematically by the negative sign in Faraday's law: E = -dΛ/dt.",
    "whenToUse": "Determining the direction of induced current, polarity of induced voltage, and direction of magnetic forces.",
    "examInsight": "GOLDEN RULE: The induced field opposes the CHANGE in flux, NOT necessarily the external field itself!",
    "relatedIds": [
      "f20_faraday_law_general",
      "f20_lenz_law_energy_conservation",
      "f20_increasing_inward_flux_rule"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_lenz_law_mathematical_sign",
    "name": "Mathematical Minus Sign in Faraday's Law",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Lenz's Law",
    "type": "equation",
    "latex": "\\mathcal{E} = -\\frac{d\\Phi_B}{dt} \\quad (\\text{Negative Sign Signifies Lenz's Law})",
    "description": "The negative sign in Faraday's law formally encapsulates Lenz's law when loop circulation and surface normal n̂ are oriented by the right-hand rule.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Signed induced EMF",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Right-hand coordinate convention: thumb along n̂, curled fingers along positive circuit circulation"
    ],
    "signConvention": "If dΦ/dt > 0, E < 0 (current circulates opposite to right-hand curl). If dΦ/dt < 0, E > 0 (circulates along curl).",
    "whenToUse": "Formal mathematical circuit analysis with defined reference directions.",
    "examInsight": "Heinrich Lenz formulated this directional law in 1834, completing Faraday's experimental discovery.",
    "relatedIds": [
      "f20_lenz_law_definition",
      "f20_faraday_law_general"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_increasing_inward_flux_rule",
    "name": "Lenz's Rule: Increasing Inward Magnetic Flux (⊗ Increasing)",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\vec{B}_{\\text{ext}} \\text{ Inward } (\\otimes) \\text{ and Increasing} \\implies \\vec{B}_{\\text{ind}} \\text{ Outward } (\\odot) \\implies I_{\\text{ind}} = \\text{Counterclockwise (CCW)}",
    "description": "When magnetic field pointing into the page increases, the induced magnetic field must point outward (odot) to oppose the increase, requiring a counterclockwise induced current.",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{ind}}",
        "meaning": "Magnetic field produced by induced current",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I_{\\text{ind}}",
        "meaning": "Induced current direction",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Planar closed conducting loop viewed from above"
    ],
    "signConvention": "Counterclockwise current creates outward magnetic field (by right-hand grip rule).",
    "whenToUse": "Quickly determining current direction when field into page is ramping up.",
    "examInsight": "Memory aid: 'Oppose the increase' -> Induced B points OPPOSITE to external B.",
    "relatedIds": [
      "f20_decreasing_inward_flux_rule",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_decreasing_inward_flux_rule",
    "name": "Lenz's Rule: Decreasing Inward Magnetic Flux (⊗ Decreasing)",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\vec{B}_{\\text{ext}} \\text{ Inward } (\\otimes) \\text{ and Decreasing} \\implies \\vec{B}_{\\text{ind}} \\text{ Inward } (\\otimes) \\implies I_{\\text{ind}} = \\text{Clockwise (CW)}",
    "description": "When magnetic field pointing into the page decreases, the induced magnetic field must point inward (otimes) to maintain and support the dying flux, requiring a clockwise induced current.",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{ind}}",
        "meaning": "Induced field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I_{\\text{ind}}",
        "meaning": "Clockwise current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Planar closed loop viewed from above"
    ],
    "signConvention": "Clockwise current creates inward magnetic field (by right-hand grip rule).",
    "whenToUse": "Determining current direction when field into page is decaying or loop is leaving the field.",
    "examInsight": "Memory aid: 'Oppose the decrease' -> Induced B points in the SAME direction as external B to reinforce it!",
    "relatedIds": [
      "f20_increasing_inward_flux_rule",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_approaching_north_pole_polarity",
    "name": "Approaching North Pole: Near Face Polarity",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Magnet-Coil Polarity",
    "type": "rule",
    "latex": "\\text{North Pole Approaching Coil} \\implies \\text{Near Face acts as North Pole} \\implies \\text{Repulsion Force } F_B",
    "description": "As the North pole of a magnet approaches a coil, the induced current creates an opposing North pole at the near face, exerting a repulsive magnetic force against the approaching magnet.",
    "variables": [
      {
        "symbol": "F_B",
        "meaning": "Repulsive magnetic force opposing motion",
        "unit": "\\text{N}"
      }
    ],
    "validity": [
      "Coaxial approach of bar magnet toward closed coil"
    ],
    "signConvention": "Viewed from the magnet: current is counterclockwise (resembling letter 'N' with arrows at tips).",
    "whenToUse": "Predicting force on moving magnet and polarity of induced coil face.",
    "examInsight": "Letter rule: Letter 'N' has arrowheads pointing counterclockwise; Letter 'S' has arrowheads pointing clockwise!",
    "relatedIds": [
      "f20_receding_north_pole_polarity",
      "f20_lenz_law_energy_conservation"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_receding_north_pole_polarity",
    "name": "Receding North Pole: Near Face Polarity",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Magnet-Coil Polarity",
    "type": "rule",
    "latex": "\\text{North Pole Receding from Coil} \\implies \\text{Near Face acts as South Pole} \\implies \\text{Attractive Force } F_B",
    "description": "As the North pole moves away from a coil, the induced current creates an attractive South pole at the near face, pulling on the magnet and opposing its departure.",
    "variables": [
      {
        "symbol": "F_B",
        "meaning": "Attractive magnetic force opposing departure",
        "unit": "\\text{N}"
      }
    ],
    "validity": [
      "Coaxial withdrawal of bar magnet from closed coil"
    ],
    "signConvention": "Viewed from the magnet: current is clockwise (letter 'S' orientation).",
    "whenToUse": "Determining attractive drag on departing magnets.",
    "examInsight": "Whether approaching or receding, the magnetic force ALWAYS OPPOSES the relative motion!",
    "relatedIds": [
      "f20_approaching_north_pole_polarity",
      "f20_lenz_law_energy_conservation"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_flux_change_vs_existing_flux_trap",
    "name": "Opposition to Flux Change vs Opposition to Existing Field",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Conceptual Warnings",
    "type": "theorem",
    "latex": "\\vec{B}_{\\text{ind}} \\text{ opposes } \\Delta\\vec{B}, \\quad \\vec{B}_{\\text{ind}} \\not\\text{ necessarily opposes } \\vec{B}_{\\text{ext}}",
    "description": "Fundamental scientific distinction: Lenz's law dictates that the induced field opposes the CHANGE in magnetic flux, not the magnetic field itself. When flux is decreasing, the induced field aligns with the external field.",
    "variables": [
      {
        "symbol": "\\Delta\\vec{B}",
        "meaning": "Vector change in magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\vec{B}_{\\text{ind}}",
        "meaning": "Induced magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universally holds in all induction phenomena"
    ],
    "signConvention": "If dΦ/dt > 0: B_ind opposes B_ext. If dΦ/dt < 0: B_ind reinforces B_ext.",
    "whenToUse": "Correcting the #1 most common conceptual error in electromagnetic induction.",
    "examInsight": "CRITICAL EXAM TRAP: Many students believe induced field is ALWAYS opposite to the external field. FALSE! When field is decreasing, the induced field points in the SAME direction as the external field!",
    "relatedIds": [
      "f20_lenz_law_definition",
      "f20_decreasing_inward_flux_rule"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_lenz_law_energy_conservation",
    "name": "Lenz's Law as a Consequence of Energy Conservation",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Energy Conservation",
    "type": "theorem",
    "latex": "W_{\\text{ext}} = \\Delta U_{\\text{elec}} + Q_{\\text{Joule}} \\quad (\\text{If Lenz's Law failed: Perpetual Motion of 1st Kind})",
    "description": "If an approaching magnet induced a current aiding the motion, the magnet would accelerate spontaneously without external work, generating unlimited electrical energy from nothing—violating the First Law of Thermodynamics.",
    "variables": [
      {
        "symbol": "W_{\\text{ext}}",
        "meaning": "Mechanical work done by external agent",
        "unit": "\\text{J}"
      },
      {
        "symbol": "Q_{\\text{Joule}}",
        "meaning": "Joule heat dissipated in circuit (I²Rt)",
        "unit": "\\text{J}"
      }
    ],
    "validity": [
      "Fundamental law of nature (First Law of Thermodynamics)"
    ],
    "signConvention": "Mechanical work done against magnetic drag is converted quantitatively into electrical and thermal energy.",
    "whenToUse": "Theoretical justification of Lenz's law and energy balance questions.",
    "examInsight": "Lenz's law is NOT an independent empirical law; it is the electromagnetic expression of the Conservation of Energy!",
    "relatedIds": [
      "f20_mechanical_to_electrical_power_balance",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_mechanical_to_electrical_power_balance",
    "name": "Mechanical to Electrical Power Balance Theorem",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Energy Conservation",
    "type": "equation",
    "latex": "P_{\\text{mech}} = F_{\\text{ext}} v = P_{\\text{Joule}} = I^2 R = \\frac{\\mathcal{E}^2}{R}",
    "description": "For a conductor moving at steady velocity v against magnetic drag, the mechanical power supplied by the external pulling force exactly equals the rate of Joule heating in the circuit.",
    "variables": [
      {
        "symbol": "P_{\\text{mech}}",
        "meaning": "Mechanical power input",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "F_{\\text{ext}}",
        "meaning": "External applied pulling force balancing drag",
        "unit": "\\text{N}"
      },
      {
        "symbol": "v",
        "meaning": "Steady velocity",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "P_{\\text{Joule}}",
        "meaning": "Electrical Joule heat rate",
        "unit": "\\text{W}"
      }
    ],
    "validity": [
      "Steady terminal velocity (zero net acceleration, ΔK = 0)",
      "Purely resistive circuit with no other losses"
    ],
    "signConvention": "Input mechanical power strictly equals output thermal power.",
    "whenToUse": "Sliding rod on rails, magnetic damping calculations, and power transfer verifications.",
    "examInsight": "F_ext = B²ℓ²v/R. Then P_mech = F_ext v = B²ℓ²v²/R. Meanwhile P_Joule = I²R = (Bℓv/R)² R = B²ℓ²v²/R. PERFECT EQUALITY!",
    "relatedIds": [
      "f20_motional_magnetic_drag_force",
      "f20_motional_power_dissipated"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "f20_magnetic_braking_force",
    "name": "Magnetic Braking & Damping Force",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Magnetic Forces",
    "type": "equation",
    "latex": "\\vec{F}_{\\text{drag}} = I (\\vec{\\ell} \\times \\vec{B}) = -\\frac{B^2 \\ell^2}{R} \\vec{v}",
    "description": "The retarding magnetic drag force exerted by the magnetic field on the induced current flowing through a moving conductor, acting as a velocity-dependent damper.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{drag}}",
        "meaning": "Magnetic retarding force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "v",
        "meaning": "Conductor velocity",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Conductor length",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Circuit resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Passive closed circuit moving through uniform field B"
    ],
    "signConvention": "Points strictly opposite to velocity vector v.",
    "whenToUse": "Trains with magnetic brakes, damping of moving coil galvanometers, sliding rails.",
    "examInsight": "Because F_drag ∝ -v, a rod released on rails with initial speed v₀ exhibits exponential deceleration: v(t) = v₀ exp(-t/τ)!",
    "relatedIds": [
      "f20_mechanical_to_electrical_power_balance",
      "f20_eddy_current_damping"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_eddy_current_damping",
    "name": "Eddy Currents and Electromagnetic Damping in Bulk Conductors",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Eddy Currents",
    "type": "rule",
    "latex": "\\vec{J}_{\\text{eddy}} = \\sigma \\vec{E}_{\\text{ind}} = \\sigma (\\vec{v} \\times \\vec{B}) \\implies P_{\\text{loss}} \\propto f^2 B^2",
    "description": "Circulating loops of electric current induced within the bulk body of a solid metal moving through a magnetic field. By Lenz's law, they create opposing magnetic moments that rapidly damp the motion.",
    "variables": [
      {
        "symbol": "\\vec{J}_{\\text{eddy}}",
        "meaning": "Eddy current density",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity of metal",
        "unit": "\\text{S/m}"
      }
    ],
    "validity": [
      "Solid macroscopic metallic blocks or plates"
    ],
    "signConvention": "Creates opposing torque or drag force.",
    "whenToUse": "Galvanometer dead-beat damping, induction furnaces, electromagnetic brakes, transformer core laminations.",
    "examInsight": "To reduce undesirable eddy current power losses in transformers and motors, solid iron cores are replaced with thin, insulated LAMINATED sheets!",
    "relatedIds": [
      "f20_magnetic_braking_force",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "f20_falling_magnet_in_copper_pipe",
    "name": "Magnet Falling Through Conducting Metal Tube",
    "module": "lenz-law",
    "moduleId": 4,
    "category": "Lenz's Law Applications",
    "type": "rule",
    "latex": "m g - F_{\\text{eddy}}(v) = m a \\implies a < g \\quad \\text{and} \\quad v \\to v_{\\text{terminal}} = \\frac{m g R_{\\text{eff}}}{B^2 \\ell^2}",
    "description": "A bar magnet falling inside a vertical copper or aluminum pipe induces circular eddy currents above and below it that exert an upward retarding force, causing the magnet to reach a slow terminal velocity with a << g.",
    "variables": [
      {
        "symbol": "v_{\\text{terminal}}",
        "meaning": "Constant terminal falling speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "a",
        "meaning": "Instantaneous downward acceleration (< g)",
        "unit": "\\text{m/s}^2"
      }
    ],
    "validity": [
      "Long non-magnetic conducting pipe (copper, aluminum, brass)"
    ],
    "signConvention": "Eddy current above magnet attracts it; eddy current below magnet repels it. Both forces point UPWARD!",
    "whenToUse": "Classic physics demonstration and recurring IISER IAT conceptual problem.",
    "examInsight": "If the pipe has a continuous vertical longitudinal slit cut down its length, circular eddy currents CANNOT form, and the magnet falls with acceleration a ≈ g!",
    "relatedIds": [
      "f20_eddy_current_damping",
      "f20_lenz_law_definition"
    ],
    "dimensions": "[M^0 L^1 T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_lorentz_origin",
    "name": "Motional EMF Microscopic Origin (Lorentz Magnetic Force)",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Lorentz Force",
    "type": "core",
    "latex": "\\vec{F}_B = q (\\vec{v} \\times \\vec{B}) \\implies \\vec{E}_{\\text{mag}} = \\frac{\\vec{F}_B}{q} = \\vec{v} \\times \\vec{B}",
    "description": "When a conductor moves with velocity v through a magnetic field B, free charge carriers experience a transverse magnetic Lorentz force q(v × B), driving electrons toward one end and creating an electromotive force.",
    "variables": [
      {
        "symbol": "\\vec{F}_B",
        "meaning": "Magnetic Lorentz force on free charge q",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Velocity vector of conductor",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "External magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "q",
        "meaning": "Electric charge",
        "unit": "\\text{C}"
      }
    ],
    "validity": [
      "Conductor moving through magnetic field",
      "Non-relativistic velocities (v << c)"
    ],
    "signConvention": "Right-hand rule for v × B points toward positive pole; electrons drift opposite to v × B.",
    "whenToUse": "Explaining the physical mechanism of motional EMF without changing magnetic fields.",
    "examInsight": "Motional EMF involves NO changing magnetic field! The field B can be perfectly steady and static; the motion of the conductor itself generates the force on charges.",
    "relatedIds": [
      "f20_motional_emf_line_integral",
      "f20_motional_emf_straight_rod"
    ],
    "dimensions": "[M L T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_line_integral",
    "name": "General Motional EMF Line Integral Formulation",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Motional EMF",
    "type": "equation",
    "latex": "\\mathcal{E}_{\\text{motion}} = \\int_C (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{\\ell}",
    "description": "General line integral expression for motional EMF along an arbitrary directed conductor contour C moving through a non-uniform magnetic field.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{motion}}",
        "meaning": "Total motional EMF along conductor",
        "unit": "\\text{V}"
      },
      {
        "symbol": "d\\vec{\\ell}",
        "meaning": "Differential vector line element along conductor",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Arbitrary curved conductor, arbitrary non-uniform velocity or field"
    ],
    "signConvention": "Scalar triple product (v × B) · dℓ vanishes if v, B, or dℓ are coplanar.",
    "whenToUse": "Curved conductors, rotating arms, or airplanes flying through Earth's magnetic field.",
    "examInsight": "If the conductor moves parallel to its own length (dℓ || v) or parallel to the magnetic field (dℓ || B), motional EMF is strictly ZERO!",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_motional_emf_rotating_rod_end"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_straight_rod",
    "name": "Motional EMF Across Straight Conductor Rod",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Motional EMF",
    "type": "core",
    "latex": "|\\mathcal{E}| = B \\ell v \\quad (\\vec{v} \\perp \\vec{B} \\perp \\vec{\\ell})",
    "description": "Induced electromotive force generated across a straight conductor of length ℓ moving with linear speed v perpendicular to a uniform magnetic field B, where rod, velocity, and field are mutually perpendicular.",
    "variables": [
      {
        "symbol": "|\\mathcal{E}|",
        "meaning": "Motional EMF magnitude",
        "unit": "\\text{V}"
      },
      {
        "symbol": "B",
        "meaning": "Uniform magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Conductor length",
        "unit": "\\text{m}"
      },
      {
        "symbol": "v",
        "meaning": "Linear speed",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Straight rigid rod",
      "Mutually orthogonal geometry: v ⊥ B and rod ⊥ v and rod ⊥ B"
    ],
    "signConvention": "Polarity determined by right-hand thumb for v × B.",
    "whenToUse": "Sliding conductor rods on rails, aircraft wingspans flying horizontally in Earth's field, falling rods.",
    "examInsight": "Airplane wingspan trap: An airplane flies horizontally East-West. Which component of Earth's magnetic field creates EMF across wings? The VERTICAL component B_V!",
    "relatedIds": [
      "f20_motional_rod_polarity",
      "f20_sliding_rod_induced_current"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_rod_polarity",
    "name": "Conductor Rod Polarity Determination (v × B Rule)",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Polarity & Fields",
    "type": "rule",
    "latex": "\\text{Positive Terminal } (+) \\text{ lies in direction of } \\vec{v} \\times \\vec{B}",
    "description": "Free positive test charges would be pushed along v × B, while real conduction electrons accumulate at the opposite end. Thus the end along v × B becomes positively charged (higher electric potential).",
    "variables": [
      {
        "symbol": "\\vec{v} \\times \\vec{B}",
        "meaning": "Vector cross product direction",
        "unit": "\\text{T}\\cdot\\text{m/s}"
      }
    ],
    "validity": [
      "Conductor moving in uniform magnetic field"
    ],
    "signConvention": "V_high - V_low = Bℓv.",
    "whenToUse": "Identifying the positive and negative ends of a moving conductor acting as a battery.",
    "examInsight": "Inside the moving rod, electric current flows from negative to positive terminal (like inside a battery!). In the external circuit, current flows from positive to negative.",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_motional_open_rod_potential"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_open_rod_potential",
    "name": "Steady-State Electric Field & Potential in Open Rod",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Polarity & Fields",
    "type": "equation",
    "latex": "E_{\\text{induced}} = v B \\implies |\\Delta V| = E \\ell = B \\ell v",
    "description": "In an isolated open moving conductor, charge separation creates an internal electrostatic field E that builds up until electrostatic force qE exactly balances magnetic force qvB, establishing terminal potential difference ΔV.",
    "variables": [
      {
        "symbol": "E_{\\text{induced}}",
        "meaning": "Internal electrostatic field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "|\\Delta V|",
        "meaning": "Open-circuit potential difference",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Open conductor in steady-state motion (no circuit current)"
    ],
    "signConvention": "Electric field E points from positive pole to negative pole inside the rod.",
    "whenToUse": "Analyzing open conductors, moving antennas, and Hall-like charge separations.",
    "examInsight": "Charge separation stops when qE = qvB, so E = vB. This electrostatic field exactly neutralizes the magnetic force on internal conduction charges!",
    "relatedIds": [
      "f20_motional_emf_straight_rod",
      "f20_motional_rod_polarity"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_sliding_rod_induced_current",
    "name": "Induced Current in Sliding Rod on Conducting Rails",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Sliding Rails Circuit",
    "type": "core",
    "latex": "I = \\frac{|\\mathcal{E}|}{R} = \\frac{B \\ell v}{R}",
    "description": "The electric current driven through a closed circuit formed by a rod of length ℓ sliding on frictionless parallel rails with total loop resistance R in a perpendicular field B.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Induced circuit current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "B",
        "meaning": "Perpendicular magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Distance between rails (active rod length)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "v",
        "meaning": "Rod sliding speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "R",
        "meaning": "Total circuit resistance (rod + rails + load resistor)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Steady velocity or quasi-steady approximation",
      "Negligible self-inductance of loop"
    ],
    "signConvention": "Direction given by Lenz's law / Fleming's right-hand rule.",
    "whenToUse": "Standard sliding rod problem on horizontal or inclined rails.",
    "examInsight": "Current scales inversely with total resistance R: halving circuit resistance doubles induced current and doubles magnetic braking force!",
    "relatedIds": [
      "f20_motional_magnetic_drag_force",
      "f20_motional_power_dissipated"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_magnetic_drag_force",
    "name": "Motional Magnetic Drag Force on Sliding Conductor",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Sliding Rails Circuit",
    "type": "core",
    "latex": "F_{\\text{drag}} = I \\ell B = \\left( \\frac{B \\ell v}{R} \\right) \\ell B = \\frac{B^2 \\ell^2 v}{R}",
    "description": "Magnetic force exerted by the external field on the induced current flowing through the rod, acting strictly opposite to velocity v as a retarding drag.",
    "variables": [
      {
        "symbol": "F_{\\text{drag}}",
        "meaning": "Magnetic retarding force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Conductor length",
        "unit": "\\text{m}"
      },
      {
        "symbol": "v",
        "meaning": "Speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Perpendicular field and rails geometry",
      "Passive closed circuit"
    ],
    "signConvention": "To maintain constant speed v, an external pulling force F_ext = +F_drag = B²ℓ²v/R must be applied.",
    "whenToUse": "Calculating force required to pull rod at constant speed, or finding terminal velocity on inclined rails.",
    "examInsight": "Terminal velocity on inclined rails: Component of gravity mg sin θ balances magnetic drag (B²ℓ²v/R) cos²θ, giving v_terminal = (mgR sin θ)/(B²ℓ² cos²θ).",
    "relatedIds": [
      "f20_sliding_rod_induced_current",
      "f20_motional_power_dissipated"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_power_dissipated",
    "name": "Joule Power Dissipation in Moving Conductor Circuit",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Sliding Rails Circuit",
    "type": "core",
    "latex": "P_{\\text{Joule}} = I^2 R = \\frac{\\mathcal{E}^2}{R} = \\frac{B^2 \\ell^2 v^2}{R}",
    "description": "The rate at which mechanical pulling work is converted into thermal Joule heat inside the circuit resistance R.",
    "variables": [
      {
        "symbol": "P_{\\text{Joule}}",
        "meaning": "Rate of thermal energy dissipation",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "v",
        "meaning": "Sliding speed",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Resistive circuit elements"
    ],
    "signConvention": "Scales QUADRATICALLY with speed v: P ∝ v².",
    "whenToUse": "Energy transfer and power dissipation calculations in moving rail circuits.",
    "examInsight": "Doubling rod speed DOUBLES induced EMF (|E| ∝ v), DOUBLES induced current (I ∝ v), but QUADRUPLES power dissipation (P ∝ v²)! High-yield ratio question.",
    "relatedIds": [
      "f20_motional_magnetic_drag_force",
      "f20_mechanical_to_electrical_power_balance"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_rotating_rod_end",
    "name": "Motional EMF Across Rotating Conductor Rod (About One End)",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Rotating Conductors",
    "type": "core",
    "latex": "|\\mathcal{E}| = \\int_0^\\ell (\\omega r) B \\, dr = \\frac{1}{2} B \\omega \\ell^2",
    "description": "Electromotive force induced between the center pivot and outer tip of a straight conducting rod of length ℓ rotating with angular velocity ω in a uniform perpendicular magnetic field B.",
    "variables": [
      {
        "symbol": "|\\mathcal{E}|",
        "meaning": "Induced EMF between pivot and tip",
        "unit": "\\text{V}"
      },
      {
        "symbol": "B",
        "meaning": "Uniform perpendicular magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation speed",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Total rod length (radius of circular path)",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Rigid straight rod rotating about ONE fixed endpoint",
      "Rotation plane strictly perpendicular to uniform field B"
    ],
    "signConvention": "Linear velocity increases linearly with radius: v(r) = ωr. Average speed is v_avg = ωℓ/2.",
    "whenToUse": "Rotating bicycle spokes, metallic fan blades, Faraday disc generators (homopolar generators).",
    "examInsight": "Faraday Disc Generator: A solid copper disc of radius R rotating at ω in perpendicular field B produces EMF |E| = (1/2)BωR² between axle and rim!",
    "relatedIds": [
      "f20_motional_emf_rotating_rod_midpoint",
      "f20_motional_emf_straight_rod"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_rotating_rod_midpoint",
    "name": "Rotating Rod About its Midpoint (Terminal Potential Difference)",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Rotating Conductors",
    "type": "rule",
    "latex": "V_{\\text{center}} - V_{\\text{tip}} = \\frac{1}{2} B \\omega \\left(\\frac{\\ell}{2}\\right)^2 = \\frac{1}{8} B \\omega \\ell^2 \\implies V_{\\text{tip1}} - V_{\\text{tip2}} = 0",
    "description": "When a straight rod of length ℓ rotates about its geometric center, both outer tips are at identical electric potential; hence the potential difference between the two extreme ends is strictly ZERO.",
    "variables": [
      {
        "symbol": "V_{\\text{tip1}} - V_{\\text{tip2}}",
        "meaning": "Potential difference between end terminals",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\ell/2",
        "meaning": "Semi-length of rod from center",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Symmetrical rotation about rod center"
    ],
    "signConvention": "Both tips have equal polarity relative to center pivot.",
    "whenToUse": "Avoiding the common blunder of using (1/2)Bωℓ² for end-to-end voltage of a centered rod.",
    "examInsight": "IAT TRAP: If a rod is pivoted at its MIDPOINT, the potential difference between its two ends is 0 V! The potential difference between center and either tip is (1/8)Bωℓ².",
    "relatedIds": [
      "f20_motional_emf_rotating_rod_end"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_motional_emf_arbitrary_angle",
    "name": "Motional EMF with Velocity Inclined at Angle θ",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Motional EMF",
    "type": "equation",
    "latex": "|\\mathcal{E}| = B \\ell v \\sin\\theta \\quad (\\theta = \\text{Angle between } \\vec{v} \\text{ and } \\vec{B})",
    "description": "Motional EMF when the velocity vector v of the moving rod makes an angle θ with the magnetic field vector B.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "Angle between velocity v and magnetic field B",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Straight rod perpendicular to both v and B components"
    ],
    "signConvention": "Zero EMF when v is parallel to B (θ = 0° or 180°). Maximum when v ⊥ B (θ = 90°).",
    "whenToUse": "Charged wires moving at slant angles through Earth's magnetic field.",
    "examInsight": "If an airplane flies parallel to magnetic field lines (e.g. at magnetic poles flying vertically or horizontally along field), induced EMF across wings is 0 V!",
    "relatedIds": [
      "f20_motional_emf_straight_rod"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f20_motional_acceleration_decay",
    "name": "Deceleration of Freely Projected Rod on Rails",
    "module": "motional-emf",
    "moduleId": 5,
    "category": "Sliding Rails Circuit",
    "type": "equation",
    "latex": "v(t) = v_0 e^{-t/\\tau_m} \\quad \\text{where } \\tau_m = \\frac{m R}{B^2 \\ell^2}",
    "description": "When given an initial velocity v₀ with no external driving force, magnetic drag causes the rod of mass m to decelerate exponentially with mechanical time constant τ_m.",
    "variables": [
      {
        "symbol": "v(t)",
        "meaning": "Instantaneous speed at time t",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v_0",
        "meaning": "Initial launch speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\tau_m",
        "meaning": "Mechanical braking time constant",
        "unit": "\\text{s}"
      },
      {
        "symbol": "m",
        "meaning": "Mass of sliding rod",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "Frictionless rails, passive resistance R"
    ],
    "signConvention": "Total distance traveled before coming to rest is finite: x_total = v₀ τ_m = m R v₀ / (B²ℓ²).",
    "whenToUse": "Advanced projectile-on-rails problems in IISER IAT.",
    "examInsight": "Total distance traveled before stopping: x_max = (m R v₀)/(B²ℓ²). Total kinetic energy (1/2)m v₀² is converted entirely into Joule heat in resistor R!",
    "relatedIds": [
      "f20_motional_magnetic_drag_force",
      "f20_motional_power_dissipated"
    ],
    "dimensions": "[M^0 L^1 T^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f20_self_inductance_definition",
    "name": "Self-Inductance Definition (Flux Linkage per Current)",
    "module": "inductance",
    "moduleId": 6,
    "category": "Self-Inductance",
    "type": "core",
    "latex": "\\Lambda = L I \\implies L = \\frac{\\Lambda}{I} = \\frac{N \\Phi_B}{I}",
    "description": "Self-inductance L of a circuit is the magnetic flux linkage per unit electric current circulating through the circuit, in a linear fixed-geometry medium.",
    "variables": [
      {
        "symbol": "L",
        "meaning": "Self-inductance of circuit",
        "unit": "\\text{H (Henry)}"
      },
      {
        "symbol": "\\Lambda",
        "meaning": "Self magnetic flux linkage",
        "unit": "\\text{Wb-turn or Wb}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\Phi_B",
        "meaning": "Self flux per turn",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Linear magnetic medium (vacuum, air, non-ferromagnetic media where B ∝ I)",
      "Constant geometry"
    ],
    "signConvention": "Self-inductance L is an intrinsically positive scalar quantity.",
    "whenToUse": "Determining inductance from coil geometry and current, defining electrical inertia.",
    "examInsight": "Inductance is the ELECTRICAL INERTIA of a circuit! Just as mass opposes changes in velocity (F = m dv/dt), inductance opposes changes in current (E = -L dI/dt).",
    "relatedIds": [
      "f20_self_induced_back_emf",
      "f20_solenoid_self_inductance_ideal",
      "f20_henry_unit_dimensions"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_self_induced_back_emf",
    "name": "Self-Induced Back EMF (Self-Induction)",
    "module": "inductance",
    "moduleId": 6,
    "category": "Self-Inductance",
    "type": "core",
    "latex": "\\mathcal{E}_L = -L \\frac{dI}{dt}",
    "description": "The electromotive force induced in an inductor by its own changing current, acting always to oppose the change in current (Lenz's law).",
    "variables": [
      {
        "symbol": "\\mathcal{E}_L",
        "meaning": "Self-induced electromotive force (Back EMF)",
        "unit": "\\text{V}"
      },
      {
        "symbol": "L",
        "meaning": "Self-inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "dI/dt",
        "meaning": "Time rate of change of current",
        "unit": "\\text{A/s}"
      }
    ],
    "validity": [
      "Rigid circuit with constant inductance L"
    ],
    "signConvention": "If dI/dt > 0 (current increasing), E_L < 0 (opposes forward current). If dI/dt < 0 (current decreasing), E_L > 0 (reinforces current). If I = const, E_L = 0.",
    "whenToUse": "RL circuit analysis, back-EMF calculations, inductive spikes during switching.",
    "examInsight": "A steady current (dI/dt = 0) produces ZERO back-EMF! An inductor acts as an ideal zero-resistance short circuit to steady DC.",
    "relatedIds": [
      "f20_self_inductance_definition",
      "f20_inductor_stored_energy"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_henry_unit_dimensions",
    "name": "SI Unit and Dimensional Formula of Inductance",
    "module": "inductance",
    "moduleId": 6,
    "category": "Dimensional Analysis",
    "type": "rule",
    "latex": "1\\,\\text{H} = 1\\,\\frac{\\text{Wb}}{\\text{A}} = 1\\,\\frac{\\text{V}\\cdot\\text{s}}{\\text{A}} = 1\\,\\frac{\\text{J}}{\\text{A}^2} = 1\\,\\Omega\\cdot\\text{s} \\implies [L] = [\\text{M} \\text{L}^2 \\text{T}^{-2} \\text{I}^{-2}]",
    "description": "Definitive SI unit equivalence and dimensional formula for self-inductance L and mutual inductance M.",
    "variables": [
      {
        "symbol": "\\text{H}",
        "meaning": "Henry (named after Joseph Henry)",
        "unit": "\\text{SI unit}"
      }
    ],
    "validity": [
      "Universal across SI physics"
    ],
    "signConvention": "Shared identically by self-inductance L and mutual inductance M.",
    "whenToUse": "Dimensional analysis questions and unit verification in IISER IAT.",
    "examInsight": "High-Yield Dimensional Twins: [L/R] = [T] (seconds), and [1/√(LC)] = [T⁻¹] (radians/sec). Notice [L] has I⁻²!",
    "relatedIds": [
      "f20_self_inductance_definition",
      "f20_mutual_inductance_definition"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_solenoid_self_inductance_ideal",
    "name": "Self-Inductance of Ideal Long Air-Core Solenoid",
    "module": "inductance",
    "moduleId": 6,
    "category": "Solenoid Inductance",
    "type": "core",
    "latex": "L = \\frac{\\mu_0 N^2 A}{\\ell} = \\mu_0 n^2 A \\ell = \\mu_0 n^2 V",
    "description": "Self-inductance of an ideal long air-core solenoid of total turns N, length ℓ, cross-sectional area A, and turn density n = N/ℓ.",
    "variables": [
      {
        "symbol": "L",
        "meaning": "Self-inductance of solenoid",
        "unit": "\\text{H}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4π × 10⁻⁷ H/m)",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "N",
        "meaning": "Total turn count",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area (π r²)",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\ell",
        "meaning": "Length of solenoid",
        "unit": "\\text{m}"
      },
      {
        "symbol": "n",
        "meaning": "Turns per unit length (N/ℓ)",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "V",
        "meaning": "Enclosed core volume (A · ℓ)",
        "unit": "\\text{m}^3"
      }
    ],
    "validity": [
      "Long solenoid idealization (length ℓ >> radius r)",
      "Uniform winding density",
      "Air/vacuum core"
    ],
    "signConvention": "Scales QUADRATICALLY with turns: L ∝ N².",
    "whenToUse": "Designing inductors, calculating solenoid inductance and coil properties.",
    "examInsight": "DOUBLING TURNS QUADRUPLES INDUCTANCE: If turn count N is doubled while keeping length and area constant, inductance increases by 4 times!",
    "relatedIds": [
      "f20_solenoid_magnetic_core_inductance",
      "f20_solenoid_scaling_laws"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_solenoid_magnetic_core_inductance",
    "name": "Self-Inductance of Solenoid with Magnetic Core",
    "module": "inductance",
    "moduleId": 6,
    "category": "Solenoid Inductance",
    "type": "equation",
    "latex": "L = \\frac{\\mu N^2 A}{\\ell} = \\frac{\\mu_0 \\mu_r N^2 A}{\\ell} = \\mu_r L_0",
    "description": "Inserting a soft ferromagnetic core of relative permeability μ_r increases the self-inductance by a factor of μ_r compared to the air-core value L₀.",
    "variables": [
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability of magnetic core material",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "L_0",
        "meaning": "Inductance of identical air-core solenoid",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Linear or unsaturated core filling the entire active volume"
    ],
    "signConvention": "Ferromagnetic core (μ_r ~ 1000) increases inductance by a thousandfold.",
    "whenToUse": "Choke coils, power inductors, iron-core transformers.",
    "examInsight": "Inserting a soft iron core into an inductor carrying AC causes its inductance to surge, drastically increasing inductive reactance and dimming a series light bulb!",
    "relatedIds": [
      "f20_solenoid_self_inductance_ideal"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_solenoid_scaling_laws",
    "name": "Solenoid Inductance Scaling Proportionalities",
    "module": "inductance",
    "moduleId": 6,
    "category": "Solenoid Inductance",
    "type": "rule",
    "latex": "L \\propto N^2, \\quad L \\propto A \\propto r^2, \\quad L \\propto \\frac{1}{\\ell} \\quad (\\text{at fixed } N, A)",
    "description": "Functional dependencies of self-inductance on geometric parameters when wire is rewound or geometry is varied.",
    "variables": [
      {
        "symbol": "L",
        "meaning": "Inductance",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Long solenoid regime"
    ],
    "signConvention": "Notice: If turns per meter n is kept constant and length ℓ is doubled, L ∝ ℓ (doubles) because total turns N also doubled!",
    "whenToUse": "Ratio and scaling questions in IISER IAT.",
    "examInsight": "Watch what is kept constant! If total turns N is fixed, stretching the solenoid (increasing ℓ) REDUCES L. But if winding density n is fixed, stretching ADDS turns and INCREASES L!",
    "relatedIds": [
      "f20_solenoid_self_inductance_ideal"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_mutual_inductance_definition",
    "name": "Mutual Inductance Definition (Flux Linkage per Primary Current)",
    "module": "inductance",
    "moduleId": 6,
    "category": "Mutual Inductance",
    "type": "core",
    "latex": "\\Lambda_{21} = M_{21} I_1 \\implies M = \\frac{\\Lambda_{21}}{I_1} = \\frac{N_2 \\Phi_{21}}{I_1}",
    "description": "Mutual inductance M relates the magnetic flux linkage in a secondary coil 2 to the electric current flowing in a primary coil 1 in a linear reciprocal medium.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Mutual inductance between two coils",
        "unit": "\\text{H (Henry)}"
      },
      {
        "symbol": "\\Lambda_{21}",
        "meaning": "Flux linkage in coil 2 due to current I₁ in coil 1",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "I_1",
        "meaning": "Current in primary coil",
        "unit": "\\text{A}"
      },
      {
        "symbol": "N_2",
        "meaning": "Turn count of secondary coil",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Linear magnetic media (vacuum, air, linear core)",
      "Fixed relative geometry and orientation"
    ],
    "signConvention": "Magnitude M is positive. Sign of mutual term depends on relative winding direction.",
    "whenToUse": "Coupled inductors, transformers, wireless power transfer, two-coil induction.",
    "examInsight": "Mutual inductance depends on geometry, turn counts of BOTH coils, distance between coils, and relative orientation!",
    "relatedIds": [
      "f20_mutual_induced_emf_def",
      "f20_reciprocity_theorem",
      "f20_coaxial_solenoids_mutual_inductance"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_mutual_induced_emf_def",
    "name": "Mutual Induced EMF Formula",
    "module": "inductance",
    "moduleId": 6,
    "category": "Mutual Inductance",
    "type": "core",
    "latex": "\\mathcal{E}_2 = -M \\frac{dI_1}{dt}",
    "description": "The electromotive force induced in secondary coil 2 is directly proportional to the time rate of change of current in primary coil 1 via mutual inductance M.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_2",
        "meaning": "Induced secondary EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "M",
        "meaning": "Mutual inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "dI_1/dt",
        "meaning": "Rate of change of primary current",
        "unit": "\\text{A/s}"
      }
    ],
    "validity": [
      "Fixed relative coil positions, linear media"
    ],
    "signConvention": "Negative sign expresses Lenz's law: induced secondary current opposes primary flux change.",
    "whenToUse": "Calculating secondary voltage in transformers and coupled circuits.",
    "examInsight": "If primary current is constant (dI₁/dt = 0), secondary EMF is ZERO, no matter how huge the primary current I₁ or mutual inductance M is!",
    "relatedIds": [
      "f20_mutual_inductance_definition",
      "f20_reciprocity_theorem"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_reciprocity_theorem",
    "name": "Neumann's Reciprocity Theorem for Mutual Inductance",
    "module": "inductance",
    "moduleId": 6,
    "category": "Mutual Inductance",
    "type": "theorem",
    "latex": "M_{12} = M_{21} = M = \\frac{\\mu_0}{4\\pi} \\oint_{C_1} \\oint_{C_2} \\frac{d\\vec{\\ell}_1 \\cdot d\\vec{\\ell}_2}{r_{12}}",
    "description": "The mutual inductance of coil 1 with respect to coil 2 exactly equals the mutual inductance of coil 2 with respect to coil 1, regardless of differing turn counts, sizes, or shapes.",
    "variables": [
      {
        "symbol": "M_{12}",
        "meaning": "Mutual inductance when current is in coil 2",
        "unit": "\\text{H}"
      },
      {
        "symbol": "M_{21}",
        "meaning": "Mutual inductance when current is in coil 1",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Universal in linear reciprocal media (Neumann formula)"
    ],
    "signConvention": "Symmetric tensor property.",
    "whenToUse": "Simplifying difficult mutual inductance calculations by swapping the driving coil.",
    "examInsight": "Pro Trick in IAT: To find M between a tiny circular loop and a huge outer loop, calculate flux through the tiny loop due to the huge loop—it's 10x easier and mathematically identical!",
    "relatedIds": [
      "f20_mutual_inductance_definition",
      "f20_coaxial_solenoids_mutual_inductance"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_coaxial_solenoids_mutual_inductance",
    "name": "Mutual Inductance of Two Coaxial Long Solenoids",
    "module": "inductance",
    "moduleId": 6,
    "category": "Mutual Inductance",
    "type": "core",
    "latex": "M = \\frac{\\mu_0 N_1 N_2 A_{\\text{inner}}}{\\ell} = \\mu_0 n_1 n_2 A_{\\text{inner}} \\ell",
    "description": "Mutual inductance between two tightly coupled coaxial long solenoids of length ℓ, where A_inner is the cross-sectional area of the inner solenoid.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Mutual inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "N_1, N_2",
        "meaning": "Turn counts of coils 1 and 2",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "A_{\\text{inner}}",
        "meaning": "Cross-sectional area of the INNER coil (π r₁²)",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\ell",
        "meaning": "Active common length",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Coaxial geometry, length ℓ >> radius",
      "Inner coil completely enclosed within outer coil"
    ],
    "signConvention": "Always use the INNER coil's area A_inner because the magnetic field is confined within the inner coil!",
    "whenToUse": "Coaxial cables, solenoid transformers.",
    "examInsight": "IAT TRAP: Use A_inner (the smaller area), NOT the outer area! The magnetic field of the inner coil exists only across its own smaller radius r₁.",
    "relatedIds": [
      "f20_coupling_coefficient_inductance",
      "f20_reciprocity_theorem"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_coupling_coefficient_inductance",
    "name": "Magnetic Coupling Coefficient (k-Factor)",
    "module": "inductance",
    "moduleId": 6,
    "category": "Mutual Inductance",
    "type": "equation",
    "latex": "\\kappa_c = \\frac{|M|}{\\sqrt{L_1 L_2}} \\quad (0 \\le \\kappa_c \\le 1)",
    "description": "Dimensionless coefficient measuring the fraction of magnetic flux produced by one inductor that links with the second inductor.",
    "variables": [
      {
        "symbol": "\\kappa_c",
        "meaning": "Coupling coefficient",
        "unit": "\\text{dimensionless (0 to 1)}"
      },
      {
        "symbol": "M",
        "meaning": "Mutual inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "L_1, L_2",
        "meaning": "Individual self-inductances",
        "unit": "\\text{H}"
      }
    ],
    "validity": [
      "Passive linear coupled inductors"
    ],
    "signConvention": "κ = 1: Ideal tight coupling (100% flux linkage). κ = 0: Zero coupling (perpendicular coils, no flux shared).",
    "whenToUse": "Coupled coil calculations, transformer efficiency, finding maximum mutual inductance M_max = √(L₁L₂).",
    "examInsight": "Maximum possible mutual inductance between two coils is M_max = √(L₁ L₂). M can NEVER exceed this geometric mean!",
    "relatedIds": [
      "f20_mutual_inductance_definition",
      "f20_coaxial_solenoids_mutual_inductance"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_inductor_stored_energy",
    "name": "Magnetic Energy Stored in an Inductor",
    "module": "inductance",
    "moduleId": 6,
    "category": "Magnetic Energy",
    "type": "core",
    "latex": "U_L = \\frac{1}{2} L I^2",
    "description": "The potential energy stored in the magnetic field of an inductor carrying electric current I, equal to the work done against back-EMF during charging.",
    "variables": [
      {
        "symbol": "U_L",
        "meaning": "Stored magnetic energy",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "L",
        "meaning": "Self-inductance",
        "unit": "\\text{H}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Linear inductor (constant L independent of I)"
    ],
    "signConvention": "Directly analogous to kinetic energy (1/2)mv² and capacitor energy (1/2)CV².",
    "whenToUse": "Energy storage in inductors, LC oscillations, magnetic pulse systems.",
    "examInsight": "Doubling the current in an inductor QUADRUPLES the stored magnetic energy: U ∝ I²!",
    "relatedIds": [
      "f20_magnetic_energy_density_vacuum",
      "f20_self_inductance_definition"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_magnetic_energy_density_vacuum",
    "name": "Magnetic Energy Density in Vacuum",
    "module": "inductance",
    "moduleId": 6,
    "category": "Magnetic Energy",
    "type": "core",
    "latex": "u_B = \\frac{B^2}{2\\mu_0}",
    "description": "Energy stored per unit volume of space occupied by a magnetic field B in free space.",
    "variables": [
      {
        "symbol": "u_B",
        "meaning": "Magnetic energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{H/m}"
      }
    ],
    "validity": [
      "Classical vacuum / air"
    ],
    "signConvention": "Energy density is always non-negative. Integrates to total energy U = ∭ u_B dV.",
    "whenToUse": "Computing total energy stored in solenoid field volume, EM wave energy density.",
    "examInsight": "Dual symmetry: Electrostatic energy density is u_E = (1/2)ε₀E²; Magnetic energy density is u_B = B²/(2μ₀). In an EM wave, u_E = u_B!",
    "relatedIds": [
      "f20_inductor_stored_energy",
      "f20_magnetic_energy_density_medium"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f20_magnetic_energy_density_medium",
    "name": "Magnetic Energy Density in Linear Medium",
    "module": "inductance",
    "moduleId": 6,
    "category": "Magnetic Energy",
    "type": "equation",
    "latex": "u_B = \\frac{B^2}{2\\mu} = \\frac{1}{2} \\vec{B} \\cdot \\vec{H}",
    "description": "Energy density stored in a linear, isotropic magnetic medium of permeability μ = μ₀μ_r.",
    "variables": [
      {
        "symbol": "u_B",
        "meaning": "Energy density in medium",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "\\mu",
        "meaning": "Total permeability (μ₀μ_r)",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity (B/μ)",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Linear magnetic media (does not apply to hysteretic ferromagnets where energy = ∫ H dB)"
    ],
    "signConvention": "Dot product of B and H divided by 2.",
    "whenToUse": "Cores of inductors and transformers in linear regime.",
    "examInsight": "Dimensional check: [B][H] = (T)(A/m) = (N/(A·m))(A/m) = N/m² = J/m³ (Energy density).",
    "relatedIds": [
      "f20_magnetic_energy_density_vacuum"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "f20_ac_generator_principle",
    "name": "AC Generator (Alternator) Operational Principle",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Principle",
    "type": "core",
    "latex": "\\text{Mechanical Work (Rotation)} \\xrightarrow{\\text{Electromagnetic Induction}} \\text{Electrical Energy (Sinusoidal AC)}",
    "description": "An AC generator converts mechanical rotational energy into alternating electrical energy by rotating a conducting coil inside a uniform magnetic field, causing continuous sinusoidal variation of magnetic flux linkage.",
    "variables": [
      {
        "symbol": "\\mathcal{E}(t)",
        "meaning": "Sinusoidal induced output EMF",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Continuous rotation at constant angular speed ω",
      "Armature coil in stationary magnetic field"
    ],
    "signConvention": "Mechanical torque supplied by turbine/motor balances counter-electromagnetic torque.",
    "whenToUse": "Describing power plants, alternators, and AC generation fundamentals.",
    "examInsight": "Based strictly on Faraday's law: changing orientation of coil changes flux Φ(t) = BA cos(ωt), creating alternating EMF!",
    "relatedIds": [
      "f20_ac_generator_components",
      "f20_ac_generator_instantaneous_flux",
      "f20_ac_generator_instantaneous_emf"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_ac_generator_components",
    "name": "Essential Components of an Elementary AC Generator",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Construction",
    "type": "rule",
    "latex": "\\text{Components: Armature Coil } (N, A) + \\text{Field Magnet } (B) + \\text{Slip Rings } (2) + \\text{Carbon Brushes } (2)",
    "description": "1. Armature: Multi-turn rectangular coil. 2. Field Magnet: Strong permanent magnet or electromagnet. 3. Slip Rings: Two continuous brass/copper rings rotating with coil. 4. Brushes: Flexible carbon contacts pressing on rings to draw current.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Armature turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "B",
        "meaning": "Field induction",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Single-phase AC generator"
    ],
    "signConvention": "Slip rings maintain permanent connection to specific coil ends, preserving alternating output polarity.",
    "whenToUse": "Identifying generator components and distinguishing from DC generators.",
    "examInsight": "SLIP RINGS VS COMMUTATOR: An AC generator uses SLIP RINGS (continuous full rings). A DC generator uses a SPLIT-RING COMMUTATOR (split cylinder)! Frequently asked in IISER IAT.",
    "relatedIds": [
      "f20_slip_rings_vs_commutator",
      "f20_ac_generator_principle"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_ac_generator_instantaneous_flux",
    "name": "Instantaneous Magnetic Flux Linkage in Generator",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Waveforms",
    "type": "equation",
    "latex": "\\Lambda(t) = N B A \\cos(\\omega t + \\phi_0)",
    "description": "Magnetic flux linkage threading an N-turn armature coil rotating at constant angular frequency ω as a function of time t, with initial phase angle φ₀.",
    "variables": [
      {
        "symbol": "\\Lambda(t)",
        "meaning": "Instantaneous flux linkage",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation speed (2πf)",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "t",
        "meaning": "Time elapsed",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\phi_0",
        "meaning": "Initial angle between coil normal and B at t=0",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Uniform constant angular speed ω",
      "Uniform magnetic field B"
    ],
    "signConvention": "For standard initial condition φ₀ = 0 (coil plane perpendicular to B at t=0): Λ(t) = NBA cos(ωt).",
    "whenToUse": "Calculating flux at specific time instants or positions during rotation.",
    "examInsight": "At t = 0 (coil plane perpendicular to B): Flux is at its MAXIMUM (+NBA). At t = T/4 (coil plane parallel to B): Flux is ZERO.",
    "relatedIds": [
      "f20_ac_generator_instantaneous_emf",
      "f20_generator_flux_emf_phase"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_ac_generator_instantaneous_emf",
    "name": "Instantaneous Induced EMF Waveform in Generator",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Waveforms",
    "type": "core",
    "latex": "\\mathcal{E}(t) = -\\frac{d\\Lambda}{dt} = N B A \\omega \\sin(\\omega t + \\phi_0) = \\mathcal{E}_{\\max} \\sin(\\omega t + \\phi_0)",
    "description": "The alternating sinusoidal output voltage produced by an AC generator, directly obtained by differentiating flux linkage with respect to time.",
    "variables": [
      {
        "symbol": "\\mathcal{E}(t)",
        "meaning": "Instantaneous output EMF",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\mathcal{E}_{\\max}",
        "meaning": "Peak EMF amplitude (NBAω)",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Ideal sinusoidal AC generator"
    ],
    "signConvention": "Alternates smoothly between +E_max and -E_max.",
    "whenToUse": "Predicting generator voltage at any point in time.",
    "examInsight": "Notice the mathematical derivative: d/dt [cos(ωt)] = -ω sin(ωt). The minus sign in Faraday's law cancels the derivative minus sign, giving positive sine: E(t) = NBAω sin(ωt)!",
    "relatedIds": [
      "f20_ac_generator_instantaneous_flux",
      "f20_generator_flux_emf_phase",
      "f20_generator_peak_emf_formula"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_peak_emf_formula",
    "name": "Peak (Maximum) EMF of AC Generator",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Parameters",
    "type": "core",
    "latex": "\\mathcal{E}_{\\max} = N B A \\omega = 2\\pi N B A f = \\frac{2\\pi N B A}{T}",
    "description": "Peak amplitude of the generated AC voltage, reached twice per cycle when the plane of the rotating coil is parallel to the magnetic field.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\max}",
        "meaning": "Peak induced electromotive force",
        "unit": "\\text{V}"
      },
      {
        "symbol": "N",
        "meaning": "Total turn count",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "A",
        "meaning": "Coil area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "Rotational frequency in Hertz",
        "unit": "\\text{Hz or rev/s}"
      }
    ],
    "validity": [
      "Uniform constant rotation in steady field"
    ],
    "signConvention": "Positive scalar amplitude.",
    "whenToUse": "Designing generators, calculating peak voltage, evaluating parameter scaling.",
    "examInsight": "Peak EMF is directly proportional to FOUR factors: N, B, A, and frequency f. Doubling rotation speed f doubles peak EMF!",
    "relatedIds": [
      "f20_ac_generator_instantaneous_emf",
      "f20_ac_generator_rms_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_frequency_period",
    "name": "Generator Output Frequency and Time Period",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Parameters",
    "type": "equation",
    "latex": "f = \\frac{\\omega}{2\\pi} = \\frac{1}{T} \\implies T = \\frac{2\\pi}{\\omega} = \\frac{1}{f}",
    "description": "Relationship between the angular velocity ω of mechanical rotation, the electrical output frequency f in Hertz, and the cycle time period T.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Electrical frequency",
        "unit": "\\text{Hz (cycles/s)}"
      },
      {
        "symbol": "T",
        "meaning": "Period of one complete AC cycle",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular velocity",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "2-pole (1 pole pair) elementary generator where 1 mechanical revolution = 1 electrical cycle"
    ],
    "signConvention": "In India/Europe, grid frequency is f = 50 Hz (T = 20 ms, ω ≈ 314.16 rad/s). In USA, f = 60 Hz (T = 16.67 ms, ω ≈ 377 rad/s).",
    "whenToUse": "Converting between angular speed in rad/s, RPM, and frequency in Hz.",
    "examInsight": "RPM conversion: If an armature rotates at N_rpm rev/min, its frequency is f = N_rpm / 60 Hz, and angular velocity is ω = 2π N_rpm / 60 rad/s.",
    "relatedIds": [
      "f20_generator_peak_emf_formula"
    ],
    "dimensions": "[M^0 L^0 T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_flux_emf_phase",
    "name": "Generator Flux vs EMF Quarter-Cycle Phase Difference (90° Shift)",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Waveforms",
    "type": "theorem",
    "latex": "\\Phi_B(t) \\propto \\cos(\\omega t) \\quad \\text{vs} \\quad \\mathcal{E}(t) \\propto \\sin(\\omega t) = \\cos(\\omega t - 90^\\circ)",
    "description": "The induced EMF lags or leads the magnetic flux by exactly 90° (quarter-cycle, T/4). When flux is maximum, EMF is zero; when flux is zero, EMF magnitude is at its peak.",
    "variables": [
      {
        "symbol": "\\Delta\\phi",
        "meaning": "Phase difference",
        "unit": "90^\\circ \\text{ or } \\pi/2 \\text{ rad}"
      }
    ],
    "validity": [
      "Uniform constant speed sinusoidal generator"
    ],
    "signConvention": "Flux Extrema (t = 0, T/2): Coil plane ⊥ B, Φ = ±max, dΦ/dt = 0 => E = 0. Flux Zeros (t = T/4, 3T/4): Coil plane || B, Φ = 0, |dΦ/dt| = max => |E| = E_max.",
    "whenToUse": "Analyzing generator waveform graphs, identifying coil orientation at zero/peak EMF.",
    "examInsight": "TOP IISER QUESTION: 'When is the induced EMF in an AC generator at its maximum?' Answer: When the plane of the coil is PARALLEL to the magnetic field (flux = 0)!",
    "relatedIds": [
      "f20_ac_generator_instantaneous_flux",
      "f20_ac_generator_instantaneous_emf"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_ac_generator_rms_emf",
    "name": "Root-Mean-Square (RMS) EMF of Sinusoidal Output",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Parameters",
    "type": "equation",
    "latex": "\\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_{\\max}}{\\sqrt{2}} \\approx 0.7071 \\, \\mathcal{E}_{\\max}",
    "description": "The effective root-mean-square value of the sinusoidal induced voltage, representing the equivalent DC voltage that delivers identical thermal power to a resistor.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{rms}}",
        "meaning": "RMS electromotive force",
        "unit": "\\text{V}"
      },
      {
        "symbol": "\\mathcal{E}_{\\max}",
        "meaning": "Peak EMF amplitude",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Pure sinusoidal waveform with zero DC bias"
    ],
    "signConvention": "RMS is always positive scalar voltage. Standard household 220 V is E_rms (peak is 220 × √2 ≈ 311 V).",
    "whenToUse": "AC voltmeter readings, power ratings, bridging to Chapter 21 (Alternating Current).",
    "examInsight": "AC voltmeters and ammeters measure RMS values, NEVER peak values!",
    "relatedIds": [
      "f20_generator_peak_emf_formula"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_cycle_average_zero",
    "name": "Average Induced EMF Over Complete Cycle",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Waveforms",
    "type": "theorem",
    "latex": "\\overline{\\mathcal{E}} = \\frac{1}{T} \\int_0^T \\mathcal{E}_{\\max} \\sin(\\omega t) \\, dt = 0",
    "description": "The algebraic average of the induced electromotive force over any integer number of complete cycles is strictly zero, because the positive and negative half-cycles are completely symmetric.",
    "variables": [
      {
        "symbol": "\\overline{\\mathcal{E}}",
        "meaning": "Average EMF over full period T",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Integer number of full periods (t = nT)"
    ],
    "signConvention": "Positive half-cycle area equals negative half-cycle area.",
    "whenToUse": "Answering full-cycle average questions (half-cycle average is 2 E_max / π ≈ 0.637 E_max).",
    "examInsight": "Over one full cycle: Average EMF = 0; Average current = 0; but Average Power is NOT zero (P_avg = E_rms I_rms > 0)!",
    "relatedIds": [
      "f20_ac_generator_instantaneous_emf",
      "f20_ac_generator_rms_emf"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f20_slip_rings_vs_commutator",
    "name": "Slip Rings vs Split-Ring Commutator Comparison",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Generator Construction",
    "type": "rule",
    "latex": "\\text{Slip Rings } \\implies \\text{Continuous Connection } \\implies \\text{AC Output}; \\quad \\text{Split-Ring } \\implies \\text{Commutation } \\implies \\text{Pulsating DC}",
    "description": "Slip rings maintain fixed continuous contact with the same coil ends throughout rotation, outputting pure alternating current. A split-ring commutator reverses contact every half-turn, converting AC to pulsating DC.",
    "variables": [
      {
        "symbol": "\\text{Slip Rings}",
        "meaning": "Two complete continuous metallic rings",
        "unit": "\\text{AC}"
      },
      {
        "symbol": "\\text{Split Ring}",
        "meaning": "Split commutator halves",
        "unit": "\\text{DC}"
      }
    ],
    "validity": [
      "Electromechanical rotary generators"
    ],
    "signConvention": "Slip rings = AC alternator. Split-ring = DC dynamo.",
    "whenToUse": "Crucial distinction tested in almost every IISER IAT entrance exam.",
    "examInsight": "Do not mix them up: Slip rings produce SINE wave AC. Split-ring commutators produce RECTIFIED pulsating DC!",
    "relatedIds": [
      "f20_ac_generator_components"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_resistive_current",
    "name": "Induced Current in Purely Resistive Load",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Load Circuit",
    "type": "equation",
    "latex": "I(t) = \\frac{\\mathcal{E}(t)}{R} = \\frac{\\mathcal{E}_{\\max}}{R} \\sin(\\omega t) = I_{\\max} \\sin(\\omega t)",
    "description": "Current delivered by an AC generator to an external purely resistive load of total resistance R (neglecting coil internal inductance). Current is in phase with induced EMF.",
    "variables": [
      {
        "symbol": "I(t)",
        "meaning": "Instantaneous current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_{\\max}",
        "meaning": "Peak current (E_max / R)",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Total circuit resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Purely resistive load (zero inductive reactance ωL << R)"
    ],
    "signConvention": "Current and EMF peak and cross zero simultaneously in a pure resistor.",
    "whenToUse": "Ideal AC generator connected to a heating element or resistor.",
    "examInsight": "In a purely resistive circuit, voltage and current are IN PHASE. (Inductive loads belong to Chapter 21: Alternating Current).",
    "relatedIds": [
      "f20_ac_generator_instantaneous_emf",
      "f20_generator_mechanical_power_input"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f20_generator_mechanical_power_input",
    "name": "Mechanical Power Input & Electromagnetic Reaction Torque",
    "module": "ac-generator",
    "moduleId": 7,
    "category": "Energy Conservation",
    "type": "equation",
    "latex": "\\tau_{\\text{counter}} = m_{\\text{coil}} B \\sin\\theta \\implies P_{\\text{mech}} = \\tau \\omega = I(t) \\mathcal{E}(t) = \\frac{\\mathcal{E}_{\\max}^2}{R} \\sin^2(\\omega t)",
    "description": "When load current I(t) flows, the magnetic field exerts a counter-torque τ_counter opposing rotation (Lenz's law). The mechanical drive must exert an equal forward torque, supplying mechanical power P = τω that precisely matches electrical power output.",
    "variables": [
      {
        "symbol": "\\tau_{\\text{counter}}",
        "meaning": "Counter-electromagnetic torque opposing rotation",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "P_{\\text{mech}}",
        "meaning": "Input mechanical power supplied by prime mover",
        "unit": "\\text{W}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular rotation speed",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Conservation of energy in closed generator system"
    ],
    "signConvention": "Average power over cycle: P_avg = (1/2) E_max² / R = E_rms I_rms.",
    "whenToUse": "Power plant turbines, explaining why turning a generator gets much harder when you connect a light bulb to it!",
    "examInsight": "Open Circuit vs Loaded Generator: When open (I = 0), counter-torque is ZERO, so spinning the generator is effortless. When a load is connected, current flows, creating counter-torque that requires intense mechanical power to maintain rotation!",
    "relatedIds": [
      "f20_generator_resistive_current",
      "f20_ac_generator_principle"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": true
  }
];

export const TABLE_01_FARADAY_HENRY: Table01_FaradayHenryItem[] = [
  {
    "experimentalSetup": "Magnet Approaching Coil (North Pole leading)",
    "fluxCondition": "Magnetic flux linkage increasing (dΛ/dt > 0)",
    "galvanometerResponse": "Transient deflection in one direction",
    "nearFacePolarity": "Acts as North Pole (Counterclockwise current)",
    "physicalRule": "Induced magnetic field opposes approaching magnet (Repulsion)"
  },
  {
    "experimentalSetup": "Magnet Withdrawing from Coil (North Pole)",
    "fluxCondition": "Magnetic flux linkage decreasing (dΛ/dt < 0)",
    "galvanometerResponse": "Transient deflection reverses direction",
    "nearFacePolarity": "Acts as South Pole (Clockwise current)",
    "physicalRule": "Induced magnetic field opposes departure (Attraction)"
  },
  {
    "experimentalSetup": "Stationary Magnet Inside/Near Coil",
    "fluxCondition": "Flux linkage is constant in time (dΛ/dt = 0)",
    "galvanometerResponse": "Zero deflection (pointer rests at center zero)",
    "nearFacePolarity": "No induced polarity (I = 0)",
    "physicalRule": "Static magnetic field alone produces ZERO induced EMF"
  },
  {
    "experimentalSetup": "Magnet Approaching (South Pole leading)",
    "fluxCondition": "Inward flux through near face increasing",
    "galvanometerResponse": "Opposite deflection to North pole approach",
    "nearFacePolarity": "Acts as South Pole (Clockwise current)",
    "physicalRule": "Reversing magnetic pole reverses induced current direction"
  },
  {
    "experimentalSetup": "Primary Current Switch-On (Closing Key)",
    "fluxCondition": "Primary field surges from 0 to steady (dI₁/dt > 0)",
    "galvanometerResponse": "Momentary kick in secondary galvanometer",
    "nearFacePolarity": "Secondary field opposes primary field growth",
    "physicalRule": "Mutual induction occurs without any physical moving parts"
  },
  {
    "experimentalSetup": "Primary Current Steady DC (Key closed)",
    "fluxCondition": "Primary current constant (dI₁/dt = 0)",
    "galvanometerResponse": "Zero deflection (pointer at zero)",
    "nearFacePolarity": "Zero secondary induced EMF (E₂ = 0)",
    "physicalRule": "Transformers cannot operate on steady direct current"
  },
  {
    "experimentalSetup": "Primary Current Switch-Off (Opening Key)",
    "fluxCondition": "Primary field collapses to 0 (dI₁/dt < 0)",
    "galvanometerResponse": "Sharp momentary deflection in opposite direction",
    "nearFacePolarity": "Secondary field reinforces dying primary field",
    "physicalRule": "Current collapse can produce high inductive voltage spikes"
  }
];

export const TABLE_02_MAGNETIC_FLUX: Table02_MagneticFluxItem[] = [
  {
    "fluxCategory": "Planar Surface (Uniform Field)",
    "formula": "\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta",
    "conditions": "Uniform field B over flat area A; θ with area normal n̂",
    "siUnit": "\\text{Wb (Weber) or T}\\cdot\\text{m}^2",
    "keyInsight": "θ is measured with SURFACE NORMAL, not with the surface plane"
  },
  {
    "fluxCategory": "General Surface (Non-Uniform Field)",
    "formula": "\\Phi_B = \\iint_S \\vec{B} \\cdot d\\vec{A}",
    "conditions": "Arbitrary curved or open surface S and varying B(x,y,z)",
    "siUnit": "\\text{Wb}",
    "keyInsight": "1 Weber = 1 T·m² = 1 V·s = 1 J/A = 10⁸ Maxwell"
  },
  {
    "fluxCategory": "Maximum Positive Flux",
    "formula": "\\Phi_{B, \\max} = +B A \\quad (\\theta = 0^\\circ)",
    "conditions": "B parallel to area normal n̂ (B perpendicular to surface plane)",
    "siUnit": "\\text{Wb}",
    "keyInsight": "Coil plane ⊥ B; maximum number of field lines thread surface"
  },
  {
    "fluxCategory": "Zero Flux Condition",
    "formula": "\\Phi_B = 0 \\quad (\\theta = 90^\\circ)",
    "conditions": "B perpendicular to normal n̂ (B parallel to surface plane)",
    "siUnit": "\\text{Wb}",
    "keyInsight": "Zero flux does NOT imply zero magnetic field! Field is tangential"
  },
  {
    "fluxCategory": "Maximum Negative Flux",
    "formula": "\\Phi_{B, \\min} = -B A \\quad (\\theta = 180^\\circ)",
    "conditions": "B antiparallel to normal n̂",
    "siUnit": "\\text{Wb}",
    "keyInsight": "Flipping coil from 0° to 180° gives net flux change ΔΦ = 2BA"
  },
  {
    "fluxCategory": "Total Flux Linkage",
    "formula": "\\Lambda = N \\Phi_B = N B A \\cos\\theta",
    "conditions": "N tightly wound identical turns",
    "siUnit": "\\text{Wb-turn or Wb}",
    "keyInsight": "Turns are dimensionless; dimensionally [Λ] = [Φ_B] = ML²T⁻²I⁻¹"
  },
  {
    "fluxCategory": "Closed Surface Flux (Gauss's Law)",
    "formula": "\\oint_S \\vec{B} \\cdot d\\vec{A} = 0",
    "conditions": "Any closed Gaussian boundary surface S",
    "siUnit": "\\text{Wb}",
    "keyInsight": "Net closed flux is ALWAYS zero (absence of magnetic monopoles)"
  }
];

export const TABLE_03_FARADAYS_LAW: Table03_FaradaysLawItem[] = [
  {
    "regime": "Universal Faraday's Law",
    "formula": "\\mathcal{E} = -\\frac{d\\Lambda}{dt}",
    "physicalMeaning": "Induced EMF equals negative rate of total flux linkage change",
    "units": "\\text{V (Volts) or Wb/s}"
  },
  {
    "regime": "N-Turn Coil Expression",
    "formula": "\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}",
    "physicalMeaning": "Series constructive addition of EMF across N identical turns",
    "units": "\\text{V}"
  },
  {
    "regime": "Average Induced EMF",
    "formula": "\\mathcal{E}_{\\text{avg}} = -N \\frac{\\Delta\\Phi_B}{\\Delta t} = -\\frac{\\Delta\\Lambda}{\\Delta t}",
    "physicalMeaning": "Average EMF evaluated over finite time interval Δt",
    "units": "\\text{V}"
  },
  {
    "regime": "Total Induced Charge",
    "formula": "\\Delta q = \\frac{|\\Delta\\Lambda|}{R} = \\frac{N |\\Delta\\Phi_B|}{R}",
    "physicalMeaning": "Charge flow depends ONLY on flux change, independent of speed/time",
    "units": "\\text{C (Coulombs)}"
  },
  {
    "regime": "Time-Varying Magnetic Field",
    "formula": "\\mathcal{E} = -N A \\cos\\theta \\frac{dB}{dt}",
    "physicalMeaning": "Stationary coil in varying field; creates non-conservative E-field",
    "units": "\\text{V}"
  },
  {
    "regime": "Time-Varying Loop Area",
    "formula": "\\mathcal{E} = -N B \\cos\\theta \\frac{dA}{dt}",
    "physicalMeaning": "Moving boundary (e.g. sliding rod on rails dA/dt = ℓv)",
    "units": "\\text{V}"
  },
  {
    "regime": "Rotating Armature Coil",
    "formula": "\\mathcal{E}(t) = N B A \\omega \\sin(\\omega t + \\phi_0)",
    "physicalMeaning": "Alternating sinusoidal voltage with peak value E_max = NBAω",
    "units": "\\text{V}"
  },
  {
    "regime": "Open Circuit vs Closed Circuit",
    "formula": "\\text{Open: } \\mathcal{E} \\ne 0, I = 0; \\quad \\text{Closed: } I = \\frac{\\mathcal{E}}{R}",
    "physicalMeaning": "EMF exists without current; current requires closed conducting path",
    "units": "\\text{V and A}"
  }
];

export const TABLE_04_LENZS_LAW: Table04_LenzsLawItem[] = [
  {
    "scenario": "Inward Field Increasing (⊗ Increasing)",
    "fluxChange": "\\Delta\\Phi_B \\text{ is Inward } (\\otimes)",
    "inducedField": "\\vec{B}_{\\text{ind}} \\text{ points Outward } (\\odot)",
    "currentDirection": "Counterclockwise (CCW)",
    "energyConservation": "Induced field opposes field buildup (resists source)"
  },
  {
    "scenario": "Inward Field Decreasing (⊗ Decreasing)",
    "fluxChange": "\\Delta\\Phi_B \\text{ is Outward } (\\odot)",
    "inducedField": "\\vec{B}_{\\text{ind}} \\text{ points Inward } (\\otimes)",
    "currentDirection": "Clockwise (CW)",
    "energyConservation": "Induced field reinforces decaying field (tends to sustain it)"
  },
  {
    "scenario": "Outward Field Increasing (⊙ Increasing)",
    "fluxChange": "\\Delta\\Phi_B \\text{ is Outward } (\\odot)",
    "inducedField": "\\vec{B}_{\\text{ind}} \\text{ points Inward } (\\otimes)",
    "currentDirection": "Clockwise (CW)",
    "energyConservation": "Induced field opposes flux growth"
  },
  {
    "scenario": "Outward Field Decreasing (⊙ Decreasing)",
    "fluxChange": "\\Delta\\Phi_B \\text{ is Inward } (\\otimes)",
    "inducedField": "\\vec{B}_{\\text{ind}} \\text{ points Outward } (\\odot)",
    "currentDirection": "Counterclockwise (CCW)",
    "energyConservation": "Induced field tends to maintain outward flux"
  },
  {
    "scenario": "Bar Magnet Approaching (N-pole)",
    "fluxChange": "Increasing flux toward near face",
    "inducedField": "Near face acts as North Pole",
    "currentDirection": "Counterclockwise (from magnet)",
    "energyConservation": "Work must be done by external agent against repulsive drag"
  },
  {
    "scenario": "Bar Magnet Receding (N-pole)",
    "fluxChange": "Decreasing flux from near face",
    "inducedField": "Near face acts as South Pole",
    "currentDirection": "Clockwise (from magnet)",
    "energyConservation": "Work must be done by external agent against attractive drag"
  },
  {
    "scenario": "Conductor Sliding on Rails",
    "fluxChange": "Enclosed circuit area changing",
    "inducedField": "Creates magnetic force F_drag = IℓB",
    "currentDirection": "Opposes expansion/contraction",
    "energyConservation": "Mechanical pulling power P = F·v equals Joule heat I²R"
  }
];

export const TABLE_05_MOTIONAL_EMF: Table05_MotionalEMFItem[] = [
  {
    "configuration": "Straight Conductor in Perpendicular Field",
    "formula": "|\\mathcal{E}| = B \\ell v",
    "conditions": "\\vec{v} \\perp \\vec{B} \\perp \\vec{\\ell} \\text{ (mutually orthogonal)}",
    "siUnit": "\\text{V}",
    "keyRule": "Positive terminal points along \\vec{v} \\times \\vec{B}"
  },
  {
    "configuration": "Sliding Rod on Rails (Induced Current)",
    "formula": "I = \\frac{B \\ell v}{R}",
    "conditions": "Closed circuit of total resistance R",
    "siUnit": "\\text{A}",
    "keyRule": "Current flows from - to + inside rod (like battery)"
  },
  {
    "configuration": "Magnetic Retarding Drag Force",
    "formula": "F_{\\text{drag}} = \\frac{B^2 \\ell^2 v}{R}",
    "conditions": "Passive closed circuit at speed v",
    "siUnit": "\\text{N}",
    "keyRule": "Acts strictly opposite to velocity v"
  },
  {
    "configuration": "Mechanical Power Input",
    "formula": "P_{\\text{mech}} = F_{\\text{drag}} v = \\frac{B^2 \\ell^2 v^2}{R}",
    "conditions": "Applied force balances drag (constant v)",
    "siUnit": "\\text{W (Watts)}",
    "keyRule": "Scales quadratically with speed: P ∝ v²"
  },
  {
    "configuration": "Joule Heat Power Dissipation",
    "formula": "P_{\\text{Joule}} = I^2 R = \\frac{B^2 \\ell^2 v^2}{R}",
    "conditions": "Purely resistive circuit",
    "siUnit": "\\text{W}",
    "keyRule": "P_mech strictly equals P_Joule (energy conservation)"
  },
  {
    "configuration": "Rotating Rod About One End",
    "formula": "|\\mathcal{E}| = \\frac{1}{2} B \\omega \\ell^2",
    "conditions": "Pivoted at endpoint, rotates in plane ⊥ B",
    "siUnit": "\\text{V}",
    "keyRule": "Average linear velocity is v_avg = ωℓ/2"
  },
  {
    "configuration": "Rotating Rod About Midpoint",
    "formula": "V_{\\text{tip1}} - V_{\\text{tip2}} = 0",
    "conditions": "Pivoted at center, symmetrical rotation",
    "siUnit": "\\text{V}",
    "keyRule": "Zero potential difference between extreme tips"
  }
];

export const TABLE_06_INDUCTANCE: Table06_InductanceItem[] = [
  {
    "quantity": "Self-Inductance Definition",
    "formula": "L = \\frac{\\Lambda}{I} = \\frac{N \\Phi_B}{I}",
    "conditions": "Linear medium (B ∝ I), constant geometry",
    "siUnit": "\\text{H (Henry) or Wb/A}",
    "keyRule": "Electrical inertia; independent of current in linear media"
  },
  {
    "quantity": "Self-Induced Back EMF",
    "formula": "\\mathcal{E}_L = -L \\frac{dI}{dt}",
    "conditions": "Constant inductance L",
    "siUnit": "\\text{V}",
    "keyRule": "Opposes CHANGE in current; zero back-EMF for steady DC"
  },
  {
    "quantity": "Ideal Long Solenoid (Air Core)",
    "formula": "L = \\frac{\\mu_0 N^2 A}{\\ell} = \\mu_0 n^2 A \\ell = \\mu_0 n^2 V",
    "conditions": "Length ℓ >> radius r; turns per unit length n = N/ℓ",
    "siUnit": "\\text{H}",
    "keyRule": "Scales as N²: doubling turns quadruples inductance"
  },
  {
    "quantity": "Solenoid with Magnetic Core",
    "formula": "L = \\mu_r L_0 = \\frac{\\mu_0 \\mu_r N^2 A}{\\ell}",
    "conditions": "Soft ferromagnetic core filling active volume",
    "siUnit": "\\text{H}",
    "keyRule": "Increases inductance by relative permeability factor μ_r"
  },
  {
    "quantity": "Mutual Inductance Definition",
    "formula": "M = \\frac{\\Lambda_{21}}{I_1} = \\frac{N_2 \\Phi_{21}}{I_1}",
    "conditions": "Linear media, fixed relative geometry",
    "siUnit": "\\text{H}",
    "keyRule": "Reciprocal: M₁₂ = M₂₁ = M (Neumann reciprocity)"
  },
  {
    "quantity": "Mutual Induced EMF",
    "formula": "\\mathcal{E}_2 = -M \\frac{dI_1}{dt}",
    "conditions": "Time-varying current in primary coil",
    "siUnit": "\\text{V}",
    "keyRule": "Zero secondary EMF when primary current is steady"
  },
  {
    "quantity": "Coaxial Long Solenoids Mutual Inductance",
    "formula": "M = \\frac{\\mu_0 N_1 N_2 A_{\\text{inner}}}{\\ell}",
    "conditions": "Coaxial geometry; length ℓ >> r",
    "siUnit": "\\text{H}",
    "keyRule": "Uses area of the INNER solenoid A_inner"
  },
  {
    "quantity": "Coupling Coefficient (k-Factor)",
    "formula": "\\kappa_c = \\frac{|M|}{\\sqrt{L_1 L_2}} \\quad (0 \\le \\kappa_c \\le 1)",
    "conditions": "Passive linear inductors",
    "siUnit": "\\text{dimensionless}",
    "keyRule": "M_max = √(L₁ L₂); κ = 1 is ideal tight coupling"
  },
  {
    "quantity": "Energy Stored in Inductor",
    "formula": "U_L = \\frac{1}{2} L I^2",
    "conditions": "Linear inductor carrying current I",
    "siUnit": "\\text{J (Joules)}",
    "keyRule": "Stored in magnetic field; scales quadratically with current"
  },
  {
    "quantity": "Magnetic Energy Density",
    "formula": "u_B = \\frac{B^2}{2\\mu_0} \\quad (\\text{Vacuum})",
    "conditions": "Field volume V in free space",
    "siUnit": "\\text{J/m}^3",
    "keyRule": "Energy per volume; dual to electric energy density (1/2)ε₀E²"
  }
];

export const TABLE_07_AC_GENERATOR: Table07_ACGeneratorItem[] = [
  {
    "metric": "Instantaneous Magnetic Flux",
    "formula": "\\Lambda(t) = N B A \\cos(\\omega t + \\phi_0)",
    "phaseState": "Cosine waveform (starts at maximum if φ₀ = 0)",
    "siUnit": "\\text{Wb-turn}",
    "keyRule": "Maximum flux when coil plane is perpendicular to B"
  },
  {
    "metric": "Instantaneous Induced EMF",
    "formula": "\\mathcal{E}(t) = N B A \\omega \\sin(\\omega t + \\phi_0)",
    "phaseState": "Sine waveform (90° shifted from flux)",
    "siUnit": "\\text{V}",
    "keyRule": "Alternates polarity each half-turn (T/2)"
  },
  {
    "metric": "Peak (Maximum) EMF",
    "formula": "\\mathcal{E}_{\\max} = N B A \\omega = 2\\pi N B A f",
    "phaseState": "Peak voltage amplitude",
    "siUnit": "\\text{V}",
    "keyRule": "Doubling angular speed ω doubles peak EMF"
  },
  {
    "metric": "Angular Frequency & Frequency",
    "formula": "\\omega = 2\\pi f = \\frac{2\\pi}{T}",
    "phaseState": "Rotational speed in rad/s vs cycles in Hz",
    "siUnit": "\\text{rad/s and Hz}",
    "keyRule": "In India, grid f = 50 Hz, ω ≈ 314.16 rad/s, T = 20 ms"
  },
  {
    "metric": "Quarter-Cycle Phase Relationship",
    "formula": "\\Phi = \\text{Max} \\iff \\mathcal{E} = 0; \\quad \\Phi = 0 \\iff |\\mathcal{E}| = \\mathcal{E}_{\\max}",
    "phaseState": "Quarter-cycle (90° / π/2 rad) time lag",
    "siUnit": "\\text{dimensionless}",
    "keyRule": "EMF is maximum when coil plane is PARALLEL to B"
  },
  {
    "metric": "Root-Mean-Square (RMS) EMF",
    "formula": "\\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_{\\max}}{\\sqrt{2}} \\approx 0.7071 \\, \\mathcal{E}_{\\max}",
    "phaseState": "Effective heating equivalent voltage",
    "siUnit": "\\text{V}",
    "keyRule": "AC voltmeters read RMS voltage (220 V RMS -> 311 V peak)"
  },
  {
    "metric": "Full-Cycle Average EMF",
    "formula": "\\overline{\\mathcal{E}} = 0",
    "phaseState": "Symmetric positive and negative half-cycles",
    "siUnit": "\\text{V}",
    "keyRule": "Net charge transferred over full cycle is zero"
  },
  {
    "metric": "Slip Rings vs Commutator",
    "formula": "\\text{Slip Rings } \\to \\text{AC}; \\quad \\text{Split-Ring } \\to \\text{Pulsating DC}",
    "phaseState": "Electromechanical contact mechanism",
    "siUnit": "\\text{Mechanical}",
    "keyRule": "Slip rings preserve pure AC waveform for external load"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-20-01",
    "title": "Static Magnetic Field vs Time-Varying Flux",
    "category": "The Experiments of Faraday and Henry",
    "severity": "critical",
    "description": "A stationary loop placed in an extremely strong but steady static magnetic field experiences zero induced EMF and zero induced current.",
    "correctRule": "\\mathcal{E} = -d\\Phi_B/dt = 0 \\text{ when } \\vec{B} \\text{ and } \\vec{A} \\text{ are strictly constant in time.}",
    "wrongAssumption": "Assuming that placing a coil in a 10 T superconducting magnet will generate continuous electrical power.",
    "trapScenario": "A student places a 500-turn coil inside a static 5.0 T MRI magnet and expects a voltmeter across the open ends to read high voltage."
  },
  {
    "id": "trap-20-02",
    "title": "Changing Flux Linkage Condition",
    "category": "The Experiments of Faraday and Henry",
    "severity": "critical",
    "description": "Induced EMF requires a nonzero time derivative of flux linkage dLambda/dt. A spatial gradient alone with a stationary loop does not induce EMF.",
    "correctRule": "\\mathcal{E} = -\\frac{d\\Lambda}{dt} \\neq 0 \\iff \\frac{d}{dt}(N\\Phi_B) \\neq 0.",
    "wrongAssumption": "Believing that an inhomogeneous B-field produces an induced current in a stationary loop.",
    "trapScenario": "A loop sits motionless in a nonuniform magnetic field B(x) = B_0 x. Since dB/dt = 0 and dx/dt = 0, dPhi/dt = 0 and induced EMF is exactly 0."
  },
  {
    "id": "trap-20-03",
    "title": "Approaching Magnet Induces EMF Only During Motion",
    "category": "The Experiments of Faraday and Henry",
    "severity": "high",
    "description": "When a bar magnet moves toward a coil, galvanometer needle deflects only while the magnet is in motion. The instant it stops, deflection vanishes.",
    "correctRule": "\\mathcal{E}(t) \\propto v_{\\text{relative}}(t); \\text{ when } v_{\\text{rel}} = 0, \\mathcal{E} = 0.",
    "wrongAssumption": "Assuming galvanometer needle remains deflected once the magnet has reached the center of the coil.",
    "trapScenario": "A magnet is plunged into a solenoid and held fixed at its center. The deflection kicks momentarily and immediately drops back to zero."
  },
  {
    "id": "trap-20-04",
    "title": "Reversing Magnet Motion Reverses Induced Current",
    "category": "The Experiments of Faraday and Henry",
    "severity": "high",
    "description": "Moving a North pole toward a coil induces an anti-clockwise current (repelling N-pole). Moving the North pole away induces a clockwise current (attracting N-pole).",
    "correctRule": "\\text{Sign of } \\mathcal{E} = -\\operatorname{sgn}(d\\Phi/dt) \\text{ flips when } \\vec{v}_{\\text{rel}} \\to -\\vec{v}_{\\text{rel}}.",
    "wrongAssumption": "Thinking the direction of induced current depends solely on which pole faces the coil, irrespective of motion direction.",
    "trapScenario": "With the North pole facing the coil, approaching yields leftward needle deflection; withdrawing yields rightward needle deflection."
  },
  {
    "id": "trap-20-05",
    "title": "Mutual Induction via Changing Primary Current",
    "category": "The Experiments of Faraday and Henry",
    "severity": "high",
    "description": "Current in secondary coil C2 is induced by varying current in primary coil C1 (e.g. closing or opening tap key, or altering rheostat resistance).",
    "correctRule": "\\mathcal{E}_2 = -M \\frac{dI_1}{dt}.",
    "wrongAssumption": "Believing secondary EMF is proportional to primary current I1 rather than its time-rate of change dI1/dt.",
    "trapScenario": "A large 10 A steady DC current flows in coil 1; secondary galvanometer reads exactly zero. Tapping a key inducing a rapid dI1/dt produces large kicks."
  },
  {
    "id": "trap-20-06",
    "title": "Steady Primary Current in Fixed Secondary",
    "category": "The Experiments of Faraday and Henry",
    "severity": "medium",
    "description": "Even if primary current is 1000 A, if dI1/dt = 0 and both coils are rigid and stationary, secondary induced EMF is identically zero.",
    "correctRule": "\\mathcal{E}_2 = -M \\times 0 = 0 \\text{ when } I_1 = \\text{const}.",
    "wrongAssumption": "Confusing magnetic field magnitude with rate of change of magnetic field.",
    "trapScenario": "IAT question asks for secondary EMF when steady 5 A current flows through primary. Correct answer is 0 V."
  },
  {
    "id": "trap-20-07",
    "title": "Magnetic Flux is an Oriented Scalar",
    "category": "Magnetic Flux",
    "severity": "critical",
    "description": "Magnetic flux \\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta is a scalar with sign determined by the chosen surface normal \\hat{n}. It is not a vector.",
    "correctRule": "\\Phi_B \\in \\mathbb{R}, \\quad [\\Phi_B] = \\text{Wb} = \\text{T}\\cdot\\text{m}^2.",
    "wrongAssumption": "Treating magnetic flux as a vector directed along the magnetic field lines.",
    "trapScenario": "Adding fluxes through adjacent faces of a cube as vectors instead of algebraic scalar sum."
  },
  {
    "id": "trap-20-08",
    "title": "SI Unit of Magnetic Flux: Weber vs Tesla",
    "category": "Magnetic Flux",
    "severity": "medium",
    "description": "Flux unit is Weber (Wb) or Volt-second (V*s). Magnetic field (flux density) is Tesla (T = Wb/m^2). Never confuse flux with field strength.",
    "correctRule": "1\\ \\text{Wb} = 1\\ \\text{T}\\cdot\\text{m}^2 = 1\\ \\text{V}\\cdot\\text{s} = 1\\ \\text{J}\\cdot\\text{A}^{-1}.",
    "wrongAssumption": "Stating that a flux of 2 Tesla passes through a loop.",
    "trapScenario": "Options in an IISER dimension matching question interchange [Wb] = M L^2 T^-2 I^-1 with [T] = M T^-2 I^-1."
  },
  {
    "id": "trap-20-09",
    "title": "Angle Theta is with Normal, Not with Loop Plane",
    "category": "Magnetic Flux",
    "severity": "critical",
    "description": "In Phi = B A cos(theta), theta is the angle between B and the normal vector n_hat (perpendicular to loop plane). If B makes angle alpha with the plane, theta = 90 - alpha.",
    "correctRule": "\\Phi_B = B A \\cos\\theta = B A \\sin\\alpha, \\quad \\theta + \\alpha = 90^\\circ.",
    "wrongAssumption": "Directly plugging in the angle between the magnetic field and the surface of the coil.",
    "trapScenario": "Problem states: 'B is inclined at 30 deg to the plane of the coil'. Incorrect: cos(30 deg). Correct: cos(60 deg) = sin(30 deg) = 0.5."
  },
  {
    "id": "trap-20-10",
    "title": "Flux per Turn vs Total Flux Linkage Lambda",
    "category": "Magnetic Flux",
    "severity": "high",
    "description": "For an N-turn tightly wound coil, total flux linkage Lambda = N * Phi_turn. Induced EMF is -dLambda/dt = -N dPhi/dt.",
    "correctRule": "\\Lambda = N \\Phi_B \\implies \\mathcal{E} = -\\frac{d\\Lambda}{dt} = -N\\frac{d\\Phi_B}{dt}.",
    "wrongAssumption": "Calculating induced EMF for an N-turn coil using only single-turn flux without multiplying by N.",
    "trapScenario": "A 200-turn coil experiences dPhi/dt = 0.05 Wb/s. Induced EMF is -200 * 0.05 = -10 V, not -0.05 V."
  },
  {
    "id": "trap-20-11",
    "title": "Faraday Law Involves Time Derivative, Not Instantaneous Flux",
    "category": "Faraday's Law of Induction",
    "severity": "critical",
    "description": "Induced EMF is strictly determined by the time derivative of flux dPhi/dt, not the instantaneous value of Phi. Large Phi with dPhi/dt = 0 gives E = 0.",
    "correctRule": "\\mathcal{E}(t) = -\\frac{d\\Phi_B(t)}{dt}.",
    "wrongAssumption": "Believing high flux implies high EMF.",
    "trapScenario": "When Phi(t) reaches its peak (dPhi/dt = 0), induced EMF is exactly zero."
  },
  {
    "id": "trap-20-12",
    "title": "Minus Sign in Faraday's Law Denotes Lenz's Direction",
    "category": "Faraday's Law of Induction",
    "severity": "high",
    "description": "The negative sign in E = -dPhi/dt expresses Lenz's law (reaction against flux change). It does not mean EMF is always numerically negative.",
    "correctRule": "\\text{If } \\frac{d\\Phi}{dt} < 0, \\quad \\mathcal{E} = -\\left(-\\left|\\frac{d\\Phi}{dt}\\right|\\right) = +\\left|\\frac{d\\Phi}{dt}\\right| > 0.",
    "wrongAssumption": "Assuming induced EMF must always be a negative number.",
    "trapScenario": "When magnetic flux decreases through a loop, the induced EMF acts in the positive orientation (reinforcing flux)."
  },
  {
    "id": "trap-20-13",
    "title": "Rapid Flux Change Yields Huge EMF Even with Small Delta Phi",
    "category": "Faraday's Law of Induction",
    "severity": "high",
    "description": "Because E = -Delta Phi / Delta t, an extremely small flux change occurring over microseconds generates massive transient voltages (sparking in inductive switches).",
    "correctRule": "|\\mathcal{E}| = \\frac{|\\Delta\\Phi|}{\\Delta t} \\to \\infty \\text{ as } \\Delta t \\to 0.",
    "wrongAssumption": "Assuming a small Delta Phi can never produce high voltage.",
    "trapScenario": "Opening a DC circuit breaker rapidly causes Delta t ~ 1 ms, generating thousands of volts of inductive back-EMF and dielectric arcing."
  },
  {
    "id": "trap-20-14",
    "title": "Constant Nonzero Flux Produces Zero EMF",
    "category": "Faraday's Law of Induction",
    "severity": "medium",
    "description": "If Phi_B = 1000 Wb (constant), dPhi_B/dt = 0, so E = 0. Flux must vary with time to induce EMF.",
    "correctRule": "\\frac{d}{dt}(\\text{constant}) = 0 \\implies \\mathcal{E} = 0.",
    "wrongAssumption": "Thinking steady magnetic flux maintains an ongoing current in a closed loop.",
    "trapScenario": "A loop rotating in a magnetic field parallel to its axis of rotation maintains constant flux, so E = 0."
  },
  {
    "id": "trap-20-15",
    "title": "Zero Flux Instant with Maximum Induced EMF",
    "category": "Faraday's Law of Induction",
    "severity": "critical",
    "description": "In an AC generator, when the coil plane is parallel to B, flux Phi = 0, but dPhi/dt is at its maximum, producing peak EMF E_max.",
    "correctRule": "\\Phi(t) = \\Phi_0 \\cos\\omega t = 0 \\implies \\left|\\frac{d\\Phi}{dt}\\right| = \\Phi_0 \\omega \\sin\\omega t = \\Phi_0 \\omega = \\text{Maximum}.",
    "wrongAssumption": "Assuming EMF is zero whenever flux is zero.",
    "trapScenario": "In an alternator, maximum voltage output occurs exactly when coil plane sweeps parallel to magnetic field lines (zero flux passing through)."
  },
  {
    "id": "trap-20-16",
    "title": "Induced EMF vs Induced Current (Open Circuit)",
    "category": "Faraday's Law of Induction",
    "severity": "critical",
    "description": "Induced EMF exists across the terminals of an open conductor whenever flux changes. However, induced current requires a closed conducting loop.",
    "correctRule": "\\mathcal{E} = -\\frac{d\\Phi}{dt} \\neq 0, \\quad I = \\frac{\\mathcal{E}}{R} = 0 \\text{ when } R \\to \\infty.",
    "wrongAssumption": "Claiming no EMF exists if the loop is broken or circuit is open.",
    "trapScenario": "A straight airplane wing flying through Earth's B-field develops motional EMF between wingtips, but zero steady current because circuit is open."
  },
  {
    "id": "trap-20-17",
    "title": "Charge Flow in Induction is Independent of Time Elapsed",
    "category": "Faraday's Law of Induction",
    "severity": "high",
    "description": "Total induced charge q = Delta Lambda / R depends only on net change in flux and circuit resistance, completely independent of how fast or slow the change occurred.",
    "correctRule": "q = \\int I\\, dt = \\int \\frac{|\\mathcal{E}|}{R} dt = \\frac{\\Delta\\Lambda}{R}.",
    "wrongAssumption": "Thinking pulling a coil out of a magnetic field quickly transfers more total charge than pulling it out slowly.",
    "trapScenario": "Current is larger if pulled quickly (I ~ 1/Dt), but duration is smaller (Dt), making integral I*dt = DPhi/R invariant."
  },
  {
    "id": "trap-20-18",
    "title": "Lenz's Law Opposes the Change in Flux, Not the Flux Itself",
    "category": "Lenz's Law and Conservation of Energy",
    "severity": "critical",
    "description": "Lenz's law dictates that induced current creates an induced magnetic field B_ind that opposes the change dPhi/dt. If flux is decreasing, B_ind aids original B.",
    "correctRule": "\\vec{B}_{\\text{ind}} \\parallel -\\frac{d\\vec{B}}{dt}; \\quad \\text{if } \\frac{d\\Phi}{dt} < 0, \\ \\vec{B}_{\\text{ind}} \\parallel \\vec{B}_{\\text{ext}}.",
    "wrongAssumption": "Assuming induced magnetic field always opposes the external magnetic field direction.",
    "trapScenario": "A magnetic field pointing out of page is decreasing in strength. Induced current circulates counter-clockwise to produce outward B_ind to counteract decrease."
  },
  {
    "id": "trap-20-19",
    "title": "Approaching vs Receding Magnetic Poles",
    "category": "Lenz's Law and Conservation of Energy",
    "severity": "high",
    "description": "Approaching North pole induces North polarity (repulsion, opposing approach). Receding North pole induces South polarity (attraction, opposing withdrawal).",
    "correctRule": "F_{\\text{magnetic}} \\text{ always opposes relative velocity } \\vec{v}_{\\text{rel}}.",
    "wrongAssumption": "Assuming an approaching North pole and receding North pole induce currents in the same direction.",
    "trapScenario": "Dropping a magnet through a copper pipe: it is repelled from below as it enters, and attracted from above as it exits; both effects slow its descent."
  },
  {
    "id": "trap-20-20",
    "title": "Clockwise vs Counter-Clockwise Depends on Observer Viewpoint",
    "category": "Lenz's Law and Conservation of Energy",
    "severity": "medium",
    "description": "Always specify the observer's viewpoint when stating clockwise or counter-clockwise current. Viewed from opposite sides, clockwise becomes counter-clockwise.",
    "correctRule": "\\text{Circulation sense flips under parity inversion of viewing direction: } \\hat{k} \\to -\\hat{k}.",
    "wrongAssumption": "Stating current is 'clockwise' without stating which face of the loop is observed.",
    "trapScenario": "Looking from magnet side vs looking from rear side of the coil gives opposite rotational conventions for the same physical current."
  },
  {
    "id": "trap-20-21",
    "title": "Mechanical Work Matches Joule Dissipation Exactly",
    "category": "Lenz's Law and Conservation of Energy",
    "severity": "critical",
    "description": "Lenz's law is the electromagnetic manifestation of Conservation of Energy. Mechanical work done against magnetic drag exactly equals Joule heating in the circuit.",
    "correctRule": "P_{\\text{mech}} = F_{\\text{ext}} v = \\left(\\frac{B^2\\ell^2 v}{R}\\right) v = \\frac{B^2\\ell^2 v^2}{R} = I^2 R = P_{\\text{Joule}}.",
    "wrongAssumption": "Thinking induced electrical power is free energy created out of nothing.",
    "trapScenario": "If induced current aided the flux change, the rod would self-accelerate without external force, violating the First Law of Thermodynamics."
  },
  {
    "id": "trap-20-22",
    "title": "Eddy Currents and Electromagnetic Damping",
    "category": "Lenz's Law and Conservation of Energy",
    "severity": "high",
    "description": "Bulk metallic sheets oscillating in magnetic fields experience eddy currents that exert retarding Lorentz torques, converting kinetic energy into heat.",
    "correctRule": "\\vec{F} = \\vec{J}_{\\text{eddy}} \\times \\vec{B}; \\quad \\text{Laminations break loops, reducing } I_{\\text{eddy}} \\propto (\\text{strip width})^2.",
    "wrongAssumption": "Thinking slotting a metallic plate reduces eddy damping by increasing electrical resistance uniformly.",
    "trapScenario": "Solid copper pendulum stops swinging between magnet poles almost immediately; slotted comb-like pendulum swings freely for many cycles."
  },
  {
    "id": "trap-20-23",
    "title": "Lorentz Force Origin of Motional EMF",
    "category": "Motional Electromotive Force",
    "severity": "critical",
    "description": "Motional EMF arises from magnetic Lorentz force F_B = q(v x B) on free conduction electrons moving with the conductor velocity v through static field B.",
    "correctRule": "\\vec{E}_{\\text{eff}} = \\vec{v} \\times \\vec{B} \\implies \\mathcal{E} = \\int (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{\\ell}.",
    "wrongAssumption": "Believing motional EMF requires a non-conservative electric field induced in space.",
    "trapScenario": "In motional EMF, B is purely static; charges experience Lorentz force simply because the conductor is in mechanical motion through space."
  },
  {
    "id": "trap-20-24",
    "title": "Formula E = B*l*v Requires Orthogonal Geometry",
    "category": "Motional Electromotive Force",
    "severity": "high",
    "description": "The scalar formula E = B l v holds only when v, B, and the rod length vector l are mutually perpendicular. General formula is E = (v x B) . l.",
    "correctRule": "\\mathcal{E} = (\\vec{v} \\times \\vec{B}) \\cdot \\vec{\\ell} = B \\ell v \\sin\\theta_{vB} \\cos\\theta_{(v\\times B),\\ell}.",
    "wrongAssumption": "Applying E = B l v when a rod moves parallel to its own length or parallel to the magnetic field.",
    "trapScenario": "If a rod moves parallel to B (v || B), v x B = 0, so motional EMF is identically zero regardless of rod length or speed."
  },
  {
    "id": "trap-20-25",
    "title": "Reversing Rod Velocity Reverses Terminal Polarity",
    "category": "Motional Electromotive Force",
    "severity": "medium",
    "description": "High potential end is determined by direction of v x B. Positive charges are pushed toward (v x B). If v reverses, high potential end flips.",
    "correctRule": "\\vec{E}_{\\text{hall}} = -(\\vec{v} \\times \\vec{B}); \\quad V_{\\text{high}} \\text{ is at the end toward which } \\vec{v} \\times \\vec{B} \\text{ points.}",
    "wrongAssumption": "Using right-hand rule incorrectly and confusing electron deflection with positive charge potential.",
    "trapScenario": "Electrons are pushed opposite to v x B, accumulating at the negative end and leaving an excess of positive ions at the v x B end."
  },
  {
    "id": "trap-20-26",
    "title": "Terminal Velocity of Sliding Rod on Inclined Rails",
    "category": "Motional Electromotive Force",
    "severity": "high",
    "description": "A rod sliding down inclined frictionless rails under gravity accelerates until magnetic drag force equals the component of gravity along the incline.",
    "correctRule": "mg\\sin\\theta = F_{\\text{drag}} = \\frac{B^2\\ell^2 v_{\\text{term}}\\cos^2\\theta}{R} \\implies v_{\\text{term}} = \\frac{mg R \\sin\\theta}{B^2\\ell^2 \\cos^2\\theta}.",
    "wrongAssumption": "Assuming the rod accelerates indefinitely with acceleration g sin(theta).",
    "trapScenario": "As velocity increases, induced EMF E = B l v cos(theta) increases, driving larger current and stronger upward magnetic braking force until a = 0."
  },
  {
    "id": "trap-20-27",
    "title": "Rotating Rod EMF is 1/2 B omega l^2, Not B omega l",
    "category": "Motional Electromotive Force",
    "severity": "critical",
    "description": "For a conducting rod of length l rotating with angular speed omega pivoted at one end in normal field B, speed varies linearly from 0 to omega*l, giving average speed (omega*l)/2.",
    "correctRule": "\\mathcal{E} = \\int_0^\\ell (\\omega r B)\\, dr = \\frac{1}{2} B \\omega \\ell^2.",
    "wrongAssumption": "Using linear velocity of the tip v = omega*l directly in B*l*v without integrating over the length.",
    "trapScenario": "Tip speed is omega*l, pivot speed is 0. Using E = B*l*(omega*l) gives double the correct answer. The correct factor is 1/2."
  },
  {
    "id": "trap-20-28",
    "title": "Center-Pivoted Rotating Rod Has Zero Net EMF Between Ends",
    "category": "Motional Electromotive Force",
    "severity": "high",
    "description": "For a rod of length 2l rotating about its midpoint, both halves have identical radial EMF directed outwards from center. EMF between both tips is zero!",
    "correctRule": "\\mathcal{E}_{\\text{tip-center}} = \\frac{1}{2}B\\omega\\ell^2, \\quad \\mathcal{E}_{\\text{tip1-tip2}} = \\mathcal{E}_{\\text{tip1}} - \\mathcal{E}_{\\text{tip2}} = 0.",
    "wrongAssumption": "Assuming EMF across the full rod of length 2l is 1/2 B omega (2l)^2 = 2 B omega l^2.",
    "trapScenario": "Both tips are at the same high potential relative to the center pivot, so the potential difference between the two outer ends is exactly zero."
  },
  {
    "id": "trap-20-29",
    "title": "Self-Inductance Back EMF Opposes Current Change, Not Current",
    "category": "Inductance",
    "severity": "critical",
    "description": "Self-induced back EMF E_L = -L(dI/dt) opposes the rate of change of current. When current is increasing (dI/dt > 0), E_L opposes I. When current is decreasing (dI/dt < 0), E_L aids I!",
    "correctRule": "\\mathcal{E}_L = -L \\frac{dI}{dt}; \\quad \\text{if } \\frac{dI}{dt} < 0, \\ \\mathcal{E}_L > 0 \\text{ (forward EMF keeping current flowing)}.",
    "wrongAssumption": "Assuming back EMF always points opposite to the direction of current flow.",
    "trapScenario": "When breaking a DC inductive circuit, dI/dt is large and negative, producing a huge positive forward EMF that sustains an electric arc across switch contacts."
  },
  {
    "id": "trap-20-30",
    "title": "Self-Inductance Scales with N^2, Not N",
    "category": "Inductance",
    "severity": "critical",
    "description": "Self-inductance of an ideal long solenoid is L = mu_0 N^2 A / l = mu_0 n^2 A l. Doubling the number of turns at fixed length quadruples inductance.",
    "correctRule": "L = \\frac{\\Lambda}{I} = \\frac{N (B A)}{I} = \\frac{N (\\mu_0 (N/\\ell) I A)}{I} = \\frac{\\mu_0 N^2 A}{\\ell} \\propto N^2.",
    "wrongAssumption": "Thinking doubling the turns of a solenoid doubles its inductance.",
    "trapScenario": "Doubling N doubles the magnetic field produced per ampere AND doubles the number of turns linking that field, yielding a factor of 2 * 2 = 4."
  },
  {
    "id": "trap-20-31",
    "title": "Mutual Inductance Reciprocity: M12 = M21",
    "category": "Inductance",
    "severity": "high",
    "description": "Neumann reciprocity theorem guarantees that mutual inductance between two circuits is strictly symmetric: M_12 = M_21 = M, regardless of shapes, turns, or sizes.",
    "correctRule": "M_{12} = M_{21} = M = \\frac{\\mu_0}{4\\pi} \\oint_1 \\oint_2 \\frac{d\\vec{\\ell}_1 \\cdot d\\vec{\\ell}_2}{r_{12}}.",
    "wrongAssumption": "Believing a 1000-turn coil has greater mutual inductance with a 10-turn coil than vice versa.",
    "trapScenario": "Calculating flux linkage in coil 1 due to current in coil 2 gives the exact same mutual coefficient M as calculating flux in coil 2 due to coil 1."
  },
  {
    "id": "trap-20-32",
    "title": "Coaxial Solenoids Mutual Inductance Uses Inner Area",
    "category": "Inductance",
    "severity": "high",
    "description": "For two coaxial solenoids where solenoid 1 is inside solenoid 2 (r1 < r2), mutual inductance is M = mu_0 n1 n2 (pi r1^2) l. Always use the inner solenoid area.",
    "correctRule": "M = \\mu_0 n_1 n_2 A_{\\text{inner}} \\ell, \\quad A_{\\text{inner}} = \\pi r_1^2 \\ (\\text{since } B_2 \\text{ only permeates area } A_1 \\text{ where turns 1 exist}).",
    "wrongAssumption": "Using the larger outer solenoid cross-sectional area A2 in the mutual inductance formula.",
    "trapScenario": "Magnetic flux from outer solenoid outside the inner solenoid does not link the inner coil; hence active linkage area is strictly bounded by r_inner."
  },
  {
    "id": "trap-20-33",
    "title": "Inductor Magnetic Energy Stored in Field: 1/2 L I^2",
    "category": "Inductance",
    "severity": "high",
    "description": "Work done in establishing current I against back-EMF is stored as magnetic potential energy U = 1/2 L I^2. It is localized in the magnetic field with density B^2 / (2 mu_0).",
    "correctRule": "U_L = \\frac{1}{2} L I^2 = \\int u_B\\, dV, \\quad u_B = \\frac{B^2}{2\\mu_0}.",
    "wrongAssumption": "Thinking inductor energy is dissipated as heat like a resistor.",
    "trapScenario": "An ideal inductor dissipates zero energy; all energy supplied during current growth is returned to the circuit when current collapses."
  },
  {
    "id": "trap-20-34",
    "title": "Coupling Coefficient k Cannot Exceed Unity",
    "category": "Inductance",
    "severity": "medium",
    "description": "Coefficient of coupling k = M / sqrt(L1 L2) satisfies 0 <= k <= 1. For complete flux linkage, k = 1; for loosely coupled coils, k < 1. It can never exceed 1.",
    "correctRule": "k = \\frac{M}{\\sqrt{L_1 L_2}} \\le 1.",
    "wrongAssumption": "Calculating M and obtaining a value greater than sqrt(L1 * L2).",
    "trapScenario": "If L1 = 4 H and L2 = 9 H, maximum possible mutual inductance is M_max = sqrt(4 * 9) = 6 H. Any M > 6 H violates energy conservation."
  },
  {
    "id": "trap-20-35",
    "title": "AC Generator Flux Linkage vs Induced EMF Phase Difference",
    "category": "AC Generator",
    "severity": "critical",
    "description": "In an AC generator rotating at angular velocity omega, flux is Lambda(t) = NBA cos(omega*t) and EMF is E(t) = NBA omega sin(omega*t). They are 90 degrees (pi/2 rad) out of phase.",
    "correctRule": "\\mathcal{E}(t) = -\\frac{d\\Lambda}{dt} = NBA\\omega\\sin\\omega t = NBA\\omega\\cos\\left(\\omega t - \\frac{\\pi}{2}\\right).",
    "wrongAssumption": "Assuming peak voltage occurs when magnetic flux through the armature coil is maximum.",
    "trapScenario": "When flux is maximum (coil perpendicular to B), dPhi/dt = 0 so EMF is 0. When flux is zero (coil parallel to B), dPhi/dt is maximum so EMF is E_max."
  },
  {
    "id": "trap-20-36",
    "title": "Peak EMF Scales with Rotational Frequency: E_max = 2 pi f NBA",
    "category": "AC Generator",
    "severity": "high",
    "description": "Peak EMF is E_max = NBA omega = 2 pi f N B A. Doubling the rotational speed doubles both peak EMF and output frequency.",
    "correctRule": "\\mathcal{E}_{\\max} \\propto \\omega \\propto f.",
    "wrongAssumption": "Believing changing rotation speed changes frequency but leaves peak voltage constant.",
    "trapScenario": "If rotor speed is increased from 1500 rpm to 3000 rpm, generated peak EMF exactly doubles."
  },
  {
    "id": "trap-20-37",
    "title": "RMS EMF vs Peak EMF for Pure Sine Wave",
    "category": "AC Generator",
    "severity": "medium",
    "description": "For sinusoidal EMF E(t) = E_max sin(omega*t), root-mean-square EMF is E_rms = E_max / sqrt(2) approx 0.707 E_max. Average EMF over a full cycle is exactly zero.",
    "correctRule": "\\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_{\\max}}{\\sqrt{2}} \\approx 0.7071\\,\\mathcal{E}_{\\max}, \\quad \\overline{\\mathcal{E}}_{\\text{full-cycle}} = 0.",
    "wrongAssumption": "Using average EMF instead of RMS EMF when computing power in an AC circuit.",
    "trapScenario": "A household 230 V AC supply refers to RMS voltage; peak voltage is 230 * sqrt(2) approx 325 V."
  },
  {
    "id": "trap-20-38",
    "title": "Slip Rings (AC) vs Split-Ring Commutator (DC)",
    "category": "AC Generator",
    "severity": "high",
    "description": "AC generator uses two continuous, smooth slip rings that maintain continuous contact with each coil terminal. A DC generator uses a split-ring commutator that reverses contact every half-turn.",
    "correctRule": "\\text{Slip Rings} \\implies \\text{Alternating Output (sinusoidal)}; \\quad \\text{Split Rings} \\implies \\text{Pulsating DC Output (rectified)}.",
    "wrongAssumption": "Confusing the mechanical collector mechanism of an alternator with that of a DC dynamo.",
    "trapScenario": "Replacing slip rings with a split-ring commutator produces pulsating unidirectional DC voltage |E_max sin(omega*t)|."
  },
  {
    "id": "trap-20-39",
    "title": "Carbon Brushes Maintain Sliding Electrical Contact",
    "category": "AC Generator",
    "severity": "medium",
    "description": "Flexible carbon brushes press against rotating slip rings to draw current to the external load without twisting or tangling the lead wires.",
    "correctRule": "R_{\\text{brush-contact}} \\text{ is small, allowing low-friction sliding current extraction.}",
    "wrongAssumption": "Thinking wires from the spinning armature coil are directly soldered to the stationary load.",
    "trapScenario": "Without slip rings and brushes, connecting wires would twist, kink, and snap within a few revolutions of the rotor."
  },
  {
    "id": "trap-20-40",
    "title": "Generator EMF Exists Even on Open Load",
    "category": "AC Generator",
    "severity": "medium",
    "description": "A spinning generator develops sinusoidal EMF E(t) across its terminals even when no load is connected (open circuit). Current flows only when a load resistor is connected.",
    "correctRule": "\\mathcal{E}(t) = \\mathcal{E}_{\\max}\\sin\\omega t \\ (\\text{always exists}); \\quad I(t) = \\frac{\\mathcal{E}(t)}{R_{\\text{total}}} \\ (I = 0 \\text{ when open}).",
    "wrongAssumption": "Believing a generator does not produce voltage unless a lightbulb or load is attached.",
    "trapScenario": "The rotor requires negligible mechanical torque on open circuit (only overcoming friction). Connecting a load draws current, producing counter-torque."
  },
  {
    "id": "trap-20-41",
    "title": "Counter-Torque and Mechanical Power Input",
    "category": "AC Generator",
    "severity": "high",
    "description": "When an electrical load draws current I from an AC generator, the magnetic field exerts a retarding Lorentz torque tau_counter = m x B opposing rotation, requiring mechanical input torque.",
    "correctRule": "P_{\\text{mech}} = \\tau_{\\text{counter}} \\omega = (NBA I \\sin\\theta) \\omega = \\mathcal{E} I = P_{\\text{elec}}.",
    "wrongAssumption": "Thinking spinning a loaded generator requires the same physical effort as spinning an unloaded one.",
    "trapScenario": "Hydroelectric and thermal turbines must deliver massive mechanical torque to keep generators rotating at constant 50 Hz as grid electrical demand rises."
  },
  {
    "id": "trap-20-42",
    "title": "Multi-Pole Pair Frequency Formula",
    "category": "AC Generator",
    "severity": "medium",
    "description": "For an AC generator with p pairs of magnetic poles (e.g. salient-pole alternator), electrical frequency is f = p * n_rev, where n_rev is rotational speed in rev/s.",
    "correctRule": "f = \\frac{p \\cdot N_{\\text{rpm}}}{60}, \\quad p = \\text{number of pole pairs}.",
    "wrongAssumption": "Assuming output electrical frequency is always equal to mechanical revolutions per second.",
    "trapScenario": "A 4-pole alternator (2 pole pairs) spinning at 1500 rpm produces f = 2 * 1500 / 60 = 50 Hz."
  },
  {
    "id": "trap-20-43",
    "title": "Separation of Chapter 20 (EMI) from Chapter 21 (AC Circuits)",
    "category": "Exam Strategy",
    "severity": "high",
    "description": "Chapter 20 focuses on the generation of EMF via induction, Faraday's laws, inductance, and motional EMF. Complex AC circuit impedance (Z, R-L-C resonance, power factor) belongs to Chapter 21.",
    "correctRule": "\\text{EMI: } \\mathcal{E}(t) = \\mathcal{E}_0\\sin\\omega t, \\ L = \\frac{\\Lambda}{I}; \\quad \\text{AC: } I = \\frac{V_0}{\\sqrt{R^2 + (\\omega L - 1/\\omega C)^2}}.",
    "wrongAssumption": "Attempting to apply steady-state AC phasor analysis and capacitive reactance in pure EMI problems.",
    "trapScenario": "In EMI questions, inductors are treated via back-EMF E_L = -L dI/dt and energy U = 1/2 L I^2 in time domain."
  },
  {
    "id": "trap-20-44",
    "title": "Integrity Rule: Grounded Physics, No Fabricated Exam Statistics",
    "category": "Exam Strategy",
    "severity": "critical",
    "description": "Every formula, sign convention, and unit must adhere strictly to standard NCERT and IISER IAT physics syllabi. No unverified exam frequency claims or arbitrary marks weighting.",
    "correctRule": "\\text{Strict adherence to authentic physics principles, rigorous SI units, and verified mathematical proofs.}",
    "wrongAssumption": "Inventing fake PYQ frequency numbers or exam weightage percentages.",
    "trapScenario": "All insights and warnings focus 100% on conceptual mastery, mathematical rigor, and avoiding deceptive sign/unit traps in IISER IAT questions."
  }
];

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    "id": "test-20-a",
    "title": "Test A: Magnetic Flux at Oblique Angle",
    "module": "Magnetic Flux",
    "given": "B = 0.5 T, A = 0.02 m², theta = 60 deg (angle between B and surface normal)",
    "formula": "\\Phi_B = B A \\cos\\theta",
    "calculation": "0.5 \\times 0.02 \\times \\cos(60^\\circ) = 0.01 \\times 0.5 = 0.005",
    "result": "0.005",
    "unit": "Wb",
    "keyTakeaway": "Magnetic flux is proportional to the normal component of B; at 60 deg it is halved compared to normal incidence."
  },
  {
    "id": "test-20-b",
    "title": "Test B: Maximum Magnetic Flux (Normal Incidence)",
    "module": "Magnetic Flux",
    "given": "B = 0.5 T, A = 0.02 m², theta = 0 deg (B perpendicular to coil plane, parallel to normal)",
    "formula": "\\Phi_{B,\\max} = B A \\cos(0^\\circ) = B A",
    "calculation": "0.5 \\times 0.02 \\times 1.0 = 0.010",
    "result": "0.010",
    "unit": "Wb",
    "keyTakeaway": "Flux is maximized when field lines are strictly collinear with the area normal vector."
  },
  {
    "id": "test-20-c",
    "title": "Test C: Zero Magnetic Flux in Parallel Field",
    "module": "Magnetic Flux",
    "given": "B = 0.5 T, A = 0.02 m², theta = 90 deg (B parallel to coil plane, normal perpendicular to B)",
    "formula": "\\Phi_B = B A \\cos(90^\\circ) = 0",
    "calculation": "0.5 \\times 0.02 \\times 0 = 0",
    "result": "0.000",
    "unit": "Wb",
    "keyTakeaway": "Zero flux does NOT mean zero magnetic field; field lines graze parallel to the surface without passing through."
  },
  {
    "id": "test-20-d",
    "title": "Test D: Negative Magnetic Flux (Reversed Orientation)",
    "module": "Magnetic Flux",
    "given": "B = 0.5 T, A = 0.02 m², theta = 180 deg (B antiparallel to chosen area normal)",
    "formula": "\\Phi_B = B A \\cos(180^\\circ) = -BA",
    "calculation": "0.5 \\times 0.02 \\times (-1) = -0.010",
    "result": "-0.010",
    "unit": "Wb",
    "keyTakeaway": "Magnetic flux is an algebraic scalar; the negative sign reflects orientation relative to the chosen surface normal."
  },
  {
    "id": "test-20-e",
    "title": "Test E: Magnetic Flux Linkage of Multi-Turn Coil",
    "module": "Magnetic Flux",
    "given": "N = 100 turns, single-turn flux Phi_B = 0.02 Wb",
    "formula": "\\Lambda = N \\Phi_B",
    "calculation": "100 \\times 0.02 = 2.0",
    "result": "2.0",
    "unit": "Wb-turn",
    "keyTakeaway": "Total flux linkage scales linearly with turn count N for identical co-wound loops."
  },
  {
    "id": "test-20-f",
    "title": "Test F: Average Induced EMF from Flux Change",
    "module": "Faraday's Law of Induction",
    "given": "N = 100 turns, Phi_initial = 0.01 Wb, Phi_final = 0.04 Wb, Delta t = 0.1 s",
    "formula": "\\mathcal{E}_{\\text{avg}} = -N \\frac{\\Delta\\Phi_B}{\\Delta t}",
    "calculation": "-100 \\times \\frac{0.04 - 0.01}{0.1} = -100 \\times 0.3 = -30.0",
    "result": "-30.0 (magnitude: 30.0)",
    "unit": "V",
    "keyTakeaway": "Induced EMF is directly proportional to turn count and the rate of flux linkage change."
  },
  {
    "id": "test-20-g",
    "title": "Test G: Changing Magnetic Field in Fixed Coil",
    "module": "Faraday's Law of Induction",
    "given": "N = 50 turns, A = 0.01 m², B1 = 0.2 T, B2 = 0.8 T, Delta t = 0.1 s, theta = 0 deg",
    "formula": "|\\mathcal{E}| = N A \\frac{\\Delta B}{\\Delta t}",
    "calculation": "50 \\times 0.01 \\times \\frac{0.8 - 0.2}{0.1} = 0.5 \\times 6.0 = 3.0",
    "result": "3.0",
    "unit": "V",
    "keyTakeaway": "When geometry is constant, EMF is driven entirely by the time derivative of magnetic field dB/dt."
  },
  {
    "id": "test-20-h",
    "title": "Test H: Induced EMF via Coil Reorientation",
    "module": "Faraday's Law of Induction",
    "given": "N = 100, B = 0.4 T, A = 0.02 m², theta rotates from 0 deg to 60 deg in Delta t = 0.2 s",
    "formula": "\\mathcal{E}_{\\text{avg}} = -N B A \\frac{\\cos(60^\\circ) - \\cos(0^\\circ)}{\\Delta t}",
    "calculation": "-100 \\times 0.4 \\times 0.02 \\times \\frac{0.5 - 1.0}{0.2} = -0.8 \\times \\frac{-0.5}{0.2} = +2.0",
    "result": "+2.0",
    "unit": "V",
    "keyTakeaway": "Decreasing flux yields a positive induced EMF under standard orientation conventions."
  },
  {
    "id": "test-20-i",
    "title": "Test I: Constant Flux Produces Zero EMF",
    "module": "Faraday's Law of Induction",
    "given": "Constant flux linkage Lambda = 50 Wb-turn, duration Delta t = 10 s",
    "formula": "\\mathcal{E} = -\\frac{d\\Lambda}{dt}",
    "calculation": "-\\frac{d}{dt}(50) = 0",
    "result": "0.0",
    "unit": "V",
    "keyTakeaway": "Even colossal static magnetic flux produces zero induced electromotive force."
  },
  {
    "id": "test-20-j",
    "title": "Test J: Motional EMF on Moving Conductor Rod",
    "module": "Motional Electromotive Force",
    "given": "B = 0.6 T, rod length l = 0.5 m, speed v = 4.0 m/s (mutually perpendicular geometry)",
    "formula": "|\\mathcal{E}| = B \\ell v",
    "calculation": "0.6 \\times 0.5 \\times 4.0 = 1.2",
    "result": "1.2",
    "unit": "V",
    "keyTakeaway": "Motional EMF stems from Lorentz force F_B = q(v x B) on free conduction electrons."
  },
  {
    "id": "test-20-k",
    "title": "Test K: Induced Current in Closed Sliding-Rod Loop",
    "module": "Motional Electromotive Force",
    "given": "Motional EMF |E| = 1.2 V, circuit loop resistance R = 3.0 Ohm",
    "formula": "I = \\frac{|\\mathcal{E}|}{R} = \\frac{B \\ell v}{R}",
    "calculation": "\\frac{1.2}{3.0} = 0.4",
    "result": "0.4",
    "unit": "A",
    "keyTakeaway": "Closed circuit resistance determines the conduction current established by motional EMF."
  },
  {
    "id": "test-20-l",
    "title": "Test L: Magnetic Drag Retarding Force",
    "module": "Motional Electromotive Force",
    "given": "B = 0.6 T, l = 0.5 m, I = 0.4 A, v = 4.0 m/s",
    "formula": "F_{\\text{drag}} = I \\ell B = \\frac{B^2 \\ell^2 v}{R}",
    "calculation": "0.4 \\times 0.5 \\times 0.6 = 0.12",
    "result": "0.12",
    "unit": "N",
    "keyTakeaway": "Lorentz force on the induced current creates a retarding force opposing velocity."
  },
  {
    "id": "test-20-m",
    "title": "Test M: Mechanical Power vs Electrical Dissipation",
    "module": "Lenz's Law and Conservation of Energy",
    "given": "F_drag = 0.12 N, v = 4.0 m/s, I = 0.4 A, R = 3.0 Ohm",
    "formula": "P_{\\text{mech}} = F_{\\text{drag}} v, \\quad P_{\\text{Joule}} = I^2 R",
    "calculation": "P_{\\text{mech}} = 0.12 \\times 4.0 = 0.48\\text{ W}; \\ P_{\\text{Joule}} = (0.4)^2 \\times 3.0 = 0.16 \\times 3.0 = 0.48\\text{ W}",
    "result": "0.48 (exact 100% equivalence)",
    "unit": "W",
    "keyTakeaway": "Lenz's law guarantees perfect energy conservation: mechanical power input equals electrical Joule heating."
  },
  {
    "id": "test-20-n",
    "title": "Test N: Reversal of Rod Velocity Direction",
    "module": "Motional Electromotive Force",
    "given": "B = 0.6 T (out of page), l = 0.5 m, v = -4.0 m/s (leftward motion)",
    "formula": "\\vec{\\mathcal{E}} = (\\vec{v} \\times \\vec{B}) \\cdot \\vec{\\ell}",
    "calculation": "v \\to -v \\implies \\vec{v} \\times \\vec{B} \\text{ reverses direction} \\implies I \\text{ reverses to keep } \\vec{F}_{\\text{drag}} \\text{ opposing motion}",
    "result": "-1.2 (polarity flipped)",
    "unit": "V",
    "keyTakeaway": "Terminal polarity and current circulation flip automatically upon motion reversal."
  },
  {
    "id": "test-20-o",
    "title": "Test O: Rotating Conducting Rod in Uniform B-Field",
    "module": "Motional Electromotive Force",
    "given": "B = 0.5 T, rod length l = 0.8 m, angular velocity omega = 10.0 rad/s (pivoted at one end)",
    "formula": "|\\mathcal{E}| = \\frac{1}{2} B \\omega \\ell^2",
    "calculation": "0.5 \\times 0.5 \\times 10.0 \\times (0.8)^2 = 2.5 \\times 0.64 = 1.6",
    "result": "1.6",
    "unit": "V",
    "keyTakeaway": "Integration over linear speed v(r) = omega*r yields a factor of 1/2 relative to tip velocity."
  },
  {
    "id": "test-20-p",
    "title": "Test P: Self-Inductance from Flux Linkage",
    "module": "Inductance",
    "given": "Current I = 2.0 A, total flux linkage Lambda = 0.60 Wb-turn",
    "formula": "L = \\frac{\\Lambda}{I}",
    "calculation": "\\frac{0.60}{2.0} = 0.30",
    "result": "0.30",
    "unit": "H",
    "keyTakeaway": "Self-inductance is the ratio of self flux linkage to the current producing it."
  },
  {
    "id": "test-20-q",
    "title": "Test Q: Self-Induced Back EMF from Decaying Current",
    "module": "Inductance",
    "given": "L = 0.20 H, current rate of change dI/dt = -15.0 A/s (decreasing current)",
    "formula": "\\mathcal{E}_L = -L \\frac{dI}{dt}",
    "calculation": "-0.20 \\times (-15.0) = +3.0",
    "result": "+3.0",
    "unit": "V",
    "keyTakeaway": "When current decreases, back EMF acts in the forward direction (+3 V) to sustain current flow."
  },
  {
    "id": "test-20-r",
    "title": "Test R: Self-Inductance of an Ideal Long Solenoid",
    "module": "Inductance",
    "given": "Length l = 0.5 m, radius r = 0.02 m, N = 500 turns, mu_0 = 4*pi*10^-7 H/m",
    "formula": "L = \\frac{\\mu_0 N^2 A}{\\ell} = \\frac{\\mu_0 N^2 (\\pi r^2)}{\\ell}",
    "calculation": "\\frac{4\\pi \\times 10^{-7} \\times (500)^2 \\times (\\pi \\times 0.02^2)}{0.5} \\approx \\frac{1.2566 \\times 10^{-6} \\times 250000 \\times 1.2566 \\times 10^{-3}}{0.5} \\approx 7.896 \\times 10^{-4}",
    "result": "0.790",
    "unit": "mH",
    "keyTakeaway": "Solenoid inductance scales quadratically with total turns N^2 and cross-sectional area A."
  },
  {
    "id": "test-20-s",
    "title": "Test S: Mutual Induction Between Coupled Coils",
    "module": "Inductance",
    "given": "Mutual inductance M = 0.05 H, primary current rate dI1/dt = 40.0 A/s",
    "formula": "|\\mathcal{E}_2| = M \\left|\\frac{dI_1}{dt}\\right|",
    "calculation": "0.05 \\times 40.0 = 2.0",
    "result": "2.0",
    "unit": "V",
    "keyTakeaway": "Secondary EMF is driven exclusively by the rate of change of primary current."
  },
  {
    "id": "test-20-t",
    "title": "Test T: Magnetic Potential Energy Stored in Inductor",
    "module": "Inductance",
    "given": "L = 0.40 H, steady current I = 3.0 A",
    "formula": "U_L = \\frac{1}{2} L I^2",
    "calculation": "0.5 \\times 0.40 \\times (3.0)^2 = 0.20 \\times 9.0 = 1.8",
    "result": "1.8",
    "unit": "J",
    "keyTakeaway": "Inductors store magnetic energy conservative in nature; zero power is dissipated when current is steady."
  },
  {
    "id": "test-20-u",
    "title": "Test U: Stored Energy Scaling with Current",
    "module": "Inductance",
    "given": "Inductor stores U1 = 0.80 J at I1 = 2.0 A; current is doubled to I2 = 4.0 A",
    "formula": "U_2 = U_1 \\left(\\frac{I_2}{I_1}\\right)^2",
    "calculation": "0.80 \\times (4.0 / 2.0)^2 = 0.80 \\times 4 = 3.2",
    "result": "3.2",
    "unit": "J",
    "keyTakeaway": "Magnetic energy quadruples when current doubles due to the quadratic I^2 relationship."
  },
  {
    "id": "test-20-v",
    "title": "Test V: Magnetic Energy Density in Vacuum",
    "module": "Inductance",
    "given": "Uniform magnetic field B = 1.5 T, mu_0 = 4*pi*10^-7 H/m",
    "formula": "u_B = \\frac{B^2}{2\\mu_0}",
    "calculation": "\\frac{(1.5)^2}{2 \\times (4\\pi \\times 10^{-7})} = \\frac{2.25}{2.5133 \\times 10^{-6}} \\approx 895246",
    "result": "895.2",
    "unit": "kJ/m³",
    "keyTakeaway": "Energy density represents localized energy stored per unit volume of magnetic field."
  },
  {
    "id": "test-20-w",
    "title": "Test W: Peak EMF of AC Generator Armature",
    "module": "AC Generator",
    "given": "N = 200 turns, B = 0.30 T, A = 0.05 m², angular velocity omega = 100.0 rad/s",
    "formula": "\\mathcal{E}_{\\max} = N B A \\omega",
    "calculation": "200 \\times 0.30 \\times 0.05 \\times 100.0 = 300.0",
    "result": "300.0",
    "unit": "V",
    "keyTakeaway": "Peak voltage is linearly proportional to turns, field strength, coil area, and spin rate."
  },
  {
    "id": "test-20-x",
    "title": "Test X: Output Electrical Frequency from Angular Velocity",
    "module": "AC Generator",
    "given": "Armature angular speed omega = 100*pi rad/s (single pole-pair)",
    "formula": "f = \\frac{\\omega}{2\\pi}",
    "calculation": "\\frac{100\\pi}{2\\pi} = 50.0",
    "result": "50.0",
    "unit": "Hz",
    "keyTakeaway": "A rotor spinning at 100*pi rad/s (3000 rpm) produces standard 50 Hz power grid frequency."
  },
  {
    "id": "test-20-y",
    "title": "Test Y: Generator AC Time Period",
    "module": "AC Generator",
    "given": "AC frequency f = 50.0 Hz",
    "formula": "T = \\frac{1}{f}",
    "calculation": "\\frac{1}{50.0} = 0.020",
    "result": "20.0",
    "unit": "ms",
    "keyTakeaway": "One full electrical AC cycle completes in exactly 20 milliseconds at 50 Hz."
  },
  {
    "id": "test-20-z",
    "title": "Test Z: Root-Mean-Square (RMS) EMF of Pure Sine Wave",
    "module": "AC Generator",
    "given": "Peak generator EMF E_max = 300.0 V",
    "formula": "\\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_{\\max}}{\\sqrt{2}}",
    "calculation": "\\frac{300.0}{1.41421356} \\approx 212.13",
    "result": "212.13",
    "unit": "V",
    "keyTakeaway": "RMS voltage represents the effective DC equivalent voltage for resistive power delivery."
  },
  {
    "id": "test-20-aa",
    "title": "Test AA: Generator Initial Phase (t = 0)",
    "module": "AC Generator",
    "given": "Coil plane perpendicular to B at t = 0 (theta = 0 deg, Phi = Phi_max)",
    "formula": "\\Phi(0) = N B A \\cos(0) = \\Phi_{\\max}, \\quad \\mathcal{E}(0) = \\mathcal{E}_{\\max}\\sin(0) = 0",
    "calculation": "\\Phi(0) = 200 \\times 0.3 \\times 0.05 = 3.0\\text{ Wb-turn}; \\ \\mathcal{E}(0) = 0\\text{ V}",
    "result": "Phi = 3.0 Wb-turn, E = 0.0 V",
    "unit": "V",
    "keyTakeaway": "When magnetic flux is at its global maximum, its derivative is zero, so induced EMF is zero."
  },
  {
    "id": "test-20-ab",
    "title": "Test AB: Quarter-Cycle State (t = T/4)",
    "module": "AC Generator",
    "given": "t = T/4, omega*t = pi/2 rad (coil parallel to B)",
    "formula": "\\Phi(T/4) = \\Phi_{\\max}\\cos(\\pi/2) = 0, \\quad \\mathcal{E}(T/4) = \\mathcal{E}_{\\max}\\sin(\\pi/2) = \\mathcal{E}_{\\max}",
    "calculation": "\\Phi(T/4) = 0\\text{ Wb-turn}; \\ \\mathcal{E}(T/4) = 300.0\\text{ V}",
    "result": "Phi = 0.0 Wb-turn, E = +300.0 V",
    "unit": "V",
    "keyTakeaway": "Zero magnetic flux corresponds to peak induced EMF magnitude because flux changes most rapidly."
  },
  {
    "id": "test-20-ac",
    "title": "Test AC: Half-Cycle State (t = T/2)",
    "module": "AC Generator",
    "given": "t = T/2, omega*t = pi rad (coil flipped 180 deg relative to start)",
    "formula": "\\Phi(T/2) = \\Phi_{\\max}\\cos(\\pi) = -\\Phi_{\\max}, \\quad \\mathcal{E}(T/2) = \\mathcal{E}_{\\max}\\sin(\\pi) = 0",
    "calculation": "\\Phi(T/2) = -3.0\\text{ Wb-turn}; \\ \\mathcal{E}(T/2) = 0.0\\text{ V}",
    "result": "Phi = -3.0 Wb-turn, E = 0.0 V",
    "unit": "V",
    "keyTakeaway": "Negative peak flux again coincides with zero instantaneous induced EMF."
  },
  {
    "id": "test-20-ad",
    "title": "Test AD: Three-Quarter-Cycle State (t = 3T/4)",
    "module": "AC Generator",
    "given": "t = 3T/4, omega*t = 3*pi/2 rad (coil parallel to B, opposite face)",
    "formula": "\\Phi(3T/4) = 0, \\quad \\mathcal{E}(3T/4) = \\mathcal{E}_{\\max}\\sin(3\\pi/2) = -\\mathcal{E}_{\\max}",
    "calculation": "\\Phi(3T/4) = 0\\text{ Wb-turn}; \\ \\mathcal{E}(3T/4) = -300.0\\text{ V}",
    "result": "Phi = 0.0 Wb-turn, E = -300.0 V",
    "unit": "V",
    "keyTakeaway": "Opposite peak voltage occurs with zero flux at the three-quarter cycle mark."
  },
  {
    "id": "test-20-ae",
    "title": "Test AE: Doubling Rotor Speed Effect",
    "module": "AC Generator",
    "given": "Initial omega1 = 100 rad/s (E_max1 = 300 V, f1 = 15.92 Hz); speed doubled to omega2 = 200 rad/s",
    "formula": "\\mathcal{E}_{\\max,2} = 2\\,\\mathcal{E}_{\\max,1}, \\quad f_2 = 2\\,f_1, \\quad T_2 = T_1 / 2",
    "calculation": "\\mathcal{E}_{\\max,2} = 2 \\times 300.0 = 600.0\\text{ V}; \\ f_2 = 2 \\times 15.92 = 31.84\\text{ Hz}",
    "result": "E_max = 600.0 V, f = 31.84 Hz",
    "unit": "V, Hz",
    "keyTakeaway": "Doubling rotational speed simultaneously doubles peak voltage and halves period."
  },
  {
    "id": "test-20-af",
    "title": "Test AF: Faraday Magnet-Coil Motion Verification",
    "module": "The Experiments of Faraday and Henry",
    "given": "Bar magnet pushed into coil at speed v1 = 1.0 m/s produces deflection theta1 = 15 deg. Speed increased to v2 = 2.5 m/s",
    "formula": "\\theta_{\\text{galvo}} \\propto I_{\\text{ind}} \\propto \\mathcal{E} \\propto v_{\\text{rel}}",
    "calculation": "\\theta_2 = 15^\\circ \\times (2.5 / 1.0) = 37.5^\\circ; \\ \\text{stationary magnet gives } \\theta = 0^\\circ",
    "result": "37.5",
    "unit": "deg deflection",
    "keyTakeaway": "Galvanometer deflection magnitude is proportional to relative speed; vanishes when relative velocity is zero."
  },
  {
    "id": "test-20-ag",
    "title": "Test AG: Henry Two-Coil Transient Verification",
    "module": "The Experiments of Faraday and Henry",
    "given": "Coil 1 connected to 12 V battery with key. Key closed at t = 0 (dI1/dt = 100 A/s); reaches steady current 2.0 A (dI1/dt = 0); key opened (dI1/dt = -300 A/s)",
    "formula": "\\mathcal{E}_2(t) = -M \\frac{dI_1}{dt}",
    "calculation": "M = 0.02\\text{ H} \\implies \\text{Closing: } -2.0\\text{ V}; \\text{ Steady: } 0.0\\text{ V}; \\text{ Opening: } +6.0\\text{ V}",
    "result": "Steady EMF = 0.0 V, Opening kick = +6.0 V",
    "unit": "V",
    "keyTakeaway": "Continuous current in the primary produces ZERO secondary EMF; secondary EMF exists only during current transients."
  },
  {
    "id": "test-20-ah",
    "title": "Test AH: Open-Circuit Motional Induction",
    "module": "Motional Electromotive Force",
    "given": "Airframe wingspan l = 30.0 m, airspeed v = 250.0 m/s, Earth vertical magnetic field B_v = 4.0e-5 T",
    "formula": "|\\Delta V_{\\text{wings}}| = B_v \\ell v, \\quad I = 0",
    "calculation": "(4.0 \\times 10^{-5}) \\times 30.0 \\times 250.0 = 0.30",
    "result": "0.30 (Current = 0.0)",
    "unit": "V",
    "keyTakeaway": "Potential difference develops across open conductors without any closed circuit current."
  },
  {
    "id": "test-20-ai",
    "title": "Test AI: RL Circuit Inductive Growth Time Constant",
    "module": "Inductance",
    "given": "L = 0.50 H, R = 10.0 Ohm, battery EMF V0 = 20.0 V",
    "formula": "\\tau_L = \\frac{L}{R}, \\quad I_{\\max} = \\frac{V_0}{R}, \\quad I(\\tau_L) = I_{\\max}(1 - e^{-1})",
    "calculation": "\\tau_L = \\frac{0.50}{10.0} = 0.050\\text{ s} = 50\\text{ ms}; \\ I(\\tau_L) = 2.0 \\times (1 - 0.36788) \\approx 1.264\\text{ A}",
    "result": "tau = 50.0 ms, I(tau) = 1.264 A",
    "unit": "ms, A",
    "keyTakeaway": "Inductive time constant tau = L/R governs the timescale of electromagnetic current growth."
  },
  {
    "id": "test-20-aj",
    "title": "Test AJ: Boundary Condition and Physical Invariance Checks",
    "module": "Boundary Cases & Conservation",
    "given": "Extreme limits: B=0, v=0, l=0, k > 1.0, Delta t -> 0",
    "formula": "\\Phi_B(B=0)=0, \\ \\mathcal{E}(v=0)=0, \\ k \\le 1.0, \\ \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\Phi}{\\Delta t} \\to \\infty",
    "calculation": "\\text{1) } B=0 \\implies \\mathcal{E}=0; \\ \\text{2) } v=0 \\implies \\mathcal{E}=0; \\ \\text{3) } k > 1 \\implies \\text{Unphysical (violates passivity)}; \\ \\text{4) Sudden flux change produces transient arc}",
    "result": "Strict Physical Invariance Confirmed",
    "unit": "N/A",
    "keyTakeaway": "All physical boundary conditions, conservation of energy, and coupling bounds are strictly preserved."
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
  adaptObjectTable('t01', 'T01: Faraday & Henry Induction Experiments', 'Relative motion, current variation, and galvanometer deflection', TABLE_01_FARADAY_HENRY, 'Induced EMF depends strictly on the time rate of change of magnetic flux.'),
  adaptObjectTable('t02', 'T02: Magnetic Flux Formulations', 'Uniform, non-uniform, angled, and time-varying magnetic fields', TABLE_02_MAGNETIC_FLUX, 'Phi = B . A = B A cos(theta). Maximum flux at normal incidence (theta = 0).'),
  adaptObjectTable('t03', 'T03: Faraday Law Quantitative Regimes', 'Differential, integral, and multi-turn flux linkage formulations', TABLE_03_FARADAYS_LAW, 'Induced EMF E = -N dPhi/dt. The negative sign represents Lenz law.'),
  adaptObjectTable('t04', 'T04: Lenz Law & Energy Conservation', 'Opposing polarities, mechanical resistance, and eddy current damping', TABLE_04_LENZS_LAW, 'Lenz law guarantees conservation of energy: mechanical work equals electrical energy dissipated.'),
  adaptObjectTable('t05', 'T05: Motional EMF Configurations', 'Translational rod, rotating disc, loop entering field, and power balance', TABLE_05_MOTIONAL_EMF, 'Translational motional EMF is E = B l v; rotating rod EMF is E = 0.5 B l^2 omega.'),
  adaptObjectTable('t06', 'T06: Self & Mutual Inductance Master', 'Solenoids, concentric coils, geometric scaling, and coupling factor', TABLE_06_INDUCTANCE, 'Inductance depends purely on geometry and core permeability: L proportional to N^2.'),
  adaptObjectTable('t07', 'T07: AC Generator Principles', 'Armature rotation, sinusoidal EMF, and instantaneous power', TABLE_07_AC_GENERATOR, 'Peak EMF is E_0 = N B A omega; frequency f = omega / (2 pi).')
];


export const NUMERICAL_TESTS = VERIFIED_TEST_CASES.map(t => ({
  id: t.id,
  title: t.title,
  formula: t.formula,
  given: t.given,
  calculation: (t as any).calculation || (t as any).stepByStep || '',
  result: String((t as any).result || (t as any).expectedValue || ''),
  unit: t.unit,
  keyTakeaway: (t as any).keyTakeaway || (t as any).examSignificance || ''
}));
