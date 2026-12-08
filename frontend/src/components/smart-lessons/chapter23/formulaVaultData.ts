// =======================================================================
// IISER SmartPrep — Chapter 23: Ray Optics and Optical Instruments
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 09 • IISER IAT 2026 Official Syllabus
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
    "id": "mod-1",
    "number": 1,
    "title": "Reflection of Light by Spherical Mirrors",
    "shortTitle": "Spherical Mirrors",
    "cardCount": 18,
    "icon": "CircleDot",
    "accent": "amber"
  },
  {
    "id": "mod-2",
    "number": 2,
    "title": "Refraction of Light",
    "shortTitle": "Refraction & Slabs",
    "cardCount": 14,
    "icon": "Split",
    "accent": "sky"
  },
  {
    "id": "mod-3",
    "number": 3,
    "title": "Total Internal Reflection & Fibres",
    "shortTitle": "TIR & Optical Fibres",
    "cardCount": 10,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "mod-4",
    "number": 4,
    "title": "Refraction at Spherical Surfaces and by Lenses",
    "shortTitle": "Spherical Surfaces & Lenses",
    "cardCount": 20,
    "icon": "Glasses",
    "accent": "cyan"
  },
  {
    "id": "mod-5",
    "number": 5,
    "title": "Refraction through a Prism & Dispersion",
    "shortTitle": "Prisms & Dispersion",
    "cardCount": 12,
    "icon": "Triangle",
    "accent": "purple"
  },
  {
    "id": "mod-6",
    "number": 6,
    "title": "Optical Instruments (Microscopes & Telescopes)",
    "shortTitle": "Optical Instruments",
    "cardCount": 14,
    "icon": "Eye",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "opt-01-001",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Laws of Reflection",
    "title": "Law of Equal Angles of Reflection",
    "latex": "i = r",
    "description": "For any specularly reflecting optical surface, the angle of reflection r equals the angle of incidence i, where both angles are measured strictly from the surface normal.",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence measured from surface normal",
        "unit": "rad or deg"
      },
      {
        "symbol": "r",
        "meaning": "Angle of reflection measured from surface normal",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid for all reflecting surfaces (planar, spherical, parabolic, arbitrary smooth surfaces).",
      "Angles must be measured with respect to the normal at the exact point of incidence, NOT the surface tangent."
    ],
    "examApplication": "Used in IISER IAT ray tracing at curved boundaries where the normal at any point of a spherical mirror always passes through its centre of curvature C.",
    "iiserTips": "Always identify the normal first: for a spherical mirror of radius R, the line connecting the point of incidence to the centre of curvature C is ALWAYS the normal.",
    "commonTrap": "Measuring angles from the mirror surface rather than the normal leads to a complementary angle error: i_surface = 90 deg - i.",
    "crossRefs": [
      "opt-01-002",
      "opt-01-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-002",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Laws of Reflection",
    "title": "Coplanarity of Rays and Normal Vector Form",
    "latex": "\\hat{r} = \\hat{i} - 2(\\hat{i}\\cdot\\hat{n})\\hat{n}",
    "description": "The incident ray, reflected ray, and the normal to the reflecting surface at the point of incidence lie in the same geometric plane. Vectorially, the unit reflected ray is given by reflection across normal unit vector n.",
    "variables": [
      {
        "symbol": "\\hat{r}",
        "meaning": "Unit vector along the reflected ray",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\hat{i}",
        "meaning": "Unit vector along the incident ray (pointing toward surface)",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Unit normal vector pointing into the incidence half-space",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid in three-dimensional geometrical optics for arbitrary ray directions.",
      "Normal vector must be directed outward into the medium of propagation."
    ],
    "examApplication": "Essential for 3D vector optics problems in IISER IAT where rays strike tilted plane mirrors or spherical surfaces at skew angles.",
    "iiserTips": "Since \\hat{i}\\cdot\\hat{n} = -\\cos i when \\hat{i} points toward the mirror, \\hat{r} = \\hat{i} + 2\\cos i\\,\\hat{n}.",
    "commonTrap": "Forgetting that \\hat{i} and \\hat{n} point in opposite hemispheres relative to the boundary normal.",
    "crossRefs": [
      "opt-01-001"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-003",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Mirror Geometry",
    "title": "Focal Length and Radius of Curvature (Paraxial)",
    "latex": "f = \\frac{R}{2}",
    "description": "For paraxial rays striking a spherical mirror of radius of curvature R, the principal focal length f is exactly half the radius of curvature. Both f and R carry identical algebraic signs under Cartesian convention.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Signed focal length of spherical mirror",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Signed radius of curvature of spherical mirror",
        "unit": "m"
      }
    ],
    "validity": [
      "Strictly valid for paraxial rays (rays making small angles with the principal axis).",
      "Marginal rays strike outer zones and cross closer to pole at x = R(1 - 1/(2\\cos\\theta)), causing spherical aberration."
    ],
    "examApplication": "Direct conversion between radius given in problem statements and focal length in mirror formula.",
    "iiserTips": "For concave mirror: R < 0 => f < 0. For convex mirror: R > 0 => f > 0. Never omit the negative sign for concave optics!",
    "commonTrap": "Assuming f = R/2 holds for wide apertures; for marginal rays, the focal point shifts towards the pole.",
    "crossRefs": [
      "opt-01-004",
      "opt-01-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-004",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Mirror Formula",
    "title": "Gaussian Mirror Equation",
    "latex": "\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}",
    "description": "Fundamental conjugate imaging equation relating signed object distance u, signed image distance v, and signed focal length f for spherical mirrors under the new Cartesian sign convention.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Signed focal length (f < 0 for concave, f > 0 for convex)",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance (u < 0 for real object in front)",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance (v < 0 for real image, v > 0 for virtual)",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial ray approximation (small mirror aperture compared to radius R).",
      "Distances measured from pole P along the principal horizontal axis."
    ],
    "examApplication": "Central equation for calculating image locations, focal lengths, or required object positions across all mirror systems.",
    "iiserTips": "Do NOT put an algebraic sign into the variable you are solving for; its sign emerges automatically from the algebra.",
    "commonTrap": "Confusing mirror equation (1/v + 1/u = 1/f) with thin lens equation (1/v - 1/u = 1/f). A plus sign belongs to the mirror!",
    "crossRefs": [
      "opt-01-005",
      "opt-01-007",
      "opt-01-008"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-005",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Mirror Formula",
    "title": "Explicit Image Distance for Spherical Mirror",
    "latex": "v = \\frac{f u}{u - f}",
    "description": "Direct algebraic solution of the mirror equation for signed image distance v in terms of object distance u and focal length f, preventing common arithmetic inversion errors.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Signed image distance from pole P",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance from pole P",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length from pole P",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for all finite u != f.",
      "When u = f, the denominator becomes 0 and v -> infinity (emergent rays parallel)."
    ],
    "examApplication": "Instant calculation of image position during time-constrained IISER IAT multiple choice evaluations.",
    "iiserTips": "Plug in signed values directly: e.g., for concave mirror (f = -15 cm) with real object at u = -30 cm: v = (-15)(-30)/(-30 - (-15)) = 450/(-15) = -30 cm.",
    "commonTrap": "Writing v = fu/(u + f) which is the thin lens formula, not the mirror formula!",
    "crossRefs": [
      "opt-01-004",
      "opt-01-008"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-006",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Mirror Formula",
    "title": "Explicit Object Distance for Desired Image",
    "latex": "u = \\frac{f v}{v - f}",
    "description": "Rearrangement of the spherical mirror formula solving for the signed object distance u required to produce an image at target coordinate v.",
    "variables": [
      {
        "symbol": "u",
        "meaning": "Signed object distance from pole",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance from pole",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for finite non-focal images (v != f).",
      "When v = f, the incident light came from infinity (u -> infinity)."
    ],
    "examApplication": "Determines where an object must be placed to cast an image on a projection screen at given distance v.",
    "iiserTips": "If a screen is placed in front of a concave mirror, the image is real, so v must be negative.",
    "commonTrap": "Using positive v for a projected image on a screen; projected images are real, hence v < 0.",
    "crossRefs": [
      "opt-01-004",
      "opt-01-005"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-007",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Linear Magnification",
    "title": "Transverse Linear Magnification for Mirrors",
    "latex": "m = \\frac{h_i}{h_o} = -\\frac{v}{u}",
    "description": "Ratio of signed image height h_i to signed object height h_o for a spherical mirror, expressed in terms of signed image distance v and object distance u.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Signed transverse magnification",
        "unit": "dimensionless"
      },
      {
        "symbol": "h_i",
        "meaning": "Signed height of image relative to principal axis",
        "unit": "m"
      },
      {
        "symbol": "h_o",
        "meaning": "Signed height of object (positive for upright)",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial objects oriented perpendicularly to the principal axis.",
      "m > 0 indicates an erect image; m < 0 indicates an inverted image."
    ],
    "examApplication": "Direct determination of whether an image is enlarged (|m| > 1), diminished (|m| < 1), upright (m > 0), or inverted (m < 0).",
    "iiserTips": "Remember: Mirror magnification has an explicit MINUS sign: m = -v/u. For real object (u < 0) and real image (v < 0), m = -(-v)/(-u) = - (v/u) < 0 (inverted).",
    "commonTrap": "Dropping the minus sign and writing m = v/u, which is the formula for lenses, not mirrors!",
    "crossRefs": [
      "opt-01-008",
      "opt-01-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-008",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Linear Magnification",
    "title": "Magnification in Terms of Focal Length and Object Distance",
    "latex": "m = \\frac{f}{f - u}",
    "description": "Expresses mirror magnification directly in terms of signed focal length f and signed object distance u, eliminating the intermediate step of computing v.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Signed transverse magnification",
        "unit": "dimensionless"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial rays when u != f.",
      "Derived from m = -v/u substituted with 1/v = 1/f - 1/u."
    ],
    "examApplication": "High-speed shortcut in competitive exams when focal length and object distance are given and magnification is asked.",
    "iiserTips": "For a convex mirror (f > 0, u < 0): denominator f - u = |f| - (-|u|) = |f| + |u| > f. Thus 0 < m < 1 always! A convex mirror ALWAYS produces a virtual, erect, diminished image.",
    "commonTrap": "Flipping denominator to u - f; for mirrors, the denominator is f - u.",
    "crossRefs": [
      "opt-01-007",
      "opt-01-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-009",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Linear Magnification",
    "title": "Magnification in Terms of Focal Length and Image Distance",
    "latex": "m = \\frac{f - v}{f}",
    "description": "Expresses mirror magnification directly in terms of signed focal length f and signed image distance v, allowing instant size evaluation when image position is known.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Signed transverse magnification",
        "unit": "dimensionless"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for all finite images formed by spherical mirrors.",
      "Follows from m = -v/u and 1/u = 1/f - 1/v => v/u = v/f - 1."
    ],
    "examApplication": "Used when image distance is measured directly on an optical bench.",
    "iiserTips": "Notice m = 1 - v/f. If v = 0 (object at pole), m = +1.",
    "commonTrap": "Writing (v - f)/f which has an opposite sign.",
    "crossRefs": [
      "opt-01-007",
      "opt-01-008"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-010",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Newton's Formula",
    "title": "Newton's Conjugate Relation for Spherical Mirrors",
    "latex": "x_1 x_2 = f^2",
    "description": "Alternative formulation of the mirror equation measuring object distance x_1 and image distance x_2 from the principal focal point F rather than the pole P.",
    "variables": [
      {
        "symbol": "x_1",
        "meaning": "Signed distance of object from focal point F (x_1 = u - f)",
        "unit": "m"
      },
      {
        "symbol": "x_2",
        "meaning": "Signed distance of image from focal point F (x_2 = v - f)",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length of the mirror",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial rays.",
      "x_1 and x_2 are measured from F; both must have the same sign (either both on the front side or both on the back side)."
    ],
    "examApplication": "Frequently tested in IISER IAT conceptual questions where distances are measured relative to the focus.",
    "iiserTips": "Magnification in Newton form: |m| = |x_2/f| = |f/x_1|. If object is at distance x_1 = f/2 from focus, image is at x_2 = 2f from focus.",
    "commonTrap": "Measuring x_1 and x_2 from the centre of curvature C or pole P instead of the focus F.",
    "crossRefs": [
      "opt-01-004",
      "opt-01-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-011",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Longitudinal Magnification",
    "title": "Longitudinal and Areal Magnification for Mirrors",
    "latex": "m_L = -m^2 = -\\left(\\frac{v}{u}\\right)^2, \\quad m_A = m^2",
    "description": "For a small axial object of length du, longitudinal magnification m_L = dv/du = -m^2. For a small two-dimensional transverse area dA, areal magnification m_A = dA_i / dA_o = m^2.",
    "variables": [
      {
        "symbol": "m_L",
        "meaning": "Longitudinal magnification (ratio of image axial length to object axial length)",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_A",
        "meaning": "Areal or superficial magnification (ratio of image area to object area)",
        "unit": "dimensionless"
      },
      {
        "symbol": "m",
        "meaning": "Transverse linear magnification",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for small objects where du << u - f.",
      "For finite axial objects, must compute v_1 and v_2 separately: \\Delta v = v_2 - v_1."
    ],
    "examApplication": "Calculating the length of a small rod placed along the principal axis, or the area of a square loop imaged by a mirror.",
    "iiserTips": "Since m_L = -m^2 is always negative, the image of a longitudinal object is always inverted end-for-end!",
    "commonTrap": "Using m_L = m instead of m^2, or applying the differential formula to long rods stretching across different magnification zones.",
    "crossRefs": [
      "opt-01-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-012",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Image Velocity",
    "title": "Image Velocity for Moving Object in Spherical Mirror",
    "latex": "v_{\\text{img}} = -m^2 v_{\\text{obj}} = -\\left(\\frac{v}{u}\\right)^2 \\frac{du}{dt}",
    "description": "Relates the instantaneous axial velocity of an image to the axial velocity of an object moving along the principal axis of a spherical mirror by differentiating the mirror formula with respect to time.",
    "variables": [
      {
        "symbol": "v_{\\text{img}}",
        "meaning": "Velocity of image along principal axis (dv/dt)",
        "unit": "m/s"
      },
      {
        "symbol": "v_{\\text{obj}}",
        "meaning": "Velocity of object along principal axis (du/dt)",
        "unit": "m/s"
      },
      {
        "symbol": "m",
        "meaning": "Instantaneous transverse magnification (-v/u)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for motion purely along the principal axis.",
      "Mirror assumed stationary; if mirror moves with v_m, use (v_{\\text{img}} - v_m) = -m^2 (v_{\\text{obj}} - v_m)."
    ],
    "examApplication": "Standard advanced kinematics problem in IAT where a vehicle moves toward a convex rear-view mirror.",
    "iiserTips": "Because -m^2 < 0, when an object approaches a mirror (du/dt > 0 towards pole), the image moves in the opposite direction along the axis.",
    "commonTrap": "Forgetting that transverse motion has v_y,img = m * v_y,obj + h_o * dm/dt.",
    "crossRefs": [
      "opt-01-007",
      "opt-01-011"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-013",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Plane Mirror Limit",
    "title": "Plane Mirror as Infinite-Radius Spherical Mirror",
    "latex": "R \\to \\infty \\implies f \\to \\infty \\implies v = -u, \\quad m = +1",
    "description": "A flat plane mirror is the mathematical limiting case of a spherical mirror as its radius of curvature tends to infinity, yielding a virtual image behind the mirror at equal distance with unit magnification.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Radius of curvature tending to infinity",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length tending to infinity",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Transverse magnification = +1",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Applies universally to ideal specular planar reflections.",
      "Produces laterally inverted, erect, virtual images of identical size."
    ],
    "examApplication": "Used to verify boundary cases and solve double-mirror systems containing both flat and curved surfaces.",
    "iiserTips": "For a plane mirror rotated by angle \\theta, the reflected ray rotates by 2\\theta for a fixed incident ray.",
    "commonTrap": "Thinking plane mirror magnification is -1; it is +1 because the image is upright (erect).",
    "crossRefs": [
      "opt-01-004",
      "opt-01-007"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-014",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Deviation by Reflection",
    "title": "Total Angle of Deviation by Reflection",
    "latex": "\\delta = 180^\\circ - 2i = \\pi - 2i",
    "description": "Total angle by which an incident light ray is deflected from its original straight-line propagation direction upon reflection at an angle of incidence i.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Angle of deviation of reflected ray",
        "unit": "rad or deg"
      },
      {
        "symbol": "i",
        "meaning": "Angle of incidence measured from surface normal",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid for any single specular reflection.",
      "At normal incidence (i = 0), \\delta = 180 deg (ray reverses completely)."
    ],
    "examApplication": "Calculating deflection of light in periscopes, corner cube reflectors, and grazing incidence optics.",
    "iiserTips": "For two plane mirrors inclined at angle \\theta, total deviation after two successive reflections is \\delta = 360 deg - 2\\theta, INDEPENDENT of initial incidence angle i!",
    "commonTrap": "Confusing deviation \\delta with glancing angle \\alpha = 90 deg - i; note \\delta = 2\\alpha.",
    "crossRefs": [
      "opt-01-001"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-015",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Plane Mirror Systems",
    "title": "Number of Images Formed by Two Inclined Plane Mirrors",
    "latex": "N = \\begin{cases} \\frac{360^\\circ}{\\theta} - 1, & \\text{if } \\frac{360^\\circ}{\\theta} \\text{ is even (all positions)} \\\\[1ex] \\frac{360^\\circ}{\\theta} - 1, & \\text{if } \\frac{360^\\circ}{\\theta} \\text{ is odd and object is on bisector} \\\\[1ex] \\frac{360^\\circ}{\\theta}, & \\text{if } \\frac{360^\\circ}{\\theta} \\text{ is odd and object is asymmetric} \\end{cases}",
    "description": "Determines the total number of distinct virtual images formed by multiple reflections between two planar mirrors intersecting at an interior angle \\theta.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Total number of observable virtual images",
        "unit": "dimensionless integer"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between reflecting faces",
        "unit": "deg"
      }
    ],
    "validity": [
      "Valid when 360 deg / \\theta is an integer.",
      "All images lie on a circle centered at the mirror intersection vertex with radius equal to object distance."
    ],
    "examApplication": "Classic discrete optics counting question in IISER IAT and KVPY.",
    "iiserTips": "If \\theta = 90 deg: 360/90 = 4 (even) => N = 4 - 1 = 3 images always. If \\theta = 60 deg: 360/60 = 6 (even) => N = 5 images.",
    "commonTrap": "Forgetting the symmetric bisector condition when 360/\\theta is odd.",
    "crossRefs": [
      "opt-01-013"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-01-016",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Plane Mirror Systems",
    "title": "Minimum Mirror Height for Full-Body Viewing",
    "latex": "H_{\\text{min}} = \\frac{H}{2}, \\quad h_{\\text{bottom}} = \\frac{h_{\\text{eye}}}{2}",
    "description": "A person of height H requires a vertical plane mirror of minimum length H/2 to see their complete head-to-toe image, with the mirror bottom placed at half the eye level.",
    "variables": [
      {
        "symbol": "H_{\\text{min}}",
        "meaning": "Minimum vertical mirror height required",
        "unit": "m"
      },
      {
        "symbol": "H",
        "meaning": "Total physical height of the observer",
        "unit": "m"
      },
      {
        "symbol": "h_{\\text{bottom}}",
        "meaning": "Height of lower edge of mirror from floor",
        "unit": "m"
      },
      {
        "symbol": "h_{\\text{eye}}",
        "meaning": "Height of observer's eyes from floor",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid regardless of the observer's distance from the mirror!",
      "Observer must look straight ahead with mirror mounted vertically."
    ],
    "examApplication": "Popular conceptual trap in IAT: does moving further away from the mirror allow you to see more of yourself? No!",
    "iiserTips": "The distance d cancels out completely in the similar triangles of ray paths.",
    "commonTrap": "Thinking that stepping backwards allows a shorter mirror to show the full body; the required mirror size is invariant with distance.",
    "crossRefs": [
      "opt-01-013"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-017",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Spherical Aberration",
    "title": "Longitudinal Spherical Aberration in Spherical Mirrors",
    "latex": "\\Delta f = f_{\\text{paraxial}} - f_{\\text{marginal}} = R\\left(\\frac{1}{2} - \\frac{1}{2\\cos\\theta}\\right)",
    "description": "Quantitative measure of the failure of marginal rays striking the periphery of a spherical mirror at incidence angle \\theta to focus at the paraxial focus F = R/2.",
    "variables": [
      {
        "symbol": "\\Delta f",
        "meaning": "Longitudinal spherical aberration",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Radius of curvature of spherical mirror",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle subtended at centre of curvature by marginal incidence point",
        "unit": "rad"
      }
    ],
    "validity": [
      "Applies to circular/spherical cross-sections.",
      "Eliminated completely for parallel on-axis light by replacing spherical mirrors with parabolic mirrors."
    ],
    "examApplication": "Explains why astronomical reflecting telescopes use parabolic primary mirrors rather than spherical mirrors.",
    "iiserTips": "Parabolic mirrors reflect ALL parallel rays exactly to the geometric focus regardless of aperture height.",
    "commonTrap": "Assuming spherical aberration can be removed by using monochromatic light; spherical aberration is purely geometric, not chromatic!",
    "crossRefs": [
      "opt-01-003",
      "opt-06-015"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-01-018",
    "chapterId": 23,
    "moduleId": 1,
    "category": "Image Formation Summary",
    "title": "Concave Mirror Characteristic Ray Tracing Triad",
    "latex": "\\text{Ray 1: } \\parallel \\text{ to axis} \\to F, \\quad \\text{Ray 2: through } F \\to \\parallel, \\quad \\text{Ray 3: through } C \\to \\text{retrace}",
    "description": "The standard geometric construction triad for locating spherical mirror images: a parallel ray reflects through focus F; a focal ray reflects parallel; a central ray through C strikes normally and retraces its path.",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Principal focus point at distance f = R/2",
        "unit": "dimensionless"
      },
      {
        "symbol": "C",
        "meaning": "Centre of curvature at distance R from pole",
        "unit": "dimensionless"
      },
      {
        "symbol": "P",
        "meaning": "Pole of the mirror at the origin (0, 0)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid within paraxial approximation.",
      "Any two of these three rays suffice to locate the image intersection point."
    ],
    "examApplication": "Used to construct and verify all 6 concave mirror cases and the convex mirror virtual image case.",
    "iiserTips": "When the object is between P and F, reflected rays diverge; trace their backward extensions (dashed) behind the mirror to locate the virtual image.",
    "commonTrap": "Extending rays in straight lines through the mirror surface without reflecting them.",
    "crossRefs": [
      "opt-01-001",
      "opt-01-004",
      "opt-01-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-001",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Snell's Law",
    "title": "Snell's Law of Refraction",
    "latex": "n_1 \\sin i = n_2 \\sin r",
    "description": "Fundamental law of optical refraction relating angles of incidence i and refraction r across an interface separating media of absolute refractive indices n_1 and n_2, with angles measured from the interface normal.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "Absolute refractive index of incidence medium",
        "unit": "dimensionless"
      },
      {
        "symbol": "i",
        "meaning": "Angle of incidence measured from surface normal",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_2",
        "meaning": "Absolute refractive index of transmission medium",
        "unit": "dimensionless"
      },
      {
        "symbol": "r",
        "meaning": "Angle of refraction measured from surface normal",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid for isotropic optical media at any plane or curved interface.",
      "Angles must be measured strictly from the normal, not the interface plane."
    ],
    "examApplication": "Foundational across all geometrical optics problems in IISER IAT involving lenses, slabs, prisms, and liquid tanks.",
    "iiserTips": "Symmetric product form n_1 sin i = n_2 sin r is far safer than sin i / sin r = n_21 because it prevents inverting the numerator and denominator.",
    "commonTrap": "Measuring angles with respect to the interface surface instead of the surface normal.",
    "crossRefs": [
      "opt-02-002",
      "opt-02-005",
      "opt-03-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-002",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Refractive Index",
    "title": "Absolute Refractive Index and Phase Speed",
    "latex": "n = \\frac{c}{v} = \\sqrt{\\varepsilon_r \\mu_r} \\approx \\sqrt{\\varepsilon_r}",
    "description": "Defines the absolute refractive index n of a transparent medium as the ratio of light speed in vacuum c to light phase velocity v in the medium, connecting geometrical optics to Maxwellian electrodynamics.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Absolute refractive index (n >= 1 for normal materials)",
        "unit": "dimensionless"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum (2.9979 x 10^8 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "v",
        "meaning": "Phase velocity of light in the medium",
        "unit": "m/s"
      },
      {
        "symbol": "\\varepsilon_r",
        "meaning": "Relative permittivity (dielectric constant) at optical frequency",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for linear, isotropic non-magnetic optical materials (\\mu_r \\approx 1).",
      "Index varies with frequency (optical dispersion n(f))."
    ],
    "examApplication": "Used in linking electromagnetic wave parameters to geometric refraction angles.",
    "iiserTips": "For water, n ~ 1.33 = 4/3; for crown glass, n ~ 1.5 = 3/2; for diamond, n ~ 2.42.",
    "commonTrap": "Using static dielectric constant instead of optical dielectric constant: for water, static \\varepsilon_r ~ 80, but at optical frequencies n ~ 1.33 so optical \\varepsilon_r ~ 1.77!",
    "crossRefs": [
      "opt-02-001",
      "opt-02-004"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-003",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Refractive Index",
    "title": "Relative Refractive Index and Reciprocity",
    "latex": "n_{21} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2} = \\frac{1}{n_{12}}",
    "description": "Refractive index of medium 2 relative to medium 1, representing the inverse ratio of phase velocities in the two media and obeying optical reciprocity.",
    "variables": [
      {
        "symbol": "n_{21}",
        "meaning": "Refractive index of medium 2 with respect to medium 1",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_1, n_2",
        "meaning": "Absolute refractive indices of media 1 and 2",
        "unit": "dimensionless"
      },
      {
        "symbol": "v_1, v_2",
        "meaning": "Light speeds in media 1 and 2",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Applies to any two transparent optical media.",
      "Principle of reversibility: if a ray retraces its path, n_{12} = 1 / n_{21}."
    ],
    "examApplication": "Submerged lenses, multi-layer liquid strata, and composite optical instruments in IAT.",
    "iiserTips": "Three-media chain rule: n_{31} = n_{32} \\times n_{21} = (n_3 / n_2) \\times (n_2 / n_1).",
    "commonTrap": "Inverting relative index: writing n_{21} = n_1 / n_2 instead of n_2 / n_1.",
    "crossRefs": [
      "opt-02-001",
      "opt-02-002"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-004",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Wave Kinematics",
    "title": "Frequency Invariance and Wavelength Contraction",
    "latex": "f = \\text{const}, \\quad \\lambda = \\frac{\\lambda_0}{n}, \\quad \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}",
    "description": "Upon crossing a stationary boundary into an optical medium of refractive index n, the frequency f of light remains strictly invariant, while the wavelength contracts inversely with the index.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Optical frequency (determined entirely by the source)",
        "unit": "Hz"
      },
      {
        "symbol": "\\lambda_0",
        "meaning": "Vacuum wavelength of light",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength inside the medium of index n",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of the medium",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid across all linear stationary interfaces.",
      "Color perceived in human vision is determined by frequency f, though commonly labeled by vacuum wavelength \\lambda_0."
    ],
    "examApplication": "Standard conceptual trap in IISER IAT: what happens to the color/frequency of green light when entering water?",
    "iiserTips": "Energy of a photon E = hf is preserved during refraction because f does not change!",
    "commonTrap": "Assuming frequency decreases in denser media; frequency NEVER changes across a stationary interface.",
    "crossRefs": [
      "opt-02-002"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-005",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Ray Bending",
    "title": "Bending Rules: Rarer to Denser vs Denser to Rarer",
    "latex": "n_2 > n_1 \\implies r < i \\text{ (towards normal)}, \\quad n_2 < n_1 \\implies r > i \\text{ (away from normal)}",
    "description": "When passing from an optically rarer into an optically denser medium (n_2 > n_1), the ray refracts towards the normal (r < i); conversely, from denser to rarer (n_2 < n_1), it bends away from the normal (r > i).",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence",
        "unit": "rad or deg"
      },
      {
        "symbol": "r",
        "meaning": "Angle of refraction",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_1, n_2",
        "meaning": "Refractive indices of incident and refracting media",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for standard positive-index media.",
      "At normal incidence (i = 0), r = 0 regardless of refractive indices (no deviation, but speed changes)."
    ],
    "examApplication": "Quick qualitative verification of ray path sketches in multi-interface problems.",
    "iiserTips": "Optical density refers to refractive index n, NOT mass density \\rho! For example, turpentine oil (\\rho = 870 kg/m^3) has n = 1.47, while water (\\rho = 1000 kg/m^3) has n = 1.33. Turpentine is optically denser than water despite floating on it!",
    "commonTrap": "Confusing optical density (large n) with mass density (large mass/volume).",
    "crossRefs": [
      "opt-02-001",
      "opt-03-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-006",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Plane Slab",
    "title": "Lateral Shift through a Parallel-Sided Slab",
    "latex": "s = \\frac{t \\sin(i - r)}{\\cos r} = t \\sin i \\left(1 - \\frac{\\cos i}{\\sqrt{n^2 - \\sin^2 i}}\\right)",
    "description": "Perpendicular distance between the original incident ray and the emergent ray after transmission through a transparent parallel-sided plate of thickness t and refractive index n.",
    "variables": [
      {
        "symbol": "s",
        "meaning": "Lateral shift (perpendicular displacement)",
        "unit": "m"
      },
      {
        "symbol": "t",
        "meaning": "Thickness of the parallel slab",
        "unit": "m"
      },
      {
        "symbol": "i",
        "meaning": "Angle of incidence at the first face",
        "unit": "rad or deg"
      },
      {
        "symbol": "r",
        "meaning": "Angle of refraction inside slab (sin r = sin i / n)",
        "unit": "rad or deg"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of slab relative to surrounding medium",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Faces must be strictly parallel; surrounding media on both sides must be identical.",
      "Emergent ray is parallel to incident ray (net angular deviation = 0)."
    ],
    "examApplication": "Calculation of ray offsets in beam splitters, camera filters, and optical windows in IISER IAT.",
    "iiserTips": "For small angles of incidence (paraxial limit i << 1 rad): sin(i - r) ~ i - r and cos r ~ 1, so s \\approx t i (1 - 1/n).",
    "commonTrap": "Assuming the emergent ray changes direction; for parallel faces, deviation is strictly ZERO, only lateral shift occurs.",
    "crossRefs": [
      "opt-02-001",
      "opt-02-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-007",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Apparent Depth",
    "title": "Apparent Depth under Near-Normal Viewing",
    "latex": "d' = d \\left(\\frac{n_1}{n_2}\\right) = \\frac{d}{n_{\\text{rel}}}",
    "description": "The apparent depth d' of an object located at real depth d in medium 2 when viewed almost normally from observer medium 1, due to the divergence of refracted rays.",
    "variables": [
      {
        "symbol": "d'",
        "meaning": "Apparent depth of object below interface",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Real physical depth of object below interface",
        "unit": "m"
      },
      {
        "symbol": "n_1",
        "meaning": "Refractive index of observer's medium (air = 1)",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Refractive index of object's medium (water, glass)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Paraxial rays under near-normal viewing (i ~ 0, r ~ 0, so tan i ~ sin i, tan r ~ sin r).",
      "At oblique grazing angles, apparent depth is significantly shallower due to non-paraxial aberration."
    ],
    "examApplication": "Standard problems: viewing a fish in water, a coin at the bottom of a beaker, or an ink mark under a glass block.",
    "iiserTips": "When viewing water (n = 4/3) from air (n = 1): d' = d / (4/3) = 0.75 d. The bottom appears 25% closer!",
    "commonTrap": "Applying d' = d/n when looking from water into air (e.g. fish looking at a bird): then n_1 = 1.33 and n_2 = 1, so d' = 1.33 d (bird appears farther away!).",
    "crossRefs": [
      "opt-02-008",
      "opt-02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-008",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Apparent Depth",
    "title": "Apparent Normal Shift of an Embedded Object",
    "latex": "\\Delta d = d - d' = d \\left(1 - \\frac{n_1}{n_2}\\right) = t \\left(1 - \\frac{1}{n}\\right)",
    "description": "Apparent upward displacement \\Delta d of an object viewed through a slab of thickness t and refractive index n from air (n_1 = 1). The shift is directed toward the observer.",
    "variables": [
      {
        "symbol": "\\Delta d",
        "meaning": "Apparent upward shift of the image",
        "unit": "m"
      },
      {
        "symbol": "t",
        "meaning": "Thickness of the slab / real depth d",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of the slab (n > 1)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for near-normal paraxial viewing through a transparent slab with air on observer's side.",
      "Crucially, \\Delta d is INDEPENDENT of the distance of the object below the slab!"
    ],
    "examApplication": "Calculating the refocusing distance of a travelling microscope when a glass slab is placed over an ink dot.",
    "iiserTips": "For crown glass (n = 1.5): \\Delta d = t(1 - 1/1.5) = t(1 - 2/3) = t/3. The image shifts upward by exactly one-third the slab thickness.",
    "commonTrap": "Thinking that shifting the slab vertically changes \\Delta d; \\Delta d depends ONLY on t and n, not on slab elevation.",
    "crossRefs": [
      "opt-02-007",
      "opt-02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-009",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Apparent Depth",
    "title": "Apparent Depth for Multiple Immiscible Liquid Layers",
    "latex": "d'_{\\text{total}} = \\sum_{i=1}^m \\frac{d_i}{n_i} = \\frac{d_1}{n_1} + \\frac{d_2}{n_2} + \\cdots + \\frac{d_m}{n_m}",
    "description": "Total apparent depth of a mark at the bottom of a vessel containing m successive horizontal layers of immiscible liquids with thicknesses d_i and refractive indices n_i, viewed normally from air.",
    "variables": [
      {
        "symbol": "d'_{\\text{total}}",
        "meaning": "Total apparent depth as seen from air",
        "unit": "m"
      },
      {
        "symbol": "d_i",
        "meaning": "Actual physical thickness of layer i",
        "unit": "m"
      },
      {
        "symbol": "n_i",
        "meaning": "Absolute refractive index of layer i",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid for horizontal plane parallel interfaces viewed from air along the normal.",
      "Total shift is \\Delta d_{\\text{total}} = \\sum d_i (1 - 1/n_i)."
    ],
    "examApplication": "Frequently featured in IISER IAT questions with water and oil poured into the same glass beaker.",
    "iiserTips": "Notice each layer contributes independently to both apparent depth and total upward shift.",
    "commonTrap": "Taking an average refractive index of the liquids; you must sum the individual d_i / n_i terms.",
    "crossRefs": [
      "opt-02-007",
      "opt-02-008"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-010",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Optical Path",
    "title": "Optical Path Length (OPL) and Optical Path Difference",
    "latex": "\\text{OPL} = \\int n(s)\\,ds = \\sum_i n_i d_i, \\quad \\Delta = n d - d = d(n - 1)",
    "description": "Distance light would travel in vacuum in the same time it takes to traverse distance d in a medium of refractive index n. When a slab of thickness d is introduced, the optical path increases by d(n - 1).",
    "variables": [
      {
        "symbol": "\\text{OPL}",
        "meaning": "Optical path length",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Geometrical distance travelled in medium",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of medium",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\Delta",
        "meaning": "Optical path difference compared to vacuum",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid in geometrical and wave optics for non-absorbing media.",
      "Time taken to traverse path is \\Delta t = \\text{OPL} / c."
    ],
    "examApplication": "Bridging Ray Optics and Wave Optics (Young's double slit fringe shift due to thin mica sheet: \\Delta x = D\\beta(n-1)t / \\lambda d_0).",
    "iiserTips": "Phase difference \\Delta\\phi associated with optical path difference \\Delta is \\Delta\\phi = (2\\pi / \\lambda_0) \\text{OPL}.",
    "commonTrap": "Confusing geometrical path length d with optical path length n d.",
    "crossRefs": [
      "opt-02-002",
      "opt-02-004"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-02-011",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Fermat's Principle",
    "title": "Fermat's Principle of Least Optical Path",
    "latex": "\\delta \\int_A^B n\\,ds = 0 \\implies n_1 \\sin i = n_2 \\sin r",
    "description": "Light follows the optical path between two points that is stationary with respect to variations in the path. Minimizing total transit time t = \\sum (n_i d_i)/c directly yields Snell's law.",
    "variables": [
      {
        "symbol": "s",
        "meaning": "Arc length along the ray path",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index along the path",
        "unit": "dimensionless"
      },
      {
        "symbol": "t",
        "meaning": "Transit time between end points",
        "unit": "s"
      }
    ],
    "validity": [
      "Fundamental variational principle of geometrical optics.",
      "Stationary path can be a local minimum, maximum, or saddle point."
    ],
    "examApplication": "IISER IAT theoretical questions deriving Snell's law or analyzing mirage curved ray paths in non-uniform atmospheres.",
    "iiserTips": "In a medium with vertical gradient n(y), Snell's law generalizes to n(y) sin \\theta(y) = const along the entire ray trajectory!",
    "commonTrap": "Assuming light always takes the path of minimum geometric distance; it minimizes optical path (time), not geometric distance.",
    "crossRefs": [
      "opt-02-001",
      "opt-02-010"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-02-012",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Cauchy's Dispersion",
    "title": "Cauchy's Empirical Dispersion Equation",
    "latex": "n(\\lambda) \\approx A + \\frac{B}{\\lambda^2} + \\frac{C}{\\lambda^4}",
    "description": "Empirical formula relating refractive index n to vacuum wavelength \\lambda for transparent materials in regions of normal dispersion, explaining why shorter wavelengths (violet) experience higher refractive index.",
    "variables": [
      {
        "symbol": "n(\\lambda)",
        "meaning": "Wavelength-dependent refractive index",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Vacuum wavelength of incident light",
        "unit": "m"
      },
      {
        "symbol": "A, B, C",
        "meaning": "Material-specific Cauchy coefficients",
        "unit": "A [dim-less], B [m^2], C [m^4]"
      }
    ],
    "validity": [
      "Valid in regions of normal dispersion well away from resonance absorption bands.",
      "Since \\lambda_{\\text{violet}} < \\lambda_{\\text{red}}, n_{\\text{violet}} > n_{\\text{red}} always in normal dispersion."
    ],
    "examApplication": "Core explanation for chromatic aberration in lenses and spectral dispersion in prisms.",
    "iiserTips": "Because n_v > n_r: violet bends more than red during refraction at any interface!",
    "commonTrap": "Assuming all wavelengths travel at the same speed in glass; only in vacuum is c independent of \\lambda.",
    "crossRefs": [
      "opt-02-002",
      "opt-05-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-02-013",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Atmospheric Refraction",
    "title": "Early Sunrise and Delayed Sunset Advance",
    "latex": "\\Delta t \\approx 2\\text{ min (at sunrise)} + 2\\text{ min (at sunset)} \\approx 4\\text{ min/day}, \\quad \\Delta\\theta \\approx 0.5^\\circ",
    "description": "Due to continuous atmospheric refraction through decreasing air density gradients, the sun is visible when it is actually about 0.5 deg below the horizon, lengthening daylight by approximately 4 minutes daily.",
    "variables": [
      {
        "symbol": "\\Delta t",
        "meaning": "Increase in daylight duration",
        "unit": "s or min"
      },
      {
        "symbol": "\\Delta\\theta",
        "meaning": "Apparent upward shift of solar disc near horizon (~0.5 deg)",
        "unit": "deg"
      }
    ],
    "validity": [
      "Applies to planetary atmospheres with downward-increasing density gradients.",
      "Also causes the oval/flattened apparent shape of the setting sun."
    ],
    "examApplication": "Classic NCERT conceptual question tested directly in IISER IAT and NEST.",
    "iiserTips": "Actual sunrise = when center of sun crosses the horizon; Apparent sunrise = when upper limb becomes visible (2 min earlier).",
    "commonTrap": "Attributing early sunrise to total internal reflection; it is caused by gradual refraction through a continuous density gradient.",
    "crossRefs": [
      "opt-02-005",
      "opt-02-011"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-02-014",
    "chapterId": 23,
    "moduleId": 2,
    "category": "Vector Refraction",
    "title": "Vector Formulation of Snell's Law",
    "latex": "n_1 (\\hat{i} \\times \\hat{n}) = n_2 (\\hat{r} \\times \\hat{n})",
    "description": "Vector cross product form of Snell's law expressing both the coplanarity of incident ray, refracted ray, and normal vector, and the equality of transverse wavevector components across the interface.",
    "variables": [
      {
        "symbol": "\\hat{i}",
        "meaning": "Unit vector along incident ray",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\hat{r}",
        "meaning": "Unit vector along refracted ray",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Unit normal vector to the interface",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_1, n_2",
        "meaning": "Refractive indices",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Universal for any plane or 3D curved refracting boundary.",
      "Can be rewritten as \\hat{r} = \\frac{n_1}{n_2}\\hat{i} + \\left(\\frac{n_1}{n_2}\\cos i - \\cos r\\right)\\hat{n}."
    ],
    "examApplication": "Advanced 3D coordinate geometry problems in modern IAT and JEE Advanced.",
    "iiserTips": "Cross product magnitude gives n_1 (1)(1)\\sin i = n_2 (1)(1)\\sin r directly.",
    "commonTrap": "Forgetting that \\hat{i} and \\hat{r} are unit vectors.",
    "crossRefs": [
      "opt-01-002",
      "opt-02-001"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-03-001",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Critical Angle",
    "title": "Critical Angle for Total Internal Reflection",
    "latex": "\\sin i_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2) \\implies i_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)",
    "description": "Angle of incidence i_c in an optically denser medium 1 for which the refracted ray in rarer medium 2 emerges grazing the interface at an angle of refraction r = 90 deg.",
    "variables": [
      {
        "symbol": "i_c",
        "meaning": "Critical angle of incidence",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_1",
        "meaning": "Refractive index of denser incidence medium",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Refractive index of rarer transmission medium (n_1 > n_2)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Strictly requires n_1 > n_2 (light incident from denser medium).",
      "If n_1 <= n_2, total internal reflection is physically impossible at any real angle."
    ],
    "examApplication": "Foundational formula for all TIR calculations: prisms, fibres, mirages, and underwater illuminance.",
    "iiserTips": "When the rarer medium is air (n_2 ~ 1): sin i_c = 1 / n. For water (n = 4/3): sin i_c = 3/4 => i_c ~ 48.6 deg. For crown glass (n = 1.5): sin i_c = 2/3 => i_c ~ 41.8 deg. For diamond (n = 2.42): sin i_c = 1/2.42 => i_c ~ 24.4 deg.",
    "commonTrap": "Attempting to calculate critical angle when light travels from rarer to denser medium (sin i_c > 1, undefined).",
    "crossRefs": [
      "opt-02-001",
      "opt-03-002",
      "opt-03-003"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-002",
    "chapterId": 23,
    "moduleId": 3,
    "category": "TIR Conditions",
    "title": "Dual Mandatory Conditions for Total Internal Reflection",
    "latex": "\\text{Condition 1: } n_1 > n_2, \\qquad \\text{Condition 2: } i > i_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)",
    "description": "Total internal reflection occurs if and only if: (1) light travels from an optically denser to an optically rarer medium, and (2) the angle of incidence strictly exceeds the critical angle.",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence at the interface",
        "unit": "rad or deg"
      },
      {
        "symbol": "i_c",
        "meaning": "Critical angle for the media pair",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_1, n_2",
        "meaning": "Indices with n_1 > n_2",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Both conditions must be satisfied simultaneously.",
      "At i = i_c, the ray grazes the surface (r = 90 deg); ordinary TIR strictly requires i > i_c."
    ],
    "examApplication": "High-frequency conceptual questions where candidates must check whether TIR occurs at successive prism or fibre faces.",
    "iiserTips": "During TIR, 100% of light energy is reflected (lossless in ideal dielectric), whereas silvered mirrors lose 4-10% of energy on reflection.",
    "commonTrap": "Assuming TIR occurs when i = i_c; at exactly i = i_c, the refracted ray is along the boundary, so transmission has not completely vanished.",
    "crossRefs": [
      "opt-03-001",
      "opt-03-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-003",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Underwater Optics",
    "title": "Circle of Illuminance (Fish-Eye Horizon Cone)",
    "latex": "r_{\\text{circle}} = h \\tan i_c = \\frac{h}{\\sqrt{n^2 - 1}}, \\quad A_{\\text{circle}} = \\frac{\\pi h^2}{n^2 - 1}",
    "description": "Radius r and surface area A of the circular window on a water surface through which a point source at depth h can emit light into air (or through which an underwater eye sees the entire hemispherical external world).",
    "variables": [
      {
        "symbol": "r_{\\text{circle}}",
        "meaning": "Radius of the circular illuminated disk on the surface",
        "unit": "m"
      },
      {
        "symbol": "A_{\\text{circle}}",
        "meaning": "Area of the circular illuminated disk",
        "unit": "m^2"
      },
      {
        "symbol": "h",
        "meaning": "Depth of source or observer below surface",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of liquid relative to air (n > 1)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Flat horizontal liquid-air interface.",
      "Rays striking the surface outside this circle have i > i_c and undergo complete total internal reflection back into the water."
    ],
    "examApplication": "Extremely popular numerical problem in IISER IAT, NEST, and JEE Main.",
    "iiserTips": "Using \\tan i_c = \\sin i_c / \\cos i_c = (1/n) / \\sqrt{1 - 1/n^2} = 1 / \\sqrt{n^2 - 1}. For water (n = 4/3): n^2 - 1 = 16/9 - 1 = 7/9 => r = 3h / \\sqrt{7}.",
    "commonTrap": "Using r = h \\sin i_c instead of r = h \\tan i_c (sin gives ray path, not surface radius!).",
    "crossRefs": [
      "opt-03-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-004",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Optical Fibres",
    "title": "Numerical Aperture (NA) of Step-Index Optical Fibre",
    "latex": "\\text{NA} = \\sqrt{n_{\\text{core}}^2 - n_{\\text{cladding}}^2}",
    "description": "Dimensionless figure of merit measuring the light-gathering capability of an optical fibre, equal to the sine of the maximum acceptance half-angle in vacuum or air.",
    "variables": [
      {
        "symbol": "\\text{NA}",
        "meaning": "Numerical aperture of the fibre",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_{\\text{core}}",
        "meaning": "Refractive index of fibre core",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_{\\text{cladding}}",
        "meaning": "Refractive index of surrounding cladding layer (n_{\\text{core}} > n_{\\text{cladding}})",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Ideal step-index fibre with air as the exterior launch medium.",
      "Derived by requiring ray inside core to strike core-cladding boundary at i >= i_c."
    ],
    "examApplication": "Standard formula for optical communication questions and light guide design in competitive exams.",
    "iiserTips": "Relative refractive index difference \\Delta = (n_{\\text{core}} - n_{\\text{cladding}}) / n_{\\text{core}} leads to \\text{NA} \\approx n_{\\text{core}} \\sqrt{2\\Delta}.",
    "commonTrap": "Adding indices instead of taking root of difference of squares: NA is NOT n_{\\text{core}} - n_{\\text{cladding}}.",
    "crossRefs": [
      "opt-03-005",
      "opt-03-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-005",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Optical Fibres",
    "title": "Acceptance Half-Angle and Acceptance Cone",
    "latex": "\\theta_a = \\arcsin\\left(\\frac{\\text{NA}}{n_0}\\right) = \\arcsin\\left(\\frac{\\sqrt{n_{\\text{core}}^2 - n_{\\text{cladding}}^2}}{n_0}\\right), \\quad 2\\theta_a \\text{ (full cone)}",
    "description": "Maximum angle of incidence at the entrance face of an optical fibre for which light is totally internally reflected along the core, launched from an external medium of index n_0.",
    "variables": [
      {
        "symbol": "\\theta_a",
        "meaning": "Acceptance half-angle measured from the fibre axis",
        "unit": "rad or deg"
      },
      {
        "symbol": "2\\theta_a",
        "meaning": "Total angular aperture of the acceptance cone",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_0",
        "meaning": "Refractive index of launching medium (air n_0 ~ 1)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Valid when NA <= n_0; if NA >= n_0, light incident at ANY angle from 0 to 90 deg is guided (all-angle acceptance).",
      "Meridional rays passing through the fibre optical axis."
    ],
    "examApplication": "Determines maximum launch angle from laser diodes or LEDs into optical fibres in biophotonics.",
    "iiserTips": "If NA >= 1 in air, \\theta_a = 90 deg: rays striking the front face at any angle will guide!",
    "commonTrap": "Confusing acceptance angle \\theta_a (measured from axis at entry) with critical angle i_c (measured from normal at core-cladding boundary). Note \\theta_a = \\arcsin(\\sqrt{n_1^2 - n_2^2}) whereas i_c = \\arcsin(n_2/n_1)!",
    "crossRefs": [
      "opt-03-001",
      "opt-03-004"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-006",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Optical Fibres",
    "title": "Total Path Length and Transit Time in Optical Fibre",
    "latex": "L_{\\text{max}} = \\frac{L}{\\sin i_c} = L \\frac{n_{\\text{core}}}{n_{\\text{cladding}}}, \\quad \\Delta t = t_{\\text{max}} - t_{\\text{min}} = \\frac{L n_{\\text{core}}}{c} \\left(\\frac{n_{\\text{core}}}{n_{\\text{cladding}}} - 1\\right)",
    "description": "Geometric ray path length and modal dispersion time delay \\Delta t for light traversing a straight optical fibre of physical length L, comparing the axial ray to the extreme grazing ray.",
    "variables": [
      {
        "symbol": "L",
        "meaning": "Physical straight length of the optical fibre",
        "unit": "m"
      },
      {
        "symbol": "L_{\\text{max}}",
        "meaning": "Longest zigzag optical path for ray at critical angle",
        "unit": "m"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Intermodal dispersion pulse broadening",
        "unit": "s"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Valid for multimode step-index optical fibres.",
      "Assumes lossless specular reflections at core-cladding boundary."
    ],
    "examApplication": "Explains why single-mode fibres (core diameter ~ 8-10 \\mu m) are used for long-distance telecommunications.",
    "iiserTips": "Intermodal dispersion \\Delta t / L ~ (n_{\\text{core}} / c) \\Delta sets the maximum data transmission rate bandwidth of multimode fibres.",
    "commonTrap": "Assuming all rays travel at the same velocity along the fibre; zigzag rays travel farther, arriving later.",
    "crossRefs": [
      "opt-03-004",
      "opt-03-005"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-03-007",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Totally Reflecting Prisms",
    "title": "Right-Angled Isosceles Porro Prism Deflections",
    "latex": "\\delta = 90^\\circ \\text{ (single TIR)}, \\quad \\delta = 180^\\circ \\text{ (double TIR)}, \\quad \\text{Inversion without deviation (Dove)}",
    "description": "A 45-90-45 deg glass prism (n = 1.5, i_c ~ 41.8 deg) utilizes internal incidence at i = 45 deg > i_c to achieve 100% total internal reflection, deflecting rays by 90 deg or 180 deg without silvering.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Angular deviation of emergent beam",
        "unit": "deg"
      },
      {
        "symbol": "i",
        "meaning": "Angle of incidence on hypotenuse or legs (45 deg)",
        "unit": "deg"
      },
      {
        "symbol": "i_c",
        "meaning": "Critical angle of glass in air (~41.8 deg)",
        "unit": "deg"
      }
    ],
    "validity": [
      "Requires n > \\sqrt{2} \\approx 1.414 for i_c < 45 deg, which ordinary crown glass (n = 1.5) easily satisfies.",
      "If the prism is submerged in water (n = 4/3), n_{21} = 1.5 / 1.33 = 1.125 => i_c = 62.7 deg > 45 deg, and TIR fails!"
    ],
    "examApplication": "Classic problem in binoculars (Porro prisms erect the image and fold optical path), periscopes, and SLR cameras.",
    "iiserTips": "Submerging a totally reflecting prism in water destroys TIR if i_c rises above 45 deg!",
    "commonTrap": "Assuming Porro prisms work in any surrounding medium; in liquids of higher index, TIR is quenched.",
    "crossRefs": [
      "opt-03-001",
      "opt-03-002"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-008",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Atmospheric TIR",
    "title": "Inferior Mirage and Superior Mirage Gradients",
    "latex": "n(y) \\sin\\theta(y) = \\text{const}, \\quad \\frac{d^2 y}{dx^2} = \\frac{1}{n} \\frac{dn}{dy}",
    "description": "In hot desert conditions, air near the ground is warmer and less dense (lower n), bending downward rays upward (inferior mirage). In cold arctic conditions, warm air above bends upward rays downward (superior mirage / looming).",
    "variables": [
      {
        "symbol": "n(y)",
        "meaning": "Height-dependent refractive index profile",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\theta(y)",
        "meaning": "Angle with the vertical normal at height y",
        "unit": "rad or deg"
      },
      {
        "symbol": "d^2y/dx^2",
        "meaning": "Curvature of light ray trajectory",
        "unit": "m^-1"
      }
    ],
    "validity": [
      "Continuous gradient refraction rather than a single sharp step interface.",
      "TIR acts as the limiting reflection condition where ray turns horizontal (\\theta = 90 deg)."
    ],
    "examApplication": "IISER IAT conceptual analysis of desert mirages and highway water puddle illusions.",
    "iiserTips": "Ray curves towards the region of HIGHER refractive index (colder, denser air).",
    "commonTrap": "Describing a mirage as a single sharp mirror reflection; it is a smooth continuous curved trajectory.",
    "crossRefs": [
      "opt-02-011",
      "opt-03-001"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-03-009",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Diamond Brilliance",
    "title": "Critical Angle and Facet Trapping in Diamond",
    "latex": "n_{\\text{diamond}} \\approx 2.42 \\implies i_c = \\arcsin(1/2.42) \\approx 24.4^\\circ",
    "description": "Due to its exceptionally high refractive index (n ~ 2.42), diamond has a remarkably small critical angle (~24.4 deg). Expertly cut facets ensure light entering undergoes multiple TIR reflections before emerging.",
    "variables": [
      {
        "symbol": "n_{\\text{diamond}}",
        "meaning": "Refractive index of diamond",
        "unit": "dimensionless"
      },
      {
        "symbol": "i_c",
        "meaning": "Critical angle in air (~24.4 deg)",
        "unit": "deg"
      }
    ],
    "validity": [
      "Clean faceted diamond in air.",
      "If immersed in high-index liquid (e.g. methylene iodide n = 1.74), critical angle increases and brilliance drops dramatically."
    ],
    "examApplication": "Frequently asked in NCERT conceptual MCQs explaining the sparkling brilliance of cut diamonds.",
    "iiserTips": "Brilliance requires BOTH high refractive index (low critical angle) AND proper geometric facet angles to trap rays.",
    "commonTrap": "Attributing diamond brilliance to fluorescence or internal light emission; it is purely multiple TIR of incident ambient light.",
    "crossRefs": [
      "opt-03-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-03-010",
    "chapterId": 23,
    "moduleId": 3,
    "category": "Frustrated TIR",
    "title": "Evanescent Wave and Frustrated Total Internal Reflection (FTIR)",
    "latex": "E(z) = E_0 e^{-\\alpha z}, \\quad \\alpha = \\frac{2\\pi}{\\lambda_0}\\sqrt{n_1^2 \\sin^2 i - n_2^2}",
    "description": "During total internal reflection, an exponentially decaying non-propagating electromagnetic field (evanescent wave) penetrates a fraction of a wavelength into the rarer medium. Bringing a second denser medium within this zone frustrates TIR and transmits light.",
    "variables": [
      {
        "symbol": "E(z)",
        "meaning": "Electric field amplitude at penetration depth z in medium 2",
        "unit": "V/m"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Decay constant of evanescent field",
        "unit": "m^-1"
      },
      {
        "symbol": "\\lambda_0",
        "meaning": "Vacuum wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Wave optics phenomenon underlying optical touchscreens, fingerprint scanners, and quantum barrier tunneling analog.",
      "Energy transmission is zero unless the gap d is comparable to \\lambda (frustration)."
    ],
    "examApplication": "Modern IAT enrichment bridging ray optics to quantum tunneling and FTIR spectroscopy.",
    "iiserTips": "Frustrated TIR is the exact classical optical analog of 1D quantum mechanical alpha particle tunneling through a potential barrier!",
    "commonTrap": "Believing that field amplitude drops discontinuously to zero at the boundary; Maxwell's boundary conditions require continuous evanescent penetration.",
    "crossRefs": [
      "opt-03-001",
      "opt-03-002"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-04-001",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Spherical Refracting Surface",
    "title": "Single Spherical Refracting Surface Equation",
    "latex": "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
    "description": "Fundamental paraxial relation connecting signed object distance u, signed image distance v, surface radius of curvature R, and refractive indices n_1 and n_2 across a single spherical boundary.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "Refractive index of medium containing incident light",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Refractive index of medium containing refracted light",
        "unit": "dimensionless"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance from pole of surface",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance from pole of surface",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Signed radius of curvature of spherical boundary",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial rays (small aperture, rays close to principal axis).",
      "Radius R is positive if centre of curvature C lies to the right (convex to rarer), negative if to the left."
    ],
    "examApplication": "Glass spheres, air bubbles in water, cornea/eye lens refraction, and curved ends of glass rods.",
    "iiserTips": "Mnemonic: (index of image space / v) - (index of object space / u) = (difference of indices / R).",
    "commonTrap": "Inverting n_1 and n_2 on the right-hand side; it must always be (n_{\\text{second}} - n_{\\text{first}}) / R.",
    "crossRefs": [
      "opt-04-002",
      "opt-04-003",
      "opt-04-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-002",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Spherical Refracting Surface",
    "title": "Surface Optical Power and First/Second Foci",
    "latex": "P_s = \\frac{n_2 - n_1}{R}, \\quad f_1 = -\\frac{n_1 R}{n_2 - n_1}, \\quad f_2 = \\frac{n_2 R}{n_2 - n_1}, \\quad \\frac{f_2}{f_1} = -\\frac{n_2}{n_1}",
    "description": "Refracting power P_s and the two unequal conjugate focal lengths of a single spherical surface. The first focal length f_1 is in medium 1; the second focal length f_2 is in medium 2.",
    "variables": [
      {
        "symbol": "P_s",
        "meaning": "Optical power of spherical refracting interface",
        "unit": "m^-1 or D"
      },
      {
        "symbol": "f_1",
        "meaning": "First principal focal length (object space focus, v -> \\infty)",
        "unit": "m"
      },
      {
        "symbol": "f_2",
        "meaning": "Second principal focal length (image space focus, u -> \\infty)",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Signed radius of curvature",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial refraction at a single spherical interface.",
      "Unlike thin lenses in air, the two focal lengths f_1 and f_2 are NOT equal in magnitude because n_1 != n_2."
    ],
    "examApplication": "Frequently asked in eye optics (cornea has power ~43 D) and optical instrumentation tests.",
    "iiserTips": "Notice f_1 + f_2 = R: the distance between the two focal points equals the radius of curvature when signs are handled properly.",
    "commonTrap": "Assuming f_1 = -f_2; focal lengths in different media scale with their respective refractive indices: |f_2/f_1| = n_2/n_1.",
    "crossRefs": [
      "opt-04-001",
      "opt-04-012"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-003",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Spherical Refracting Surface",
    "title": "Transverse Linear Magnification at Spherical Interface",
    "latex": "m = \\frac{h_i}{h_o} = \\frac{n_1 v}{n_2 u}",
    "description": "Ratio of signed image height to object height for paraxial refraction at a single spherical surface, accounting for the different refractive indices of the object and image spaces.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Transverse linear magnification",
        "unit": "dimensionless"
      },
      {
        "symbol": "h_i, h_o",
        "meaning": "Signed heights of image and object",
        "unit": "m"
      },
      {
        "symbol": "n_1, n_2",
        "meaning": "Refractive indices of incidence and transmission media",
        "unit": "dimensionless"
      },
      {
        "symbol": "u, v",
        "meaning": "Signed object and image distances",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for paraxial rays.",
      "Derived using Snell's law in small-angle approximation: n_1 i \\approx n_2 r."
    ],
    "examApplication": "Determining size of images formed by an air bubble inside a paperweight or a glass sphere.",
    "iiserTips": "Notice the factor n_1 / n_2! It is NOT simply v/u; the refractive index ratio multiplies v/u.",
    "commonTrap": "Writing m = v/u without the n_1/n_2 factor; v/u is valid only when n_1 = n_2 (as in a thin lens in air).",
    "crossRefs": [
      "opt-04-001",
      "opt-04-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-004",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Thin Lens Formula",
    "title": "Gaussian Thin Lens Formula",
    "latex": "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}",
    "description": "Fundamental conjugate imaging equation relating signed object distance u, signed image distance v, and signed focal length f for a thin optical lens in air.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Signed focal length (f > 0 for convex/converging, f < 0 for concave/diverging)",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance (u < 0 for real object to the left)",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Signed image distance (v > 0 for real image to the right, v < 0 for virtual)",
        "unit": "m"
      }
    ],
    "validity": [
      "Thin lens approximation: lens thickness t is negligible compared to radii R_1, R_2 and distances u, v.",
      "Paraxial rays under Cartesian sign convention."
    ],
    "examApplication": "The most widely tested equation in geometrical optics across all competitive examinations.",
    "iiserTips": "Lens formula has a MINUS sign: 1/v - 1/u = 1/f. Mirror formula has a PLUS sign: 1/v + 1/u = 1/f.",
    "commonTrap": "Confusing signs: writing 1/v + 1/u = 1/f for a lens or 1/v - 1/u = 1/f for a mirror.",
    "crossRefs": [
      "opt-04-005",
      "opt-04-007",
      "opt-01-004"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-005",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Thin Lens Magnification",
    "title": "Transverse Linear Magnification for Thin Lenses",
    "latex": "m = \\frac{h_i}{h_o} = \\frac{v}{u} = \\frac{f}{f + u} = \\frac{f - v}{f}",
    "description": "Signed ratio of image height to object height for a thin lens, expressed alternatively in terms of (v, u), (f, u), or (f, v). Positive m implies erect; negative m implies inverted.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Signed transverse magnification",
        "unit": "dimensionless"
      },
      {
        "symbol": "h_i, h_o",
        "meaning": "Signed image and object heights",
        "unit": "m"
      },
      {
        "symbol": "v, u",
        "meaning": "Signed image and object distances",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial approximation for objects perpendicular to principal axis.",
      "Real image: v > 0, u < 0 => m = v/u < 0 (always inverted). Virtual image: v < 0, u < 0 => m = v/u > 0 (always erect)."
    ],
    "examApplication": "Instant computation of image nature and orientation without calculating image distance.",
    "iiserTips": "Lens magnification has a POSITIVE sign (m = +v/u), whereas mirror magnification has a NEGATIVE sign (m = -v/u)!",
    "commonTrap": "Using m = -v/u for a lens; never put a minus sign on lens magnification.",
    "crossRefs": [
      "opt-04-004",
      "opt-01-007"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-006",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Thin Lens Formula",
    "title": "Explicit Image Distance for Thin Lens",
    "latex": "v = \\frac{f u}{u + f}",
    "description": "Direct algebraic solution of the thin lens formula for signed image distance v, avoiding algebraic sign and reciprocal arithmetic errors during high-speed exams.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Signed image distance from optical centre",
        "unit": "m"
      },
      {
        "symbol": "u",
        "meaning": "Signed object distance from optical centre",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for finite u != -f.",
      "When u = -f (object at primary focus of convex lens), denominator vanishes and v -> infinity."
    ],
    "examApplication": "Quick computation of image location for optical bench setups and multi-lens alignments.",
    "iiserTips": "Plug in signed values directly: e.g. convex lens (f = +20 cm), real object at u = -30 cm: v = (+20)(-30) / (-30 + 20) = -600 / -10 = +60 cm.",
    "commonTrap": "Writing v = fu/(u - f) which is the mirror formula denominator, not the lens denominator!",
    "crossRefs": [
      "opt-04-004",
      "opt-04-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-007",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Maker's Formula",
    "title": "Lens Maker's Formula in Air",
    "latex": "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    "description": "Relates the focal length f of a thin lens in air to its material refractive index n and the signed radii of curvature R_1 and R_2 of its two spherical surfaces.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Focal length of thin lens in air",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of lens material relative to air",
        "unit": "dimensionless"
      },
      {
        "symbol": "R_1",
        "meaning": "Signed radius of curvature of first refracting surface",
        "unit": "m"
      },
      {
        "symbol": "R_2",
        "meaning": "Signed radius of curvature of second refracting surface",
        "unit": "m"
      }
    ],
    "validity": [
      "Thin lens surrounded by air on both sides (n_medium = 1).",
      "Signs of R_1 and R_2 must follow the direction of incoming light: for standard biconvex, R_1 > 0 and R_2 < 0."
    ],
    "examApplication": "Designing corrective optical lenses and computing focal lengths from physical surface parameters.",
    "iiserTips": "For a standard biconvex lens: 1/R_1 - 1/R_2 = 1/(+R_1) - 1/(-R_2) = 1/R_1 + 1/R_2. The minus signs multiply to PLUS!",
    "commonTrap": "Taking both R_1 and R_2 as positive for a biconvex lens; R_2 has its centre to the left, so R_2 < 0.",
    "crossRefs": [
      "opt-04-008",
      "opt-04-009",
      "opt-04-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-008",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Maker's Formula",
    "title": "General Lens Maker's Formula in Liquid Medium",
    "latex": "\\frac{1}{f_{\\text{med}}} = \\left(\\frac{n_{\\text{lens}}}{n_{\\text{med}}} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = \\frac{f_{\\text{air}}(n_{\\text{lens}} - 1)}{\\frac{n_{\\text{lens}}}{n_{\\text{med}}} - 1}",
    "description": "Focal length f_{\\text{med}} of a thin lens immersed completely in a surrounding medium of refractive index n_{\\text{med}}, showing how focal length changes and can even reverse sign.",
    "variables": [
      {
        "symbol": "f_{\\text{med}}",
        "meaning": "Focal length of lens inside the medium",
        "unit": "m"
      },
      {
        "symbol": "f_{\\text{air}}",
        "meaning": "Focal length of the same lens in air",
        "unit": "m"
      },
      {
        "symbol": "n_{\\text{lens}}",
        "meaning": "Refractive index of lens material",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_{\\text{med}}",
        "meaning": "Refractive index of surrounding medium",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Lens immersed in identical medium on both front and back faces.",
      "If n_{\\text{med}} > n_{\\text{lens}}, the term (n_{\\text{lens}}/n_{\\text{med}} - 1) becomes NEGATIVE: a convex lens becomes diverging!"
    ],
    "examApplication": "High-yield IISER IAT trap: glass lens (n = 1.5) in water (n = 1.33) vs in carbon disulphide (n = 1.63).",
    "iiserTips": "Glass lens (n = 1.5) in water (n = 4/3): f_{\\text{water}} = 4 f_{\\text{air}}. Its focal length quadruples!",
    "commonTrap": "Assuming a convex lens is always converging; if placed in a medium with n_{\\text{med}} > n_{\\text{lens}}, it behaves as a diverging lens.",
    "crossRefs": [
      "opt-04-007",
      "opt-04-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-009",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Geometries",
    "title": "Focal Length of Equiconvex and Equiconcave Lenses",
    "latex": "f_{\\text{equiconvex}} = \\frac{R}{2(n - 1)}, \\quad f_{\\text{equiconcave}} = -\\frac{R}{2(n - 1)}",
    "description": "Specialized lens maker solutions for symmetric lenses having equal radii of curvature |R_1| = |R_2| = R.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Common radius of curvature magnitude of both surfaces",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of lens material",
        "unit": "dimensionless"
      },
      {
        "symbol": "f",
        "meaning": "Focal length in air",
        "unit": "m"
      }
    ],
    "validity": [
      "Surfaces have equal radii magnitude.",
      "For glass (n = 1.5): 2(n - 1) = 2(0.5) = 1, so f = R for a symmetric biconvex glass lens!"
    ],
    "examApplication": "Instant evaluation of biconvex glass lens problems in IAT.",
    "iiserTips": "Remember this magic number: for crown glass (n = 1.5), equiconvex lens has f = R.",
    "commonTrap": "Writing f = R / (n - 1); the factor of 2 in the denominator arises from the two equal curved surfaces.",
    "crossRefs": [
      "opt-04-007",
      "opt-04-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-010",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Geometries",
    "title": "Focal Length of Plano-Convex and Plano-Concave Lenses",
    "latex": "f_{\\text{plano-convex}} = \\frac{R}{n - 1}, \\quad f_{\\text{plano-concave}} = -\\frac{R}{n - 1}",
    "description": "Focal length for lenses having one flat plane surface (R_2 = \\infty => 1/R_2 = 0) and one spherical surface of radius R.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Radius of curvature of the curved surface",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of lens material",
        "unit": "dimensionless"
      },
      {
        "symbol": "f",
        "meaning": "Focal length in air",
        "unit": "m"
      }
    ],
    "validity": [
      "Thin lens with one planar face (R = \\infty).",
      "Focal length is exactly DOUBLE that of an equiconvex lens of the same radius R and index n."
    ],
    "examApplication": "Cutting an equiconvex lens along its vertical plane yields two plano-convex lenses of focal length 2f.",
    "iiserTips": "For crown glass (n = 1.5): f_{\\text{plano-convex}} = R / 0.5 = 2R.",
    "commonTrap": "Thinking that reversing the orientation of a plano-convex lens changes its focal length; in air, f is identical from either side.",
    "crossRefs": [
      "opt-04-007",
      "opt-04-009",
      "opt-04-016"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-011",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Power",
    "title": "Optical Power of a Lens",
    "latex": "P = \\frac{1}{f} \\quad (f \\text{ in metres}) \\implies P = \\frac{100}{f \\text{ (in cm)}}",
    "description": "Measure of the degree of convergence or divergence of light rays produced by a lens, defined as the reciprocal of focal length in metres. Converging lenses have positive power; diverging lenses have negative power.",
    "variables": [
      {
        "symbol": "P",
        "meaning": "Optical power of the lens",
        "unit": "Dioptre (D) or m^-1"
      },
      {
        "symbol": "f",
        "meaning": "Signed focal length of the lens",
        "unit": "m"
      }
    ],
    "validity": [
      "Focal length f must strictly be in metres to obtain power in Dioptres (1 D = 1 m^-1).",
      "P > 0 for convex/converging lens; P < 0 for concave/diverging lens."
    ],
    "examApplication": "Prescription of spectacles (myopia uses concave P < 0; hypermetropia uses convex P > 0).",
    "iiserTips": "A lens of f = +25 cm has P = 100/25 = +4.0 D. A lens of f = -50 cm has P = 100/(-50) = -2.0 D.",
    "commonTrap": "Forgetting to convert focal length from centimetres to metres before computing P = 1/f.",
    "crossRefs": [
      "opt-04-004",
      "opt-04-012"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-012",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Combinations",
    "title": "Equivalent Power and Focal Length of Thin Lenses in Contact",
    "latex": "P_{\\text{eq}} = P_1 + P_2 + \\cdots + P_k, \\quad \\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\cdots + \\frac{1}{f_k}",
    "description": "Total optical power and equivalent focal length for a coaxial combination of thin lenses placed in direct contact in the same surrounding medium.",
    "variables": [
      {
        "symbol": "P_{\\text{eq}}",
        "meaning": "Equivalent power of the lens combination",
        "unit": "Dioptre (D)"
      },
      {
        "symbol": "f_{\\text{eq}}",
        "meaning": "Equivalent focal length of the combination",
        "unit": "m"
      },
      {
        "symbol": "P_i, f_i",
        "meaning": "Powers and focal lengths of individual constituent lenses",
        "unit": "D and m"
      }
    ],
    "validity": [
      "Thin lenses placed in direct contact (separation d = 0).",
      "All powers must carry their correct algebraic signs (positive for convex, negative for concave)."
    ],
    "examApplication": "Standard problem: convex lens (+5 D) in contact with concave lens (-2 D) yields P_eq = +3 D (f_eq = +33.3 cm).",
    "iiserTips": "Net transverse magnification of thin lenses in contact: m_{\\text{total}} = m_1 \\times m_2.",
    "commonTrap": "Adding focal lengths directly (f_eq != f_1 + f_2); it is POWERS that add directly, not focal lengths!",
    "crossRefs": [
      "opt-04-011",
      "opt-04-013"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-013",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Lens Combinations",
    "title": "Equivalent Power of Two Thin Lenses Separated by Distance d",
    "latex": "P_{\\text{eq}} = P_1 + P_2 - d P_1 P_2 \\implies \\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}",
    "description": "General formula for the equivalent focal length and power of two thin coaxial lenses separated by a finite axial distance d in air.",
    "variables": [
      {
        "symbol": "P_{\\text{eq}}",
        "meaning": "Equivalent power of separated system",
        "unit": "Dioptre (D)"
      },
      {
        "symbol": "f_{\\text{eq}}",
        "meaning": "Equivalent focal length",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Axial separation distance between the two lenses",
        "unit": "m"
      }
    ],
    "validity": [
      "Applies to paraxial rays entering parallel to the axis.",
      "Distance d must be in metres when using powers in Dioptres."
    ],
    "examApplication": "Optical eyepieces (Ramsden and Huygens eyepieces) and compound camera lenses in IAT.",
    "iiserTips": "When d = f_1 + f_2, 1/f_eq = 0 => P_eq = 0: the system becomes afocal (telescopic beam expander)!",
    "commonTrap": "Forgetting the minus sign on the separation coupling term: it is - d P_1 P_2.",
    "crossRefs": [
      "opt-04-012",
      "opt-06-012"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-014",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Newton's Formula",
    "title": "Newton's Conjugate Relation for Thin Lenses",
    "latex": "x_1 x_2 = f^2",
    "description": "Conjugate imaging relation for a thin lens where object distance x_1 is measured from the primary focal point F_1 and image distance x_2 is measured from the secondary focal point F_2.",
    "variables": [
      {
        "symbol": "x_1",
        "meaning": "Distance of object from first focal point F_1 (x_1 = -u - f)",
        "unit": "m"
      },
      {
        "symbol": "x_2",
        "meaning": "Distance of image from second focal point F_2 (x_2 = v - f)",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length of the lens",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for thin lenses in the paraxial regime.",
      "Magnification magnitude: |m| = |f / x_1| = |x_2 / f|."
    ],
    "examApplication": "High-speed shortcut in competitive exam numericals where distances from foci are given directly.",
    "iiserTips": "Notice the identical algebraic form to Newton's mirror formula x_1 x_2 = f^2!",
    "commonTrap": "Measuring x_1 and x_2 from the optical centre O instead of from the respective focal points.",
    "crossRefs": [
      "opt-01-010",
      "opt-04-004"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-04-015",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Displacement Method",
    "title": "Bessel's Lens Displacement Method",
    "latex": "f = \\frac{D^2 - d^2}{4D}, \\quad h_o = \\sqrt{h_1 h_2}, \\quad D \\ge 4f",
    "description": "Experimental method for determining the focal length f of a convex lens by displacing it between two conjugate positions separated by distance d that produce sharp images on a fixed screen separated by D >= 4f.",
    "variables": [
      {
        "symbol": "D",
        "meaning": "Fixed distance between object pin and screen",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Displacement distance between the two conjugate lens positions",
        "unit": "m"
      },
      {
        "symbol": "h_1, h_2",
        "meaning": "Heights of images in the two conjugate positions (magnified and diminished)",
        "unit": "m"
      },
      {
        "symbol": "h_o",
        "meaning": "Actual height of the object",
        "unit": "m"
      }
    ],
    "validity": [
      "Requires D >= 4f for real images to exist on the screen.",
      "When D = 4f, d = 0 (only one position exists, at u = -2f, v = +2f)."
    ],
    "examApplication": "Standard Class 12 CBSE physics laboratory experiment tested frequently in IISER IAT and JEE.",
    "iiserTips": "Magnification relation: m_1 = (D + d)/(D - d), m_2 = (D - d)/(D + d) => m_1 m_2 = 1. Therefore h_o = \\sqrt{h_1 h_2}!",
    "commonTrap": "Attempting the displacement method with D < 4f; no real image can be formed on the screen.",
    "crossRefs": [
      "opt-04-004",
      "opt-04-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-016",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Cutting Lenses",
    "title": "Cutting Lenses: Transverse vs Longitudinal Cleavage",
    "latex": "\\text{Vertical cut: } f' = 2f, \\, P' = P/2, \\, I' = I \\qquad \\text{Horizontal cut: } f' = f, \\, P' = P, \\, I' = I/2",
    "description": "Cutting an equiconvex lens along its vertical diameter yields two plano-convex lenses with doubled focal length (halved power) and full brightness. Cutting along the horizontal principal axis preserves focal length but halves image intensity.",
    "variables": [
      {
        "symbol": "f'",
        "meaning": "New focal length of each half",
        "unit": "m"
      },
      {
        "symbol": "P'",
        "meaning": "New optical power of each half",
        "unit": "D"
      },
      {
        "symbol": "I'",
        "meaning": "Intensity of the image formed by each half",
        "unit": "W/m^2"
      }
    ],
    "validity": [
      "Thin lens cut symmetrically.",
      "Even half a lens forms a COMPLETE image of the object, only with reduced brightness proportional to aperture area."
    ],
    "examApplication": "Top conceptual trap in IISER IAT: does covering or cutting half a lens cut the image in half? No, it cuts the INTENSITY in half!",
    "iiserTips": "Image completeness depends on ray coverage, not lens area; each point of a lens receives rays from every point of the object.",
    "commonTrap": "Thinking that blocking half a lens makes half the image disappear; the entire image is still formed, but with 50% brightness.",
    "crossRefs": [
      "opt-04-010",
      "opt-04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-017",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Silvered Lenses",
    "title": "Silvering of Lenses (Equivalent Curved Mirror)",
    "latex": "P_{\\text{eq}} = 2 P_L + P_M = \\frac{2}{f_L} - \\frac{1}{f_M} = -\\frac{1}{F_{\\text{eq}}}",
    "description": "When one surface of a thin lens is silvered, light refracts through the lens, reflects from the silvered surface, and refracts back through the lens, acting as an equivalent curved mirror with total power P_eq = 2P_L + P_M.",
    "variables": [
      {
        "symbol": "P_{\\text{eq}}",
        "meaning": "Total power of the silvered lens system",
        "unit": "Dioptre (D)"
      },
      {
        "symbol": "P_L",
        "meaning": "Power of the lens (1 / f_L)",
        "unit": "D"
      },
      {
        "symbol": "P_M",
        "meaning": "Power of the reflecting mirror surface (-1 / f_M = 2 / R)",
        "unit": "D"
      },
      {
        "symbol": "F_{\\text{eq}}",
        "meaning": "Equivalent focal length of the mirror system (-1 / P_eq)",
        "unit": "m"
      }
    ],
    "validity": [
      "The system acts as an EQUIVALENT MIRROR (light is reflected back, not transmitted).",
      "Mirror power convention: P_M = -1/f_M = +2/R (for concave reflecting back, R > 0 from inside)."
    ],
    "examApplication": "Advanced problem type in IAT and JEE: plano-convex lens silvered on curved vs flat surface.",
    "iiserTips": "If the plane surface of a plano-convex glass lens (f = 20 cm) is silvered: P_M = 0 (flat mirror), so P_eq = 2P_L = 2/0.2 = +10 D => F_eq = -1/10 = -10 cm (concave mirror behavior)!",
    "commonTrap": "Using mirror formula with positive sign for power; mirror power is P_M = -1/f_M.",
    "crossRefs": [
      "opt-01-004",
      "opt-04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-018",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Achromatic Doublet",
    "title": "Achromatic Doublet Condition for Lenses in Contact",
    "latex": "\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies \\frac{f_1}{f_2} = -\\frac{\\omega_1}{\\omega_2}",
    "description": "Condition for two thin lenses in contact made of different glasses with dispersive powers \\omega_1 and \\omega_2 to have an equivalent focal length that is independent of wavelength, eliminating chromatic aberration.",
    "variables": [
      {
        "symbol": "\\omega_1, \\omega_2",
        "meaning": "Dispersive powers of the two glass types (crown and flint)",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_1, f_2",
        "meaning": "Focal lengths of the two lenses for mean yellow light",
        "unit": "m"
      }
    ],
    "validity": [
      "Thin lenses in contact.",
      "Since \\omega_1, \\omega_2 > 0 always, f_1 and f_2 MUST have opposite signs: one lens must be convex and the other concave."
    ],
    "examApplication": "High-yield conceptual question in optics: can an achromatic doublet be made of the same glass? No!",
    "iiserTips": "To make an achromatic converging combination (f_eq > 0): |f_1| < |f_2|, which requires \\omega_1 < \\omega_2. The convex lens must be made of lower-dispersion glass (crown glass)!",
    "commonTrap": "Attempting to create an achromatic doublet using two lenses of identical material (\\omega_1 = \\omega_2); this would require f_1 = -f_2, yielding P_eq = 0 (a flat glass plate).",
    "crossRefs": [
      "opt-04-012",
      "opt-05-011"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-019",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Image Velocity",
    "title": "Image Velocity for Moving Object in Thin Lens",
    "latex": "v_{\\text{img}} = +m^2 v_{\\text{obj}} = +\\left(\\frac{v}{u}\\right)^2 \\frac{du}{dt}",
    "description": "Relates the instantaneous axial velocity of an image to the axial velocity of an object moving along the principal axis of a thin lens by differentiating the thin lens formula with respect to time.",
    "variables": [
      {
        "symbol": "v_{\\text{img}}",
        "meaning": "Velocity of image along principal axis (dv/dt)",
        "unit": "m/s"
      },
      {
        "symbol": "v_{\\text{obj}}",
        "meaning": "Velocity of object along principal axis (du/dt)",
        "unit": "m/s"
      },
      {
        "symbol": "m",
        "meaning": "Instantaneous transverse magnification (v/u)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Purely axial motion along the principal axis.",
      "Notice the PLUS sign (+m^2) for a lens, in contrast to the MINUS sign (-m^2) for a mirror!"
    ],
    "examApplication": "Kinematics-optics hybrid questions frequently tested in advanced exams.",
    "iiserTips": "For a lens: if object moves to the right (+du/dt), image ALSO moves to the right (+dv/dt). For a mirror, image moves in the opposite direction.",
    "commonTrap": "Using -m^2 for lens image velocity; the minus sign belongs to the mirror, whereas the lens has +m^2.",
    "crossRefs": [
      "opt-01-012",
      "opt-04-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-04-020",
    "chapterId": 23,
    "moduleId": 4,
    "category": "Convex Lens Cases",
    "title": "Convex Lens Image Formation Regimes",
    "latex": "u \\in (-\\infty, -2f) \\to (f, 2f); \\quad u = -2f \\to 2f; \\quad u \\in (-2f, -f) \\to (2f, \\infty); \\quad u \\in (-f, 0) \\to \\text{virtual enlarged}",
    "description": "Comprehensive summary of image position, nature, and magnification across all object domains for a converging convex lens in air.",
    "variables": [
      {
        "symbol": "u",
        "meaning": "Object distance from optical centre",
        "unit": "m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length (f > 0)",
        "unit": "m"
      }
    ],
    "validity": [
      "Convex lens in rarer surrounding medium.",
      "Real images form on opposite side (v > 0); virtual image forms on same side (v < 0) when object is inside focus."
    ],
    "examApplication": "Foundational across all lens problems; basis for cameras, projectors, magnifying glasses, and microscopes.",
    "iiserTips": "When object is at focus (u = -f), image is at infinity (emergent rays parallel). When object is inside focus (u > -f), lens acts as a magnifying glass (simple microscope)!",
    "commonTrap": "Assuming convex lens always forms real images; inside focus it forms virtual erect magnified images.",
    "crossRefs": [
      "opt-04-004",
      "opt-04-005",
      "opt-06-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-001",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Prism Geometry",
    "title": "Internal Refraction Geometry of a Prism",
    "latex": "r_1 + r_2 = A",
    "description": "Fundamental geometric relation connecting the angle of refraction r_1 at the first face, the angle of incidence r_2 at the second face, and the prism refracting angle (apex angle) A.",
    "variables": [
      {
        "symbol": "A",
        "meaning": "Angle of the prism (refracting apex angle)",
        "unit": "rad or deg"
      },
      {
        "symbol": "r_1",
        "meaning": "Angle of refraction at the first entering surface",
        "unit": "rad or deg"
      },
      {
        "symbol": "r_2",
        "meaning": "Angle of incidence at the second exiting surface",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid for any triangular prism regardless of incidence angle or refractive index.",
      "Derived from the quadrilateral formed by normals and apex: internal quadrilateral opposite angles sum to 180 deg."
    ],
    "examApplication": "Used in all prism ray tracing problems to find the angle of incidence at the second face: r_2 = A - r_1.",
    "iiserTips": "If light enters normally at the first face (i = 0), then r_1 = 0, so r_2 = A! This is a very common exam shortcut.",
    "commonTrap": "Confusing apex angle A with base angles; A is the angle between the two REFRACTING faces.",
    "crossRefs": [
      "opt-05-002",
      "opt-05-003"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-002",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Prism Deviation",
    "title": "Total Angle of Deviation for a Prism",
    "latex": "\\delta = i + e - A",
    "description": "Total angular deviation \\delta by which a light ray is deflected from its original path upon passing through a prism with apex angle A, entering at incidence angle i and emerging at angle e.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Net angle of deviation",
        "unit": "rad or deg"
      },
      {
        "symbol": "i",
        "meaning": "Angle of incidence at first face",
        "unit": "rad or deg"
      },
      {
        "symbol": "e",
        "meaning": "Angle of emergence at second face",
        "unit": "rad or deg"
      },
      {
        "symbol": "A",
        "meaning": "Refracting angle of the prism",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Universal relation valid for all triangular prisms and ray paths with a transmitted emergent ray.",
      "Both i and e are measured with respect to the outer normals at their respective faces."
    ],
    "examApplication": "Calculating deviation in spectrometers, prism binoculars, and dispersion experiments.",
    "iiserTips": "By principle of reversibility: if a ray enters at angle e, it emerges at angle i with the EXACT same deviation \\delta. Thus, for any deviation \\delta > \\delta_m, there are two conjugate incidence angles!",
    "commonTrap": "Writing \\delta = i + e + A or i - e + A; the prism angle A is SUBTRACTED.",
    "crossRefs": [
      "opt-05-001",
      "opt-05-003",
      "opt-05-004"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-003",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Minimum Deviation",
    "title": "Symmetry Conditions at Minimum Deviation",
    "latex": "i = e, \\quad r_1 = r_2 = \\frac{A}{2}, \\quad \\delta_m = 2i_m - A",
    "description": "At the condition of minimum deviation \\delta_m, the ray passes symmetrically through the prism: the refracted ray inside the prism travels parallel to the base (for an isosceles/equilateral prism), angle of incidence equals angle of emergence, and both internal angles equal A/2.",
    "variables": [
      {
        "symbol": "\\delta_m",
        "meaning": "Minimum angle of deviation",
        "unit": "rad or deg"
      },
      {
        "symbol": "i_m",
        "meaning": "Angle of incidence at minimum deviation (i_m = (A + \\delta_m)/2)",
        "unit": "rad or deg"
      },
      {
        "symbol": "A",
        "meaning": "Prism angle",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Prism in a symmetric surrounding medium (same index on both sides).",
      "There is only ONE unique angle of incidence i_m that yields minimum deviation."
    ],
    "examApplication": "Core concept for spectrometer calibration and determining refractive indices of optical glasses.",
    "iiserTips": "Inside an equilateral prism (A = 60 deg) at minimum deviation, r_1 = r_2 = 30 deg always!",
    "commonTrap": "Assuming the internal ray is parallel to the base for asymmetric scalene prisms; it is parallel to the base only if the prism is isosceles with refracting faces of equal length.",
    "crossRefs": [
      "opt-05-002",
      "opt-05-004"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-004",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Prism Formula",
    "title": "Prism Formula for Refractive Index",
    "latex": "n_{\\text{rel}} = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}",
    "description": "Famous prism equation relating the relative refractive index n_{\\text{rel}} = n_{\\text{prism}}/n_{\\text{med}} to the prism apex angle A and the experimentally measured minimum deviation angle \\delta_m.",
    "variables": [
      {
        "symbol": "n_{\\text{rel}}",
        "meaning": "Refractive index of prism material relative to surrounding medium",
        "unit": "dimensionless"
      },
      {
        "symbol": "A",
        "meaning": "Apex angle of the prism",
        "unit": "rad or deg"
      },
      {
        "symbol": "\\delta_m",
        "meaning": "Minimum deviation angle",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Rigorous, exact equation (not an approximation!). Holds for large prism angles A.",
      "Requires prism to be set in minimum deviation position."
    ],
    "examApplication": "Standard laboratory and theory question for measuring refractive index of glass and liquids using hollow prisms.",
    "iiserTips": "If \\delta_m = A: n = \\sin(A) / \\sin(A/2) = 2 \\sin(A/2)\\cos(A/2) / \\sin(A/2) = 2 \\cos(A/2). If A = 60 deg and \\delta_m = 60 deg, n = 2 \\cos(30 deg) = \\sqrt{3} \\approx 1.732!",
    "commonTrap": "Cancelling out the sine functions: sin((A+\\delta_m)/2) / sin(A/2) is NOT (A+\\delta_m)/A! That approximation is valid only for thin prisms.",
    "crossRefs": [
      "opt-05-003",
      "opt-05-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-005",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Thin Prism",
    "title": "Deviation by a Small-Angle (Thin) Prism",
    "latex": "\\delta \\approx (n_{\\text{rel}} - 1)A",
    "description": "Small-angle approximation for the deviation produced by a thin prism (apex angle A <= 10 deg) at near-normal incidence, showing that deviation is nearly independent of the incidence angle.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Angular deviation of thin prism",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_{\\text{rel}}",
        "meaning": "Relative refractive index",
        "unit": "dimensionless"
      },
      {
        "symbol": "A",
        "meaning": "Small prism angle (A <= 10 deg)",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid for small prism angle A and small angle of incidence i.",
      "Angles must be in consistent units (both in degrees or both in radians)."
    ],
    "examApplication": "Used in ophthalmology prism dioptres, achromatic combinations, and thin wedge optics.",
    "iiserTips": "Notice that for a thin glass prism (n = 1.5, A = 6 deg): \\delta = (1.5 - 1)(6 deg) = 3 deg. Exactly half the prism angle!",
    "commonTrap": "Applying \\delta = (n - 1)A to a 60 deg equilateral prism; 60 deg is NOT a small angle, and using this gives \\delta = (0.5)(60) = 30 deg, whereas actual \\delta_m ~ 37.2 deg!",
    "crossRefs": [
      "opt-05-004",
      "opt-05-008",
      "opt-05-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-006",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Critical Geometry",
    "title": "Condition for No Emergence from a Prism (Total TIR)",
    "latex": "A > 2 i_c \\implies \\text{No ray can emerge from second face for any incidence angle } i",
    "description": "If the prism refracting angle A strictly exceeds twice the critical angle i_c of the material, any ray entering the first face will undergo total internal reflection at the second face, regardless of the angle of incidence.",
    "variables": [
      {
        "symbol": "A",
        "meaning": "Prism refracting angle",
        "unit": "deg"
      },
      {
        "symbol": "i_c",
        "meaning": "Critical angle of prism in the medium (\\arcsin(1/n))",
        "unit": "deg"
      }
    ],
    "validity": [
      "Universal upper bound on prism angle for transmission.",
      "For glass (n = 1.5, i_c = 41.8 deg): 2 i_c = 83.6 deg. A glass prism with A > 83.6 deg transmits no light!"
    ],
    "examApplication": "High-concept question in IISER IAT determining the maximum prism angle that permits emergent light.",
    "iiserTips": "Maximum r_1 is i_c (when i = 90 deg). Then minimum r_2 is A - i_c. If A - i_c > i_c, then r_2 > i_c for ALL rays!",
    "commonTrap": "Assuming that increasing the incidence angle to 90 deg can always force an emergent ray; if A > 2 i_c, even grazing rays cannot emerge.",
    "crossRefs": [
      "opt-03-001",
      "opt-05-001"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-007",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Maximum Deviation",
    "title": "Maximum Deviation for a Prism (Grazing Incidence/Emergence)",
    "latex": "\\delta_{\\text{max}} = 90^\\circ + e - A \\quad (\\text{when } i = 90^\\circ)",
    "description": "Maximum angular deviation occurs at the extreme boundary of transmission when the ray enters at grazing incidence (i = 90 deg) or exits at grazing emergence (e = 90 deg).",
    "variables": [
      {
        "symbol": "\\delta_{\\text{max}}",
        "meaning": "Maximum angle of deviation",
        "unit": "deg"
      },
      {
        "symbol": "e",
        "meaning": "Angle of emergence corresponding to i = 90 deg",
        "unit": "deg"
      },
      {
        "symbol": "A",
        "meaning": "Prism angle",
        "unit": "deg"
      }
    ],
    "validity": [
      "Valid for prisms that transmit at grazing angles (A < i_c + \\arcsin(1/n)).",
      "At i = 90 deg, r_1 = i_c, so r_2 = A - i_c, and \\sin e = n \\sin(A - i_c)."
    ],
    "examApplication": "Determining the total range of deviation [\\delta_m, \\delta_{\\text{max}}] on a spectrometer.",
    "iiserTips": "The deviation-versus-incidence curve \\delta(i) is asymmetric: deviation rises much more steeply as i decreases below i_m than as i increases above i_m.",
    "commonTrap": "Assuming maximum deviation occurs at normal incidence (i = 0); it occurs at grazing incidence (i = 90 deg).",
    "crossRefs": [
      "opt-05-002",
      "opt-05-003"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-05-008",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Dispersion",
    "title": "Angular Dispersion of a Thin Prism",
    "latex": "\\theta = \\delta_v - \\delta_r = (n_v - n_r)A",
    "description": "Angular separation \\theta between the extreme violet and red rays emerging from a thin prism due to wavelength-dependent refractive indices n_v and n_r.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "Angular dispersion between violet and red rays",
        "unit": "rad or deg"
      },
      {
        "symbol": "\\delta_v, \\delta_r",
        "meaning": "Deviations of violet and red rays",
        "unit": "rad or deg"
      },
      {
        "symbol": "n_v, n_r",
        "meaning": "Refractive indices for violet and red light",
        "unit": "dimensionless"
      },
      {
        "symbol": "A",
        "meaning": "Prism apex angle",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Thin prism approximation (A <= 10 deg).",
      "Since n_v > n_r in normal dispersion, \\delta_v > \\delta_r: violet is deviated most, red is deviated least."
    ],
    "examApplication": "Designing spectrographs and calculating spectral spread of white light beams.",
    "iiserTips": "Angular dispersion depends on BOTH the material difference (n_v - n_r) and the geometry (apex angle A).",
    "commonTrap": "Thinking red deviates more because of longer wavelength; longer wavelength has LOWER index, so red deviates LEAST.",
    "crossRefs": [
      "opt-02-012",
      "opt-05-005",
      "opt-05-009"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-009",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Dispersion",
    "title": "Dispersive Power of Prism Material",
    "latex": "\\omega = \\frac{\\theta}{\\delta_y} = \\frac{\\delta_v - \\delta_r}{\\delta_y} = \\frac{n_v - n_r}{n_y - 1}",
    "description": "Dimensionless intrinsic material property measuring the ratio of angular dispersion to mean deviation for a prism made of that material. Yellow light is conventionally taken as the mean wavelength.",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Dispersive power of the material",
        "unit": "dimensionless"
      },
      {
        "symbol": "n_v, n_r, n_y",
        "meaning": "Refractive indices for violet, red, and mean yellow light",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\delta_y",
        "meaning": "Mean deviation produced by the prism: \\delta_y = (n_y - 1)A",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Depends ONLY on the material of the prism, NOT on the apex angle A or shape of the prism!",
      "n_y can be approximated as the arithmetic mean (n_v + n_r)/2 if not specified."
    ],
    "examApplication": "Comparison of crown glass (\\omega ~ 0.016, low dispersion) vs flint glass (\\omega ~ 0.033, high dispersion).",
    "iiserTips": "Dispersive power is an INTENSIVE material property: cutting a prism in half does NOT change its dispersive power \\omega!",
    "commonTrap": "Assuming \\omega depends on apex angle A; A cancels out completely in \\theta / \\delta_y.",
    "crossRefs": [
      "opt-05-005",
      "opt-05-008",
      "opt-04-018"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-010",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Prism Combinations",
    "title": "Dispersion without Deviation (Direct-Vision Prism)",
    "latex": "\\delta_{\\text{net}} = 0 \\implies (n_y - 1)A + (n'_y - 1)A' = 0 \\implies A' = -\\left(\\frac{n_y - 1}{n'_y - 1}\\right)A",
    "description": "Combination of two thin prisms of crown and flint glass placed in opposition such that net angular deviation of mean yellow ray is zero, producing pure spectral dispersion along the original beam direction.",
    "variables": [
      {
        "symbol": "A, A'",
        "meaning": "Apex angles of the two prisms in opposite orientation",
        "unit": "deg"
      },
      {
        "symbol": "n_y, n'_y",
        "meaning": "Mean refractive indices of crown and flint glasses",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\theta_{\\text{net}}",
        "meaning": "Net angular dispersion = (n_v - n_r)A + (n'_v - n'_r)A' != 0",
        "unit": "deg"
      }
    ],
    "validity": [
      "Thin prisms placed base-to-apex in contact.",
      "Requires different glass materials with different dispersive powers."
    ],
    "examApplication": "Used in direct-vision handheld spectroscopes and pocket spectral analyzers.",
    "iiserTips": "Net dispersion is \\theta_{\\text{net}} = \\delta_y (\\omega - \\omega'). Since \\omega != \\omega', dispersion survives while deviation cancels!",
    "commonTrap": "Using identical glass for both prisms; if n = n', A' = -A cancels both deviation AND dispersion completely.",
    "crossRefs": [
      "opt-05-005",
      "opt-05-009",
      "opt-05-011"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-011",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Prism Combinations",
    "title": "Deviation without Dispersion (Achromatic Prism)",
    "latex": "\\theta_{\\text{net}} = 0 \\implies (n_v - n_r)A + (n'_v - n'_r)A' = 0 \\implies A' = -\\left(\\frac{n_v - n_r}{n'_v - n'_r}\\right)A = -\\left(\\frac{\\omega \\delta_y}{\\omega' \\delta'_y}\\right)",
    "description": "Combination of two thin prisms placed in opposition such that the net angular dispersion between red and violet is zero, deflecting the white beam without creating colored rainbow fringes.",
    "variables": [
      {
        "symbol": "A, A'",
        "meaning": "Apex angles of the two constituent prisms",
        "unit": "deg"
      },
      {
        "symbol": "\\delta_{\\text{net}}",
        "meaning": "Net deviation = \\delta_y + \\delta'_y = (n_y - 1)A + (n'_y - 1)A' != 0",
        "unit": "deg"
      },
      {
        "symbol": "\\omega, \\omega'",
        "meaning": "Dispersive powers of the two prism materials",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Thin prisms with opposing apex angles.",
      "Net mean deviation survives: \\delta_{\\text{net}} = \\delta_y (1 - \\omega / \\omega')."
    ],
    "examApplication": "Key principle behind achromatic prisms in periscopes, binocular prisms, and rangefinders.",
    "iiserTips": "Notice the duality: Deviation without dispersion cancels \\theta; Dispersion without deviation cancels \\delta.",
    "commonTrap": "Confusing the condition for achromatic prisms with achromatic lenses; for lenses it is \\omega_1/f_1 + \\omega_2/f_2 = 0.",
    "crossRefs": [
      "opt-04-018",
      "opt-05-009",
      "opt-05-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-05-012",
    "chapterId": 23,
    "moduleId": 5,
    "category": "Rainbow Physics",
    "title": "Primary and Secondary Rainbow Geometry",
    "latex": "\\theta_{\\text{primary}} \\approx 42^\\circ \\text{ (1 internal reflection)}, \\quad \\theta_{\\text{secondary}} \\approx 50^\\circ - 53^\\circ \\text{ (2 internal reflections)}",
    "description": "Rainbows are produced by dispersion, refraction, and internal reflection within spherical water raindrops. The primary rainbow has red on top (42 deg) and violet inside (40 deg); the secondary rainbow has reversed colors with violet outside.",
    "variables": [
      {
        "symbol": "\\theta_{\\text{primary}}",
        "meaning": "Viewing angle of primary rainbow relative to antisolar point (~42 deg red, 40 deg violet)",
        "unit": "deg"
      },
      {
        "symbol": "\\theta_{\\text{secondary}}",
        "meaning": "Viewing angle of secondary rainbow (~50 deg red, 53 deg violet)",
        "unit": "deg"
      }
    ],
    "validity": [
      "Observer must stand with their back to the sun.",
      "Secondary rainbow is fainter due to two internal reflections losing intensity and has inverted color order."
    ],
    "examApplication": "Standard NCERT conceptual question tested directly in IISER IAT on internal reflection vs total internal reflection.",
    "iiserTips": "The internal reflection inside raindrops is PARTIAL internal reflection (Fresnel reflection), NOT total internal reflection, because light strikes at ~40 deg < i_c (48.6 deg)!",
    "commonTrap": "Calling the reflection inside raindrops 'total internal reflection'; it is an ordinary partial reflection, which is why rainbows are faint.",
    "crossRefs": [
      "opt-02-012",
      "opt-03-001"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-06-001",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Visual Angle",
    "title": "Visual Angle and Angular Magnifying Power Definition",
    "latex": "M = \\frac{\\beta}{\\alpha} = \\frac{\\text{Angle subtended by image at eye through instrument}}{\\text{Angle subtended by object at unaided eye at distance } D}",
    "description": "Definition of angular magnifying power M for an optical instrument, comparing the angle beta subtended by the final image at the eye to the reference angle alpha subtended by the unaided object at the near point D = 25 cm.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Angular magnifying power",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\beta",
        "meaning": "Visual angle subtended by the image formed by the instrument",
        "unit": "rad"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Visual angle subtended by object viewed directly at near point D",
        "unit": "rad"
      },
      {
        "symbol": "D",
        "meaning": "Least distance of distinct vision (standard 25 cm = 0.25 m)",
        "unit": "m"
      }
    ],
    "validity": [
      "Applies to microscopes; for telescopes, alpha is the visual angle subtended by the distant object directly.",
      "Visual angle determines perceived size on retina, independent of physical linear dimension."
    ],
    "examApplication": "Fundamental conceptual distinction between transverse linear magnification m = h_i/h_o and angular magnification M = \\beta/\\alpha.",
    "iiserTips": "An optical instrument increases VISUAL ANGLE \\beta, creating a larger image on the retinal photoreceptors.",
    "commonTrap": "Confusing linear magnification m = v/u with angular magnifying power M = \\beta/\\alpha; they are completely different quantities.",
    "crossRefs": [
      "opt-06-002",
      "opt-06-004",
      "opt-06-008"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-002",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Simple Microscope",
    "title": "Simple Microscope (Magnifying Glass) \u2014 Normal Adjustment",
    "latex": "M_\\infty = \\frac{D}{f}",
    "description": "Magnifying power of a simple microscope (single converging lens) when the object is placed at the principal focus (u = -f) so the final virtual image forms at infinity, allowing relaxed-eye viewing without ocular accommodation.",
    "variables": [
      {
        "symbol": "M_\\infty",
        "meaning": "Angular magnifying power for image at infinity (relaxed eye)",
        "unit": "dimensionless"
      },
      {
        "symbol": "D",
        "meaning": "Least distance of distinct vision (25 cm)",
        "unit": "cm or m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length of the convex lens",
        "unit": "cm or m"
      }
    ],
    "validity": [
      "Convex lens used with eye close to the lens.",
      "Object placed exactly at focus F; eye muscles completely relaxed."
    ],
    "examApplication": "Standard numericals calculating magnification of watchmaker's loupes and reading glasses.",
    "iiserTips": "If f = 5 cm and D = 25 cm: M_\\infty = 25/5 = 5x magnification.",
    "commonTrap": "Using M = 1 + D/f for relaxed eye; 1 + D/f is for near point viewing, NOT infinity!",
    "crossRefs": [
      "opt-06-001",
      "opt-06-003"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-003",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Simple Microscope",
    "title": "Simple Microscope \u2014 Near Point (Strained Eye) Adjustment",
    "latex": "M_D = 1 + \\frac{D}{f}",
    "description": "Maximum angular magnifying power of a simple microscope when the object is placed slightly inside the focus so that the final erect virtual image is formed at the eye's near point (v = -D = -25 cm).",
    "variables": [
      {
        "symbol": "M_D",
        "meaning": "Magnifying power for final image at near point D",
        "unit": "dimensionless"
      },
      {
        "symbol": "D",
        "meaning": "Least distance of distinct vision (25 cm)",
        "unit": "cm or m"
      },
      {
        "symbol": "f",
        "meaning": "Focal length of the convex lens",
        "unit": "cm or m"
      }
    ],
    "validity": [
      "Object placed at u = -Df / (D + f) inside the focal length.",
      "Produces maximum possible magnification, but causes eye strain due to maximum ciliary accommodation."
    ],
    "examApplication": "Comparing maximum magnification to relaxed magnification for jewelers' magnifiers.",
    "iiserTips": "Notice M_D - M_\\infty = 1 always! Near-point magnification is always exactly 1 unit greater than relaxed-eye magnification.",
    "commonTrap": "Confusing M_D and M_\\infty; M_D is always greater by exactly 1.",
    "crossRefs": [
      "opt-06-001",
      "opt-06-002"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-004",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Compound Microscope",
    "title": "Compound Microscope \u2014 General Total Magnification",
    "latex": "M = m_o M_e = \\left(\\frac{v_o}{u_o}\\right) M_e",
    "description": "Total angular magnification of a compound microscope as the product of the objective lens linear magnification m_o and the eyepiece angular magnification M_e.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Total magnifying power of compound microscope",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_o",
        "meaning": "Linear transverse magnification of objective lens (v_o / u_o)",
        "unit": "dimensionless"
      },
      {
        "symbol": "M_e",
        "meaning": "Angular magnifying power of eyepiece lens acting as simple magnifier",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Two-stage optical imaging: objective forms an intermediate real, inverted, enlarged image; eyepiece magnifies it further.",
      "Objective focal length f_o and eyepiece focal length f_e are both short, with f_o < f_e."
    ],
    "examApplication": "Universal product rule for all multi-element microscope systems.",
    "iiserTips": "Because objective forms a real image (v_o > 0, u_o < 0), m_o is negative. Thus, the final image in a compound microscope is INVERTED relative to the original object!",
    "commonTrap": "Adding magnifications (M != m_o + M_e); optical magnifications MULTIPLY: M = m_o * M_e.",
    "crossRefs": [
      "opt-06-005",
      "opt-06-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-005",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Compound Microscope",
    "title": "Compound Microscope \u2014 Normal Adjustment (Relaxed Eye)",
    "latex": "M_\\infty \\approx -\\frac{L}{f_o} \\left(\\frac{D}{f_e}\\right), \\quad L_{\\text{tube}} \\approx v_o + f_e",
    "description": "Magnifying power of a compound microscope when the intermediate real image forms at the focal plane of the eyepiece, so the final virtual image is at infinity for relaxed viewing.",
    "variables": [
      {
        "symbol": "M_\\infty",
        "meaning": "Total magnifying power for relaxed-eye viewing",
        "unit": "dimensionless"
      },
      {
        "symbol": "L",
        "meaning": "Optical tube length (distance between second focus of objective and first focus of eyepiece)",
        "unit": "m or cm"
      },
      {
        "symbol": "f_o",
        "meaning": "Focal length of the objective lens",
        "unit": "m or cm"
      },
      {
        "symbol": "f_e",
        "meaning": "Focal length of the eyepiece lens",
        "unit": "m or cm"
      },
      {
        "symbol": "D",
        "meaning": "Least distance of distinct vision (25 cm)",
        "unit": "cm"
      }
    ],
    "validity": [
      "Standard NCERT approximation: object is placed very close to principal focus of objective (u_o ~ -f_o), so v_o ~ L.",
      "Negative sign indicates inverted orientation of final image."
    ],
    "examApplication": "High-frequency numerical problem in IISER IAT and NEET/JEE.",
    "iiserTips": "To achieve high magnification, BOTH f_o and f_e must be small, with f_o being exceptionally small (often a few millimetres).",
    "commonTrap": "Confusing optical tube length L (between focal planes) with physical tube separation L_{\\text{tube}} = v_o + f_e.",
    "crossRefs": [
      "opt-06-004",
      "opt-06-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-006",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Compound Microscope",
    "title": "Compound Microscope \u2014 Near Point Adjustment (Maximum M)",
    "latex": "M_D \\approx -\\frac{L}{f_o} \\left(1 + \\frac{D}{f_e}\\right), \\quad L_{\\text{tube}} = v_o + u_e = v_o + \\frac{f_e D}{f_e + D}",
    "description": "Maximum magnifying power of a compound microscope when the intermediate image lies inside the eyepiece focus such that the final virtual inverted image forms at the near point D = 25 cm.",
    "variables": [
      {
        "symbol": "M_D",
        "meaning": "Total magnifying power at near point",
        "unit": "dimensionless"
      },
      {
        "symbol": "L",
        "meaning": "Optical tube length",
        "unit": "cm"
      },
      {
        "symbol": "f_o, f_e",
        "meaning": "Focal lengths of objective and eyepiece",
        "unit": "cm"
      },
      {
        "symbol": "D",
        "meaning": "Near point distance (25 cm)",
        "unit": "cm"
      }
    ],
    "validity": [
      "Object positioned such that intermediate real image forms at u_e = -f_e D / (f_e + D) from eyepiece.",
      "Final image is virtual, highly enlarged, and inverted relative to the specimen."
    ],
    "examApplication": "Standard calculation when numerical states 'final image is formed at least distance of distinct vision'.",
    "iiserTips": "When exact distances (u_o, v_o) are given, use M_D = (v_o / |u_o|) * (1 + D / f_e) rather than the approximate L/f_o formula.",
    "commonTrap": "Omitting the 1 in (1 + D/f_e) when calculating near point magnification.",
    "crossRefs": [
      "opt-06-004",
      "opt-06-005"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-007",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Microscope Design",
    "title": "Compound Microscope Lens Specification Rules",
    "latex": "f_o < f_e \\ll D, \\quad \\text{Aperture}_o < \\text{Aperture}_e",
    "description": "Design rules for a compound microscope: the objective has a very short focal length f_o and small aperture to maximize magnification m_o ~ L/f_o; the eyepiece has a slightly larger focal length f_e and wider aperture to capture the diverging cone.",
    "variables": [
      {
        "symbol": "f_o",
        "meaning": "Objective focal length (~1-10 mm)",
        "unit": "mm"
      },
      {
        "symbol": "f_e",
        "meaning": "Eyepiece focal length (~20-50 mm)",
        "unit": "mm"
      },
      {
        "symbol": "D",
        "meaning": "Near point distance (250 mm)",
        "unit": "mm"
      }
    ],
    "validity": [
      "Universal rule for biological and metallurgical compound optical microscopes.",
      "Reversing the roles of objective and eyepiece ruins the instrument!"
    ],
    "examApplication": "Conceptual MCQs asking candidates to identify which lens should serve as the objective vs eyepiece.",
    "iiserTips": "In a microscope: objective has SMALLER focal length and aperture than eyepiece. In a telescope: objective has LARGER focal length and aperture than eyepiece!",
    "commonTrap": "Confusing microscope rules with telescope rules; they are exactly the opposite!",
    "crossRefs": [
      "opt-06-004",
      "opt-06-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-008",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Astronomical Telescope",
    "title": "Astronomical Telescope \u2014 Normal Adjustment (Relaxed Eye)",
    "latex": "M_\\infty = -\\frac{f_o}{f_e}, \\quad L = f_o + f_e",
    "description": "Magnifying power and physical tube length of an astronomical refracting telescope in normal adjustment, where parallel light from a distant star focuses at the common focal plane and emerges parallel.",
    "variables": [
      {
        "symbol": "M_\\infty",
        "meaning": "Angular magnifying power (M_\\infty < 0 indicates inverted image)",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_o",
        "meaning": "Focal length of the objective lens (large, positive)",
        "unit": "m or cm"
      },
      {
        "symbol": "f_e",
        "meaning": "Focal length of the eyepiece lens (small, positive)",
        "unit": "m or cm"
      },
      {
        "symbol": "L",
        "meaning": "Physical distance between objective and eyepiece lenses",
        "unit": "m or cm"
      }
    ],
    "validity": [
      "Paraxial rays from distant object (u_o -> infinity).",
      "Intermediate real image forms exactly at second focus of objective F_o' and first focus of eyepiece F_e."
    ],
    "examApplication": "One of the most frequently asked numerical formulas in all of physics: |M| = f_o / f_e, L = f_o + f_e.",
    "iiserTips": "If a telescope has M = 20 and L = 105 cm: f_o / f_e = 20 => f_o = 20 f_e. Then L = 20 f_e + f_e = 21 f_e = 105 cm => f_e = 5 cm, f_o = 100 cm!",
    "commonTrap": "Inverting the ratio: writing M = f_e / f_o; for a telescope, f_o is in the NUMERATOR because objective must be large.",
    "crossRefs": [
      "opt-06-009",
      "opt-06-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-009",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Astronomical Telescope",
    "title": "Astronomical Telescope \u2014 Near Point Adjustment (Maximum M)",
    "latex": "M_D = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right), \\quad L_D = f_o + u_e = f_o + \\frac{f_e D}{f_e + D}",
    "description": "Magnifying power and tube length of an astronomical telescope when the final virtual inverted image is formed at the observer's near point D = 25 cm for maximum angular resolution.",
    "variables": [
      {
        "symbol": "M_D",
        "meaning": "Magnifying power at near point",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_o, f_e",
        "meaning": "Focal lengths of objective and eyepiece",
        "unit": "cm"
      },
      {
        "symbol": "D",
        "meaning": "Least distance of distinct vision (25 cm)",
        "unit": "cm"
      },
      {
        "symbol": "L_D",
        "meaning": "Tube length under near point adjustment",
        "unit": "cm"
      }
    ],
    "validity": [
      "Eyepiece racked inward so intermediate image is slightly inside F_e at distance u_e = f_e D / (f_e + D).",
      "Notice L_D is slightly SHORTER than normal adjustment length L = f_o + f_e."
    ],
    "examApplication": "Standard numericals comparing telescope tube length and magnification across viewing modes.",
    "iiserTips": "Notice the factor is (1 + f_e / D) with f_e in the numerator, unlike the microscope which has (1 + D / f_e) with D in the numerator!",
    "commonTrap": "Writing (1 + D/f_e) for a telescope; for telescope it is (1 + f_e/D)!",
    "crossRefs": [
      "opt-06-008",
      "opt-06-006"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-010",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Telescope Design",
    "title": "Telescope Objective Specifications and Light Gathering Power",
    "latex": "f_o \\gg f_e, \\quad \\text{LGP} \\propto A_{\\text{aperture}} \\propto D_{\\text{obj}}^2, \\quad \\text{RP} = \\frac{1}{\\Delta\\theta} = \\frac{D_{\\text{obj}}}{1.22 \\lambda}",
    "description": "Design criteria for an astronomical telescope: objective must have a large focal length f_o to maximize magnification M = f_o/f_e, and a large aperture diameter D_{\\text{obj}} to maximize Light Gathering Power (LGP) and resolving power (RP).",
    "variables": [
      {
        "symbol": "D_{\\text{obj}}",
        "meaning": "Aperture diameter of the objective lens or mirror",
        "unit": "m"
      },
      {
        "symbol": "\\text{LGP}",
        "meaning": "Light Gathering Power (proportional to collecting area)",
        "unit": "dimensionless ratio"
      },
      {
        "symbol": "\\text{RP}",
        "meaning": "Resolving power (reciprocal of Rayleigh diffraction limit)",
        "unit": "rad^-1"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of observed light",
        "unit": "m"
      }
    ],
    "validity": [
      "Diffraction-limited optical performance.",
      "Human eye pupil has diameter ~6 mm; a 60 cm telescope collects (600/6)^2 = 10,000 times more light!"
    ],
    "examApplication": "Crucial IISER IAT conceptual questions on why large telescopes are built.",
    "iiserTips": "Magnification alone cannot reveal faint stars; only large aperture D_{\\text{obj}} collects enough photons to make faint objects detectable.",
    "commonTrap": "Believing that high magnification increases brightness; magnifying actually spreads light over a larger area, reducing surface brightness!",
    "crossRefs": [
      "opt-06-008",
      "opt-06-014"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-011",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Terrestrial Telescope",
    "title": "Terrestrial Telescope with Erecting Lens",
    "latex": "M = +\\frac{f_o}{f_e}, \\quad L = f_o + 4f_i + f_e",
    "description": "A refracting telescope for earth-bound viewing equipped with an intermediate erecting convex lens of focal length f_i placed at 2f_i from the intermediate image, creating an upright final image with unit magnification at the expense of adding 4f_i to tube length.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Positive angular magnifying power (erect image)",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_i",
        "meaning": "Focal length of erecting lens",
        "unit": "cm"
      },
      {
        "symbol": "L",
        "meaning": "Total physical tube length",
        "unit": "cm"
      }
    ],
    "validity": [
      "Erecting lens has linear magnification m = -1 (placed at 2f_i, forming image at 2f_i).",
      "Increases total tube length by 4f_i and causes slight light loss due to reflection at additional surfaces."
    ],
    "examApplication": "Comparison between astronomical (inverting) and terrestrial (erecting) spyglass telescopes.",
    "iiserTips": "Erecting lens does NOT change the magnifying power magnitude (|M| = f_o/f_e); it only flips the image orientation and increases tube length by 4f_i.",
    "commonTrap": "Including f_i in the magnification formula; f_i operates at m = -1 and does not change M.",
    "crossRefs": [
      "opt-06-008"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-06-012",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Galilean Telescope",
    "title": "Galilean Telescope (Diverging Eyepiece)",
    "latex": "M = +\\frac{f_o}{|f_e|}, \\quad L = f_o - |f_e|",
    "description": "Compact terrestrial telescope utilizing a convex objective (f_o > 0) and a concave diverging eyepiece (f_e < 0) positioned such that rays converge toward the virtual focus of the eyepiece, forming an erect image with short tube length.",
    "variables": [
      {
        "symbol": "M",
        "meaning": "Positive angular magnification (erect virtual image)",
        "unit": "dimensionless"
      },
      {
        "symbol": "f_o",
        "meaning": "Focal length of convex objective",
        "unit": "cm"
      },
      {
        "symbol": "f_e",
        "meaning": "Focal length of concave eyepiece (f_e < 0)",
        "unit": "cm"
      },
      {
        "symbol": "L",
        "meaning": "Physical tube length = f_o - |f_e|",
        "unit": "cm"
      }
    ],
    "validity": [
      "Small field of view due to exit pupil being virtual and located inside the instrument.",
      "Commonly used in opera glasses and surgical loupes."
    ],
    "examApplication": "Calculating the length of opera glasses and understanding non-inverting refractor designs.",
    "iiserTips": "Galilean telescope tube length is the SHORTEST among all refractors because L = f_o - |f_e| (subtracted, not added!).",
    "commonTrap": "Adding focal lengths for Galilean telescope; the concave eyepiece SUBTRACTS from the length.",
    "crossRefs": [
      "opt-06-008",
      "opt-06-011"
    ],
    "isHighYield": false
  },
  {
    "id": "opt-06-013",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Reflecting Telescopes",
    "title": "Cassegrain and Newtonian Reflecting Telescopes",
    "latex": "f_o = \\frac{R_{\\text{primary}}}{2}, \\quad M = -\\frac{f_o}{f_e} = -\\frac{R_{\\text{primary}}}{2 f_e}",
    "description": "Reflecting telescopes use a large concave parabolic primary mirror to collect light. The Newtonian design reflects light out the side via a 45 deg flat mirror; the Cassegrain design uses a convex secondary mirror to reflect light through a central hole in the primary.",
    "variables": [
      {
        "symbol": "R_{\\text{primary}}",
        "meaning": "Radius of curvature of primary concave mirror",
        "unit": "m"
      },
      {
        "symbol": "f_o",
        "meaning": "Equivalent objective focal length",
        "unit": "m"
      },
      {
        "symbol": "f_e",
        "meaning": "Focal length of eyepiece",
        "unit": "m"
      },
      {
        "symbol": "M",
        "meaning": "Total angular magnification",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Modern research telescopes (Hubble, James Webb, Keck, VLT) are all reflectors.",
      "Free from chromatic aberration because reflection is completely independent of wavelength!"
    ],
    "examApplication": "High-yield NCERT question: Four definitive advantages of reflecting telescopes over refracting telescopes.",
    "iiserTips": "Four advantages to remember for IAT: (1) Zero chromatic aberration; (2) Parabolic mirror eliminates spherical aberration; (3) Heavy mirror can be supported across its entire back; (4) Only one surface needs grinding/polishing.",
    "commonTrap": "Claiming reflecting telescopes have zero spherical aberration with spherical mirrors; parabolic shape is required to eliminate spherical aberration.",
    "crossRefs": [
      "opt-01-017",
      "opt-06-008",
      "opt-06-010"
    ],
    "isHighYield": true
  },
  {
    "id": "opt-06-014",
    "chapterId": 23,
    "moduleId": 6,
    "category": "Resolving Power",
    "title": "Resolving Power and Limit of Resolution for Microscope and Telescope",
    "latex": "\\text{RP}_{\\text{micro}} = \\frac{2 n \\sin\\theta}{1.22 \\lambda}, \\quad \\text{RP}_{\\text{tele}} = \\frac{1}{\\Delta\\theta} = \\frac{a}{1.22 \\lambda}",
    "description": "Rayleigh's criterion for resolution: minimum separable distance d_{\\text{min}} for a microscope depends on numerical aperture n \\sin\\theta; minimum angular separation \\Delta\\theta for a telescope depends on aperture diameter a.",
    "variables": [
      {
        "symbol": "d_{\\text{min}}",
        "meaning": "Microscope limit of resolution: d_{\\text{min}} = 1.22 \\lambda / (2 n \\sin\\theta)",
        "unit": "m"
      },
      {
        "symbol": "\\Delta\\theta",
        "meaning": "Telescope angular limit of resolution: \\Delta\\theta = 1.22 \\lambda / a",
        "unit": "rad"
      },
      {
        "symbol": "n \\sin\\theta",
        "meaning": "Numerical aperture of microscope objective",
        "unit": "dimensionless"
      },
      {
        "symbol": "a",
        "meaning": "Aperture diameter of telescope objective",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of illuminating light",
        "unit": "m"
      }
    ],
    "validity": [
      "Diffraction-limited optical systems.",
      "Oil immersion objectives increase n (~1.51 for cedar wood oil), decreasing d_{\\text{min}} and increasing resolving power!"
    ],
    "examApplication": "Standard numericals on effect of ultraviolet light, oil immersion, and aperture scaling on resolving power.",
    "iiserTips": "Using UV light or electrons (shorter \\lambda) increases resolving power! Oil immersion (higher n) increases resolving power!",
    "commonTrap": "Confusing resolving power with magnifying power; magnifying power makes images bigger, resolving power reveals fine structural detail.",
    "crossRefs": [
      "opt-03-004",
      "opt-06-007",
      "opt-06-010"
    ],
    "isHighYield": true
  }
];

export const TABLE_01_SPHERICAL_MIRRORS = [
  {
    "mirrorType": "Concave Mirror (Converging)",
    "focalSign": "f < 0 (Negative)",
    "radiusSign": "R < 0 (Negative)",
    "mirrorFormula": "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
    "magnificationFormula": "m = -\\frac{v}{u} = \\frac{f}{f - u}",
    "typicalApplications": "Shaving mirror, dentist reflector, searchlight, solar concentrator, headlight"
  },
  {
    "mirrorType": "Convex Mirror (Diverging)",
    "focalSign": "f > 0 (Positive)",
    "radiusSign": "R > 0 (Positive)",
    "mirrorFormula": "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
    "magnificationFormula": "m = -\\frac{v}{u} = \\frac{f}{f - u} \\in (0, 1)",
    "typicalApplications": "Vehicle rear-view mirror, shop security mirror, blind turn traffic mirror"
  },
  {
    "mirrorType": "Plane Mirror (Flat)",
    "focalSign": "f \\to \\infty",
    "radiusSign": "R \\to \\infty",
    "mirrorFormula": "v = -u",
    "magnificationFormula": "m = +1 \\text{ (exact)}",
    "typicalApplications": "Dressing mirrors, periscopes, kaleidoscope, Michelson interferometer"
  },
  {
    "mirrorType": "Parabolic Mirror (Aplanatic)",
    "focalSign": "f = \\frac{a}{4}",
    "radiusSign": "R_{\\text{vertex}} = 2f",
    "mirrorFormula": "\\text{Exact focus for all aperture heights}",
    "magnificationFormula": "m = -\\frac{v}{u}",
    "typicalApplications": "Astronomical telescopes (eliminates spherical aberration), radar dishes"
  }
];

export const TABLE_02_MIRROR_IMAGE_FORMATION = [
  {
    "mirrorType": "Concave",
    "objectPosition": "At infinity (u \\to -\\infty)",
    "imagePosition": "At principal focus F (v = f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Extremely diminished (point-sized, |m| \\ll 1)"
  },
  {
    "mirrorType": "Concave",
    "objectPosition": "Beyond C (-\\infty < u < 2f)",
    "imagePosition": "Between F and C (f < v < 2f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Diminished (|m| < 1)"
  },
  {
    "mirrorType": "Concave",
    "objectPosition": "At centre of curvature C (u = 2f = R)",
    "imagePosition": "At centre of curvature C (v = 2f = R)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Same size (|m| = 1, m = -1)"
  },
  {
    "mirrorType": "Concave",
    "objectPosition": "Between C and F (2f < u < f)",
    "imagePosition": "Beyond C (v < 2f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Enlarged / magnified (|m| > 1)"
  },
  {
    "mirrorType": "Concave",
    "objectPosition": "At principal focus F (u = f)",
    "imagePosition": "At infinity (v \\to -\\infty)",
    "nature": "Real / Virtual limiting",
    "orientation": "Inverted",
    "relativeSize": "Infinitely magnified (|m| \\to \\infty)"
  },
  {
    "mirrorType": "Concave",
    "objectPosition": "Between pole P and focus F (f < u < 0)",
    "imagePosition": "Behind mirror (v > 0)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Enlarged (m > +1)"
  },
  {
    "mirrorType": "Convex",
    "objectPosition": "Anywhere in front of mirror (u < 0)",
    "imagePosition": "Behind mirror between P and F (0 < v < f)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Diminished (0 < m < +1 always)"
  },
  {
    "mirrorType": "Convex",
    "objectPosition": "At infinity (u \\to -\\infty)",
    "imagePosition": "At principal focus F behind mirror (v = f)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Highly diminished (point-sized)"
  }
];

export const TABLE_03_REFRACTION = [
  {
    "parameter": "Snell's Law of Refraction",
    "symbol": "n_1, n_2, i, r",
    "formula": "n_1 \\sin i = n_2 \\sin r",
    "siUnit": "Dimensionless, angles in rad",
    "keyPhysicalRule": "Angles measured strictly from interface normal; holds across all stationary interfaces"
  },
  {
    "parameter": "Absolute Refractive Index",
    "symbol": "n",
    "formula": "n = \\frac{c}{v} = \\sqrt{\\varepsilon_r \\mu_r}",
    "siUnit": "Dimensionless (n >= 1)",
    "keyPhysicalRule": "Ratio of vacuum speed to phase speed in medium; connects optics to electrodynamics"
  },
  {
    "parameter": "Wavelength Contraction",
    "symbol": "\\lambda, \\lambda_0",
    "formula": "\\lambda = \\frac{\\lambda_0}{n}",
    "siUnit": "Metres (m) or nm",
    "keyPhysicalRule": "Frequency f is strictly invariant across interface; \\lambda contracts inversely with n"
  },
  {
    "parameter": "Lateral Displacement (Slab)",
    "symbol": "s",
    "formula": "s = \\frac{t \\sin(i - r)}{\\cos r}",
    "siUnit": "Metres (m)",
    "keyPhysicalRule": "Emergent ray is parallel to incident ray (zero deviation); shift is perpendicular"
  },
  {
    "parameter": "Apparent Depth (Normal View)",
    "symbol": "d'",
    "formula": "d' = d \\left(\\frac{n_1}{n_2}\\right) = \\frac{d}{n}",
    "siUnit": "Metres (m)",
    "keyPhysicalRule": "Paraxial limit for near-normal observation; denser medium appears shallower by 1/n"
  },
  {
    "parameter": "Normal Upward Shift",
    "symbol": "\\Delta d",
    "formula": "\\Delta d = t \\left(1 - \\frac{1}{n}\\right)",
    "siUnit": "Metres (m)",
    "keyPhysicalRule": "Upward shift depends ONLY on slab thickness t and index n, independent of slab position"
  },
  {
    "parameter": "Optical Path Length",
    "symbol": "\\text{OPL}",
    "formula": "\\text{OPL} = n d",
    "siUnit": "Metres (m)",
    "keyPhysicalRule": "Equivalent vacuum distance traversed in identical time t = \\text{OPL}/c"
  }
];

export const TABLE_04_TIR_FIBRES = [
  {
    "phenomenon": "Critical Angle (Medium to Air)",
    "criticalCondition": "n_1 = n > 1, \\, n_2 = 1",
    "mathematicalFormula": "\\sin i_c = \\frac{1}{n}",
    "keyParameters": "Water: 48.6 deg; Glass: 41.8 deg; Diamond: 24.4 deg",
    "practicalApplication": "Foundational threshold for total reflection in prisms, gems, and light guides"
  },
  {
    "phenomenon": "General Critical Angle",
    "criticalCondition": "n_1 > n_2 (Denser to Rarer)",
    "mathematicalFormula": "\\sin i_c = \\frac{n_2}{n_1}",
    "keyParameters": "r = 90 deg grazing emergence",
    "practicalApplication": "Liquid-core waveguides, optical sensors, immersion fluid refractometry"
  },
  {
    "phenomenon": "Total Internal Reflection (TIR)",
    "criticalCondition": "n_1 > n_2 \\text{ and } i > i_c",
    "mathematicalFormula": "R = 100\\% \\text{ (lossless)}",
    "keyParameters": "Zero refracted wave in medium 2; exponential evanescent field",
    "practicalApplication": "Porro prisms in binoculars, single-mode optical fibres, fingerprint scanners"
  },
  {
    "phenomenon": "Numerical Aperture (NA)",
    "criticalCondition": "Step-Index Fibre in Air",
    "mathematicalFormula": "\\text{NA} = \\sqrt{n_{\\text{core}}^2 - n_{\\text{cladding}}^2}",
    "keyParameters": "Typical telecommunication fibre: NA ~ 0.14 to 0.28",
    "practicalApplication": "Measures light gathering efficiency and cone acceptance of optical fibres"
  },
  {
    "phenomenon": "Acceptance Half-Angle",
    "criticalCondition": "Launch from Medium n_0",
    "mathematicalFormula": "\\theta_a = \\arcsin\\left(\\frac{\\text{NA}}{n_0}\\right)",
    "keyParameters": "Full acceptance cone = 2\\theta_a",
    "practicalApplication": "Coupling laser diodes, LEDs, and photodetectors to fibre optic cores"
  },
  {
    "phenomenon": "Circle of Illuminance",
    "criticalCondition": "Underwater Point Source at Depth h",
    "mathematicalFormula": "r = \\frac{h}{\\sqrt{n^2 - 1}}, \\quad A = \\frac{\\pi h^2}{n^2 - 1}",
    "keyParameters": "For water (n=4/3): r = 3h/\\sqrt{7}",
    "practicalApplication": "Fish-eye horizon cone; limits underwater divergence to external world"
  }
];

export const TABLE_05_SPHERICAL_LENSES = [
  {
    "opticalElement": "Single Spherical Refracting Surface",
    "governingFormula": "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
    "signConvention": "R > 0 if convex to rarer medium; R < 0 if concave",
    "powerFormula": "P_s = \\frac{n_2 - n_1}{R}",
    "examSignificance": "Foundation of human eye cornea optics and lens maker's derivation"
  },
  {
    "opticalElement": "Thin Lens Equation (Gaussian)",
    "governingFormula": "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}",
    "signConvention": "f > 0 for convex (converging); f < 0 for concave (diverging)",
    "powerFormula": "P = \\frac{1}{f \\text{ (m)}} = \\frac{100}{f \\text{ (cm)}}",
    "examSignificance": "Most widely used formula in geometrical optics; note minus sign"
  },
  {
    "opticalElement": "Lens Maker's Formula in Air",
    "governingFormula": "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    "signConvention": "Biconvex: R_1 > 0, R_2 < 0; Biconcave: R_1 < 0, R_2 > 0",
    "powerFormula": "P = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    "examSignificance": "Direct calculation of focal length from surface geometry and glass index"
  },
  {
    "opticalElement": "Lens Immersed in Liquid",
    "governingFormula": "\\frac{1}{f_{\\text{med}}} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    "signConvention": "If n_m > n_L, focal length flips sign (convex becomes diverging!)",
    "powerFormula": "P_{\\text{med}} = P_{\\text{air}}\\frac{\\frac{n_L}{n_m} - 1}{n_L - 1}",
    "examSignificance": "High-yield trap: convex glass lens in water has 4x focal length"
  },
  {
    "opticalElement": "Thin Lenses in Contact",
    "governingFormula": "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}",
    "signConvention": "Signs of f_1, f_2 must be respected (+ for convex, - for concave)",
    "powerFormula": "P_{\\text{eq}} = P_1 + P_2",
    "examSignificance": "Direct addition of powers; net magnification m_{\\text{tot}} = m_1 \\times m_2"
  },
  {
    "opticalElement": "Separated Thin Lenses (Distance d)",
    "governingFormula": "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}",
    "signConvention": "Separation d > 0 measured along the common optical axis",
    "powerFormula": "P_{\\text{eq}} = P_1 + P_2 - d P_1 P_2",
    "examSignificance": "Coupling subtraction term; afocal when d = f_1 + f_2 (beam expander)"
  }
];

export const TABLE_06_LENS_IMAGE_FORMATION = [
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "At infinity (u \\to -\\infty)",
    "imagePosition": "At secondary focus F_2 (v = +f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Extremely diminished (point-sized, |m| \\ll 1)"
  },
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "Beyond 2F_1 (-\\infty < u < -2f)",
    "imagePosition": "Between F_2 and 2F_2 (f < v < 2f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Diminished (|m| < 1) [Camera regime]"
  },
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "At 2F_1 (u = -2f)",
    "imagePosition": "At 2F_2 (v = +2f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Same size (|m| = 1, m = -1) [Terrestrial erecting]"
  },
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "Between F_1 and 2F_1 (-2f < u < -f)",
    "imagePosition": "Beyond 2F_2 (v > 2f)",
    "nature": "Real",
    "orientation": "Inverted",
    "relativeSize": "Enlarged / magnified (|m| > 1) [Projector regime]"
  },
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "At primary focus F_1 (u = -f)",
    "imagePosition": "At infinity (v \\to +\\infty)",
    "nature": "Real / Virtual limiting",
    "orientation": "Inverted",
    "relativeSize": "Infinitely magnified (|m| \\to \\infty) [Searchlight]"
  },
  {
    "lensType": "Convex (Converging)",
    "objectPosition": "Between optical centre O and focus F_1 (-f < u < 0)",
    "imagePosition": "Same side as object (v < 0, |v| > |u|)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Enlarged (m > +1) [Simple microscope / magnifier]"
  },
  {
    "lensType": "Concave (Diverging)",
    "objectPosition": "Anywhere in front of lens (u < 0)",
    "imagePosition": "Same side, between O and focus F_1 (-f < v < 0)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Diminished (0 < m < +1 always) [Myopia spectacles]"
  },
  {
    "lensType": "Concave (Diverging)",
    "objectPosition": "At infinity (u \\to -\\infty)",
    "imagePosition": "At primary focus F_1 (v = -f)",
    "nature": "Virtual",
    "orientation": "Erect (upright)",
    "relativeSize": "Highly diminished (point-sized)"
  }
];

export const TABLE_07_PRISM_DISPERSION = [
  {
    "property": "Internal Refraction Geometry",
    "formula": "r_1 + r_2 = A",
    "applicableConditions": "All triangular prisms",
    "physicalSignificance": "Internal refraction angles sum strictly to apex refracting angle A",
    "examShortcut": "Normal entry (i=0) => r_1=0 => r_2=A directly"
  },
  {
    "property": "Total Deviation Angle",
    "formula": "\\delta = i + e - A",
    "applicableConditions": "Any ray path with transmitted emergence",
    "physicalSignificance": "Net angle between incident ray vector and emergent ray vector",
    "examShortcut": "Reversibility: interchange i and e gives identical deviation \\delta"
  },
  {
    "property": "Minimum Deviation Condition",
    "formula": "i = e, \\quad r_1 = r_2 = \\frac{A}{2}, \\quad \\delta_m = 2i_m - A",
    "applicableConditions": "Symmetric ray path inside prism",
    "physicalSignificance": "Ray travels parallel to base (for isosceles prism); single global minimum",
    "examShortcut": "For equilateral prism (A=60 deg): r_1 = r_2 = 30 deg always"
  },
  {
    "property": "Prism Formula for Refractive Index",
    "formula": "n_{\\text{rel}} = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}",
    "applicableConditions": "Exact for any apex angle at minimum deviation",
    "physicalSignificance": "Most accurate standard method for measuring optical glass index",
    "examShortcut": "If \\delta_m = A: n = 2\\cos(A/2); if A=60 deg, n=\\sqrt{3}\\approx1.732"
  },
  {
    "property": "Thin Prism Deviation",
    "formula": "\\delta \\approx (n - 1)A",
    "applicableConditions": "Small prism angle A <= 10 deg, paraxial incidence",
    "physicalSignificance": "Deviation is approximately independent of incidence angle",
    "examShortcut": "Glass prism (n=1.5, A=6 deg) gives \\delta = 3 deg (exactly half A)"
  },
  {
    "property": "Angular Dispersion",
    "formula": "\\theta = \\delta_v - \\delta_r \\approx (n_v - n_r)A",
    "applicableConditions": "Thin prism in visible spectrum",
    "physicalSignificance": "Angular fan spread between extreme violet and red rays",
    "examShortcut": "n_v > n_r implies violet deviates most, red deviates least"
  },
  {
    "property": "Dispersive Power",
    "formula": "\\omega = \\frac{\\theta}{\\delta_y} = \\frac{n_v - n_r}{n_y - 1}",
    "applicableConditions": "Intrinsically defined by material",
    "physicalSignificance": "Independent of prism angle A; depends solely on glass composition",
    "examShortcut": "Flint glass (\\omega ~ 0.033) has roughly 2x dispersion of crown glass (~0.016)"
  },
  {
    "property": "Direct-Vision Prism (Dispersion w/o Dev)",
    "formula": "(n_y - 1)A + (n'_y - 1)A' = 0 \\implies \\delta_{\\text{net}} = 0",
    "applicableConditions": "Two opposing thin prisms of different glasses",
    "physicalSignificance": "Straight-through spectral dispersion without bending central ray",
    "examShortcut": "Pocket spectroscopes; \\theta_{\\text{net}} = \\delta_y (\\omega - \\omega') != 0"
  }
];

export const TABLE_08_OPTICAL_INSTRUMENTS = [
  {
    "instrument": "Simple Microscope (Magnifier)",
    "objectiveSpecs": "Single convex lens of small focal length f",
    "eyepieceSpecs": "None (human eye functions as receiver)",
    "normalAdjustmentMagnification": "M_\\infty = \\frac{D}{f}",
    "nearPointMagnification": "M_D = 1 + \\frac{D}{f}",
    "tubeLengthFormula": "\\text{N/A (Single lens, object inside focus)}"
  },
  {
    "instrument": "Compound Microscope",
    "objectiveSpecs": "f_o \\ll D, \\text{ small aperture} (f_o ~ 1-10\\text{ mm})",
    "eyepieceSpecs": "f_e \\ll D, f_e > f_o, \\text{ moderate aperture}",
    "normalAdjustmentMagnification": "M_\\infty \\approx -\\frac{L}{f_o}\\left(\\frac{D}{f_e}\\right)",
    "nearPointMagnification": "M_D \\approx -\\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)",
    "tubeLengthFormula": "L_{\\text{tube}} \\approx v_o + f_e \\text{ (normal)}, \\, v_o + u_e \\text{ (near pt)}"
  },
  {
    "instrument": "Astronomical Refracting Telescope",
    "objectiveSpecs": "f_o \\text{ large}, \\text{ large aperture } D_{\\text{obj}}",
    "eyepieceSpecs": "f_e \\text{ small}, \\text{ small aperture}",
    "normalAdjustmentMagnification": "M_\\infty = -\\frac{f_o}{f_e}",
    "nearPointMagnification": "M_D = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)",
    "tubeLengthFormula": "L = f_o + f_e \\text{ (normal)}, \\, f_o + \\frac{f_e D}{f_e + D} \\text{ (near pt)}"
  },
  {
    "instrument": "Terrestrial Telescope",
    "objectiveSpecs": "f_o \\text{ large (convex)}",
    "eyepieceSpecs": "f_e \\text{ small (convex)} + \\text{erecting lens } f_i",
    "normalAdjustmentMagnification": "M_\\infty = +\\frac{f_o}{f_e} \\text{ (Erect)}",
    "nearPointMagnification": "M_D = +\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)",
    "tubeLengthFormula": "L = f_o + 4f_i + f_e \\text{ (length increased by } 4f_i)"
  },
  {
    "instrument": "Galilean Telescope (Opera Glass)",
    "objectiveSpecs": "f_o \\text{ large (convex)}",
    "eyepieceSpecs": "f_e \\text{ small (concave, diverging)}",
    "normalAdjustmentMagnification": "M_\\infty = +\\frac{f_o}{|f_e|} \\text{ (Erect)}",
    "nearPointMagnification": "M_D = +\\frac{f_o}{|f_e|}\\left(1 - \\frac{|f_e|}{D}\\right)",
    "tubeLengthFormula": "L = f_o - |f_e| \\text{ (shortest refractor tube)}"
  },
  {
    "instrument": "Cassegrain Reflecting Telescope",
    "objectiveSpecs": "Concave parabolic primary mirror (large R_1)",
    "eyepieceSpecs": "Convex secondary mirror + small convex eyepiece",
    "normalAdjustmentMagnification": "M = -\\frac{f_{\\text{equiv}}}{f_e} = -\\frac{R_1 / 2}{f_e} \\times m_2",
    "nearPointMagnification": "M_D = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)",
    "tubeLengthFormula": "Folded optical path (tube length \\ll f_{\\text{equiv}})"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "opt-trap-001",
    "category": "Sign Conventions",
    "severity": "critical",
    "title": "Interchanging Mirror and Lens Magnification Signs",
    "description": "Mirror magnification is m = -v/u, while lens magnification is m = +v/u. Interchanging these signs reverses the predicted orientation (erect vs inverted) of the image.",
    "wrongAssumption": "Using m = -v/u for lenses or m = +v/u for mirrors.",
    "correctRule": "Mirror: m = -v/u. Lens: m = +v/u. A minus sign belongs to the mirror magnification, while a plus sign belongs to the lens formula (1/v - 1/u = 1/f).",
    "trapScenario": "In a convex lens problem with real object (u = -30 cm) and real image (v = +60 cm), writing m = -v/u = -2 correctly gives inverted, but if candidate thought formula was m = -v/u, they would write m = -(60)/(-30) = +2 and falsely conclude the image is erect!"
  },
  {
    "id": "opt-trap-002",
    "category": "Mirror Formula",
    "severity": "critical",
    "title": "Mirror Formula vs Thin Lens Equation Operator",
    "wrongAssumption": "Writing 1/v - 1/u = 1/f for a mirror or 1/v + 1/u = 1/f for a lens.",
    "correctRule": "Mirror formula has a PLUS sign: 1/v + 1/u = 1/f. Thin lens formula has a MINUS sign: 1/v - 1/u = 1/f.",
    "trapScenario": "Calculating image position for a concave mirror with 1/v - 1/u = 1/f produces a completely erroneous v value with wrong sign.",
    "description": "The fundamental conjugate equations differ by an algebraic sign. Committing this operator inversion ruins all subsequent calculations."
  },
  {
    "id": "opt-trap-003",
    "category": "Sign Conventions",
    "severity": "critical",
    "title": "Concave Mirror Focal Length Sign Error",
    "wrongAssumption": "Plugging in f as a positive number for a concave mirror.",
    "correctRule": "Under Cartesian convention with light incident from the left, a concave mirror has its focus in front (to the left), so f < 0 and R < 0 ALWAYS.",
    "trapScenario": "A question states: 'A concave mirror of focal length 20 cm...'. Candidate plugs in f = +20 cm instead of f = -20 cm, yielding an inverted virtual image location.",
    "description": "Problem statements always state focal lengths as positive magnitudes. The student must supply the correct algebraic sign based on geometry."
  },
  {
    "id": "opt-trap-004",
    "category": "Sign Conventions",
    "severity": "critical",
    "title": "Convex Lens Focal Length Sign Error",
    "wrongAssumption": "Assigning negative focal length to a convex lens in air.",
    "correctRule": "A converging convex lens in air has its secondary focus to the right (in image space), so f > 0 and optical power P > 0.",
    "trapScenario": "Solving a convex lens problem with f = -15 cm treats it as a diverging concave lens, producing a false virtual diminished image.",
    "description": "Convex lenses in air have positive focal length; concave lenses have negative focal length."
  },
  {
    "id": "opt-trap-005",
    "category": "Sign Conventions",
    "severity": "high",
    "title": "Pre-assigning Signs to the Unknown Variable",
    "wrongAssumption": "Substituting a negative sign into v before solving because the student expects a real image.",
    "correctRule": "Never insert an algebraic sign into the variable you are solving for; its sign must emerge naturally from the algebra.",
    "trapScenario": "Writing 1/(-v) + 1/u = 1/f; this double-negatives the result and corrupts the coordinate.",
    "description": "Known given quantities must carry their Cartesian signs, but unknown variables must remain bare symbols."
  },
  {
    "id": "opt-trap-006",
    "category": "Image Nature",
    "severity": "high",
    "title": "Confusion between Real and Virtual Mirror Images",
    "wrongAssumption": "Assuming real mirror images form behind the mirror like flat household mirrors.",
    "correctRule": "Real mirror images form in front of the mirror (v < 0) where reflected rays actually converge. Virtual mirror images form behind the mirror (v > 0) where backward extensions meet.",
    "trapScenario": "Trying to project a virtual image onto a physical screen; virtual images cannot be cast on a screen without an auxiliary lens.",
    "description": "Light cannot pass through an opaque silvered mirror; real convergence occurs on the incidence side."
  },
  {
    "id": "opt-trap-007",
    "category": "Snell's Law",
    "severity": "critical",
    "title": "Measuring Angles from Interface Surface instead of Normal",
    "wrongAssumption": "Using glancing angle \\alpha (from the glass surface) as the angle of incidence i.",
    "correctRule": "Snell's law angles i and r are strictly measured from the surface NORMAL (perpendicular to interface). If glancing angle \\alpha is given, i = 90 deg - \\alpha.",
    "trapScenario": "A ray strikes a glass plate at 30 deg to the surface. Candidate plugs in i = 30 deg; correct i is 60 deg!",
    "description": "Snell's law is derived with respect to wavevector normal components; using surface angles inverts trigonometric relations."
  },
  {
    "id": "opt-trap-008",
    "category": "Wave Kinematics",
    "severity": "critical",
    "title": "Frequency Variation Assumption across Refracting Boundary",
    "wrongAssumption": "Believing that light frequency decreases when light slows down in a denser medium.",
    "correctRule": "Frequency f is strictly invariant across any stationary interface. Light speed v decreases because wavelength \\lambda contracts: v = f \\lambda with f = const.",
    "trapScenario": "A question asks for the frequency of 600 nm light inside glass of index 1.5. Candidate divides frequency by 1.5, which is wrong; frequency is identical to vacuum frequency.",
    "description": "Boundary conditions in Maxwell's equations require oscillating charges at the interface to oscillate at the exact driving frequency."
  },
  {
    "id": "opt-trap-009",
    "category": "Optical Density",
    "severity": "medium",
    "title": "Confusing Optical Density with Mass Density",
    "wrongAssumption": "Assuming higher mass density (kg/m^3) always corresponds to higher optical refractive index.",
    "correctRule": "Optical density is measured by refractive index n (light speed reduction), NOT mass density \\rho. Turpentine (\\rho = 870 kg/m^3) has n = 1.47, while water (\\rho = 1000 kg/m^3) has n = 1.33.",
    "trapScenario": "Predicting ray bending at a water-turpentine boundary based on mass density leads to an inverted bending prediction.",
    "description": "Optical density depends on electronic polarizability of molecules at optical frequencies, not bulk mass per unit volume."
  },
  {
    "id": "opt-trap-010",
    "category": "TIR Conditions",
    "severity": "critical",
    "title": "Applying Critical Angle Formula when Light Goes Rarer to Denser",
    "wrongAssumption": "Attempting to find critical angle when light travels from air into glass.",
    "correctRule": "Total internal reflection occurs ONLY when light travels from an optically denser medium to an optically rarer medium (n_1 > n_2). From rarer to denser, rays always refract (bend toward normal).",
    "trapScenario": "Calculating \\sin i_c = n_2 / n_1 with n_1 = 1 and n_2 = 1.5 gives \\sin i_c = 1.5 > 1, which has no mathematical solution.",
    "description": "TIR requires rays to bend away from the normal until reaching grazing emergence r = 90 deg."
  },
  {
    "id": "opt-trap-011",
    "category": "TIR vs Refraction",
    "severity": "high",
    "title": "Assuming Ray Disappears at Exactly Critical Angle",
    "wrongAssumption": "Believing 100% total reflection occurs at i = i_c.",
    "correctRule": "At exactly i = i_c, the refracted ray emerges grazing the boundary (r = 90 deg). Total internal reflection strictly occurs when i > i_c.",
    "trapScenario": "Classifying a grazing ray at r = 90 deg as pure internal reflection; energy is split along the boundary.",
    "description": "Geometric transition occurs at i = i_c; transmission vanishes for i > i_c."
  },
  {
    "id": "opt-trap-012",
    "category": "Optical Fibres",
    "severity": "high",
    "title": "Confusing Acceptance Angle with Critical Angle",
    "wrongAssumption": "Using \\theta_a = i_c for optical fibre launch calculations.",
    "correctRule": "Critical angle i_c = \\arcsin(n_{\\text{clad}}/n_{\\text{core}}) is measured at the internal core-cladding boundary from the normal. Acceptance angle \\theta_a = \\arcsin(\\sqrt{n_{\\text{core}}^2 - n_{\\text{clad}}^2}) is measured from the fibre axis at the front entrance face in air.",
    "trapScenario": "Equating launch angle to critical angle results in failing the waveguide condition.",
    "description": "The two angles are in perpendicular geometric planes related by Snell's law at the front face: \\sin\\theta_a = n_{\\text{core}}\\cos i_c."
  },
  {
    "id": "opt-trap-013",
    "category": "Apparent Depth",
    "severity": "high",
    "title": "Viewing from Denser into Rarer vs Rarer into Denser",
    "wrongAssumption": "Always dividing real depth by n: d' = d/n.",
    "correctRule": "Observer in rarer medium (air) viewing denser medium (water): d' = d / n (appears shallower). Observer in denser medium (water) viewing rarer medium (bird in air): d' = n d (appears farther away!).",
    "trapScenario": "A fish at depth 12 cm looks up at a bird 18 cm above water. Candidate writes d' = 18 / 1.33 = 13.5 cm; correct apparent height is 18 \\times 1.33 = 24 cm!",
    "description": "The formula is d' = d (n_\\text{observer} / n_\\text{object}). Inverting the viewing perspective inverts the ratio."
  },
  {
    "id": "opt-trap-014",
    "category": "Apparent Depth",
    "severity": "medium",
    "title": "Thinking Glass Slab Shift Depends on Distance",
    "wrongAssumption": "Believing upward shift \\Delta d increases if the glass slab is lifted higher above the object.",
    "correctRule": "The normal upward shift \\Delta d = t(1 - 1/n) depends solely on slab thickness t and refractive index n, completely independent of the distance between object and slab.",
    "trapScenario": "A problem lifts a glass slab 2 cm higher and asks for the shift of the image; the shift remains identical.",
    "description": "The displacement is a pure translation along the ray path across the slab boundary."
  },
  {
    "id": "opt-trap-015",
    "category": "Lens Maker's Formula",
    "severity": "critical",
    "title": "Flipping Surface Radii Signs in Lens Maker's Formula",
    "wrongAssumption": "Using positive values for both R_1 and R_2 in a biconvex lens.",
    "correctRule": "For a standard biconvex lens with light from the left: R_1 > 0 (centre to right) and R_2 < 0 (centre to left). Therefore (1/R_1 - 1/R_2) = (1/R_1 - (-1/R_2)) = 1/R_1 + 1/R_2.",
    "trapScenario": "For an equiconvex lens with R = 20 cm: candidate writes 1/20 - 1/20 = 0 => 1/f = 0 => infinite focal length (flat plate)! Correct is 1/20 - (-1/20) = 2/20 = 1/10 => f = 10 cm.",
    "description": "A biconvex lens has opposing surface curvatures; their algebraic contributions add constructively."
  },
  {
    "id": "opt-trap-016",
    "category": "Submerged Lenses",
    "severity": "critical",
    "title": "Convex Lens Behavior in Optically Denser Liquid",
    "wrongAssumption": "Assuming a convex lens always converges light regardless of the surrounding liquid.",
    "correctRule": "If n_medium > n_lens, the factor (n_lens/n_medium - 1) becomes NEGATIVE. A convex lens becomes diverging (concave behavior), and a concave lens becomes converging!",
    "trapScenario": "A glass lens (n = 1.5) is immersed in carbon disulphide (n = 1.63). Candidate treats it as converging; it actually diverges parallel rays.",
    "description": "Refraction direction across a curved interface depends on the relative sign of (n_2 - n_1)."
  },
  {
    "id": "opt-trap-017",
    "category": "Lens Power",
    "severity": "high",
    "title": "Computing Power with Focal Length in Centimetres",
    "wrongAssumption": "Writing P = 1 / 20 = 0.05 D for a 20 cm lens.",
    "correctRule": "Focal length must be converted to metres: P = 1 / f(m) = 100 / f(cm). For f = 20 cm = 0.2 m, P = +5.0 D.",
    "trapScenario": "Selecting 0.05 D in an MCQ instead of 5.0 D.",
    "description": "The SI definition of Dioptre is 1 D = 1 m^-1."
  },
  {
    "id": "opt-trap-018",
    "category": "Lens Combinations",
    "severity": "high",
    "title": "Adding Focal Lengths instead of Powers",
    "wrongAssumption": "Writing f_eq = f_1 + f_2 for lenses in contact.",
    "correctRule": "For thin lenses in contact, POWERS add directly: P_eq = P_1 + P_2, which means 1/f_eq = 1/f_1 + 1/f_2.",
    "trapScenario": "Combining f_1 = 20 cm and f_2 = -30 cm: candidate writes f_eq = 20 - 30 = -10 cm; correct is 1/f_eq = 1/20 - 1/30 = 1/60 => f_eq = +60 cm!",
    "description": "Curvatures and optical vergences add, which scales with reciprocals of focal lengths."
  },
  {
    "id": "opt-trap-019",
    "category": "Cutting Lenses",
    "severity": "medium",
    "title": "Covering Half a Lens Cuts the Image in Half",
    "wrongAssumption": "Believing that covering the top half of a lens with black paper makes the top half of the image disappear.",
    "correctRule": "Every single point on a lens receives light from all points of the object and forms a complete image. Covering half the lens leaves the full image intact, but reduces its brightness (intensity) by 50%.",
    "trapScenario": "A popular trick question: 'What is seen on the screen when lower half of lens is covered?' Answer: Full image of reduced intensity.",
    "description": "Image formation is distributed across the entire entrance pupil."
  },
  {
    "id": "opt-trap-020",
    "category": "Prism Deviation",
    "severity": "high",
    "title": "Applying Thin-Prism Formula to 60-degree Prisms",
    "wrongAssumption": "Using \\delta = (n - 1)A for an equilateral 60 deg prism.",
    "correctRule": "\\delta \\approx (n - 1)A is an approximation valid ONLY for thin prisms (apex angle A <= 10 deg) and small incidence angles. For A = 60 deg, you must use Snell's law or the exact minimum deviation formula n = \\sin((A+\\delta_m)/2) / \\sin(A/2).",
    "trapScenario": "For A = 60 deg, n = 1.5: thin prism formula gives \\delta = (0.5)(60) = 30 deg; exact minimum deviation is 37.18 deg!",
    "description": "Small-angle approximation sin \\theta ~ \\theta fails significantly at 30-60 degrees."
  },
  {
    "id": "opt-trap-021",
    "category": "Prism Symmetry",
    "severity": "medium",
    "title": "Internal Ray Parallelism in Scalene Prisms",
    "wrongAssumption": "Assuming the refracted ray at minimum deviation is always parallel to the base for any triangular prism.",
    "correctRule": "The ray travels parallel to the base at minimum deviation ONLY if the prism is isosceles or equilateral (refracting faces of equal length). For a scalene prism, the ray is symmetric with respect to the bisector of A, but not parallel to the base.",
    "trapScenario": "Applying base-parallelism to calculate internal angles in an asymmetric right-angled prism.",
    "description": "Symmetry is with respect to the apex angle bisector, not the physical orientation of the third base face."
  },
  {
    "id": "opt-trap-022",
    "category": "Prism Dispersion",
    "severity": "high",
    "title": "Color Deviation Order in Normal Dispersion",
    "wrongAssumption": "Thinking red bends more than violet because red has a longer wavelength.",
    "correctRule": "In normal optical dispersion (Cauchy's relation), refractive index decreases with wavelength: n_violet > n_red. Therefore, violet bends MOST and red bends LEAST.",
    "trapScenario": "Sketching a dispersed spectrum with red at the bottom (most deviated) and violet on top.",
    "description": "Short wavelengths interact more strongly with bound electronic resonances in dielectric media, slowing down more."
  },
  {
    "id": "opt-trap-023",
    "category": "Optical Instruments",
    "severity": "critical",
    "title": "Linear Magnification vs Angular Magnifying Power",
    "wrongAssumption": "Using m = v/u to calculate the magnification of an astronomical telescope or microscope.",
    "correctRule": "Microscopes and telescopes produce angular magnification M = \\beta / \\alpha (ratio of visual angles), which determines retinal image size. For an object at infinity, linear size is undefined, but angular magnification is well-defined as M = -f_o / f_e.",
    "trapScenario": "Attempting to use v/u for a telescope with object at infinity (u -> \\infty, v -> \\infty) yields indeterminate nonsense.",
    "description": "Instruments alter visual perspective angles rather than generating physical meter-scale projections."
  },
  {
    "id": "opt-trap-024",
    "category": "Compound Microscope",
    "severity": "high",
    "title": "Eyepiece vs Objective Specifications in Microscopes",
    "wrongAssumption": "Choosing a long focal length lens as the objective of a compound microscope.",
    "correctRule": "In a compound microscope, the objective MUST have a very short focal length f_o to achieve large linear magnification m_o ~ L/f_o. Both f_o and f_e are small, with f_o < f_e.",
    "trapScenario": "Given two lenses (f = 2 cm and f = 10 cm), candidate uses f = 10 cm as objective; this severely cripples magnification.",
    "description": "Microscope magnification is maximized by placing the specimen just outside a tiny focal length."
  },
  {
    "id": "opt-trap-025",
    "category": "Astronomical Telescope",
    "severity": "critical",
    "title": "Inverting Telescope Focal Length Ratio",
    "wrongAssumption": "Writing M = f_e / f_o for an astronomical telescope.",
    "correctRule": "Telescope magnifying power in normal adjustment is M = -f_o / f_e. The objective focal length f_o is in the NUMERATOR and must be as large as possible.",
    "trapScenario": "For f_o = 100 cm and f_e = 5 cm, candidate writes M = 5/100 = 0.05x instead of M = 100/5 = 20x.",
    "description": "A telescope objective forms a real image whose height scales directly with f_o (h_i = \\alpha f_o)."
  },
  {
    "id": "opt-trap-026",
    "category": "Astronomical Telescope",
    "severity": "high",
    "title": "Near Point Factor in Telescope vs Microscope",
    "wrongAssumption": "Using (1 + D/f_e) for a telescope or (1 + f_e/D) for a microscope.",
    "correctRule": "Compound microscope near-point factor: (1 + D/f_e). Astronomical telescope near-point factor: (1 + f_e/D). D is in the numerator for microscope, and in the denominator for telescope!",
    "trapScenario": "Plugging D/f_e into a telescope formula yields huge erroneous magnification numbers.",
    "description": "The eyepiece angular magnification geometry differs because the intermediate image source is at infinity vs near point."
  },
  {
    "id": "opt-trap-027",
    "category": "Telescope Tube Length",
    "severity": "medium",
    "title": "Telescope Length in Normal Adjustment vs Near Point",
    "wrongAssumption": "Assuming telescope tube length is always L = f_o + f_e.",
    "correctRule": "Normal adjustment (image at infinity): L = f_o + f_e. Near point adjustment (image at D): L_D = f_o + u_e = f_o + (f_e D)/(f_e + D) < f_o + f_e. The tube is slightly shorter!",
    "trapScenario": "Calculating tube length when viewing at D = 25 cm by using f_o + f_e.",
    "description": "To push the final virtual image from infinity inward to D, the eyepiece must be racked inward closer to the objective."
  },
  {
    "id": "opt-trap-028",
    "category": "Telescope Resolution",
    "severity": "high",
    "title": "Equating Magnification with Resolving Power",
    "wrongAssumption": "Believing that increasing eyepiece magnification allows a telescope to separate arbitrarily close binary stars.",
    "correctRule": "Resolving power is determined entirely by the objective aperture diameter D_obj (RP = D_obj / 1.22 \\lambda). Excessive magnification without large aperture merely magnifies blurry diffraction Airy disks (empty magnification).",
    "trapScenario": "A commercial cheap telescope advertises '1000x magnification' with a 50 mm aperture; images are blurry and unresolvable.",
    "description": "Diffraction sets the fundamental physical limit of angular separation, regardless of eyepiece magnification."
  },
  {
    "id": "opt-trap-029",
    "category": "Displacement Method",
    "severity": "high",
    "title": "Screen-Object Distance in Bessel's Method",
    "wrongAssumption": "Attempting to obtain real images on a screen with D < 4f.",
    "correctRule": "In Bessel's lens displacement method, real images on a fixed screen exist if and only if the screen-object distance D >= 4f. If D < 4f, no real image can form on the screen for any position of the convex lens.",
    "trapScenario": "Given f = 15 cm and screen at D = 50 cm: candidate tries to calculate displacement d; since 50 < 4(15) = 60 cm, d is imaginary!",
    "description": "Quadratic discriminant for lens conjugate positions is \\Delta = D(D - 4f); real roots require D >= 4f."
  },
  {
    "id": "opt-trap-030",
    "category": "Silvered Lenses",
    "severity": "high",
    "title": "Sign of Mirror Power in Silvered Lenses",
    "wrongAssumption": "Writing P_eq = 2P_L - P_M.",
    "correctRule": "Optical powers add directly: P_eq = 2P_L + P_M. The equivalent focal length of the mirror system is F_eq = -1 / P_eq (since a converging mirror has negative focal length under Cartesian convention).",
    "trapScenario": "Calculating silvered plano-convex lens focal length with wrong sign leads to convex mirror behavior instead of concave.",
    "description": "Light passes through the lens twice and reflects once; each interaction adds focusing vergence."
  },
  {
    "id": "opt-trap-031",
    "category": "Spherical Aberration",
    "severity": "medium",
    "title": "Monochromatic Light Cannot Eliminate Spherical Aberration",
    "wrongAssumption": "Believing that using monochromatic sodium light removes spherical aberration.",
    "correctRule": "Spherical aberration is purely GEOMETRICAL, caused by marginal rays refracting/reflecting more strongly than paraxial rays on spherical surfaces. It exists for monochromatic light. Only CHROMATIC aberration is eliminated by monochromatic light.",
    "trapScenario": "An exam question asks which aberration is eliminated by monochromatic light; chromatic aberration is eliminated, spherical aberration is NOT.",
    "description": "Spherical geometry fails parabolic/aplanatic focusing regardless of optical wavelength."
  },
  {
    "id": "opt-trap-032",
    "category": "Reflecting Telescopes",
    "severity": "high",
    "title": "Chromatic Aberration in Reflecting Telescopes",
    "wrongAssumption": "Assuming reflecting telescopes suffer from chromatic aberration like refractors.",
    "correctRule": "Reflection obeys i = r independently of wavelength (c is not involved in reflection law). Reflecting objective mirrors have ZERO chromatic aberration across all wavelengths.",
    "trapScenario": "Selecting chromatic aberration as a drawback of Newtonian telescopes; it is completely absent.",
    "description": "Dispersion occurs only during refraction across interfaces where light speed changes."
  },
  {
    "id": "opt-trap-033",
    "category": "Plane Mirror Image",
    "severity": "low",
    "title": "Plane Mirror Magnification Sign",
    "wrongAssumption": "Calling plane mirror magnification -1 because it inverts laterally.",
    "correctRule": "Transverse magnification is m = +1 because the image is upright (erect). Lateral inversion is front-to-back reversal, not transverse vertical inversion.",
    "trapScenario": "Answering m = -1 for a flat dressing mirror.",
    "description": "Erect orientation strictly defines positive linear magnification m = +1."
  },
  {
    "id": "opt-trap-034",
    "category": "Rotated Mirror",
    "severity": "medium",
    "title": "Mirror Rotation vs Reflected Ray Rotation",
    "wrongAssumption": "Assuming that rotating a plane mirror by angle \\theta rotates the reflected ray by \\theta.",
    "correctRule": "For a fixed incident ray, rotating a plane mirror by angle \\theta rotates the normal by \\theta, which rotates the reflected ray by 2\\theta in the same direction.",
    "trapScenario": "In an optical galvanometer mirror rotated by 5 deg, the reflected spot rotates by 10 deg, not 5 deg.",
    "description": "Change in incidence angle is \\Delta i = \\theta; change in reflection angle is \\Delta r = \\theta; total deflection change is 2\\theta."
  },
  {
    "id": "opt-trap-035",
    "category": "Newton's Formula",
    "severity": "medium",
    "title": "Origin for Newton's Coordinates x_1 and x_2",
    "wrongAssumption": "Measuring x_1 and x_2 from the lens optical centre O or mirror pole P.",
    "correctRule": "In Newton's formula x_1 x_2 = f^2, x_1 is measured from the primary focus F_1 and x_2 is measured from the secondary focus F_2.",
    "trapScenario": "Plugging coordinates measured from the lens center directly into x_1 x_2 = f^2.",
    "description": "Newtonian conjugate coordinates shift the origin from vertex/pole to the principal focal points."
  },
  {
    "id": "opt-trap-036",
    "category": "Fish-Eye Horizon",
    "severity": "medium",
    "title": "Fish Vision of Terrestrial Objects",
    "wrongAssumption": "Assuming an underwater fish can see a full 180 deg horizon above water spread across 180 deg.",
    "correctRule": "Due to refraction and total internal reflection, the entire 180 deg hemispherical terrestrial world above water is compressed into a cone of half-angle equal to the critical angle (2 i_c ~ 97.2 deg) for an underwater observer.",
    "trapScenario": "Describing the angular window of a fish as 180 deg; it is restricted to 2 i_c = 97.2 deg.",
    "description": "Rays from horizon (i = 90 deg) refract into water at r = i_c = 48.6 deg."
  },
  {
    "id": "opt-trap-037",
    "category": "Optical Fibres",
    "severity": "high",
    "title": "Core vs Cladding Index Requirement",
    "wrongAssumption": "Designing an optical fibre with n_core < n_cladding.",
    "correctRule": "For total internal reflection to occur along the core, the core must be optically DENSER than the cladding: n_core > n_cladding ALWAYS.",
    "trapScenario": "Selecting a material pair where cladding index exceeds core index; light refracts out of the core and is lost.",
    "description": "Light guidance relies on repeated TIR at the core-cladding boundary."
  },
  {
    "id": "opt-trap-038",
    "category": "Prism Geometry",
    "severity": "medium",
    "title": "Sum of Internal Prism Angles",
    "wrongAssumption": "Thinking r_1 + r_2 = 90 deg or 180 deg.",
    "correctRule": "The internal refraction angles strictly sum to the prism apex angle: r_1 + r_2 = A.",
    "trapScenario": "Calculating r_2 using 90 - r_1 for an equilateral 60 deg prism instead of 60 - r_1.",
    "description": "Normals meet at an angle of 180 - A, making the base triangle angles r_1 + r_2 = A."
  },
  {
    "id": "opt-trap-039",
    "category": "Rainbows",
    "severity": "medium",
    "title": "Internal Reflection inside Raindrops is NOT Total Internal Reflection",
    "wrongAssumption": "Calling the reflection inside a raindrop 'total internal reflection'.",
    "correctRule": "Light strikes the rear inner surface of a raindrop at ~40 deg, which is LESS than the water-air critical angle i_c = 48.6 deg. The reflection is ordinary partial reflection (Fresnel reflection), which is why rainbows are faint and most light escapes out the back.",
    "trapScenario": "A true/false question: 'Primary rainbow involves total internal reflection inside raindrops'. Answer is FALSE.",
    "description": "TIR does not occur because incidence angle is below critical angle."
  },
  {
    "id": "opt-trap-040",
    "category": "Chromatic Aberration",
    "severity": "high",
    "title": "Achromatic Doublet with Identical Glasses",
    "wrongAssumption": "Trying to make an achromatic doublet using two convex and concave lenses of the same glass.",
    "correctRule": "The condition for achromatism is \\omega_1/f_1 + \\omega_2/f_2 = 0. If \\omega_1 = \\omega_2 (same glass), then f_1 = -f_2, so 1/f_eq = 1/f_1 + 1/f_2 = 0 (a flat glass plate of zero power!). An achromatic lens requires two DIFFERENT types of glass (e.g. crown and flint).",
    "trapScenario": "An exam question asks if crown glass alone can form an achromatic doublet in contact. The answer is NO.",
    "description": "Dispersive powers must differ so chromatic dispersion cancels while net focusing power survives."
  },
  {
    "id": "opt-trap-041",
    "category": "Sign Conventions",
    "severity": "low",
    "title": "Transverse vs Longitudinal Distances",
    "wrongAssumption": "Using the principal axis sign convention for perpendicular object/image heights.",
    "correctRule": "Heights above the principal axis are POSITIVE; heights below the principal axis are NEGATIVE. This is independent of whether the ray travels left or right.",
    "trapScenario": "Assigning negative height to an erect virtual image behind a mirror.",
    "description": "Vertical coordinates follow standard y-axis rules."
  },
  {
    "id": "opt-trap-042",
    "category": "Wave Optics Scope",
    "severity": "critical",
    "title": "Confusing Ray Optics with Wave Optics Phenomena",
    "wrongAssumption": "Explaining lens diffraction or anti-reflective coating interference inside Ray Optics.",
    "correctRule": "Ray optics is the geometrical limit \\lambda \\to 0 where light travels in straight rays. Interference, diffraction, and wave polarization belong strictly to Wave Optics (Chapter 24).",
    "trapScenario": "Attempting to explain the resolution of a microscope using ray tracing alone without diffraction criteria.",
    "description": "Keep geometric ray principles cleanly separated from wave interference theory."
  },
  {
    "id": "opt-trap-043",
    "category": "Paraxial Approximation",
    "severity": "medium",
    "title": "Paraxial Ray Validity Limits",
    "wrongAssumption": "Assuming 1/v - 1/u = 1/f holds for wide-aperture lenses with rays striking at 45 degrees.",
    "correctRule": "Gaussian optics assumes paraxial rays where \\sin\\theta \\approx \\tan\\theta \\approx \\theta. Wide-angle rays suffer from spherical aberration, coma, and astigmatism.",
    "trapScenario": "Using paraxial formulas to locate the focal spot of marginal rays in a wide-aperture hemisphere.",
    "description": "Paraxial approximation is accurate to first order in Taylor expansion of trigonometric functions."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-opt-a",
    "title": "Test A \u2014 Concave Mirror Center of Curvature Imaging",
    "module": "Module 01: Spherical Mirrors",
    "given": "f = -15 cm, u = -30 cm (object placed at center of curvature C = 2f)",
    "formula": "\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}, \\quad m = -\\frac{v}{u}",
    "calculation": "1/v = 1/(-15) - 1/(-30) = -1/15 + 1/30 = -1/30 => v = -30 cm; m = -(-30)/(-30) = -1.0",
    "result": "v = -30 cm, m = -1.0",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Real, inverted image formed at C of identical size (|m| = 1). Validates standard symmetric reflection point."
  },
  {
    "id": "test-opt-b",
    "title": "Test B \u2014 Convex Mirror Always Diminished Virtual Image",
    "module": "Module 01: Spherical Mirrors",
    "given": "f = +20 cm, u = -30 cm",
    "formula": "v = \\frac{f u}{u - f}, \\quad m = -\\frac{v}{u}",
    "calculation": "v = (+20)(-30) / (-30 - 20) = -600 / -50 = +12.0 cm; m = -(+12.0) / (-30) = +0.40",
    "result": "v = +12.0 cm, m = +0.40",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Virtual image behind mirror (v > 0), erect (m > 0), diminished (|m| < 1). Proves rear-view mirror behavior."
  },
  {
    "id": "test-opt-c",
    "title": "Test C \u2014 Concave Mirror Magnified Inverted Real Image",
    "module": "Module 01: Spherical Mirrors",
    "given": "f = -12 cm, u = -18 cm (between C = -24 cm and F = -12 cm)",
    "formula": "v = \\frac{f u}{u - f}, \\quad m = -\\frac{v}{u}",
    "calculation": "v = (-12)(-18) / (-18 - (-12)) = +216 / -6 = -36.0 cm; m = -(-36)/(-18) = -2.0",
    "result": "v = -36.0 cm, m = -2.0",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Real, inverted image formed beyond C at distance 36 cm with 2x enlargement."
  },
  {
    "id": "test-opt-d",
    "title": "Test D \u2014 Concave Mirror Object at Focal Point (Infinity Limit)",
    "module": "Module 01: Spherical Mirrors",
    "given": "f = -15 cm, u = -15 cm (object exactly at principal focus F)",
    "formula": "\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}",
    "calculation": "1/v = 1/(-15) - 1/(-15) = 0 => v -> \\infty",
    "result": "v -> \\pm \\infty, parallel reflected beam",
    "unit": "m",
    "keyTakeaway": "Reflected rays emerge strictly parallel to each other. System functions as a spotlight searchlight collimator."
  },
  {
    "id": "test-opt-e",
    "title": "Test E \u2014 Snell's Law Air-to-Glass Refraction",
    "module": "Module 02: Refraction",
    "given": "n_1 = 1.0 (air), n_2 = 1.5 (glass), i = 30.0 deg",
    "formula": "\\sin r = \\frac{n_1}{n_2} \\sin i",
    "calculation": "\\sin r = (1.0 / 1.5) \\sin 30^\\circ = (2/3)(0.5) = 1/3 \\approx 0.3333 => r = \\arcsin(0.3333) \\approx 19.4712^\\circ",
    "result": "r = 19.47",
    "unit": "deg",
    "keyTakeaway": "Light bends toward the normal (19.47 deg < 30.0 deg) upon entering an optically denser medium."
  },
  {
    "id": "test-opt-f",
    "title": "Test F \u2014 Phase Speed of Light in Crown Glass",
    "module": "Module 02: Refraction",
    "given": "n = 1.50, c = 2.99792458 x 10^8 m/s",
    "formula": "v = \\frac{c}{n}",
    "calculation": "v = (3.00 x 10^8) / 1.50 = 2.00 x 10^8 m/s",
    "result": "v = 2.00 x 10^8",
    "unit": "m/s",
    "keyTakeaway": "Light propagates 33.3% slower in crown glass than in vacuum."
  },
  {
    "id": "test-opt-g",
    "title": "Test G \u2014 Wavelength Contraction in Transparent Medium",
    "module": "Module 02: Refraction",
    "given": "\\lambda_0 = 600.0 nm (vacuum orange-yellow light), n = 1.50",
    "formula": "\\lambda = \\frac{\\lambda_0}{n}, \\quad f = \\frac{c}{\\lambda_0} = \\text{const}",
    "calculation": "\\lambda = 600.0 / 1.50 = 400.0 nm; f = (3.00 x 10^8)/(600 x 10^-9) = 5.00 x 10^14 Hz (unchanged)",
    "result": "\\lambda = 400.0 nm, f = 5.00 x 10^14 Hz",
    "unit": "nm / Hz",
    "keyTakeaway": "Wavelength contracts to 400 nm inside the medium while optical frequency remains strictly invariant."
  },
  {
    "id": "test-opt-h",
    "title": "Test H \u2014 Apparent Depth of Submerged Object",
    "module": "Module 02: Refraction",
    "given": "Real depth d = 12.0 cm, medium index n = 1.50 (glass/oil), observer in air (n_1 = 1.0)",
    "formula": "d' = \\frac{d}{n}, \\quad \\Delta d = d - d'",
    "calculation": "d' = 12.0 / 1.50 = 8.0 cm; \\Delta d = 12.0 - 8.0 = 4.0 cm upward shift",
    "result": "d' = 8.0 cm, \\Delta d = 4.0 cm",
    "unit": "cm",
    "keyTakeaway": "Under near-normal viewing, the mark appears 4 cm closer to the surface (at 8 cm apparent depth)."
  },
  {
    "id": "test-opt-i",
    "title": "Test I \u2014 Lateral Displacement through a Parallel Glass Slab",
    "module": "Module 02: Refraction",
    "given": "Thickness t = 6.0 cm, i = 45.0 deg, slab index n = 1.50 in air",
    "formula": "s = \\frac{t \\sin(i - r)}{\\cos r}, \\quad \\sin r = \\frac{\\sin i}{n}",
    "calculation": "\\sin r = \\sin 45^\\circ / 1.50 = 0.7071 / 1.50 = 0.4714 => r = 28.1255^\\circ; \\cos r = 0.8819; i - r = 16.8745^\\circ; \\sin(16.8745^\\circ) = 0.2903; s = 6.0 \\times 0.2903 / 0.8819 = 1.9749 cm",
    "result": "s = 1.975",
    "unit": "cm",
    "keyTakeaway": "Emergent ray is perfectly parallel to incident ray, shifted laterally by 1.975 cm."
  },
  {
    "id": "test-opt-j",
    "title": "Test J \u2014 Critical Angle for Glass-Air Interface",
    "module": "Module 03: Total Internal Reflection",
    "given": "n_1 = 1.50 (glass), n_2 = 1.00 (air)",
    "formula": "\\sin i_c = \\frac{n_2}{n_1} \\implies i_c = \\arcsin(1/1.50)",
    "calculation": "\\sin i_c = 1 / 1.5 = 2/3 \\approx 0.6667 => i_c = \\arcsin(0.6667) = 41.8103^\\circ",
    "result": "i_c = 41.81",
    "unit": "deg",
    "keyTakeaway": "Any internal ray striking at an angle greater than 41.81 deg undergoes complete total internal reflection."
  },
  {
    "id": "test-opt-k",
    "title": "Test K \u2014 Refraction Below Critical Angle (No TIR)",
    "module": "Module 03: Total Internal Reflection",
    "given": "n_1 = 1.50, n_2 = 1.00, i = 30.0 deg (< i_c = 41.81 deg)",
    "formula": "\\sin r = \\frac{n_1}{n_2} \\sin i",
    "calculation": "\\sin r = 1.50 \\times \\sin 30^\\circ = 1.50 \\times 0.5 = 0.75 => r = \\arcsin(0.75) = 48.59^\\circ",
    "result": "r = 48.59 deg (Refraction occurs, no TIR)",
    "unit": "deg",
    "keyTakeaway": "Because i < i_c, refracted ray escapes into air bent away from normal; partial reflection occurs."
  },
  {
    "id": "test-opt-l",
    "title": "Test L \u2014 Total Internal Reflection Above Critical Angle",
    "module": "Module 03: Total Internal Reflection",
    "given": "n_1 = 1.50, n_2 = 1.00, i = 50.0 deg (> i_c = 41.81 deg)",
    "formula": "\\sin r = \\frac{n_1}{n_2} \\sin i",
    "calculation": "\\sin r = 1.50 \\times \\sin 50^\\circ = 1.50 \\times 0.7660 = 1.149 > 1.0 (no real refraction angle)",
    "result": "TIR state active, 100% specular reflection at r_refl = 50.0 deg",
    "unit": "dimensionless / deg",
    "keyTakeaway": "Snell's law yields no real refracted angle; 100% of incident light is reflected internally."
  },
  {
    "id": "test-opt-m",
    "title": "Test M \u2014 Numerical Aperture of Optical Fibre",
    "module": "Module 03: Total Internal Reflection",
    "given": "n_{\\text{core}} = 1.50, n_{\\text{cladding}} = 1.48, n_0 = 1.0 (air)",
    "formula": "\\text{NA} = \\sqrt{n_{\\text{core}}^2 - n_{\\text{cladding}}^2}, \\quad \\theta_a = \\arcsin(\\text{NA})",
    "calculation": "\\text{NA} = \\sqrt{1.50^2 - 1.48^2} = \\sqrt{2.25 - 2.1904} = \\sqrt{0.0596} = 0.24413; \\theta_a = \\arcsin(0.24413) = 14.130^\\circ",
    "result": "NA = 0.2441, \\theta_a = 14.13",
    "unit": "dimensionless / deg",
    "keyTakeaway": "Fibre guides light launched within a cone of half-angle 14.13 deg (total cone 28.26 deg)."
  },
  {
    "id": "test-opt-n",
    "title": "Test N \u2014 Refraction at Single Spherical Surface",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "n_1 = 1.0, n_2 = 1.5, u = -60.0 cm, R = +20.0 cm",
    "formula": "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}, \\quad m = \\frac{n_1 v}{n_2 u}",
    "calculation": "1.5/v - 1.0/(-60) = (1.5 - 1.0)/20 => 1.5/v + 1/60 = 0.5/20 = 1/40 => 1.5/v = 1/40 - 1/60 = 1/120 => v = 1.5 x 120 = +180.0 cm; m = (1.0 x 180)/(1.5 x -60) = 180 / -90 = -2.0",
    "result": "v = +180.0 cm, m = -2.0",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Real inverted image formed at 180 cm inside the glass with 2x magnification."
  },
  {
    "id": "test-opt-o",
    "title": "Test O \u2014 Convex Lens Real Magnified Image Formation",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "f = +20.0 cm, u = -30.0 cm (between F and 2F)",
    "formula": "\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}, \\quad m = \\frac{v}{u}",
    "calculation": "1/v = 1/20 + 1/(-30) = 1/20 - 1/30 = 1/60 => v = +60.0 cm; m = (+60)/(-30) = -2.0",
    "result": "v = +60.0 cm, m = -2.0",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Real image formed beyond 2F on the opposite side, inverted (m < 0), enlarged 2x."
  },
  {
    "id": "test-opt-p",
    "title": "Test P \u2014 Concave Lens Virtual Diminished Image",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "f = -15.0 cm, u = -30.0 cm",
    "formula": "v = \\frac{f u}{u + f}, \\quad m = \\frac{v}{u}",
    "calculation": "v = (-15)(-30) / (-30 + (-15)) = +450 / -45 = -10.0 cm; m = (-10)/(-30) = +0.3333",
    "result": "v = -10.0 cm, m = +1/3",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Virtual image formed on same side as object, erect (m > 0), diminished to one-third height."
  },
  {
    "id": "test-opt-q",
    "title": "Test Q \u2014 Convex Lens as Magnifying Glass (Virtual Image)",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "f = +20.0 cm, u = -10.0 cm (object inside principal focus)",
    "formula": "v = \\frac{f u}{u + f}, \\quad m = \\frac{v}{u}",
    "calculation": "v = (20)(-10) / (-10 + 20) = -200 / 10 = -20.0 cm; m = (-20)/(-10) = +2.0",
    "result": "v = -20.0 cm, m = +2.0",
    "unit": "cm / dimensionless",
    "keyTakeaway": "Virtual erect image formed on same side at 20 cm with 2x enlargement (simple magnifier mode)."
  },
  {
    "id": "test-opt-r",
    "title": "Test R \u2014 Positive Optical Power of Converging Lens",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "f = +0.25 m = +25.0 cm",
    "formula": "P = \\frac{1}{f}",
    "calculation": "P = 1 / 0.25 = +4.00 D",
    "result": "P = +4.00",
    "unit": "Dioptre (D)",
    "keyTakeaway": "A 25 cm convex lens provides +4.0 dioptres of convergence."
  },
  {
    "id": "test-opt-s",
    "title": "Test S \u2014 Negative Optical Power of Diverging Lens",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "f = -0.50 m = -50.0 cm",
    "formula": "P = \\frac{1}{f}",
    "calculation": "P = 1 / (-0.50) = -2.00 D",
    "result": "P = -2.00",
    "unit": "Dioptre (D)",
    "keyTakeaway": "A 50 cm concave lens provides -2.0 dioptres of divergence (typical myopia correction)."
  },
  {
    "id": "test-opt-t",
    "title": "Test T \u2014 Thin Lenses in Contact Power Addition",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "P_1 = +5.0 D (f_1 = +20 cm), P_2 = -2.0 D (f_2 = -50 cm)",
    "formula": "P_{\\text{eq}} = P_1 + P_2, \\quad f_{\\text{eq}} = \\frac{1}{P_{\\text{eq}}}",
    "calculation": "P_eq = +5.0 + (-2.0) = +3.00 D; f_eq = 1 / 3.00 = 0.3333 m = +33.33 cm",
    "result": "P_eq = +3.00 D, f_eq = +33.33 cm",
    "unit": "D / cm",
    "keyTakeaway": "Net system behaves as a converging lens of focal length 33.33 cm."
  },
  {
    "id": "test-opt-u",
    "title": "Test U \u2014 Lens Maker's Formula for Symmetrical Biconvex Lens",
    "module": "Module 04: Spherical Refraction & Lenses",
    "given": "Crown glass n = 1.50, R_1 = +20.0 cm, R_2 = -20.0 cm in air",
    "formula": "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    "calculation": "1/f = (1.50 - 1)(1/20 - (-1/20)) = 0.50 x (2/20) = 0.50 x 0.10 = 0.05 cm^-1 => f = +20.0 cm; P = 100/20 = +5.0 D",
    "result": "f = +20.0 cm, P = +5.0 D",
    "unit": "cm / D",
    "keyTakeaway": "For crown glass (n = 1.50), equiconvex focal length equals surface radius (f = R)."
  },
  {
    "id": "test-opt-v",
    "title": "Test V \u2014 Prism Angle and Deviation Geometry",
    "module": "Module 05: Refraction through a Prism",
    "given": "A = 60.0 deg, i = 45.0 deg, e = 50.0 deg",
    "formula": "\\delta = i + e - A, \\quad r_1 + r_2 = A",
    "calculation": "\\delta = 45.0 + 50.0 - 60.0 = 35.0 deg; r_1 + r_2 = 60.0 deg",
    "result": "\\delta = 35.0 deg, r_1 + r_2 = 60.0 deg",
    "unit": "deg",
    "keyTakeaway": "Direct verification that total deviation equals sum of outer angles minus apex angle."
  },
  {
    "id": "test-opt-w",
    "title": "Test W \u2014 Prism Minimum Deviation Angle for Crown Glass",
    "module": "Module 05: Refraction through a Prism",
    "given": "Equilateral prism A = 60.0 deg, n = 1.50 in air",
    "formula": "n = \\frac{\\sin((A + \\delta_m)/2)}{\\sin(A/2)} \\implies \\delta_m = 2\\arcsin(n \\sin(A/2)) - A",
    "calculation": "\\sin(A/2) = \\sin 30^\\circ = 0.50; n \\sin 30^\\circ = 1.50 x 0.50 = 0.75; \\arcsin(0.75) = 48.5904^\\circ; \\delta_m = 2(48.5904^\\circ) - 60.0^\\circ = 97.1808^\\circ - 60.0^\\circ = 37.1808^\\circ",
    "result": "\\delta_m = 37.18",
    "unit": "deg",
    "keyTakeaway": "Minimum deviation angle for 60 deg crown glass prism is 37.18 deg at symmetric incidence i_m = 48.59 deg."
  },
  {
    "id": "test-opt-x",
    "title": "Test X \u2014 Small-Angle (Thin) Prism Deviation",
    "module": "Module 05: Refraction through a Prism",
    "given": "A = 5.0 deg, n = 1.50 in air",
    "formula": "\\delta \\approx (n - 1)A",
    "calculation": "\\delta = (1.50 - 1.0)(5.0^\\circ) = 0.50 \\times 5.0^\\circ = 2.50^\\circ",
    "result": "\\delta = 2.50",
    "unit": "deg",
    "keyTakeaway": "Deviation of thin prism is exactly 2.5 deg (half the apex angle) regardless of small incidence changes."
  },
  {
    "id": "test-opt-y",
    "title": "Test Y \u2014 Angular Dispersion Across Visible Spectrum",
    "module": "Module 05: Refraction through a Prism",
    "given": "A = 6.0 deg, n_v = 1.530 (violet), n_r = 1.514 (red)",
    "formula": "\\theta = (n_v - n_r)A",
    "calculation": "\\theta = (1.530 - 1.514)(6.0^\\circ) = 0.016 \\times 6.0^\\circ = 0.096^\\circ \\approx 5.76\\text{ arcmin}",
    "result": "\\theta = 0.096 deg (5.76 arcmin)",
    "unit": "deg",
    "keyTakeaway": "Violet deviates more than red by 0.096 deg, producing visible color separation."
  },
  {
    "id": "test-opt-z",
    "title": "Test Z \u2014 Simple Microscope Magnifying Power",
    "module": "Module 06: Optical Instruments",
    "given": "f = 5.0 cm, standard near point D = 25.0 cm",
    "formula": "M_\\infty = \\frac{D}{f}, \\quad M_D = 1 + \\frac{D}{f}",
    "calculation": "M_\\infty = 25.0 / 5.0 = 5.00x (relaxed eye); M_D = 1 + 25.0/5.0 = 1 + 5.0 = 6.00x (near point)",
    "result": "M_\\infty = 5.00x, M_D = 6.00x",
    "unit": "dimensionless ratio",
    "keyTakeaway": "Near-point magnification is exactly 1 unit greater than relaxed-eye magnification."
  },
  {
    "id": "test-opt-aa",
    "title": "Test AA \u2014 Compound Microscope Magnification",
    "module": "Module 06: Optical Instruments",
    "given": "f_o = 1.0 cm, f_e = 2.5 cm, optical tube length L = 16.0 cm, D = 25.0 cm",
    "formula": "M_\\infty \\approx -\\frac{L}{f_o}\\frac{D}{f_e}, \\quad M_D \\approx -\\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)",
    "calculation": "m_o = -16.0 / 1.0 = -16; M_{e,\\infty} = 25 / 2.5 = 10 => M_\\infty = -16 x 10 = -160x; M_{e,D} = 1 + 10 = 11 => M_D = -16 x 11 = -176x",
    "result": "M_\\infty = -160x, M_D = -176x",
    "unit": "dimensionless ratio",
    "keyTakeaway": "Produces 160x to 176x enlargement; minus sign indicates inverted final image relative to specimen."
  },
  {
    "id": "test-opt-ab",
    "title": "Test AB \u2014 Astronomical Telescope Normal Adjustment",
    "module": "Module 06: Optical Instruments",
    "given": "f_o = 100.0 cm, f_e = 5.0 cm, distant star viewing",
    "formula": "M_\\infty = -\\frac{f_o}{f_e}, \\quad L = f_o + f_e",
    "calculation": "|M_\\infty| = 100.0 / 5.0 = 20.0x; L = 100.0 + 5.0 = 105.0 cm",
    "result": "|M| = 20.0x, L = 105.0 cm",
    "unit": "dimensionless / cm",
    "keyTakeaway": "Magnifies visual angle 20x for relaxed eye; total physical barrel length is 105 cm."
  },
  {
    "id": "test-opt-ac",
    "title": "Test AC \u2014 Astronomical Telescope Near-Point Adjustment",
    "module": "Module 06: Optical Instruments",
    "given": "f_o = 100.0 cm, f_e = 5.0 cm, near point D = 25.0 cm",
    "formula": "M_D = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right), \\quad L_D = f_o + \\frac{f_e D}{f_e + D}",
    "calculation": "|M_D| = (100/5)(1 + 5/25) = 20 x (1 + 0.2) = 24.0x; L_D = 100 + (5 x 25)/(5 + 25) = 100 + 125/30 = 100 + 4.167 = 104.167 cm",
    "result": "|M_D| = 24.0x, L_D = 104.17 cm",
    "unit": "dimensionless / cm",
    "keyTakeaway": "Magnification increases to 24x at expense of racking eyepiece inward by 0.83 cm."
  },
  {
    "id": "test-opt-ad",
    "title": "Test AD \u2014 Mirror vs Lens Magnification Sign Parity Check",
    "module": "Module 01 & 04 Synthesis",
    "given": "u = -30.0 cm, v = +60.0 cm (real object, image at +60 cm)",
    "formula": "m_{\\text{mirror}} = -\\frac{v}{u}, \\quad m_{\\text{lens}} = +\\frac{v}{u}",
    "calculation": "m_mirror = -(+60) / (-30) = +2.0 (erect virtual mirror image behind mirror); m_lens = (+60) / (-30) = -2.0 (inverted real lens image to right)",
    "result": "m_mirror = +2.0, m_lens = -2.0",
    "unit": "dimensionless",
    "keyTakeaway": "Identical signed coordinates produce OPPOSITE signs in magnification due to the fundamental -v/u vs +v/u formula distinction."
  },
  {
    "id": "test-opt-ae",
    "title": "Test AE \u2014 Division-by-Zero and Boundary Defense Check",
    "module": "Robustness & Numerical Safety",
    "given": "Lens with object at focus (u = -f) or focal length f = 0",
    "formula": "v = \\frac{f u}{u + f}",
    "calculation": "When u -> -f, denominator -> 0. System must catch division by zero and cleanly return v = Infinity / parallel rays without NaN crash.",
    "result": "Safe clamped state: 'Image at Infinity (Parallel Rays)'",
    "unit": "status",
    "keyTakeaway": "All interactive calculators and formula widgets safely handle focal asymptotes, critical TIR thresholds, and planar infinity limits."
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
  adaptObjectTable('t01', 'T01: Spherical Mirrors Master', 'Concave vs convex mirror formulas, focal signs, and ray geometry', TABLE_01_SPHERICAL_MIRRORS, '1/v + 1/u = 1/f and f = R/2. Concave has f < 0; convex has f > 0.'),
  adaptObjectTable('t02', 'T02: Image Formation by Concave & Convex Mirrors', 'Object positions, real vs virtual, magnification signs, and applications', TABLE_02_MIRROR_IMAGE_FORMATION, 'Convex mirrors always form virtual, erect, and diminished images for all real objects.'),
  adaptObjectTable('t03', 'T03: Refraction Laws & Snell Law Master', 'Refractive index, wavelength/velocity scaling, and apparent depth', TABLE_03_REFRACTION, 'Snell law: n_1 sin(i) = n_2 sin(r). Frequency remains constant across refraction.'),
  adaptObjectTable('t04', 'T04: Total Internal Reflection & Optical Fibres', 'Critical angle, transmission conditions, acceptance angle, and core/cladding', TABLE_04_TIR_FIBRES, 'TIR requires light traveling from denser to rarer medium with i > i_c = arcsin(n_2 / n_1).'),
  adaptObjectTable('t05', 'T05: Lens Maker Formula & Power', 'Radii of curvature, focal length, refractive index, and lens combinations', TABLE_05_SPHERICAL_LENSES, '1/f = (n - 1)(1/R_1 - 1/R_2). Power P = 1/f(m) in dioptres.'),
  adaptObjectTable('t06', 'T06: Convex & Concave Lens Image Formation', 'Real vs virtual regimes, image positions, and magnification trends', TABLE_06_LENS_IMAGE_FORMATION, 'Concave lens always produces virtual, erect, and diminished images.'),
  adaptObjectTable('t07', 'T07: Prism Refraction & Minimum Deviation', 'Prism formula, angle of deviation, dispersion, and Cauchy relation', TABLE_07_PRISM_DISPERSION, 'n = sin((A + D_m)/2) / sin(A/2). Shorter wavelengths deviate more.'),
  adaptObjectTable('t08', 'T08: Simple, Compound Microscope & Telescopes', 'Magnifying power, near point vs normal adjustment, and tube length', TABLE_08_OPTICAL_INSTRUMENTS, 'Compound microscope: M = (L / f_o)(D / f_e); Astronomical telescope: M = f_o / f_e.')
];
