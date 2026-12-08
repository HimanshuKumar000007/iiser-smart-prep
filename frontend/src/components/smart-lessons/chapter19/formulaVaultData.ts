/**
 * IISER SmartPrep — Chapter 19: Magnetism and Matter
 * Premium Physics Formula Vault Master Data Source
 * 
 * Exact architectural parity with Chapter 01 (Units and Measurements)
 * and Chapter 18 (Moving Charges and Magnetism).
 * 4 syllabus modules, 70 master formula cards, 7 quick-reference tables,
 * 50 critical IISER IAT conceptual traps, and 24 verified scientific test cases.
 */

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity: string[];
  signConvention?: string;
  whenToUse: string;
  examInsight: string;
  relatedIds: string[];
  dimensions?: string;
  isHighYield?: boolean;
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

export interface Table01_BarMagnetItem {
  property: string;
  expression: string;
  direction: string;
  siUnit: string;
  keyRule: string;
}

export interface Table02_ElectricVsMagneticDipoleItem {
  feature: string;
  electrostatic: string;
  magnetostatic: string;
  units: string;
}

export interface Table03_GausssLawComparisonItem {
  aspect: string;
  electrostatics: string;
  magnetism: string;
  physicalMeaning: string;
}

export interface Table04_MagneticVectorsItem {
  vector: string;
  name: string;
  source: string;
  siUnit: string;
  dimensions: string;
  constitutive: string;
}

export interface Table05_MagneticMaterialsItem {
  criterion: string;
  diamagnetic: string;
  paramagnetic: string;
  ferromagnetic: string;
}

export interface Table06_CuriesLawItem {
  regime: string;
  governingLaw: string;
  physicalBehavior: string;
  limitOrTransition: string;
}

