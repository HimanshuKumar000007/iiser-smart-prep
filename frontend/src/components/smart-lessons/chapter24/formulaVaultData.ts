// =======================================================================
// IISER SmartPrep — Chapter 24: Wave Optics
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 10 • IISER IAT 2026 Official Syllabus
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
    "title": "Huygens' Principle",
    "shortTitle": "Huygens' Principle",
    "cardCount": 16,
    "icon": "Waves",
    "accent": "amber"
  },
  {
    "id": "mod-2",
    "number": 2,
    "title": "Refraction and Reflection of Plane Waves Using Huygens' Principle",
    "shortTitle": "Reflection & Refraction",
    "cardCount": 14,
    "icon": "Split",
    "accent": "sky"
  },
  {
    "id": "mod-3",
    "number": 3,
    "title": "Coherent and Incoherent Addition of Waves",
    "shortTitle": "Wave Superposition",
    "cardCount": 16,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "mod-4",
    "number": 4,
    "title": "Interference of Light Waves and Young's Experiment",
    "shortTitle": "Young's Experiment (YDSE)",
    "cardCount": 22,
    "icon": "CircleDot",
    "accent": "cyan"
  },
  {
    "id": "mod-5",
    "number": 5,
    "title": "Diffraction",
    "shortTitle": "Diffraction",
    "cardCount": 16,
    "icon": "Maximize2",
    "accent": "purple"
  },
  {
    "id": "mod-6",
    "number": 6,
    "title": "Polarisation",
    "shortTitle": "Polarisation",
    "cardCount": 16,
    "icon": "Compass",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "ch24-m01-001",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Physics",
    "title": "Wavefront Definition and Equal-Phase Surface",
    "latex": "\\phi(\\vec{r}, t) = \\vec{k} \\cdot \\vec{r} - \\omega t + \\phi_0 = \\text{constant}",
    "description": "A wavefront is the continuous locus of all neighboring points in a medium that vibrate in the exact same phase of wave disturbance at any given instant.",
    "variables": [
      {
        "symbol": "\\phi",
        "meaning": "Total instantaneous wave phase",
        "unit": "rad"
      },
      {
        "symbol": "\\vec{r}",
        "meaning": "Position vector of wavefront surface points",
        "unit": "m"
      },
      {
        "symbol": "\\vec{k}",
        "meaning": "Wave vector indicating propagation direction",
        "unit": "rad/m"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency of the wave disturbance",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Continuous wave disturbance in a homogeneous isotropic medium",
      "Monochromatic or steady single-frequency source",
      "Coherent wave progression without turbulent phase perturbation"
    ],
    "examApplication": "Used in IISER IAT conceptual questions testing phase coherence across expanding wave surfaces and distinguishing wavefronts from rays.",
    "iiserTips": "Phase difference between any two arbitrary points located on the exact same wavefront is identically zero (\u0394\u03c6 = 0).",
    "commonTrap": "Never assume points on a wavefront have different phases; all points on a wavefront oscillate in perfect unison.",
    "crossRefs": [
      "ch24-m01-002",
      "ch24-m01-003",
      "ch24-m01-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-002",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wave Normals & Rays",
    "title": "Wave Normal and Rectilinear Ray Direction",
    "latex": "\\hat{s} = \\frac{\\nabla \\phi}{|\\nabla \\phi|} \\perp \\text{Wavefront surface}",
    "description": "In any isotropic optical medium, light rays are strictly normal (perpendicular) to the wavefront at every point and point along the direction of energy propagation.",
    "variables": [
      {
        "symbol": "\\hat{s}",
        "meaning": "Unit ray direction vector along energy flow",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\nabla \\phi",
        "meaning": "Spatial gradient of wave phase normal to wavefront",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Isotropic optical media (refractive index independent of direction)",
      "Not applicable to extraordinary rays in birefringent anisotropic crystals"
    ],
    "examApplication": "Essential for converting between wavefront diagrams and geometric ray diagrams in reflection, refraction, and optical imaging.",
    "iiserTips": "A ray is a geometric line indicating energy travel; a wavefront is a physical physical surface of constant phase.",
    "commonTrap": "In anisotropic crystals (calcite/quartz), ray direction and wave normal generally diverge; in ordinary isotropic media, they are strictly identical.",
    "crossRefs": [
      "ch24-m01-001",
      "ch24-m01-005",
      "ch24-m01-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-003",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Huygens' Principle",
    "title": "Huygens' Principle of Secondary Wavelets",
    "latex": "\\Sigma(t + \\Delta t) = \\text{Envelope of } \\bigcup_{P \\in \\Sigma(t)} S(P, v\\Delta t)",
    "description": "Every accessible point on a primary wavefront acts as a fresh source of secondary spherical wavelets. The new wavefront at elapsed time \u0394t is the forward envelope tangent to all wavelets.",
    "variables": [
      {
        "symbol": "\\Sigma(t)",
        "meaning": "Primary wavefront position at initial time t",
        "unit": "Geometric surface"
      },
      {
        "symbol": "\\Sigma(t + \\Delta t)",
        "meaning": "Resultant forward wavefront at time t + \u0394t",
        "unit": "Geometric surface"
      },
      {
        "symbol": "v",
        "meaning": "Local wave propagation speed in medium",
        "unit": "m/s"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Elapsed time increment",
        "unit": "s"
      }
    ],
    "validity": [
      "Valid in linear, nondispersive, isotropic wave media",
      "Forward envelope condition applies (backward wavelets suppressed by Fresnel obliquity factor)"
    ],
    "examApplication": "IISER IAT frequently asks students to predict the shape of refracted and reflected wavefronts through lenses, prisms, and mirrors using secondary wavelets.",
    "iiserTips": "Secondary wavelets propagate with the speed of light in that specific medium (v = c/n).",
    "commonTrap": "Do not treat wavelets as independent physical sources creating energy from nothing; it is a mathematical and geometric construction.",
    "crossRefs": [
      "ch24-m01-004",
      "ch24-m01-005",
      "ch24-m01-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-004",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavelet Geometry",
    "title": "Secondary Wavelet Radius in Time Increment",
    "latex": "r = v \\Delta t = \\frac{c}{n} \\Delta t",
    "description": "The radius of each secondary wavelet expanding from a point on the primary wavefront is directly proportional to wave phase velocity v and elapsed time \u0394t.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Radius of spherical secondary wavelet",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Phase velocity of light in medium",
        "unit": "m/s"
      },
      {
        "symbol": "n",
        "meaning": "Absolute refractive index of medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Elapsed travel time",
        "unit": "s"
      }
    ],
    "validity": [
      "Homogeneous medium of constant refractive index n",
      "Uniform wavelet speed in all forward spatial directions"
    ],
    "examApplication": "Core equation used in numerical validation Test B and when constructing wavefronts passing through media of varying density.",
    "iiserTips": "In denser media with higher n, wavelet radius r expands slower for identical elapsed time \u0394t.",
    "commonTrap": "Forgetting that wavelet radius contracts when crossing from air into glass or water.",
    "crossRefs": [
      "ch24-m01-003",
      "ch24-m01-006",
      "ch24-m02-006"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-005",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Kinematics",
    "title": "Wavefront Distance Travelled Under Uniform Speed",
    "latex": "s = v t = \\frac{c}{n} t",
    "description": "Total geometric distance traversed along the wave normal by a planar or spherical wavefront advancing through a uniform optical medium over duration t.",
    "variables": [
      {
        "symbol": "s",
        "meaning": "Distance traversed along wave normal",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Wave propagation speed",
        "unit": "m/s"
      },
      {
        "symbol": "t",
        "meaning": "Total duration of wave travel",
        "unit": "s"
      }
    ],
    "validity": [
      "Constant medium refractive index n over propagation path s",
      "Rectilinear propagation in homogeneous isotropic space"
    ],
    "examApplication": "Calculating time delays between different parts of a tilted wavefront reaching an interface.",
    "iiserTips": "Time taken across distance s in medium of index n is t = ns/c = OPL/c.",
    "commonTrap": "Using vacuum speed c when calculating travel times inside glass or water.",
    "crossRefs": [
      "ch24-m01-004",
      "ch24-m01-006",
      "ch24-m02-013"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-006",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Fundamental Wave Mechanics",
    "title": "Wave Speed, Frequency, and Wavelength Relation",
    "latex": "v = f \\lambda = \\frac{\\omega}{k}",
    "description": "Fundamental wave kinematic relation connecting phase speed v to source frequency f, spatial wavelength \u03bb, angular frequency \u03c9, and wave number k.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Phase speed of light wave",
        "unit": "m/s"
      },
      {
        "symbol": "f",
        "meaning": "Temporal frequency of wave oscillations",
        "unit": "Hz"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Spatial wavelength in medium",
        "unit": "m"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency (2\u03c0f)",
        "unit": "rad/s"
      },
      {
        "symbol": "k",
        "meaning": "Spatial angular wave number (2\u03c0/\u03bb)",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Universal for all harmonic wave disturbances",
      "Phase speed in linear medium"
    ],
    "examApplication": "Foundation for numerical Test A and every conversion between temporal oscillations and spatial fringe patterns.",
    "iiserTips": "When light enters another medium, f is strictly unchanged; v and \u03bb change together proportionally: v \u221d \u03bb.",
    "commonTrap": "Do not assume frequency changes upon entering glass or water; f is dictated exclusively by the emitting source.",
    "crossRefs": [
      "ch24-m01-007",
      "ch24-m01-009",
      "ch24-m01-010"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-007",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Fundamental Wave Mechanics",
    "title": "Wave Period and Frequency Inversion",
    "latex": "T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}",
    "description": "Temporal period T required for one complete electromagnetic oscillation cycle at any fixed point in the optical field.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Temporal wave period",
        "unit": "s"
      },
      {
        "symbol": "f",
        "meaning": "Temporal frequency",
        "unit": "Hz"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Harmonic monochromatic wave field",
      "Stationary optical source"
    ],
    "examApplication": "Calculating the coherence time and temporal phase drift in light sources.",
    "iiserTips": "Visible light has period T ~ 1.3 to 2.5 femtoseconds (10^-15 s).",
    "commonTrap": "Confusing wave period T with transmission coefficient or temperature.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m01-008",
      "ch24-m03-013"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-008",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Geometry",
    "title": "Wavefront Spatial Separation per Period",
    "latex": "\\lambda = v T = \\frac{v}{f}",
    "description": "Spatial separation between two consecutive wavefronts having identical phase values (e.g. adjacent crests or troughs) along the wave normal.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Spatial distance between adjacent equal-phase wavefronts",
        "unit": "m"
      },
      {
        "symbol": "v",
        "meaning": "Wave speed in medium",
        "unit": "m/s"
      },
      {
        "symbol": "T",
        "meaning": "Temporal period of oscillation",
        "unit": "s"
      }
    ],
    "validity": [
      "Adjacent equal-phase surfaces with phase difference exactly 2\u03c0 rad",
      "Monochromatic wave train in uniform medium"
    ],
    "examApplication": "Explains why wavefronts pack closer together in glass: \u03bb decreases while T remains constant.",
    "iiserTips": "Wavefront spacing is directly visible in wave animation benches as the crest-to-crest distance.",
    "commonTrap": "Assuming wavefront separation changes with source intensity; it depends strictly on wavelength.",
    "crossRefs": [
      "ch24-m01-001",
      "ch24-m01-006",
      "ch24-m02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-009",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Fundamental Wave Mechanics",
    "title": "Angular Frequency of Wave Oscillations",
    "latex": "\\omega = 2\\pi f = \\frac{2\\pi}{T}",
    "description": "Rate of change of wave phase with respect to time, measured in radians per second.",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "rad/s"
      },
      {
        "symbol": "f",
        "meaning": "Cyclic frequency",
        "unit": "Hz"
      },
      {
        "symbol": "T",
        "meaning": "Oscillation period",
        "unit": "s"
      }
    ],
    "validity": [
      "Harmonic sinusoidal wave fields",
      "Invariance across stationary linear optical interfaces"
    ],
    "examApplication": "Standard notation in harmonic wave equations E(x,t) = E0 cos(kx - \u03c9t).",
    "iiserTips": "\u03c9 remains identical across reflection, refraction, interference, and diffraction.",
    "commonTrap": "Omitting the 2\u03c0 factor when converting between ordinary frequency f (Hz) and angular frequency \u03c9.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m01-010",
      "ch24-m03-002"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-010",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Fundamental Wave Mechanics",
    "title": "Wave Number / Spatial Propagation Constant",
    "latex": "k = \\frac{2\\pi}{\\lambda} = \\frac{\\omega}{v} = \\frac{2\\pi n}{\\lambda_0}",
    "description": "Spatial frequency representing the number of radians of wave phase accumulated per unit distance along the direction of propagation.",
    "variables": [
      {
        "symbol": "k",
        "meaning": "Angular wave number",
        "unit": "rad/m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength in medium",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\lambda_0",
        "meaning": "Vacuum wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Linear medium with defined phase velocity v = c/n",
      "Harmonic plane or spherical wave"
    ],
    "examApplication": "Used in phase accumulation formulas \u03b4 = k \u0394x and diffraction sinc parameters.",
    "iiserTips": "In spectroscopy, wavenumber is often defined as \\bar{\\nu} = 1/\\lambda (in cm^-1); in physics, k = 2\\pi/\\lambda.",
    "commonTrap": "Do not confuse spatial wavenumber k = 2\u03c0/\u03bb with Boltzmann constant or dielectric constant.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m01-014",
      "ch24-m03-002"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-011",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Geometries",
    "title": "Plane Wavefront Equation & Parallel Rays",
    "latex": "E(x, t) = E_0 \\cos(kx - \\omega t + \\phi_0), \\quad \\text{Surfaces: } x = \\text{constant}",
    "description": "A plane wavefront is characterized by flat, parallel equal-phase planes perpendicular to the propagation vector k. Generated by a source at optical infinity or collimated by a lens.",
    "variables": [
      {
        "symbol": "E(x, t)",
        "meaning": "Instantaneous electric field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude (constant)",
        "unit": "V/m"
      },
      {
        "symbol": "x",
        "meaning": "Coordinate along propagation normal",
        "unit": "m"
      }
    ],
    "validity": [
      "Non-diverging ideal beam in homogeneous medium",
      "Amplitude E0 remains constant with propagation distance x"
    ],
    "examApplication": "Standard input wavefront in Huygens reflection/refraction proofs and Fraunhofer diffraction.",
    "iiserTips": "Sunlight arriving at Earth is practically a plane wavefront due to immense astronomical distance.",
    "commonTrap": "Assuming plane waves experience 1/r^2 intensity fall-off; ideal plane waves suffer zero geometric attenuation.",
    "crossRefs": [
      "ch24-m01-001",
      "ch24-m01-012",
      "ch24-m02-001"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-012",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Geometries",
    "title": "Spherical Wavefront & Inverse-Square Falloff",
    "latex": "E(r, t) = \\frac{A_0}{r} \\cos(kr - \\omega t + \\phi_0), \\quad I(r) \\propto \\frac{1}{r^2}",
    "description": "Produced by an isotropic point source in a uniform medium. Equal-phase surfaces are concentric expanding spheres of radius R(t) = vt. Amplitude decays as 1/r and intensity decays as 1/r\u00b2.",
    "variables": [
      {
        "symbol": "E(r, t)",
        "meaning": "Electric field at distance r from point source",
        "unit": "V/m"
      },
      {
        "symbol": "A_0",
        "meaning": "Source strength constant",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from source",
        "unit": "m"
      },
      {
        "symbol": "I(r)",
        "meaning": "Optical intensity (energy flux)",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Point source in 3D isotropic homogeneous medium",
      "Energy conservation through expanding spherical surface area 4\u03c0r\u00b2"
    ],
    "examApplication": "Primary wavelet source model in Huygens' principle; pinholes in Young's experiment.",
    "iiserTips": "Amplitude A \u221d 1/r, Intensity I \u221d 1/r\u00b2. This satisfies conservation of total optical power P = 4\u03c0r\u00b2 I = const.",
    "commonTrap": "Confusing amplitude decay (1/r) with intensity decay (1/r\u00b2).",
    "crossRefs": [
      "ch24-m01-003",
      "ch24-m01-011",
      "ch24-m01-013"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-013",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Geometries",
    "title": "Cylindrical Wavefront from Extended Linear Source",
    "latex": "E(r, t) = \\frac{A_L}{\\sqrt{r}} \\cos(kr - \\omega t + \\phi_0), \\quad I(r) \\propto \\frac{1}{r}",
    "description": "Produced by a long narrow slit or line source. Equal-phase surfaces are coaxial cylinders. Amplitude decays as 1/\u221ar and intensity decays as 1/r due to expansion across cylindrical area 2\u03c0rL.",
    "variables": [
      {
        "symbol": "A_L",
        "meaning": "Linear source strength constant",
        "unit": "V\u00b7m^(1/2)"
      },
      {
        "symbol": "r",
        "meaning": "Perpendicular distance from linear source axis",
        "unit": "m"
      },
      {
        "symbol": "I(r)",
        "meaning": "Optical intensity",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Extended narrow line source with length L >> r",
      "Radial symmetry in plane perpendicular to line axis"
    ],
    "examApplication": "Wavefront geometry produced by the primary illuminated slit in Young's double-slit experiment.",
    "iiserTips": "Intensity falls as 1/r for line sources, unlike 1/r\u00b2 for point sources.",
    "commonTrap": "Assuming all slit sources emit spherical waves; extended slits emit cylindrical wave fronts.",
    "crossRefs": [
      "ch24-m01-011",
      "ch24-m01-012",
      "ch24-m04-001"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-014",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Wavefront Kinematics",
    "title": "Constant Phase Condition and Phase Velocity",
    "latex": "d\\psi = k\\,dx - \\omega\\,dt = 0 \\implies v_p = \\frac{dx}{dt} = \\frac{\\omega}{k}",
    "description": "Tracking a specific point of constant phase (e.g. a wave crest) over time reveals that the speed at which phase fronts propagate is given strictly by the phase velocity vp = \u03c9/k.",
    "variables": [
      {
        "symbol": "d\\psi",
        "meaning": "Differential change in phase along trajectory",
        "unit": "rad"
      },
      {
        "symbol": "v_p",
        "meaning": "Phase velocity of wave front",
        "unit": "m/s"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "rad/s"
      },
      {
        "symbol": "k",
        "meaning": "Angular wave number",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Continuous harmonic traveling wave",
      "Nondispersive or weakly dispersive linear optical media"
    ],
    "examApplication": "Connecting microscopic electromagnetic oscillations to macroscopically observable wave speed.",
    "iiserTips": "In vacuum, vp = c. In medium of index n, vp = c/n.",
    "commonTrap": "Confusing phase velocity vp = \u03c9/k with group velocity vg = d\u03c9/dk in highly dispersive media.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m01-010",
      "ch24-m02-008"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m01-015",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Interface Boundary Physics",
    "title": "Frequency Invariance Across Boundary Interfaces",
    "latex": "f_1 = f_2 = f_0 = \\text{constant}, \\quad \\omega_1 = \\omega_2",
    "description": "When an electromagnetic wave impinges upon and crosses an optical interface, its temporal frequency f is strictly conserved because boundary atoms are driven harmonically at the driving frequency.",
    "variables": [
      {
        "symbol": "f_1",
        "meaning": "Frequency in incident medium 1",
        "unit": "Hz"
      },
      {
        "symbol": "f_2",
        "meaning": "Frequency in refracted medium 2",
        "unit": "Hz"
      },
      {
        "symbol": "f_0",
        "meaning": "Intrinsic frequency of emitting source",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Stationary interface (no Doppler shift)",
      "Linear optical medium (no nonlinear frequency doubling / harmonic generation)"
    ],
    "examApplication": "Appears in nearly every IISER IAT paper testing light entering glass, water, or oil.",
    "iiserTips": "The perceived color of light depends on frequency f, not wavelength \u03bb in the medium.",
    "commonTrap": "Assuming frequency decreases in water because light slows down. Only \u03bb decreases: v = f\u03bb.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m02-009",
      "ch24-m02-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m01-016",
    "chapterId": 24,
    "moduleId": 1,
    "category": "Huygens' Principle",
    "title": "Limitations of Elementary Huygens Construction",
    "latex": "K(\\theta) = \\frac{1 + \\cos\\theta}{2}, \\quad K(180^\\circ) = 0 \\text{ (No Backward Wave)}",
    "description": "Huygens' original 1678 construction could not explain why wavelets do not produce a backward wave. Fresnel and Kirchhoff resolved this by introducing the obliquity factor K(\u03b8), which vanishes at \u03b8 = 180\u00b0.",
    "variables": [
      {
        "symbol": "K(\\theta)",
        "meaning": "Fresnel-Kirchhoff obliquity / inclination factor",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle relative to forward wave normal",
        "unit": "rad"
      }
    ],
    "validity": [
      "Scalar diffraction theory in homogeneous media",
      "Wavelength much smaller than observation aperture"
    ],
    "examApplication": "High-level IISER conceptual questions exploring why wavelets only propagate forward.",
    "iiserTips": "At forward direction \u03b8 = 0\u00b0, K(0) = 1 (full transmission); at \u03b8 = 180\u00b0, K = 0 (zero backward wave).",
    "commonTrap": "Believing secondary wavelets radiate isotropically in all 360\u00b0 directions with equal amplitude.",
    "crossRefs": [
      "ch24-m01-003",
      "ch24-m05-001",
      "ch24-m05-012"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m02-001",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Reflection",
    "title": "Huygens Wavefront Construction for Plane Reflection",
    "latex": "\\text{Arc radius } r_B = v\\tau = AE, \\quad \\triangle AA'C \\cong \\triangle CC'A",
    "description": "When a plane wavefront strikes a reflecting surface obliquely, secondary wavelets expand back into medium 1 at speed v. Tangent envelope drawn from the last contact point forms the reflected wavefront.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Wave speed in reflecting medium",
        "unit": "m/s"
      },
      {
        "symbol": "\\tau",
        "meaning": "Time for opposite edge of incident wavefront to reach mirror",
        "unit": "s"
      },
      {
        "symbol": "r_B",
        "meaning": "Radius of reflected secondary wavelet",
        "unit": "m"
      }
    ],
    "validity": [
      "Smooth specular planar reflector",
      "Homogeneous isotropic medium above reflector"
    ],
    "examApplication": "Derivation questions in board and competitive entrance exams proving reflection without ray optics.",
    "iiserTips": "Congruent right-angled triangles with common hypotenuse AC prove that angle of incidence equals angle of reflection.",
    "commonTrap": "Drawing reflected wavelets with different radii; wavelets in the same medium expand at identical speed v.",
    "crossRefs": [
      "ch24-m01-003",
      "ch24-m02-002",
      "ch24-m02-004"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-002",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Reflection",
    "title": "Law of Reflection from Wavefront Geometry",
    "latex": "i = r",
    "description": "The angle of incidence i strictly equals the angle of reflection r, where both angles are measured between the wave normals (rays) and the surface normal.",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence",
        "unit": "degrees / rad"
      },
      {
        "symbol": "r",
        "meaning": "Angle of reflection",
        "unit": "degrees / rad"
      }
    ],
    "validity": [
      "Specular reflection at a planar interface",
      "Standard normal-angle convention"
    ],
    "examApplication": "Tested in numerical Test C and foundation for optical cavities and wave reflection.",
    "iiserTips": "Angle between incident wavefront and mirror surface equals i; angle between reflected wavefront and mirror equals r.",
    "commonTrap": "Do not use the glancing angle between ray and mirror surface without subtracting from 90\u00b0.",
    "crossRefs": [
      "ch24-m02-001",
      "ch24-m02-003",
      "ch24-m02-004"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-003",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Reflection",
    "title": "Coplanarity of Incident Ray, Normal, and Reflected Ray",
    "latex": "(\\hat{k}_i \\times \\hat{n}) \\cdot \\hat{k}_r = 0",
    "description": "The incident wave normal, the surface normal at the point of incidence, and the reflected wave normal all lie in one and the same geometric plane (the plane of incidence).",
    "variables": [
      {
        "symbol": "\\hat{k}_i",
        "meaning": "Unit vector along incident wave normal",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Unit vector normal to interface",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\hat{k}_r",
        "meaning": "Unit vector along reflected wave normal",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Planar boundary interface",
      "Isotropic media on both sides"
    ],
    "examApplication": "Vector formulations of reflection in advanced IISER IAT 3D coordinate problems.",
    "iiserTips": "Vector reflection law: k_r = k_i - 2(k_i \u00b7 n) n.",
    "commonTrap": "Assuming the reflected ray can deviate out of the plane of incidence in standard isotropic media.",
    "crossRefs": [
      "ch24-m02-002",
      "ch24-m06-014"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m02-004",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Reflection",
    "title": "Speed, Frequency, and Wavelength Invariance in Reflection",
    "latex": "v_{\\text{refl}} = v_{\\text{inc}}, \\quad f_{\\text{refl}} = f_{\\text{inc}}, \\quad \\lambda_{\\text{refl}} = \\lambda_{\\text{inc}}",
    "description": "Because reflected light remains within the exact same optical medium after bouncing off a stationary mirror, its propagation velocity, temporal frequency, and wavelength remain completely unaltered.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Wave speed in medium",
        "unit": "m/s"
      },
      {
        "symbol": "f",
        "meaning": "Wave frequency",
        "unit": "Hz"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength in medium",
        "unit": "m"
      }
    ],
    "validity": [
      "Stationary mirror (no relativistic Doppler shift)",
      "Same uniform optical medium before and after reflection"
    ],
    "examApplication": "Common trap questions testing whether reflection changes wavelength or color.",
    "iiserTips": "Phase may shift by \u03c0 upon reflection from an optically denser boundary, but frequency, speed, and wavelength are 100% invariant.",
    "commonTrap": "Confusing phase inversion (\u03c0 jump) with wavelength change.",
    "crossRefs": [
      "ch24-m01-006",
      "ch24-m02-002",
      "ch24-m02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-005",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Huygens Wavefront Construction for Refraction",
    "latex": "BC = v_1 \\tau, \\quad AE = v_2 \\tau, \\quad \\sin i = \\frac{BC}{AC}, \\quad \\sin r = \\frac{AE}{AC}",
    "description": "A plane wavefront encounters the boundary between medium 1 and medium 2. While the unreached edge travels distance BC = v1 \u03c4 in medium 1, secondary wavelets in medium 2 expand to radius AE = v2 \u03c4.",
    "variables": [
      {
        "symbol": "v_1",
        "meaning": "Wave speed in incident medium 1",
        "unit": "m/s"
      },
      {
        "symbol": "v_2",
        "meaning": "Wave speed in refracting medium 2",
        "unit": "m/s"
      },
      {
        "symbol": "\\tau",
        "meaning": "Transition time for wavefront across boundary",
        "unit": "s"
      },
      {
        "symbol": "AC",
        "meaning": "Intercept length along the boundary interface",
        "unit": "m"
      }
    ],
    "validity": [
      "Planar interface between two linear homogeneous media",
      "Oblique incidence with non-zero intercept AC"
    ],
    "examApplication": "The definitive wave-theory proof of Snell's law required in IISER physics.",
    "iiserTips": "Common hypotenuse AC links both right triangles: sin i = (v1 \u03c4)/AC, sin r = (v2 \u03c4)/AC.",
    "commonTrap": "Inverting the ratio v1/v2 by confusing which medium has speed v1 vs v2.",
    "crossRefs": [
      "ch24-m02-006",
      "ch24-m02-007",
      "ch24-m02-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-006",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Wave Speed Ratio and Refraction Sine Law",
    "latex": "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}",
    "description": "Direct consequence of Huygens' geometric construction: the ratio of sine of incidence angle to sine of refraction angle equals the ratio of wave speeds in the two media.",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence",
        "unit": "degrees / rad"
      },
      {
        "symbol": "r",
        "meaning": "Angle of refraction",
        "unit": "degrees / rad"
      },
      {
        "symbol": "v_1",
        "meaning": "Phase velocity in medium 1",
        "unit": "m/s"
      },
      {
        "symbol": "v_2",
        "meaning": "Phase velocity in medium 2",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Universal for all wave refraction (light, sound, seismic waves)",
      "Angles measured strictly relative to interface normal"
    ],
    "examApplication": "Demonstrates why wave theory triumphed over Newton's corpuscular theory (which falsely required v2 > v1 for bending toward normal).",
    "iiserTips": "If v2 < v1, then sin r < sin i \u21d2 r < i (wave bends TOWARD the normal).",
    "commonTrap": "Writing sin i / sin r = v2 / v1 (inverted speed ratio). Remember: v1 is in numerator!",
    "crossRefs": [
      "ch24-m02-005",
      "ch24-m02-007",
      "ch24-m02-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-007",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Snell's Law of Refraction from Wave Principles",
    "latex": "n_1 \\sin i = n_2 \\sin r \\implies \\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1} = n_{21}",
    "description": "Snell's law derived directly from wave electrodynamics and Huygens' principle, relating refractive indices n1, n2 to angles of incidence and refraction.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "Refractive index of incident medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Refractive index of refracting medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n_{21}",
        "meaning": "Relative refractive index of medium 2 with respect to 1",
        "unit": "Dimensionless"
      },
      {
        "symbol": "i, r",
        "meaning": "Angles of incidence and refraction",
        "unit": "degrees / rad"
      }
    ],
    "validity": [
      "Isotropic dielectric media",
      "Harmonic monochromatic light wave"
    ],
    "examApplication": "Tested in numerical Test D and all wave optics refraction problems.",
    "iiserTips": "Symmetric mnemonic form: n1 sin i = n2 sin r is impossible to misremember or invert.",
    "commonTrap": "Writing sin i / sin r = n1 / n2. Indices are inverted relative to speeds: n2/n1 = v1/v2.",
    "crossRefs": [
      "ch24-m02-006",
      "ch24-m02-008",
      "ch24-m02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-008",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Refractive Index and Phase Velocity Ratio",
    "latex": "n = \\frac{c}{v} \\implies \\frac{n_2}{n_1} = \\frac{v_1}{v_2}",
    "description": "Absolute refractive index n is the ratio of vacuum speed of light c to phase velocity v in the material. Relative index n21 is inversely proportional to phase speed.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Absolute refractive index of medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum (3.00 \u00d7 10^8 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "v",
        "meaning": "Phase speed of light in medium",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Linear nonmagnetic optical media (\u03bcr \u2248 1)",
      "Phase speed v \u2264 c for energy-carrying signals"
    ],
    "examApplication": "Determining light speed inside glass (v = 2.0 \u00d7 10^8 m/s) and water (v = 2.25 \u00d7 10^8 m/s).",
    "iiserTips": "Higher refractive index means optically denser medium and slower light propagation.",
    "commonTrap": "Assuming optical density is identical to mass density (e.g. kerosene has higher n than water but floats on water).",
    "crossRefs": [
      "ch24-m02-006",
      "ch24-m02-007",
      "ch24-m02-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-009",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Wavelength Contraction Across Interface",
    "latex": "\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} \\implies \\lambda_{\\text{med}} = \\frac{\\lambda_0}{n}",
    "description": "Since temporal frequency f is strictly conserved during refraction, spatial wavelength contracts in optically denser media in direct proportion to phase velocity.",
    "variables": [
      {
        "symbol": "\\lambda_1, \\lambda_2",
        "meaning": "Wavelengths in media 1 and 2",
        "unit": "m / nm"
      },
      {
        "symbol": "\\lambda_0",
        "meaning": "Wavelength in vacuum / air",
        "unit": "m / nm"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of medium",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Stationary interface",
      "Linear medium with frequency conservation"
    ],
    "examApplication": "Numerical Test E: yellow light (600 nm) entering glass (n = 1.5) compresses to 400 nm.",
    "iiserTips": "Wavelength changes; frequency f and photon energy E = hf do not change.",
    "commonTrap": "Thinking light changes color when submerged in water. Our eyes detect frequency; a red laser underwater is still red.",
    "crossRefs": [
      "ch24-m01-015",
      "ch24-m02-007",
      "ch24-m04-017"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-010",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Normal Incidence Limit (i = 0\u00b0)",
    "latex": "i = 0^\\circ \\implies r = 0^\\circ, \\quad \\lambda_2 = \\frac{\\lambda_1}{n_{21}}, \\quad v_2 = \\frac{v_1}{n_{21}}",
    "description": "When a plane wavefront strikes an interface at normal incidence (i = 0\u00b0), no angular deviation occurs (r = 0\u00b0), but the wavefronts undergo spatial compression and speed reduction.",
    "variables": [
      {
        "symbol": "i",
        "meaning": "Angle of incidence",
        "unit": "0 degrees"
      },
      {
        "symbol": "r",
        "meaning": "Angle of refraction",
        "unit": "0 degrees"
      }
    ],
    "validity": [
      "Perpendicular incidence to boundary normal",
      "Homogeneous interface"
    ],
    "examApplication": "Conceptual questions testing whether refraction requires bending (no; speed change is refraction).",
    "iiserTips": "Refraction is fundamentally a change in wave speed; bending is merely a geometrical consequence of oblique incidence.",
    "commonTrap": "Claiming refraction does not occur at normal incidence because ray doesn't bend. Refraction DOES occur (speed and wavelength change!).",
    "crossRefs": [
      "ch24-m02-007",
      "ch24-m02-009",
      "ch24-m02-013"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m02-011",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Denser Medium Refraction: Bending Toward Normal",
    "latex": "n_2 > n_1 \\implies v_2 < v_1 \\implies r < i",
    "description": "When light passes from an optically rarer medium into a denser medium, wavelets slow down in medium 2, pivoting the forward envelope so the wave normal bends toward the normal.",
    "variables": [
      {
        "symbol": "n_1, n_2",
        "meaning": "Refractive indices with n2 > n1",
        "unit": "Dimensionless"
      },
      {
        "symbol": "i, r",
        "meaning": "Angles with r < i",
        "unit": "degrees"
      }
    ],
    "validity": [
      "Positive index dielectric media",
      "Light traversing from lower to higher optical density"
    ],
    "examApplication": "Ray tracing through prisms, glass slabs, and lenses.",
    "iiserTips": "Wavefronts crowd together (compress) and turn toward the boundary normal.",
    "commonTrap": "In metamaterials with negative index n < 0, light bends to the same side of the normal (negative refraction). In ordinary media, r < i.",
    "crossRefs": [
      "ch24-m02-006",
      "ch24-m02-007",
      "ch24-m02-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-012",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Rarer Medium Refraction: Bending Away from Normal",
    "latex": "n_2 < n_1 \\implies v_2 > v_1 \\implies r > i",
    "description": "When light propagates from an optically denser medium into a rarer medium, wavelets accelerate in medium 2, causing the forward envelope and wave normal to bend away from the normal.",
    "variables": [
      {
        "symbol": "n_1, n_2",
        "meaning": "Refractive indices with n1 > n2",
        "unit": "Dimensionless"
      },
      {
        "symbol": "i, r",
        "meaning": "Angles with r > i",
        "unit": "degrees"
      }
    ],
    "validity": [
      "Incidence angle i < critical angle ic",
      "Optically denser to rarer interface"
    ],
    "examApplication": "Atmospheric mirage, underwater viewing, and lead-up to critical angle.",
    "iiserTips": "Wavefronts expand and fan out away from the boundary normal.",
    "commonTrap": "Assuming refraction always transmits light; if i exceeds critical angle ic, total internal reflection occurs instead.",
    "crossRefs": [
      "ch24-m02-007",
      "ch24-m02-011",
      "ch24-m02-014"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-013",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Optical Path Physics",
    "title": "Optical Path Length and Optical Phase Accumulation",
    "latex": "\\text{OPL} = \\int n(s)\\,ds = n\\ell, \\quad \\Delta\\phi = \\frac{2\\pi}{\\lambda_0} \\text{OPL} = \\frac{2\\pi n\\ell}{\\lambda_0}",
    "description": "Optical Path Length (OPL) is the distance light would travel in vacuum in the same time it takes to traverse geometric length \u2113 in a medium of index n. Determines total accumulated wave phase.",
    "variables": [
      {
        "symbol": "\\text{OPL}",
        "meaning": "Optical path length",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\ell",
        "meaning": "Geometric path length traversed",
        "unit": "m"
      },
      {
        "symbol": "\\Delta\\phi",
        "meaning": "Accumulated optical phase shift",
        "unit": "rad"
      }
    ],
    "validity": [
      "Coherent wave propagation in linear medium",
      "Homogeneous slab of thickness \u2113"
    ],
    "examApplication": "Directly drives the thin transparent sheet fringe shift in YDSE (Module 04).",
    "iiserTips": "A slab of thickness t and index n introduces an extra optical path \u0394 = (n - 1)t compared to air.",
    "commonTrap": "Confusing geometric distance \u2113 with optical path length n\u2113.",
    "crossRefs": [
      "ch24-m01-010",
      "ch24-m04-018",
      "ch24-m04-019"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m02-014",
    "chapterId": 24,
    "moduleId": 2,
    "category": "Wavefront Refraction",
    "title": "Critical Angle and Onset of TIR from Huygens Construction",
    "latex": "r = 90^\\circ \\implies \\sin i_c = \\frac{n_2}{n_1} = \\frac{v_1}{v_2} \\quad (n_1 > n_2)",
    "description": "From Huygens' construction, when refracted wavelets in medium 2 spread so fast that the forward envelope becomes strictly perpendicular to the boundary (r = 90\u00b0), grazing emergence occurs at critical angle ic.",
    "variables": [
      {
        "symbol": "i_c",
        "meaning": "Critical angle of incidence",
        "unit": "degrees"
      },
      {
        "symbol": "n_1",
        "meaning": "Index of denser incident medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Index of rarer surrounding medium",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Light traveling from denser to rarer medium (n1 > n2)",
      "For i > ic, no real refracted wavefront can be constructed; 100% of wave energy reflects"
    ],
    "examApplication": "Cross-reference bridging Wave Optics with Chapter 23 TIR and optical fibres.",
    "iiserTips": "For water-air (n1 = 4/3, n2 = 1), sin ic = 3/4 \u21d2 ic \u2248 48.6\u00b0. For crown glass-air, ic \u2248 41.8\u00b0.",
    "commonTrap": "Attempting to calculate critical angle for rarer-to-denser incidence (sin ic > 1, physically impossible).",
    "crossRefs": [
      "ch24-m02-007",
      "ch24-m02-012",
      "ch24-m06-014"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-001",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Wave Superposition",
    "title": "Principle of Superposition for Wave Disturbances",
    "latex": "\\vec{E}_{\\text{res}}(\\vec{r}, t) = \\sum_{j=1}^{N} \\vec{E}_j(\\vec{r}, t) = \\vec{E}_1 + \\vec{E}_2 + \\dots",
    "description": "When two or more light waves overlap in a linear medium, the resultant electric field vector at any point and instant is the exact vector sum of the individual electric field vectors.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{res}}",
        "meaning": "Net resultant electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\vec{E}_j",
        "meaning": "Individual electric field vector of j-th wave",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Linear optical medium (Maxwell's equations linear in vacuum and ordinary matter)",
      "Moderate optical intensities (excludes high-power nonlinear laser optics)"
    ],
    "examApplication": "Foundational premise for all interference, diffraction, and wave superposition problems in IISER IAT.",
    "iiserTips": "Fields add vectorially FIRST; total intensity is calculated from the squared magnitude of the resultant field.",
    "commonTrap": "Adding intensities directly instead of adding electric fields. Intensities add directly ONLY for incoherent light.",
    "crossRefs": [
      "ch24-m03-002",
      "ch24-m03-003",
      "ch24-m03-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-002",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Harmonic Fields",
    "title": "Two Overlapping Harmonic Waves and Relative Phase",
    "latex": "E_1 = E_{01}\\cos(\\omega t + \\phi_1), \\quad E_2 = E_{02}\\cos(\\omega t + \\phi_2), \\quad \\delta = \\phi_2 - \\phi_1",
    "description": "Mathematical description of two monochromatic wave disturbances of identical angular frequency \u03c9 vibrating parallel to each other with a constant relative phase difference \u03b4.",
    "variables": [
      {
        "symbol": "E_{01}, E_{02}",
        "meaning": "Peak electric field amplitudes of waves 1 and 2",
        "unit": "V/m"
      },
      {
        "symbol": "\\omega",
        "meaning": "Common angular frequency",
        "unit": "rad/s"
      },
      {
        "symbol": "\\delta",
        "meaning": "Phase difference between waves 2 and 1",
        "unit": "rad"
      }
    ],
    "validity": [
      "Monochromatic light of identical frequency f = \u03c9/(2\u03c0)",
      "Parallel linear polarization states"
    ],
    "examApplication": "Standard starting point for deriving resultant amplitude and interference fringes.",
    "iiserTips": "Phase difference \u03b4 can arise from optical path differences, reflections, or initial source phase offsets.",
    "commonTrap": "Assuming two sources with different frequencies can produce a stationary interference pattern.",
    "crossRefs": [
      "ch24-m03-001",
      "ch24-m03-003",
      "ch24-m03-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-003",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Amplitude",
    "title": "Resultant Amplitude of Two Coherent Waves",
    "latex": "E_0 = \\sqrt{E_{01}^2 + E_{02}^2 + 2E_{01}E_{02}\\cos\\delta}",
    "description": "Phasor vector addition formula for the resultant electric field amplitude E0 of two coherent waves with individual amplitudes E01, E02 and mutual phase difference \u03b4.",
    "variables": [
      {
        "symbol": "E_0",
        "meaning": "Resultant wave amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "E_{01}, E_{02}",
        "meaning": "Constituent wave amplitudes",
        "unit": "V/m"
      },
      {
        "symbol": "\\delta",
        "meaning": "Mutual phase difference",
        "unit": "rad"
      }
    ],
    "validity": [
      "Identical polarization directions (parallel electric vectors)",
      "Stable relative phase difference \u03b4 over measurement time"
    ],
    "examApplication": "Used in evaluating resultant wave disturbances and bridging field amplitude with optical intensity.",
    "iiserTips": "Identical in mathematical form to the vector addition of two vectors A and B with angle \u03b4 between them.",
    "commonTrap": "Forgetting the square root or forgetting the cross-term 2E01 E02 cos \u03b4.",
    "crossRefs": [
      "ch24-m03-002",
      "ch24-m03-004",
      "ch24-m03-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-004",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Amplitude",
    "title": "Resultant Amplitude for Equal Slit Strengths",
    "latex": "E_{01} = E_{02} = E_s \\implies E_0 = 2E_s \\left|\\cos\\left(\\frac{\\delta}{2}\\right)\\right|",
    "description": "Special symmetric case where two interfering beams have equal electric field amplitudes Es. The resultant amplitude modulates as a rectified cosine of half the phase difference.",
    "variables": [
      {
        "symbol": "E_0",
        "meaning": "Resultant amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "E_s",
        "meaning": "Equal constituent field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "\\delta",
        "meaning": "Mutual phase difference",
        "unit": "rad"
      }
    ],
    "validity": [
      "Equal-intensity coherent beams (I1 = I2)",
      "Parallel polarization states"
    ],
    "examApplication": "Standard formula for symmetric two-slit interference in Young's experiment.",
    "iiserTips": "At \u03b4 = 0, E0 = 2Es (doubled amplitude). At \u03b4 = \u03c0, E0 = 0 (complete destructive extinction).",
    "commonTrap": "Writing cos \u03b4 instead of cos(\u03b4/2). The half-angle is critical!",
    "crossRefs": [
      "ch24-m03-003",
      "ch24-m03-011",
      "ch24-m04-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-005",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Interference Regimes",
    "title": "Constructive Interference Amplitude Maximum",
    "latex": "\\delta = 2m\\pi \\quad (m \\in \\mathbb{Z}) \\implies E_{\\max} = E_{01} + E_{02}",
    "description": "Constructive interference occurs when two waves arrive in perfect phase (phase difference is an even multiple of \u03c0). Wave crests align with crests, yielding maximum possible field amplitude.",
    "variables": [
      {
        "symbol": "E_{\\max}",
        "meaning": "Maximum constructive field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "\\delta",
        "meaning": "Phase difference = 0, \u00b12\u03c0, \u00b14\u03c0, ...",
        "unit": "rad"
      },
      {
        "symbol": "m",
        "meaning": "Integer order",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Coherent overlapping waves of identical frequency",
      "Path difference \u0394 = m\u03bb (in absence of reflection phase jumps)"
    ],
    "examApplication": "Determining peak brightness locations in interference and diffraction patterns.",
    "iiserTips": "If E01 = E02 = Es, Emax = 2Es, giving an intensity of 4 times the individual beam intensity.",
    "commonTrap": "Assuming constructive interference requires equal amplitudes; constructive interference maximizes amplitude for any amplitude pair.",
    "crossRefs": [
      "ch24-m03-003",
      "ch24-m03-009",
      "ch24-m04-006"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-006",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Interference Regimes",
    "title": "Destructive Interference Amplitude Minimum",
    "latex": "\\delta = (2m + 1)\\pi \\quad (m \\in \\mathbb{Z}) \\implies E_{\\min} = |E_{01} - E_{02}|",
    "description": "Destructive interference occurs when waves arrive in opposite phase (phase difference is an odd multiple of \u03c0). Wave crests overlap with troughs, yielding minimum net field amplitude.",
    "variables": [
      {
        "symbol": "E_{\\min}",
        "meaning": "Minimum destructive field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "\\delta",
        "meaning": "Phase difference = \u00b1\u03c0, \u00b13\u03c0, \u00b15\u03c0, ...",
        "unit": "rad"
      },
      {
        "symbol": "m",
        "meaning": "Integer order",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Path difference \u0394 = (m + 1/2)\u03bb",
      "Absolute value ensures physical positive amplitude"
    ],
    "examApplication": "Calculating locations of dark fringes and residual intensity when slit widths are unequal.",
    "iiserTips": "Complete silence / total pitch darkness (Emin = 0) occurs if and only if E01 = E02.",
    "commonTrap": "Assuming destructive interference always produces zero amplitude even if amplitudes are unequal.",
    "crossRefs": [
      "ch24-m03-003",
      "ch24-m03-010",
      "ch24-m04-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-007",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Electromagnetic Intensity",
    "title": "Optical Intensity Proportionality to Field Squared",
    "latex": "I = \\frac{1}{2} \\epsilon_0 c n E_0^2 \\propto E_0^2",
    "description": "Optical intensity (time-averaged irradiance) is the energy flux density carried by the electromagnetic wave, strictly proportional to the square of the electric field amplitude.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Optical intensity / irradiance",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\epsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "F/m"
      },
      {
        "symbol": "c",
        "meaning": "Vacuum speed of light",
        "unit": "m/s"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Time-averaged over many optical oscillation cycles (~10^-14 s)",
      "Linear dielectric medium"
    ],
    "examApplication": "Crucial relation: doubling electric field quadruples optical intensity: E \u2192 2E \u21d2 I \u2192 4I.",
    "iiserTips": "Human eyes and optical photodetectors respond strictly to time-averaged intensity I, never instantaneous field E.",
    "commonTrap": "Confusing field amplitude ratio E1/E2 with intensity ratio I1/I2 = (E1/E2)^2.",
    "crossRefs": [
      "ch24-m03-001",
      "ch24-m03-008",
      "ch24-m03-010"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-008",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Intensity",
    "title": "Coherent-Wave Resultant Intensity Formula",
    "latex": "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta",
    "description": "Master equation of two-beam coherent interference. The observed intensity consists of individual beam intensities plus the interference cross-term 2\u221a(I1 I2) cos \u03b4.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Observed resultant intensity at screen point",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Intensities produced by individual beams alone",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\delta",
        "meaning": "Mutual phase difference at that point",
        "unit": "rad"
      }
    ],
    "validity": [
      "Monochromatic light of same optical frequency",
      "Identical linear polarization states",
      "Stable relative phase \u03b4 over observation integration time"
    ],
    "examApplication": "Tested in numerical Tests F, G, H and core of all interference calculations in IISER IAT.",
    "iiserTips": "The cross-term 2\u221a(I1 I2) cos \u03b4 is the mathematical signature of wave interference.",
    "commonTrap": "Forgetting the factor 2 in the cross-term or writing \u221a(I1 + I2) instead of \u221a(I1 I2).",
    "crossRefs": [
      "ch24-m03-009",
      "ch24-m03-010",
      "ch24-m03-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-009",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Intensity",
    "title": "Maximum Coherent Interference Intensity",
    "latex": "I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 = I_1 + I_2 + 2\\sqrt{I_1 I_2}",
    "description": "Peak intensity achieved at points of constructive interference where phase difference \u03b4 is an integer multiple of 2\u03c0 (cos \u03b4 = +1).",
    "variables": [
      {
        "symbol": "I_{\\max}",
        "meaning": "Maximum constructive intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Individual slit intensities",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Constructive phase alignment (\u03b4 = 2m\u03c0)",
      "Coherent parallel-polarized beams"
    ],
    "examApplication": "Numerical Test H: I1 = 2 W/m\u00b2, I2 = 8 W/m\u00b2 \u21d2 Imax = (\u221a2 + \u221a8)\u00b2 = (3\u221a2)\u00b2 = 18 W/m\u00b2.",
    "iiserTips": "For equal intensities I1 = I2 = I0, Imax = (\u221aI0 + \u221aI0)\u00b2 = (2\u221aI0)\u00b2 = 4I0.",
    "commonTrap": "Assuming Imax = I1 + I2 = 2 + 8 = 10 W/m\u00b2. That is the INCOHERENT sum, not coherent!",
    "crossRefs": [
      "ch24-m03-008",
      "ch24-m03-010",
      "ch24-m03-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-010",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Intensity",
    "title": "Minimum Coherent Interference Intensity",
    "latex": "I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 = I_1 + I_2 - 2\\sqrt{I_1 I_2}",
    "description": "Trough intensity achieved at points of destructive interference where phase difference \u03b4 is an odd multiple of \u03c0 (cos \u03b4 = -1).",
    "variables": [
      {
        "symbol": "I_{\\min}",
        "meaning": "Minimum destructive intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Individual slit intensities",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Destructive phase opposition (\u03b4 = (2m + 1)\u03c0)",
      "Square ensures positive physical quantity"
    ],
    "examApplication": "Numerical Test H: I1 = 2, I2 = 8 \u21d2 Imin = (\u221a8 - \u221a2)\u00b2 = (\u221a2)\u00b2 = 2 W/m\u00b2.",
    "iiserTips": "Imin reaches exactly 0 if and only if I1 = I2.",
    "commonTrap": "Assuming Imin can be negative; optical intensity is strictly non-negative.",
    "crossRefs": [
      "ch24-m03-008",
      "ch24-m03-009",
      "ch24-m03-015"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-011",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Resultant Intensity",
    "title": "Equal-Intensity Interference Distribution",
    "latex": "I_1 = I_2 = I_s \\implies I(\\delta) = 4I_s \\cos^2\\left(\\frac{\\delta}{2}\\right)",
    "description": "The quintessential textbook interference formula. When two interfering beams have identical intensity Is, resultant intensity oscillates cleanly between 0 and 4Is as cos\u00b2(\u03b4/2).",
    "variables": [
      {
        "symbol": "I(\\delta)",
        "meaning": "Resultant intensity as a function of phase difference",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_s",
        "meaning": "Intensity of a single isolated slit",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\delta",
        "meaning": "Phase difference across the two paths",
        "unit": "rad"
      }
    ],
    "validity": [
      "Equal intensity slit sources (symmetric unblocked slits)",
      "Fully coherent illumination"
    ],
    "examApplication": "Numerical Test F & G: at \u03b4 = 0, I = 4Is = 20 W/m\u00b2; at \u03b4 = \u03c0, I = 0.",
    "iiserTips": "Average intensity across a full period [0, 2\u03c0] is exactly 2Is = I1 + I2, confirming energy conservation.",
    "commonTrap": "Writing 2Is cos\u00b2(\u03b4/2) instead of 4Is cos\u00b2(\u03b4/2). Maximum is 4 times individual slit!",
    "crossRefs": [
      "ch24-m03-004",
      "ch24-m03-008",
      "ch24-m04-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-012",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Incoherent Superposition",
    "title": "Incoherent Source Addition & Vanishing Cross-Term",
    "latex": "\\langle I\\rangle = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\langle\\cos\\delta(t)\\rangle = I_1 + I_2 \\quad (\\because \\langle\\cos\\delta\\rangle = 0)",
    "description": "For independent or incoherent light sources, the relative phase \u03b4(t) wanders randomly over time. Over detector integration time, the time-averaged interference cross-term vanishes to zero.",
    "variables": [
      {
        "symbol": "\\langle I\\rangle",
        "meaning": "Time-averaged observed intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Individual incoherent source intensities",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\langle\\cos\\delta\\rangle",
        "meaning": "Time average of fluctuating cosine = 0",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Statistically uncorrelated independent light sources",
      "Detection time much longer than source coherence time (~10^-10 s)"
    ],
    "examApplication": "Numerical Test J: I1 = 2, I2 = 8 \u21d2 \u27e8I\u27e9 = 10 W/m\u00b2; explains why two lightbulbs produce uniform light, not fringes.",
    "iiserTips": "Incoherent addition yields zero visibility (V = 0); no spatial dark or bright fringes appear.",
    "commonTrap": "Expecting interference fringes from two separate flashlights or candles.",
    "crossRefs": [
      "ch24-m03-008",
      "ch24-m03-013",
      "ch24-m03-015"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-013",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Coherence Physics",
    "title": "Temporal Coherence Length and Coherence Time",
    "latex": "\\tau_c \\approx \\frac{1}{\\Delta f}, \\quad L_c = c \\tau_c \\approx \\frac{\\lambda_0^2}{\\Delta \\lambda}",
    "description": "Coherence time \u03c4c is the duration over which an optical wave train maintains predictable phase. Coherence length Lc is the corresponding spatial span along the beam.",
    "variables": [
      {
        "symbol": "\\tau_c",
        "meaning": "Temporal coherence time of optical field",
        "unit": "s"
      },
      {
        "symbol": "L_c",
        "meaning": "Coherence length along propagation axis",
        "unit": "m"
      },
      {
        "symbol": "\\Delta f",
        "meaning": "Spectral frequency linewidth of source",
        "unit": "Hz"
      },
      {
        "symbol": "\\Delta \\lambda",
        "meaning": "Spectral wavelength spread of source",
        "unit": "m"
      }
    ],
    "validity": [
      "Quasi-monochromatic light source",
      "Path difference |\u0394| must be strictly less than Lc to observe interference fringes"
    ],
    "examApplication": "Explaining why white light (broad \u0394\u03bb, tiny Lc ~ 1 \u03bcm) only shows a few colorful fringes near the center.",
    "iiserTips": "He-Ne lasers have Lc ~ meters to kilometers; white light has Lc ~ 1 to 2 micrometers.",
    "commonTrap": "Assuming any monochromatic laser has infinite coherence length; all physical sources have finite linewidth.",
    "crossRefs": [
      "ch24-m03-002",
      "ch24-m03-012",
      "ch24-m04-021"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m03-014",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Polarisation Compatibility",
    "title": "Fresnel-Arago Laws for Polarized Wave Interference",
    "latex": "\\vec{E}_1 \\perp \\vec{E}_2 \\implies \\vec{E}_1 \\cdot \\vec{E}_2 = 0 \\implies I = I_1 + I_2 \\quad (\\text{No Interference})",
    "description": "Two light waves polarized in mutually perpendicular planes do not produce scalar interference fringes under any phase difference because their electric field vectors cannot cancel algebraically.",
    "variables": [
      {
        "symbol": "\\vec{E}_1, \\vec{E}_2",
        "meaning": "Orthogonal electric field vectors (E1 \u00b7 E2 = 0)",
        "unit": "V/m"
      },
      {
        "symbol": "I",
        "meaning": "Resultant intensity without interference cross-term",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Mutually orthogonal polarization states (e.g. s- and p-polarized beams)",
      "Direct scalar intensity detection without polarizing analyzer"
    ],
    "examApplication": "Classic IISER trick question: A polarizer is placed in front of one slit with axis at 90\u00b0 to the other; what happens to fringes? (Fringes disappear; uniform 2I0).",
    "iiserTips": "To restore fringes between orthogonally polarized beams, an analyzer must be placed at 45\u00b0 to project both onto a common axis.",
    "commonTrap": "Assuming coherent waves of any polarization state will interfere; orthogonal polarizations NEVER produce scalar intensity modulation.",
    "crossRefs": [
      "ch24-m03-008",
      "ch24-m06-004",
      "ch24-m06-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-015",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Fringe Quality",
    "title": "Interference Fringe Visibility / Michelson Contrast",
    "latex": "V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}",
    "description": "Quantitative measure of the sharpness and contrast of an interference fringe pattern. Ranges from 0 (completely washed out uniform background) to 1.0 (perfect contrast with pitch dark minima).",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Fringe visibility / contrast coefficient",
        "unit": "Dimensionless (0 to 1)"
      },
      {
        "symbol": "I_{\\max}",
        "meaning": "Peak fringe intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_{\\min}",
        "meaning": "Minimum trough intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Individual beam intensities",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Two-beam coherent interference",
      "Defined for non-zero total illumination"
    ],
    "examApplication": "Numerical Test I: Imax = 18, Imin = 2 \u21d2 V = (18 - 2)/(18 + 2) = 16/20 = 0.80.",
    "iiserTips": "V = 1.0 if and only if I1 = I2. If one slit is narrowed so I1 = 9I2, V = 2(3)/10 = 0.60.",
    "commonTrap": "Reporting visibility greater than 1 or less than 0. V is strictly normalized in [0, 1].",
    "crossRefs": [
      "ch24-m03-009",
      "ch24-m03-010",
      "ch24-m03-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m03-016",
    "chapterId": 24,
    "moduleId": 3,
    "category": "Energy Conservation",
    "title": "Spatial Energy Redistribution in Interference",
    "latex": "\\frac{1}{2\\pi}\\int_{0}^{2\\pi} I(\\delta)\\,d\\delta = \\frac{1}{2\\pi}\\int_{0}^{2\\pi} (I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta)\\,d\\delta = I_1 + I_2",
    "description": "Rigorous proof of energy conservation: the spatial average of the interference intensity over one complete fringe cycle is identically equal to the sum of individual beam intensities.",
    "variables": [
      {
        "symbol": "I(\\delta)",
        "meaning": "Instantaneous spatial intensity distribution",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_1 + I_2",
        "meaning": "Average background energy flux",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Lossless optical media",
      "Integration across complete integer number of spatial fringes"
    ],
    "examApplication": "IISER conceptual question: Does constructive interference create energy? (No, energy missing at minima is redirected to maxima).",
    "iiserTips": "Interference merely redirects the spatial flow of photons; total electromagnetic energy is strictly conserved.",
    "commonTrap": "Thinking the 4Is peak at constructive interference represents a doubling of total source power.",
    "crossRefs": [
      "ch24-m03-008",
      "ch24-m03-011",
      "ch24-m03-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-001",
    "chapterId": 24,
    "moduleId": 4,
    "category": "YDSE Geometry",
    "title": "Young's Double-Slit Geometry and Coordinate Definition",
    "latex": "\\text{Slits } S_1, S_2 \\text{ separated by } d, \\quad \\text{Screen at distance } D, \\quad y = D\\tan\\theta",
    "description": "Standard optical bench geometry for Young's Double-Slit Experiment (YDSE). Coherent narrow slits S1, S2 with centre-to-centre spacing d illuminate an observation screen at distance D >> d.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "Centre-to-centre slit separation",
        "unit": "m (typically 0.1 - 1 mm)"
      },
      {
        "symbol": "D",
        "meaning": "Slit plane to observation screen distance",
        "unit": "m (typically 1 - 2 m)"
      },
      {
        "symbol": "y",
        "meaning": "Linear distance on screen from central axis",
        "unit": "m (typically mm)"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angular position of point on screen",
        "unit": "rad / degrees"
      }
    ],
    "validity": [
      "Far-field Fraunhofer-like screen distance D >> d",
      "Narrow slit widths a << d"
    ],
    "examApplication": "Foundational diagram for all YDSE problems in IISER IAT.",
    "iiserTips": "In typical laboratory setups: d ~ 0.5 mm, D ~ 1.5 m, \u03bb ~ 600 nm. Notice orders of magnitude!",
    "commonTrap": "Confusing slit separation d with slit width a. Slit separation d controls interference; width a controls diffraction.",
    "crossRefs": [
      "ch24-m04-002",
      "ch24-m04-003",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-002",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Path Difference",
    "title": "Exact Angular Path Difference in YDSE",
    "latex": "\\Delta = S_2 P - S_1 P = d\\sin\\theta",
    "description": "Rigorous geometric path difference between rays traveling from slit S2 and slit S1 to an observation point P at angle \u03b8 on a distant screen.",
    "variables": [
      {
        "symbol": "\\Delta",
        "meaning": "Geometric optical path difference",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Slit separation",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Observation angle relative to central normal",
        "unit": "rad / degrees"
      }
    ],
    "validity": [
      "Screen distance D >> d (rays from S1 and S2 are practically parallel)",
      "Exact for all angles \u03b8 from 0\u00b0 to 90\u00b0"
    ],
    "examApplication": "Essential when dealing with large angles, non-paraxial fringes, or determining the total number of fringes on screen.",
    "iiserTips": "Dropped perpendicular from S1 onto ray from S2 gives S2 N = d sin \u03b8.",
    "commonTrap": "Using small-angle approximation dy/D when \u03b8 exceeds ~5\u00b0 to 10\u00b0.",
    "crossRefs": [
      "ch24-m04-001",
      "ch24-m04-003",
      "ch24-m04-004"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-003",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Path Difference",
    "title": "Paraxial Path Difference on Linear Screen",
    "latex": "y \\ll D \\implies \\sin\\theta \\approx \\tan\\theta \\approx \\frac{y}{D} \\implies \\Delta \\approx \\frac{dy}{D}",
    "description": "Small-angle approximation connecting geometric path difference \u0394 directly to linear screen position y. Valid for paraxial region where y/D << 1.",
    "variables": [
      {
        "symbol": "\\Delta",
        "meaning": "Paraxial path difference",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Slit separation",
        "unit": "m"
      },
      {
        "symbol": "y",
        "meaning": "Linear distance from central bright fringe",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Screen distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Small observation angles \u03b8 \u2272 5\u00b0 (|y|/D \u2272 0.1)",
      "D >> d and D >> y"
    ],
    "examApplication": "Standard workhorse formula used in 95% of YDSE numerical problems in IISER IAT.",
    "iiserTips": "Path difference is directly linear in screen coordinate y: \u0394 \u221d y.",
    "commonTrap": "Applying \u0394 = dy/D when calculating maximum possible fringe order across the entire infinite screen.",
    "crossRefs": [
      "ch24-m04-002",
      "ch24-m04-004",
      "ch24-m04-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-004",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Phase Difference",
    "title": "Phase Difference from Path Difference in YDSE",
    "latex": "\\delta = \\frac{2\\pi}{\\lambda}\\Delta \\approx \\frac{2\\pi d y}{\\lambda D}",
    "description": "Direct conversion between geometric optical path difference \u0394 and electromagnetic phase difference \u03b4 between the two interfering wave trains.",
    "variables": [
      {
        "symbol": "\\delta",
        "meaning": "Phase difference at screen coordinate y",
        "unit": "rad"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of light in medium",
        "unit": "m"
      },
      {
        "symbol": "\\Delta",
        "meaning": "Path difference (dy/D)",
        "unit": "m"
      },
      {
        "symbol": "y",
        "meaning": "Screen position",
        "unit": "m"
      }
    ],
    "validity": [
      "Monochromatic light in uniform medium",
      "Zero initial phase offset between slits"
    ],
    "examApplication": "Numerical Test K: \u0394 = \u03bb/4 \u21d2 \u03b4 = (2\u03c0/\u03bb)(\u03bb/4) = \u03c0/2 = 90\u00b0.",
    "iiserTips": "Phase difference of 2\u03c0 corresponds exactly to one full wavelength \u03bb of path difference.",
    "commonTrap": "Inverting the conversion: writing \u03b4 = 2\u03c0 \u03bb / \u0394 (wrong). Remember: 2\u03c0 goes with 1/\u03bb.",
    "crossRefs": [
      "ch24-m04-003",
      "ch24-m04-005",
      "ch24-m04-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-005",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Phase Difference",
    "title": "General Phase Difference with Initial Slit Offset",
    "latex": "\\delta_{\\text{total}} = \\frac{2\\pi}{\\lambda}\\Delta + \\delta_0 = \\frac{2\\pi dy}{\\lambda D} + \\delta_0",
    "description": "Generalized phase difference when the slits themselves have an initial intrinsic phase offset \u03b40 (e.g. tilted primary source or phase plate in front of one slit).",
    "variables": [
      {
        "symbol": "\\delta_{\\text{total}}",
        "meaning": "Total combined phase difference",
        "unit": "rad"
      },
      {
        "symbol": "\\delta_0",
        "meaning": "Initial phase difference at the slit plane",
        "unit": "rad"
      }
    ],
    "validity": [
      "Coherent illumination with non-symmetric incidence",
      "Small angle paraxial approximation"
    ],
    "examApplication": "Used when the primary source slit S is displaced vertically by distance s0 relative to the central axis.",
    "iiserTips": "If primary source is shifted upward by s0, central fringe shifts DOWNWARD by y0 = (D/d1) s0.",
    "commonTrap": "Assuming central fringe always stays at y = 0; an initial phase offset shifts the central fringe.",
    "crossRefs": [
      "ch24-m04-004",
      "ch24-m04-008",
      "ch24-m04-019"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m04-006",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Bright Fringes",
    "title": "Constructive Condition for YDSE Bright Fringes",
    "latex": "\\Delta = m\\lambda \\quad \\implies \\quad d\\sin\\theta = m\\lambda \\quad (m = 0, \\pm 1, \\pm 2, \\dots)",
    "description": "Condition for bright interference maxima in Young's experiment: path difference must be an exact integer multiple of wavelength.",
    "variables": [
      {
        "symbol": "\\Delta",
        "meaning": "Path difference",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Fringe order integer (0 = central, \u00b11 = 1st order, ...)",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of light",
        "unit": "m"
      }
    ],
    "validity": [
      "Coherent illumination without initial phase offset",
      "Constructive crest-to-crest wave superposition"
    ],
    "examApplication": "Determining angles and screen positions of bright fringes.",
    "iiserTips": "m = 0 is the central zeroth-order maximum; m = +1 and m = -1 are symmetric first-order maxima.",
    "commonTrap": "Do not confuse with diffraction minima! In single-slit diffraction, a sin \u03b8 = m\u03bb is MINIMUM; in YDSE, d sin \u03b8 = m\u03bb is MAXIMUM.",
    "crossRefs": [
      "ch24-m04-007",
      "ch24-m04-009",
      "ch24-m05-004"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-007",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Bright Fringes",
    "title": "Linear Position of m-th Bright Fringe",
    "latex": "y_m = m \\frac{\\lambda D}{d} = m \\beta, \\quad m = 0, \\pm 1, \\pm 2, \\dots",
    "description": "Linear position of the m-th order bright fringe on the observation screen measured from the central bright axis (y = 0).",
    "variables": [
      {
        "symbol": "y_m",
        "meaning": "Screen distance of m-th bright fringe from center",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Bright fringe order",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\beta",
        "meaning": "Fringe width (\u03bbD/d)",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial small-angle regime (m\u03b2 << D)",
      "Uniform medium"
    ],
    "examApplication": "Numerical Test M: for \u03b2 = 2.4 mm, 3rd bright fringe is at y3 = 3(2.4) = 7.2 mm.",
    "iiserTips": "Distance between m-th bright fringe and n-th bright fringe on the same side is |m - n| \u03b2.",
    "commonTrap": "Measuring from the screen edge instead of the central axis y = 0.",
    "crossRefs": [
      "ch24-m04-006",
      "ch24-m04-008",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-008",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Bright Fringes",
    "title": "Central Bright Fringe Position and Symmetry",
    "latex": "m = 0 \\implies y_0 = 0, \\quad \\Delta = 0, \\quad \\delta = 0, \\quad I = 4I_s",
    "description": "The central zeroth-order maximum lies on the perpendicular bisector of the two slits (y = 0). Here path difference is identically zero for all wavelengths.",
    "variables": [
      {
        "symbol": "y_0",
        "meaning": "Central bright fringe coordinate = 0",
        "unit": "m"
      },
      {
        "symbol": "I",
        "meaning": "Intensity at central maximum = 4Is",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Symmetric optical setup without optical delay in either path",
      "Central fringe is achromatic (pure white) when illuminated by white light"
    ],
    "examApplication": "Reference origin for all YDSE fringe measurements.",
    "iiserTips": "Central fringe has \u0394 = 0 independent of wavelength; all colors reinforce at the center to produce white light.",
    "commonTrap": "Assuming central fringe shifts when changing wavelength \u03bb; central fringe stays at y = 0 regardless of \u03bb.",
    "crossRefs": [
      "ch24-m04-007",
      "ch24-m04-019",
      "ch24-m04-021"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-009",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Dark Fringes",
    "title": "Destructive Condition for YDSE Dark Fringes",
    "latex": "\\Delta = \\left(m + \\frac{1}{2}\\right)\\lambda \\quad \\implies \\quad d\\sin\\theta = \\left(m + \\frac{1}{2}\\right)\\lambda \\quad (m = 0, \\pm 1, \\pm 2, \\dots)",
    "description": "Condition for dark interference minima: path difference must be an odd half-integer multiple of wavelength, producing destructive wave cancellation.",
    "variables": [
      {
        "symbol": "\\Delta",
        "meaning": "Path difference",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Dark fringe index (m = 0 \u2192 1st dark, m = 1 \u2192 2nd dark, m = 2 \u2192 3rd dark)",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Coherent beams with equal or unequal amplitudes",
      "Alternative index form: (2n - 1)\u03bb/2 for n = 1, 2, 3, ..."
    ],
    "examApplication": "Determining exact angular and linear positions of dark fringes.",
    "iiserTips": "1st dark fringe is at \u0394 = 0.5\u03bb; 2nd dark is at \u0394 = 1.5\u03bb; 3rd dark is at \u0394 = 2.5\u03bb.",
    "commonTrap": "Using m = 3 for the 3rd dark fringe in (m + 1/2)\u03bb. In (m + 1/2), 3rd dark has m = 2 (gives 2.5\u03bb)!",
    "crossRefs": [
      "ch24-m04-006",
      "ch24-m04-010",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-010",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Dark Fringes",
    "title": "Linear Position of m-th Dark Fringe",
    "latex": "y_m^{\\text{dark}} = \\left(m + \\frac{1}{2}\\right)\\frac{\\lambda D}{d} = \\left(m + \\frac{1}{2}\\right)\\beta",
    "description": "Linear position of the dark fringe on the screen measured from the central bright axis.",
    "variables": [
      {
        "symbol": "y_m^{\\text{dark}}",
        "meaning": "Distance from center to dark fringe",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Index (0 for 1st dark, 1 for 2nd dark, 2 for 3rd dark)",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\beta",
        "meaning": "Fringe width (\u03bbD/d)",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial small-angle regime",
      "Linear equidistant fringes"
    ],
    "examApplication": "Numerical Test N: 3rd dark fringe (m = 2) is at y = 2.5(2.4 mm) = 6.0 mm.",
    "iiserTips": "Dark fringes lie exactly halfway between adjacent bright fringes: y1_dark = 0.5\u03b2, y2_dark = 1.5\u03b2, y3_dark = 2.5\u03b2.",
    "commonTrap": "Confusing index conventions: (m + 1/2) with m=0,1,2 vs. (2n - 1)/2 with n=1,2,3.",
    "crossRefs": [
      "ch24-m04-007",
      "ch24-m04-009",
      "ch24-m04-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-011",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Fringe Width",
    "title": "Interference Fringe Width Master Formula",
    "latex": "\\boxed{\\beta = \\frac{\\lambda D}{d}}",
    "description": "The fundamental formula for fringe width in Young's experiment: separation between two consecutive bright fringes or two consecutive dark fringes.",
    "variables": [
      {
        "symbol": "\\beta",
        "meaning": "Linear fringe width / spacing",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of light in medium",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Slit-to-screen distance",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Slit separation",
        "unit": "m"
      }
    ],
    "validity": [
      "D >> d and paraxial approximation y << D",
      "Uniform monochromatic medium",
      "Ideal narrow slits"
    ],
    "examApplication": "Numerical Test L: \u03bb = 600 nm, D = 2 m, d = 0.5 mm \u21d2 \u03b2 = (6\u00d710^-7 \u00d7 2)/(5\u00d710^-4) = 2.4 mm.",
    "iiserTips": "Angular fringe width is \u03b80 = \u03b2/D = \u03bb/d (independent of screen distance D!).",
    "commonTrap": "Inverting d and D: writing \u03bbd/D instead of \u03bbD/d. Remember: larger screen distance D spreads fringes wider!",
    "crossRefs": [
      "ch24-m04-007",
      "ch24-m04-012",
      "ch24-m04-013"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-012",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Fringe Width",
    "title": "Bright-to-Bright and Bright-to-Adjacent-Dark Separations",
    "latex": "\\Delta y_{\\text{bright-bright}} = \\beta, \\quad \\Delta y_{\\text{dark-dark}} = \\beta, \\quad \\Delta y_{\\text{bright-dark}} = \\frac{\\beta}{2} = \\frac{\\lambda D}{2d}",
    "description": "Summary of spatial intervals across the interference pattern. Bright fringes are spaced by \u03b2; dark fringes are spaced by \u03b2; distance from any peak to adjacent valley is \u03b2/2.",
    "variables": [
      {
        "symbol": "\\beta",
        "meaning": "Full fringe width",
        "unit": "m"
      },
      {
        "symbol": "\\beta / 2",
        "meaning": "Bright-to-adjacent-dark half width",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform sinusoidal interference pattern",
      "Equal-spacing paraxial regime"
    ],
    "examApplication": "Numerical Test O: for \u03b2 = 2.4 mm, bright-to-adjacent-dark separation is 1.2 mm.",
    "iiserTips": "If a problem asks for distance from 1st bright to 1st dark on same side: y1 - y1_dark = \u03b2 - 0.5\u03b2 = 0.5\u03b2.",
    "commonTrap": "Reporting \u03b2 when asked for bright-to-adjacent-dark distance.",
    "crossRefs": [
      "ch24-m04-007",
      "ch24-m04-010",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-013",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Fringe Width Proportionalities",
    "title": "Fringe Width Scaling with Wavelength",
    "latex": "\\beta \\propto \\lambda \\quad (D, d = \\text{constant}) \\implies \\frac{\\beta_1}{\\beta_2} = \\frac{\\lambda_1}{\\lambda_2}",
    "description": "Fringe width is directly proportional to optical wavelength. Longer wavelength red light forms broader fringes; shorter wavelength violet light forms narrower fringes.",
    "variables": [
      {
        "symbol": "\\beta",
        "meaning": "Fringe width",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m / nm"
      }
    ],
    "validity": [
      "Fixed slit separation d and screen distance D",
      "Small-angle approximation"
    ],
    "examApplication": "Numerical Test R: increasing \u03bb from 600 nm to 750 nm expands \u03b2 from 2.4 mm to 3.0 mm.",
    "iiserTips": "Red fringes are ~1.75 times wider than violet fringes (700 nm / 400 nm).",
    "commonTrap": "Assuming blue/violet light produces wider fringes because of higher frequency.",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m04-014",
      "ch24-m04-021"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-014",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Fringe Width Proportionalities",
    "title": "Fringe Width Scaling with Screen Distance D",
    "latex": "\\beta \\propto D \\quad (\\lambda, d = \\text{constant}) \\implies \\frac{\\beta_1}{\\beta_2} = \\frac{D_1}{D_2}",
    "description": "Fringe width expands linearly as the observation screen is moved further away from the slit plane, maintaining constant angular fringe width \u03b80 = \u03bb/d.",
    "variables": [
      {
        "symbol": "\\beta",
        "meaning": "Linear fringe width",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Screen distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Fixed wavelength \u03bb and slit separation d",
      "Screen kept in far field D >> d"
    ],
    "examApplication": "Numerical Test Q: doubling D from 2.0 m to 4.0 m doubles fringe width from 2.4 mm to 4.8 mm.",
    "iiserTips": "Moving screen away makes fringes easier to resolve with the naked eye, but fringe brightness drops due to geometric dilution.",
    "commonTrap": "Thinking angular fringe separation changes when screen moves; angular separation \u03b80 = \u03bb/d is constant.",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m04-013",
      "ch24-m04-015"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-015",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Fringe Width Proportionalities",
    "title": "Fringe Width Inversely with Slit Separation d",
    "latex": "\\beta \\propto \\frac{1}{d} \\quad (\\lambda, D = \\text{constant}) \\implies \\frac{\\beta_1}{\\beta_2} = \\frac{d_2}{d_1}",
    "description": "Fringe width is inversely proportional to the slit separation d. Bringing slits closer together expands the fringe pattern; separating slits packs fringes tightly together.",
    "variables": [
      {
        "symbol": "\\beta",
        "meaning": "Fringe width",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Slit separation",
        "unit": "m"
      }
    ],
    "validity": [
      "Fixed wavelength \u03bb and screen distance D",
      "d must remain significantly larger than wavelength \u03bb"
    ],
    "examApplication": "Numerical Test P: doubling slit separation d from 0.5 mm to 1.0 mm halves fringe width from 2.4 mm to 1.2 mm.",
    "iiserTips": "If slits are placed too far apart (e.g. d = 1 cm), \u03b2 becomes ~10^-5 m = 10 \u03bcm, too fine to resolve without a microscope.",
    "commonTrap": "Increasing slit separation hoping to make fringes larger; it does the opposite!",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m04-013",
      "ch24-m04-014"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-016",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Screen Intensity Profile",
    "title": "Two-Slit Intensity Distribution on Screen",
    "latex": "I(y) = 4I_s \\cos^2\\left(\\frac{\\pi d y}{\\lambda D}\\right) = 4I_s \\cos^2\\left(\\frac{\\pi y}{\\beta}\\right)",
    "description": "Continuous intensity profile across the screen for ideal narrow slits. Exhibits periodic cos\u00b2 modulation with peaks of 4Is at y = m\u03b2 and complete zeros at y = (m + 1/2)\u03b2.",
    "variables": [
      {
        "symbol": "I(y)",
        "meaning": "Irradiance at screen coordinate y",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_s",
        "meaning": "Single slit illumination intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\beta",
        "meaning": "Fringe width (\u03bbD/d)",
        "unit": "m"
      },
      {
        "symbol": "y",
        "meaning": "Screen coordinate",
        "unit": "m"
      }
    ],
    "validity": [
      "Ideal line slits (infinitesimal width a << \u03bb)",
      "Small-angle paraxial approximation",
      "Equal illumination of both slits"
    ],
    "examApplication": "Plotted in Visualizations H, I, J and tested in calculating intensity at fractional fringe positions (e.g. y = \u03b2/4, \u03b2/3).",
    "iiserTips": "At y = \u03b2/4, I = 4Is cos\u00b2(\u03c0/4) = 4Is (1/\u221a2)\u00b2 = 2Is (half peak intensity). At y = \u03b2/3, I = 4Is cos\u00b2(\u03c0/3) = Is.",
    "commonTrap": "Assuming intensity drops linearly from 4Is to 0; it follows a smooth cos\u00b2 curve.",
    "crossRefs": [
      "ch24-m03-011",
      "ch24-m04-004",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-017",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Medium Immersion",
    "title": "YDSE Immersed in Transparent Liquid",
    "latex": "\\lambda_{\\text{med}} = \\frac{\\lambda_0}{n} \\implies \\beta_{\\text{med}} = \\frac{\\lambda_0 D}{n d} = \\frac{\\beta_{\\text{air}}}{n}",
    "description": "When the entire double-slit apparatus is submerged in a liquid of refractive index n, wavelength contracts by factor 1/n, causing fringe width to contract uniformly by 1/n.",
    "variables": [
      {
        "symbol": "\\beta_{\\text{med}}",
        "meaning": "Fringe width in liquid medium",
        "unit": "m"
      },
      {
        "symbol": "\\beta_{\\text{air}}",
        "meaning": "Original fringe width in air",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of liquid (e.g. water n = 4/3)",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Entire apparatus (slits and screen) submerged in uniform liquid",
      "Constant source frequency"
    ],
    "examApplication": "Standard IISER question: YDSE in water (n = 4/3): \u03b2_water = (3/4) \u03b2_air = 0.75 \u03b2_air (fringes shrink by 25%).",
    "iiserTips": "Fringes contract toward the central axis; central fringe position y = 0 remains strictly stationary.",
    "commonTrap": "Multiplying by n instead of dividing: writing \u03b2_med = n \u03b2_air. Fringes always CONTRACT in denser medium!",
    "crossRefs": [
      "ch24-m01-015",
      "ch24-m02-009",
      "ch24-m04-011"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-018",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Thin Sheet Insertion",
    "title": "Optical Path Delay Introduced by Transparent Sheet",
    "latex": "\\Delta_{\\text{sheet}} = (n - 1)t",
    "description": "When a thin transparent sheet of thickness t and refractive index n is placed in the path from one slit, the optical path through the sheet increases from t to nt, adding extra path delay (n - 1)t.",
    "variables": [
      {
        "symbol": "\\Delta_{\\text{sheet}}",
        "meaning": "Extra optical path added to covered path",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of sheet material",
        "unit": "Dimensionless"
      },
      {
        "symbol": "t",
        "meaning": "Physical thickness of transparent sheet",
        "unit": "m"
      }
    ],
    "validity": [
      "Near-normal incidence through thin uniform plane-parallel sheet",
      "Surrounding medium is air (n_air \u2248 1)"
    ],
    "examApplication": "Foundation for measuring thin film thickness using fringe displacement in interferometry.",
    "iiserTips": "If surrounding medium has index n_med, extra optical path is \u0394 = (n - n_med)t.",
    "commonTrap": "Using nt instead of (n - 1)t. Light already had to travel geometric distance t in air; extra delay is nt - t = (n - 1)t.",
    "crossRefs": [
      "ch24-m02-013",
      "ch24-m04-019",
      "ch24-m04-020"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-019",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Thin Sheet Insertion",
    "title": "Fringe Shift from Thin Transparent Sheet",
    "latex": "\\boxed{s = \\frac{D(n - 1)t}{d} = \\frac{\\beta (n - 1)t}{\\lambda}}",
    "description": "Total lateral displacement of the entire interference fringe pattern on the screen caused by introducing a thin plate of thickness t and index n in front of one slit. Pattern shifts toward the covered slit.",
    "variables": [
      {
        "symbol": "s",
        "meaning": "Linear fringe displacement on screen",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index of sheet",
        "unit": "Dimensionless"
      },
      {
        "symbol": "t",
        "meaning": "Sheet thickness",
        "unit": "m"
      },
      {
        "symbol": "\\beta",
        "meaning": "Fringe width",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Small-angle approximation",
      "Single sheet covering one slit path completely"
    ],
    "examApplication": "Numerical Test S: n = 1.5, t = 2 \u03bcm, D = 2 m, d = 0.5 mm \u21d2 s = [2(0.5)(2\u00d710^-6)]/(5\u00d710^-4) = 4.0 mm.",
    "iiserTips": "Number of fringes shifted across the crosshair is N = s/\u03b2 = (n - 1)t / \u03bb.",
    "commonTrap": "Assuming the shift direction is away from the covered slit. Fringes shift TOWARD the covered slit!",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m04-018",
      "ch24-m04-020"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-020",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Thin Sheet Insertion",
    "title": "Invariance of Fringe Spacing After Sheet Insertion",
    "latex": "\\beta_{\\text{after}} = \\beta_{\\text{before}} = \\frac{\\lambda D}{d}",
    "description": "A uniform thin transparent sheet placed in front of one slit adds an identical constant phase delay to all rays from that slit. Consequently, the pattern shifts bodily without altering fringe width \u03b2.",
    "variables": [
      {
        "symbol": "\\beta_{\\text{after}}",
        "meaning": "Fringe width after sheet is inserted",
        "unit": "m"
      },
      {
        "symbol": "\\beta_{\\text{before}}",
        "meaning": "Fringe width before sheet was inserted",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform planar sheet of constant thickness t",
      "No wedge angle or spatial gradient in index"
    ],
    "examApplication": "Numerical Test T & major conceptual trap in IISER IAT.",
    "iiserTips": "The entire pattern moves as a rigid stencil; fringe spacing \u03b2 is 100% unaltered.",
    "commonTrap": "Assuming fringe width expands or contracts when a glass plate is introduced.",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m04-018",
      "ch24-m04-019"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-021",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Polychromatic Interference",
    "title": "White Light Interference in Young's Experiment",
    "latex": "y = 0 \\implies \\Delta = 0 \\text{ (White Fringe)}, \\quad y_1^{\\text{violet}} < y_1^{\\text{red}} \\text{ (Colored Edges)}",
    "description": "When YDSE is illuminated with white light, the central fringe is purely white because all spectral wavelengths satisfy \u0394 = 0. Away from center, colored fringes form (violet inside, red outside) before blurring into uniform white.",
    "variables": [
      {
        "symbol": "y = 0",
        "meaning": "Central achromatic white fringe",
        "unit": "m"
      },
      {
        "symbol": "y_1^{\\text{violet}}",
        "meaning": "First violet maximum (~400 nm)",
        "unit": "m"
      },
      {
        "symbol": "y_1^{\\text{red}}",
        "meaning": "First red maximum (~700 nm)",
        "unit": "m"
      }
    ],
    "validity": [
      "Polychromatic continuous spectrum illumination",
      "Equal-length paths from primary source to both slits"
    ],
    "examApplication": "Identifying the central fringe among dozens of identical-looking monochromatic fringes.",
    "iiserTips": "Only a few colorful fringes are visible (~5 to 8) before different colors overlap completely to produce uniform illumination.",
    "commonTrap": "Thinking all fringes are white; only the central zero-order fringe is white.",
    "crossRefs": [
      "ch24-m04-008",
      "ch24-m04-013",
      "ch24-m03-013"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m04-022",
    "chapterId": 24,
    "moduleId": 4,
    "category": "Real Slit Modulation",
    "title": "Finite Slit Width Envelope and Missing Orders",
    "latex": "I(\\theta) = 4I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2 \\cos^2\\left(\\frac{\\pi d\\sin\\theta}{\\lambda}\\right), \\quad \\text{Missing: } \\frac{d}{a} = \\frac{m_{\\text{int}}}{m_{\\text{diff}}}",
    "description": "In physical experiments, slits have finite width a. Double-slit interference fringes are modulated under a single-slit diffraction envelope. If an interference peak coincides with a diffraction zero, that order is missing.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "Slit separation",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Width of individual slit",
        "unit": "m"
      },
      {
        "symbol": "m_{\\text{int}}",
        "meaning": "Interference bright order (d sin \u03b8 = m_int \u03bb)",
        "unit": "Dimensionless"
      },
      {
        "symbol": "m_{\\text{diff}}",
        "meaning": "Diffraction minimum order (a sin \u03b8 = m_diff \u03bb)",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Identical finite slits with a < d",
      "Fraunhofer far-field diffraction regime"
    ],
    "examApplication": "If d = 3a, then for m_diff = 1, m_int = 3 \u21d2 the 3rd, 6th, 9th interference fringes are completely missing from the screen.",
    "iiserTips": "Number of interference fringes inside central diffraction maximum is N = 2(d/a) - 1.",
    "commonTrap": "Assuming double-slit interference has infinite equal-brightness fringes; diffraction envelope suppresses outer fringes.",
    "crossRefs": [
      "ch24-m04-016",
      "ch24-m05-004",
      "ch24-m05-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-001",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Fundamentals",
    "title": "Diffraction Definition & Wave Bending",
    "latex": "\\text{Diffraction parameter: } \\frac{\\lambda}{a} \\sim 1",
    "description": "Diffraction is the non-rectilinear spreading, bending, and interference of light waves when passing through an aperture or around the edge of an obstacle of size comparable to optical wavelength.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of light wave",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Linear dimension of aperture / obstacle",
        "unit": "m"
      }
    ],
    "validity": [
      "Wave phenomenon universal across light, sound, radio, and matter waves",
      "Prominent when aperture dimension a is comparable to or smaller than wavelength \u03bb"
    ],
    "examApplication": "Explaining why sound waves diffract easily around doors (\u03bb ~ 1 m), while light waves (\u03bb ~ 0.5 \u03bcm) require microscopic apertures.",
    "iiserTips": "If a >> \u03bb, diffraction spreading \u03b8 ~ \u03bb/a \u2192 0, yielding the geometric ray optics shadow limit.",
    "commonTrap": "Confusing diffraction with refraction; diffraction occurs in a single uniform medium without boundary index change.",
    "crossRefs": [
      "ch24-m01-003",
      "ch24-m05-003",
      "ch24-m05-015"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-002",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Regimes",
    "title": "Fresnel vs. Fraunhofer Diffraction Regimes",
    "latex": "z_F = \\frac{a^2}{\\lambda}, \\quad D \\ll z_F \\text{ (Fresnel)}, \\quad D \\gg z_F \\text{ (Fraunhofer)}",
    "description": "Fresnel diffraction occurs in the near field where source/screen are at finite distance and wavefront curvature matters. Fraunhofer diffraction occurs in the far field with plane wavefronts.",
    "variables": [
      {
        "symbol": "z_F",
        "meaning": "Fresnel Rayleigh distance",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Aperture width",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Propagation distance from aperture to screen",
        "unit": "m"
      }
    ],
    "validity": [
      "Fresnel: curved wavefronts, complex mathematical Fresnel integrals",
      "Fraunhofer: parallel rays, easily observed using converging lenses to focus parallel rays"
    ],
    "examApplication": "Distinguishing between experimental configurations and identifying when lens-based Fraunhofer diffraction applies.",
    "iiserTips": "NCERT syllabus and IISER IAT focus exclusively on Fraunhofer diffraction.",
    "commonTrap": "Assuming Fraunhofer diffraction requires infinite physical distance; placing a convex lens behind the slit brings far-field pattern to focal plane.",
    "crossRefs": [
      "ch24-m05-001",
      "ch24-m05-003",
      "ch24-m05-004"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m05-003",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Single-Slit Geometry",
    "title": "Single-Slit Fraunhofer Geometry and Coordinates",
    "latex": "\\text{Slit width } a, \\quad \\text{Screen at distance } D, \\quad y = D\\tan\\theta \\approx D\\sin\\theta",
    "description": "Standard single-slit diffraction bench. A plane wavefront of wavelength \u03bb illuminates a slit of width a. Diffracted wavelets interfere across angle \u03b8 to form the pattern on screen at distance D.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m (typically 0.05 - 0.5 mm)"
      },
      {
        "symbol": "D",
        "meaning": "Slit-to-screen distance",
        "unit": "m (typically 1 - 2 m)"
      },
      {
        "symbol": "\\theta",
        "meaning": "Diffraction angle",
        "unit": "rad"
      },
      {
        "symbol": "y",
        "meaning": "Screen linear coordinate from central axis",
        "unit": "m"
      }
    ],
    "validity": [
      "Fraunhofer far-field regime (D >> a\u00b2/\u03bb)",
      "Slit width a >> \u03bb for paraxial angular range"
    ],
    "examApplication": "Diagram setup for all single-slit calculations.",
    "iiserTips": "Top edge of slit is at -a/2, bottom edge at +a/2. Path difference across extreme edges is a sin \u03b8.",
    "commonTrap": "Confusing slit width a with double-slit separation d.",
    "crossRefs": [
      "ch24-m04-001",
      "ch24-m05-004",
      "ch24-m05-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-004",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Minima",
    "title": "Single-Slit Destructive Interference Minima",
    "latex": "\\boxed{a \\sin\\theta = m\\lambda} \\quad (m = \\pm 1, \\pm 2, \\pm 3, \\dots, \\quad m \\neq 0)",
    "description": "Condition for dark minima in single-slit Fraunhofer diffraction. The slit is mentally divided into 2m equal sub-zones such that wavelets from corresponding pairs cancel completely.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angular position of diffraction minimum",
        "unit": "rad"
      },
      {
        "symbol": "m",
        "meaning": "Non-zero integer order",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniformly illuminated rectangular slit",
      "m must be NON-ZERO integer; m = 0 corresponds to the central maximum!"
    ],
    "examApplication": "Numerical Test U & Z; the most commonly tested diffraction formula in IISER IAT.",
    "iiserTips": "For m = 1, divide slit into 2 halves. Path difference between corresponding points is (a/2) sin \u03b8 = \u03bb/2 (destructive cancellation).",
    "commonTrap": "CRITICAL TRAP: Writing m = 0 as a minimum. At m = 0, sin \u03b8 = 0 is the peak of the CENTRAL MAXIMUM!",
    "crossRefs": [
      "ch24-m04-006",
      "ch24-m05-005",
      "ch24-m05-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-005",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Minima",
    "title": "First Minimum Angular Position",
    "latex": "\\sin\\theta_1 = \\frac{\\lambda}{a} \\approx \\theta_1 \\quad (\\text{for } \\lambda \\ll a)",
    "description": "Angular boundary marking the outer edge of the central diffraction peak. Beyond \u03b81, intensity enters the first secondary maximum lobe.",
    "variables": [
      {
        "symbol": "\\theta_1",
        "meaning": "Angular half-width of central maximum",
        "unit": "rad"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "\u03bb \u2264 a (if \u03bb > a, no real angle satisfies sin \u03b8 = \u03bb/a; wave spreads across entire hemisphere)",
      "Small angle approximation in radians"
    ],
    "examApplication": "Numerical Test U: \u03bb = 600 nm, a = 0.2 mm \u21d2 sin \u03b81 = 6\u00d710^-7 / 2\u00d710^-4 = 0.003 \u21d2 \u03b81 \u2248 0.003 rad = 0.1719\u00b0.",
    "iiserTips": "Multiply radians by (180/\u03c0) to get degrees: 0.003 rad \u00d7 57.296\u00b0/rad \u2248 0.172\u00b0.",
    "commonTrap": "Forgetting that \u03b81 obtained from \u03bb/a is in RADIANS, not degrees.",
    "crossRefs": [
      "ch24-m05-004",
      "ch24-m05-006",
      "ch24-m05-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-006",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Minima",
    "title": "Linear Position of First Diffraction Minimum",
    "latex": "y_1 = D\\tan\\theta_1 \\approx \\frac{\\lambda D}{a}",
    "description": "Linear distance on the screen from the central optical axis to the center of the first dark diffraction band on either side.",
    "variables": [
      {
        "symbol": "y_1",
        "meaning": "Linear distance to first minimum",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Screen distance",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial small-angle approximation (tan \u03b8 \u2248 sin \u03b8 \u2248 y/D)",
      "D >> y1"
    ],
    "examApplication": "Distance from central axis to edge of central bright spot.",
    "iiserTips": "y1 is the HALF-WIDTH of the central maximum. Total width of central maximum is 2y1.",
    "commonTrap": "Reporting y1 as the full central maximum width instead of the half-width.",
    "crossRefs": [
      "ch24-m05-005",
      "ch24-m05-008",
      "ch24-m05-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-007",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Central Maximum",
    "title": "Angular Width of Central Diffraction Maximum",
    "latex": "\\boxed{\\Delta\\theta_{\\text{central}} = 2\\theta_1 \\approx \\frac{2\\lambda}{a}} \\quad (\\text{radians})",
    "description": "Total angular spread of the central bright maximum spanning from the first minimum on the negative side (-\u03b81) to the first minimum on the positive side (+\u03b81).",
    "variables": [
      {
        "symbol": "\\Delta\\theta_{\\text{central}}",
        "meaning": "Total angular width of central maximum",
        "unit": "rad"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength of light",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Fraunhofer diffraction regime",
      "Small-angle approximation (\u03bb/a << 1)"
    ],
    "examApplication": "Angular divergence of laser beams passing through limiting apertures.",
    "iiserTips": "Notice angular width is strictly independent of screen distance D; it depends only on \u03bb and a.",
    "commonTrap": "Writing \u03bb/a instead of 2\u03bb/a. Central maximum spans from -\u03bb/a to +\u03bb/a, so width is 2\u03bb/a!",
    "crossRefs": [
      "ch24-m05-005",
      "ch24-m05-008",
      "ch24-m05-010"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-008",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Central Maximum",
    "title": "Linear Width of Central Diffraction Maximum",
    "latex": "\\boxed{W = 2y_1 \\approx \\frac{2\\lambda D}{a}}",
    "description": "Total linear span of the central bright diffraction peak on the observation screen between the two first-order minima.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Total linear width of central maximum",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Slit-to-screen distance",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Distant screen (D >> a)",
      "Small angles (W << D)"
    ],
    "examApplication": "Numerical Test V: \u03bb = 600 nm, a = 0.2 mm, D = 2 m \u21d2 W = 2(6\u00d710^-7 \u00d7 2)/(2\u00d710^-4) = 12.0 mm.",
    "iiserTips": "Central maximum width W is exactly TWICE the width of any subsequent secondary maximum fringe (w_sec = \u03bbD/a).",
    "commonTrap": "Confusing W = 2\u03bbD/a with YDSE fringe width \u03b2 = \u03bbD/d. Central diffraction width has a factor of 2!",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m05-006",
      "ch24-m05-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-009",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Central Maximum",
    "title": "Central Maximum Half-Width Relation",
    "latex": "\\frac{W}{2} = y_1 \\approx \\frac{\\lambda D}{a}",
    "description": "Linear distance from the central optical axis to the first minimum, equal to exactly half the full central maximum width.",
    "variables": [
      {
        "symbol": "W/2",
        "meaning": "Central maximum half-width",
        "unit": "m"
      },
      {
        "symbol": "\\lambda, D, a",
        "meaning": "Optical parameters",
        "unit": "m"
      }
    ],
    "validity": [
      "Paraxial Fraunhofer diffraction",
      "Symmetric central profile"
    ],
    "examApplication": "Numerical Test W: for W = 12.0 mm, half-width is 6.0 mm.",
    "iiserTips": "Notice W/2 = \u03bbD/a has the exact same algebraic form as secondary fringe width.",
    "commonTrap": "Mixing up half-width and full-width when solving for slit width a.",
    "crossRefs": [
      "ch24-m05-006",
      "ch24-m05-008",
      "ch24-m05-010"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m05-010",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Slit Width Inversion",
    "title": "Slit Width Inversion Law in Diffraction",
    "latex": "W \\propto \\frac{1}{a} \\implies a \\to \\frac{a}{2} \\implies W \\to 2W",
    "description": "Fundamental wave optics paradox: narrowing an aperture makes the diffracted light beam spread out wider. Broadening the slit narrows the diffraction peak toward a sharp geometric line.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Central maximum width",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Fraunhofer regime with a > \u03bb",
      "Constant wavelength \u03bb and screen distance D"
    ],
    "examApplication": "Numerical Test X: halving slit width from 0.2 mm to 0.1 mm doubles central maximum from 12 mm to 24 mm.",
    "iiserTips": "As a \u2192 \u221e, W \u2192 0 (pure ray optics shadow). As a \u2192 \u03bb, W \u2192 \u221e (spherical wave spreading in all directions).",
    "commonTrap": "Common sense intuition tells students a narrower slit should cast a narrower beam. In wave optics, it does the exact OPPOSITE!",
    "crossRefs": [
      "ch24-m05-008",
      "ch24-m05-011",
      "ch24-m05-014"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-011",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Central Maximum Proportionalities",
    "title": "Central Maximum Scaling with Wavelength & Distance",
    "latex": "W \\propto \\lambda, \\quad W \\propto D, \\quad \\frac{W_1}{W_2} = \\frac{\\lambda_1 D_1 a_2}{\\lambda_2 D_2 a_1}",
    "description": "Central diffraction width scales linearly with wavelength \u03bb and screen distance D, and inversely with slit width a.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Linear width of central maximum",
        "unit": "m"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "m"
      },
      {
        "symbol": "D",
        "meaning": "Screen distance",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Far-field small-angle approximation",
      "Single rectangular slit"
    ],
    "examApplication": "Predicting multi-parameter shifts when switching lasers or moving the detector plane.",
    "iiserTips": "Red laser diffracted by a razor blade spreads significantly wider than green or violet laser.",
    "commonTrap": "Assuming blue light spreads more than red light in diffraction; red light always diffracts more!",
    "crossRefs": [
      "ch24-m04-013",
      "ch24-m05-008",
      "ch24-m05-010"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-012",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Intensity Profile",
    "title": "Single-Slit Sinc\u00b2 Intensity Distribution",
    "latex": "\\boxed{I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\quad \\alpha = \\frac{\\pi a\\sin\\theta}{\\lambda} \\approx \\frac{\\pi a y}{\\lambda D}}",
    "description": "Continuous intensity distribution for Fraunhofer single-slit diffraction. The profile is given by the square of the unnormalized sinc function sinc(\u03b1) = sin(\u03b1)/\u03b1.",
    "variables": [
      {
        "symbol": "I(\\theta)",
        "meaning": "Diffracted intensity at angle \u03b8",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_0",
        "meaning": "Peak intensity at screen center (\u03b8 = 0)",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Diffraction phase parameter (half total phase across slit)",
        "unit": "rad"
      },
      {
        "symbol": "a",
        "meaning": "Slit width",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform planar amplitude across rectangular slit aperture",
      "Far-field Fraunhofer approximation"
    ],
    "examApplication": "Numerical Tests Y, Z, AA and plotted in Visualizations M, N, O.",
    "iiserTips": "Minima occur where sin \u03b1 = 0 with \u03b1 \u2260 0, meaning \u03b1 = \u00b1\u03c0, \u00b12\u03c0, \u00b13\u03c0 \u21d2 a sin \u03b8 = m\u03bb.",
    "commonTrap": "Forgetting that \u03b1 is half the phase difference across the slit: total phase across slit is 2\u03b1.",
    "crossRefs": [
      "ch24-m05-004",
      "ch24-m05-013",
      "ch24-m05-014"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-013",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Diffraction Intensity Profile",
    "title": "Central Maximum Intensity Limit (\u03b1 \u2192 0)",
    "latex": "\\lim_{\\alpha \\to 0} \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2 = 1.000 \\implies I(0) = I_0 = I_{\\max}",
    "description": "At the exact geometric center (\u03b8 = 0), \u03b1 = 0 produces the indeterminate form (0/0). Using L'H\u00f4pital's rule or Taylor series, the limit is identically 1.0, yielding the global intensity peak I0.",
    "variables": [
      {
        "symbol": "I(0)",
        "meaning": "Central peak intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\lim_{\\alpha \\to 0}",
        "meaning": "Calculus limit",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Universal mathematical identity: lim_{x\u21920} (sin x / x) = 1",
      "Guarantees numerical stability in simulation engines (no NaN)"
    ],
    "examApplication": "Numerical Test Y: confirms central peak has normalized intensity exactly 1.000.",
    "iiserTips": "In computer code: `const sinc = alpha === 0 ? 1 : Math.sin(alpha) / alpha;`.",
    "commonTrap": "Software crash or NaN error when evaluating sin(0)/0 at screen origin.",
    "crossRefs": [
      "ch24-m05-012",
      "ch24-m05-014"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m05-014",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Secondary Maxima",
    "title": "Secondary Maxima Positions and Intensity Ratios",
    "latex": "\\frac{dI}{d\\alpha} = 0 \\implies \\tan\\alpha = \\alpha \\implies \\frac{I_1}{I_0} \\approx 4.72\\%, \\quad \\frac{I_2}{I_0} \\approx 1.65\\%",
    "description": "Secondary diffraction maxima occur where tan \u03b1 = \u03b1. The 1st side lobe (at \u03b1 \u2248 1.4303\u03c0) carries only 4.72% of peak intensity; the 2nd side lobe (at \u03b1 \u2248 2.4590\u03c0) carries only 1.65%.",
    "variables": [
      {
        "symbol": "I_1 / I_0",
        "meaning": "1st secondary maximum intensity ratio",
        "unit": "4.72% (\u2248 1/21)"
      },
      {
        "symbol": "I_2 / I_0",
        "meaning": "2nd secondary maximum intensity ratio",
        "unit": "1.65% (\u2248 1/61)"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Transcendental root (not exactly half-integers)",
        "unit": "rad"
      }
    ],
    "validity": [
      "Roots of transcendental equation tan \u03b1 = \u03b1",
      "Rough classroom approximation \u03b1 \u2248 (m + 1/2)\u03c0 is slightly off due to 1/\u03b1\u00b2 slope bias"
    ],
    "examApplication": "IISER conceptual questions comparing the huge brightness drop of diffraction side lobes vs. equal-height YDSE fringes.",
    "iiserTips": "Over 90% of total diffracted power is confined strictly within the central maximum [-\u03c0, +\u03c0].",
    "commonTrap": "Assuming secondary maxima lie exactly at \u03b1 = 1.5\u03c0, 2.5\u03c0. They occur slightly earlier (1.43\u03c0, 2.46\u03c0) because of the 1/\u03b1\u00b2 envelope decay.",
    "crossRefs": [
      "ch24-m05-012",
      "ch24-m05-013",
      "ch24-m05-015"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-015",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Interference vs Diffraction",
    "title": "Interference vs. Diffraction Master Distinction",
    "latex": "\\text{Interference: } \\beta = \\frac{\\lambda D}{d} \\text{ (equal)}, \\quad \\text{Diffraction: } W = \\frac{2\\lambda D}{a} \\text{ (2x wider central)}",
    "description": "Comprehensive physical distinction: Interference arises from wavelets from two separate slits; diffraction arises from wavelets across continuous parts of a single slit.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "Slit separation controlling interference",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Slit width controlling diffraction",
        "unit": "m"
      }
    ],
    "validity": [
      "Coherent Fraunhofer optics",
      "Comparative analysis across both phenomena"
    ],
    "examApplication": "High-yield comparison table questions in IISER IAT.",
    "iiserTips": "Interference fringes: equal width \u03b2, equal brightness peaks (ideal). Diffraction: giant central peak (2x width), rapidly dimming side lobes.",
    "commonTrap": "Confusing the condition d sin \u03b8 = m\u03bb (interference maximum) with a sin \u03b8 = m\u03bb (diffraction minimum!).",
    "crossRefs": [
      "ch24-m04-011",
      "ch24-m05-004",
      "ch24-m05-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m05-016",
    "chapterId": 24,
    "moduleId": 5,
    "category": "Circular Aperture & Resolution",
    "title": "Circular Aperture Airy Disk & Rayleigh Criterion",
    "latex": "\\theta_{\\min} \\approx 1.22 \\frac{\\lambda}{D_{\\text{ap}}}, \\quad \\text{RP} = \\frac{1}{\\Delta\\theta} = \\frac{D_{\\text{ap}}}{1.22 \\lambda}",
    "description": "Diffraction through a circular aperture of diameter Dap produces a circular central bright Airy disk bounded by a dark ring at angular radius \u03b8min = 1.22 \u03bb/Dap. Governs telescope and microscope resolving power.",
    "variables": [
      {
        "symbol": "\\theta_{\\min}",
        "meaning": "Angular radius of first dark Airy ring",
        "unit": "rad"
      },
      {
        "symbol": "D_{\\text{ap}}",
        "meaning": "Diameter of circular aperture / lens pupil",
        "unit": "m"
      },
      {
        "symbol": "\\text{RP}",
        "meaning": "Resolving power of optical instrument",
        "unit": "rad^-1"
      }
    ],
    "validity": [
      "Circular aperture with Bessel function J1(x) diffraction profile",
      "First zero of 2J1(x)/x occurs at x = 3.8317 \u21d2 \u03b8 = 1.2197 \u03bb/Dap"
    ],
    "examApplication": "Cross-reference bridging Chapter 23 optical instruments (telescopes) with wave diffraction limits.",
    "iiserTips": "Larger telescope objective aperture Dap reduces diffraction spreading \u03b8min, dramatically improving image sharpness.",
    "commonTrap": "Using 1.0 instead of 1.22 for circular lenses. 1.0 is for rectangular slits; circular apertures require the 1.22 factor!",
    "crossRefs": [
      "ch24-m05-005",
      "ch24-m05-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-001",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation Fundamentals",
    "title": "Polarisation and Transverse Nature of Light Waves",
    "latex": "\\vec{E} \\perp \\vec{k}, \\quad \\vec{B} \\perp \\vec{k}, \\quad \\vec{E} \\perp \\vec{B}",
    "description": "Polarisation describes the spatial orientation of the oscillating electric field vector E. The fact that light can be polarised is the definitive, conclusive experimental proof that light is a transverse wave.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field oscillation vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field oscillation vector",
        "unit": "T"
      },
      {
        "symbol": "\\vec{k}",
        "meaning": "Wave propagation vector",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Electromagnetic waves in free space and isotropic dielectric media",
      "Strictly transverse oscillations (div E = 0)"
    ],
    "examApplication": "Classic IISER question: Which optical phenomenon conclusively rules out longitudinal sound-like waves for light? (Polarisation).",
    "iiserTips": "Sound waves can interfere and diffract, but sound CANNOT be polarised because sound is a longitudinal pressure wave.",
    "commonTrap": "Thinking interference proves light is transverse; interference occurs for longitudinal sound waves as well!",
    "crossRefs": [
      "ch24-m06-002",
      "ch24-m06-003",
      "ch24-m06-004"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-002",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Electromagnetic Wave Structure",
    "title": "Transverse Electromagnetic Plane Wave Structure",
    "latex": "\\vec{S} = \\frac{1}{\\mu_0} (\\vec{E} \\times \\vec{B}) \\parallel \\hat{k}, \\quad \\frac{E_0}{B_0} = c",
    "description": "In an electromagnetic plane wave, the electric field E and magnetic field B oscillate in mutually perpendicular directions, both perpendicular to the Poynting energy flow vector S.",
    "variables": [
      {
        "symbol": "\\vec{S}",
        "meaning": "Poynting vector of energy flux",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "E_0",
        "meaning": "Electric field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "B_0",
        "meaning": "Magnetic field amplitude",
        "unit": "T"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light (3.00 \u00d7 10^8 m/s)",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Harmonic plane wave in non-absorbing isotropic medium",
      "By convention in optics, the polarisation direction is defined by the electric field vector E"
    ],
    "examApplication": "Connecting electromagnetic wave theory with optical wave polarization.",
    "iiserTips": "The electric vector E is responsible for optical effects (retinal excitation, photographic plates, chemical reactions).",
    "commonTrap": "Defining polarization direction by the magnetic field; optical polarization is ALWAYS defined by the electric field.",
    "crossRefs": [
      "ch24-m06-001",
      "ch24-m06-004",
      "ch24-m06-008"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m06-003",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation States",
    "title": "Unpolarised Light and Azimuthal Symmetry",
    "latex": "\\langle E_x^2 \\rangle = \\langle E_y^2 \\rangle = \\frac{1}{2} E_0^2, \\quad \\langle E_x E_y \\rangle = 0",
    "description": "Ordinary unpolarised light consists of countless independent wave packets from thermal atomic transitions whose electric field vectors vibrate randomly in all transverse azimuths with equal probability.",
    "variables": [
      {
        "symbol": "E_x, E_y",
        "meaning": "Orthogonal transverse electric field components",
        "unit": "V/m"
      },
      {
        "symbol": "E_0",
        "meaning": "Total transverse field amplitude",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Natural light from thermal sources (Sun, candle, incandescent bulb, LED)",
      "Averaged over macroscopic detection timescales (> 10^-10 s)"
    ],
    "examApplication": "Represented graphically as an asterisk / starburst or mutually orthogonal double-headed arrows with dots.",
    "iiserTips": "Unpolarised light has complete cylindrical symmetry around the propagation ray axis.",
    "commonTrap": "Thinking unpolarised light has no electric field; it has strong electric fields fluctuating randomly in all transverse directions.",
    "crossRefs": [
      "ch24-m06-004",
      "ch24-m06-005",
      "ch24-m06-007"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-004",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation States",
    "title": "Linearly / Plane-Polarised Light",
    "latex": "\\vec{E}(z, t) = E_0 \\hat{n} \\cos(kz - \\omega t + \\phi_0) \\quad (\\hat{n} = \\text{fixed unit vector})",
    "description": "In linearly (plane) polarised light, the electric field vector E oscillates back and forth strictly along a single fixed line perpendicular to the propagation axis. The plane containing E and the ray is the plane of vibration.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Linearly polarized electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Fixed polarization direction unit vector",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Coherent or polarized light beam",
      "Plane of polarization is perpendicular to the plane of vibration"
    ],
    "examApplication": "Standard input beam state required for Malus's law.",
    "iiserTips": "Plane of vibration contains electric field E and ray; plane of polarisation is perpendicular to plane of vibration.",
    "commonTrap": "Confusing plane of vibration (contains E) with plane of polarization (perpendicular to E in older terminology).",
    "crossRefs": [
      "ch24-m06-001",
      "ch24-m06-005",
      "ch24-m06-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-005",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polaroids & Devices",
    "title": "Linear Polariser and Transmission Axis",
    "latex": "\\vec{E}_{\\text{trans}} = (\\vec{E}_{\\text{inc}} \\cdot \\hat{u}_{\\text{TA}}) \\hat{u}_{\\text{TA}} = E_{\\text{inc}} \\cos\\theta \\,\\hat{u}_{\\text{TA}}",
    "description": "A polariser (such as a Polaroid sheet with aligned polyvinylene polymer chains) selectively transmits the electric field component parallel to its transmission axis while absorbing the perpendicular component (dichroism).",
    "variables": [
      {
        "symbol": "\\hat{u}_{\\text{TA}}",
        "meaning": "Unit vector along transmission axis",
        "unit": "Dimensionless"
      },
      {
        "symbol": "\\vec{E}_{\\text{trans}}",
        "meaning": "Transmitted electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between incident E-vector and transmission axis",
        "unit": "rad"
      }
    ],
    "validity": [
      "Ideal linear polariser with 100% principal transmittance along axis and 0% along extinction axis",
      "Linear anisotropic absorption (dichroism)"
    ],
    "examApplication": "Operation of polaroid sunglasses, LCD display backlights, and optical polarimeters.",
    "iiserTips": "Transmission axis is perpendicular to the direction of aligned conductive polymer chains (which absorb parallel E-fields).",
    "commonTrap": "Assuming light passes along the polymer chains; conductive chains absorb E-fields parallel to themselves!",
    "crossRefs": [
      "ch24-m06-006",
      "ch24-m06-007",
      "ch24-m06-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-006",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polaroids & Devices",
    "title": "Analyser and State Verification",
    "latex": "I(\\theta) = I_{\\max}\\cos^2\\theta + I_{\\min}\\sin^2\\theta",
    "description": "An analyser is a second polariser used to determine the polarization state of light. Rotating the analyser by 360\u00b0 reveals whether the light is unpolarised, partially polarised, or linearly polarised.",
    "variables": [
      {
        "symbol": "I(\\theta)",
        "meaning": "Transmitted intensity as analyzer rotates through angle \u03b8",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_{\\max}, I_{\\min}",
        "meaning": "Maximum and minimum intensities during 360\u00b0 rotation",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "If Imin = 0, light is completely linearly polarised",
      "If Imax = Imin \u2260 0, light is unpolarised (or circularly polarised)",
      "If Imax > Imin > 0, light is partially polarised"
    ],
    "examApplication": "Experimental diagnostic questions in IISER IAT on identifying unknown light beams.",
    "iiserTips": "Rotating analyser in front of unpolarised light shows ZERO change in brightness.",
    "commonTrap": "Thinking rotating an analyser in front of unpolarised light produces dark fringes.",
    "crossRefs": [
      "ch24-m06-005",
      "ch24-m06-007",
      "ch24-m06-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-007",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polariser Transmission",
    "title": "Half-Intensity Rule for Unpolarised Incident Light",
    "latex": "\\boxed{I_1 = \\frac{1}{2} I_u = 0.50 \\, I_u}",
    "description": "When completely unpolarised light of intensity Iu enters an ideal linear polariser, exactly half the incident intensity is transmitted, completely independent of the polariser's orientation.",
    "variables": [
      {
        "symbol": "I_1",
        "meaning": "Intensity emerging from first polariser",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_u",
        "meaning": "Incident unpolarised light intensity",
        "unit": "W/m\u00b2"
      }
    ],
    "validity": [
      "Ideal polariser with zero absorption along transmission axis",
      "Completely unpolarised incident light with random azimuths"
    ],
    "examApplication": "Numerical Test AB: Iu = 100 W/m\u00b2 \u21d2 I1 = 50 W/m\u00b2. Foundation for all multi-polaroid problems.",
    "iiserTips": "Derived by integrating: \\langle \\cos^2\\theta \\rangle = \\frac{1}{2\\pi}\\int_0^{2\\pi}\\cos^2\\theta d\\theta = 1/2.",
    "commonTrap": "Applying Malus's law I = Iu cos\u00b2 \u03b8 to unpolarised light with a specific angle. First polariser ALWAYS transmits 50%!",
    "crossRefs": [
      "ch24-m06-003",
      "ch24-m06-005",
      "ch24-m06-008"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-008",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Malus's Law",
    "title": "Malus's Law for Linearly Polarised Light",
    "latex": "\\boxed{I = I_0 \\cos^2\\theta}",
    "description": "When completely linearly polarised light of intensity I0 is incident upon an analyser whose transmission axis makes angle \u03b8 with the light's polarization direction, transmitted intensity is I0 cos\u00b2 \u03b8.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Transmitted intensity emerging from analyser",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_0",
        "meaning": "Incident linearly polarised intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between incident electric field and analyser transmission axis",
        "unit": "degrees / rad"
      }
    ],
    "validity": [
      "Incident light MUST be linearly polarised",
      "Ideal linear analyser with 100% axis transmittance"
    ],
    "examApplication": "Numerical Test AC: I0 = 50 W/m\u00b2, \u03b8 = 60\u00b0 \u21d2 I = 50 cos\u00b2(60\u00b0) = 50(0.25) = 12.5 W/m\u00b2.",
    "iiserTips": "Plotted in Visualization Q. Curve oscillates with period 180\u00b0: peaks at 0\u00b0 and 180\u00b0, zeros at 90\u00b0 and 270\u00b0.",
    "commonTrap": "Using Malus's law directly on unpolarised light without the initial 1/2 factor.",
    "crossRefs": [
      "ch24-m06-004",
      "ch24-m06-007",
      "ch24-m06-009"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-009",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Malus's Law",
    "title": "Electric Field Amplitude Projection Across Analyser",
    "latex": "E_{\\text{out}} = E_{\\text{in}} \\cos\\theta \\implies I_{\\text{out}} \\propto E_{\\text{out}}^2 = E_{\\text{in}}^2 \\cos^2\\theta = I_0 \\cos^2\\theta",
    "description": "Physical proof of Malus's law: The electric field vector E is resolved into components parallel (E cos \u03b8) and perpendicular (E sin \u03b8) to the analyser axis. Only the parallel component passes through.",
    "variables": [
      {
        "symbol": "E_{\\text{out}}",
        "meaning": "Transmitted electric field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "E_{\\text{in}}",
        "meaning": "Incident electric field amplitude",
        "unit": "V/m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Relative angle between field vector and transmission axis",
        "unit": "rad"
      }
    ],
    "validity": [
      "Vector resolution in plane perpendicular to ray axis",
      "Absorbing analyzer removes perpendicular component"
    ],
    "examApplication": "Connecting electric field amplitudes with optical intensity squaring.",
    "iiserTips": "Because field projects as cos \u03b8, intensity projects as cos\u00b2 \u03b8.",
    "commonTrap": "Thinking intensity scales as cos \u03b8; intensity scales with FIELD SQUARED, hence cos\u00b2 \u03b8.",
    "crossRefs": [
      "ch24-m06-004",
      "ch24-m06-008",
      "ch24-m06-010"
    ],
    "isHighYield": false
  },
  {
    "id": "ch24-m06-010",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polaroid Configurations",
    "title": "Parallel and Crossed Polarisers Extinction",
    "latex": "\\theta = 0^\\circ \\implies I = I_0 \\text{ (Parallel)}, \\quad \\theta = 90^\\circ \\implies I = 0 \\text{ (Crossed Extinction)}",
    "description": "Two polarisers with parallel transmission axes (\u03b8 = 0\u00b0) transmit maximum available polarized light. When crossed at right angles (\u03b8 = 90\u00b0), transmission drops to absolute zero.",
    "variables": [
      {
        "symbol": "\\theta = 0^\\circ",
        "meaning": "Parallel alignment of transmission axes",
        "unit": "Maximum transmission"
      },
      {
        "symbol": "\\theta = 90^\\circ",
        "meaning": "Crossed alignment (orthogonal axes)",
        "unit": "Complete extinction"
      }
    ],
    "validity": [
      "Ideal polaroid filters with high extinction ratio (> 10^4 : 1)",
      "Crossed extinction is the hallmark of transverse wave oscillations"
    ],
    "examApplication": "Numerical Test AD: \u03b8 = 90\u00b0 \u21d2 I = 0. Basis of polarimeters, photoelasticity, and LCDs.",
    "iiserTips": "At \u03b8 = 45\u00b0, I = I0 cos\u00b2(45\u00b0) = 0.5 I0 (exact half transmission).",
    "commonTrap": "Assuming crossed polarisers leak light; ideal crossed polarisers have 0% transmission.",
    "crossRefs": [
      "ch24-m06-008",
      "ch24-m06-011",
      "ch24-m06-013"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-011",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polaroid Configurations",
    "title": "Two Polarisers with Unpolarised Incident Light",
    "latex": "\\boxed{I_{\\text{out}} = \\frac{1}{2} I_u \\cos^2\\theta}",
    "description": "Unpolarised light of intensity Iu passes through a first polariser (becoming linearly polarised with intensity Iu/2) and then through a second analyser tilted at relative angle \u03b8.",
    "variables": [
      {
        "symbol": "I_{\\text{out}}",
        "meaning": "Final transmitted intensity emerging from pair",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "I_u",
        "meaning": "Incident unpolarised light intensity",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Relative angle between transmission axes of polariser and analyser",
        "unit": "degrees / rad"
      }
    ],
    "validity": [
      "Natural unpolarised light input",
      "Two ideal linear polaroid sheets"
    ],
    "examApplication": "Most frequent numerical polarisation question in IISER IAT.",
    "iiserTips": "If \u03b8 = 60\u00b0 and Iu = 100 W/m\u00b2: I = 0.5(100) cos\u00b2(60\u00b0) = 50(0.25) = 12.5 W/m\u00b2.",
    "commonTrap": "Forgetting the 1/2 factor from the first polariser: calculating 100 cos\u00b2(60\u00b0) = 25 W/m\u00b2 (WRONG).",
    "crossRefs": [
      "ch24-m06-007",
      "ch24-m06-008",
      "ch24-m06-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-012",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polaroid Configurations",
    "title": "Multiple Polarisers in Series Master Equation",
    "latex": "I_{\\text{out}} = \\frac{1}{2} I_u \\prod_{j=1}^{N-1} \\cos^2(\\theta_{j+1} - \\theta_j) = \\frac{1}{2} I_u \\cos^2\\Delta\\theta_1 \\cos^2\\Delta\\theta_2 \\dots",
    "description": "General transmission formula for N successive ideal linear polarisers illuminated by unpolarised light. Each step applies Malus's law using the relative angle between consecutive transmission axes.",
    "variables": [
      {
        "symbol": "I_{\\text{out}}",
        "meaning": "Final transmitted intensity after N polarisers",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\Delta\\theta_j",
        "meaning": "Relative angle between j-th and (j+1)-th transmission axes",
        "unit": "degrees / rad"
      }
    ],
    "validity": [
      "Cascade of N ideal linear polarisers",
      "Angle must be measured relative to PREVIOUS polariser, not laboratory origin"
    ],
    "examApplication": "Solving multi-polaroid optical rotators and polarization cascades.",
    "iiserTips": "If 90\u00b0 is divided into N equal steps \u0394\u03b8 = 90\u00b0/N, as N \u2192 \u221e, transmitted light approaches 50% without loss!",
    "commonTrap": "Measuring all polariser angles relative to the first polariser instead of relative to the immediately preceding one.",
    "crossRefs": [
      "ch24-m06-011",
      "ch24-m06-013"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-013",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Three-Polariser Paradox",
    "title": "Three-Polariser Phenomenon and Transmission Recovery",
    "latex": "\\theta_1 = 0^\\circ, \\; \\theta_2 = 45^\\circ, \\; \\theta_3 = 90^\\circ \\implies I_3 = \\frac{I_u}{2} \\cos^2(45^\\circ) \\cos^2(45^\\circ) = \\frac{I_u}{8} = 0.125\\,I_u",
    "description": "Famous optical paradox: Two crossed polarisers (0\u00b0 and 90\u00b0) block 100% of light (I = 0). Inserting a third polariser at 45\u00b0 between them restores transmitted light to 12.5% of incident unpolarised intensity!",
    "variables": [
      {
        "symbol": "I_3",
        "meaning": "Final intensity after third polariser = Iu / 8",
        "unit": "W/m\u00b2"
      },
      {
        "symbol": "\\theta_2 = 45^\\circ",
        "meaning": "Intermediate polariser orientation",
        "unit": "degrees"
      }
    ],
    "validity": [
      "Intermediate polariser placed BETWEEN the two crossed sheets",
      "Unpolarised incident light of intensity Iu"
    ],
    "examApplication": "Numerical Test AE & signature conceptual question in IISER IAT.",
    "iiserTips": "After P1 (0\u00b0): I1 = 0.5 Iu. After P2 (45\u00b0): I2 = I1 cos\u00b2(45\u00b0) = 0.25 Iu. After P3 (90\u00b0): I3 = I2 cos\u00b2(45\u00b0) = 0.125 Iu.",
    "commonTrap": "Intuitively assuming adding another filter must always decrease light transmission. Here it increases light from 0 to 12.5%!",
    "crossRefs": [
      "ch24-m06-010",
      "ch24-m06-011",
      "ch24-m06-012"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-014",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation by Reflection",
    "title": "Brewster's Law of Polarisation by Reflection",
    "latex": "\\boxed{\\tan i_B = \\frac{n_2}{n_1} = n_{21}}",
    "description": "When unpolarised light strikes a transparent dielectric interface at the Brewster angle iB, the reflected beam is 100% linearly polarised with its electric field perpendicular to the plane of incidence (s-polarised).",
    "variables": [
      {
        "symbol": "i_B",
        "meaning": "Brewster angle of incidence (polarising angle)",
        "unit": "degrees"
      },
      {
        "symbol": "n_1",
        "meaning": "Refractive index of incident medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n_2",
        "meaning": "Refractive index of reflecting medium",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n_{21}",
        "meaning": "Relative refractive index (n2 / n1)",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Nonmagnetic dielectric interface (\u03bc1 \u2248 \u03bc2 \u2248 1)",
      "Specular reflection from clean planar surface"
    ],
    "examApplication": "Numerical Test AF: air to glass (n1 = 1.0, n2 = 1.5) \u21d2 iB = tan^-1(1.5) \u2248 56.31\u00b0.",
    "iiserTips": "For crown glass in air, iB \u2248 56.3\u00b0. For water in air (n = 4/3), iB = tan^-1(1.333) \u2248 53.1\u00b0.",
    "commonTrap": "Inverting the ratio: writing tan iB = n1/n2. Remember: n2 (reflecting medium) is in the numerator!",
    "crossRefs": [
      "ch24-m02-007",
      "ch24-m06-015",
      "ch24-m06-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-015",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation by Reflection",
    "title": "Brewster Angle Geometry and Ray Orthogonality",
    "latex": "i_B + r_B = 90^\\circ \\implies \\text{Reflected Ray} \\perp \\text{Refracted Ray}",
    "description": "At Brewster's angle, the reflected ray and refracted ray are strictly perpendicular to each other (separated by exactly 90\u00b0). Oscillating dipoles in medium 2 align with the reflected direction, producing zero p-radiation.",
    "variables": [
      {
        "symbol": "i_B",
        "meaning": "Brewster angle of incidence",
        "unit": "degrees"
      },
      {
        "symbol": "r_B",
        "meaning": "Angle of refraction at Brewster incidence",
        "unit": "degrees"
      }
    ],
    "validity": [
      "Snell's law: n1 sin iB = n2 sin rB with rB = 90\u00b0 - iB",
      "Dipole radiation antenna pattern has zero emission along dipole axis"
    ],
    "examApplication": "Numerical Test AG: for iB = 56.31\u00b0, rB = 90\u00b0 - 56.31\u00b0 = 33.69\u00b0. Sum is exactly 90.0\u00b0.",
    "iiserTips": "Proof: n1 sin iB = n2 sin(90\u00b0 - iB) = n2 cos iB \u21d2 sin iB / cos iB = tan iB = n2 / n1.",
    "commonTrap": "Confusing with critical angle ic where r = 90\u00b0. At Brewster angle, rB < 90\u00b0 and iB + rB = 90\u00b0.",
    "crossRefs": [
      "ch24-m02-014",
      "ch24-m06-014",
      "ch24-m06-016"
    ],
    "isHighYield": true
  },
  {
    "id": "ch24-m06-016",
    "chapterId": 24,
    "moduleId": 6,
    "category": "Polarisation Applications",
    "title": "Brewster Angle vs. Critical Angle & Polaroid Uses",
    "latex": "\\tan i_B = \\frac{n_2}{n_1} \\quad \\text{vs.} \\quad \\sin i_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)",
    "description": "Brewster angle iB is the angle of complete linear polarization by reflection (occurs for any n1, n2). Critical angle ic is the threshold for total internal reflection (occurs ONLY when n1 > n2).",
    "variables": [
      {
        "symbol": "i_B",
        "meaning": "Brewster angle (polarisation by reflection)",
        "unit": "degrees"
      },
      {
        "symbol": "i_c",
        "meaning": "Critical angle (total internal reflection)",
        "unit": "degrees"
      }
    ],
    "validity": [
      "Brewster angle valid for both rarer-to-denser and denser-to-rarer incidence",
      "Critical angle valid ONLY for denser-to-rarer incidence (n1 > n2)"
    ],
    "examApplication": "Major conceptual trap in IISER IAT distinguishing wave optics polarization from ray optics TIR.",
    "iiserTips": "Polaroid sunglasses have vertical transmission axes to block horizontally polarized glare reflected from water/road at Brewster's angle.",
    "commonTrap": "Assuming Brewster angle requires light traveling from denser to rarer medium. Brewster angle exists for ALL dielectric interfaces!",
    "crossRefs": [
      "ch24-m02-014",
      "ch24-m06-005",
      "ch24-m06-014"
    ],
    "isHighYield": true
  }
];

export const TABLE_01_HUYGENS_WAVEFRONTS = [
  {
    "wavefrontType": "Plane Wavefront",
    "sourceType": "Point / extended source at infinity",
    "surfaceGeometry": "Planar equidistant surfaces",
    "intensityLaw": "Constant (non-diverging in ideal medium)",
    "amplitudeDependence": "A = \\text{const}",
    "rayGeometry": "Mutually parallel beam of rays",
    "example": "Sunlight reaching Earth, collimated laser beam"
  },
  {
    "wavefrontType": "Spherical Wavefront",
    "sourceType": "Isotropic point source at finite distance",
    "surfaceGeometry": "Concentric spherical surfaces",
    "intensityLaw": "Inverse-square: I \\propto 1/r^2",
    "amplitudeDependence": "A(r) \\propto 1/r",
    "rayGeometry": "Radially diverging rectilinear rays",
    "example": "Small electric lamp, spark discharge"
  },
  {
    "wavefrontType": "Cylindrical Wavefront",
    "sourceType": "Linear extended slit / wire source",
    "surfaceGeometry": "Coaxial cylindrical surfaces",
    "intensityLaw": "Inverse linear: I \\propto 1/r",
    "amplitudeDependence": "A(r) \\propto 1/\\sqrt{r}",
    "rayGeometry": "Radially outward perpendicular to axis",
    "example": "Narrow illuminated linear slit in YDSE"
  }
];

export const TABLE_02_REFLECTION_REFRACTION = [
  {
    "phenomenon": "Reflection from Plane Surface",
    "speedRelation": "v_1 = v_2 = v",
    "frequencyRelation": "f_1 = f_2 = f",
    "wavelengthRelation": "\\lambda_1 = \\lambda_2 = \\lambda",
    "governingEquation": "i = r",
    "wavefrontSpacing": "Unchanged (\\Delta x = \\lambda)",
    "keyInsight": "Secondary wavelets expand at original speed v in backward half-space"
  },
  {
    "phenomenon": "Refraction: Rarer to Denser (n_1 < n_2)",
    "speedRelation": "v_2 = v_1(n_1/n_2) < v_1",
    "frequencyRelation": "f_1 = f_2 = f",
    "wavelengthRelation": "\\lambda_2 = \\lambda_1/n_{21} < \\lambda_1",
    "governingEquation": "n_1\\sin i = n_2\\sin r \\implies r < i",
    "wavefrontSpacing": "Compressed (\\Delta x_2 < \\Delta x_1)",
    "keyInsight": "Wavelets travel slower in medium 2; envelope bends toward surface normal"
  },
  {
    "phenomenon": "Refraction: Denser to Rarer (n_1 > n_2)",
    "speedRelation": "v_2 = v_1(n_1/n_2) > v_1",
    "frequencyRelation": "f_1 = f_2 = f",
    "wavelengthRelation": "\\lambda_2 = \\lambda_1/n_{21} > \\lambda_1",
    "governingEquation": "n_1\\sin i = n_2\\sin r \\implies r > i",
    "wavefrontSpacing": "Expanded (\\Delta x_2 > \\Delta x_1)",
    "keyInsight": "Wavelets expand faster; at i = i_c, r = 90^\\circ (onset of TIR)"
  },
  {
    "phenomenon": "Normal Incidence (i = 0\u00b0)",
    "speedRelation": "v_2 = c/n_2",
    "frequencyRelation": "f_1 = f_2 = f",
    "wavelengthRelation": "\\lambda_2 = \\lambda_1/n_{21}",
    "governingEquation": "r = 0^\\circ \\text{ (no deviation)}",
    "wavefrontSpacing": "Uniformly scaled by 1/n",
    "keyInsight": "No angular deviation occurs; only speed and wavelength undergo transition"
  }
];

export const TABLE_03_COHERENT_INCOHERENT = [
  {
    "property": "Physical Mechanism",
    "coherentSuperposition": "Vector addition of electric fields E = E_1 + E_2 before intensity squaring",
    "incoherentAddition": "Statistical time-averaging of independent intensities; cross-term \\langle\\cos\\delta\\rangle = 0"
  },
  {
    "property": "Resultant Intensity Formula",
    "coherentSuperposition": "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta",
    "incoherentAddition": "\\langle I\\rangle = I_1 + I_2 \\text{ (uniform background)}"
  },
  {
    "property": "Equal Beam Case (I_1 = I_2 = I_0)",
    "coherentSuperposition": "I = 4I_0\\cos^2(\\delta/2)",
    "incoherentAddition": "\\langle I\\rangle = 2I_0 \\text{ everywhere}"
  },
  {
    "property": "Maximum Intensity",
    "coherentSuperposition": "I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 = 4I_0",
    "incoherentAddition": "\\langle I\\rangle = I_1 + I_2 = 2I_0"
  },
  {
    "property": "Minimum Intensity",
    "coherentSuperposition": "I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 = 0 \\text{ (perfect dark)}",
    "incoherentAddition": "\\langle I\\rangle = I_1 + I_2 = 2I_0"
  },
  {
    "property": "Fringe Visibility",
    "coherentSuperposition": "V = 2\\sqrt{I_1 I_2}/(I_1 + I_2) = 1.0",
    "incoherentAddition": "V = 0 \\text{ (zero modulation)}"
  },
  {
    "property": "Energy Conservation",
    "coherentSuperposition": "Spatial redistribution of energy: average across one cycle \\langle I\\rangle = I_1 + I_2",
    "incoherentAddition": "Direct scalar sum without spatial redistribution"
  }
];

export const TABLE_04_YDSE_MASTER = [
  {
    "feature": "Path Difference Definition",
    "formula": "\\Delta = d\\sin\\theta \\approx \\frac{dy}{D}",
    "condition": "\\text{Valid for } y \\ll D \\text{ (small angle paraxial regime)}"
  },
  {
    "feature": "Phase Difference Definition",
    "formula": "\\delta = \\frac{2\\pi}{\\lambda}\\Delta \\approx \\frac{2\\pi dy}{\\lambda D}",
    "condition": "\\text{Monochromatic source in medium of index } n = 1"
  },
  {
    "feature": "Bright Fringe (Constructive)",
    "formula": "y_m = \\frac{m\\lambda D}{d}, \\quad m = 0, \\pm 1, \\pm 2, \\dots",
    "condition": "\\Delta = m\\lambda, \\quad I_{\\max} = 4I_0"
  },
  {
    "feature": "Dark Fringe (Destructive)",
    "formula": "y_m^{\\text{dark}} = \\left(m + \\frac{1}{2}\\right)\\frac{\\lambda D}{d}, \\quad m = 0, \\pm 1, \\dots",
    "condition": "\\Delta = (m + 1/2)\\lambda, \\quad I_{\\min} = 0"
  },
  {
    "feature": "Interference Fringe Width",
    "formula": "\\beta = \\frac{\\lambda D}{d}",
    "condition": "\\text{Uniform spacing: } \\Delta y_{\\text{bright}} = \\Delta y_{\\text{dark}} = \\beta"
  },
  {
    "feature": "Immersion in Medium",
    "formula": "\\beta' = \\frac{\\lambda_0 D}{nd} = \\frac{\\beta}{n}",
    "condition": "\\lambda' = \\lambda_0/n, \\text{ fringes contract uniformly}"
  },
  {
    "feature": "Thin Transparent Sheet Shift",
    "formula": "s = \\frac{D(n - 1)t}{d} = \\frac{\\beta(n - 1)t}{\\lambda}",
    "condition": "\\text{Pattern shifts toward covered slit; } \\beta \\text{ unchanged}"
  },
  {
    "feature": "Fringes Shifted Count",
    "formula": "N = \\frac{s}{\\beta} = \\frac{(n - 1)t}{\\lambda}",
    "condition": "\\text{Direct measurement of sheet optical thickness }"
  }
];

export const TABLE_05_DIFFRACTION_MASTER = [
  {
    "parameter": "Condition for Minima",
    "expression": "a\\sin\\theta = m\\lambda, \\quad m = \\pm 1, \\pm 2, \\pm 3, \\dots",
    "classroomTrap": "Notice m \\neq 0! m = 0 is the central maximum, never a minimum."
  },
  {
    "parameter": "First Minimum Angular Position",
    "expression": "\\theta_1 = \\sin^{-1}(\\lambda/a) \\approx \\frac{\\lambda}{a} \\text{ rad}",
    "classroomTrap": "Requires \\lambda \\le a; if \\lambda > a, light spreads over entire hemisphere."
  },
  {
    "parameter": "First Minimum Linear Position",
    "expression": "y_1 = D\\tan\\theta_1 \\approx \\frac{\\lambda D}{a}",
    "classroomTrap": "Distance from central bright axis to edge of central maximum."
  },
  {
    "parameter": "Central Maximum Angular Width",
    "expression": "\\Delta\\theta_{\\text{central}} = 2\\theta_1 \\approx \\frac{2\\lambda}{a} \\text{ rad}",
    "classroomTrap": "Twice as broad as any secondary diffraction fringe."
  },
  {
    "parameter": "Central Maximum Linear Width",
    "expression": "W = 2y_1 \\approx \\frac{2\\lambda D}{a}",
    "classroomTrap": "Inversely proportional to slit width a: narrower slit gives wider central peak!"
  },
  {
    "parameter": "Intensity Distribution",
    "expression": "I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\quad \\alpha = \\frac{\\pi a\\sin\\theta}{\\lambda}",
    "classroomTrap": "At \\alpha \\to 0, \\lim (\\sin\\alpha/\\alpha)^2 = 1.0 \\implies I(0) = I_0 \\text{ (no NaN)}."
  },
  {
    "parameter": "Secondary Maxima Ratios",
    "expression": "I_1/I_0 \\approx 4.72\\%, \\quad I_2/I_0 \\approx 1.65\\%",
    "classroomTrap": "Occur near \\alpha \\approx 1.43\\pi, 2.46\\pi; drastic intensity fall-off."
  }
];

export const TABLE_06_POLARISATION_MASTER = [
  {
    "state": "Unpolarised Light",
    "electricFieldVector": "Random rapid fluctuations in all transverse azimuths",
    "idealPolariserOutput": "I_1 = \\frac{1}{2}I_u \\text{ (Half-Intensity Rule)}",
    "notes": "True for completely unpolarised light regardless of polariser orientation"
  },
  {
    "state": "Linearly Polarised Light",
    "electricFieldVector": "Oscillates along a single fixed plane containing ray axis",
    "idealPolariserOutput": "I(\\theta) = I_0\\cos^2\\theta \\text{ (Malus's Law)}",
    "notes": "\\theta = \\text{angle between incident electric field and analyser transmission axis}"
  },
  {
    "state": "Parallel Polarisers (\\theta = 0\u00b0)",
    "electricFieldVector": "Transmission axes fully aligned",
    "idealPolariserOutput": "I = I_0 \\text{ (100% transmission of polarised input)}",
    "notes": "Maximum throughput state for polariser-analyser pair"
  },
  {
    "state": "Crossed Polarisers (\\theta = 90\u00b0)",
    "electricFieldVector": "Transmission axes mutually perpendicular",
    "idealPolariserOutput": "I = 0 \\text{ (Complete extinction)}",
    "notes": "Demonstrates transverse electromagnetic wave nature of light"
  },
  {
    "state": "Three-Polariser Sandwich (0\u00b0, 45\u00b0, 90\u00b0)",
    "electricFieldVector": "Intermediate 45\u00b0 sheet projects new E-vector component",
    "idealPolariserOutput": "I = \\frac{1}{2}I_u \\times \\cos^2(45^\\circ) \\times \\cos^2(45^\\circ) = \\frac{1}{8}I_u",
    "notes": "Inserting polariser between crossed sheets restores 12.5% transmission!"
  },
  {
    "state": "Polarisation by Reflection (Brewster's Law)",
    "electricFieldVector": "Reflected beam has electric field perpendicular to plane of incidence (s-polarised)",
    "idealPolariserOutput": "\\tan i_B = \\frac{n_2}{n_1}, \\quad i_B + r_B = 90^\\circ",
    "notes": "Reflected and refracted rays are strictly perpendicular at Brewster angle"
  }
];

export const TABLE_07_INTERFERENCE_VS_DIFFRACTION = [
  {
    "aspect": "Physical Origin",
    "interference": "Superposition of two distinct wavefronts originating from separate coherent apertures (slits)",
    "diffraction": "Superposition of continuous secondary wavelets originating from different portions of the same wavefront"
  },
  {
    "aspect": "Key Aperture Scale",
    "interference": "Slit separation d (centre-to-centre distance)",
    "diffraction": "Individual slit width a (finite opening dimension)"
  },
  {
    "aspect": "Fringe Spacing",
    "interference": "All fringes have equal width: \\beta = \\lambda D/d",
    "diffraction": "Central maximum is twice as wide as secondary fringes: W_{\\text{central}} = 2\\lambda D/a"
  },
  {
    "aspect": "Fringe Intensity Profile",
    "interference": "Ideal double-slit fringes have equal peak intensities (4I_0) across entire pattern",
    "diffraction": "Central maximum has intense peak; side lobes diminish drastically (4.7%, 1.65%, 0.83%)"
  },
  {
    "aspect": "Central Feature",
    "interference": "Central bright fringe has same width (\\beta) and brightness as neighboring bright fringes",
    "diffraction": "Central bright maximum is massive and twice as wide as neighboring secondary maxima"
  },
  {
    "aspect": "Minima Condition",
    "interference": "d\\sin\\theta = (m + 1/2)\\lambda \\text{ (destructive condition)}",
    "diffraction": "a\\sin\\theta = m\\lambda \\quad (m = \\pm 1, \\pm 2, \\dots) \\text{ (diffraction minima)}"
  },
  {
    "aspect": "Combined Real Pattern",
    "interference": "Interference fringes are modulated inside single-slit diffraction envelope",
    "diffraction": "Missing orders occur when d/a = m_{\\text{int}}/m_{\\text{diff}}"
  }
];

export const TABLE_08_OPTICAL_CONSTANTS_FORMULAS = [
  {
    "quantity": "Speed of Light in Vacuum (c)",
    "symbol": "c",
    "value": "299,792,458 m/s \\approx 3.00 \\times 10^8 m/s",
    "dimensions": "[L T^{-1}]"
  },
  {
    "quantity": "Visible Spectrum Range",
    "symbol": "\\lambda_0",
    "value": "380 nm (violet) to 750 nm (red)",
    "dimensions": "[L]"
  },
  {
    "quantity": "Optical Frequency Range",
    "symbol": "f",
    "value": "4.0 \\times 10^{14} Hz (red) to 7.9 \\times 10^{14} Hz (violet)",
    "dimensions": "[T^{-1}]"
  },
  {
    "quantity": "Refractive Index of Air",
    "symbol": "n_{\\text{air}}",
    "value": "1.000293 \\approx 1.00",
    "dimensions": "\\text{Dimensionless}"
  },
  {
    "quantity": "Refractive Index of Water",
    "symbol": "n_{\\text{water}}",
    "value": "1.333 \\approx 4/3",
    "dimensions": "\\text{Dimensionless}"
  },
  {
    "quantity": "Refractive Index of Crown Glass",
    "symbol": "n_{\\text{crown}}",
    "value": "1.520 \\approx 3/2",
    "dimensions": "\\text{Dimensionless}"
  },
  {
    "quantity": "Brewster Angle for Crown Glass in Air",
    "symbol": "i_B",
    "value": "\\tan^{-1}(1.52) \\approx 56.7^\\circ",
    "dimensions": "\\text{Angle (degrees)}"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "insight-01",
    "category": "Wavefront Physics",
    "severity": "high",
    "title": "Wavefront Definition & Equal Phase",
    "description": "A wavefront is strictly the locus of all adjacent points having the exact same phase of wave disturbance at any given instant.",
    "wrongAssumption": "Confusing a wavefront with the wave envelope or mistaking it for a physical barrier.",
    "correctRule": "Phase is constant over the wavefront: d\\psi = k dx - \\omega dt = 0.",
    "trapScenario": "Assuming wavefronts can have varying phase across their surface in a homogeneous medium."
  },
  {
    "id": "insight-02",
    "category": "Ray-Wave Orthogonality",
    "severity": "critical",
    "title": "Rays are Wavefront Normals",
    "description": "In all isotropic media, light rays are perpendicular to the wavefront at every point and point along the direction of energy propagation.",
    "wrongAssumption": "Drawing light rays oblique to plane or spherical wavefronts in uniform glass or water.",
    "correctRule": "\\vec{k} \\perp \\text{Wavefront surface; Poynting vector } \\vec{S} \\parallel \\vec{k} \\text{ in isotropic media}.",
    "trapScenario": "Questions involving anisotropic birefringent crystals where wave normal and ray direction deviate."
  },
  {
    "id": "insight-03",
    "category": "Huygens' Construction",
    "severity": "medium",
    "title": "Secondary Wavelets & Forward Envelope",
    "description": "Every point of a primary wavefront acts as a source of secondary spherical wavelets expanding at wave speed v. The new wavefront is their forward envelope.",
    "wrongAssumption": "Believing secondary wavelets emit backwards with equal intensity.",
    "correctRule": "Huygens-Fresnel obliquity factor (1 + \\cos\\theta)/2 completely suppresses the backward-propagating wave.",
    "trapScenario": "Why light does not propagate backwards from secondary wavelets in elementary optics."
  },
  {
    "id": "insight-04",
    "category": "Reflection Proof",
    "severity": "high",
    "title": "Angle of Incidence Equals Angle of Reflection",
    "description": "Derived geometrically by congruent triangles of secondary wavelets expanding in the same medium at speed v in time \\tau.",
    "wrongAssumption": "Measuring angles from the mirror surface rather than the normal.",
    "correctRule": "i = r, where both angles are defined strictly relative to the surface normal.",
    "trapScenario": "Glancing angle \\alpha given: i = 90^\\circ - \\alpha."
  },
  {
    "id": "insight-05",
    "category": "Refraction Proof",
    "severity": "critical",
    "title": "Snell's Law from Wavefronts",
    "description": "Derived from the unequal distances traversed by wavelets in two media during equal elapsed time \\tau: v_1 \\tau and v_2 \\tau.",
    "wrongAssumption": "Assuming light travels faster in optically denser media (Newton's corpuscular fallacy).",
    "correctRule": "\\sin i / \\sin r = v_1 / v_2 = n_2 / n_1 \\implies v = c/n (wave theory correctly predicts slower light in denser media).",
    "trapScenario": "Historical questions comparing Newton's corpuscular theory vs. Huygens' wave theory on speed of light in water."
  },
  {
    "id": "insight-06",
    "category": "Frequency Invariance",
    "severity": "critical",
    "title": "Frequency is an Inherent Source Property",
    "description": "When a light wave crosses an interface, its temporal frequency f remains strictly unchanged because oscillations are driven continuously across the boundary.",
    "wrongAssumption": "Assuming frequency changes when light enters glass or water.",
    "correctRule": "f_1 = f_2 = \\text{const}; only wave speed v and wavelength \\lambda change according to \\lambda_2 = \\lambda_1 / n_{21}.",
    "trapScenario": "Calculating energy of a photon E = hf or color perception in water (color depends on frequency, not wavelength in medium)."
  },
  {
    "id": "insight-07",
    "category": "Wavelength Shift",
    "severity": "high",
    "title": "Wavelength Compression in Denser Medium",
    "description": "Wavelength compresses to \\lambda_m = \\lambda_0 / n. The number of wavefronts packed per unit distance increases.",
    "wrongAssumption": "Assuming wavelength increases in water or glass.",
    "correctRule": "\\lambda_{\\text{med}} = \\lambda_{\\text{air}} / n < \\lambda_{\\text{air}} \\text{ for } n > 1.",
    "trapScenario": "Calculating fringe spacing when YDSE is immersed in water: \\beta' = \\beta/n."
  },
  {
    "id": "insight-08",
    "category": "Coherence Definition",
    "severity": "critical",
    "title": "Constant Phase Difference is Essential",
    "description": "Two light sources are coherent if and only if they emit waves with a constant, time-invariant phase difference \\delta.",
    "wrongAssumption": "Assuming two independent sodium lamps or lasers of identical frequency are coherent.",
    "correctRule": "Independent thermal sources undergo random phase jumps every \\sim 10^{-10} s and are strictly incoherent.",
    "trapScenario": "Can two independent lasers produce a steady interference pattern on a screen? (No, without active optical phase-locking)."
  },
  {
    "id": "insight-09",
    "category": "Incoherent Addition",
    "severity": "high",
    "title": "Time-Averaged Incoherent Intensities Add Directly",
    "description": "For independent incoherent sources, \\langle\\cos\\delta(t)\\rangle = 0, leaving a uniform time-averaged illumination \\langle I\\rangle = I_1 + I_2.",
    "wrongAssumption": "Expecting interference fringes from two independent light bulbs.",
    "correctRule": "\\langle I\\rangle = I_1 + I_2 \\text{ (no spatial modulation; visibility } V = 0).",
    "trapScenario": "Turning on two identical 100 W lamps in a room: illumination doubles (2I_0), not quadruples (4I_0)."
  },
  {
    "id": "insight-10",
    "category": "Coherent Intensity",
    "severity": "critical",
    "title": "Coherent Interference Cross-Term",
    "description": "Resultant coherent intensity contains the interference cross-term: I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta.",
    "wrongAssumption": "Adding coherent intensities directly without the cross-term.",
    "correctRule": "Fields add vectorially first: \\vec{E} = \\vec{E}_1 + \\vec{E}_2, \\text{ then } I \\propto |\\vec{E}|^2.",
    "trapScenario": "Calculating maximum intensity of two coherent beams with I_1 = I_0, I_2 = 4I_0: I_{\\max} = (\\sqrt{I_0} + \\sqrt{4I_0})^2 = 9I_0, \\text{ not } 5I_0."
  },
  {
    "id": "insight-11",
    "category": "Destructive Interference",
    "severity": "high",
    "title": "Complete Destructive Cancellation Requires Equal Amplitudes",
    "description": "Perfect zero intensity at minima (I_{\\min} = 0) occurs only if the two interfering beams have identical amplitudes (E_{01} = E_{02}).",
    "wrongAssumption": "Assuming destructive interference always produces pitch black darkness.",
    "correctRule": "If I_1 \\neq I_2, I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 > 0; fringes have reduced contrast.",
    "trapScenario": "Covering one slit with a semi-transparent filter reduces slit intensity: dark fringes become grayish, bright fringes dim."
  },
  {
    "id": "insight-12",
    "category": "Fringe Visibility",
    "severity": "medium",
    "title": "Fringe Contrast & Visibility Formula",
    "description": "Visibility V = (I_{\\max} - I_{\\min}) / (I_{\\max} + I_{\\min}) = 2\\sqrt{I_1 I_2} / (I_1 + I_2).",
    "wrongAssumption": "Assuming visibility equals the intensity ratio I_1/I_2.",
    "correctRule": "V reaches maximum 1.0 when I_1 = I_2, and drops to 0 when one slit is blocked or sources are incoherent.",
    "trapScenario": "Given slit width ratio w_1/w_2 = 4 \\implies I_1/I_2 = 4 \\implies V = 2\\sqrt{4}/(4+1) = 4/5 = 0.80."
  },
  {
    "id": "insight-13",
    "category": "Energy Conservation",
    "severity": "critical",
    "title": "Interference Redistributes Energy",
    "description": "Interference never creates or destroys optical energy; it redistributes energy from dark regions to bright regions.",
    "wrongAssumption": "Thinking 4I_0 at bright fringes violates conservation of energy.",
    "correctRule": "\\text{Average intensity over one full fringe: } \\frac{1}{2\\pi}\\int_0^{2\\pi} 4I_0\\cos^2(\\delta/2)d\\delta = 2I_0 = I_1 + I_2.",
    "trapScenario": "IISER conceptual question: Does constructive interference create energy from nothing? (No, spatial redistribution)."
  },
  {
    "id": "insight-14",
    "category": "YDSE Coherence",
    "severity": "high",
    "title": "Division of Wavefront in YDSE",
    "description": "Young's experiment creates two coherent sources by wavefront division: a single primary pinhole illuminates two secondary slits S_1 and S_2.",
    "wrongAssumption": "Using two independent bulbs behind the double slits.",
    "correctRule": "Wavefront division ensures that any random phase flutter in the primary source affects S_1 and S_2 simultaneously, keeping \\delta constant.",
    "trapScenario": "Shifting the primary source S transverse to the slit axis shifts the central fringe in the opposite direction."
  },
  {
    "id": "insight-15",
    "category": "Path vs Phase",
    "severity": "critical",
    "title": "Path Difference vs. Phase Difference",
    "description": "Never equate path difference \\Delta (in meters) to phase difference \\delta (in radians).",
    "wrongAssumption": "Confusing \\Delta and \\delta in algebraic calculations.",
    "correctRule": "\\delta = \\frac{2\\pi}{\\lambda}\\Delta.",
    "trapScenario": "Given \\Delta = \\lambda/4, \\delta = \\pi/2 \\text{ rad} = 90^\\circ; I = 4I_0\\cos^2(45^\\circ) = 2I_0."
  },
  {
    "id": "insight-16",
    "category": "Bright Fringe Order",
    "severity": "high",
    "title": "Bright Fringe Condition: Integral Wavelengths",
    "description": "Bright fringes occur at path difference \\Delta = m\\lambda, with m = 0, \\pm 1, \\pm 2, \\dots",
    "wrongAssumption": "Assuming m = 0 is a dark fringe or starting bright fringe numbering from m = 1 only.",
    "correctRule": "m = 0 corresponds to the central zeroth-order bright fringe at y = 0.",
    "trapScenario": "Position of 3rd bright fringe on positive side: y_3 = 3\\lambda D / d."
  },
  {
    "id": "insight-17",
    "category": "Dark Fringe Order",
    "severity": "critical",
    "title": "Dark Fringe Condition: Half-Integral Wavelengths",
    "description": "Dark fringes occur at \\Delta = (m + 1/2)\\lambda or (2n - 1)\\lambda/2.",
    "wrongAssumption": "Mismatched numbering convention between (m + 1/2) starting at m = 0 vs. (2n - 1)/2 starting at n = 1.",
    "correctRule": "The 1st dark fringe is at \\Delta = 0.5\\lambda (m = 0 or n = 1). The 3rd dark fringe is at \\Delta = 2.5\\lambda (m = 2 or n = 3).",
    "trapScenario": "Calculating position of 4th dark fringe: y = 3.5\\lambda D / d."
  },
  {
    "id": "insight-18",
    "category": "Fringe Width",
    "severity": "high",
    "title": "Fringe Width \\beta = \\lambda D / d",
    "description": "Fringe width is strictly the distance between two consecutive bright fringes OR two consecutive dark fringes.",
    "wrongAssumption": "Thinking fringe width is distance from bright to neighboring dark fringe.",
    "correctRule": "\\beta = \\lambda D / d; \\text{ distance between adjacent bright and dark fringe is } \\beta / 2.",
    "trapScenario": "Given distance between central maximum and 5th bright fringe is 10 mm \\implies 5\\beta = 10 \\text{ mm} \\implies \\beta = 2 \\text{ mm}."
  },
  {
    "id": "insight-19",
    "category": "Wavelength Scaling",
    "severity": "medium",
    "title": "Fringe Width Scales Linearly with Wavelength",
    "description": "\\beta \\propto \\lambda. Red light (\\lambda \\approx 700 nm) produces significantly broader fringes than violet light (\\lambda \\approx 400 nm).",
    "wrongAssumption": "Assuming violet light gives wider fringes because of higher frequency.",
    "correctRule": "\\beta_{\\text{red}} / \\beta_{\\text{violet}} = \\lambda_{\\text{red}} / \\lambda_{\\text{violet}} \\approx 700/400 = 1.75.",
    "trapScenario": "Replacing sodium yellow light with He-Ne red laser expands the entire fringe pattern."
  },
  {
    "id": "insight-20",
    "category": "Screen Distance Scaling",
    "severity": "medium",
    "title": "Fringe Width Scales Linearly with Screen Distance D",
    "description": "\\beta \\propto D. Moving screen further away increases fringe spacing but reduces detected illuminance.",
    "wrongAssumption": "Thinking moving screen changes angular fringe separation.",
    "correctRule": "Linear width \\beta increases with D; angular fringe width \\theta = \\lambda/d remains strictly constant.",
    "trapScenario": "Questions distinguishing linear fringe width \\beta from angular fringe width \\theta_0 = \\beta / D = \\lambda / d."
  },
  {
    "id": "insight-21",
    "category": "Slit Separation Scaling",
    "severity": "high",
    "title": "Fringe Width is Inversely Proportional to Slit Spacing d",
    "description": "\\beta \\propto 1/d. To see distinct, widely spaced fringes, slits must be very close together (d \\sim 0.1 - 1 mm).",
    "wrongAssumption": "Increasing slit separation to make fringes wider.",
    "correctRule": "Increasing d packs fringes closer together; if d is too large, fringes become too fine to resolve.",
    "trapScenario": "Doubling d halves the fringe width."
  },
  {
    "id": "insight-22",
    "category": "Paraxial Validity",
    "severity": "high",
    "title": "Small-Angle Approximation Validity",
    "description": "The linear formula y_m = m\\lambda D / d relies on \\sin\\theta \\approx \\tan\\theta \\approx y/D, valid only for y \\ll D or \\theta \\lesssim 5^\\circ.",
    "wrongAssumption": "Using y_m = m\\lambda D / d for wide angles or large orders m.",
    "correctRule": "For large orders, use exact path difference \\Delta = d\\sin\\theta = m\\lambda \\implies \\theta = \\sin^{-1}(m\\lambda/d). Maximum order m_{\\max} = \\lfloor d/\\lambda\\rfloor.",
    "trapScenario": "Finding total number of bright fringes on screen: N_{\\text{total}} = 2m_{\\max} + 1 = 2\\lfloor d/\\lambda\\rfloor + 1."
  },
  {
    "id": "insight-23",
    "category": "Thin Sheet Shift",
    "severity": "critical",
    "title": "Fringe Width is Unchanged by Thin Sheet",
    "description": "Inserting a transparent mica/glass sheet of thickness t and index n into one slit path adds a constant optical path (n-1)t to that path.",
    "wrongAssumption": "Assuming the thin sheet changes the fringe spacing \\beta.",
    "correctRule": "The entire fringe pattern shifts bodily by s = D(n-1)t / d = \\beta(n-1)t / \\lambda; fringe width \\beta remains completely unchanged!",
    "trapScenario": "IISER trap: If a glass sheet is placed in front of S_1, does fringe width increase, decrease, or remain same? (Remains identical)."
  },
  {
    "id": "insight-24",
    "category": "Shift Direction",
    "severity": "high",
    "title": "Pattern Shifts Toward the Delayed Slit",
    "description": "The optical delay introduced by the sheet requires extra geometric path from the other slit to compensate, shifting the central fringe toward the covered slit.",
    "wrongAssumption": "Assuming fringes shift away from the covered slit.",
    "correctRule": "Central bright fringe shifts toward the slit in front of which the sheet is placed.",
    "trapScenario": "Sheet placed in front of upper slit S_1: entire pattern shifts upward."
  },
  {
    "id": "insight-25",
    "category": "Diffraction Nature",
    "severity": "critical",
    "title": "Diffraction is Wave Bending Around Obstacles",
    "description": "Diffraction is the non-rectilinear spreading and interference of wavelets when aperture or obstacle size is comparable to wavelength (a \\sim \\lambda).",
    "wrongAssumption": "Thinking diffraction is caused by refraction or edge reflections.",
    "correctRule": "Diffraction is wave interference of continuous secondary wavelets from different points of the unobstructed wavefront.",
    "trapScenario": "Sound waves diffract readily around room doors because \\lambda_{\\text{sound}} \\sim 1 m \\sim \\text{door width}; light (\\lambda \\sim 10^{-7} m) requires microscopic slits."
  },
  {
    "id": "insight-26",
    "category": "Single-Slit Minima",
    "severity": "critical",
    "title": "Diffraction Minima: a sin \\theta = m \\lambda",
    "description": "In single-slit Fraunhofer diffraction, dark minima occur at a\\sin\\theta = m\\lambda for m = \\pm 1, \\pm 2, \\dots",
    "wrongAssumption": "Confusing with YDSE constructive condition! In YDSE, d\\sin\\theta = m\\lambda is bright; in single-slit, a\\sin\\theta = m\\lambda is DARK.",
    "correctRule": "Slit of width a can be divided into 2m equal zones whose wavelets cancel in pairs.",
    "trapScenario": "Most common exam confusion: Student writes a\\sin\\theta = m\\lambda as the condition for diffraction maxima."
  },
  {
    "id": "insight-27",
    "category": "Central Maximum Width",
    "severity": "critical",
    "title": "Central Maximum Width is 2\\lambda D / a",
    "description": "The central maximum spans between the first minima on either side: -\\lambda D/a to +\\lambda D/a. Total linear width W = 2\\lambda D / a.",
    "wrongAssumption": "Thinking central maximum width is \\lambda D / a.",
    "correctRule": "Angular width \\Delta\\theta = 2\\lambda / a; Linear width W = 2\\lambda D / a (exactly twice the width of any secondary maximum).",
    "trapScenario": "Comparing central diffraction peak to YDSE fringe: Central diffraction peak is twice as broad as secondary diffraction fringes."
  },
  {
    "id": "insight-28",
    "category": "Slit Width Inversion",
    "severity": "critical",
    "title": "Narrower Slit Produces Broader Central Diffraction Maximum",
    "description": "W \\propto 1/a. Halving the slit width doubles the angular and linear spread of the central diffraction peak.",
    "wrongAssumption": "Intuitively expecting a narrower slit to cast a narrower beam of light on the screen.",
    "correctRule": "Wave optics inversion: As slit width a \\to 0, diffraction spreading \\Delta\\theta \\to \\infty (approaches point source spherical wave).",
    "trapScenario": "If slit width is halved from 0.2 mm to 0.1 mm, central maximum width expands from 12 mm to 24 mm."
  },
  {
    "id": "insight-29",
    "category": "Diffraction Intensity",
    "severity": "high",
    "title": "Rapid Fall-Off of Secondary Diffraction Peaks",
    "description": "Single-slit intensity profile is I(\\theta) = I_0 (\\sin\\alpha / \\alpha)^2. Secondary peaks carry only 4.7% (1st side) and 1.65% (2nd side) of central peak intensity.",
    "wrongAssumption": "Assuming all diffraction fringes have equal brightness like ideal YDSE fringes.",
    "correctRule": "Over 90% of total transmitted light power is concentrated inside the central maximum.",
    "trapScenario": "Sketching diffraction intensity graph: secondary maxima must be depicted dramatically lower than central peak."
  },
  {
    "id": "insight-30",
    "category": "Sinc Stability",
    "severity": "high",
    "title": "Removable Singularity at Central Maximum (\\alpha = 0)",
    "description": "At the exact centre of the diffraction screen, \\theta = 0 \\implies \\alpha = 0, giving form (0/0).",
    "wrongAssumption": "Dividing by zero or reporting undefined intensity at screen centre.",
    "correctRule": "\\lim_{\\alpha \\to 0} (\\sin\\alpha / \\alpha) = 1.0 \\implies I(0) = I_0 \\text{ (stable maximum)}.",
    "trapScenario": "Numerical simulations throwing NaN at index 0."
  },
  {
    "id": "insight-31",
    "category": "Missing Orders",
    "severity": "critical",
    "title": "Missing Orders in Real Double-Slit Patterns",
    "description": "When an interference maximum coincides with a single-slit diffraction minimum, that interference fringe is missing / suppressed.",
    "wrongAssumption": "Expecting all interference fringes to appear with 4I_0 brightness regardless of slit width.",
    "correctRule": "Missing order condition: d/a = m_{\\text{int}} / m_{\\text{diff}}. If d = 3a, 3rd, 6th, 9th interference fringes vanish.",
    "trapScenario": "Number of interference fringes visible inside the central diffraction maximum: N = 2(d/a) - 1."
  },
  {
    "id": "insight-32",
    "category": "Interference vs Diffraction",
    "severity": "critical",
    "title": "Interference vs. Diffraction Distinctions",
    "description": "Interference fringes are equally spaced with equal intensity (ideal two-slit); diffraction fringes have a wide central peak and diminishing side lobes.",
    "wrongAssumption": "Treating interference and diffraction as completely independent non-interacting phenomena.",
    "correctRule": "Every real physical aperture exhibits both: wavelets across each slit diffract, and diffracted waves from two slits interfere.",
    "trapScenario": "Tabular comparison questions in IISER IAT."
  },
  {
    "id": "insight-33",
    "category": "Polarisation Concept",
    "severity": "critical",
    "title": "Polarisation Proves Light is a Transverse Wave",
    "description": "Interference and diffraction occur for all wave types (including longitudinal sound waves). Only polarisation proves that light is transverse.",
    "wrongAssumption": "Thinking interference proves light is transverse.",
    "correctRule": "Sound waves can interfere and diffract, but sound CANNOT be polarised because particle oscillations are longitudinal.",
    "trapScenario": "Conceptual IISER question: Which optical phenomenon conclusively rules out the longitudinal wave model of light? (Polarisation)."
  },
  {
    "id": "insight-34",
    "category": "Half-Intensity Rule",
    "severity": "critical",
    "title": "Unpolarised Light Through Ideal Polariser",
    "description": "When completely unpolarised light of intensity I_u enters an ideal polariser, transmitted intensity is exactly I_1 = I_u / 2.",
    "wrongAssumption": "Applying Malus's law I = I_u \\cos^2\\theta to unpolarised light with a specific angle \\theta.",
    "correctRule": "Average of \\cos^2\\theta over random orientations from 0 to 2\\pi is \\langle\\cos^2\\theta\\rangle = 1/2. Thus I_1 = I_u / 2 regardless of polariser orientation.",
    "trapScenario": "Rotating a single polaroid sheet in front of an unpolarised bulb: transmitted brightness does NOT change (stays I_u/2)."
  },
  {
    "id": "insight-35",
    "category": "Malus's Law",
    "severity": "critical",
    "title": "Malus's Law Requires Linearly Polarised Incident Light",
    "description": "I = I_0 \\cos^2\\theta applies strictly when the incident beam is already linearly polarised with intensity I_0.",
    "wrongAssumption": "Applying Malus's law directly to unpolarised sunlight or light bulbs without the 1/2 factor.",
    "correctRule": "For unpolarised light through two polarisers: I = \\frac{1}{2}I_u \\cos^2\\theta, where \\theta is angle between polariser and analyser.",
    "trapScenario": "Unpolarised 100 W/m^2 through two polaroids at 60\u00b0: I = 0.5(100)\\cos^2(60\u00b0) = 50(0.25) = 12.5 W/m^2 (not 25 W/m^2)."
  },
  {
    "id": "insight-36",
    "category": "Crossed Polarisers",
    "severity": "high",
    "title": "Crossed Polarisers Produce Complete Extinction",
    "description": "When two ideal polarisers have their transmission axes perpendicular (\\theta = 90^\\circ), \\cos(90^\\circ) = 0 \\implies I = 0.",
    "wrongAssumption": "Assuming some light leaks through ideal crossed polarisers.",
    "correctRule": "Transmitted electric field component is E_0 \\cos(90^\\circ) = 0.",
    "trapScenario": "Basis for polarimeters and LCD display pixels (voltage twists liquid crystal director to toggle between dark and bright)."
  },
  {
    "id": "insight-37",
    "category": "Three-Polariser Paradox",
    "severity": "critical",
    "title": "Intermediate Polariser Restores Transmission",
    "description": "Inserting an intermediate polariser at 45\u00b0 between crossed polarisers (0\u00b0 and 90\u00b0) produces nonzero transmission: I = (I_u / 2) \\cos^2(45\u00b0) \\cos^2(45\u00b0) = I_u / 8.",
    "wrongAssumption": "Intuitively thinking adding more filters must reduce transmitted light even further.",
    "correctRule": "Each polariser projects the electric field onto its own axis, creating a new non-orthogonal polarisation component.",
    "trapScenario": "Unpolarised light of 80 W/m^2 through 0\u00b0, 45\u00b0, 90\u00b0 filters gives 10 W/m^2 (not 0 W/m^2)."
  },
  {
    "id": "insight-38",
    "category": "Brewster's Law",
    "severity": "critical",
    "title": "Brewster's Law: \\tan i_B = n_2 / n_1",
    "description": "At the Brewster angle of incidence, reflected light is 100% linearly polarised with electric field perpendicular to the plane of incidence (s-polarised).",
    "wrongAssumption": "Believing reflected light at Brewster angle is polarised parallel to the plane of incidence.",
    "correctRule": "The oscillating dipoles in medium 2 align parallel to the reflected ray direction and cannot radiate along their oscillation axis; p-polarised reflection vanishes.",
    "trapScenario": "Polarising sunglasses have vertical transmission axes to eliminate horizontal glare reflected from asphalt and water."
  },
  {
    "id": "insight-39",
    "category": "Brewster Geometry",
    "severity": "high",
    "title": "Reflected and Refracted Rays are Perpendicular",
    "description": "At Brewster incidence: i_B + r_B = 90^\\circ. The angle between the reflected ray and refracted ray is exactly 90\u00b0.",
    "wrongAssumption": "Confusing Brewster angle with critical angle for total internal reflection.",
    "correctRule": "Snell's law: n_1 \\sin i_B = n_2 \\sin(90^\\circ - i_B) = n_2 \\cos i_B \\implies \\tan i_B = n_2 / n_1.",
    "trapScenario": "Finding refractive index if angle between reflected and refracted rays is 90\u00b0: n = \\tan i."
  },
  {
    "id": "insight-40",
    "category": "Brewster vs Critical Angle",
    "severity": "critical",
    "title": "Brewster Angle vs. Critical Angle",
    "description": "Brewster angle occurs for both rarer-to-denser and denser-to-rarer incidence; critical angle occurs ONLY for denser-to-rarer (n_1 > n_2).",
    "wrongAssumption": "Confusing \\tan i_B = n_2/n_1 with \\sin i_c = n_2/n_1.",
    "correctRule": "Critical angle involves total reflection (no refracted ray); Brewster angle involves 100% transmission of p-polarisation into refracted ray.",
    "trapScenario": "Light travelling from glass (n=1.5) to air: i_c = \\sin^{-1}(1/1.5) \\approx 41.8^\\circ, while i_B = \\tan^{-1}(1/1.5) \\approx 33.7^\\circ."
  },
  {
    "id": "insight-41",
    "category": "Polarisation by Scattering",
    "severity": "medium",
    "title": "Rayleigh Scattering and Blue Sky Polarisation",
    "description": "Sunlight scattered at 90\u00b0 by atmospheric air molecules is linearly polarised perpendicular to the Sun-observer line.",
    "wrongAssumption": "Assuming scattered light is always completely unpolarised.",
    "correctRule": "Electrons in air molecules oscillate transverse to incident rays; 90\u00b0 scattered light emits zero longitudinal component.",
    "trapScenario": "Viewing blue sky through a polaroid filter at 90\u00b0 to the sun reveals dark and bright bands upon rotation."
  },
  {
    "id": "insight-42",
    "category": "Ray vs Wave Optics",
    "severity": "high",
    "title": "Domain of Wave Optics vs. Ray Optics",
    "description": "Ray optics is the short-wavelength asymptotic limit (\\lambda \\to 0) of wave optics, valid when aperture size a \\gg \\sqrt{\\lambda D} (Fresnel distance z_F = a^2/\\lambda).",
    "wrongAssumption": "Applying ray optics shadows to microscopic slits or laser apertures.",
    "correctRule": "When propagation distance D \\gtrsim a^2 / \\lambda, diffraction spreading dominates and wave optics must be used.",
    "trapScenario": "Fresnel distance for a = 1 mm, \\lambda = 500 nm: z_F = (10^{-3})^2 / (5 \\times 10^{-7}) = 2 m."
  },
  {
    "id": "insight-43",
    "category": "Exam Discipline",
    "severity": "medium",
    "title": "Rigorous Unit and Symbolic Integrity",
    "description": "Always convert wavelength (nm), slit separation (mm), screen distance (m), and sheet thickness (\\mu m) to standard SI units (meters) before calculation.",
    "wrongAssumption": "Mixing mm, nm, and \\mu m in YDSE formulas.",
    "correctRule": "1 nm = 10^{-9} m, 1 \\mu m = 10^{-6} m, 1 mm = 10^{-3} m. Keep intermediate values in scientific notation.",
    "trapScenario": "Order of magnitude errors in IISER IAT integer-type or numerical-value questions."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A \u2014 Wave Speed Relation",
    "module": "Huygens' Principle",
    "given": "f = 5.0 \\times 10^{14} \\text{ Hz}, \\quad \\lambda = 600 \\text{ nm} = 6.0 \\times 10^{-7} \\text{ m}",
    "formula": "v = f\\lambda",
    "calculation": "v = (5.0 \\times 10^{14} \\text{ s}^{-1}) \\times (6.0 \\times 10^{-7} \\text{ m}) = 3.0 \\times 10^8 \\text{ m/s}",
    "result": "3.00 \\times 10^8",
    "unit": "m/s",
    "keyTakeaway": "Matches standard speed of light c in vacuum."
  },
  {
    "id": "test-b",
    "title": "Test B \u2014 Secondary Wavelet Radius",
    "module": "Huygens' Principle",
    "given": "v = 200 \\text{ m/s}, \\quad \\Delta t = 0.01 \\text{ s}",
    "formula": "r = v\\Delta t",
    "calculation": "r = 200 \\times 0.01 = 2.0 \\text{ m}",
    "result": "2.00",
    "unit": "m",
    "keyTakeaway": "Secondary wavelet radius is proportional to elapsed propagation time."
  },
  {
    "id": "test-c",
    "title": "Test C \u2014 Law of Reflection",
    "module": "Reflection & Refraction",
    "given": "i = 35^\\circ \\text{ (angle of incidence relative to surface normal)}",
    "formula": "i = r",
    "calculation": "r = i = 35^\\circ",
    "result": "35.0",
    "unit": "degrees",
    "keyTakeaway": "Reflection angle equals incidence angle exactly in the same medium."
  },
  {
    "id": "test-d",
    "title": "Test D \u2014 Snell's Refraction Angle",
    "module": "Reflection & Refraction",
    "given": "n_1 = 1.0, \\quad n_2 = 1.5, \\quad i = 30^\\circ",
    "formula": "\\sin r = (n_1/n_2)\\sin i",
    "calculation": "\\sin r = (1.0/1.5)\\sin 30^\\circ = (2/3)(0.5) = 1/3 \\approx 0.333333 \\implies r = \\sin^{-1}(1/3) \\approx 19.4712^\\circ",
    "result": "19.4712",
    "unit": "degrees",
    "keyTakeaway": "Light bends toward the normal upon entering a denser optical medium."
  },
  {
    "id": "test-e",
    "title": "Test E \u2014 Wavelength in Medium",
    "module": "Reflection & Refraction",
    "given": "\\lambda_0 = 600 \\text{ nm}, \\quad n = 1.5",
    "formula": "\\lambda' = \\lambda_0 / n",
    "calculation": "\\lambda' = 600 / 1.5 = 400 \\text{ nm}. \\text{ Frequency } f = c/\\lambda_0 = 5.0 \\times 10^{14} \\text{ Hz remains constant.}",
    "result": "400.0",
    "unit": "nm",
    "keyTakeaway": "Wavelength contracts by factor 1/n; frequency is strictly invariant."
  },
  {
    "id": "test-f",
    "title": "Test F \u2014 Equal-Intensity Coherent Maximum",
    "module": "Coherent & Incoherent Waves",
    "given": "I_1 = I_2 = 5 \\text{ W/m}^2, \\quad \\delta = 0 \\text{ (constructive)}",
    "formula": "I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 = 4I_s",
    "calculation": "I_{\\max} = 4 \\times 5 = 20 \\text{ W/m}^2",
    "result": "20.0",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Fourfold enhancement of individual slit intensity at constructive interference."
  },
  {
    "id": "test-g",
    "title": "Test G \u2014 Equal-Intensity Destructive Minimum",
    "module": "Coherent & Incoherent Waves",
    "given": "I_1 = I_2 = 5 \\text{ W/m}^2, \\quad \\delta = \\pi \\text{ (destructive)}",
    "formula": "I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 = 0",
    "calculation": "I_{\\min} = (\\sqrt{5} - \\sqrt{5})^2 = 0 \\text{ W/m}^2",
    "result": "0.00",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Complete cancellation occurs for equal-amplitude coherent waves in opposite phase."
  },
  {
    "id": "test-h",
    "title": "Test H \u2014 Unequal-Intensity Interference",
    "module": "Coherent & Incoherent Waves",
    "given": "I_1 = 2 \\text{ W/m}^2, \\quad I_2 = 8 \\text{ W/m}^2",
    "formula": "I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2, \\quad I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2",
    "calculation": "\\sqrt{I_1} = \\sqrt{2}, \\sqrt{I_2} = 2\\sqrt{2} \\implies I_{\\max} = (3\\sqrt{2})^2 = 18 \\text{ W/m}^2; I_{\\min} = (\\sqrt{2})^2 = 2 \\text{ W/m}^2",
    "result": "I_max = 18.0, I_min = 2.0",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Unequal slit intensities produce non-zero minimum intensity and diminished contrast."
  },
  {
    "id": "test-i",
    "title": "Test I \u2014 Fringe Visibility Calculation",
    "module": "Coherent & Incoherent Waves",
    "given": "I_{\\max} = 18 \\text{ W/m}^2, \\quad I_{\\min} = 2 \\text{ W/m}^2 \\text{ from Test H}",
    "formula": "V = (I_{\\max} - I_{\\min}) / (I_{\\max} + I_{\\min})",
    "calculation": "V = (18 - 2) / (18 + 2) = 16 / 20 = 0.80",
    "result": "0.80",
    "unit": "Dimensionless",
    "keyTakeaway": "Fringe visibility is 80% contrast."
  },
  {
    "id": "test-j",
    "title": "Test J \u2014 Incoherent Source Addition",
    "module": "Coherent & Incoherent Waves",
    "given": "I_1 = 2 \\text{ W/m}^2, \\quad I_2 = 8 \\text{ W/m}^2 \\text{ (independent incoherent sources)}",
    "formula": "\\langle I\\rangle = I_1 + I_2",
    "calculation": "\\langle I\\rangle = 2 + 8 = 10 \\text{ W/m}^2",
    "result": "10.0",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Incoherent waves add directly as scalar intensities without spatial fringes."
  },
  {
    "id": "test-k",
    "title": "Test K \u2014 Path Difference to Phase Conversion",
    "module": "Young's Experiment (YDSE)",
    "given": "\\Delta = \\lambda / 4",
    "formula": "\\delta = (2\\pi / \\lambda) \\Delta",
    "calculation": "\\delta = (2\\pi / \\lambda)(\\lambda / 4) = \\pi / 2 \\text{ rad} = 90^\\circ",
    "result": "90.0\u00b0 (pi/2 rad)",
    "unit": "degrees",
    "keyTakeaway": "Quarter-wave path difference corresponds to 90\u00b0 (pi/2 rad) phase difference."
  },
  {
    "id": "test-l",
    "title": "Test L \u2014 Standard YDSE Fringe Width",
    "module": "Young's Experiment (YDSE)",
    "given": "\\lambda = 600 \\text{ nm} = 6 \\times 10^{-7} \\text{ m}, \\quad D = 2.0 \\text{ m}, \\quad d = 0.5 \\text{ mm} = 5 \\times 10^{-4} \\text{ m}",
    "formula": "\\beta = \\lambda D / d",
    "calculation": "\\beta = (6 \\times 10^{-7} \\times 2.0) / (5 \\times 10^{-4}) = 2.4 \\times 10^{-3} \\text{ m} = 2.4 \\text{ mm}",
    "result": "2.40",
    "unit": "mm",
    "keyTakeaway": "Standard laboratory YDSE produces millimeter-scale fringe spacing."
  },
  {
    "id": "test-m",
    "title": "Test M \u2014 Third Bright Fringe Position",
    "module": "Young's Experiment (YDSE)",
    "given": "\\beta = 2.4 \\text{ mm from Test L}, \\quad m = 3",
    "formula": "y_m = m\\beta = m\\lambda D / d",
    "calculation": "y_3 = 3 \\times 2.4 \\text{ mm} = 7.2 \\text{ mm}",
    "result": "7.20",
    "unit": "mm",
    "keyTakeaway": "Position of 3rd bright fringe on positive side of central axis."
  },
  {
    "id": "test-n",
    "title": "Test N \u2014 Third Dark Fringe Position",
    "module": "Young's Experiment (YDSE)",
    "given": "\\beta = 2.4 \\text{ mm from Test L}, \\quad \\text{3rd dark fringe (m = 2 in } (m + 1/2)\\beta)",
    "formula": "y_3^{\\text{dark}} = (2 + 1/2)\\beta = 2.5\\beta",
    "calculation": "y_3^{\\text{dark}} = 2.5 \\times 2.4 \\text{ mm} = 6.0 \\text{ mm}",
    "result": "6.00",
    "unit": "mm",
    "keyTakeaway": "Dark fringes lie exactly halfway between consecutive bright fringes."
  },
  {
    "id": "test-o",
    "title": "Test O \u2014 Bright-to-Adjacent-Dark Separation",
    "module": "Young's Experiment (YDSE)",
    "given": "\\beta = 2.4 \\text{ mm from Test L}",
    "formula": "\\Delta y = \\beta / 2",
    "calculation": "\\Delta y = 2.4 / 2 = 1.2 \\text{ mm}",
    "result": "1.20",
    "unit": "mm",
    "keyTakeaway": "Distance from any bright fringe peak to nearest dark fringe valley is exactly half fringe width."
  },
  {
    "id": "test-p",
    "title": "Test P \u2014 Doubling Slit Separation d",
    "module": "Young's Experiment (YDSE)",
    "given": "d' = 2d = 1.0 \\text{ mm}, \\quad \\lambda = 600 \\text{ nm}, \\quad D = 2.0 \\text{ m}",
    "formula": "\\beta' = \\lambda D / d'",
    "calculation": "\\beta' = \\beta / 2 = 2.4 / 2 = 1.2 \\text{ mm}",
    "result": "1.20",
    "unit": "mm",
    "keyTakeaway": "Doubling slit separation halves fringe spacing."
  },
  {
    "id": "test-q",
    "title": "Test Q \u2014 Doubling Screen Distance D",
    "module": "Young's Experiment (YDSE)",
    "given": "D' = 2D = 4.0 \\text{ m}, \\quad \\lambda = 600 \\text{ nm}, \\quad d = 0.5 \\text{ mm}",
    "formula": "\\beta' = \\lambda D' / d",
    "calculation": "\\beta' = 2\\beta = 2 \\times 2.4 = 4.8 \\text{ mm}",
    "result": "4.80",
    "unit": "mm",
    "keyTakeaway": "Fringe width is directly proportional to screen distance."
  },
  {
    "id": "test-r",
    "title": "Test R \u2014 Increasing Wavelength from 600 nm to 750 nm",
    "module": "Young's Experiment (YDSE)",
    "given": "\\lambda' = 750 \\text{ nm}, \\quad D = 2.0 \\text{ m}, \\quad d = 0.5 \\text{ mm}",
    "formula": "\\beta' = \\lambda' D / d",
    "calculation": "\\beta' = (7.5 \\times 10^{-7} \\times 2.0) / (5 \\times 10^{-4}) = 3.0 \\times 10^{-3} \\text{ m} = 3.0 \\text{ mm}",
    "result": "3.00",
    "unit": "mm",
    "keyTakeaway": "Red light produces 25% broader fringes than yellow-orange light."
  },
  {
    "id": "test-s",
    "title": "Test S \u2014 Transparent Sheet Fringe Shift",
    "module": "Young's Experiment (YDSE)",
    "given": "n = 1.5, \\quad t = 2.0 \\;\\mu\\text{m} = 2.0 \\times 10^{-6} \\text{ m}, \\quad D = 2.0 \\text{ m}, \\quad d = 0.5 \\text{ mm}",
    "formula": "s = D(n - 1)t / d",
    "calculation": "s = [2.0 \\times (1.5 - 1) \\times (2.0 \\times 10^{-6})] / (5.0 \\times 10^{-4}) = [2.0 \\times 0.5 \\times 2.0 \\times 10^{-6}] / (5.0 \\times 10^{-4}) = 4.0 \\times 10^{-3} \\text{ m} = 4.0 \\text{ mm}",
    "result": "4.00",
    "unit": "mm",
    "keyTakeaway": "Fringe pattern shifts bodily by 4.0 mm toward the covered slit."
  },
  {
    "id": "test-t",
    "title": "Test T \u2014 Fringe Spacing After Sheet Insertion",
    "module": "Young's Experiment (YDSE)",
    "given": "\\beta = 2.4 \\text{ mm from Test L with sheet from Test S inserted}",
    "formula": "\\beta' = \\lambda D / d",
    "calculation": "\\beta' = 2.4 \\text{ mm (fringe spacing is completely unaltered by uniform thin sheet)}",
    "result": "2.40",
    "unit": "mm",
    "keyTakeaway": "Fringe width remains strictly unchanged; only pattern origin shifts."
  },
  {
    "id": "test-u",
    "title": "Test U \u2014 Single-Slit First Minimum Angle",
    "module": "Diffraction",
    "given": "\\lambda = 600 \\text{ nm} = 6 \\times 10^{-7} \\text{ m}, \\quad a = 0.2 \\text{ mm} = 2 \\times 10^{-4} \\text{ m}",
    "formula": "\\sin\\theta_1 = \\lambda / a",
    "calculation": "\\sin\\theta_1 = (6 \\times 10^{-7}) / (2 \\times 10^{-4}) = 0.003 \\implies \\theta_1 \\approx 0.003 \\text{ rad} = 0.171887^\\circ",
    "result": "0.1719\u00b0 (0.003 rad)",
    "unit": "degrees",
    "keyTakeaway": "First diffraction minimum angular location in small-angle regime."
  },
  {
    "id": "test-v",
    "title": "Test V \u2014 Central Diffraction Maximum Linear Width",
    "module": "Diffraction",
    "given": "\\lambda = 600 \\text{ nm}, \\quad a = 0.2 \\text{ mm}, \\quad D = 2.0 \\text{ m}",
    "formula": "W = 2\\lambda D / a",
    "calculation": "W = 2 \\times [(6 \\times 10^{-7} \\times 2.0) / (2 \\times 10^{-4})] = 2 \\times 0.006 = 0.012 \\text{ m} = 12.0 \\text{ mm}",
    "result": "12.0",
    "unit": "mm",
    "keyTakeaway": "Central diffraction maximum linear width is 12 mm (spans from -6 mm to +6 mm)."
  },
  {
    "id": "test-w",
    "title": "Test W \u2014 Central Diffraction Maximum Half-Width",
    "module": "Diffraction",
    "given": "W = 12.0 \\text{ mm from Test V}",
    "formula": "W / 2 = \\lambda D / a",
    "calculation": "W / 2 = 12.0 / 2 = 6.0 \\text{ mm}",
    "result": "6.00",
    "unit": "mm",
    "keyTakeaway": "Distance from central peak to first minimum is 6.0 mm."
  },
  {
    "id": "test-x",
    "title": "Test X \u2014 Halving Slit Width to a = 0.1 mm",
    "module": "Diffraction",
    "given": "a' = 0.1 \\text{ mm} = 1 \\times 10^{-4} \\text{ m}, \\quad \\lambda = 600 \\text{ nm}, \\quad D = 2.0 \\text{ m}",
    "formula": "W' = 2\\lambda D / a'",
    "calculation": "W' = 2 \\times 12.0 = 24.0 \\text{ mm}",
    "result": "24.0",
    "unit": "mm",
    "keyTakeaway": "Halving slit width doubles diffraction spreading."
  },
  {
    "id": "test-y",
    "title": "Test Y \u2014 Sinc\u00b2 Intensity at Centre (\\alpha = 0)",
    "module": "Diffraction",
    "given": "\\alpha = 0",
    "formula": "I(0) / I_0 = \\lim_{\\alpha \\to 0} (\\sin\\alpha / \\alpha)^2",
    "calculation": "\\lim_{\\alpha \\to 0} (\\sin\\alpha / \\alpha)^2 = (1.0)^2 = 1.000",
    "result": "1.000",
    "unit": "Normalized",
    "keyTakeaway": "Stable removable singularity at screen centre: no NaN or division-by-zero."
  },
  {
    "id": "test-z",
    "title": "Test Z \u2014 Sinc\u00b2 Intensity at First Minimum (\\alpha = \\pi)",
    "module": "Diffraction",
    "given": "\\alpha = \\pi",
    "formula": "I(\\pi) / I_0 = (\\sin\\pi / \\pi)^2",
    "calculation": "(\\sin\\pi / \\pi)^2 = (0 / \\pi)^2 = 0.000",
    "result": "0.000",
    "unit": "Normalized",
    "keyTakeaway": "Intensity drops to identically zero at integer multiples of pi."
  },
  {
    "id": "test-aa",
    "title": "Test AA \u2014 Intensity at Half-Minimum (\\alpha = \\pi / 2)",
    "module": "Diffraction",
    "given": "\\alpha = \\pi / 2",
    "formula": "I / I_0 = [\\sin(\\pi/2) / (\\pi/2)]^2 = [1 / (\\pi/2)]^2 = 4 / \\pi^2",
    "calculation": "4 / \\pi^2 = 4 / 9.8696044 = 0.405285",
    "result": "0.405285 (40.53%)",
    "unit": "Normalized",
    "keyTakeaway": "Normalized intensity is 40.53% halfway between central peak and first minimum."
  },
  {
    "id": "test-ab",
    "title": "Test AB \u2014 Unpolarised Light Through Ideal Polariser",
    "module": "Polarisation",
    "given": "I_u = 100.0 \\text{ W/m}^2, \\quad \\text{ideal linear polariser}",
    "formula": "I_1 = I_u / 2",
    "calculation": "I_1 = 100.0 / 2 = 50.0 \\text{ W/m}^2",
    "result": "50.0",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Half-Intensity Rule: exactly 50% throughput for unpolarised light."
  },
  {
    "id": "test-ac",
    "title": "Test AC \u2014 Malus's Law at 60\u00b0 Analyser Angle",
    "module": "Polarisation",
    "given": "I_0 = 50.0 \\text{ W/m}^2 \\text{ (linearly polarised input)}, \\quad \\theta = 60^\\circ",
    "formula": "I = I_0 \\cos^2\\theta",
    "calculation": "I = 50.0 \\times \\cos^2(60^\\circ) = 50.0 \\times (0.5)^2 = 50.0 \\times 0.25 = 12.5 \\text{ W/m}^2",
    "result": "12.5",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Malus's law verified at 60\u00b0 angle."
  },
  {
    "id": "test-ad",
    "title": "Test AD \u2014 Crossed Polarisers Extinction (\\theta = 90\u00b0)",
    "module": "Polarisation",
    "given": "I_0 = 50.0 \\text{ W/m}^2, \\quad \\theta = 90^\\circ",
    "formula": "I = I_0 \\cos^2(90^\\circ)",
    "calculation": "I = 50.0 \\times (0)^2 = 0.00 \\text{ W/m}^2",
    "result": "0.00",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Complete extinction confirms transverse wave oscillations of light."
  },
  {
    "id": "test-ae",
    "title": "Test AE \u2014 Three Polarisers (0\u00b0, 45\u00b0, 90\u00b0)",
    "module": "Polarisation",
    "given": "I_u = 100.0 \\text{ W/m}^2, \\quad \\theta_1 = 0^\\circ, \\theta_2 = 45^\\circ, \\theta_3 = 90^\\circ",
    "formula": "I_{\\text{final}} = (I_u / 2) \\times \\cos^2(45^\\circ) \\times \\cos^2(45^\\circ) = I_u / 8",
    "calculation": "After P1: 50.0 W/m\u00b2; After P2: 50.0 \u00d7 0.5 = 25.0 W/m\u00b2; After P3: 25.0 \u00d7 0.5 = 12.5 W/m\u00b2",
    "result": "12.5",
    "unit": "W/m\u00b2",
    "keyTakeaway": "Inserting 45\u00b0 polariser between crossed sheets restores 12.5% transmission."
  },
  {
    "id": "test-af",
    "title": "Test AF \u2014 Brewster Angle for Glass in Air",
    "module": "Polarisation",
    "given": "n_1 = 1.0, \\quad n_2 = 1.5",
    "formula": "i_B = \\tan^{-1}(n_2 / n_1)",
    "calculation": "i_B = \\tan^{-1}(1.5 / 1.0) = \\tan^{-1}(1.5) \\approx 56.3099^\\circ",
    "result": "56.3099",
    "unit": "degrees",
    "keyTakeaway": "Brewster angle for air-glass interface is 56.31\u00b0."
  },
  {
    "id": "test-ag",
    "title": "Test AG \u2014 Brewster Refraction Angle & Orthogonality",
    "module": "Polarisation",
    "given": "i_B = 56.3099^\\circ from Test AF",
    "formula": "r_B = 90^\\circ - i_B",
    "calculation": "r_B = 90^\\circ - 56.3099^\\circ = 33.6901^\\circ. \\text{ Verification: } n_1\\sin i_B = 1.0 \\times \\sin(56.3099^\\circ) = 0.83205; n_2\\sin r_B = 1.5 \\times \\sin(33.6901^\\circ) = 1.5 \\times 0.55470 = 0.83205.",
    "result": "33.6901",
    "unit": "degrees",
    "keyTakeaway": "Reflected and refracted rays are strictly orthogonal (90\u00b0 apart)."
  },
  {
    "id": "test-ah",
    "title": "Test AH \u2014 Independent Incoherent Sources Check",
    "module": "Coherent & Incoherent Waves",
    "given": "Two independent sodium lamps with identical center wavelength \\lambda = 589 nm",
    "formula": "\\langle\\cos(\\phi_1(t) - \\phi_2(t))\\rangle = 0",
    "calculation": "Random thermal phase jumps every 10^{-10} s cause interference cross-term to vanish completely upon time-averaging: \\langle I\\rangle = I_1 + I_2.",
    "result": "No stable fringes (V = 0)",
    "unit": "Qualitative",
    "keyTakeaway": "Independent light sources cannot produce a stable interference pattern without active optical phase locking."
  },
  {
    "id": "test-ai",
    "title": "Test AI \u2014 Zero Slit Separation Boundary Guard",
    "module": "Young's Experiment (YDSE)",
    "given": "d = 0 in YDSE calculator",
    "formula": "\\beta = \\lambda D / d",
    "calculation": "Division by zero is guarded: returns invalid geometry alert with guidance to set d > 0.",
    "result": "Guarded Exception",
    "unit": "Validation",
    "keyTakeaway": "Numerical safety protects calculators against division by zero and NaN."
  },
  {
    "id": "test-aj",
    "title": "Test AJ \u2014 Multi-Parameter Boundary Validation Suite",
    "module": "Comprehensive Suite",
    "given": "Extremes: \\lambda \\to 0, \\alpha \\to 0, \\theta = 90^\\circ, n_1 = n_2, t = 0",
    "formula": "\\text{Boundary conditions across all 6 modules}",
    "calculation": "All 20 scientific calculation routines evaluated for negative inputs, NaN propagation, domain bounds, and precision.",
    "result": "100% Pass",
    "unit": "Suite",
    "keyTakeaway": "All numerical and physical edge cases safely handled."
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
  adaptObjectTable('t01', 'T01: Huygens Wavefront Geometries', 'Point sources, line sources, and distant sources in 3D space', TABLE_01_HUYGENS_WAVEFRONTS, 'Wavefront is a surface of constant phase; rays are always normal to the wavefront.'),
  adaptObjectTable('t02', 'T02: Wavefront Construction for Reflection & Refraction', 'Secondary wavelets, envelope construction, and Snell law derivation', TABLE_02_REFLECTION_REFRACTION, 'Wavefront bending occurs due to change in wave speed: v_1 / v_2 = sin(i) / sin(r).'),
  adaptObjectTable('t03', 'T03: Coherent vs Incoherent Superposition', 'Constant phase difference, intensity addition vs amplitude addition', TABLE_03_COHERENT_INCOHERENT, 'Coherent sources add amplitudes (I_max = (sqrt(I_1) + sqrt(I_2))^2); incoherent add intensities (I = I_1 + I_2).'),
  adaptObjectTable('t04', 'T04: Young Double-Slit Experiment Master', 'Fringe width, bright/dark positions, path difference, and thin film shift', TABLE_04_YDSE_MASTER, 'Fringe width beta = lambda D / d. Introducing a slab shifts fringes by (n - 1)t D / d.'),
  adaptObjectTable('t05', 'T05: Single-Slit Fraunhofer Diffraction', 'Central maximum width, secondary maxima, and minima condition', TABLE_05_DIFFRACTION_MASTER, 'Minima at a sin(theta) = m lambda; Central maximum angular width is 2 lambda / a.'),
  adaptObjectTable('t06', 'T06: Polarisation, Brewster & Malus Laws', 'Unpolarised vs linearly polarised, Brewster angle, and analyser transmission', TABLE_06_POLARISATION_MASTER, 'Brewster law: tan(i_p) = n; Malus law: I = I_0 cos^2(theta).'),
  adaptObjectTable('t07', 'T07: Interference vs Diffraction Comparison', 'Two wave sources vs continuous wavelets, fringe widths, and intensities', TABLE_07_INTERFERENCE_VS_DIFFRACTION, 'Interference fringes have equal width and intensity; diffraction maxima rapidly decrease in intensity.'),
  adaptObjectTable('t08', 'T08: Wave Optics Mathematical Constants', 'Optical phase differences, coherence length, and diffraction limits', TABLE_08_OPTICAL_CONSTANTS_FORMULAS, 'Resolving power of microscope is 2 n sin(beta) / (1.22 lambda); telescope is D / (1.22 lambda).')
];
