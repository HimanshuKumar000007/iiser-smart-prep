// =======================================================================
// IISER SmartPrep — Differential Equations Formula Vault
// Premium Formula Vault Data Repository
// Mathematics • IISER IAT 2026 Core Syllabus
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
    "id": "m01",
    "number": 1,
    "title": "Order & Degree of Differential Equations",
    "shortTitle": "Order & Degree",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "General & Particular Solutions",
    "shortTitle": "Solution Families",
    "cardCount": 3,
    "icon": "Split",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Formation of Differential Equations",
    "shortTitle": "Formation of DEs",
    "cardCount": 3,
    "icon": "Cpu",
    "accent": "purple"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Variable Separable Method & Reductions",
    "shortTitle": "Variable Separable",
    "cardCount": 4,
    "icon": "Sliders",
    "accent": "emerald"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Homogeneous First Order Differential Equations",
    "shortTitle": "Homogeneous DEs",
    "cardCount": 4,
    "icon": "Maximize2",
    "accent": "rose"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "First Order Linear DEs & Integrating Factors",
    "shortTitle": "Linear DEs & IF",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Linear DEs in x & Bernoulli Equations",
    "shortTitle": "Linear in x & Bernoulli",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Orthogonal Trajectories & Physical Rates",
    "shortTitle": "Trajectories & Physics",
    "cardCount": 4,
    "icon": "TrendingUp",
    "accent": "emerald"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Order & Degree of Differential Equations",
    "title": "Order and Degree Classification",
    "latex": "\\text{Order} = \\text{Highest derivative order } n; \\quad \\text{Degree} = \\text{Power of } \\frac{d^n y}{dx^n} \\text{ when polynomial in derivatives}",
    "description": "The order is the index of the highest derivative present. The degree is the power of the highest derivative after the equation is cleared of radicals and fractions in derivatives.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Order of highest derivative present",
        "unit": "Positive integer"
      },
      {
        "symbol": "k",
        "meaning": "Degree (power of highest derivative)",
        "unit": "Positive integer or undefined"
      }
    ],
    "validity": [
      "Degree is defined ONLY when the differential equation can be written as a polynomial in all its derivatives."
    ],
    "examApplication": "Tested in tricky equations like \\sin(dy/dx) = x (degree is UNDEFINED) vs dy/dx = \\sin x (degree is 1).",
    "iiserTips": "If derivatives appear inside transcendental functions (sin, cos, e, ln) that cannot be eliminated, degree is UNDEFINED.",
    "commonTrap": "Calling the degree of e^{dy/dx} = x undefined if it can be rewritten as dy/dx = ln x (here degree is 1!).",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 2,
    "category": "General & Particular Solutions",
    "title": "Arbitrary Constants Theorem",
    "latex": "\\text{Number of arbitrary constants in General Solution} = \\text{Order } n; \\quad \\text{In Particular Solution} = 0",
    "description": "Fundamental relationship between the order of a differential equation and the number of independent arbitrary constants in its general solution.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Order of the differential equation",
        "unit": "Count"
      }
    ],
    "validity": [
      "Constants must be algebraically independent (cannot be merged into fewer constants)."
    ],
    "examApplication": "Theoretical multiple-choice questions: \"A 4th order DE general solution contains how many arbitrary constants? Answer: 4. A particular solution contains: 0.\"",
    "iiserTips": "Watch out for reducible constants: y = c1 e^{x + c2} = (c1 e^{c2}) e^x = C e^x contains only ONE essential constant, so order is 1!",
    "commonTrap": "Counting non-independent constants (e.g. y = A sin(x + B) has 2 constants; y = A + B + C has only 1 constant).",
    "crossRefs": [
      "Module 2",
      "Formula 3"
    ],
    "isHighYield": true
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Formation of Differential Equations",
    "title": "Formation by Eliminating Arbitrary Constants",
    "latex": "F(x, y, c_1, c_2, \\dots, c_n) = 0 \\xrightarrow{\\text{Differentiate } n \\text{ times}} \\Phi\\left(x, y, y', y'', \\dots, y^{(n)}\\right) = 0",
    "description": "Forms the differential equation representing a family of curves by differentiating n times and algebraically eliminating all n parameters.",
    "variables": [
      {
        "symbol": "c_1, \\dots, c_n",
        "meaning": "Independent arbitrary constants to be eliminated",
        "unit": "Parameters"
      },
      {
        "symbol": "y^{(k)}",
        "meaning": "kth derivative with respect to x",
        "unit": "Derivatives"
      }
    ],
    "validity": [
      "Number of differentiations must equal the number of independent arbitrary constants."
    ],
    "examApplication": "Forming DE for concentric circles x^2 + y^2 = r^2 -> x + y y' = 0; family of lines y = mx -> y = x y'.",
    "iiserTips": "For family of parabolas y^2 = 4ax: 2y y' = 4a \\implies y^2 = (2y y') x \\implies 2x y' = y.",
    "commonTrap": "Leaving any arbitrary constant c_i in the final differential equation.",
    "crossRefs": [
      "Module 3",
      "Formula 2"
    ],
    "isHighYield": false
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Variable Separable Method & Reductions",
    "title": "Separation of Variables Method",
    "latex": "f(x) \\, dx = g(y) \\, dy \\implies \\int f(x) \\, dx = \\int g(y) \\, dy + C",
    "description": "Integrates first-order differential equations whose variables can be isolated completely on opposite sides of the equality.",
    "variables": [
      {
        "symbol": "f(x)",
        "meaning": "Function of x alone",
        "unit": "Function"
      },
      {
        "symbol": "g(y)",
        "meaning": "Function of y alone",
        "unit": "Function"
      },
      {
        "symbol": "C",
        "meaning": "Constant of integration",
        "unit": "Constant"
      }
    ],
    "validity": [
      "Terms must factor cleanly into f(x) and g(y)."
    ],
    "examApplication": "Primary solution method for basic differential equations in physics and chemistry.",
    "iiserTips": "Add the constant of integration in convenient forms like ln C, C/2, or tan^-1 C to simplify the final algebraic solution.",
    "commonTrap": "Dividing by an expression g(y) that can be zero without recording the singular solution g(y) = 0.",
    "crossRefs": [
      "Module 4",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Variable Separable Method & Reductions",
    "title": "Reducible to Variable Separable (Linear Argument Substitution)",
    "latex": "\\frac{dy}{dx} = f(ax + by + c) \\implies \\text{Substitute } z = ax + by + c, \\quad \\frac{dz}{dx} = a + b \\frac{dy}{dx}",
    "description": "Converts equations where x and y appear only as a linear combination into separable form in variables z and x.",
    "variables": [
      {
        "symbol": "z = ax + by + c",
        "meaning": "New dependent variable",
        "unit": "Linear combination"
      },
      {
        "symbol": "a, b, c",
        "meaning": "Real coefficients",
        "unit": "Constants"
      }
    ],
    "validity": [
      "b \\neq 0."
    ],
    "examApplication": "Solving equations like dy/dx = (x + y)^2, dy/dx = sin(x + y), or dy/dx = (4x + y + 1)^2.",
    "iiserTips": "After substituting, dz/dx = a + b f(z) is immediately separable: dz / [a + b f(z)] = dx.",
    "commonTrap": "Forgetting to substitute back z = ax + by + c in the final integrated expression.",
    "crossRefs": [
      "Module 4",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Homogeneous First Order Differential Equations",
    "title": "Homogeneous Differential Equation & Substitution",
    "latex": "\\frac{dy}{dx} = F\\left(\\frac{y}{x}\\right) \\implies \\text{Substitute } y = v x, \\quad \\frac{dy}{dx} = v + x \\frac{dv}{dx}",
    "description": "Transforms first-order equations where numerator and denominator are homogeneous polynomials of the same degree into separable form in v and x.",
    "variables": [
      {
        "symbol": "v = y/x",
        "meaning": "Ratio substitution variable",
        "unit": "Dimensionless"
      },
      {
        "symbol": "v + x dv/dx",
        "meaning": "Expanded derivative by product rule",
        "unit": "Derivative"
      }
    ],
    "validity": [
      "f(tx, ty) = t^n f(x, y) with equal homogeneity degree n in both numerator and denominator."
    ],
    "examApplication": "Standard IISER IAT problem: solving (x^2 + y^2) dx - 2xy dy = 0.",
    "iiserTips": "If the equation has dx/dy = F(x/y), use substitution x = v y and dx/dy = v + y dv/dy instead!",
    "commonTrap": "Writing dy/dx = v dv/dx instead of the correct product rule expansion v + x dv/dx.",
    "crossRefs": [
      "Module 5",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 6,
    "category": "First Order Linear DEs & Integrating Factors",
    "title": "First-Order Linear Differential Equation in y",
    "latex": "\\frac{dy}{dx} + P(x) y = Q(x) \\implies \\text{IF} = e^{\\int P(x) \\, dx}, \\quad y \\cdot \\text{IF} = \\int Q(x) \\cdot \\text{IF} \\, dx + C",
    "description": "Canonical solution for first-order linear differential equations using an integrating factor (IF) that turns the left side into a total derivative d/dx[y * IF].",
    "variables": [
      {
        "symbol": "P(x)",
        "meaning": "Coefficient of linear term y",
        "unit": "Function of x"
      },
      {
        "symbol": "Q(x)",
        "meaning": "Non-homogeneous source term",
        "unit": "Function of x"
      },
      {
        "symbol": "\\text{IF}",
        "meaning": "Integrating factor e^{\\int P dx}",
        "unit": "Weight function"
      }
    ],
    "validity": [
      "Linear in y and dy/dx; P and Q must be functions of x alone or constants."
    ],
    "examApplication": "Appears in every competitive exam without exception (RC circuits, radioactive decay, chemical mixing).",
    "iiserTips": "Simplify e^{\\ln f(x)} = f(x). For example, e^{\\int (2/x) dx} = e^{2 \\ln x} = e^{\\ln x^2} = x^2 (NOT 2x!).",
    "commonTrap": "Forgetting the sign of P(x): in dy/dx - (2/x)y = x, P(x) = -2/x \\implies IF = e^{-2 \\ln x} = x^{-2} = 1/x^2.",
    "crossRefs": [
      "Module 6",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Linear DEs in x & Bernoulli Equations",
    "title": "First-Order Linear Differential Equation in x",
    "latex": "\\frac{dx}{dy} + P(y) x = Q(y) \\implies \\text{IF} = e^{\\int P(y) \\, dy}, \\quad x \\cdot \\text{IF} = \\int Q(y) \\cdot \\text{IF} \\, dy + C",
    "description": "The dual linear form where x is the dependent variable and y is the independent variable.",
    "variables": [
      {
        "symbol": "P(y), Q(y)",
        "meaning": "Functions of y alone or constants",
        "unit": "Functions of y"
      },
      {
        "symbol": "x",
        "meaning": "Dependent variable appearing linearly",
        "unit": "Variable"
      }
    ],
    "validity": [
      "Linear in x and dx/dy; cannot have powers like x^2 or functions like sin x."
    ],
    "examApplication": "Essential when an equation is non-linear in y but linear in x, such as (x + 2y^3) dy/dx = y.",
    "iiserTips": "Invert dy/dx to dx/dy: (x + 2y^3) / y = dx/dy \\implies dx/dy - (1/y)x = 2y^2, which is immediately linear in x!",
    "commonTrap": "Trying to force an equation into dy/dx + Py = Q when it is only linear in x.",
    "crossRefs": [
      "Module 7",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Linear DEs in x & Bernoulli Equations",
    "title": "Bernoulli's Non-Linear Differential Equation",
    "latex": "\\frac{dy}{dx} + P(x) y = Q(x) y^n \\implies \\text{Divide by } y^n, \\; \\text{Substitute } z = y^{1 - n} \\implies \\frac{dz}{dx} + (1 - n) P(x) z = (1 - n) Q(x)",
    "description": "Reduces non-linear differential equations with power term y^n into a standard first-order linear DE in variable z.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Power of y (n != 0, 1)",
        "unit": "Real exponent"
      },
      {
        "symbol": "z = y^{1 - n}",
        "meaning": "Linearizing substitution variable",
        "unit": "Variable"
      }
    ],
    "validity": [
      "n != 0 (already linear) and n != 1 (separable)."
    ],
    "examApplication": "Advanced differential equations in physics (fluid drag, logistic growth).",
    "iiserTips": "Multiplying through by (1 - n) directly gives the standard linear form with P' = (1 - n)P and Q' = (1 - n)Q.",
    "commonTrap": "Forgetting the multiplier (1 - n) when writing the derivative dz/dx.",
    "crossRefs": [
      "Module 7",
      "Formula 7"
    ],
    "isHighYield": false
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Orthogonal Trajectories & Physical Rates",
    "title": "Orthogonal Trajectories Condition",
    "latex": "\\text{Cartesian: Replace } \\frac{dy}{dx} \\to -\\frac{dx}{dy} \\iff y' \\to -\\frac{1}{y'}; \\quad \\text{Polar: Replace } \\frac{dr}{d\\theta} \\to -r^2 \\frac{d\\theta}{dr}",
    "description": "Determines the family of curves that intersect a given family of curves at right angles (90°) everywhere.",
    "variables": [
      {
        "symbol": "dy/dx",
        "meaning": "Slope of original family",
        "unit": "Slope"
      },
      {
        "symbol": "-dx/dy",
        "meaning": "Perpendicular slope of orthogonal trajectory",
        "unit": "Slope"
      }
    ],
    "validity": [
      "Families of smooth curves in the plane."
    ],
    "examApplication": "Electric field lines are orthogonal trajectories of equipotential curves; streamlines vs velocity potentials.",
    "iiserTips": "For concentric circles x^2 + y^2 = r^2 (DE: x + y y' = 0), orthogonal trajectories satisfy x - y(1/y') = 0 -> y = cx (straight lines!).",
    "commonTrap": "Forgetting to eliminate the parameter of the original family BEFORE replacing dy/dx with -dx/dy.",
    "crossRefs": [
      "Module 8",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Orthogonal Trajectories & Physical Rates",
    "title": "Newton's Law of Cooling",
    "latex": "\\frac{dT}{dt} = -k (T - T_s) \\implies T(t) = T_s + (T_0 - T_s) e^{-k t}",
    "description": "Rate of heat loss of a body is directly proportional to the difference in temperatures between the body and its surroundings.",
    "variables": [
      {
        "symbol": "T(t)",
        "meaning": "Temperature of body at time t",
        "unit": "Kelvin / °C"
      },
      {
        "symbol": "T_s",
        "meaning": "Ambient temperature of surroundings",
        "unit": "Kelvin / °C"
      },
      {
        "symbol": "T_0",
        "meaning": "Initial temperature at t = 0",
        "unit": "Kelvin / °C"
      },
      {
        "symbol": "k",
        "meaning": "Cooling constant",
        "unit": "s^-1"
      }
    ],
    "validity": [
      "Temperature difference (T - Ts) must not be too large (pure conduction/convection)."
    ],
    "examApplication": "Standard differential equation word problems in physics and chemistry.",
    "iiserTips": "The temperature difference decays exponentially: \\Delta T(t) = \\Delta T_0 e^{-kt}.",
    "commonTrap": "Writing T(t) = T0 e^{-kt} without adding ambient temperature Ts.",
    "crossRefs": [
      "Module 8",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Orthogonal Trajectories & Physical Rates",
    "title": "Radioactive Exponential Decay & Half-Life",
    "latex": "\\frac{dN}{dt} = -\\lambda N \\implies N(t) = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}",
    "description": "First-order differential equation describing nuclear decay, chemical reaction kinetics, and capacitor discharge.",
    "variables": [
      {
        "symbol": "N(t)",
        "meaning": "Number of active nuclei at time t",
        "unit": "Count"
      },
      {
        "symbol": "N_0",
        "meaning": "Initial quantity at t = 0",
        "unit": "Count"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Decay constant",
        "unit": "s^-1"
      },
      {
        "symbol": "t_{1/2}",
        "meaning": "Half-life period",
        "unit": "Seconds"
      }
    ],
    "validity": [
      "Large statistical ensembles of decaying particles."
    ],
    "examApplication": "Direct crossover between IISER IAT Physics (Modern Physics) and Mathematics.",
    "iiserTips": "Fraction remaining after n half-lives: N / N0 = (1/2)^n = (1/2)^{t / t_{1/2}}.",
    "commonTrap": "Confusing decay constant λ with half-life t_1/2: t_1/2 = 0.693 / λ.",
    "crossRefs": [
      "Module 8",
      "Formula 11"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Order and Degree",
    "severity": "critical",
    "title": "Determining Degree in Non-Polynomial Equations",
    "description": "Assigning a degree of 1 to equations containing sin(dy/dx) or e^{dy/dx}.",
    "wrongAssumption": "Degree of \\sin(dy/dx) = x is 1.",
    "correctRule": "If the derivative cannot be freed from transcendental functions, the degree is strictly UNDEFINED.",
    "trapScenario": "IISER IAT questions asking for the sum of order and degree: if degree is undefined, the sum cannot be computed."
  },
  {
    "id": "trap-02",
    "category": "Integrating Factor Sign",
    "severity": "critical",
    "title": "Missing Negative Sign in Integrating Factor",
    "description": "Dropping the minus sign in P(x) when writing IF = e^{\\int P dx}.",
    "wrongAssumption": "For dy/dx - (2/x)y = x^3, IF = e^{\\int (2/x)dx} = x^2.",
    "correctRule": "P(x) = -2/x \\implies \\int P dx = -2 \\ln x = \\ln(x^{-2}) \\implies IF = 1/x^2 (NOT x^2!).",
    "trapScenario": "Using x^2 instead of 1/x^2 completely inverts the final solution."
  },
  {
    "id": "trap-03",
    "category": "Linear in x vs Linear in y",
    "severity": "high",
    "title": "Failing to Invert dy/dx to dx/dy",
    "description": "Attempting to solve an equation that is non-linear in y as a linear DE in y.",
    "wrongAssumption": "(x + y^2) dy/dx = y is non-linear and unsolvable by linear methods.",
    "correctRule": "Invert: dx/dy = (x + y^2)/y = (1/y)x + y \\implies dx/dy - (1/y)x = y. This is LINEAR IN x!",
    "trapScenario": "Students spend 10 minutes trying substitution instead of flipping to dx/dy."
  },
  {
    "id": "trap-04",
    "category": "Arbitrary Constants Independence",
    "severity": "high",
    "title": "Counting Dependent Arbitrary Constants",
    "description": "Assuming a solution with 3 named letters has order 3.",
    "wrongAssumption": "y = c_1 e^{x + c_2} + c_3 has 3 arbitrary constants, so order is 3.",
    "correctRule": "y = (c_1 e^{c_2}) e^x + c_3 = A e^x + B has only TWO independent arbitrary constants, so order is 2!",
    "trapScenario": "Questions asking for the order of the DE whose general solution is y = c1 cos(x + c2) + c3 sin(x + c4)."
  },
  {
    "id": "trap-05",
    "category": "Homogeneous Substitution Derivative",
    "severity": "medium",
    "title": "Forgetting Product Rule in Homogeneous Substitution",
    "description": "Replacing dy/dx with v dv/dx instead of v + x dv/dx.",
    "wrongAssumption": "y = v x \\implies dy/dx = v dv/dx.",
    "correctRule": "By product rule: d/dx[v x] = v(1) + x(dv/dx) = v + x dv/dx.",
    "trapScenario": "Leads to nonsensical differential equations that cannot be separated."
  },
  {
    "id": "trap-06",
    "category": "Orthogonal Trajectory Parameter",
    "severity": "high",
    "title": "Replacing Derivative Before Eliminating Curve Parameter",
    "description": "Replacing dy/dx with -dx/dy while the parameter of the original family is still present.",
    "wrongAssumption": "y^2 = 4ax \\implies 2y(-dx/dy) = 4a.",
    "correctRule": "First ELIMINATE the parameter: 4a = y^2/x \\implies 2y y' = y^2/x. THEN replace y' with -1/y'.",
    "trapScenario": "Leaving parameter a in the orthogonal trajectory DE makes it impossible to integrate."
  },
  {
    "id": "trap-07",
    "category": "Constant of Integration in Linear DE",
    "severity": "medium",
    "title": "Adding + C Outside the Integrating Factor Division",
    "description": "Writing y = \\int Q(IF) dx / IF + C instead of y = [\\int Q(IF) dx + C] / IF.",
    "wrongAssumption": "y = \\frac{1}{\\text{IF}} \\int Q \\cdot \\text{IF} \\, dx + C.",
    "correctRule": "The constant C is INSIDE the bracket: y = \\frac{\\int Q \\cdot \\text{IF} \\, dx + C}{\\text{IF}} = \\frac{1}{\\text{IF}} \\int Q \\cdot \\text{IF} \\, dx + \\frac{C}{\\text{IF}}.",
    "trapScenario": "C must also be divided by IF; missing the 1/IF factor on C invalidates boundary value problems."
  },
  {
    "id": "trap-08",
    "category": "Degree After Rationalization",
    "severity": "medium",
    "title": "Finding Degree Before Clearing Fractional Exponents",
    "description": "Reading degree directly from an equation with rational powers on derivatives.",
    "wrongAssumption": "Degree of y'' = (1 + y'^2)^{1/3} is 1.",
    "correctRule": "Cube both sides to clear the radical: (y'')^3 = 1 + y'^2 \\implies Order = 2, Degree = 3.",
    "trapScenario": "Reporting degree as 1 instead of 3."
  },
  {
    "id": "trap-09",
    "category": "Newton's Law of Cooling",
    "severity": "medium",
    "title": "Omitting Ambient Temperature in Cooling Formula",
    "description": "Setting T(t) = T0 e^{-kt} without adding ambient temperature Ts.",
    "wrongAssumption": "Temperature decays to 0: T(t) = T0 e^{-kt}.",
    "correctRule": "Temperature decays to AMBIENT: T(t) = Ts + (T0 - Ts)e^{-kt}.",
    "trapScenario": "Object in a 20°C room cooled from 80°C does not approach 0°C; it approaches 20°C."
  },
  {
    "id": "trap-10",
    "category": "Separable Variable Division by Zero",
    "severity": "medium",
    "title": "Losing Singular Solutions During Variable Separation",
    "description": "Dividing by (y - 1) without checking if y = 1 is a solution.",
    "wrongAssumption": "dy/dx = y - 1 has only solutions of the form y = 1 + C e^x.",
    "correctRule": "y = 1 is an equilibrium singular solution corresponding to C = 0.",
    "trapScenario": "Initial condition y(0) = 1 gives constant solution y(t) = 1 for all t."
  },
  {
    "id": "trap-11",
    "category": "Logarithmic Base in IF",
    "severity": "medium",
    "title": "Evaluating e^{k ln x} as kx Instead of x^k",
    "description": "Writing e^{3 ln x} = 3x.",
    "wrongAssumption": "e^{3 \\ln x} = 3x.",
    "correctRule": "e^{3 \\ln x} = e^{\\ln(x^3)} = x^3. The coefficient becomes an EXPONENT.",
    "trapScenario": "Integrating factor is off by a power of x."
  },
  {
    "id": "trap-12",
    "category": "Particular Solution Constants",
    "severity": "medium",
    "title": "Believing Particular Solutions Contain Constants",
    "description": "Leaving an arbitrary constant in a particular solution answer.",
    "wrongAssumption": "Particular solution can contain an unknown constant C.",
    "correctRule": "A particular solution satisfies specific initial/boundary conditions and contains ZERO arbitrary constants.",
    "trapScenario": "Multiple choice options: only options without C can be particular solutions."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "First-Order Linear DE Solution with Integrating Factor",
    "module": "Linear DEs & IF",
    "given": "\\frac{dy}{dx} + \\frac{2}{x} y = x^2 \\; (x > 0), \\quad y(1) = 1",
    "formula": "P(x) = 2/x \\implies \\text{IF} = e^{\\int (2/x)dx} = x^2",
    "calculation": "y \\cdot x^2 = \\int x^2 \\cdot x^2 dx = \\int x^4 dx = \\frac{x^5}{5} + C -> y = \\frac{x^3}{5} + \\frac{C}{x^2}; y(1) = 1/5 + C = 1 -> C = 4/5 -> y = \\frac{x^3}{5} + \\frac{4}{5x^2}",
    "result": "y = \\frac{x^3}{5} + \\frac{4}{5x^2}",
    "unit": "Particular Solution",
    "keyTakeaway": "Integrating factor x^2 turns equation into easily integrated form x^5/5 + C."
  },
  {
    "id": "test-02",
    "title": "Homogeneous Differential Equation Solution",
    "module": "Homogeneous DEs",
    "given": "(x^2 + y^2) dx - 2xy dy = 0",
    "formula": "\\frac{dy}{dx} = \\frac{x^2 + y^2}{2xy} = \\frac{1 + v^2}{2v}",
    "calculation": "v + x \\frac{dv}{dx} = \\frac{1 + v^2}{2v} -> x \\frac{dv}{dx} = \\frac{1 - v^2}{2v} -> \\int \\frac{2v}{1 - v^2} dv = \\int \\frac{dx}{x} -> -\\ln|1 - v^2| = \\ln|x| + \\ln C -> \\ln|x(1 - v^2)| = \\ln(1/C) -> x(1 - y^2/x^2) = K -> x^2 - y^2 = K x",
    "result": "x^2 - y^2 = K x",
    "unit": "Family of Circles",
    "keyTakeaway": "Substitution y = vx separates variables cleanly into logarithms."
  },
  {
    "id": "test-03",
    "title": "Variable Separable Exponential Solution",
    "module": "Variable Separable",
    "given": "\\frac{dy}{dx} = e^{x - y} + x^2 e^{-y}",
    "formula": "\\frac{dy}{dx} = e^{-y}(e^x + x^2) \\implies e^y dy = (e^x + x^2) dx",
    "calculation": "\\int e^y dy = \\int (e^x + x^2) dx -> e^y = e^x + \\frac{x^3}{3} + C -> y = \\ln\\left(e^x + \\frac{x^3}{3} + C\\right)",
    "result": "y = \\ln(e^x + x^3/3 + C)",
    "unit": "General Solution",
    "keyTakeaway": "Factoring e^{-y} separates x and y completely."
  },
  {
    "id": "test-04",
    "title": "Order and Degree from Radical Equation",
    "module": "Order & Degree",
    "given": "\\left[ 1 + \\left(\\frac{dy}{dx}\\right)^2 \\right]^{3/2} = 5 \\frac{d^2y}{dx^2}",
    "formula": "\\text{Square both sides: } \\left[ 1 + (y')^2 \\right]^3 = 25 (y'')^2",
    "calculation": "Highest derivative is d^2y/dx^2 -> Order = 2; After clearing square root, power of d^2y/dx^2 is 2 -> Degree = 2",
    "result": "\\text{Order} = 2, \\; \\text{Degree} = 2",
    "unit": "Classification",
    "keyTakeaway": "Squaring clears the fractional exponent 3/2, revealing degree 2."
  },
  {
    "id": "test-05",
    "title": "Linear in x Differential Equation Solution",
    "module": "Linear in x & Bernoulli",
    "given": "(x + 2y^3) \\frac{dy}{dx} = y",
    "formula": "\\frac{dx}{dy} - \\frac{1}{y} x = 2y^2 \\implies \\text{IF} = e^{-\\int (1/y)dy} = \\frac{1}{y}",
    "calculation": "x \\cdot (1/y) = \\int 2y^2 (1/y) dy = \\int 2y dy = y^2 + C -> x = y^3 + C y",
    "result": "x = y^3 + C y",
    "unit": "General Solution",
    "keyTakeaway": "Inverting dy/dx to dx/dy linearizes the equation in variable x."
  },
  {
    "id": "test-06",
    "title": "Newton's Law of Cooling Benchmark",
    "module": "Trajectories & Physics",
    "given": "Body cools from 80°C to 60°C in 20 min in room at 20°C; find temp after next 20 min",
    "formula": "T(t) - T_s = (T_0 - T_s) e^{-kt}",
    "calculation": "\\Delta T_0 = 80 - 20 = 60^\\circ; \\Delta T(20) = 60 - 20 = 40^\\circ -> e^{-20k} = 40/60 = 2/3; After next 20 min (t = 40): \\Delta T(40) = 60 (e^{-20k})^2 = 60(2/3)^2 = 60(4/9) = 80/3 \\approx 26.67^\\circ -> T(40) = 20 + 26.67 = 46.67^\\circ\\text{C}",
    "result": "46.67^\\circ\\text{C}",
    "unit": "Temperature (°C)",
    "keyTakeaway": "Temperature difference decays by factor of 2/3 every 20 minutes."
  },
  {
    "id": "test-07",
    "title": "Orthogonal Trajectories of Parabolas",
    "module": "Trajectories & Physics",
    "given": "y^2 = 4 a x",
    "formula": "\\text{Original DE: } 2x y' = y; \\text{ Replace } y' \\to -1/y'",
    "calculation": "2x (-1/y') = y -> -2x dx = y dy -> \\int y dy = -2 \\int x dx -> y^2/2 = -x^2 + C -> 2x^2 + y^2 = 2C",
    "result": "2x^2 + y^2 = K \\text{ (Family of Ellipses)}",
    "unit": "Orthogonal Family",
    "keyTakeaway": "The orthogonal trajectories of the family of parabolas y^2 = 4ax are confocal ellipses 2x^2 + y^2 = K."
  },
  {
    "id": "test-08",
    "title": "Formation of Differential Equation of Circles",
    "module": "Formation of DEs",
    "given": "x^2 + y^2 = 2 a x \\text{ (Circles touching Y-axis at origin)}",
    "formula": "2a = \\frac{x^2 + y^2}{x}",
    "calculation": "Differentiate: 2x + 2y y' = 2a = \\frac{x^2 + y^2}{x} -> 2x^2 + 2xy y' = x^2 + y^2 -> 2xy y' = y^2 - x^2 -> \\frac{dy}{dx} = \\frac{y^2 - x^2}{2xy}",
    "result": "2xy \\frac{dy}{dx} = y^2 - x^2",
    "unit": "First-Order DE",
    "keyTakeaway": "Eliminating the center parameter a yields a homogeneous first-order DE."
  },
  {
    "id": "test-09",
    "title": "Reducible to Separable Linear Substitution",
    "module": "Variable Separable",
    "given": "\\frac{dy}{dx} = (x + y + 1)^2",
    "formula": "z = x + y + 1 \\implies \\frac{dz}{dx} = 1 + \\frac{dy}{dx} = 1 + z^2",
    "calculation": "\\frac{dz}{1 + z^2} = dx -> \\tan^{-1} z = x + C -> z = \\tan(x + C) -> x + y + 1 = \\tan(x + C) -> y = \\tan(x + C) - x - 1",
    "result": "y = \\tan(x + C) - x - 1",
    "unit": "General Solution",
    "keyTakeaway": "Substitution z = x + y + 1 reduces the problem to an arctangent integral."
  },
  {
    "id": "test-10",
    "title": "Radioactive Half-Life and Decay Constant",
    "module": "Trajectories & Physics",
    "given": "Half-life t_{1/2} = 10 \\text{ days}; find fraction remaining after 30 days",
    "formula": "N / N_0 = (1/2)^{t / t_{1/2}}",
    "calculation": "Number of half-lives n = 30 / 10 = 3 -> N / N_0 = (1/2)^3 = 1/8 = 12.5\\%",
    "result": "1/8 = 12.5\\%",
    "unit": "Remaining Fraction",
    "keyTakeaway": "Exactly 1/8th of the original radioactive substance remains after 3 half-lives."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: First-Order Differential Equations Strategy Matrix",
    "subtitle": "Decision flowchart for identifying and applying the optimal solution technique",
    "headers": [
      "DE Form / Pattern",
      "Identification Diagnostic",
      "Standard Method / Substitution",
      "Transformed Equation"
    ],
    "rows": [
      [
        "Variable Separable",
        "Factors cleanly as f(x)g(y)",
        "Separate: g(y) dy = f(x) dx",
        "\\int g(y) dy = \\int f(x) dx + C"
      ],
      [
        "Reducible to Separable",
        "dy/dx = f(ax + by + c)",
        "Substitute z = ax + by + c",
        "\\frac{dz}{a + b f(z)} = dx"
      ],
      [
        "Homogeneous",
        "dy/dx = F(y/x)",
        "Substitute y = v x \\implies y' = v + x v'",
        "\\frac{dv}{F(v) - v} = \\frac{dx}{x}"
      ],
      [
        "Linear in y",
        "dy/dx + P(x)y = Q(x)",
        "Integrating Factor IF = e^{\\int P dx}",
        "y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF} \\, dx + C"
      ],
      [
        "Linear in x",
        "dx/dy + P(y)x = Q(y)",
        "Integrating Factor IF = e^{\\int P dy}",
        "x \\cdot \\text{IF} = \\int Q \\cdot \\text{IF} \\, dy + C"
      ],
      [
        "Bernoulli Form",
        "dy/dx + P(x)y = Q(x)y^n",
        "Substitute z = y^{1 - n}",
        "\\frac{dz}{dx} + (1-n)P z = (1-n)Q"
      ]
    ],
    "keyTakeaway": "Always check in order: (1) Is it separable? (2) Is it linear in y? (3) Is it linear in x? (4) Is it homogeneous?"
  },
  {
    "id": "t02",
    "title": "T02: Order and Degree Classification Master Table",
    "subtitle": "Order, degree, and polynomiality criteria across representative differential equations",
    "headers": [
      "Differential Equation",
      "Highest Derivative",
      "Order",
      "Degree",
      "Reason / Constraint"
    ],
    "rows": [
      [
        "\\frac{dy}{dx} = \\sin x",
        "dy/dx",
        "1",
        "1",
        "Polynomial in dy/dx of power 1"
      ],
      [
        "\\sin\\left(\\frac{dy}{dx}\\right) = x",
        "dy/dx",
        "1",
        "Undefined",
        "Derivative inside sine cannot be eliminated as polynomial"
      ],
      [
        "\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^4 = 0",
        "d^2y/dx^2",
        "2",
        "3",
        "Power of highest derivative (d^2y/dx^2) is 3"
      ],
      [
        "y = x \\frac{dy}{dx} + \\sqrt{1 + (dy/dx)^2}",
        "dy/dx",
        "1",
        "2",
        "Squaring to remove radical yields degree 2"
      ],
      [
        "e^{d^2y/dx^2} = x",
        "d^2y/dx^2",
        "2",
        "1",
        "Equivalent to d^2y/dx^2 = \\ln x, polynomial in derivative!"
      ],
      [
        "\\frac{d^3y}{dx^3} + y = 0",
        "d^3y/dx^3",
        "3",
        "1",
        "Linear third-order equation"
      ]
    ],
    "keyTakeaway": "Degree is determined strictly after clearing all radicals and fractions from the derivatives."
  },
  {
    "id": "t03",
    "title": "T03: Integrating Factor Expressions for Common Linear Forms",
    "subtitle": "Closed algebraic integrating factors for frequent coefficient functions P(x)",
    "headers": [
      "Coefficient P(x)",
      "Integral \\int P(x) dx",
      "Integrating Factor IF = e^{\\int P dx}",
      "Simplified Factor"
    ],
    "rows": [
      [
        "k \\; (\\text{Constant})",
        "k x",
        "e^{kx}",
        "e^{kx}"
      ],
      [
        "\\frac{1}{x}",
        "\\ln x",
        "e^{\\ln x}",
        "x"
      ],
      [
        "\\frac{n}{x}",
        "n \\ln x = \\ln x^n",
        "e^{\\ln x^n}",
        "x^n"
      ],
      [
        "-\\frac{1}{x}",
        "-\\ln x = \\ln(1/x)",
        "e^{\\ln(1/x)}",
        "\\frac{1}{x}"
      ],
      [
        "\\tan x",
        "\\ln|\\sec x|",
        "e^{\\ln|\\sec x|}",
        "\\sec x"
      ],
      [
        "\\cot x",
        "\\ln|\\sin x|",
        "e^{\\ln|\\sin x|}",
        "\\sin x"
      ],
      [
        "2x",
        "x^2",
        "e^{x^2}",
        "e^{x^2}"
      ]
    ],
    "keyTakeaway": "Always use the logarithmic exponential cancellation law e^{\\ln f(x)} = f(x) to simplify the integrating factor before integrating Q * IF."
  },
  {
    "id": "t04",
    "title": "T04: Standard Family of Curves and Their Differential Equations",
    "subtitle": "Elimination of geometric parameters across classical geometric curves",
    "headers": [
      "Family of Curves",
      "Equation with Parameters",
      "Arbitrary Constants",
      "Resulting Differential Equation"
    ],
    "rows": [
      [
        "Lines through Origin",
        "y = m x",
        "1 (m)",
        "y - x \\frac{dy}{dx} = 0"
      ],
      [
        "Concentric Circles at Origin",
        "x^2 + y^2 = r^2",
        "1 (r)",
        "x + y \\frac{dy}{dx} = 0"
      ],
      [
        "Parabolas with Vertex at Origin",
        "y^2 = 4 a x",
        "1 (a)",
        "2x \\frac{dy}{dx} - y = 0"
      ],
      [
        "Circles Touching Y-Axis at Origin",
        "(x - a)^2 + y^2 = a^2",
        "1 (a)",
        "2xy \\frac{dy}{dx} = y^2 - x^2"
      ],
      [
        "All Circles in a Plane",
        "(x - h)^2 + (y - k)^2 = r^2",
        "3 (h, k, r)",
        "Order 3 non-linear DE"
      ],
      [
        "All Straight Lines in a Plane",
        "y = m x + c",
        "2 (m, c)",
        "\\frac{d^2y}{dx^2} = 0"
      ]
    ],
    "keyTakeaway": "The order of the differential equation equals the exact number of independent arbitrary geometric parameters."
  },
  {
    "id": "t05",
    "title": "T05: Physical Rate Laws as Differential Equations",
    "subtitle": "Classical physical dynamics mapped into first-order differential equations",
    "headers": [
      "Physical Law",
      "Differential Equation",
      "Variables & Constants",
      "Integrated Analytical Solution"
    ],
    "rows": [
      [
        "Newton's Cooling",
        "\\frac{dT}{dt} = -k(T - T_s)",
        "T = \\text{Temp}, T_s = \\text{Ambient}",
        "T(t) = T_s + (T_0 - T_s)e^{-kt}"
      ],
      [
        "Radioactive Decay",
        "\\frac{dN}{dt} = -\\lambda N",
        "N = \\text{Nuclei}, \\lambda = \\text{Decay constant}",
        "N(t) = N_0 e^{-\\lambda t}"
      ],
      [
        "RC Circuit Discharge",
        "R \\frac{dq}{dt} + \\frac{q}{C} = 0",
        "q = \\text{Charge}, \\tau = RC",
        "q(t) = Q_0 e^{-t / RC}"
      ],
      [
        "LR Circuit Current Rise",
        "L \\frac{di}{dt} + R i = V_0",
        "i = \\text{Current}, \\tau = L/R",
        "i(t) = \\frac{V_0}{R}(1 - e^{-Rt/L})"
      ],
      [
        "Chemical 1st Order Kinetics",
        "\\frac{d[A]}{dt} = -k [A]",
        "[A] = \\text{Concentration}",
        "[A](t) = [A]_0 e^{-kt}"
      ]
    ],
    "keyTakeaway": "All relaxation and decay processes in physics share the identical mathematical structure dy/dt = -ky."
  },
  {
    "id": "t06",
    "title": "T06: Common Algebraic Reductions & Inspection Differentials",
    "subtitle": "Exact differentials for instantaneous integration by inspection",
    "headers": [
      "Differential Expression",
      "Exact Total Derivative",
      "Integrated Term",
      "Example Usage"
    ],
    "rows": [
      [
        "x dy + y dx",
        "d(x y)",
        "x y",
        "x dy + y dx = 0 \\implies x y = C"
      ],
      [
        "\\frac{x dy - y dx}{x^2}",
        "d\\left(\\frac{y}{x}\\right)",
        "\\frac{y}{x}",
        "x dy - y dx = x^2 dx \\implies y/x = x + C"
      ],
      [
        "\\frac{y dx - x dy}{y^2}",
        "d\\left(\\frac{x}{y}\\right)",
        "\\frac{x}{y}",
        "y dx - x dy = y^2 dy \\implies x/y = y + C"
      ],
      [
        "\\frac{x dy - y dx}{x y}",
        "d\\left(\\ln\\left|\\frac{y}{x}\\right|\\right)",
        "\\ln|y/x|",
        "Useful in homogeneous reductions"
      ],
      [
        "\\frac{x dx + y dy}{x^2 + y^2}",
        "\\frac{1}{2} d\\left(\\ln(x^2 + y^2)\\right)",
        "\\frac{1}{2} \\ln(x^2 + y^2)",
        "Polar radius reduction r dr = x dx + y dy"
      ],
      [
        "\\frac{x dy - y dx}{x^2 + y^2}",
        "d\\left(\\tan^{-1}\\left(\\frac{y}{x}\\right)\\right)",
        "\\tan^{-1}(y/x)",
        "Polar angle reduction d\\theta"
      ]
    ],
    "keyTakeaway": "Recognizing exact differentials avoids tedious substitution steps."
  }
];

export const SEARCH_CHIPS: string[] = [
  "order of differential equation highest derivative order",
  "degree of differential equation power of highest derivative",
  "degree undefined when non-polynomial in derivatives e.g. sin(dy/dx)",
  "general solution contains arbitrary constants equal to order",
  "particular solution obtained by assigning specific values to constants",
  "formation of differential equation eliminate n arbitrary constants",
  "variable separable form f(x) dx = g(y) dy integration",
  "reducible to variable separable substitution z = ax + by + c",
  "homogeneous differential equation f(tx, ty) = t^n f(x, y)",
  "homogeneous first order dy/dx = F(y/x) substitution y = v x",
  "homogeneous x over y dx/dy = F(x/y) substitution x = v y",
  "reducible to homogeneous form translation of origin",
  "first order linear differential equation dy/dx + P(x) y = Q(x)",
  "integrating factor IF = e^(int P(x) dx)",
  "linear DE general solution y (IF) = int Q(x) (IF) dx + C",
  "linear DE in x dx/dy + P'(y) x = Q'(y)",
  "linear DE in x integrating factor IF = e^(int P'(y) dy)",
  "Bernoulli differential equation dy/dx + P y = Q y^n substitution",
  "exact differential equation M dx + N dy = 0 condition dM/dy = dN/dx",
  "orthogonal trajectories replacement of dy/dx by -dx/dy",
  "Newton law of cooling dT/dt = -k(T - T_env)",
  "exponential growth and decay dN/dt = k N",
  "half life formula t_half = ln 2 / k in decay processes",
  "family of concentric circles x^2 + y^2 = r^2 DE x + y dy/dx = 0",
  "family of parabolas y^2 = 4ax DE 2x dy/dx = y",
  "boundary value problem and initial value problem IVP",
  "singular solutions envelope of family of curves",
  "Clairaut differential equation y = x p + f(p) where p = dy/dx",
  "integrating factor by inspection x dy - y dx d(y/x)",
  "existence and uniqueness Picard Lindelof theorem"
];