export interface Table07_HysteresisItem {
  property: string;
  definition: string;
  softIronCore: string;
  permanentSteel: string;
  selectionCriterion: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "bar-magnet",
    "number": 1,
    "title": "The Bar Magnet",
    "shortTitle": "The Bar Magnet",
    "description": "Magnetic dipole moment m, magnetic field lines, axial and equatorial fields, dipole approximation, vector torque tau = m x B, potential energy U = -m.B, small oscillations, and cutting magnets.",
    "cardCount": 20
  },
  {
    "id": "gauss-law",
    "number": 2,
    "title": "Magnetism and Gauss's Law",
    "shortTitle": "Gauss's Law",
    "description": "Magnetic flux definition, integral and differential Gauss's law for magnetism oint B.dA = 0, non-existence of isolated monopoles, flux conservation, and vector potential.",
    "cardCount": 14
  },
  {
    "id": "magnetisation",
    "number": 3,
    "title": "Magnetisation and Magnetic Intensity",
    "shortTitle": "Magnetisation & H",
    "description": "Magnetisation vector M, auxiliary magnetic intensity H, macroscopic constitutive relation B = mu_0(H + M), magnetic susceptibility chi_m, relative permeability mu_r, bound currents, and core solenoids.",
    "cardCount": 16
  },
  {
    "id": "magnetic-properties",
    "number": 4,
    "title": "Magnetic Properties of Materials",
    "shortTitle": "Magnetic Materials",
    "description": "Diamagnetism, paramagnetism, Curie's law, ferromagnetism, magnetic domains, Curie temperature, Curie-Weiss law, B-H hysteresis loops, remanence, coercivity, energy loss, and soft vs hard magnets.",
    "cardCount": 20
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f19_bar_magnet_dipole_moment",
    "name": "Magnetic Dipole Moment of Bar Magnet",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Moment",
    "type": "core",
    "latex": "\\vec{m} = q_m (2\\vec{\\ell})",
    "description": "Fundamental magnetic dipole moment defined as the product of fictitious pole strength and the magnetic length separation vector, directed from South pole to North pole.",
    "variables": [
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2 \\text{ or } \\text{J/T}"
      },
      {
        "symbol": "q_m",
        "meaning": "Magnetic pole strength",
        "unit": "\\text{A}\\cdot\\text{m}"
      },
      {
        "symbol": "2\\vec{\\ell}",
        "meaning": "Vector magnetic length (distance from S to N pole)",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Valid for idealized or macroscopic bar magnets",
      "Effective magnetic length 2l is approximately 0.84 times geometric length L_geom",
      "Vector points strictly from South pole (-q_m) to North pole (+q_m)"
    ],
    "signConvention": "Directly analogous to electric dipole moment p = q(2a) pointing from -q to +q.",
    "whenToUse": "Use when finding the magnetic dipole moment from pole strength and separation, or calculating torque and fields.",
    "examInsight": "IISER Trap: Geometric length is larger than magnetic length. The poles are situated slightly inside the physical ends (2l \u2248 0.84 L_geom).",
    "relatedIds": [
      "f19_current_loop_dipole_moment",
      "f19_bar_magnet_far_axial",
      "f19_bar_magnet_far_equatorial"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_current_loop_dipole_moment",
    "name": "Magnetic Dipole Moment of Planar Current Loop",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Moment",
    "type": "core",
    "latex": "\\vec{m} = N I \\vec{A} = N I A \\,\\hat{n}",
    "description": "Magnetic moment of an N-turn planar coil carrying current I enclosing area A. Direction is given by the right-hand curl rule around the current sense.",
    "variables": [
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\vec{A}",
        "meaning": "Area vector normal to loop plane",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Valid for any planar closed loop of arbitrary shape",
      "Right-hand thumb points along m when fingers curl along current I"
    ],
    "signConvention": "Area vector normal is determined by the right-hand grip rule.",
    "whenToUse": "Use whenever current loops, orbiting electrons, or circular solenoids are modeled as magnetic dipoles.",
    "examInsight": "Ampere demonstrated that a small planar current loop produces a field identical to a tiny bar magnet at large distances.",
    "relatedIds": [
      "f19_bar_magnet_dipole_moment",
      "f19_orbital_magnetic_moment"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_general_field_vector",
    "name": "General Dipole Magnetic Field in Coordinate-Free Vector Form",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "\\vec{B}(\\vec{r}) = \\frac{\\mu_0}{4\\pi r^3} \\left[ 3(\\vec{m}\\cdot\\hat{r})\\hat{r} - \\vec{m} \\right]",
    "description": "The exact coordinate-free far-field vector expression for the magnetic field produced by a point dipole m at position vector r.",
    "variables": [
      {
        "symbol": "\\vec{B}(\\vec{r})",
        "meaning": "Magnetic flux density vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4\u03c0 \u00d7 10\u207b\u2077 N/A\u00b2)",
        "unit": "\\text{H/m or T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "\\vec{r}",
        "meaning": "Position vector from dipole center to field point",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\hat{r}",
        "meaning": "Unit vector along position vector r",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Far-field approximation: r >> l (distance much greater than dipole dimensions)",
      "Point dipole at origin r = 0"
    ],
    "signConvention": "Notice the -m term; at the equator where m\u00b7r = 0, B is directly antiparallel to m.",
    "whenToUse": "Use when finding the magnetic field at any arbitrary position vector relative to dipole orientation.",
    "examInsight": "Notice the 1/r\u00b3 distance fall-off. This is identical in form to an electric dipole where \u03bc\u2080/(4\u03c0) replaces 1/(4\u03c0\u03b5\u2080).",
    "relatedIds": [
      "f19_bar_magnet_field_polar_components",
      "f19_bar_magnet_far_axial",
      "f19_bar_magnet_far_equatorial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_field_polar_components",
    "name": "Dipole Field Components in Spherical Polar Coordinates",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "B_r = \\frac{\\mu_0}{4\\pi} \\frac{2m\\cos\\theta}{r^3}, \\quad B_\\theta = \\frac{\\mu_0}{4\\pi} \\frac{m\\sin\\theta}{r^3}",
    "description": "Radial and transverse spherical components of the magnetic field of a dipole aligned along the z-axis (polar angle \u03b8).",
    "variables": [
      {
        "symbol": "B_r",
        "meaning": "Radial component of magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_\\theta",
        "meaning": "Transverse (polar) component of magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between dipole axis (m) and position vector r",
        "unit": "\\text{rad or degrees}"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center of dipole",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Far-field limit: r >> dipole size 2l",
      "Azimuthal symmetry (B_phi = 0)"
    ],
    "signConvention": "\u03b8 is measured from the North pole direction (+m).",
    "whenToUse": "Use when resolving field into radial and angular components at any latitude or position.",
    "examInsight": "At \u03b8 = 0 (axial), B_theta = 0 and B_r = 2(\u03bc\u2080/4\u03c0)m/r\u00b3. At \u03b8 = 90\u00b0 (equatorial), B_r = 0 and B_theta = (\u03bc\u2080/4\u03c0)m/r\u00b3.",
    "relatedIds": [
      "f19_bar_magnet_field_magnitude",
      "f19_bar_magnet_field_direction"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_field_magnitude",
    "name": "Net Magnetic Field Magnitude at Arbitrary Angle \u03b8",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "B(r, \\theta) = \\frac{\\mu_0 m}{4\\pi r^3} \\sqrt{1 + 3\\cos^2\\theta}",
    "description": "Total magnetic field magnitude at distance r and angle \u03b8 from the magnetic dipole axis, obtained by Pythagorean sum of B_r and B_theta.",
    "variables": [
      {
        "symbol": "B(r, \\theta)",
        "meaning": "Total field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Dipole moment magnitude",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "r",
        "meaning": "Distance from dipole center",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between dipole vector m and position vector r",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Far-field dipole approximation (r >> l)"
    ],
    "signConvention": "Magnitude is always non-negative. Minimum at \u03b8 = 90\u00b0 (equator), maximum at \u03b8 = 0\u00b0 or 180\u00b0 (axis).",
    "whenToUse": "Calculate the magnitude of magnetic field at any point in space around a small bar magnet.",
    "examInsight": "B_max / B_min at same radius r equals sqrt(1 + 3(1)) / sqrt(1 + 0) = sqrt(4)/1 = 2.",
    "relatedIds": [
      "f19_bar_magnet_field_direction",
      "f19_bar_magnet_far_axial",
      "f19_bar_magnet_far_equatorial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_field_direction",
    "name": "Direction of Magnetic Field Vector (Tan Alpha Relation)",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "\\tan\\alpha = \\frac{B_\\theta}{B_r} = \\frac{1}{2} \\tan\\theta",
    "description": "Angle \u03b1 between the net magnetic field vector B and the radial position vector r.",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Angle of B with radial vector r",
        "unit": "\\text{rad or degrees}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle of position vector r with dipole axis m",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Valid for any point in the far field of a magnetic dipole"
    ],
    "signConvention": "The angle between B and the dipole axis m is \u03b8 + \u03b1.",
    "whenToUse": "Calculate compass needle orientation at any point relative to a bar magnet.",
    "examInsight": "Classic IISER question: When tan(\u03b8) = sqrt(2), tan(\u03b1) = 1/sqrt(2), then \u03b1 + \u03b8 = 90\u00b0 (B is perpendicular to the dipole axis m).",
    "relatedIds": [
      "f19_bar_magnet_field_polar_components",
      "f19_bar_magnet_field_magnitude"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_far_axial",
    "name": "Far-Field Axial Magnetic Field (End-on Position)",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "core",
    "latex": "\\vec{B}_{\\text{axial}} \\approx \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}",
    "description": "Magnetic field at a distant point on the dipole axis. The field is directed parallel to the dipole moment vector m.",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{axial}}",
        "meaning": "Axial magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Dipole moment magnitude",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "r",
        "meaning": "Distance along dipole axis from center",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Axial position (\u03b8 = 0\u00b0 or 180\u00b0)",
      "Far-field limit: r >> l"
    ],
    "signConvention": "Always points in the direction of m along both the positive and negative z-axis.",
    "whenToUse": "Use when finding the magnetic field along the axis of a bar magnet or current loop.",
    "examInsight": "Notice B_axial is directed PARALLEL to m. It falls off as 1/r\u00b3, twice as strong as equatorial at equal r.",
    "relatedIds": [
      "f19_bar_magnet_far_equatorial",
      "f19_axial_equatorial_ratio",
      "f19_bar_magnet_exact_axial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_exact_axial",
    "name": "Exact Axial Field of Finite Bar Magnet",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2m r}{(r^2 - \\ell^2)^2}",
    "description": "Exact magnetic field on the axis of a bar magnet of half-length l at distance r from center.",
    "variables": [
      {
        "symbol": "B_{\\text{axial}}",
        "meaning": "Exact axial magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Dipole moment (q_m \u00b7 2l)",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center to field point",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Semi-magnetic length (half distance between poles)",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Points on dipole axis outside the magnet (r > l)",
      "Valid for finite length 2l"
    ],
    "signConvention": "Points parallel to m. As r >> l, (r\u00b2 - l\u00b2)\u00b2 \u2192 r\u2074, reducing to 2m/r\u00b3.",
    "whenToUse": "Use when field point is relatively close to the magnet (r is not much greater than l).",
    "examInsight": "If r = 2l, the exact formula gives (2m \u00b7 2l)/((4l\u00b2 - l\u00b2)\u00b2) = 4ml / (9l\u2074) = (4/9)m/l\u00b3, whereas far-field gives (2/8)m/l\u00b3 = (1/4)m/l\u00b3. Big difference close up!",
    "relatedIds": [
      "f19_bar_magnet_far_axial",
      "f19_bar_magnet_exact_equatorial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f19_bar_magnet_far_equatorial",
    "name": "Far-Field Equatorial Magnetic Field (Broadside-on Position)",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "core",
    "latex": "\\vec{B}_{\\text{equatorial}} \\approx -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3}",
    "description": "Magnetic field at a distant point on the equatorial perpendicular bisector plane. The field is directed antiparallel to the dipole moment vector m.",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{equatorial}}",
        "meaning": "Equatorial magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center along equatorial plane",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Equatorial plane (\u03b8 = 90\u00b0)",
      "Far-field limit: r >> l"
    ],
    "signConvention": "The negative sign indicates the field vector points ANTIPARALLEL to m (from N towards S outside).",
    "whenToUse": "Calculate field anywhere on the broadside plane bisecting the magnet.",
    "examInsight": "CRUCIAL VECTOR TRAP: B_equatorial is ANTIPARALLEL to m! B_axial is PARALLEL to m.",
    "relatedIds": [
      "f19_bar_magnet_far_axial",
      "f19_axial_equatorial_ratio",
      "f19_bar_magnet_exact_equatorial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_bar_magnet_exact_equatorial",
    "name": "Exact Equatorial Field of Finite Bar Magnet",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "equation",
    "latex": "B_{\\text{equatorial}} = \\frac{\\mu_0}{4\\pi} \\frac{m}{(r^2 + \\ell^2)^{3/2}}",
    "description": "Exact magnetic field on the equatorial perpendicular bisector of a bar magnet of half-length l at distance r.",
    "variables": [
      {
        "symbol": "B_{\\text{equatorial}}",
        "meaning": "Exact equatorial field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Dipole moment (q_m \u00b7 2l)",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center along perpendicular bisector",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\ell",
        "meaning": "Semi-magnetic length",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Valid for any distance r on equatorial plane of finite magnet 2l"
    ],
    "signConvention": "Direction is strictly antiparallel to m.",
    "whenToUse": "Use when finding equatorial field at close or moderate distances r comparable to l.",
    "examInsight": "For r >> l, (r\u00b2 + l\u00b2)^(3/2) \u2192 r\u00b3, giving the standard far-field formula (\u03bc\u2080/4\u03c0)(m/r\u00b3).",
    "relatedIds": [
      "f19_bar_magnet_far_equatorial",
      "f19_bar_magnet_exact_axial"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f19_axial_equatorial_ratio",
    "name": "Axial to Equatorial Magnetic Field Ratio",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Dipole Field",
    "type": "theorem",
    "latex": "\\frac{B_{\\text{axial}}(r)}{B_{\\text{equatorial}}(r)} \\approx 2 \\quad (r \\gg \\ell)",
    "description": "At identical far-field radial distances r, the axial magnetic field magnitude is exactly twice the equatorial magnetic field magnitude.",
    "variables": [
      {
        "symbol": "B_{\\text{axial}}(r)",
        "meaning": "Magnitude of axial field at distance r",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_{\\text{equatorial}}(r)",
        "meaning": "Magnitude of equatorial field at distance r",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Equal radial distance r",
      "Far-field dipole approximation (r >> l)"
    ],
    "signConvention": "Magnitudes ratio is +2; vector ratio is -2 (since equatorial is opposite m).",
    "whenToUse": "Directly find equatorial field from axial field or vice versa without recomputing.",
    "examInsight": "IISER Trap: The ratio is 2 only in the far-field limit (r >> l). For finite magnets, use the exact formulas.",
    "relatedIds": [
      "f19_bar_magnet_far_axial",
      "f19_bar_magnet_far_equatorial"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_torque_magnetic_dipole",
    "name": "Vector Torque on Magnetic Dipole in External Field",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Torque and Energy",
    "type": "core",
    "latex": "\\vec{\\tau} = \\vec{m} \\times \\vec{B}",
    "description": "The restoring torque experienced by a magnetic dipole placed in an external uniform magnetic field B, acting to align m with B.",
    "variables": [
      {
        "symbol": "\\vec{\\tau}",
        "meaning": "Torque vector",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "External magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform external field (net force is zero)",
      "Rigid magnetic dipole"
    ],
    "signConvention": "Cross product rule: right hand curls from m towards B; torque aligns m with B.",
    "whenToUse": "Use when finding the turning effect on a compass needle, bar magnet, or coil in a magnetic field.",
    "examInsight": "Torque is zero at \u03b8 = 0\u00b0 (stable equilibrium) and at \u03b8 = 180\u00b0 (unstable equilibrium). Maximum at \u03b8 = 90\u00b0.",
    "relatedIds": [
      "f19_torque_magnitude",
      "f19_potential_energy_dipole",
      "f19_small_oscillations_period"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_torque_magnitude",
    "name": "Magnitude of Torque on Magnetic Dipole",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Torque and Energy",
    "type": "equation",
    "latex": "\\tau = m B \\sin\\theta",
    "description": "Scalar magnitude of the torque on a dipole with moment m inclined at angle \u03b8 to magnetic field B.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Torque magnitude",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic moment magnitude",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "External magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between m and B",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Valid for any inclination angle \u03b8 in uniform field"
    ],
    "signConvention": "Maximum torque tau_max = mB occurs at \u03b8 = 90\u00b0.",
    "whenToUse": "Calculate the restoring torque at a specific angle of deflection.",
    "examInsight": "For small angles \u03b8 << 1 rad, sin(\u03b8) \u2248 \u03b8, leading directly to simple harmonic angular oscillations.",
    "relatedIds": [
      "f19_torque_magnetic_dipole",
      "f19_small_oscillations_period"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_potential_energy_dipole",
    "name": "Magnetic Potential Energy of Dipole in Uniform Field",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Torque and Energy",
    "type": "core",
    "latex": "U(\\theta) = -\\vec{m}\\cdot\\vec{B} = -m B \\cos\\theta",
    "description": "Potential energy of a magnetic dipole oriented at angle \u03b8 with uniform external field B, taking zero reference at \u03b8 = 90\u00b0.",
    "variables": [
      {
        "symbol": "U(\\theta)",
        "meaning": "Magnetic potential energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic moment magnitude",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "External magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between m and B",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Zero potential energy reference defined at \u03b8 = 90\u00b0 (perpendicular alignment)"
    ],
    "signConvention": "Minimum U = -mB at \u03b8 = 0\u00b0 (most stable); Maximum U = +mB at \u03b8 = 180\u00b0 (unstable).",
    "whenToUse": "Calculate energy stored, stability of orientations, or work required to rotate the dipole.",
    "examInsight": "Energy difference between parallel (0\u00b0) and antiparallel (180\u00b0) orientations is exactly \u0394U = 2mB.",
    "relatedIds": [
      "f19_work_done_rotating_dipole",
      "f19_torque_magnetic_dipole"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_work_done_rotating_dipole",
    "name": "Work Done in Rotating a Magnetic Dipole",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Torque and Energy",
    "type": "equation",
    "latex": "W_{\\text{ext}} = \\Delta U = m B (\\cos\\theta_1 - \\cos\\theta_2)",
    "description": "External work done to slowly rotate a magnetic dipole from initial angle \u03b8\u2081 to final angle \u03b8\u2082 against magnetic torque.",
    "variables": [
      {
        "symbol": "W_{\\text{ext}}",
        "meaning": "External work done",
        "unit": "\\text{J}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "External field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta_1",
        "meaning": "Initial orientation angle",
        "unit": "\\text{rad or degrees}"
      },
      {
        "symbol": "\\theta_2",
        "meaning": "Final orientation angle",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Quasistatic rotation (no change in kinetic energy)",
      "Uniform external field B"
    ],
    "signConvention": "W_ext = U(\u03b8\u2082) - U(\u03b8\u2081) = -mB cos(\u03b8\u2082) - (-mB cos(\u03b8\u2081)) = mB(cos \u03b8\u2081 - cos \u03b8\u2082).",
    "whenToUse": "Calculate work needed to deflect a needle or flip a magnet's orientation.",
    "examInsight": "Work to rotate from 0\u00b0 to 90\u00b0 is W = mB. Work to rotate from 0\u00b0 to 180\u00b0 (complete flip) is W = 2mB.",
    "relatedIds": [
      "f19_potential_energy_dipole",
      "f19_torque_magnitude"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_small_oscillations_period",
    "name": "Time Period of Dipole Small Oscillations in Uniform Field",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Oscillations",
    "type": "core",
    "latex": "T = 2\\pi \\sqrt{\\frac{\\mathcal{I}}{m B}}",
    "description": "Period of angular harmonic oscillations of a freely suspended magnetic needle of moment of inertia I and magnetic moment m in uniform field B.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Period of small oscillations",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\mathcal{I}",
        "meaning": "Moment of inertia about suspension axis",
        "unit": "\\text{kg}\\cdot\\text{m}^2"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Horizontal magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Small angular amplitude (\u03b8 << 1 rad where sin \u03b8 \u2248 \u03b8)",
      "Uniform horizontal field B (e.g. Earth's horizontal component B_H)"
    ],
    "signConvention": "Restoring torque: I d\u00b2\u03b8/dt\u00b2 = -mB \u03b8 => d\u00b2\u03b8/dt\u00b2 + (mB/I)\u03b8 = 0.",
    "whenToUse": "Calculate oscillation period in vibration magnetometer, or determine m or B experimentally.",
    "examInsight": "Period T is inversely proportional to sqrt(B) and sqrt(m). If field is quadrupled, period is halved!",
    "relatedIds": [
      "f19_oscillation_frequency",
      "f19_torque_magnetic_dipole"
    ],
    "dimensions": "[M^0 L^0 T^1]",
    "isHighYield": true
  },
  {
    "id": "f19_oscillation_frequency",
    "name": "Frequency of Dipole Oscillations & Magnetic Field Determination",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Oscillations",
    "type": "equation",
    "latex": "f = \\frac{1}{2\\pi} \\sqrt{\\frac{m B}{\\mathcal{I}}} \\implies B = \\frac{4\\pi^2 \\mathcal{I} f^2}{m}",
    "description": "Oscillation frequency f of a magnetic needle used to measure unknown magnetic field B or magnetic moment m.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Oscillation frequency",
        "unit": "\\text{Hz or s}^{-1}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "\\mathcal{I}",
        "meaning": "Moment of inertia",
        "unit": "\\text{kg}\\cdot\\text{m}^2"
      }
    ],
    "validity": [
      "Small angle oscillations",
      "Linear restoring torque regime"
    ],
    "signConvention": "Frequency squared is directly proportional to B: f\u00b2 \u221d B.",
    "whenToUse": "Comparing magnetic fields at two locations: B\u2081/B\u2082 = f\u2081\u00b2/f\u2082\u00b2 = T\u2082\u00b2/T\u2081\u00b2.",
    "examInsight": "Vibration magnetometer comparison rule: B\u2081/B\u2082 = (T\u2082/T\u2081)\u00b2 = (f\u2081/f\u2082)\u00b2. Frequently tested in IISER IAT!",
    "relatedIds": [
      "f19_small_oscillations_period"
    ],
    "dimensions": "[M^0 L^0 T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_translational_force_nonuniform",
    "name": "Translational Force on Dipole in Non-Uniform Magnetic Field",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Force in Non-Uniform Field",
    "type": "equation",
    "latex": "\\vec{F} = \\nabla(\\vec{m}\\cdot\\vec{B}) = m_z \\frac{\\partial \\vec{B}}{\\partial z} \\quad (\\text{along gradient})",
    "description": "Net translational force exerted on a magnetic dipole in an inhomogeneous magnetic field. In a uniform field, net force is strictly zero.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Net translational force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "\\nabla B",
        "meaning": "Magnetic field gradient tensor/vector",
        "unit": "\\text{T/m}"
      }
    ],
    "validity": [
      "Inhomogeneous magnetic field (non-zero spatial gradient)",
      "Dipole dimensions small compared to field variations"
    ],
    "signConvention": "If m is parallel to B, dipole is attracted towards regions of stronger magnetic field.",
    "whenToUse": "Stern-Gerlach experiment, magnetic levitation, force between two magnets, or attraction of iron filings.",
    "examInsight": "UNIFORM FIELD: F_net = 0, tau_net != 0. NON-UNIFORM FIELD: Both F_net != 0 and tau_net != 0!",
    "relatedIds": [
      "f19_torque_magnetic_dipole",
      "f19_potential_energy_dipole"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_cutting_magnet_transverse",
    "name": "Cutting a Bar Magnet Transversely (Perpendicular to Length)",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Cutting Magnets",
    "type": "rule",
    "latex": "m' = q_m \\cdot \\ell = \\frac{m}{2}, \\quad q_m' = q_m, \\quad \\mathcal{I}' = \\frac{1}{8}\\mathcal{I}",
    "description": "When a bar magnet of moment m and length 2l is cut perpendicular to its length into two equal halves, each half retains pole strength q_m but has half length l, so m' = m/2.",
    "variables": [
      {
        "symbol": "m'",
        "meaning": "New magnetic moment of each half",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "m",
        "meaning": "Original magnetic moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "q_m'",
        "meaning": "Pole strength of each half",
        "unit": "\\text{A}\\cdot\\text{m}"
      },
      {
        "symbol": "\\mathcal{I}'",
        "meaning": "Moment of inertia about perpendicular bisector",
        "unit": "\\text{kg}\\cdot\\text{m}^2"
      }
    ],
    "validity": [
      "Cut strictly perpendicular to the magnetic axis into two identical pieces"
    ],
    "signConvention": "New opposite poles form at the cut faces (S | N S | N).",
    "whenToUse": "Predicting new dipole moment and oscillation time period after cutting a magnet transversely.",
    "examInsight": "Since I' = (1/2 mass)(1/2 length)\u00b2 / 12 = I/8, and m' = m/2, the new period is T' = 2\u03c0 sqrt((I/8)/((m/2)B)) = T/2! Time period is halved!",
    "relatedIds": [
      "f19_cutting_magnet_longitudinal",
      "f19_small_oscillations_period"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_cutting_magnet_longitudinal",
    "name": "Cutting a Bar Magnet Longitudinally (Parallel to Length)",
    "module": "bar-magnet",
    "moduleId": 1,
    "category": "Cutting Magnets",
    "type": "rule",
    "latex": "m' = \\left(\\frac{q_m}{2}\\right) (2\\ell) = \\frac{m}{2}, \\quad q_m' = \\frac{q_m}{2}, \\quad \\mathcal{I}' = \\frac{1}{2}\\mathcal{I}",
    "description": "When cut along its length into two equal halves, the length remains 2l but pole strength is halved, giving m' = m/2.",
    "variables": [
      {
        "symbol": "m'",
        "meaning": "New magnetic moment of each half",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "q_m'",
        "meaning": "Pole strength of each half",
        "unit": "\\text{A}\\cdot\\text{m}"
      },
      {
        "symbol": "\\mathcal{I}'",
        "meaning": "Moment of inertia of each half",
        "unit": "\\text{kg}\\cdot\\text{m}^2"
      }
    ],
    "validity": [
      "Cut along the longitudinal axis into two equal symmetric strips"
    ],
    "signConvention": "Both halves have same length but half cross-sectional area and pole strength.",
    "whenToUse": "Calculate properties of longitudinally split magnets.",
    "examInsight": "For longitudinal cut: I' = I/2 and m' = m/2, so T' = 2\u03c0 sqrt((I/2)/((m/2)B)) = T! The oscillation time period remains completely UNCHANGED!",
    "relatedIds": [
      "f19_cutting_magnet_transverse",
      "f19_small_oscillations_period"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_magnetic_flux_definition",
    "name": "Magnetic Flux Definition (Uniform Field, Planar Area)",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "core",
    "latex": "\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta",
    "description": "Scalar product of uniform magnetic flux density vector B and area vector A inclined at angle \u03b8 with B.",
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
        "meaning": "Angle between field vector B and area normal vector A",
        "unit": "\\text{rad or degrees}"
      }
    ],
    "validity": [
      "Uniform magnetic field B over flat planar area A",
      "Area normal points outwards for closed surfaces or by right-hand rule for open loops"
    ],
    "signConvention": "Flux is maximum positive (BA) when B is parallel to normal (\u03b8 = 0\u00b0), zero when B is in plane of surface (\u03b8 = 90\u00b0), negative (-BA) when antiparallel (\u03b8 = 180\u00b0).",
    "whenToUse": "Calculate magnetic flux passing through flat surfaces, coils, or loop faces.",
    "examInsight": "IIT/IISER Trap: Be careful whether angle \u03b8 is given with the surface NORMAL or with the surface PLANE! If angle with plane is \u03c6, then \u03b8 = 90\u00b0 - \u03c6.",
    "relatedIds": [
      "f19_general_magnetic_flux_surface_integral",
      "f19_integral_gauss_law_magnetism"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_general_magnetic_flux_surface_integral",
    "name": "General Magnetic Flux Surface Integral",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "equation",
    "latex": "\\Phi_B = \\iint_S \\vec{B} \\cdot d\\vec{A}",
    "description": "General definition of magnetic flux over an arbitrary curved or open surface S immersed in a non-uniform magnetic field B.",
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
        "meaning": "Differential vector surface area element (dA n\u0302)",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Valid for any smooth oriented open or closed surface S and non-uniform B"
    ],
    "signConvention": "Sign depends on choice of surface normal unit vector n\u0302.",
    "whenToUse": "Use for integrating flux across curved surfaces like hemispheres, cylinders, or varying fields.",
    "examInsight": "1 Weber = 1 T\u00b7m\u00b2 = 1 V\u00b7s = 1 J/A = 10\u2078 Maxwell (CGS unit).",
    "relatedIds": [
      "f19_magnetic_flux_definition",
      "f19_integral_gauss_law_magnetism"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_integral_gauss_law_magnetism",
    "name": "Integral Form of Gauss's Law for Magnetism",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Gauss's Law",
    "type": "theorem",
    "latex": "\\oint_S \\vec{B} \\cdot d\\vec{A} = 0",
    "description": "The net magnetic flux through any arbitrary closed Gaussian surface S is identically zero. Magnetic field lines always form continuous closed loops without start or end points.",
    "variables": [
      {
        "symbol": "\\oint_S",
        "meaning": "Surface integral evaluated over closed surface S",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Outward normal differential area element",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Universal Maxwell equation: strictly valid for ANY closed surface of any geometry, in any media, at all times"
    ],
    "signConvention": "Outward flux is positive, inward flux is negative; net total algebraic sum is strictly zero.",
    "whenToUse": "Calculate flux through one face of a closed surface knowing the flux through remaining faces, or prove non-existence of magnetic monopoles.",
    "examInsight": "Guaranteed IISER Question: Inward flux always equals outward flux. Unlike electrostatics, there is no isolated magnetic charge inside any closed volume.",
    "relatedIds": [
      "f19_differential_gauss_law_magnetism",
      "f19_flux_conservation_closed_surface",
      "f19_non_existence_isolated_monopoles"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_differential_gauss_law_magnetism",
    "name": "Differential (Point) Form of Gauss's Law for Magnetism",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Gauss's Law",
    "type": "theorem",
    "latex": "\\nabla \\cdot \\vec{B} = 0 \\iff \\frac{\\partial B_x}{\\partial x} + \\frac{\\partial B_y}{\\partial y} + \\frac{\\partial B_z}{\\partial z} = 0",
    "description": "The divergence of the magnetic flux density vector is zero at every point in space, proving that B is a solenoidal vector field with neither sources nor sinks.",
    "variables": [
      {
        "symbol": "\\nabla \\cdot \\vec{B}",
        "meaning": "Divergence of magnetic flux density",
        "unit": "\\text{T/m}"
      },
      {
        "symbol": "B_x, B_y, B_z",
        "meaning": "Cartesian components of magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Exact at every point in classical electrodynamics, in vacuum and inside matter"
    ],
    "signConvention": "Zero divergence everywhere implies zero net outward field line generation.",
    "whenToUse": "Check if a given mathematical vector field B(x,y,z) is physically realizable as a magnetic field.",
    "examInsight": "If an exam question asks: 'Which of the following can represent an electrostatic or magnetic field?' Check \u2207\u00b7B = 0! If \u2207\u00b7B != 0, it cannot be a real magnetic field.",
    "relatedIds": [
      "f19_integral_gauss_law_magnetism",
      "f19_magnetic_vector_potential"
    ],
    "dimensions": "[M L^{-1} T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_non_existence_isolated_monopoles",
    "name": "Absence of Observed Isolated Magnetic Monopoles",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Monopoles",
    "type": "rule",
    "latex": "\\sum q_{m, \\text{enc}} = 0 \\implies \\oint_S \\vec{B} \\cdot d\\vec{A} = \\mu_0 \\sum q_{m, \\text{enc}} = 0",
    "description": "Physical statement that isolated single magnetic poles (North without South) do not exist in nature. Every magnetic entity is inherently dipolar or multipolar.",
    "variables": [
      {
        "symbol": "q_{m, \\text{enc}}",
        "meaning": "Net enclosed magnetic charge",
        "unit": "\\text{A}\\cdot\\text{m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m}"
      }
    ],
    "validity": [
      "Observed across all known experimental physical scales in classical electromagnetism"
    ],
    "signConvention": "Breaking or cutting a magnet produces two dipoles, never isolated poles.",
    "whenToUse": "Explaining why magnetic field lines never terminate and why cutting a magnet in half yields two complete magnets.",
    "examInsight": "If magnetic monopoles were discovered, Gauss's law would be modified to \u222e B\u00b7dA = \u03bc\u2080 q_m, symmetric to \u222e E\u00b7dA = q/\u03b5\u2080.",
    "relatedIds": [
      "f19_integral_gauss_law_magnetism",
      "f19_cutting_magnet_transverse"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_flux_conservation_closed_surface",
    "name": "Flux Inflow-Outflow Equality Theorem",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Flux Conservation",
    "type": "conservation",
    "latex": "\\Phi_{\\text{entering}} = \\Phi_{\\text{leaving}} \\implies \\Phi_{\\text{net}} = \\Phi_{\\text{out}} - \\Phi_{\\text{in}} = 0",
    "description": "Total magnetic flux entering any closed boundary volume precisely equals the total magnetic flux leaving the volume.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{entering}}",
        "meaning": "Inward magnetic flux",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\Phi_{\\text{leaving}}",
        "meaning": "Outward magnetic flux",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Any closed surface regardless of whether it encloses currents, magnets, or vacuum"
    ],
    "signConvention": "Inward flux is evaluated with dA pointing outward, so \u03a6_in = -\u222b_{in} B\u00b7dA.",
    "whenToUse": "Calculate the magnetic flux through complex open curved surfaces by completing them into a closed volume with an easy flat face.",
    "examInsight": "High-yield trick: To find flux through a hemisphere cap, close it with a flat circular disc! Flux through cap = flux through disc.",
    "relatedIds": [
      "f19_flux_through_hemispherical_shell",
      "f19_integral_gauss_law_magnetism"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_flux_through_hemispherical_shell",
    "name": "Magnetic Flux Through Hemispherical Open Shell in Uniform Field",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Open Surfaces",
    "type": "equation",
    "latex": "\\Phi_{\\text{hemi}} = B \\,(\\pi R^2) = \\Phi_{\\text{flat base}}",
    "description": "Magnetic flux passing through an open hemispherical surface of radius R placed in a uniform magnetic field B parallel to its central axis equals the flux through its circular planar base.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{hemi}}",
        "meaning": "Magnetic flux through curved hemisphere surface",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "B",
        "meaning": "Uniform magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of hemisphere",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Uniform magnetic field B aligned along hemisphere symmetry axis"
    ],
    "signConvention": "Equal to projected cross-sectional area perpendicular to B.",
    "whenToUse": "Compute flux through curved geometries (cones, bowls, hemispheres) without solving double surface integrals.",
    "examInsight": "By Gauss's law for closed surface (hemisphere + flat base): \u03a6_hemi + \u03a6_flat = 0. Therefore |\u03a6_hemi| = |\u03a6_flat| = B \u03c0 R\u00b2.",
    "relatedIds": [
      "f19_flux_conservation_closed_surface",
      "f19_flux_open_cylindrical_cap"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_flux_open_cylindrical_cap",
    "name": "Magnetic Flux Through Curved Cylindrical Surface",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Open Surfaces",
    "type": "equation",
    "latex": "\\Phi_{\\text{curved}} = - (\\Phi_{\\text{base 1}} + \\Phi_{\\text{base 2}})",
    "description": "For any closed cylinder in a magnetic field, the flux across the curved mantle equals the negative sum of fluxes through its planar flat end caps.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{curved}}",
        "meaning": "Flux through cylindrical curved wall",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\Phi_{\\text{base 1,2}}",
        "meaning": "Flux through flat circular circular bases",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Arbitrary magnetic field across cylinder"
    ],
    "signConvention": "If field lines enter base 1 and exit base 2 along axis, curved surface flux is zero.",
    "whenToUse": "Calculating flux leakage through solenoid sides or curved pipe walls.",
    "examInsight": "In a long ideal solenoid, B is parallel to the axis: flux enters one end and exits the other; flux through curved walls is zero.",
    "relatedIds": [
      "f19_flux_conservation_closed_surface"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f19_gaussian_box_bar_magnet_end",
    "name": "Gaussian Box Enclosing One Pole of Bar Magnet",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Gauss's Law",
    "type": "theorem",
    "latex": "\\Phi_{\\text{outside}} + \\Phi_{\\text{inside}} = 0 \\implies \\Phi_{\\text{inside}} = -\\Phi_{\\text{outside}}",
    "description": "Even when a Gaussian surface encloses only the North pole of a bar magnet, the net flux is strictly zero because field lines pass continuously through the interior of the magnet from South to North.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{outside}}",
        "meaning": "Outward flux through box faces outside the magnet",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\Phi_{\\text{inside}}",
        "meaning": "Inward flux through cross-section inside the magnet",
        "unit": "\\text{Wb}"
      }
    ],
    "validity": [
      "Always holds: magnetic field lines inside a bar magnet run from South to North, forming closed loops"
    ],
    "signConvention": "All field lines leaving the North pole outside enter back through the South pole and cross through the interior.",
    "whenToUse": "Explaining the continuity of magnetic field lines through magnet interiors.",
    "examInsight": "CORE CONCEPTUAL TRAP: Many students think enclosing the North pole gives positive flux! False! Net flux is STILL ZERO because lines enter through the magnet's body.",
    "relatedIds": [
      "f19_integral_gauss_law_magnetism",
      "f19_non_existence_isolated_monopoles"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_magnetic_vector_potential",
    "name": "Magnetic Vector Potential Representation",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Potential Theory",
    "type": "equation",
    "latex": "\\vec{B} = \\nabla \\times \\vec{A} \\implies \\nabla \\cdot \\vec{B} = \\nabla \\cdot (\\nabla \\times \\vec{A}) \\equiv 0",
    "description": "Because the divergence of any curl is identically zero, Gauss's law for magnetism guarantees that B can always be expressed as the curl of a magnetic vector potential A.",
    "variables": [
      {
        "symbol": "\\vec{A}",
        "meaning": "Magnetic vector potential",
        "unit": "\\text{T}\\cdot\\text{m or Wb/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universally valid in classical electrodynamics"
    ],
    "signConvention": "Gauge freedom allows adding any gradient \u2207\u03bb to A without altering B (Coulomb gauge \u2207\u00b7A = 0).",
    "whenToUse": "Advanced vector analysis or connecting magnetic flux to line integral of A via Stokes' theorem.",
    "examInsight": "Stokes' Theorem: \u03a6_B = \u222c_S (\u2207 \u00d7 A)\u00b7dA = \u222e_C A\u00b7dl. Magnetic flux equals line integral of vector potential around boundary!",
    "relatedIds": [
      "f19_differential_gauss_law_magnetism"
    ],
    "dimensions": "[M L T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f19_electrostatic_vs_magnetic_gauss",
    "name": "Gauss's Law Dual Comparison: Electrostatics vs Magnetism",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Comparison",
    "type": "theorem",
    "latex": "\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0} \\quad \\text{vs} \\quad \\oint_S \\vec{B} \\cdot d\\vec{A} = 0",
    "description": "Fundamental symmetry and distinction between Maxwell's first and second equations: electric field lines have sources (positive charges) and sinks (negative charges), whereas magnetic field lines have neither.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m or N/C}"
      },
      {
        "symbol": "q_{\\text{enc}}",
        "meaning": "Net enclosed electric charge",
        "unit": "\\text{C}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universal across all physics"
    ],
    "signConvention": "\u222e E\u00b7dA can be positive, negative, or zero; \u222e B\u00b7dA is ALWAYS strictly zero.",
    "whenToUse": "Answering IISER comparative assertion-reason and multi-statement conceptual questions.",
    "examInsight": "Field line topology: Electric field lines cannot form closed loops in electrostatics; Magnetic field lines MUST form closed continuous loops.",
    "relatedIds": [
      "f19_integral_gauss_law_magnetism"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_zero_flux_vs_zero_field",
    "name": "Zero Net Flux vs Zero Field Theorem",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Gauss's Law",
    "type": "rule",
    "latex": "\\oint_S \\vec{B} \\cdot d\\vec{A} = 0 \\quad \\centernot\\implies \\quad \\vec{B} = 0",
    "description": "Zero net magnetic flux through a closed surface does NOT imply that the magnetic field is zero on or inside that surface. It only means inward flux equals outward flux.",
    "variables": [
      {
        "symbol": "\\oint_S \\vec{B} \\cdot d\\vec{A}",
        "meaning": "Net closed surface flux",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field at surface points",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universal mathematical and physical principle"
    ],
    "signConvention": "Field can be arbitrarily intense across the boundary while the integral remains exactly zero.",
    "whenToUse": "Debugging common misconceptions in concept-check questions.",
    "examInsight": "Example: Inside an MRI machine or between strong neodymium pole pieces, B = 3 T, yet the net flux through any closed sphere inside is exactly 0 Wb.",
    "relatedIds": [
      "f19_integral_gauss_law_magnetism",
      "f19_flux_conservation_closed_surface"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_flux_through_inclined_planar_loop",
    "name": "Magnetic Flux Through Inclined Planar Coil",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Magnetic Flux",
    "type": "equation",
    "latex": "\\Phi_B = N B A \\sin\\phi = N B A \\cos(90^\\circ - \\phi)",
    "description": "Magnetic flux through an N-turn coil of area A when the plane of the coil makes an angle \u03c6 with the magnetic field direction.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Number of turns in coil",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\phi",
        "meaning": "Angle between plane of coil and magnetic field B",
        "unit": "\\text{rad or degrees}"
      },
      {
        "symbol": "A",
        "meaning": "Area of each turn",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field B across all N turns"
    ],
    "signConvention": "When coil plane is parallel to B (\u03c6 = 0\u00b0), normal is at 90\u00b0, so flux is 0. When plane is perpendicular to B (\u03c6 = 90\u00b0), flux is maximum NBA.",
    "whenToUse": "Calculate flux linkage in AC generators, galvanometers, and rotating coils.",
    "examInsight": "Always identify whether the angle in the problem is specified relative to the COIL PLANE or the COIL NORMAL. This single trap catches 40% of candidates!",
    "relatedIds": [
      "f19_magnetic_flux_definition"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_stokes_theorem_flux_vector_potential",
    "name": "Stokes' Theorem Linking Flux to Vector Potential Line Integral",
    "module": "gauss-law",
    "moduleId": 2,
    "category": "Potential Theory",
    "type": "theorem",
    "latex": "\\Phi_B = \\iint_S \\vec{B} \\cdot d\\vec{A} = \\oint_{\\partial S} \\vec{A} \\cdot d\\vec{\\ell}",
    "description": "Total magnetic flux through any open surface S spanning a closed perimeter loop \u2202S equals the circulation line integral of magnetic vector potential A around \u2202S.",
    "variables": [
      {
        "symbol": "\\Phi_B",
        "meaning": "Magnetic flux across bounded surface S",
        "unit": "\\text{Wb}"
      },
      {
        "symbol": "\\partial S",
        "meaning": "Closed contour boundary curve of surface S",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\vec{A}",
        "meaning": "Magnetic vector potential",
        "unit": "\\text{T}\\cdot\\text{m}"
      },
      {
        "symbol": "d\\vec{\\ell}",
        "meaning": "Line element along loop",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Any piecewise smooth open surface and bounded perimeter"
    ],
    "signConvention": "Right-hand rule connects surface normal orientation to line integral contour direction.",
    "whenToUse": "Aharonov-Bohm effect, superconducting flux quantization (\u03a6\u2080 = h/2e), and loop calculations.",
    "examInsight": "Flux depends only on the contour boundary \u2202S, confirming that any two surfaces sharing the same perimeter capture identical flux in a solenoidal field.",
    "relatedIds": [
      "f19_magnetic_vector_potential",
      "f19_flux_conservation_closed_surface"
    ],
    "dimensions": "[M L^2 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f19_magnetisation_vector_definition",
    "name": "Magnetisation Vector Definition (Dipole Moment Density)",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Magnetisation",
    "type": "core",
    "latex": "\\vec{M} = \\frac{\\sum \\vec{m}_i}{\\Delta V} = \\frac{\\vec{m}_{\\text{net}}}{V}",
    "description": "Macroscopic magnetisation vector defined as net magnetic dipole moment per unit volume of material.",
    "variables": [
      {
        "symbol": "\\vec{M}",
        "meaning": "Magnetisation vector",
        "unit": "\\text{A/m or A}\\cdot\\text{m}^{-1}"
      },
      {
        "symbol": "\\vec{m}_{\\text{net}}",
        "meaning": "Vector sum of microscopic atomic magnetic dipoles",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "V",
        "meaning": "Volume of magnetic material",
        "unit": "\\text{m}^3"
      }
    ],
    "validity": [
      "Continuous macroscopic limit: volume element \u0394V large compared to atomic dimensions",
      "Homogeneous or local volume average"
    ],
    "signConvention": "Points along the direction of net aligned magnetic dipole moments.",
    "whenToUse": "Calculate degree of magnetic alignment in a bulk material, or relate bulk magnetization to atomic dipoles.",
    "examInsight": "Unit of M is A/m (Amperes per meter). Notice this is IDENTICAL to the unit of magnetic intensity H!",
    "relatedIds": [
      "f19_magnetisation_pole_strength",
      "f19_magnetic_intensity_H_def",
      "f19_constitutive_relation_B_H_M"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_magnetisation_pole_strength",
    "name": "Magnetisation Expressed in Fictitious Pole Strength",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Magnetisation",
    "type": "equation",
    "latex": "M = \\frac{m}{V} = \\frac{q_m (2\\ell)}{A (2\\ell)} = \\frac{q_m}{A}",
    "description": "For a uniformly magnetized bar of cross-sectional area A and length 2l, the magnetisation equals the pole strength per unit cross-sectional area.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Magnetisation magnitude",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "q_m",
        "meaning": "Pole strength at end faces",
        "unit": "\\text{A}\\cdot\\text{m}"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area perpendicular to length",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Uniform longitudinal magnetisation along prismatic bar"
    ],
    "signConvention": "Directly analogous to electrostatic surface charge density \u03c3 = q/A.",
    "whenToUse": "Connecting fictitious pole strength concepts with modern macroscopic magnetisation.",
    "examInsight": "Dimensional verification: [q_m] = A\u00b7m, [A] = m\u00b2 => [M] = (A\u00b7m)/m\u00b2 = A/m. Perfectly matches dipole density!",
    "relatedIds": [
      "f19_magnetisation_vector_definition",
      "f19_bound_surface_current"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_magnetic_intensity_H_def",
    "name": "Magnetic Intensity (Auxiliary Magnetic Field H)",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Magnetic Intensity",
    "type": "core",
    "latex": "\\vec{H} = \\frac{\\vec{B}}{\\mu_0} - \\vec{M}",
    "description": "Auxiliary magnetic field vector H generated solely by external macroscopic free conduction currents, independent of bound atomic currents.",
    "variables": [
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity vector",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Total magnetic flux density (includes material response)",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4\u03c0 \u00d7 10\u207b\u2077 H/m)",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\vec{M}",
        "meaning": "Material magnetisation vector",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Universal macroscopic Maxwell definition valid in all media"
    ],
    "signConvention": "In vacuum, M = 0 so H = B/\u03bc\u2080.",
    "whenToUse": "Use when separating the external magnetizing effort of coils from the internal response of matter.",
    "examInsight": "Distinguish carefully: B is total magnetic field (measured in Tesla); H is magnetizing intensity (measured in A/m).",
    "relatedIds": [
      "f19_constitutive_relation_B_H_M",
      "f19_ampere_circuital_law_H"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_constitutive_relation_B_H_M",
    "name": "Fundamental Macroscopic Constitutive Relation",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Constitutive Relations",
    "type": "core",
    "latex": "\\vec{B} = \\mu_0 (\\vec{H} + \\vec{M})",
    "description": "Fundamental relationship linking the total magnetic induction B to the external magnetizing intensity H and the material's induced magnetisation M.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Total magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m or N/A}^2"
      },
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity (from free currents)",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\vec{M}",
        "meaning": "Magnetisation (from bound currents)",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Universally exact in all media (linear, non-linear, ferromagnetic, diamagnetic, paramagnetic)"
    ],
    "signConvention": "Vector sum of H and M multiplied by scalar \u03bc\u2080.",
    "whenToUse": "Calculate any one of B, H, or M knowing the other two.",
    "examInsight": "TOP IISER QUESTION: 'Which of the following is always true inside any magnetic material?' B = \u03bc\u2080(H + M) is ALWAYS true, even in non-linear ferromagnets where B = \u03bcH fails!",
    "relatedIds": [
      "f19_magnetic_intensity_H_def",
      "f19_linear_susceptibility_relation"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_linear_susceptibility_relation",
    "name": "Linear Isotropic Medium Magnetisation (Susceptibility Relation)",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Susceptibility",
    "type": "equation",
    "latex": "\\vec{M} = \\chi_m \\vec{H}",
    "description": "Linear response approximation where magnetisation is directly proportional to applied magnetic intensity H via dimensionless magnetic susceptibility \u03c7_m.",
    "variables": [
      {
        "symbol": "\\vec{M}",
        "meaning": "Induced magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\chi_m",
        "meaning": "Magnetic susceptibility (dimensionless scalar)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Linear, isotropic, and homogeneous magnetic materials (dia- and paramagnets in moderate fields)",
      "FAILS for ferromagnets due to hysteresis and saturation"
    ],
    "signConvention": "\u03c7_m < 0 for diamagnets (M opposes H); \u03c7_m > 0 for paramagnets (M aligns with H).",
    "whenToUse": "Calculate induced magnetization in dia- and paramagnetic media.",
    "examInsight": "Crucial distinction: M = \u03c7_m H, NOT M = \u03c7_m B! Susceptibility is defined with respect to H.",
    "relatedIds": [
      "f19_constitutive_relation_B_H_M",
      "f19_relative_permeability_def"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_relative_permeability_def",
    "name": "Relative Permeability and Susceptibility Relation",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Permeability",
    "type": "theorem",
    "latex": "\\mu_r = 1 + \\chi_m",
    "description": "Fundamental relationship linking relative magnetic permeability \u03bc_r to the magnetic susceptibility \u03c7_m of a linear medium.",
    "variables": [
      {
        "symbol": "\\mu_r",
        "meaning": "Relative magnetic permeability (B / (\u03bc\u2080 H))",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\chi_m",
        "meaning": "Magnetic susceptibility",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Linear isotropic media: B = \u03bc\u2080(H + M) = \u03bc\u2080(H + \u03c7_m H) = \u03bc\u2080(1 + \u03c7_m)H"
    ],
    "signConvention": "Vacuum: \u03c7_m = 0, \u03bc_r = 1. Diamagnets: \u03c7_m < 0, \u03bc_r < 1. Paramagnets: \u03c7_m > 0, \u03bc_r > 1. Ferromagnets: \u03c7_m >> 1, \u03bc_r >> 1.",
    "whenToUse": "Convert between susceptibility and relative permeability.",
    "examInsight": "For a superconductor (perfect diamagnet): \u03c7_m = -1 => \u03bc_r = 1 + (-1) = 0! Inside a superconductor, B = \u03bc\u2080 \u03bc_r H = 0 (Meissner Effect)!",
    "relatedIds": [
      "f19_total_permeability_def",
      "f19_linear_susceptibility_relation"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_total_permeability_def",
    "name": "Total Magnetic Permeability of Medium",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Permeability",
    "type": "equation",
    "latex": "\\mu = \\mu_0 \\mu_r = \\mu_0 (1 + \\chi_m)",
    "description": "Total magnetic permeability of a medium representing the absolute ratio of flux density B to magnetic intensity H in linear media.",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "Total magnetic permeability",
        "unit": "\\text{T}\\cdot\\text{m/A or H/m or N/A}^2"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of vacuum (4\u03c0 \u00d7 10\u207b\u2077 H/m)",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Linear medium regime"
    ],
    "signConvention": "Always positive in ordinary matter. Dimensions match \u03bc\u2080: [M L T\u207b\u00b2 I\u207b\u00b2].",
    "whenToUse": "Calculate magnetic inductance or field inside cores filled with magnetic media.",
    "examInsight": "Dimensional formula of permeability \u03bc: [M L T\u207b\u00b2 I\u207b\u00b2]. One of the most frequently asked dimensional formulas in IAT!",
    "relatedIds": [
      "f19_linear_medium_B_mu_H",
      "f19_relative_permeability_def"
    ],
    "dimensions": "[M L T^{-2} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_linear_medium_B_mu_H",
    "name": "Linear Medium Magnetic Induction Formula",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Constitutive Relations",
    "type": "equation",
    "latex": "\\vec{B} = \\mu \\vec{H} = \\mu_0 \\mu_r \\vec{H}",
    "description": "Constitutive relation for linear isotropic media directly connecting total induction B to magnetic intensity H via total permeability \u03bc.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic flux density",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu",
        "meaning": "Permeability of the medium",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Valid ONLY for linear media where susceptibility is constant (dia and paramagnets)",
      "Does NOT hold for ferromagnetic materials with non-linear saturation or hysteresis"
    ],
    "signConvention": "In linear dia/paramagnets, B and H are strictly collinear.",
    "whenToUse": "Calculate B from H in solenoids with linear core materials.",
    "examInsight": "Never use B = \u03bcH for ferromagnets without specifying the differential or chord permeability, because \u03bc depends heavily on H and history!",
    "relatedIds": [
      "f19_constitutive_relation_B_H_M",
      "f19_solenoid_magnetic_intensity_H"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_solenoid_magnetic_intensity_H",
    "name": "Magnetic Intensity Inside a Long Solenoid from Free Current",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Solenoid Core",
    "type": "core",
    "latex": "H = n I_{\\text{free}} = \\frac{N}{L} I",
    "description": "Magnetic intensity inside an ideal long solenoid is determined solely by the free conduction current and turn density, completely independent of core material.",
    "variables": [
      {
        "symbol": "H",
        "meaning": "Magnetic intensity",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "n",
        "meaning": "Number of turns per unit length (N/L)",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "I_{\\text{free}}",
        "meaning": "Free electric current through solenoid windings",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Long ideal solenoid (length L >> radius R)",
      "Uniform winding density"
    ],
    "signConvention": "H is identical whether the solenoid core is empty vacuum, wood, copper, aluminum, or iron!",
    "whenToUse": "Determine H in any solenoid or toroid given current and geometry.",
    "examInsight": "GOLDEN IISER RULE: Inserting an iron core into a solenoid DOES NOT CHANGE H! H remains n I. But it increases B by a factor of \u03bc_r!",
    "relatedIds": [
      "f19_solenoid_total_B_with_core",
      "f19_solenoid_core_magnetisation"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_solenoid_total_B_with_core",
    "name": "Total Magnetic Induction Inside Solenoid with Magnetic Core",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Solenoid Core",
    "type": "core",
    "latex": "B = \\mu_0 \\mu_r n I = \\mu n I = \\mu_0 (n I + M)",
    "description": "Total magnetic flux density inside a long solenoid filled with a magnetic core of relative permeability \u03bc_r.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Total magnetic flux density inside core",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability of core material",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "n",
        "meaning": "Turns per unit length",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "I",
        "meaning": "Current in windings",
        "unit": "\\text{A}"
      },
      {
        "symbol": "M",
        "meaning": "Magnetisation of core",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Long solenoid filled uniformly with linear or saturated core"
    ],
    "signConvention": "B_core = \u03bc_r B_air. For soft iron (\u03bc_r ~ 1000), B increases a thousandfold!",
    "whenToUse": "Calculate the magnetic field of electromagnets, transformers, and chokes.",
    "examInsight": "B_total = B_free + B_bound = \u03bc\u2080 H + \u03bc\u2080 M = \u03bc\u2080 n I + \u03bc\u2080 M. Core material provides the extra \u03bc\u2080 M contribution.",
    "relatedIds": [
      "f19_solenoid_magnetic_intensity_H",
      "f19_solenoid_core_magnetisation"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_solenoid_core_magnetisation",
    "name": "Magnetisation Induced in Solenoid Core",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Solenoid Core",
    "type": "equation",
    "latex": "M = \\chi_m H = (\\mu_r - 1) n I",
    "description": "The magnetisation induced in the magnetic core of a solenoid carrying current I with turn density n.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Induced core magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\chi_m",
        "meaning": "Susceptibility of core",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability (1 + \u03c7_m)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "n I",
        "meaning": "Ampere-turns per meter (H)",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Linear core material inside long solenoid"
    ],
    "signConvention": "Points along solenoid axis parallel to H for paramagnets/ferromagnets.",
    "whenToUse": "Calculate induced dipole moment per volume or equivalent surface current.",
    "examInsight": "Since M = (\u03bc_r - 1)n I, if \u03bc_r = 500, M is 499 times n I. The magnetization dominates the total field by 499:1!",
    "relatedIds": [
      "f19_solenoid_total_B_with_core",
      "f19_bound_surface_current"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_bound_surface_current",
    "name": "Bound (Amperian) Surface Current Density",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Bound Currents",
    "type": "equation",
    "latex": "\\vec{K}_b = \\vec{M} \\times \\hat{n}",
    "description": "Equivalent bound surface current per unit length circulating on the perimeter of a magnetized object, where n\u0302 is the outward unit normal.",
    "variables": [
      {
        "symbol": "\\vec{K}_b",
        "meaning": "Bound surface current density",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\vec{M}",
        "meaning": "Magnetisation vector inside material",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward surface unit normal",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Macroscopic boundary between magnetized medium and surrounding space"
    ],
    "signConvention": "Right-hand rule cross product M \u00d7 n\u0302 gives direction of circulating Amperian surface current.",
    "whenToUse": "Calculate the equivalence between a magnetized cylinder and an identical solenoid carrying surface current K_b.",
    "examInsight": "For a uniformly axially magnetized cylinder, K_b = M. This proves that a uniformly magnetized bar magnet is physically equivalent to a surface current sheet solenoid!",
    "relatedIds": [
      "f19_bound_volume_current",
      "f19_magnetisation_vector_definition"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_bound_volume_current",
    "name": "Bound Volume Current Density (Non-Uniform Magnetisation)",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Bound Currents",
    "type": "equation",
    "latex": "\\vec{J}_b = \\nabla \\times \\vec{M}",
    "description": "Effective bound volume current density arising from microscopic curl (spatial inhomogeneity) of the magnetisation vector.",
    "variables": [
      {
        "symbol": "\\vec{J}_b",
        "meaning": "Bound volume current density",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\vec{M}",
        "meaning": "Magnetisation vector",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Continuous non-uniform magnetization profile inside medium"
    ],
    "signConvention": "If magnetisation is uniform (M = constant), \u2207 \u00d7 M = 0 so J_b = 0 everywhere inside.",
    "whenToUse": "Analyzing non-uniform magnetic media or verifying macroscopic Maxwell equations.",
    "examInsight": "For uniform magnetization, J_b = 0 inside! All effective magnetic currents reside purely on the surface as K_b.",
    "relatedIds": [
      "f19_bound_surface_current"
    ],
    "dimensions": "[M^0 L^{-2} T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f19_ampere_circuital_law_H",
    "name": "Ampere's Circuital Law for Auxiliary Field H",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Circuital Law",
    "type": "theorem",
    "latex": "\\oint_C \\vec{H} \\cdot d\\vec{\\ell} = I_{\\text{free, enc}}",
    "description": "Line integral of magnetic intensity H around any closed path C equals the net macroscopic free conduction current enclosed, unaffected by bound atomic currents.",
    "variables": [
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic intensity",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "d\\vec{\\ell}",
        "meaning": "Contour line element",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I_{\\text{free, enc}}",
        "meaning": "Enclosed free conduction current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Magnetostatic steady-state currents (no time-varying electric displacement current)"
    ],
    "signConvention": "Line integral orientation linked to enclosed current by right-hand rule.",
    "whenToUse": "Calculate H in systems with magnetic materials without needing to calculate unknown bound currents.",
    "examInsight": "Compare: \u222e B\u00b7dl = \u03bc\u2080(I_free + I_bound), while \u222e H\u00b7dl = I_free ONLY. H is exquisitely useful because it bypasses complicated bound currents!",
    "relatedIds": [
      "f19_magnetic_intensity_H_def",
      "f19_solenoid_magnetic_intensity_H"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_vacuum_magnetic_relations",
    "name": "Vacuum Magnetic Field Relations",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Vacuum Relations",
    "type": "rule",
    "latex": "\\vec{M} = 0, \\quad \\chi_m = 0, \\quad \\mu_r = 1 \\implies \\vec{B} = \\mu_0 \\vec{H}",
    "description": "In free space (vacuum), there is no material response; magnetisation and susceptibility vanish identically, and relative permeability is exactly 1.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Vacuum magnetic induction",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\vec{H}",
        "meaning": "Vacuum magnetic intensity",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{4\\pi \\times 10^{-7} H/m}"
      }
    ],
    "validity": [
      "Strictly true in classical vacuum"
    ],
    "signConvention": "B and H are parallel scalar multiples in vacuum.",
    "whenToUse": "Baseline reference for all magnetic material response definitions.",
    "examInsight": "In CGS units, \u03bc\u2080 = 1, leading many older texts to write B = H in vacuum, causing immense confusion! In SI units, B and H have DIFFERENT UNITS: Tesla vs A/m.",
    "relatedIds": [
      "f19_constitutive_relation_B_H_M",
      "f19_si_units_dimensions_magnetic"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_si_units_dimensions_magnetic",
    "name": "SI Units and Dimensional Analysis of Magnetic Quantities",
    "module": "magnetisation",
    "moduleId": 3,
    "category": "Dimensional Analysis",
    "type": "rule",
    "latex": "[B] = [\\text{M} \\text{T}^{-2} \\text{I}^{-1}], \\quad [H] = [M] = [\\text{L}^{-1} \\text{I}], \\quad [\\chi_m] = [\\mu_r] = [1]",
    "description": "Definitive dimensional formulas and SI units for the master magnetic quantities: B, H, M, susceptibility \u03c7_m, and relative permeability \u03bc_r.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Tesla: 1 T = 1 N/(A\u00b7m) = 1 Wb/m\u00b2 = 1 kg/(s\u00b2\u00b7A)",
        "unit": "\\text{T}"
      },
      {
        "symbol": "H, M",
        "meaning": "Amperes per meter",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\chi_m, \\mu_r",
        "meaning": "Dimensionless scalars",
        "unit": "\\text{pure numbers}"
      },
      {
        "symbol": "\\mu_0, \\mu",
        "meaning": "Henry per meter: 1 H/m = 1 N/A\u00b2 = 1 kg\u00b7m/(s\u00b2\u00b7A\u00b2)",
        "unit": "\\text{H/m}"
      }
    ],
    "validity": [
      "Universal SI standard"
    ],
    "signConvention": "\u03c7_m and \u03bc_r are strictly dimensionless.",
    "whenToUse": "Dimensional checks and unit conversions in IISER IAT physics problems.",
    "examInsight": "Top 3 Dimensional traps in IAT: 1) [H] is L\u207b\u00b9 I, NOT Tesla. 2) [M] is identical to [H]. 3) [B] has no length term [M T\u207b\u00b2 I\u207b\u00b9].",
    "relatedIds": [
      "f19_constitutive_relation_B_H_M",
      "f19_vacuum_magnetic_relations"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_diamagnetic_susceptibility_characteristic",
    "name": "Diamagnetic Susceptibility and Permeability Characteristics",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Diamagnetism",
    "type": "core",
    "latex": "-1 \\le \\chi_m < 0 \\implies 0 \\le \\mu_r < 1 \\quad (\\chi_m \\approx -10^{-5}, \\text{ independent of } T)",
    "description": "Diamagnetic materials exhibit a small, negative magnetic susceptibility and relative permeability slightly less than 1, caused by orbital electron shielding (Lenz's law). It is temperature-independent.",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Magnetic susceptibility (typically -10\u207b\u2075 for normal diamagnets)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability (1 + \u03c7_m < 1)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "\\text{K}"
      }
    ],
    "validity": [
      "Present in all atoms with paired electrons (Bi, Cu, Ag, Pb, H\u2082O, N\u2082, NaCl)",
      "Susceptibility does NOT vary with temperature (strictly temperature independent)"
    ],
    "signConvention": "\u03c7_m is negative; induced magnetization M opposes external magnetic intensity H.",
    "whenToUse": "Identify diamagnetic behavior, calculate induced field inside copper or bismuth, or evaluate temperature dependence.",
    "examInsight": "TRAP ALERT: Diamagnetism is independent of temperature! Unlike paramagnetism, heating a diamagnet does NOT change its susceptibility.",
    "relatedIds": [
      "f19_superconducting_meissner_effect",
      "f19_diamagnetic_force_nonuniform"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_superconducting_meissner_effect",
    "name": "Ideal Diamagnetism and Meissner Effect in Superconductors",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Diamagnetism",
    "type": "theorem",
    "latex": "\\chi_m = -1 \\implies \\mu_r = 0 \\implies \\vec{B}_{\\text{inside}} = \\mu_0(1 + \\chi_m)\\vec{H} = 0",
    "description": "In the superconducting state below critical temperature T_c, materials exhibit perfect diamagnetism, completely expelling magnetic flux lines from their interior (Meissner Effect).",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Susceptibility of perfect superconductor (-1 exactly)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability of superconductor (0 exactly)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{B}_{\\text{inside}}",
        "meaning": "Internal magnetic flux density",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Superconducting state (temperature T < T_c and applied field B < B_c)"
    ],
    "signConvention": "Screening supercurrents create an internal field exactly cancelling the applied field: M = -H.",
    "whenToUse": "Calculate magnetic properties of superconductors or explain magnetic levitation.",
    "examInsight": "High-yield IISER question: What is the magnetic susceptibility of a superconductor? The answer is EXACTLY -1 (and relative permeability \u03bc_r = 0).",
    "relatedIds": [
      "f19_diamagnetic_susceptibility_characteristic"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_diamagnetic_force_nonuniform",
    "name": "Diamagnetic Repulsion in Non-Uniform Magnetic Field",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Diamagnetism",
    "type": "equation",
    "latex": "\\vec{F} = \\frac{V \\chi_m}{2\\mu_0} \\nabla (B^2) \\quad (\\text{directed toward weaker field regions})",
    "description": "Because \u03c7_m < 0, a diamagnetic body experiences a net translational force directed away from regions of stronger magnetic field toward weaker field regions.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Translational force on diamagnetic sample",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\chi_m",
        "meaning": "Diamagnetic susceptibility (negative)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "V",
        "meaning": "Volume of sample",
        "unit": "\\text{m}^3"
      },
      {
        "symbol": "\\nabla (B^2)",
        "meaning": "Gradient of field squared",
        "unit": "\\text{T}^2\\text{/m}"
      }
    ],
    "validity": [
      "Non-uniform magnetic field with spatial gradient"
    ],
    "signConvention": "Negative \u03c7_m makes F point opposite to \u2207(B\u00b2), i.e., repelled by strong magnetic poles.",
    "whenToUse": "Predict the motion of bismuth pellets, water droplets, or pyrolytic graphite near magnet poles.",
    "examInsight": "Freely suspended diamagnetic rod in strong uniform field sets itself PERPENDICULAR to field lines (broadside-on to minimize flux).",
    "relatedIds": [
      "f19_paramagnetic_force_nonuniform",
      "f19_diamagnetic_susceptibility_characteristic"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_paramagnetic_susceptibility_characteristic",
    "name": "Paramagnetic Susceptibility and Permeability Characteristics",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Paramagnetism",
    "type": "core",
    "latex": "0 < \\chi_m \\ll 1 \\implies \\mu_r = 1 + \\chi_m > 1 \\quad (\\chi_m \\approx 10^{-5} \\text{ to } 10^{-3})",
    "description": "Paramagnetic materials contain atoms with permanent magnetic dipole moments (unpaired electrons). In zero field, thermal agitation randomizes dipoles; in an external field, weak alignment occurs along H.",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Paramagnetic susceptibility (small positive)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability (slightly greater than 1)",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Materials with permanent atomic dipoles (Al, Pt, Mn, Cr, Na, O\u2082, CuSO\u2084)",
      "Weak to moderate fields and ordinary temperatures"
    ],
    "signConvention": "\u03c7_m > 0; induced magnetization M aligns in the SAME direction as H.",
    "whenToUse": "Identify paramagnetic characteristics and compare with diamagnets and ferromagnets.",
    "examInsight": "Paramagnetic materials are weakly attracted by magnets. Field lines crowd slightly inside the material (\u03bc_r > 1).",
    "relatedIds": [
      "f19_curies_law_susceptibility",
      "f19_paramagnetic_force_nonuniform"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_curies_law_susceptibility",
    "name": "Curie's Law for Paramagnetic Susceptibility",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Curie's Law",
    "type": "core",
    "latex": "\\chi_m = \\frac{C_{\\text{Curie}}}{T}",
    "description": "Susceptibility of a paramagnetic substance is inversely proportional to absolute temperature T in Kelvin, where C_Curie is the material-specific Curie constant.",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Paramagnetic susceptibility",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "C_{\\text{Curie}}",
        "meaning": "Curie constant (\u03bc\u2080 n m\u00b2 / (3 k_B))",
        "unit": "\\text{K (Kelvin)}"
      },
      {
        "symbol": "T",
        "meaning": "Absolute thermodynamic temperature",
        "unit": "\\text{K}"
      }
    ],
    "validity": [
      "Valid for paramagnets in the linear regime where \u03bc_B B << k_B T",
      "Temperature T strictly in Kelvin (T > 0 K)"
    ],
    "signConvention": "As temperature increases, thermal agitation destroys dipole alignment, so \u03c7_m decreases.",
    "whenToUse": "Calculate susceptibility change upon heating or cooling a paramagnet: \u03c7\u2081 T\u2081 = \u03c7\u2082 T\u2082.",
    "examInsight": "Guaranteed IISER Calculation: If susceptibility is 1.2 \u00d7 10\u207b\u2075 at 300 K, at 100 K it becomes (1.2 \u00d7 10\u207b\u2075) \u00d7 (300/100) = 3.6 \u00d7 10\u207b\u2075!",
    "relatedIds": [
      "f19_curies_law_magnetisation",
      "f19_curie_weiss_law_ferromagnetism"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_curies_law_magnetisation",
    "name": "Curie's Law for Paramagnetic Magnetisation",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Curie's Law",
    "type": "equation",
    "latex": "M = \\chi_m H = \\frac{C_{\\text{Curie}}}{T} H \\approx \\frac{C B_0}{\\mu_0 T}",
    "description": "Magnetisation of a paramagnet is directly proportional to applied magnetic field and inversely proportional to absolute temperature.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "H",
        "meaning": "Applied magnetic intensity",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "\\text{K}"
      },
      {
        "symbol": "B_0",
        "meaning": "Applied external magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Moderate fields (well below saturation)"
    ],
    "signConvention": "M \u221d B/T. Increasing B increases alignment; increasing T disrupts alignment.",
    "whenToUse": "Calculate induced magnetization as a function of field and temperature.",
    "examInsight": "If field B is doubled AND absolute temperature T is tripled, the magnetization changes by a factor of 2/3.",
    "relatedIds": [
      "f19_curies_law_susceptibility",
      "f19_paramagnetic_saturation"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_paramagnetic_saturation",
    "name": "Paramagnetic Saturation at Extreme Fields or Low Temperatures",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Paramagnetism",
    "type": "equation",
    "latex": "M_{\\text{sat}} = n m_{\\text{atomic}} \\quad \\text{as } \\frac{\\mu B}{k_B T} \\gg 1",
    "description": "At extremely high fields B and cryogenic temperatures T approaching absolute zero, Curie's law breaks down and all atomic dipoles achieve 100% complete alignment, reaching saturation magnetization M_sat.",
    "variables": [
      {
        "symbol": "M_{\\text{sat}}",
        "meaning": "Maximum saturation magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "n",
        "meaning": "Number density of magnetic atoms",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "m_{\\text{atomic}}",
        "meaning": "Magnetic dipole moment per atom",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      }
    ],
    "validity": [
      "Extreme conditions: B/T >> 1 T/K"
    ],
    "signConvention": "Beyond saturation, increasing B further does NOT increase M.",
    "whenToUse": "Explaining the breakdown of Curie's law at low temperatures and high fields.",
    "examInsight": "Curie's law predicts M -> infinity as T -> 0, which is physically impossible! In reality, M caps out at M_sat = n m_atomic.",
    "relatedIds": [
      "f19_curies_law_magnetisation"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f19_paramagnetic_force_nonuniform",
    "name": "Paramagnetic Attraction in Non-Uniform Magnetic Field",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Paramagnetism",
    "type": "equation",
    "latex": "\\vec{F} = \\frac{V \\chi_m}{2\\mu_0} \\nabla (B^2) \\quad (\\text{directed toward stronger field regions})",
    "description": "Because \u03c7_m > 0, paramagnetic substances experience a net translational force pulling them from regions of weak magnetic field toward regions of strong magnetic field.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Translational force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\chi_m",
        "meaning": "Paramagnetic susceptibility (positive)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\nabla(B^2)",
        "meaning": "Gradient of magnetic energy density",
        "unit": "\\text{T}^2\\text{/m}"
      }
    ],
    "validity": [
      "Inhomogeneous magnetic field"
    ],
    "signConvention": "Points along gradient towards magnetic pole tips where field is highest.",
    "whenToUse": "Explaining why liquid oxygen clings between the pole tips of a strong magnet.",
    "examInsight": "A freely suspended paramagnetic needle in uniform field sets itself PARALLEL to field lines (along the field).",
    "relatedIds": [
      "f19_diamagnetic_force_nonuniform",
      "f19_paramagnetic_susceptibility_characteristic"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_ferromagnetic_characteristics",
    "name": "Ferromagnetic Susceptibility & Permeability Characteristics",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Ferromagnetism",
    "type": "core",
    "latex": "\\chi_m \\gg 1 \\implies \\mu_r = 1 + \\chi_m \\gg 1 \\quad (\\chi_m \\sim 10^3 - 10^5)",
    "description": "Ferromagnetic materials exhibit enormous positive susceptibility and relative permeability. Microscopic quantum exchange coupling forces atomic dipoles into spontaneously aligned macroscopic magnetic domains.",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Magnetic susceptibility (thousands to hundreds of thousands)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability (typically 1000 to 100,000)",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Ferromagnetic elements (Fe, Co, Ni, Gd, Dy) and alloys (Alnico, permalloy, ferrite)",
      "Valid below the Curie temperature T < T_C"
    ],
    "signConvention": "Strong spontaneous internal magnetization; strongly attracted into magnetic fields.",
    "whenToUse": "Transformer cores, electromagnets, permanent magnets, and magnetic data storage.",
    "examInsight": "In ferromagnets, susceptibility is NOT constant! It depends strongly on the applied field H and prior magnetic history (hysteresis).",
    "relatedIds": [
      "f19_curie_temperature_transition",
      "f19_magnetic_domain_dynamics",
      "f19_hysteresis_loop_metrics"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_magnetic_domain_dynamics",
    "name": "Magnetic Domain Dynamics: Wall Displacement vs Rotation",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Ferromagnetism",
    "type": "rule",
    "latex": "\\text{Weak } H: \\text{Domain Wall Motion (Reversible)} \\longrightarrow \\text{Strong } H: \\text{Domain Rotation (Irreversible)} \\longrightarrow M_s",
    "description": "In unmagnetized ferromagnets, domains (~1 mm size, containing 10\u00b9\u2077 to 10\u00b2\u00b9 atoms) have random orientations with net M = 0. Applying H first causes favorably oriented domains to grow via domain wall displacement, followed by domain rotation towards H until saturation M_s.",
    "variables": [
      {
        "symbol": "M_s",
        "meaning": "Saturation magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "H",
        "meaning": "External magnetic intensity",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Ferromagnetic materials below Curie temperature"
    ],
    "signConvention": "Domain wall motion is reversible at tiny H, but domain wall pinning at impurities creates irreversible Barkhausen jumps and hysteresis.",
    "whenToUse": "Explaining the physical microscopic origin of magnetic hysteresis and saturation.",
    "examInsight": "Barkhausen Effect proves the discrete, jerky motion of magnetic domain walls during magnetization.",
    "relatedIds": [
      "f19_ferromagnetic_characteristics",
      "f19_hysteresis_loop_metrics"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_curie_temperature_transition",
    "name": "Curie Temperature Ferromagnetic-to-Paramagnetic Phase Transition",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Curie Temperature",
    "type": "theorem",
    "latex": "T > T_C \\implies \\text{Ferromagnetic Domain Structure Collapses} \\longrightarrow \\text{Paramagnetic State}",
    "description": "At the Curie temperature T_C, thermal energy exceeds the quantum exchange coupling energy, destroying domain structure. Above T_C, the material behaves purely as a paramagnet.",
    "variables": [
      {
        "symbol": "T_C",
        "meaning": "Curie temperature in Kelvin (Fe: 1043 K, Co: 1394 K, Ni: 631 K, Gd: 293 K)",
        "unit": "\\text{K}"
      },
      {
        "symbol": "T",
        "meaning": "Current material temperature",
        "unit": "\\text{K}"
      }
    ],
    "validity": [
      "Second-order thermodynamic phase transition at T = T_C"
    ],
    "signConvention": "Below T_C: ferromagnetic. Above T_C: paramagnetic. The transition is reversible upon cooling.",
    "whenToUse": "Predict material state at given temperatures or explain demagnetization by heating.",
    "examInsight": "High-yield IISER Fact: Gadolinium (Gd) has T_C = 16 \u00b0C (293 K). In a warm room (>16\u00b0C), Gd is paramagnetic; in an ice bath (<16\u00b0C), it is ferromagnetic!",
    "relatedIds": [
      "f19_curie_weiss_law_ferromagnetism",
      "f19_ferromagnetic_characteristics"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_curie_weiss_law_ferromagnetism",
    "name": "Curie-Weiss Law Above Curie Temperature",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Curie Temperature",
    "type": "equation",
    "latex": "\\chi_m = \\frac{C_{\\text{CW}}}{T - T_C} \\quad (T > T_C)",
    "description": "Susceptibility of a ferromagnetic material in its paramagnetic phase above the Curie temperature T_C, where C_CW is the Curie-Weiss constant.",
    "variables": [
      {
        "symbol": "\\chi_m",
        "meaning": "Magnetic susceptibility above T_C",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "C_{\\text{CW}}",
        "meaning": "Curie-Weiss constant",
        "unit": "\\text{K}"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature (T > T_C)",
        "unit": "\\text{K}"
      },
      {
        "symbol": "T_C",
        "meaning": "Ferromagnetic Curie temperature",
        "unit": "\\text{K}"
      }
    ],
    "validity": [
      "Valid strictly for T > T_C in the paramagnetic regime",
      "Fails as T approaches T_C (fluctuations)"
    ],
    "signConvention": "Notice the denominator is (T - T_C), not T! As T -> T_C from above, \u03c7_m -> infinity.",
    "whenToUse": "Calculate susceptibility of iron, cobalt, or nickel above their Curie temperatures.",
    "examInsight": "Paramagnets follow Curie's law \u03c7 = C/T. Ferromagnets above T_C follow Curie-Weiss law \u03c7 = C/(T - T_C). Do not confuse the two!",
    "relatedIds": [
      "f19_curies_law_susceptibility",
      "f19_curie_temperature_transition"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_remanence_retentivity",
    "name": "Retentivity / Remanence (Residual Magnetism Br)",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Hysteresis",
    "type": "core",
    "latex": "B_r = B(H = 0) \\quad \\text{or} \\quad M_r = M(H = 0)",
    "description": "The residual magnetic flux density B_r remaining inside a ferromagnetic material when the external magnetizing field H is completely reduced to zero.",
    "variables": [
      {
        "symbol": "B_r",
        "meaning": "Retentivity / Remanence",
        "unit": "\\text{T}"
      },
      {
        "symbol": "M_r",
        "meaning": "Residual magnetisation",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "H",
        "meaning": "External magnetic intensity",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Evaluated after previously driving the material to magnetic saturation"
    ],
    "signConvention": "Point where the descending hysteresis loop intersects the vertical B-axis (H = 0).",
    "whenToUse": "Evaluate how strongly a permanent magnet or recording tape retains magnetism after removing the field.",
    "examInsight": "Both soft iron and steel have high retentivity, but soft iron has slightly higher retentivity than steel (B_r,iron > B_r,steel)!",
    "relatedIds": [
      "f19_coercivity_coercive_field",
      "f19_hysteresis_loop_metrics",
      "f19_soft_vs_hard_magnets"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f19_coercivity_coercive_field",
    "name": "Coercive Field / Coercivity (Demagnetizing Field Hc)",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Hysteresis",
    "type": "core",
    "latex": "H_c = |H(B = 0)|",
    "description": "The reverse magnetizing intensity H required to completely destroy the residual magnetic induction B_r and demagnetize the specimen.",
    "variables": [
      {
        "symbol": "H_c",
        "meaning": "Coercivity / Coercive force",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic flux density inside specimen",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Hysteresis loop intercept on horizontal H-axis where B = 0"
    ],
    "signConvention": "Applied in the reverse direction (negative H-axis).",
    "whenToUse": "Measure material resistance to demagnetization from stray fields, shocks, or heat.",
    "examInsight": "STEEL HAS MUCH HIGHER COERCIVITY THAN SOFT IRON! H_c(steel) >> H_c(soft iron). This is why steel is used for permanent magnets and soft iron for electromagnets!",
    "relatedIds": [
      "f19_remanence_retentivity",
      "f19_soft_vs_hard_magnets"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f19_hysteresis_loss_energy_density",
    "name": "Hysteresis Energy Loss Density per Cycle",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Hysteresis Loss",
    "type": "core",
    "latex": "w_{\\text{loss}} = \\oint_{\\text{cycle}} H \\, dB = \\text{Area of } B\\text{--}H \\text{ Hysteresis Loop}",
    "description": "Work done per unit volume per magnetization cycle against domain wall friction, converted irrevocably into thermal internal energy (heat).",
    "variables": [
      {
        "symbol": "w_{\\text{loss}}",
        "meaning": "Hysteresis energy loss per unit volume per cycle",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "H",
        "meaning": "Magnetic intensity (horizontal axis)",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic induction (vertical axis)",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Complete cyclic reversal of magnetizing field H (+H_max to -H_max to +H_max)"
    ],
    "signConvention": "Dimensional check: [H][B] = (A/m)(N/(A\u00b7m)) = N/m\u00b2 = J/m\u00b3 (Energy density).",
    "whenToUse": "Calculate heat generation in AC transformer cores, electric motors, and chokes.",
    "examInsight": "Dimensional verification: Area of B-H loop has dimensions of ENERGY PER UNIT VOLUME ([M L\u207b\u00b9 T\u207b\u00b2]). Frequently asked in IAT!",
    "relatedIds": [
      "f19_total_hysteresis_power_loss",
      "f19_total_heat_generated_hysteresis"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_total_hysteresis_power_loss",
    "name": "Total Hysteresis Power Loss in Alternating Magnetic Core",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Hysteresis Loss",
    "type": "equation",
    "latex": "P_{\\text{loss}} = V \\cdot f \\cdot w_{\\text{loss}} = V \\cdot f \\cdot \\oint H \\, dB",
    "description": "Rate of thermal energy dissipation (power loss in Watts) in a magnetic core of volume V operating at AC frequency f.",
    "variables": [
      {
        "symbol": "P_{\\text{loss}}",
        "meaning": "Hysteresis power dissipation",
        "unit": "\\text{W (Watts) or J/s}"
      },
      {
        "symbol": "V",
        "meaning": "Volume of magnetic core",
        "unit": "\\text{m}^3"
      },
      {
        "symbol": "f",
        "meaning": "AC frequency of magnetization cycles",
        "unit": "\\text{Hz or s}^{-1}"
      },
      {
        "symbol": "w_{\\text{loss}}",
        "meaning": "Hysteresis loop area",
        "unit": "\\text{J/m}^3"
      }
    ],
    "validity": [
      "Continuous AC magnetic excitation at constant frequency f"
    ],
    "signConvention": "Power loss scales linearly with volume V and linearly with frequency f.",
    "whenToUse": "Engineering transformer cores, inductor efficiency, and motor cooling design.",
    "examInsight": "Notice: Hysteresis loss \u221d f, whereas eddy current loss \u221d f\u00b2! This distinction is an IISER favorite.",
    "relatedIds": [
      "f19_hysteresis_loss_energy_density",
      "f19_total_heat_generated_hysteresis"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "f19_total_heat_generated_hysteresis",
    "name": "Total Heat Energy Dissipated Over Duration t",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Hysteresis Loss",
    "type": "equation",
    "latex": "Q = P_{\\text{loss}} \\cdot t = V \\cdot f \\cdot t \\cdot \\oint H \\, dB",
    "description": "Total cumulative heat energy produced in an alternating magnetic core over operating time duration t.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Total heat energy released",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "V",
        "meaning": "Core volume",
        "unit": "\\text{m}^3"
      },
      {
        "symbol": "f",
        "meaning": "Frequency of cycles",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "t",
        "meaning": "Operational time elapsed",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\oint H dB",
        "meaning": "Hysteresis loop area",
        "unit": "\\text{J/m}^3"
      }
    ],
    "validity": [
      "Uniform core material and stable cyclic operation"
    ],
    "signConvention": "Heat Q = (number of cycles N_cycles) \u00d7 (energy per cycle E_cycle).",
    "whenToUse": "Calculate temperature rise or thermal load in transformers and chokes.",
    "examInsight": "Number of cycles is N = f \u00b7 t. Total heat = V \u00b7 N \u00b7 w_loss.",
    "relatedIds": [
      "f19_total_hysteresis_power_loss",
      "f19_hysteresis_loss_energy_density"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f19_soft_magnetic_materials",
    "name": "Soft Magnetic Materials Criteria and Applications",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Material Selection",
    "type": "rule",
    "latex": "\\text{Soft Iron / Silicon Steel: } H_c \\ll 1, \\quad \\mu_r \\gg 1, \\quad \\oint H dB \\text{ is extremely narrow}",
    "description": "Soft magnetic materials are easily magnetized and demagnetized. They have low coercivity, high permeability, high retentivity, and very narrow B-H loop area (low hysteresis loss).",
    "variables": [
      {
        "symbol": "H_c",
        "meaning": "Low coercivity (< 100 A/m)",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "High relative permeability (> 5000)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\oint H dB",
        "meaning": "Small loop area",
        "unit": "\\text{J/m}^3"
      }
    ],
    "validity": [
      "Soft iron, silicon steel sheets, permalloy, mumetal, soft ferrites"
    ],
    "signConvention": "Narrow hysteresis loop reduces AC heat generation.",
    "whenToUse": "Transformer cores, AC motor stators, electromagnets, and magnetic shielding.",
    "examInsight": "Why soft iron for electromagnets? Because it magnetizes instantly when current turns on and loses almost all magnetism when current turns off (low H_c)!",
    "relatedIds": [
      "f19_hard_magnetic_materials",
      "f19_hysteresis_loss_energy_density"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_hard_magnetic_materials",
    "name": "Hard Magnetic Materials Criteria and Permanent Magnets",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Material Selection",
    "type": "rule",
    "latex": "\\text{Permanent Magnets: } H_c \\gg 1, \\quad B_r \\gg 1, \\quad (B \\cdot H)_{\\max} \\gg 1, \\quad \\text{Broad Hysteresis Loop}",
    "description": "Hard magnetic materials resist demagnetization. They feature very high coercivity H_c, high remanence B_r, and large maximum energy product (BH)_max.",
    "variables": [
      {
        "symbol": "H_c",
        "meaning": "High coercivity (> 10\u2074 A/m)",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "B_r",
        "meaning": "High retentivity (> 1 T)",
        "unit": "\\text{T}"
      },
      {
        "symbol": "(B \\cdot H)_{\\max}",
        "meaning": "Maximum energy product",
        "unit": "\\text{kJ/m}^3"
      }
    ],
    "validity": [
      "Alnico (Al-Ni-Co), Carbon steel, Neodymium-Iron-Boron (NdFeB), Samarium-Cobalt (SmCo)"
    ],
    "signConvention": "Broad loop means large energy required to demagnetize, creating permanent stability.",
    "whenToUse": "Fabricating permanent magnets for speakers, galvanometers, magnetic compasses, and hard disk drives.",
    "examInsight": "Why steel or Alnico for permanent magnets? High coercivity prevents demagnetization by stray fields, mechanical shocks, or temperature fluctuations!",
    "relatedIds": [
      "f19_soft_magnetic_materials",
      "f19_maximum_energy_product_permanent_magnet"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f19_maximum_energy_product_permanent_magnet",
    "name": "Maximum Energy Product Figure of Merit for Permanent Magnets",
    "module": "magnetic-properties",
    "moduleId": 4,
    "category": "Material Selection",
    "type": "equation",
    "latex": "(B \\cdot H)_{\\max} = \\max |B \\cdot H| \\quad (\\text{in second quadrant of } B\\text{--}H \\text{ curve})",
    "description": "The definitive figure of merit for permanent magnet quality, representing the maximum magnetic energy stored in the air gap per unit volume of magnet material.",
    "variables": [
      {
        "symbol": "(B \\cdot H)_{\\max}",
        "meaning": "Maximum energy product",
        "unit": "\\text{kJ/m}^3 \\text{ or MGOe}"
      },
      {
        "symbol": "B",
        "meaning": "Flux density in demagnetization quadrant",
        "unit": "\\text{T}"
      },
      {
        "symbol": "H",
        "meaning": "Demagnetizing intensity",
        "unit": "\\text{A/m}"
      }
    ],
    "validity": [
      "Evaluated in the second demagnetizing quadrant where B > 0 and H < 0"
    ],
    "signConvention": "Higher (BH)_max allows a smaller, lighter magnet to produce the required air gap magnetic field.",
    "whenToUse": "Comparing modern neodymium (NdFeB ~ 400 kJ/m\u00b3) with traditional Alnico (~ 40 kJ/m\u00b3) or steel (~ 2 kJ/m\u00b3).",
    "examInsight": "Neodymium magnets are dominant in modern electronics because their (BH)_max is over 10 times higher than Alnico!",
    "relatedIds": [
      "f19_hard_magnetic_materials",
      "f19_remanence_retentivity",
      "f19_coercivity_coercive_field"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": false
  }
];

export const TABLE_01_BAR_MAGNET: Table01_BarMagnetItem[] = [
  {
    "property": "Magnetic Dipole Moment",
    "expression": "\\vec{m} = q_m (2\\vec{\\ell}) = N I \\vec{A}",
    "direction": "From South to North pole along dipole axis",
    "siUnit": "\\text{A}\\cdot\\text{m}^2 \\text{ or } \\text{J/T}",
    "keyRule": "Magnetic length 2l \u2248 0.84 \u00d7 geometric length L"
  },
  {
    "property": "Far-Field Axial Field (End-on)",
    "expression": "\\vec{B}_{\\text{axial}} \\approx \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}",
    "direction": "Parallel to \\vec{m} (both for +z and -z)",
    "siUnit": "\\text{T}",
    "keyRule": "Falls off as 1/r\u00b3; twice as strong as equatorial field at equal r"
  },
  {
    "property": "Far-Field Equatorial Field (Broadside)",
    "expression": "\\vec{B}_{\\text{equatorial}} \\approx -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3}",
    "direction": "Antiparallel to \\vec{m} (opposite direction)",
    "siUnit": "\\text{T}",
    "keyRule": "Strictly opposite to dipole moment vector m"
  },
  {
    "property": "Axial to Equatorial Ratio",
    "expression": "\\frac{B_{\\text{axial}}}{B_{\\text{equatorial}}} \\approx 2",
    "direction": "Scalar magnitude ratio at equal r >> l",
    "siUnit": "\\text{dimensionless}",
    "keyRule": "Vector ratio is -2; magnitude ratio is +2"
  },
  {
    "property": "Field at General Point (r, \u03b8)",
    "expression": "B(r, \\theta) = \\frac{\\mu_0 m}{4\\pi r^3} \\sqrt{1 + 3\\cos^2\\theta}",
    "direction": "\\tan\\alpha = \\frac{1}{2} \\tan\\theta \\text{ with } \\vec{r}",
    "siUnit": "\\text{T}",
    "keyRule": "Max at axis (\u03b8 = 0\u00b0, 180\u00b0); min at equator (\u03b8 = 90\u00b0)"
  },
  {
    "property": "Vector Torque in Field B",
    "expression": "\\vec{\\tau} = \\vec{m} \\times \\vec{B}",
    "direction": "Perpendicular to both m and B; restores m along B",
    "siUnit": "\\text{N}\\cdot\\text{m}",
    "keyRule": "Zero at \u03b8 = 0\u00b0 (stable) and \u03b8 = 180\u00b0 (unstable); max at 90\u00b0"
  },
  {
    "property": "Potential Energy in Field B",
    "expression": "U(\\theta) = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta",
    "direction": "Scalar energy with U = 0 at \u03b8 = 90\u00b0",
    "siUnit": "\\text{J}",
    "keyRule": "U_min = -mB (stable); U_max = +mB (unstable); \u0394U = 2mB"
  },
  {
    "property": "Small Oscillation Period",
    "expression": "T = 2\\pi \\sqrt{\\frac{\\mathcal{I}}{m B}}",
    "direction": "Oscillation in horizontal plane",
    "siUnit": "\\text{s}",
    "keyRule": "T \u221d 1/\u221a(m B); if B is quadrupled, period is halved"
  }
];

export const TABLE_02_ELECTRIC_VS_MAGNETIC_DIPOLE: Table02_ElectricVsMagneticDipoleItem[] = [
  {
    "feature": "Dipole Moment",
    "electrostatic": "\\vec{p} = q(2\\vec{a}) \\quad (-\\text{q to } +\\text{q})",
    "magnetostatic": "\\vec{m} = q_m(2\\vec{\\ell}) = I\\vec{A} \\quad (\\text{S to N})",
    "units": "\\text{C}\\cdot\\text{m vs A}\\cdot\\text{m}^2"
  },
  {
    "feature": "Coupling Constant",
    "electrostatic": "\\frac{1}{4\\pi\\varepsilon_0} \\approx 8.99 \\times 10^9 \\text{ N}\\cdot\\text{m}^2/\\text{C}^2",
    "magnetostatic": "\\frac{\\mu_0}{4\\pi} = 10^{-7} \\text{ T}\\cdot\\text{m/A}",
    "units": "\\text{N}\\cdot\\text{m}^2/\\text{C}^2 \\text{ vs H/m}"
  },
  {
    "feature": "Axial Field (r >> d)",
    "electrostatic": "\\vec{E}_{\\text{axial}} \\approx \\frac{1}{4\\pi\\varepsilon_0} \\frac{2\\vec{p}}{r^3}",
    "magnetostatic": "\\vec{B}_{\\text{axial}} \\approx \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}",
    "units": "\\text{N/C or V/m vs Tesla (T)}"
  },
  {
    "feature": "Equatorial Field (r >> d)",
    "electrostatic": "\\vec{E}_{\\text{eq}} \\approx -\\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}}{r^3}",
    "magnetostatic": "\\vec{B}_{\\text{eq}} \\approx -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3}",
    "units": "\\text{N/C vs Tesla (T)}"
  },
  {
    "feature": "Vector Torque",
    "electrostatic": "\\vec{\\tau} = \\vec{p} \\times \\vec{E}",
    "magnetostatic": "\\vec{\\tau} = \\vec{m} \\times \\vec{B}",
    "units": "\\text{N}\\cdot\\text{m}"
  },
  {
    "feature": "Potential Energy",
    "electrostatic": "U = -\\vec{p} \\cdot \\vec{E} = -p E \\cos\\theta",
    "magnetostatic": "U = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta",
    "units": "\\text{Joules (J)}"
  },
  {
    "feature": "Translational Force (Non-uniform)",
    "electrostatic": "\\vec{F} = \\nabla(\\vec{p}\\cdot\\vec{E})",
    "magnetostatic": "\\vec{F} = \\nabla(\\vec{m}\\cdot\\vec{B})",
    "units": "\\text{Newtons (N)}"
  },
  {
    "feature": "Fundamental Entity",
    "electrostatic": "Isolated electric monopoles (\u00b1q) exist",
    "magnetostatic": "Isolated magnetic monopoles DO NOT exist",
    "units": "\\text{Qualitative fundamental difference}"
  }
];

export const TABLE_03_GAUSSS_LAW_COMPARISON: Table03_GausssLawComparisonItem[] = [
  {
    "aspect": "Integral Formulation",
    "electrostatics": "\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}",
    "magnetism": "\\oint_S \\vec{B} \\cdot d\\vec{A} = 0",
    "physicalMeaning": "Total electric flux depends on enclosed net charge; total magnetic flux is universally zero"
  },
  {
    "aspect": "Differential Formulation",
    "electrostatics": "\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}",
    "magnetism": "\\nabla \\cdot \\vec{B} = 0",
    "physicalMeaning": "Electric field has sources (positive charge) and sinks (negative charge); B has no sources or sinks"
  },
  {
    "aspect": "Isolated Monopoles",
    "electrostatics": "Exist universally (electrons, protons, ions)",
    "magnetism": "Absence of observed isolated monopoles in nature",
    "physicalMeaning": "Cutting a magnet always creates a pair of poles (dipoles), never a single monopole"
  },
  {
    "aspect": "Field Line Topology",
    "electrostatics": "Open lines: start on +q, terminate on -q",
    "magnetism": "Continuous endless closed loops everywhere",
    "physicalMeaning": "Inside magnets, B lines run South to North; outside, North to South"
  },
  {
    "aspect": "Closed Surface Flux",
    "electrostatics": "Can be positive, negative, or zero",
    "magnetism": "Strictly zero for EVERY closed surface",
    "physicalMeaning": "Inward flux always identically balances outward flux"
  },
  {
    "aspect": "Potential Representation",
    "electrostatics": "\\vec{E} = -\\nabla V \\quad (\\text{Scalar potential})",
    "magnetism": "\\vec{B} = \\nabla \\times \\vec{A} \\quad (\\text{Vector potential})",
    "physicalMeaning": "Solenoidal field allows representation as curl of vector potential A"
  }
];

export const TABLE_04_MAGNETIC_VECTORS_AND_CONSTITUTIVE: Table04_MagneticVectorsItem[] = [
  {
    "vector": "\\vec{B}",
    "name": "Magnetic Flux Density (Magnetic Induction)",
    "source": "Total currents (both free conduction and bound atomic)",
    "siUnit": "\\text{T (Tesla) or Wb/m}^2",
    "dimensions": "[\\text{M} \\text{T}^{-2} \\text{I}^{-1}]",
    "constitutive": "\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu \\vec{H}"
  },
  {
    "vector": "\\vec{H}",
    "name": "Magnetic Intensity (Magnetizing Force)",
    "source": "Free conduction currents only (solenoid windings)",
    "siUnit": "\\text{A/m (Amperes per meter)}",
    "dimensions": "[\\text{L}^{-1} \\text{I}]",
    "constitutive": "\\vec{H} = \\frac{\\vec{B}}{\\mu_0} - \\vec{M} \\quad (H = n I \\text{ in solenoid})"
  },
  {
    "vector": "\\vec{M}",
    "name": "Magnetisation Vector (Dipole Density)",
    "source": "Bound atomic currents / aligned magnetic dipoles",
    "siUnit": "\\text{A/m (Amperes per meter)}",
    "dimensions": "[\\text{L}^{-1} \\text{I}]",
    "constitutive": "\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V} = \\chi_m \\vec{H}"
  },
  {
    "vector": "\\chi_m",
    "name": "Magnetic Susceptibility",
    "source": "Material response measure to external intensity H",
    "siUnit": "\\text{dimensionless (pure number)}",
    "dimensions": "[\\text{M}^0 \\text{L}^0 \\text{T}^0 \\text{I}^0]",
    "constitutive": "\\chi_m = \\frac{M}{H} = \\mu_r - 1"
  },
  {
    "vector": "\\mu_r",
    "name": "Relative Magnetic Permeability",
    "source": "Factor by which medium amplifies or attenuates B",
    "siUnit": "\\text{dimensionless (pure number)}",
    "dimensions": "[\\text{M}^0 \\text{L}^0 \\text{T}^0 \\text{I}^0]",
    "constitutive": "\\mu_r = 1 + \\chi_m = \\frac{\\mu}{\\mu_0} = \\frac{B}{\\mu_0 H}"
  },
  {
    "vector": "\\mu",
    "name": "Total Magnetic Permeability",
    "source": "Absolute ratio of B to H in linear medium",
    "siUnit": "\\text{H/m or T}\\cdot\\text{m/A or N/A}^2",
    "dimensions": "[\\text{M} \\text{L} \\text{T}^{-2} \\text{I}^{-2}]",
    "constitutive": "\\mu = \\mu_0 \\mu_r = \\mu_0(1 + \\chi_m)"
  }
];

export const TABLE_05_MAGNETIC_MATERIALS_COMPARISON: Table05_MagneticMaterialsItem[] = [
  {
    "criterion": "Origin of Magnetism",
    "diamagnetic": "Orbital motion alteration of paired electrons (Lenz's law)",
    "paramagnetic": "Spin and orbital moments of unpaired electrons",
    "ferromagnetic": "Quantum exchange coupling creates macroscopic domains"
  },
  {
    "criterion": "Atomic Dipoles in Zero Field",
    "diamagnetic": "Zero net dipole moment per atom (all paired)",
    "paramagnetic": "Permanent atomic dipoles, randomly oriented by heat",
    "ferromagnetic": "Spontaneous parallel alignment in domains (~1 mm)"
  },
  {
    "criterion": "Susceptibility \u03c7_m",
    "diamagnetic": "Small and negative (-10\u207b\u2075); \u03c7_m = -1 for superconductors",
    "paramagnetic": "Small and positive (+10\u207b\u2075 to +10\u207b\u00b3)",
    "ferromagnetic": "Very large and positive (10\u00b3 to 10\u2075), field-dependent"
  },
  {
    "criterion": "Relative Permeability \u03bc_r",
    "diamagnetic": "Slightly less than 1 (0.99999); \u03bc_r = 0 for superconductors",
    "paramagnetic": "Slightly greater than 1 (1.00001 to 1.001)",
    "ferromagnetic": "Extremely large (\u03bc_r >> 1, up to 100,000)"
  },
  {
    "criterion": "Behavior in External Field B",
    "diamagnetic": "Weakly repelled; field lines slightly expelled",
    "paramagnetic": "Weakly attracted; field lines slightly concentrated",
    "ferromagnetic": "Very strongly attracted; field lines highly concentrated"
  },
  {
    "criterion": "In Inhomogeneous Field",
    "diamagnetic": "Pushed from stronger to weaker field regions",
    "paramagnetic": "Pulled from weaker to stronger field regions",
    "ferromagnetic": "Very strongly pulled toward region of strongest field"
  },
  {
    "criterion": "Temperature Dependence",
    "diamagnetic": "Independent of temperature (except Bi at low T)",
    "paramagnetic": "Decreases with temperature: χ = C / T (Curie's law)",
    "ferromagnetic": "Decreases with T; above T_C becomes paramagnet (Curie-Weiss: χ = C/(T - T_c))"
  },
  {
    "criterion": "Representative Examples",
    "diamagnetic": "Bismuth (Bi), Copper (Cu), Silver (Ag), Water (H\u2082O), N\u2082",
    "paramagnetic": "Aluminum (Al), Platinum (Pt), Liquid O\u2082, Sodium (Na)",
    "ferromagnetic": "Iron (Fe), Cobalt (Co), Nickel (Ni), Gadolinium (Gd), Alnico"
  }
];

export const TABLE_06_CURIES_LAW_AND_TEMPERATURE: Table06_CuriesLawItem[] = [
  {
    "regime": "Paramagnetism (Ordinary T)",
    "governingLaw": "\\chi_m = \\frac{C_{\\text{Curie}}}{T} \\quad (T > 0\\text{ K})",
    "physicalBehavior": "Thermal agitation randomizes permanent atomic dipoles against applied H",
    "limitOrTransition": "Breaks down at saturation M -> M_s at extreme B/T"
  },
  {
    "regime": "Paramagnetic Magnetisation",
    "governingLaw": "M = \\frac{C_{\\text{Curie}} H}{T} \\approx \\frac{C B_0}{\\mu_0 T}",
    "physicalBehavior": "Linear response for \u03bc_B B << k_B T; M scales with B/T",
    "limitOrTransition": "Caps at M_sat = n m_atomic as T -> 0 K"
  },
  {
    "regime": "Ferromagnetism (T < T_C)",
    "governingLaw": "\\text{Domain Structure Stable} \\quad (M_s(T) \\text{ decreases as } T \\to T_C)",
    "physicalBehavior": "Exchange interaction J > 0 forces spontaneous domain alignment",
    "limitOrTransition": "Spontaneous magnetization vanishes at Curie point T = T_C"
  },
  {
    "regime": "Curie Temperature Transition",
    "governingLaw": "T = T_C \\implies \\text{Second-order phase transition}",
    "physicalBehavior": "Thermal energy k_B T_C overwhelms exchange coupling; domains vanish",
    "limitOrTransition": "Fe: 1043 K (770\u00b0C), Co: 1394 K, Ni: 631 K, Gd: 293 K (16\u00b0C)"
  },
  {
    "regime": "Ferromagnet Above T_C",
    "governingLaw": "\\chi_m = \\frac{C_{\\text{CW}}}{T - T_C} \\quad (T > T_C) \\quad (\\text{Curie-Weiss Law})",
    "physicalBehavior": "Behaves as paramagnet with remnant short-range exchange correlations",
    "limitOrTransition": "Susceptibility diverges as T approaches T_C from above"
  },
  {
    "regime": "Diamagnetism Temperature Rule",
    "governingLaw": "\\frac{d\\chi_m}{dT} = 0 \\quad (\\chi_m = \\text{constant})",
    "physicalBehavior": "Orbital Lenz's law screening is purely electromagnetic, independent of T",
    "limitOrTransition": "Holds universally for ordinary diamagnets"
  }
];

export const TABLE_07_HYSTERESIS_AND_MAGNETIC_SELECTION: Table07_HysteresisItem[] = [
  {
    "property": "Retentivity / Remanence (B_r)",
    "definition": "Residual induction B at H = 0 after saturation",
    "softIronCore": "High (~ 1.2 T) \u2014 slightly higher than steel",
    "permanentSteel": "High (~ 1.0 T) \u2014 slightly lower than soft iron",
    "selectionCriterion": "High B_r required for both strong electromagnets and permanent magnets"
  },
  {
    "property": "Coercivity / Coercive Force (H_c)",
    "definition": "Reverse H required to reduce B to zero",
    "softIronCore": "Very Low (~ 80 A/m) \u2014 demagnetizes easily",
    "permanentSteel": "Very High (~ 40,000 A/m) \u2014 resists demagnetization",
    "selectionCriterion": "Electromagnet requires LOW H_c; Permanent magnet requires HIGH H_c"
  },
  {
    "property": "Hysteresis Loop Area (w_loss)",
    "definition": "Energy loss per unit volume per cycle (|\u222e H dB|)",
    "softIronCore": "Extremely Narrow \u2014 very low heat loss",
    "permanentSteel": "Very Broad \u2014 large energy product (BH)_max",
    "selectionCriterion": "Low loop area essential for AC transformers and motors to prevent overheating"
  },
  {
    "property": "Relative Permeability (\u03bc_r)",
    "definition": "Amplification factor B / (\u03bc\u2080 H)",
    "softIronCore": "Very High (\u03bc_r > 5,000 to 100,000)",
    "permanentSteel": "Moderate (\u03bc_r ~ 100 to 1,000)",
    "selectionCriterion": "High \u03bc_r ensures maximum flux density with minimum winding current"
  },
  {
    "property": "Electrical Resistivity (\u03c1)",
    "definition": "Resistance to eddy current induction",
    "softIronCore": "High (alloyed with silicon: Silicon Steel / Ferrites)",
    "permanentSteel": "Moderate",
    "selectionCriterion": "High resistivity suppresses microscopic circulating eddy currents"
  },
  {
    "property": "Typical Applications",
    "definition": "Engineering implementations in physics",
    "softIronCore": "Transformer cores, electromagnets, relays, AC chokes",
    "permanentSteel": "Loudspeakers, galvanometers, compass needles, MRI magnets",
    "selectionCriterion": "Soft = easy cycle switching; Hard = permanent frozen alignment"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-19-01",
    "title": "Geometric Length vs Magnetic Length of Bar Magnet",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "Magnetic poles do not reside at the extreme physical ends of a bar magnet; they are situated slightly inside.",
    "correctRule": "Magnetic length 2l \u2248 0.84 \u00d7 geometric length L_geom. In all dipole calculations, use 2l, not L_geom.",
    "wrongAssumption": "Assuming the magnetic length equals the measured ruler length of the steel bar.",
    "trapScenario": "A question gives a 10 cm physical bar magnet and asks for dipole moment using pole strength. Multiplying 10 cm directly gives an incorrect answer."
  },
  {
    "id": "trap-19-02",
    "title": "Direction of Magnetic Dipole Moment Vector",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "Magnetic dipole moment vector is directed from South pole to North pole inside the magnet.",
    "correctRule": "Vector m points strictly from South pole (-q_m) to North pole (+q_m).",
    "wrongAssumption": "Confusing m's direction with the magnetic field lines outside the magnet (which run North to South).",
    "trapScenario": "Calculating vector torque tau = m x B where reversing m yields a sign error of 180 degrees."
  },
  {
    "id": "trap-19-03",
    "title": "Direction of Equatorial Magnetic Field Vector",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "The equatorial magnetic field vector is strictly antiparallel to the magnetic dipole moment vector.",
    "correctRule": "B_equatorial = - (\u03bc\u2080/4\u03c0) (m / r\u00b3). The vector points in the -m direction.",
    "wrongAssumption": "Assuming B_equatorial points in the same direction as m just like B_axial does.",
    "trapScenario": "A compass needle is placed on the equatorial line; students predict it points along +m instead of opposite to +m."
  },
  {
    "id": "trap-19-04",
    "title": "Axial to Equatorial Ratio Validity Condition",
    "category": "The Bar Magnet",
    "severity": "high",
    "description": "The B_axial / B_equatorial = 2 ratio is valid ONLY in the far-field limit (r >> l).",
    "correctRule": "Ratio is 2 only when r >> l. For close distances, use exact formulas: 2mr/(r\u00b2-l\u00b2)\u00b2 vs m/(r\u00b2+l\u00b2)^(3/2).",
    "wrongAssumption": "Applying B_axial = 2 B_equatorial when distance r is comparable to half-length l.",
    "trapScenario": "A 10 cm magnet tested at r = 10 cm from center. Using ratio 2 gives a 40% error."
  },
  {
    "id": "trap-19-05",
    "title": "Transverse Cut of Bar Magnet",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "Cutting a magnet transversely (perpendicular to its length) halves the length while keeping pole strength unchanged.",
    "correctRule": "New dipole moment m' = q_m(l) = m/2. Pole strength q_m remains unchanged.",
    "wrongAssumption": "Believing pole strength is halved when cutting perpendicular to length.",
    "trapScenario": "A magnet cut into 2 halves across length. Students halve both pole strength and length, wrongly concluding m' = m/4."
  },
  {
    "id": "trap-19-06",
    "title": "Longitudinal Cut of Bar Magnet",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "Cutting a magnet longitudinally (parallel to its length) halves pole strength while keeping length unchanged.",
    "correctRule": "New dipole moment m' = (q_m/2)(2l) = m/2. Length remains 2l.",
    "wrongAssumption": "Thinking length is halved or that magnetic moment becomes zero.",
    "trapScenario": "Splitting a bar magnet lengthwise into two strips. Each strip has moment m/2."
  },
  {
    "id": "trap-19-07",
    "title": "Time Period After Cutting Magnet Transversely",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "When cut transversely, both moment of inertia and dipole moment change, altering the oscillation period.",
    "correctRule": "Mass becomes M/2, length becomes L/2 => I' = (1/2)(1/4) I = I/8. With m' = m/2, T' = 2\u03c0 \u221a( (I/8) / ((m/2)B) ) = T/2.",
    "wrongAssumption": "Assuming T' = T / \u221a2 or T' = T.",
    "trapScenario": "Oscillation magnetometer question where magnet is cut transversely; students forget that length reduction quarters I."
  },
  {
    "id": "trap-19-08",
    "title": "Time Period After Cutting Magnet Longitudinally",
    "category": "The Bar Magnet",
    "severity": "high",
    "description": "When cut longitudinally, the oscillation period remains completely unchanged.",
    "correctRule": "Mass becomes M/2, length is unchanged => I' = I/2. With m' = m/2, T' = 2\u03c0 \u221a( (I/2) / ((m/2)B) ) = T.",
    "wrongAssumption": "Expecting the time period to change because the magnet was sliced.",
    "trapScenario": "Magnet cut lengthwise into two equal halves; the time period of each half in the same field is exactly T."
  },
  {
    "id": "trap-19-09",
    "title": "Torque vs Net Force in Uniform Field",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "A magnetic dipole in a uniform magnetic field experiences zero net translational force but a non-zero torque.",
    "correctRule": "In uniform field: F_net = 0 always; tau = m x B can be non-zero.",
    "wrongAssumption": "Assuming a compass needle is pulled toward the North pole of the Earth.",
    "trapScenario": "A compass floating on water aligns along North-South but does NOT translate toward the Arctic."
  },
  {
    "id": "trap-19-10",
    "title": "Net Force in Non-Uniform Magnetic Field",
    "category": "The Bar Magnet",
    "severity": "high",
    "description": "In an inhomogeneous magnetic field, a dipole experiences both net force and net torque.",
    "correctRule": "F = \u2207(m \u00b7 B). If aligned with field, dipole is pulled toward regions of stronger field.",
    "wrongAssumption": "Assuming F_net = 0 holds in all magnetic fields.",
    "trapScenario": "An iron nail near a bar magnet is attracted because the field has a strong gradient dB/dx."
  },
  {
    "id": "trap-19-11",
    "title": "Stable vs Unstable Equilibrium Angles",
    "category": "The Bar Magnet",
    "severity": "critical",
    "description": "Both \u03b8 = 0\u00b0 and \u03b8 = 180\u00b0 have zero torque, but their stability is completely opposite.",
    "correctRule": "\u03b8 = 0\u00b0 is stable (U = -mB, minimum); \u03b8 = 180\u00b0 is unstable (U = +mB, maximum).",
    "wrongAssumption": "Thinking \u03b8 = 180\u00b0 is also stable because tau = mB sin(180\u00b0) = 0.",
    "trapScenario": "A needle rotated by 180\u00b0 will snap back violently when released; it is in unstable equilibrium."
  },
  {
    "id": "trap-19-12",
    "title": "Work Done in Rotating Dipole from 0\u00b0 to 180\u00b0",
    "category": "The Bar Magnet",
    "severity": "high",
    "description": "Work done to reverse dipole orientation is 2mB, not zero.",
    "correctRule": "W = U(180\u00b0) - U(0\u00b0) = (+mB) - (-mB) = 2mB.",
    "wrongAssumption": "Calculating W = mB(cos 0\u00b0 - cos 180\u00b0) incorrectly or assuming zero because it returns to an axis.",
    "trapScenario": "Finding work done by external agent to flip a magnetic dipole from stable alignment."
  },
  {
    "id": "trap-19-13",
    "title": "Gauss's Law for Closed Surface Enclosing One Magnet Pole",
    "category": "Magnetism and Gauss's Law",
    "severity": "critical",
    "description": "A closed Gaussian surface enclosing only the North pole of a magnet still has exactly zero net magnetic flux.",
    "correctRule": "\u222e B \u00b7 dA = 0 strictly for all closed surfaces. Field lines entering through the magnet body balance lines leaving.",
    "wrongAssumption": "Believing flux is positive because only the North pole is inside the Gaussian box.",
    "trapScenario": "A box placed over one end of a bar magnet. Net flux through the 6 faces is strictly 0 Wb."
  },
  {
    "id": "trap-19-14",
    "title": "Zero Net Flux Does NOT Mean Zero Field",
    "category": "Magnetism and Gauss's Law",
    "severity": "critical",
    "description": "\u222e B \u00b7 dA = 0 does not imply B = 0 anywhere on the surface.",
    "correctRule": "\u222e B \u00b7 dA = 0 means inward flux equals outward flux; the field magnitude B can be huge.",
    "wrongAssumption": "Inferring B = 0 from \u222e B \u00b7 dA = 0 (analogous to confusing net flux with local field).",
    "trapScenario": "Inside a 5 T MRI scanner, the net magnetic flux through any closed sphere is 0 Wb, even though B = 5 T."
  },
  {
    "id": "trap-19-15",
    "title": "Magnetic Field Line Continuity Inside Magnet",
    "category": "Magnetism and Gauss's Law",
    "severity": "critical",
    "description": "Inside a bar magnet, magnetic field lines run from South pole to North pole.",
    "correctRule": "Outside: North to South. Inside: South to North. Together they form continuous closed loops.",
    "wrongAssumption": "Believing field lines run North to South everywhere, even inside the magnet.",
    "trapScenario": "Diagram identification question in IAT: inside a magnet, B lines point from S to N!"
  },
  {
    "id": "trap-19-16",
    "title": "Magnetic Flux Sign Convention and Area Normal",
    "category": "Magnetism and Gauss's Law",
    "severity": "high",
    "description": "Magnetic flux can be positive, negative, or zero depending on the angle between B and the outward normal.",
    "correctRule": "\u03a6 = B A cos \u03b8. For closed surfaces, dA is outward; for open loops, dA follows the right-hand curl rule.",
    "wrongAssumption": "Treating flux as an intrinsically positive scalar quantity.",
    "trapScenario": "Calculating flux through a surface where field lines enter rather than leave gives negative flux."
  },
  {
    "id": "trap-19-17",
    "title": "Angle with Surface Plane vs Angle with Normal",
    "category": "Magnetism and Gauss's Law",
    "severity": "critical",
    "description": "The formula \u03a6 = BA cos \u03b8 uses the angle \u03b8 with the surface NORMAL, not the surface plane.",
    "correctRule": "If field makes angle \u03c6 with the plane of the coil, then \u03b8 = 90\u00b0 - \u03c6, so \u03a6 = BA sin \u03c6.",
    "wrongAssumption": "Directly plugging the angle with the coil's plane into cos \u03b8.",
    "trapScenario": "A coil inclined at 30\u00b0 to B. The angle with normal is 60\u00b0, so \u03a6 = BA cos 60\u00b0 = 0.5 BA, not BA cos 30\u00b0."
  },
  {
    "id": "trap-19-18",
    "title": "Flux Through Open Hemispherical Shell",
    "category": "Magnetism and Gauss's Law",
    "severity": "high",
    "description": "The flux through an open curved surface equals the flux through the flat planar perimeter spanning it.",
    "correctRule": "Because \u2207 \u00b7 B = 0, \u03a6_curved = \u03a6_flat = B (\u03c0 R\u00b2) for field parallel to symmetry axis.",
    "wrongAssumption": "Attempting complicated double surface integrals over curved spherical coordinates.",
    "trapScenario": "Flux of uniform field B through an open hemispherical bowl of radius R is simply B \u03c0 R\u00b2."
  },
  {
    "id": "trap-19-19",
    "title": "Divergence of Physically Real Magnetic Field",
    "category": "Magnetism and Gauss's Law",
    "severity": "high",
    "description": "Any candidate magnetic field expression B(x,y,z) must satisfy \u2207 \u00b7 B = 0 everywhere.",
    "correctRule": "\u2202B_x/\u2202x + \u2202B_y/\u2202y + \u2202B_z/\u2202z must be identically zero for a real magnetic field.",
    "wrongAssumption": "Assuming any vector field can exist as a magnetic field.",
    "trapScenario": "Question asks which field is physically possible: B = c(x \u00ee + y \u0135) has \u2207 \u00b7 B = 2c != 0, so it is impossible!"
  },
  {
    "id": "trap-19-20",
    "title": "Electrostatic vs Magnetostatic Field Line Loops",
    "category": "Magnetism and Gauss's Law",
    "severity": "high",
    "description": "Electrostatic field lines cannot form closed loops; magnetic field lines MUST form closed loops.",
    "correctRule": "\u222e E \u00b7 dl = 0 (electrostatics is conservative), while \u222e B \u00b7 dA = 0 (magnetism has no monopoles).",
    "wrongAssumption": "Thinking electrostatic field lines can form closed loops around charges.",
    "trapScenario": "Comparison question between electric and magnetic field topologies."
  },
  {
    "id": "trap-19-21",
    "title": "Cutting Magnet Does Not Yield Monopoles",
    "category": "Magnetism and Gauss's Law",
    "severity": "medium",
    "description": "Every cut of a magnet produces new complementary North and South poles at the cut faces.",
    "correctRule": "Isolated magnetic monopoles have never been observed; dipoles are the fundamental unit in matter.",
    "wrongAssumption": "Cutting off the North tip isolates a North monopole.",
    "trapScenario": "Conceptual question asking what happens to poles after multiple slicing operations."
  },
  {
    "id": "trap-19-22",
    "title": "Flux Through Arbitrary Closed Cylinder in Uniform Field",
    "category": "Magnetism and Gauss's Law",
    "severity": "medium",
    "description": "Total flux entering one end of a closed cylinder in uniform field equals flux leaving the other end.",
    "correctRule": "Net closed flux is zero: \u03a6_left + \u03a6_right + \u03a6_curved = 0.",
    "wrongAssumption": "Thinking flux leaks out of curved sides when B is parallel to the cylinder axis.",
    "trapScenario": "Cylinder parallel to uniform field B: curved surface has B perpendicular to dA, so \u03a6_curved = 0."
  },
  {
    "id": "trap-19-23",
    "title": "SI Units of B, H, and M",
    "category": "Magnetisation & H",
    "severity": "critical",
    "description": "B has unit Tesla (T); H and M have unit Amperes per meter (A/m). They are NOT interchangeable.",
    "correctRule": "[B] = Tesla (Wb/m\u00b2); [H] = A/m; [M] = A/m. B = \u03bc\u2080(H + M).",
    "wrongAssumption": "Assuming H or M are measured in Tesla or Gauss.",
    "trapScenario": "Dimensional matching question where students equate units of B with H."
  },
  {
    "id": "trap-19-24",
    "title": "Magnetic Intensity H Inside Solenoid is Core-Independent",
    "category": "Magnetisation & H",
    "severity": "critical",
    "description": "Inserting an iron core into a solenoid changes B and M dramatically, but does NOT change H.",
    "correctRule": "H = n I_free is determined solely by winding turn density and free conduction current.",
    "wrongAssumption": "Believing H increases by \u03bc_r when an iron core is inserted.",
    "trapScenario": "A solenoid with n turns/m carries current I. Inserting iron core of \u03bc_r = 1000 leaves H = nI completely unchanged!"
  },
  {
    "id": "trap-19-25",
    "title": "Validity of B = \u03bcH vs B = \u03bc\u2080(H + M)",
    "category": "Magnetisation & H",
    "severity": "critical",
    "description": "B = \u03bc\u2080(H + M) is ALWAYS valid in any medium. B = \u03bcH is valid ONLY in linear media.",
    "correctRule": "In ferromagnets with hysteresis, B = \u03bcH is invalid (permeability is not constant), but B = \u03bc\u2080(H + M) holds universally.",
    "wrongAssumption": "Using B = \u03bcH for permanent magnets or saturated ferromagnetic cores.",
    "trapScenario": "Assertion-reason: 'B = \u03bc\u2080(H + M) is valid only for linear media' is FALSE; it holds for all media."
  },
  {
    "id": "trap-19-26",
    "title": "Magnetic Susceptibility Definition: M vs H, NOT M vs B",
    "category": "Magnetisation & H",
    "severity": "critical",
    "description": "Susceptibility is defined as \u03c7_m = M / H, NOT M / B.",
    "correctRule": "M = \u03c7_m H. Because H is in A/m and M is in A/m, \u03c7_m is strictly DIMENSIONLESS.",
    "wrongAssumption": "Writing M = \u03c7_m B, which would give \u03c7_m dimensions of A/(m\u00b7T).",
    "trapScenario": "Calculating \u03c7_m by dividing magnetization by magnetic field B instead of H."
  },
  {
    "id": "trap-19-27",
    "title": "Dimensionless Nature of \u03c7_m and \u03bc_r",
    "category": "Magnetisation & H",
    "severity": "high",
    "description": "Both magnetic susceptibility \u03c7_m and relative permeability \u03bc_r are pure dimensionless numbers.",
    "correctRule": "[\u03c7_m] = [M\u2070 L\u2070 T\u2070 I\u2070] and [\u03bc_r] = [M\u2070 L\u2070 T\u2070 I\u2070]. \u03bc_r = 1 + \u03c7_m.",
    "wrongAssumption": "Assigning units of Henry/meter or Tesla to relative permeability.",
    "trapScenario": "Dimensional analysis question in IAT: identifying dimensionless constants."
  },
  {
    "id": "trap-19-28",
    "title": "Bound Surface Current vs Free Conduction Current",
    "category": "Magnetisation & H",
    "severity": "high",
    "description": "Bound surface current K_b = M x n\u0302 arises from microscopic atomic loops, not battery current.",
    "correctRule": "K_b cannot be measured with an ammeter; it is the macroscopic equivalent of aligned atomic electron orbits.",
    "wrongAssumption": "Confusing bound Amperian currents with free currents in the copper wire.",
    "trapScenario": "A magnetized cylinder has effective surface current K_b = M, mimicking a solenoid without any battery attached."
  },
  {
    "id": "trap-19-29",
    "title": "Relative Permeability of Superconductor",
    "category": "Magnetisation & H",
    "severity": "critical",
    "description": "A superconductor is a perfect diamagnet with \u03c7_m = -1, making \u03bc_r = 0 exactly.",
    "correctRule": "\u03c7_m = -1 => \u03bc_r = 1 + (-1) = 0. Therefore B_inside = \u03bc\u2080 \u03bc_r H = 0.",
    "wrongAssumption": "Assuming relative permeability of a superconductor is infinite or 1.",
    "trapScenario": "Direct IISER question: What is the relative permeability of a material exhibiting the Meissner effect? Answer: 0."
  },
  {
    "id": "trap-19-30",
    "title": "Vacuum Permeability \u03bc\u2080 Numerical Value and Dimensions",
    "category": "Magnetisation & H",
    "severity": "high",
    "description": "Vacuum permeability is \u03bc\u2080 = 4\u03c0 \u00d7 10\u207b\u2077 H/m = 1.2566 \u00d7 10\u207b\u2076 N/A\u00b2.",
    "correctRule": "Dimensions: [M L T\u207b\u00b2 I\u207b\u00b2]. Relation to c and \u03b5\u2080: c = 1 / \u221a(\u03bc\u2080 \u03b5\u2080).",
    "wrongAssumption": "Confusing dimensions of \u03bc\u2080 with \u03b5\u2080 or omitting the current dimension I\u207b\u00b2.",
    "trapScenario": "Dimensional question asking for dimensions of \u03bc\u2080 or 1/(\u03bc\u2080 \u03b5\u2080)."
  },
  {
    "id": "trap-19-31",
    "title": "Uniform Magnetization Means Zero Bound Volume Current",
    "category": "Magnetisation & H",
    "severity": "medium",
    "description": "If magnetization M is uniform throughout a body, the bound volume current J_b = \u2207 x M is strictly zero.",
    "correctRule": "J_b = \u2207 x M = 0 when M is spatially constant. Only surface currents K_b exist.",
    "wrongAssumption": "Assuming bound currents flow throughout the internal volume of a uniformly magnetized bar.",
    "trapScenario": "Theoretical question on Amperian currents in uniformly magnetized rods."
  },
  {
    "id": "trap-19-32",
    "title": "Ampere's Law for H Encloses Only Free Current",
    "category": "Magnetisation & H",
    "severity": "high",
    "description": "\u222e H \u00b7 dl = I_free encloses ONLY free conduction currents, ignoring bound currents.",
    "correctRule": "\u222e B \u00b7 dl = \u03bc\u2080(I_free + I_bound), whereas \u222e H \u00b7 dl = I_free. This makes H easy to calculate in coils.",
    "wrongAssumption": "Adding bound current when applying Ampere's law for H.",
    "trapScenario": "Applying Ampere's circuital law inside a toroid with an iron core."
  },
  {
    "id": "trap-19-33",
    "title": "Temperature Independence of Diamagnetism",
    "category": "Magnetic Materials",
    "severity": "critical",
    "description": "Diamagnetic susceptibility is independent of temperature.",
    "correctRule": "d\u03c7_m/dT = 0 for diamagnets. Orbital electron Lenz's law response does not depend on thermal agitation.",
    "wrongAssumption": "Applying Curie's law (\u03c7 \u221d 1/T) to diamagnetic substances like copper or bismuth.",
    "trapScenario": "A bismuth sample is heated from 300 K to 600 K. Its susceptibility remains virtually unchanged!"
  },
  {
    "id": "trap-19-34",
    "title": "Curie's Law Temperature Must Be in Kelvin",
    "category": "Magnetic Materials",
    "severity": "critical",
    "description": "In Curie's law \u03c7 = C / T, temperature T MUST be in Kelvin, not Celsius.",
    "correctRule": "T(K) = T(\u00b0C) + 273.15. If temperature changes from 27\u00b0C to 127\u00b0C, T changes from 300 K to 400 K.",
    "wrongAssumption": "Using Celsius temperatures in ratios: 127/27 is completely wrong; use 400/300.",
    "trapScenario": "A paramagnet at 27\u00b0C has susceptibility \u03c7. At 327\u00b0C (600 K), its susceptibility is \u03c7 \u00d7 (300/600) = \u03c7/2."
  },
  {
    "id": "trap-19-35",
    "title": "Curie-Weiss Law vs Curie's Law Formula Denominator",
    "category": "Magnetic Materials",
    "severity": "critical",
    "description": "Curie-Weiss law has denominator (T - T_C), not T.",
    "correctRule": "\u03c7_m = C / (T - T_C) for ferromagnets above T_C. Paramagnets follow \u03c7_m = C / T.",
    "wrongAssumption": "Using \u03c7 = C / T for iron above its Curie temperature.",
    "trapScenario": "Iron at 1100 K with T_C = 1043 K: denominator is (1100 - 1043) = 57 K, not 1100 K!"
  },
  {
    "id": "trap-19-36",
    "title": "Phase Transition at Curie Temperature T_C",
    "category": "Magnetic Materials",
    "severity": "critical",
    "description": "Above T_C, a ferromagnetic material transitions to a paramagnetic material.",
    "correctRule": "Ferromagnetic (T < T_C) -> Paramagnetic (T > T_C). It does NOT become diamagnetic!",
    "wrongAssumption": "Believing heating iron above Curie temperature makes it diamagnetic.",
    "trapScenario": "A red-hot iron ball (above 770\u00b0C) is dropped near a magnet: it is weakly attracted as a paramagnet, not repelled!"
  },
  {
    "id": "trap-19-37",
    "title": "Curie Temperature of Gadolinium (Room Temperature Trap)",
    "category": "Magnetic Materials",
    "severity": "high",
    "description": "Gadolinium has a Curie temperature of 16 \u00b0C (293 K), near room temperature.",
    "correctRule": "Gd is ferromagnetic below 16\u00b0C and paramagnetic above 16\u00b0C.",
    "wrongAssumption": "Assuming all ferromagnetic Curie temperatures are hundreds of degrees Celsius.",
    "trapScenario": "In a 25\u00b0C laboratory, Gadolinium behaves as a paramagnet. Placed in an ice bath (0\u00b0C), it becomes ferromagnetic."
  },
  {
    "id": "trap-19-38",
    "title": "Diamagnetic Rod Orientation in Uniform Field",
    "category": "Magnetic Materials",
    "severity": "high",
    "description": "A freely suspended diamagnetic rod aligns PERPENDICULAR to a uniform magnetic field.",
    "correctRule": "Diamagnetic rod sets perpendicular (broadside) to field; paramagnetic and ferromagnetic rods set PARALLEL.",
    "wrongAssumption": "Assuming all magnetic rods align parallel to the magnetic field.",
    "trapScenario": "A bismuth rod suspended between strong electromagnet poles turns perpendicular to the field lines."
  },
  {
    "id": "trap-19-39",
    "title": "Liquid Oxygen vs Liquid Nitrogen Between Magnet Poles",
    "category": "Magnetic Materials",
    "severity": "high",
    "description": "Liquid oxygen is paramagnetic and clings between pole tips; liquid nitrogen is diamagnetic and is repelled.",
    "correctRule": "O\u2082 has 2 unpaired electrons (paramagnetic); N\u2082 has all paired electrons (diamagnetic).",
    "wrongAssumption": "Thinking all cryogenic liquefied gases behave identically.",
    "trapScenario": "Classic demonstration: pouring liquid O\u2082 between magnet poles traps it in the gap; liquid N\u2082 drops straight through."
  },
  {
    "id": "trap-19-40",
    "title": "Magnetic Behavior in Non-Uniform Field",
    "category": "Magnetic Materials",
    "severity": "critical",
    "description": "Diamagnetic: pushed from strong to weak field. Paramagnetic: pulled from weak to strong field.",
    "correctRule": "Force F = (V \u03c7 / 2\u03bc\u2080) \u2207(B\u00b2). Sign of \u03c7 determines direction of force along field gradient.",
    "wrongAssumption": "Assuming magnetic materials are always attracted to magnets.",
    "trapScenario": "A bismuth pellet placed near a sharp pole tip is repelled away from the pole tip."
  },
  {
    "id": "trap-19-41",
    "title": "Hysteresis Loop Axes: Horizontal is H, Vertical is B",
    "category": "Hysteresis",
    "severity": "critical",
    "description": "On standard hysteresis loops, H (A/m) is on the horizontal x-axis and B (Tesla) is on the vertical y-axis.",
    "correctRule": "x-axis = H (input magnetizing field); y-axis = B (output magnetic induction inside material).",
    "wrongAssumption": "Flipping the axes, leading to inversions of remanence and coercivity definitions.",
    "trapScenario": "Interpreting B-H vs M-H curves: remanence is y-intercept, coercivity is x-intercept."
  },
  {
    "id": "trap-19-42",
    "title": "Units of Hysteresis Loop Area",
    "category": "Hysteresis",
    "severity": "critical",
    "description": "The area enclosed by the B-H loop represents energy loss per unit volume per cycle (J/m\u00b3).",
    "correctRule": "\u222e H dB has units (A/m) \u00d7 (Tesla) = (A/m) \u00d7 (N/(A\u00b7m)) = N/m\u00b2 = J/m\u00b3.",
    "wrongAssumption": "Thinking loop area represents power in Watts or total energy without multiplying by volume.",
    "trapScenario": "Finding total heat loss: you MUST multiply loop area by volume V, frequency f, and time t!"
  },
  {
    "id": "trap-19-43",
    "title": "Soft Iron vs Steel Retentivity Comparison",
    "category": "Hysteresis",
    "severity": "critical",
    "description": "Soft iron has SLIGHTLY HIGHER retentivity than steel, contrary to popular intuition.",
    "correctRule": "B_r(soft iron) > B_r(steel). But steel has MUCH HIGHER coercivity: H_c(steel) >> H_c(soft iron).",
    "wrongAssumption": "Assuming steel has higher retentivity because it is used for permanent magnets.",
    "trapScenario": "IAT multiple choice question: Which material has higher retentivity? Answer: Soft iron!"
  },
  {
    "id": "trap-19-44",
    "title": "Why Steel is Preferred for Permanent Magnets",
    "category": "Hysteresis",
    "severity": "critical",
    "description": "Permanent magnets require high coercivity, not just high retentivity.",
    "correctRule": "Steel/Alnico has very large coercivity H_c, preventing demagnetization by stray fields and shocks.",
    "wrongAssumption": "Choosing a material for permanent magnets based solely on retentivity.",
    "trapScenario": "Soft iron loses its magnetism with tiny reverse fields because its coercivity is tiny (~80 A/m)."
  },
  {
    "id": "trap-19-45",
    "title": "Why Soft Iron is Preferred for Electromagnet Cores",
    "category": "Hysteresis",
    "severity": "critical",
    "description": "Electromagnets require high permeability and very low coercivity.",
    "correctRule": "High \u03bc_r produces intense field with current on; low H_c demagnetizes immediately when current is cut off.",
    "wrongAssumption": "Thinking electromagnets should use steel to stay magnetized.",
    "trapScenario": "If an electromagnet core used steel, crane electromagnets would not release scrap metal when shut off!"
  },
  {
    "id": "trap-19-46",
    "title": "Transformer Core Material Requirements",
    "category": "Hysteresis",
    "severity": "high",
    "description": "Transformer cores need narrow hysteresis loop area, high permeability, and high electrical resistivity.",
    "correctRule": "Narrow loop minimizes hysteresis loss; high resistivity (silicon steel/ferrite) minimizes eddy current loss.",
    "wrongAssumption": "Ignoring electrical resistivity when selecting transformer core materials.",
    "trapScenario": "Solid copper core has zero hysteresis but fails catastrophically due to massive eddy current heating."
  },
  {
    "id": "trap-19-47",
    "title": "Frequency Dependence of Hysteresis vs Eddy Current Loss",
    "category": "Hysteresis",
    "severity": "high",
    "description": "Hysteresis power loss is proportional to f; eddy current power loss is proportional to f\u00b2.",
    "correctRule": "P_hysteresis \u221d f; P_eddy \u221d f\u00b2. Doubling frequency quadruples eddy loss but only doubles hysteresis loss.",
    "wrongAssumption": "Assuming both core losses scale identically with frequency.",
    "trapScenario": "Operating an AC transformer at 100 Hz instead of 50 Hz doubles hysteresis loss but quadruples eddy current loss."
  },
  {
    "id": "trap-19-48",
    "title": "Permanent Magnet Figure of Merit: (BH)_max",
    "category": "Hysteresis",
    "severity": "medium",
    "description": "The quality of a permanent magnet is measured by the maximum energy product (BH)_max in the second quadrant.",
    "correctRule": "(BH)_max represents the maximum magnetic energy stored per unit volume of magnet material.",
    "wrongAssumption": "Judging magnet quality solely by saturation induction B_s.",
    "trapScenario": "Neodymium magnets are superior because (BH)_max ~ 400 kJ/m\u00b3, ten times greater than Alnico."
  },
  {
    "id": "trap-19-49",
    "title": "Demagnetizing Field Inside Finite Specimen",
    "category": "Hysteresis",
    "severity": "medium",
    "description": "Poles formed at the ends of a finite magnetized bar create an internal demagnetizing field H_d opposing M.",
    "correctRule": "H_internal = H_applied - N_d M, where N_d is the demagnetization factor depending on sample geometry.",
    "wrongAssumption": "Assuming internal H equals applied external H inside short squat cylinders or spheres.",
    "trapScenario": "In a closed toroidal core without air gaps, N_d = 0 so no demagnetizing poles form."
  },
  {
    "id": "trap-19-50",
    "title": "Magnetic Keepers for Bar Magnets Storage",
    "category": "The Bar Magnet",
    "severity": "medium",
    "description": "Bar magnets are stored in pairs with opposite poles adjacent and soft iron pieces (keepers) across ends.",
    "correctRule": "Keepers provide a closed continuous path of high permeability for magnetic field lines, eliminating free poles and self-demagnetization.",
    "wrongAssumption": "Storing bar magnets with like poles facing each other without keepers.",
    "trapScenario": "Magnets stored improperly demagnetize over time due to thermal fluctuations and repulsive pole fields."
  }
];

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    "id": "test-19-a",
    "title": "Test A: Dipole Moment of Rectangular Bar Magnet",
    "module": "The Bar Magnet",
    "given": "Pole strength q_m = 12.0 A\u00b7m, physical length L = 10.0 cm, magnetic length 2l = 0.84 \u00d7 10.0 cm = 8.40 cm = 0.084 m",
    "formula": "m = q_m (2\\ell)",
    "calculation": "m = 12.0 \\text{ A}\\cdot\\text{m} \\times 0.084 \\text{ m} = 1.008 \\text{ A}\\cdot\\text{m}^2",
    "result": "1.008",
    "unit": "\\text{A}\\cdot\\text{m}^2",
    "keyTakeaway": "Always multiply pole strength by effective magnetic length 2l (\u2248 0.84 L), not geometric length."
  },
  {
    "id": "test-19-b",
    "title": "Test B: Far-Field Axial Magnetic Field",
    "module": "The Bar Magnet",
    "given": "Dipole moment m = 0.50 A\u00b7m\u00b2, axial distance r = 0.20 m (r >> l), \u03bc\u2080/4\u03c0 = 10\u207b\u2077 T\u00b7m/A",
    "formula": "B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{r^3}",
    "calculation": "B_{\\text{axial}} = 10^{-7} \\times \\frac{2 \\times 0.50}{(0.20)^3} = 10^{-7} \\times \\frac{1.0}{0.008} = 10^{-7} \\times 125 = 1.25 \\times 10^{-5} \\text{ T}",
    "result": "1.25 \\times 10^{-5}",
    "unit": "\\text{T} \\quad (12.5\\,\\mu\\text{T})",
    "keyTakeaway": "Axial field is directed parallel to m and falls off as inverse cube of distance."
  },
  {
    "id": "test-19-c",
    "title": "Test C: Far-Field Equatorial Magnetic Field",
    "module": "The Bar Magnet",
    "given": "Dipole moment m = 0.50 A\u00b7m\u00b2, equatorial distance r = 0.20 m (r >> l), \u03bc\u2080/4\u03c0 = 10\u207b\u2077 T\u00b7m/A",
    "formula": "B_{\\text{equatorial}} = \\frac{\\mu_0}{4\\pi} \\frac{m}{r^3}",
    "calculation": "B_{\\text{equatorial}} = 10^{-7} \\times \\frac{0.50}{(0.20)^3} = 10^{-7} \\times \\frac{0.50}{0.008} = 10^{-7} \\times 62.5 = 6.25 \\times 10^{-6} \\text{ T}",
    "result": "6.25 \\times 10^{-6}",
    "unit": "\\text{T} \\quad (6.25\\,\\mu\\text{T})",
    "keyTakeaway": "Equatorial field is antiparallel to m and exactly half the axial magnitude at equal distance."
  },
  {
    "id": "test-19-d",
    "title": "Test D: Ratio of Axial to Equatorial Field",
    "module": "The Bar Magnet",
    "given": "B_axial = 1.25 \u00d7 10\u207b\u2075 T, B_equatorial = 6.25 \u00d7 10\u207b\u2076 T at equal distance r = 0.20 m",
    "formula": "\\text{Ratio} = \\frac{B_{\\text{axial}}}{B_{\\text{equatorial}}}",
    "calculation": "\\text{Ratio} = \\frac{1.25 \\times 10^{-5}}{6.25 \\times 10^{-6}} = 2.000",
    "result": "2.000",
    "unit": "\\text{dimensionless}",
    "keyTakeaway": "Exact 2:1 ratio confirms dipolar far-field theorem for identical radial distances."
  },
  {
    "id": "test-19-e",
    "title": "Test E: Dipole Field at Arbitrary Angle \u03b8 = 60\u00b0",
    "module": "The Bar Magnet",
    "given": "m = 1.20 A\u00b7m\u00b2, r = 0.10 m, angle \u03b8 = 60\u00b0, \u03bc\u2080/4\u03c0 = 10\u207b\u2077 T\u00b7m/A",
    "formula": "B(r, \\theta) = \\frac{\\mu_0 m}{4\\pi r^3} \\sqrt{1 + 3\\cos^2\\theta}",
    "calculation": "\\cos 60^\\circ = 0.50 \\implies \\cos^2 60^\\circ = 0.25 \\implies \\sqrt{1 + 3(0.25)} = \\sqrt{1.75} \\approx 1.32287. \\quad B = 10^{-7} \\times \\frac{1.20}{0.001} \\times 1.32287 = 1.20 \\times 10^{-4} \\times 1.32287 = 1.587 \\times 10^{-4} \\text{ T}",
    "result": "1.587 \\times 10^{-4}",
    "unit": "\\text{T} \\quad (158.7\\,\\mu\\text{T})",
    "keyTakeaway": "Total field magnitude smoothly bridges between axial (2.0) and equatorial (1.0) multipliers."
  },
  {
    "id": "test-19-f",
    "title": "Test F: Direction of Magnetic Field at \u03b8 = 60\u00b0",
    "module": "The Bar Magnet",
    "given": "\u03b8 = 60\u00b0, tan 60\u00b0 = \u221a3 \u2248 1.73205",
    "formula": "\\tan\\alpha = \\frac{1}{2}\\tan\\theta",
    "calculation": "\\tan\\alpha = \\frac{1}{2}(1.73205) = 0.866025 \\implies \\alpha = \\arctan(0.866025) = 40.89^\\circ. \\quad \\text{Angle with dipole axis} = \\theta + \\alpha = 60^\\circ + 40.89^\\circ = 100.89^\\circ",
    "result": "40.89",
    "unit": "^\\circ \\text{ with } \\vec{r} \\quad (100.89^\\circ \\text{ with } \\vec{m})",
    "keyTakeaway": "Net field direction makes angle \u03b1 = arctan(0.5 tan \u03b8) with the radius vector."
  },
  {
    "id": "test-19-g",
    "title": "Test G: Maximum Torque in External Field",
    "module": "The Bar Magnet",
    "given": "m = 0.40 A\u00b7m\u00b2, B = 0.25 T, orientation \u03b8 = 90\u00b0 (perpendicular)",
    "formula": "\\tau_{\\max} = m B \\sin 90^\\circ = m B",
    "calculation": "\\tau_{\\max} = 0.40 \\text{ A}\\cdot\\text{m}^2 \\times 0.25 \\text{ T} = 0.100 \\text{ N}\\cdot\\text{m}",
    "result": "0.100",
    "unit": "\\text{N}\\cdot\\text{m}",
    "keyTakeaway": "Torque is maximum at \u03b8 = 90\u00b0 and acts to restore dipole alignment with the field."
  },
  {
    "id": "test-19-h",
    "title": "Test H: Potential Energy Difference Between Stable and Unstable States",
    "module": "The Bar Magnet",
    "given": "m = 0.40 A\u00b7m\u00b2, B = 0.25 T",
    "formula": "\\Delta U = U(180^\\circ) - U(0^\\circ) = (+mB) - (-mB) = 2mB",
    "calculation": "\\Delta U = 2 \\times (0.40) \\times (0.25) = 0.200 \\text{ J}",
    "result": "0.200",
    "unit": "\\text{J}",
    "keyTakeaway": "Flipping a magnetic dipole from stable (0\u00b0) to unstable (180\u00b0) requires exactly 2mB of energy."
  },
  {
    "id": "test-19-i",
    "title": "Test I: Work Done to Rotate Dipole by 60\u00b0 from Stable Equilibrium",
    "module": "The Bar Magnet",
    "given": "m = 0.60 A\u00b7m\u00b2, B = 0.50 T, \u03b8\u2081 = 0\u00b0, \u03b8\u2082 = 60\u00b0",
    "formula": "W = m B (\\cos\\theta_1 - \\cos\\theta_2)",
    "calculation": "W = (0.60) \\times (0.50) \\times (\\cos 0^\\circ - \\cos 60^\\circ) = 0.30 \\times (1 - 0.50) = 0.30 \\times 0.50 = 0.150 \\text{ J}",
    "result": "0.150",
    "unit": "\\text{J}",
    "keyTakeaway": "External work equals change in potential energy \u0394U = U(60\u00b0) - U(0\u00b0)."
  },
  {
    "id": "test-19-j",
    "title": "Test J: Small Oscillation Period of Compass Needle",
    "module": "The Bar Magnet",
    "given": "Moment of inertia I = 2.0 \u00d7 10\u207b\u2075 kg\u00b7m\u00b2, dipole moment m = 0.80 A\u00b7m\u00b2, horizontal field B_H = 4.0 \u00d7 10\u207b\u2075 T",
    "formula": "T = 2\\pi \\sqrt{\\frac{\\mathcal{I}}{m B_H}}",
    "calculation": "m B_H = 0.80 \\times (4.0 \\times 10^{-5}) = 3.20 \\times 10^{-5} \\text{ J}. \\quad \\frac{\\mathcal{I}}{m B_H} = \\frac{2.0 \\times 10^{-5}}{3.20 \\times 10^{-5}} = 0.625. \\quad \\sqrt{0.625} \\approx 0.79057. \\quad T = 2\\pi \\times 0.79057 = 4.967 \\text{ s}",
    "result": "4.967",
    "unit": "\\text{s}",
    "keyTakeaway": "Oscillation period in vibration magnetometer enables ultra-precise measurement of weak fields."
  },
  {
    "id": "test-19-k",
    "title": "Test K: Magnetic Field Measurement from Oscillation Frequency",
    "module": "The Bar Magnet",
    "given": "Needle performs 30 oscillations in 60 s (f = 0.50 Hz), I = 1.5 \u00d7 10\u207b\u2075 kg\u00b7m\u00b2, m = 0.75 A\u00b7m\u00b2",
    "formula": "B = \\frac{4\\pi^2 \\mathcal{I} f^2}{m}",
    "calculation": "B = \\frac{4\\pi^2 \\times (1.5 \\times 10^{-5}) \\times (0.50)^2}{0.75} = \\frac{4 \\times 9.8696 \\times 1.5 \\times 10^{-5} \\times 0.25}{0.75} = \\frac{1.48044 \\times 10^{-4}}{0.75} = 1.974 \\times 10^{-4} \\text{ T}",
    "result": "1.974 \\times 10^{-4}",
    "unit": "\\text{T} \\quad (197.4\\,\\mu\\text{T})",
    "keyTakeaway": "Field magnitude is directly proportional to frequency squared: B \u221d f\u00b2."
  },
  {
    "id": "test-19-l",
    "title": "Test L: Translational Force in Magnetic Field Gradient",
    "module": "The Bar Magnet",
    "given": "Dipole moment m = 0.50 A\u00b7m\u00b2 aligned with z-axis, field gradient dB_z/dz = 2.4 T/m",
    "formula": "F_z = m \\frac{dB_z}{dz}",
    "calculation": "F_z = 0.50 \\text{ A}\\cdot\\text{m}^2 \\times 2.4 \\text{ T/m} = 1.200 \\text{ N}",
    "result": "1.200",
    "unit": "\\text{N}",
    "keyTakeaway": "Translational force exists exclusively in inhomogeneous fields with non-zero spatial gradients."
  },
  {
    "id": "test-19-m",
    "title": "Test M: Transverse Cut Period Alteration",
    "module": "The Bar Magnet",
    "given": "Original magnet period T = 4.0 s, cut transversely into two identical halves",
    "formula": "T' = 2\\pi \\sqrt{\\frac{\\mathcal{I}/8}{(m/2)B}} = \\frac{T}{2}",
    "calculation": "T' = \\frac{4.0 \\text{ s}}{2} = 2.000 \\text{ s}",
    "result": "2.000",
    "unit": "\\text{s}",
    "keyTakeaway": "Cutting transversely quarters moment of inertia from length halving, halving the oscillation period."
  },
  {
    "id": "test-19-n",
    "title": "Test N: Longitudinal Cut Period Invariance",
    "module": "The Bar Magnet",
    "given": "Original magnet period T = 4.0 s, sliced longitudinally into two identical strips",
    "formula": "T' = 2\\pi \\sqrt{\\frac{\\mathcal{I}/2}{(m/2)B}} = T",
    "calculation": "T' = 4.000 \\text{ s}",
    "result": "4.000",
    "unit": "\\text{s}",
    "keyTakeaway": "Cutting longitudinally halves both I and m equally, leaving the oscillation period completely unchanged."
  },
  {
    "id": "test-19-o",
    "title": "Test O: Magnetic Flux Through Tilted Circular Loop",
    "module": "Magnetism and Gauss's Law",
    "given": "Radius R = 0.10 m (area A = \u03c0 R\u00b2 = 0.031416 m\u00b2), uniform field B = 0.80 T, coil plane inclined at 30\u00b0 to B (normal angle \u03b8 = 60\u00b0)",
    "formula": "\\Phi_B = B A \\cos\\theta = B A \\sin 30^\\circ",
    "calculation": "\\Phi_B = 0.80 \\times (0.031416) \\times \\cos 60^\\circ = 0.80 \\times 0.031416 \\times 0.50 = 0.012566 \\text{ Wb}",
    "result": "0.01257",
    "unit": "\\text{Wb} \\quad (12.57\\,\\text{mWb})",
    "keyTakeaway": "Always compute \u03b8 relative to the surface normal vector: \u03b8 = 90\u00b0 - 30\u00b0 = 60\u00b0."
  },
  {
    "id": "test-19-p",
    "title": "Test P: Flux Conservation Across Hemispherical Surface",
    "module": "Magnetism and Gauss's Law",
    "given": "Hemispherical open bowl of radius R = 0.20 m placed in uniform field B = 1.50 T along symmetry axis",
    "formula": "\\Phi_{\\text{hemi}} = B (\\pi R^2)",
    "calculation": "\\Phi_{\\text{hemi}} = 1.50 \\text{ T} \\times (\\pi \\times 0.20^2) = 1.50 \\times 0.125664 = 0.18850 \\text{ Wb}",
    "result": "0.1885",
    "unit": "\\text{Wb}",
    "keyTakeaway": "By Gauss's law (\u222e B\u00b7dA = 0), flux across any curved dome equals flux across its projected flat aperture."
  },
  {
    "id": "test-19-q",
    "title": "Test Q: Magnetic Intensity H Inside Solenoid",
    "module": "Magnetisation & H",
    "given": "Turn density n = 1000 turns/m, current I = 2.5 A",
    "formula": "H = n I_{\\text{free}}",
    "calculation": "H = 1000 \\text{ m}^{-1} \\times 2.5 \\text{ A} = 2500 \\text{ A/m}",
    "result": "2500",
    "unit": "\\text{A/m}",
    "keyTakeaway": "H is determined solely by free currents and turn density, invariant to core insertion."
  },
  {
    "id": "test-19-r",
    "title": "Test R: Solenoid Core Magnetisation and Total Field",
    "module": "Magnetisation & H",
    "given": "H = 2500 A/m, core material relative permeability \u03bc_r = 600, \u03bc\u2080 = 4\u03c0 \u00d7 10\u207b\u2077 H/m",
    "formula": "M = (\\mu_r - 1) H, \\quad B = \\mu_0 \\mu_r H",
    "calculation": "M = (600 - 1) \\times 2500 = 599 \\times 2500 = 1.4975 \\times 10^6 \\text{ A/m}. \\quad B = (4\\pi \\times 10^{-7}) \\times 600 \\times 2500 = 1.8850 \\text{ T}",
    "result": "1.885",
    "unit": "\\text{T} \\quad (M = 1.498 \\times 10^6\\,\\text{A/m})",
    "keyTakeaway": "Ferromagnetic core amplifies magnetic induction by factor of 600 (from 3.14 mT to 1.885 T)."
  },
  {
    "id": "test-19-s",
    "title": "Test S: Susceptibility and Permeability of Aluminium",
    "module": "Magnetic Materials",
    "given": "Paramagnetic susceptibility of aluminium \u03c7_m = +2.2 \u00d7 10\u207b\u2075",
    "formula": "\\mu_r = 1 + \\chi_m, \\quad \\mu = \\mu_0 \\mu_r",
    "calculation": "\\mu_r = 1 + 0.000022 = 1.000022. \\quad \\mu = (4\\pi \\times 10^{-7}) \\times 1.000022 = 1.256665 \\times 10^{-6} \\text{ H/m}",
    "result": "1.000022",
    "unit": "\\text{dimensionless} \\quad (\\mu = 1.257 \\times 10^{-6}\\,\\text{H/m})",
    "keyTakeaway": "Paramagnetic relative permeability is minutely greater than 1, causing weak field line crowding."
  },
  {
    "id": "test-19-t",
    "title": "Test T: Curie's Law Paramagnetic Susceptibility Scaling",
    "module": "Magnetic Materials",
    "given": "\u03c7\u2081 = 1.80 \u00d7 10\u207b\u2074 at T\u2081 = 300 K; specimen cooled to T\u2082 = 120 K",
    "formula": "\\chi_2 = \\chi_1 \\frac{T_1}{T_2}",
    "calculation": "\\chi_2 = 1.80 \\times 10^{-4} \\times \\left( \\frac{300}{120} \\right) = 1.80 \\times 10^{-4} \\times 2.50 = 4.50 \\times 10^{-4}",
    "result": "4.50 \\times 10^{-4}",
    "unit": "\\text{dimensionless}",
    "keyTakeaway": "Susceptibility increases by 250% when cooled from 300 K to 120 K due to suppressed thermal scrambling."
  },
  {
    "id": "test-19-u",
    "title": "Test U: Curie-Weiss Law Susceptibility of Iron Above T_C",
    "module": "Magnetic Materials",
    "given": "Iron T_C = 1043 K, Curie-Weiss constant C_CW = 1.20 K, operating temperature T = 1083 K",
    "formula": "\\chi_m = \\frac{C_{\\text{CW}}}{T - T_C}",
    "calculation": "T - T_C = 1083 - 1043 = 40.0 \\text{ K}. \\quad \\chi_m = \\frac{1.20 \\text{ K}}{40.0 \\text{ K}} = 0.0300",
    "result": "0.0300",
    "unit": "\\text{dimensionless}",
    "keyTakeaway": "Above Curie temperature, ferromagnets follow Curie-Weiss law with denominator (T - T_C)."
  },
  {
    "id": "test-19-v",
    "title": "Test V: Hysteresis Energy Loss Density per Cycle",
    "module": "Magnetic Materials",
    "given": "B-H loop area measured on graph: 250 J/m\u00b3 per cycle",
    "formula": "w_{\\text{loss}} = \\oint H \\, dB",
    "calculation": "w_{\\text{loss}} = 250 \\text{ J/m}^3",
    "result": "250",
    "unit": "\\text{J/m}^3",
    "keyTakeaway": "Loop area represents mechanical/magnetic energy converted irreversibly into thermal heat per cycle."
  },
  {
    "id": "test-19-w",
    "title": "Test W: Transformer Core Power Dissipation",
    "module": "Magnetic Materials",
    "given": "Core volume V = 0.002 m\u00b3 (2.0 liters), AC frequency f = 50 Hz, loop area w_loss = 250 J/m\u00b3",
    "formula": "P_{\\text{loss}} = V \\cdot f \\cdot w_{\\text{loss}}",
    "calculation": "P_{\\text{loss}} = 0.002 \\text{ m}^3 \\times 50 \\text{ s}^{-1} \\times 250 \\text{ J/m}^3 = 0.10 \\times 250 = 25.0 \\text{ W}",
    "result": "25.0",
    "unit": "\\text{W (Watts)}",
    "keyTakeaway": "Transformer dissipates 25 Watts continuously as heat from cyclic magnetic domain friction."
  },
  {
    "id": "test-19-x",
    "title": "Test X: Total Thermal Energy Dissipated in 1 Hour",
    "module": "Magnetic Materials",
    "given": "Power loss P_loss = 25.0 W, operating duration t = 1 hour = 3600 seconds",
    "formula": "Q = P_{\\text{loss}} \\cdot t",
    "calculation": "Q = 25.0 \\text{ J/s} \\times 3600 \\text{ s} = 90,000 \\text{ J} = 90.0 \\text{ kJ}",
    "result": "90.0",
    "unit": "\\text{kJ}",
    "keyTakeaway": "Total thermal energy produced equals 90 kJ over 1 hour, requiring oil cooling or laminations in transformers."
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
  adaptObjectTable('t01', 'T01: Bar Magnet Dipole Properties', 'Magnetic length, axial vs equatorial fields, and dipole approximations', TABLE_01_BAR_MAGNET, 'Axial field is twice the equatorial field at the same distance: B_axial = 2 B_equatorial.'),
  adaptObjectTable('t02', 'T02: Electrostatic vs Magnetostatic Analogies', 'Dipole moments, Coulomb constants, and potential energy formulations', TABLE_02_ELECTRIC_VS_MAGNETIC_DIPOLE, 'Replace 1/(4 pi eps_0) with mu_0/(4 pi) and electric dipole p with magnetic dipole m.'),
  adaptObjectTable('t03', 'T03: Gauss Law in Electricity vs Magnetism', 'Closed surface flux, monopole non-existence, and continuity', TABLE_03_GAUSSS_LAW_COMPARISON, 'div B = 0 implies magnetic monopoles do not exist in classical electromagnetism.'),
  adaptObjectTable('t04', 'T04: Magnetic Field Vectors: B, H, and M', 'Applied field, magnetization, susceptibility, and permeability', TABLE_04_MAGNETIC_VECTORS_AND_CONSTITUTIVE, 'B = mu_0 (H + M) and relative permeability mu_r = 1 + chi_m.'),
  adaptObjectTable('t05', 'T05: Dia, Para, and Ferromagnetic Classifications', 'Origin of magnetism, susceptibility signs, and temperature dependence', TABLE_05_MAGNETIC_MATERIALS_COMPARISON, 'Diamagnets have small chi < 0; paramagnets have small chi > 0; ferromagnets have large chi >> 1.'),
  adaptObjectTable('t06', 'T06: Curie Law & Ferromagnetic Transitions', 'Curie temperature, paramagnetism breakdown, and domain disordering', TABLE_06_CURIES_LAW_AND_TEMPERATURE, 'Above Curie temperature T_C, ferromagnetic materials transition into paramagnetic phase.'),
  adaptObjectTable('t07', 'T07: Hysteresis Loop & Material Selection', 'Retentivity, coercivity, hysteresis energy loss, and cores vs permanent magnets', TABLE_07_HYSTERESIS_AND_MAGNETIC_SELECTION, 'Soft iron has low coercivity and narrow loop for transformer cores; steel has high coercivity for permanent magnets.')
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
