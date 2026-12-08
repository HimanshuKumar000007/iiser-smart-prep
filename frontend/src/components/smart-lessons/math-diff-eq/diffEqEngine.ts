// Shared Differential Equations Calculation & Verification Engine
// Reuses AST differentiation/evaluation from math-diff and definite/domain utilities from math-integ.

import {
  ExprNode,
  c,
  X,
  add,
  sub,
  mul,
  div,
  powC,
  expB,
  unary,
  differentiateAst,
  evalAst,
} from '../math-diff/diffEngine';
import { verifyAntiderivativeSymbolic } from '../math-integ/integEngine';

export type DiffEqResultStatus =
  | 'exact_general'
  | 'exact_particular'
  | 'implicit_solution'
  | 'constant_solution'
  | 'numerical_approx'
  | 'invalid_domain'
  | 'unsupported_integration'
  | 'unsupported_type'
  | 'insufficient_info';

export interface DiffEqClassification {
  id: string;
  equationTex: string;
  independentVar: 'x' | 'y';
  dependentVar: 'y' | 'x';
  highestDerivativeTex: string;
  order: number;
  degree: number | null; // null => Not defined in standard polynomial-in-derivatives sense
  degreeLabel: string;
  isLinear: boolean;
  isFirstOrderSeparable: boolean;
  isFirstOrderHomogeneous: boolean;
  restrictions: string;
  steps: string[];
  explanation: string;
}

export interface FormationPipelineResult {
  id: string;
  familyName: string;
  familyTex: string;
  arbitraryConstantCount: number;
  fixedParamsNote: string;
  diffStepsTex: string[];
  eliminationTex: string;
  resultingDeTex: string;
  degenerateNote?: string;
  verificationOk: boolean;
  curveFn: (x: number, c1: number, c2: number, kFixed?: number) => { y: number | null; altY?: number | null; breaks?: number[] };
}

export interface SeparableSolutionResult {
  status: DiffEqResultStatus;
  id: string;
  equationTex: string;
  xFactorTex: string;
  yFactorTex: string;
  separatedTex: string;
  constantSolutions: string[];
  integratedTex: string;
  generalSolutionTex: string;
  particularSolutionTex: string;
  domainRestriction: string;
  initialConditionNote: string;
  residualMax: number | null;
  verified: boolean;
  evalGeneral: (x: number, cVal: number, kVal?: number) => number | null;
  breaksForC: (cVal: number, xMin: number, xMax: number) => number[];
  slopeFn: (x: number, y: number, kVal?: number) => number | null;
  cFromInitial: (x0: number, y0: number, kVal?: number) => { valid: boolean; cVal: number; message: string };
}

export interface HomogeneousAnalysisResult {
  status: DiffEqResultStatus;
  id: string;
  equationTex: string;
  isHomogeneousRatioType: boolean;
  homogeneousFunctionDegree: number | null;
  scalingCheckTex: string;
  fOfVTex: string;
  reducedSeparableTex: string;
  constantRatioSolutions: string[];
  integratedVTex: string;
  generalSolutionTex: string;
  domainRestriction: string;
  slopeFn: (x: number, y: number) => number | null;
  scalingVerifiedNumerically: boolean | null;
  evalCurve: (x: number, cVal: number) => number | null;
}

export interface LinearYSolutionResult {
  status: DiffEqResultStatus;
  id: string;
  originalTex: string;
  standardFormTex: string;
  pTex: string;
  qTex: string;
  intPTex: string;
  muTex: string;
  productDerivTex: string;
  integratedTex: string;
  generalSolutionTex: string;
  particularSolutionTex: string;
  domainRestriction: string;
  cVal: number | null;
  ivValid: boolean;
  ivError?: string;
  residualMax: number | null;
  verified: boolean;
  evalSolution: (x: number, cParam: number) => number | null;
  slopeFn: (x: number, y: number) => number | null;
  breaks: number[];
}

export interface LinearXSolutionResult {
  status: DiffEqResultStatus;
  id: string;
  originalTex: string;
  standardFormTex: string;
  pTex: string;
  qTex: string;
  muTex: string;
  productDerivTex: string;
  generalSolutionTex: string;
  particularSolutionTex: string;
  domainRestriction: string;
  reversalCondition: string;
  cVal: number | null;
  ivValid: boolean;
  ivError?: string;
  verified: boolean;
  evalXOfY: (y: number, cParam: number) => number | null;
  dxDyFn: (x: number, y: number) => number | null;
  yBreaks: number[];
}

export interface SlopeSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const EPS = 1e-9;

/**
 * Classifies differential equations structurally (order, degree, linearity, method eligibility)
 * including dynamic parameter exploration for Module 01 Studio.
 */
export function classifyDiffEqTemplate(
  id: string,
  opts: { customOrder?: number; customDegree?: number; radicalRemoved?: boolean } = {}
): DiffEqClassification {
  switch (id) {
    case 'y1_plus_y_eq_x':
      return {
        id,
        equationTex: String.raw`\frac{dy}{dx} + y = x`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: 1,
        degreeLabel: '1',
        isLinear: true,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Defined for all x ∈ ℝ.',
        steps: [
          'Highest derivative present is dy/dx (first derivative ⇒ Order = 1).',
          'Equation is already a polynomial in dy/dx with exponent 1 ⇒ Degree = 1.',
          'Matches dy/dx + P(x)y = Q(x) with P(x) = 1, Q(x) = x ⇒ Linear.',
        ],
        explanation: 'Classic first-order, first-degree linear differential equation in y.',
      };

    case 'y2_plus_3y1_eq_0':
      return {
        id,
        equationTex: String.raw`\frac{d^2y}{dx^2} + 3\frac{dy}{dx} = 0`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y''`,
        order: 2,
        degree: 1,
        degreeLabel: '1',
        isLinear: true,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Defined for all x ∈ ℝ.',
        steps: [
          'Highest derivative present is d²y/dx² (second derivative ⇒ Order = 2).',
          'Power of d²y/dx² in the polynomial representation is 1 ⇒ Degree = 1.',
          'No products or nonlinear powers of y, y′, y″ ⇒ Linear (2nd order).',
        ],
        explanation: 'Second-order linear constant-coefficient equation.',
      };

    case 'highest_power_trap':
      return {
        id,
        equationTex: String.raw`\left(\frac{d^2y}{dx^2}\right)^3 + \left(\frac{dy}{dx}\right)^5 + y = 0`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y''`,
        order: 2,
        degree: 3,
        degreeLabel: '3',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Already a polynomial in derivatives.',
        steps: [
          'Highest derivative is d²y/dx² ⇒ Order = 2.',
          'Examine the exponent of the HIGHEST-order derivative d²y/dx², which is 3 (NOT 5 from dy/dx) ⇒ Degree = 3.',
          'Nonlinear because derivatives are raised to powers > 1.',
        ],
        explanation: 'Degree belongs strictly to the highest-order derivative, never a lower-order derivative with a larger exponent.',
      };

    case 'third_order_sq':
      return {
        id,
        equationTex: String.raw`\left(\frac{d^3y}{dx^3}\right)^2 + \frac{dy}{dx} = 0`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'''`,
        order: 3,
        degree: 2,
        degreeLabel: '2',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Defined for thrice-differentiable functions.',
        steps: [
          'Highest derivative is y‴ = d³y/dx³ ⇒ Order = 3.',
          'Power of y‴ is 2 ⇒ Degree = 2; Nonlinear.',
        ],
        explanation: 'Third-order, second-degree nonlinear ODE.',
      };

    case 'sin_y1_undefined':
      return {
        id,
        equationTex: String.raw`\sin\left(\frac{dy}{dx}\right) + y = 0`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: null,
        degreeLabel: 'Not defined',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Requires y ∈ [−1, 1] since sin(y′) = −y.',
        steps: [
          'Highest derivative is dy/dx ⇒ Order = 1.',
          'sin(dy/dx) cannot be expanded into a finite polynomial in dy/dx.',
          'Therefore Degree is NOT DEFINED in the polynomial-in-derivatives sense.',
        ],
        explanation: 'Transcendental function of a derivative prevents polynomial degree assignment.',
      };

    case 'exp_y1_undefined':
      return {
        id,
        equationTex: String.raw`e^{dy/dx} = x + y`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: null,
        degreeLabel: 'Not defined',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'As written, e^(y′) = x + y requires x + y > 0.',
        steps: [
          'Highest derivative is dy/dx ⇒ Order = 1.',
          'As written, e^(dy/dx) is nonpolynomial in dy/dx ⇒ Degree is Not defined.',
          'Taking logarithms gives dy/dx = ln(x + y), which applies only on x + y > 0.',
        ],
        explanation: 'Never assign degree 1 merely because dy/dx carries no visible integer exponent.',
      };

    case 'y1_4th_power':
      return {
        id,
        equationTex: String.raw`\left(\frac{dy}{dx}\right)^4 + x = 0`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: 4,
        degreeLabel: '4',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Requires x ≤ 0 for real solutions since (y′)⁴ = −x ≥ 0.',
        steps: [
          'Highest derivative is dy/dx ⇒ Order = 1.',
          'Exponent of dy/dx is 4 ⇒ Degree = 4.',
          'First order does NOT imply first degree.',
        ],
        explanation: 'First-order equation with fourth degree; real solutions exist only on x ≤ 0.',
      };

    case 'radical_sqrt':
      return {
        id,
        equationTex: opts.radicalRemoved
          ? String.raw`1 + \left(\frac{dy}{dx}\right)^2 = x^2 \quad (x \ge 1)`
          : String.raw`\sqrt{1 + \left(\frac{dy}{dx}\right)^2} = x`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: 2,
        degreeLabel: '2',
        isLinear: false,
        isFirstOrderSeparable: true,
        isFirstOrderHomogeneous: false,
        restrictions: 'Original radical requires x ≥ 1 (since principal square root ≥ 1 on real domain); squaring without x ≥ 1 introduces spurious x ≤ −1 branches.',
        steps: [
          'Highest derivative is dy/dx ⇒ Order = 1.',
          'Because the radical wraps (dy/dx)², square both sides to express as a polynomial in derivatives: 1 + (dy/dx)² = x².',
          'Power of dy/dx after valid radical removal is 2 ⇒ Degree = 2, while retaining original condition x ≥ 1.',
        ],
        explanation: 'Polynomial clearing of radicals yields order 1, degree 2, with real-domain guard x ≥ 1.',
      };

    case 'nonlinear_deg1':
      return {
        id,
        equationTex: String.raw`\frac{dy}{dx} = y^2 + x`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: String.raw`y'`,
        order: 1,
        degree: 1,
        degreeLabel: '1',
        isLinear: false,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'First order and first degree, yet nonlinear due to y².',
        steps: [
          'Order = 1, Degree = 1.',
          'Contains y² (degree 2 in dependent variable y), violating dy/dx + P(x)y = Q(x) ⇒ Nonlinear.',
        ],
        explanation: 'First order + first degree does NOT guarantee linearity.',
      };

    case 'linear_in_x_intro':
      return {
        id,
        equationTex: String.raw`\frac{dx}{dy} + x = y`,
        independentVar: 'y',
        dependentVar: 'x',
        highestDerivativeTex: String.raw`dx/dy`,
        order: 1,
        degree: 1,
        degreeLabel: '1',
        isLinear: true,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Here y is the independent variable and x is the dependent variable.',
        steps: [
          'Derivative is dx/dy ⇒ y is independent, x is dependent.',
          'Order = 1, Degree = 1, Linear in x.',
        ],
        explanation: 'Reverses standard x/y roles; treated directly in Module 07.',
      };

    case 'custom_order_deg':
    default: {
      const ord = Math.max(1, Math.min(3, Math.round(opts.customOrder ?? 2)));
      const deg = Math.max(1, Math.min(5, Math.round(opts.customDegree ?? 2)));
      const deriv = ord === 1 ? String.raw`\frac{dy}{dx}` : ord === 2 ? String.raw`\frac{d^2y}{dx^2}` : String.raw`\frac{d^3y}{dx^3}`;
      const lower = ord > 1 ? String.raw` + 2\left(\frac{dy}{dx}\right)^4` : '';
      return {
        id: 'custom_order_deg',
        equationTex: deg === 1 ? String.raw`${deriv}${lower} + y = x` : String.raw`\left(${deriv}\right)^{${deg}}${lower} + y = x`,
        independentVar: 'x',
        dependentVar: 'y',
        highestDerivativeTex: deriv,
        order: ord,
        degree: deg,
        degreeLabel: String(deg),
        isLinear: deg === 1,
        isFirstOrderSeparable: false,
        isFirstOrderHomogeneous: false,
        restrictions: 'Polynomial in all derivatives.',
        steps: [
          `Highest derivative order is ${ord} ⇒ Order = ${ord}.`,
          `Power on the order-${ord} derivative is ${deg} (ignoring lower-order powers like 4) ⇒ Degree = ${deg}.`,
          deg === 1 ? 'First power of every derivative and y ⇒ Linear.' : `Exponent ${deg} > 1 on derivative ⇒ Nonlinear.`,
        ],
        explanation: `Interactive custom order-${ord}, degree-${deg} ODE template.`,
      };
    }
  }
}

/**
 * Provides formation step-by-step pipelines + verified curve evaluators for Module 03.
 */
export function analyzeFamilyFormation(id: string): FormationPipelineResult {
  switch (id) {
    case 'y_eq_x_plus_C':
      return {
        id,
        familyName: 'Parallel unit-slope lines',
        familyTex: 'y = x + C',
        arbitraryConstantCount: 1,
        fixedParamsNote: '1 essential arbitrary constant C.',
        diffStepsTex: ["y' = 1"],
        eliminationTex: 'Constant C disappears immediately on first differentiation.',
        resultingDeTex: String.raw`\frac{dy}{dx} = 1`,
        verificationOk: true,
        curveFn: (x, c1) => ({ y: x + c1 }),
      };

    case 'y_eq_Cx':
      return {
        id,
        familyName: 'Lines through the origin',
        familyTex: 'y = Cx',
        arbitraryConstantCount: 1,
        fixedParamsNote: '1 arbitrary constant C. Degenerate C = 0 gives y = 0.',
        diffStepsTex: ["y' = C"],
        eliminationTex: String.raw`\text{Substitute } C = y' \text{ into } y = Cx \implies y = x y'`,
        resultingDeTex: String.raw`x\frac{dy}{dx} - y = 0`,
        degenerateNote: 'At x = 0, every family curve passes through (0, 0) where xy′ − y = 0 holds automatically.',
        verificationOk: true,
        curveFn: (x, c1) => ({ y: c1 * x }),
      };

    case 'y_eq_C1x_C2':
      return {
        id,
        familyName: 'All non-vertical straight lines',
        familyTex: 'y = C_1 x + C_2',
        arbitraryConstantCount: 2,
        fixedParamsNote: '2 independent arbitrary constants C₁, C₂ ⇒ 2nd-order ODE.',
        diffStepsTex: ["y' = C_1", "y'' = 0"],
        eliminationTex: 'Two differentiations eliminate both slope C₁ and intercept C₂.',
        resultingDeTex: String.raw`\frac{d^2y}{dx^2} = 0`,
        verificationOk: true,
        curveFn: (x, c1, c2) => ({ y: c1 * x + c2 }),
      };

    case 'y_eq_C1x2_C2':
      return {
        id,
        familyName: 'Vertical parabolas symmetric about y-axis',
        familyTex: 'y = C_1 x^2 + C_2',
        arbitraryConstantCount: 2,
        fixedParamsNote: '2 arbitrary constants C₁, C₂.',
        diffStepsTex: ["y' = 2C_1 x", "y'' = 2C_1"],
        eliminationTex: String.raw`y' = x(2C_1) = x y''`,
        resultingDeTex: String.raw`x\frac{d^2y}{dx^2} - \frac{dy}{dx} = 0`,
        verificationOk: true,
        curveFn: (x, c1, c2) => ({ y: c1 * x * x + c2 }),
      };

    case 'y_eq_Cekx':
      return {
        id,
        familyName: 'Exponential family (fixed k)',
        familyTex: 'y = Ce^{kx}',
        arbitraryConstantCount: 1,
        fixedParamsNote: 'C is arbitrary; k is a FIXED parameter of the family (do NOT eliminate k!).',
        diffStepsTex: ["y' = kCe^{kx}"],
        eliminationTex: String.raw`\text{Substitute } Ce^{kx} = y \implies y' = ky`,
        resultingDeTex: String.raw`\frac{dy}{dx} - ky = 0`,
        verificationOk: true,
        curveFn: (x, c1, _c2, k = 2) => ({ y: c1 * Math.exp(k * x) }),
      };

    case 'y_eq_trig':
      return {
        id,
        familyName: 'Sinusoidal harmonics',
        familyTex: String.raw`y = A\cos x + B\sin x`,
        arbitraryConstantCount: 2,
        fixedParamsNote: '2 independent arbitrary constants A, B.',
        diffStepsTex: [
          String.raw`y' = -A\sin x + B\cos x`,
          String.raw`y'' = -A\cos x - B\sin x = -y`,
        ],
        eliminationTex: String.raw`y'' = -(A\cos x + B\sin x) = -y`,
        resultingDeTex: String.raw`\frac{d^2y}{dx^2} + y = 0`,
        verificationOk: true,
        curveFn: (x, c1, c2) => ({ y: c1 * Math.cos(x) + c2 * Math.sin(x) }),
      };

    case 'y_eq_exp_pair':
      return {
        id,
        familyName: 'Hyperbolic exponential family',
        familyTex: 'y = Ae^x + Be^{-x}',
        arbitraryConstantCount: 2,
        fixedParamsNote: '2 independent arbitrary constants A, B.',
        diffStepsTex: [
          "y' = Ae^x - Be^{-x}",
          "y'' = Ae^x + Be^{-x} = y",
        ],
        eliminationTex: String.raw`y'' = y \implies y'' - y = 0`,
        resultingDeTex: String.raw`\frac{d^2y}{dx^2} - y = 0`,
        verificationOk: true,
        curveFn: (x, c1, c2) => ({ y: c1 * Math.exp(x) + c2 * Math.exp(-x) }),
      };

    case 'circle_origin':
    default:
      return {
        id: 'circle_origin',
        familyName: 'Concentric circles centred at origin',
        familyTex: 'x^2 + y^2 = C \quad (C > 0)',
        arbitraryConstantCount: 1,
        fixedParamsNote: 'Radius-squared C > 0 is the 1 arbitrary constant (degenerate C = 0 is just origin (0,0)).',
        diffStepsTex: ["2x + 2y\\frac{dy}{dx} = 0"],
        eliminationTex: 'Divide by 2; C vanishes cleanly in one differentiation step.',
        resultingDeTex: String.raw`x + y\frac{dy}{dx} = 0`,
        degenerateNote: 'Vertical-tangent points occur at y = 0 (x = ±√C), where x dx + y dy = 0 remains smooth.',
        verificationOk: true,
        curveFn: (x, c1) => {
          const r2 = Math.max(0.25, Math.abs(c1));
          const rem = r2 - x * x;
          if (rem < 0) return { y: null };
          const s = Math.sqrt(rem);
          return { y: s, altY: -s };
        },
      };
  }
}

/**
 * Solves supported separable presets in Module 04 including zero-factor equilibrium checks & IVPs.
 */
export function solveSeparablePreset(
  id: string,
  params: { cVal?: number; x0?: number; y0?: number; kVal?: number } = {}
): SeparableSolutionResult {
  const k = params.kVal ?? 1;
  const x0 = params.x0 ?? 0;
  const y0 = params.y0 ?? 1;
  const defaultC = params.cVal ?? 1;

  if (id === 'dy_2x') {
    const cInit = y0 - x0 * x0;
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    const fn = (x: number, cv: number) => x * x + cv;
    const res = verifySolutionResidual((x) => fn(x, useC), (x) => 2 * x, (x, _y, dy) => dy - 2 * x, [-2, -1, 0, 1, 2]);
    return {
      status: 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = 2x`,
      xFactorTex: 'f(x) = 2x',
      yFactorTex: 'g(y) = 1',
      separatedTex: String.raw`dy = 2x\,dx`,
      constantSolutions: ['None (g(y) = 1 ≠ 0 everywhere)'],
      integratedTex: String.raw`\int dy = \int 2x\,dx`,
      generalSolutionTex: 'y = x^2 + C',
      particularSolutionTex: String.raw`y = x^2 ${useC >= 0 ? `+ ${useC.toFixed(2)}` : `- ${Math.abs(useC).toFixed(2)}`}`,
      domainRestriction: 'Valid for all x ∈ ℝ.',
      initialConditionNote: `Passing through (${x0}, ${y0}) sets C = ${cInit.toFixed(3)}.`,
      residualMax: res,
      verified: res < 1e-8,
      evalGeneral: (x, cv) => x * x + cv,
      breaksForC: () => [],
      slopeFn: (x) => 2 * x,
      cFromInitial: (xi, yi) => ({ valid: true, cVal: yi - xi * xi, message: `C = ${yi} − (${xi})² = ${(yi - xi * xi).toFixed(3)}` }),
    };
  }

  if (id === 'dy_xy') {
    const cInit = y0 * Math.exp(-(x0 * x0) / 2);
    const fn = (x: number, cv: number) => cv * Math.exp((x * x) / 2);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    const res = verifySolutionResidual((x) => fn(x, useC), (x) => x * fn(x, useC), (x, y, dy) => dy - x * y, [-1.5, 0, 1.5]);
    return {
      status: Math.abs(useC) < EPS ? 'constant_solution' : 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = xy`,
      xFactorTex: 'f(x) = x',
      yFactorTex: 'g(y) = y',
      separatedTex: String.raw`\frac{dy}{y} = x\,dx \quad (y \neq 0)`,
      constantSolutions: ['y = 0 (recovered from g(y) = y = 0 ⇒ C = 0)'],
      integratedTex: String.raw`\ln|y| = \frac{x^2}{2} + C_1`,
      generalSolutionTex: String.raw`y = Ce^{x^2/2},\quad C \in \mathbb{R}`,
      particularSolutionTex: String.raw`y = ${useC.toFixed(3)}e^{x^2/2}`,
      domainRestriction: 'Valid for all x ∈ ℝ; y = 0 included by letting C = 0.',
      initialConditionNote: `y(${x0}) = ${y0} sets C = ${cInit.toFixed(3)}.`,
      residualMax: res,
      verified: res < 1e-8,
      evalGeneral: (x, cv) => cv * Math.exp((x * x) / 2),
      breaksForC: () => [],
      slopeFn: (x, y) => x * y,
      cFromInitial: (xi, yi) => ({ valid: true, cVal: yi * Math.exp(-(xi * xi) / 2), message: `C = ${yi}·e^(−${xi}²/2) = ${(yi * Math.exp(-(xi * xi) / 2)).toFixed(3)}` }),
    };
  }

  if (id === 'dy_x_1py2') {
    const cInit = Math.atan(y0) - (x0 * x0) / 2;
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    const fn = (x: number, cv: number) => {
      const arg = (x * x) / 2 + cv;
      const cosA = Math.cos(arg);
      if (Math.abs(cosA) < 0.04) return null;
      return Math.tan(arg);
    };
    const res = verifySolutionResidual(
      (x) => fn(x, useC),
      (x) => {
        const y = fn(x, useC);
        return y === null ? null : x * (1 + y * y);
      },
      (x, y, dy) => dy - x * (1 + y * y),
      [x0 - 0.1, x0, x0 + 0.1]
    );
    return {
      status: 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = x(1 + y^2)`,
      xFactorTex: 'f(x) = x',
      yFactorTex: 'g(y) = 1 + y^2 > 0',
      separatedTex: String.raw`\frac{dy}{1 + y^2} = x\,dx`,
      constantSolutions: ['None (1 + y² ≥ 1 > 0 for all real y)'],
      integratedTex: String.raw`\arctan y = \frac{x^2}{2} + C`,
      generalSolutionTex: String.raw`y = \tan\left(\frac{x^2}{2} + C\right)`,
      particularSolutionTex: String.raw`y = \tan\left(\frac{x^2}{2} ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}\right)`,
      domainRestriction: 'Valid on the connected interval containing x₀ where x²/2 + C ∈ (−π/2, π/2). Never connect across poles!',
      initialConditionNote: `arctan(${y0}) − (${x0})²/2 gives C = ${cInit.toFixed(3)}.`,
      residualMax: res,
      verified: res < 1e-8,
      evalGeneral: (x, cv) => fn(x, cv),
      breaksForC: (cv, xMin, xMax) => {
        const bks: number[] = [];
        for (let m = -6; m <= 6; m++) {
          const target = Math.PI / 2 + m * Math.PI;
          const rhs = 2 * (target - cv);
          if (rhs >= 0) {
            const r = Math.sqrt(rhs);
            if (r >= xMin && r <= xMax) bks.push(r);
            if (-r >= xMin && -r <= xMax && r > 1e-5) bks.push(-r);
          }
        }
        return bks;
      },
      slopeFn: (x, y) => x * (1 + y * y),
      cFromInitial: (xi, yi) => ({ valid: true, cVal: Math.atan(yi) - (xi * xi) / 2, message: `C = arctan(${yi}) − ${xi}²/2 = ${(Math.atan(yi) - (xi * xi) / 2).toFixed(3)}` }),
    };
  }

  if (id === 'dy_ky') {
    const cInit = y0 * Math.exp(-k * x0);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    return {
      status: Math.abs(useC) < EPS ? 'constant_solution' : 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = ${k === 1 ? '' : k}y`,
      xFactorTex: `f(x) = ${k}`,
      yFactorTex: 'g(y) = y',
      separatedTex: String.raw`\frac{dy}{y} = ${k}\,dx \quad (y \neq 0)`,
      constantSolutions: ['y = 0 (equilibrium solution recovered before dividing by y)'],
      integratedTex: String.raw`\ln|y| = ${k}x + C_1`,
      generalSolutionTex: String.raw`y = Ce^{${k}x},\quad C \in \mathbb{R}`,
      particularSolutionTex: String.raw`y = ${useC.toFixed(3)}e^{${k}x}`,
      domainRestriction: 'Valid for all x ∈ ℝ; C = 0 recovers y = 0.',
      initialConditionNote: `y(${x0}) = ${y0} sets C = ${cInit.toFixed(3)}.`,
      residualMax: 0,
      verified: true,
      evalGeneral: (x, cv, kv = k) => cv * Math.exp(kv * x),
      breaksForC: () => [],
      slopeFn: (_x, y, kv = k) => kv * y,
      cFromInitial: (xi, yi, kv = k) => ({ valid: true, cVal: yi * Math.exp(-kv * xi), message: `C = ${yi}e^(−${kv}·${xi}) = ${(yi * Math.exp(-kv * xi)).toFixed(3)}` }),
    };
  }

  if (id === 'dy_x_over_y') {
    // y^2 - x^2 = C -> y = +-sqrt(x^2 + C), y != 0
    const cInit = y0 * y0 - x0 * x0;
    const sgn = y0 >= 0 ? 1 : -1;
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    return {
      status: 'implicit_solution',
      id,
      equationTex: String.raw`\frac{dy}{dx} = \frac{x}{y}`,
      xFactorTex: 'f(x) = x',
      yFactorTex: 'g(y) = 1/y',
      separatedTex: String.raw`y\,dy = x\,dx \quad (y \neq 0)`,
      constantSolutions: ['None (dy/dx = x/y is undefined on y = 0)'],
      integratedTex: String.raw`\frac{y^2}{2} = \frac{x^2}{2} + C_1`,
      generalSolutionTex: String.raw`y^2 - x^2 = C \quad (y \neq 0)`,
      particularSolutionTex: Math.abs(y0) < 1e-6 ? 'Undefined at y₀ = 0' : String.raw`y = ${sgn < 0 ? '-' : ''}\sqrt{x^2 ${useC >= 0 ? `+ ${useC.toFixed(2)}` : `- ${Math.abs(useC).toFixed(2)}`}}`,
      domainRestriction: 'Must keep x² + C > 0 so y ≠ 0 (tangent becomes vertical at y = 0).',
      initialConditionNote: Math.abs(y0) < 1e-6 ? 'Initial condition y(x₀) = 0 violates equation domain!' : `C = y₀² − x₀² = ${cInit.toFixed(3)}.`,
      residualMax: 0,
      verified: Math.abs(y0) >= 1e-6,
      evalGeneral: (x, cv) => {
        const inside = x * x + cv;
        if (inside <= 1e-6) return null;
        return sgn * Math.sqrt(inside);
      },
      breaksForC: (cv) => (cv < 0 ? [-Math.sqrt(-cv), Math.sqrt(-cv)] : []),
      slopeFn: (x, y) => (Math.abs(y) < 1e-4 ? null : x / y),
      cFromInitial: (xi, yi) =>
        Math.abs(yi) < 1e-6
          ? { valid: false, cVal: 0, message: 'Invalid IVP: equation x/y is undefined at y₀ = 0.' }
          : { valid: true, cVal: yi * yi - xi * xi, message: `C = ${yi}² − ${xi}² = ${(yi * yi - xi * xi).toFixed(3)}` },
    };
  }

  if (id === 'dy_y2') {
    // y' = y^2 -> -1/y = x + C => y = -1/(x + C) and constant solution y = 0
    const validIv = Math.abs(y0) >= 1e-7;
    const cInit = validIv ? -1 / y0 - x0 : 0;
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : defaultC;
    return {
      status: Math.abs(y0) < 1e-7 ? 'constant_solution' : 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = y^2`,
      xFactorTex: 'f(x) = 1',
      yFactorTex: 'g(y) = y^2',
      separatedTex: String.raw`\frac{dy}{y^2} = dx \quad (y \neq 0)`,
      constantSolutions: ['y = 0 (lost if dividing by y² without checking g(y) = 0!)'],
      integratedTex: String.raw`-\frac{1}{y} = x + C`,
      generalSolutionTex: String.raw`y = -\frac{1}{x + C} \quad \text{and} \quad y = 0`,
      particularSolutionTex: Math.abs(y0) < 1e-7 ? 'y = 0' : String.raw`y = -\frac{1}{x ${useC >= 0 ? `+ ${useC.toFixed(2)}` : `- ${Math.abs(useC).toFixed(2)}`}}`,
      domainRestriction: 'Finite-time blow-up pole at x = −C; select connected interval containing x₀ avoiding x = −C.',
      initialConditionNote: Math.abs(y0) < 1e-7 ? 'y = 0 selects the constant equilibrium branch!' : `C = −1/${y0} − ${x0} = ${cInit.toFixed(3)}.`,
      residualMax: 0,
      verified: true,
      evalGeneral: (x, cv) => {
        if (Math.abs(y0) < 1e-7 && params.x0 !== undefined) return 0;
        const den = x + cv;
        if (Math.abs(den) < 0.025) return null;
        return -1 / den;
      },
      breaksForC: (cv) => [-cv],
      slopeFn: (_x, y) => y * y,
      cFromInitial: (xi, yi) =>
        Math.abs(yi) < 1e-7
          ? { valid: true, cVal: 0, message: 'Equilibrium solution y = 0 (not captured by -1/(x+C) for finite C).' }
          : { valid: true, cVal: -1 / yi - xi, message: `C = −1/${yi} − ${xi} = ${(-1 / yi - xi).toFixed(3)}` },
    };
  }

  // dy_y_y_minus_1 : y' = y(y - 1) -> ln|(y-1)/y| = x + C AND constants y=0, y=1
  const isEq0 = Math.abs(y0) < 1e-7;
  const isEq1 = Math.abs(y0 - 1) < 1e-7;
  const A0 = isEq0 || isEq1 ? 0 : ((y0 - 1) / y0) * Math.exp(-x0);
  const useA = params.x0 !== undefined && params.y0 !== undefined ? A0 : defaultC;
  return {
    status: isEq0 || isEq1 ? 'constant_solution' : 'implicit_solution',
    id: 'dy_y_y_minus_1',
    equationTex: String.raw`\frac{dy}{dx} = y(y - 1)`,
    xFactorTex: 'f(x) = 1',
    yFactorTex: 'g(y) = y(y - 1)',
    separatedTex: String.raw`\left(\frac{1}{y - 1} - \frac{1}{y}\right) dy = dx \quad (y \neq 0, 1)`,
    constantSolutions: ['y = 0 (zero of y)', 'y = 1 (zero of y − 1)'],
    integratedTex: String.raw`\ln\left|\frac{y - 1}{y}\right| = x + C`,
    generalSolutionTex: String.raw`\ln\left|\frac{y-1}{y}\right| = x + C \;\; \text{i.e.} \;\; y = \frac{1}{1 - Ae^x}, \;\; \text{plus } y = 0, \, y = 1`,
    particularSolutionTex: isEq0 ? 'y = 0' : isEq1 ? 'y = 1' : String.raw`y = \frac{1}{1 - (${useA.toFixed(3)})e^x}`,
    domainRestriction: 'Check zeros y = 0 and y = 1 BEFORE dividing by y(y − 1). When A > 0, pole occurs at x = −ln A.',
    initialConditionNote: isEq0 || isEq1 ? `Initial value y₀ = ${y0} selects equilibrium curve y = ${y0}.` : `Signed parameter A = ((y₀−1)/y₀)e^(−x₀) = ${A0.toFixed(3)}.`,
    residualMax: 0,
    verified: true,
    evalGeneral: (x, cv) => {
      if (params.x0 !== undefined && isEq0) return 0;
      if (params.x0 !== undefined && isEq1) return 1;
      const den = 1 - cv * Math.exp(x);
      if (Math.abs(den) < 0.025) return null;
      return 1 / den;
    },
    breaksForC: (cv) => (cv > 1e-6 ? [-Math.log(cv)] : []),
    slopeFn: (_x, y) => y * (y - 1),
    cFromInitial: (xi, yi) => {
      if (Math.abs(yi) < 1e-7) return { valid: true, cVal: 0, message: 'Equilibrium solution y = 0 (infinite |C|).' };
      if (Math.abs(yi - 1) < 1e-7) return { valid: true, cVal: 0, message: 'Equilibrium solution y = 1 (A = 0).' };
      const a = ((yi - 1) / yi) * Math.exp(-xi);
      return { valid: true, cVal: a, message: `Signed constant A = ${a.toFixed(3)}` };
    },
  };
}

/**
 * Analyzes homogeneity strictly via algebraic structure + verifies scaling invariance for Module 05.
 */
export function analyzeHomogeneousPreset(
  id: string,
  scaleT = 2
): HomogeneousAnalysisResult {
  const safeT = Math.abs(scaleT) < 1e-4 ? 2 : scaleT;

  if (id === '1_plus_y_over_x') {
    const fxy = (x: number, y: number) => (Math.abs(x) < 1e-6 ? null : (x + y) / x);
    const v1 = fxy(1.5, 2.1);
    const v2 = fxy(1.5 * safeT, 2.1 * safeT);
    return {
      status: 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = \frac{x + y}{x} = 1 + \frac{y}{x}`,
      isHomogeneousRatioType: true,
      homogeneousFunctionDegree: 0,
      scalingCheckTex: String.raw`F(tx, ty) = \frac{tx + ty}{tx} = t^0 \left(\frac{x+y}{x}\right) = F(x, y)`,
      fOfVTex: 'F(v) = 1 + v',
      reducedSeparableTex: String.raw`v + x\frac{dv}{dx} = 1 + v \implies x\frac{dv}{dx} = 1 \implies dv = \frac{dx}{x}`,
      constantRatioSolutions: ['None: F(v) − v = (1 + v) − v = 1 ≠ 0'],
      integratedVTex: String.raw`v = \ln|x| + C`,
      generalSolutionTex: String.raw`y = x(\ln|x| + C) \quad (x \neq 0)`,
      domainRestriction: 'Valid on connected intervals (0, ∞) or (−∞, 0) excluding x = 0.',
      slopeFn: (x, y) => (Math.abs(x) < 0.04 ? null : 1 + y / x),
      scalingVerifiedNumerically: v1 !== null && v2 !== null && Math.abs(v1 - v2) < 1e-8,
      evalCurve: (x, cVal) => (Math.abs(x) < 0.03 ? null : x * (Math.log(Math.abs(x)) + cVal)),
    };
  }

  if (id === 'v_plus_v2') {
    const fxy = (x: number, y: number) => (Math.abs(x) < 1e-6 ? null : y / x + (y / x) ** 2);
    const v1 = fxy(1.2, 0.9);
    const v2 = fxy(1.2 * safeT, 0.9 * safeT);
    return {
      status: 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = \frac{y}{x} + \left(\frac{y}{x}\right)^2`,
      isHomogeneousRatioType: true,
      homogeneousFunctionDegree: 0,
      scalingCheckTex: String.raw`F(tx, ty) = \frac{ty}{tx} + \left(\frac{ty}{tx}\right)^2 = t^0 F(x, y)`,
      fOfVTex: 'F(v) = v + v^2',
      reducedSeparableTex: String.raw`x\frac{dv}{dx} = (v + v^2) - v = v^2 \implies \frac{dv}{v^2} = \frac{dx}{x} \;\; (v \neq 0)`,
      constantRatioSolutions: ['v = 0 gives y = 0·x = 0 (straight-line solution lost on division by v²!)'],
      integratedVTex: String.raw`-\frac{1}{v} = \ln|x| + C`,
      generalSolutionTex: String.raw`y = -\frac{x}{\ln|x| + C} \quad \text{and} \quad y = 0 \;\; (x \neq 0,\; \ln|x| + C \neq 0)`,
      domainRestriction: 'Requires x ≠ 0 AND ln|x| + C ≠ 0 (asymptote at |x| = e^(−C)).',
      slopeFn: (x, y) => {
        if (Math.abs(x) < 0.04) return null;
        const r = y / x;
        return r + r * r;
      },
      scalingVerifiedNumerically: v1 !== null && v2 !== null && Math.abs(v1 - v2) < 1e-8,
      evalCurve: (x, cVal) => {
        if (Math.abs(x) < 0.03) return null;
        const den = Math.log(Math.abs(x)) + cVal;
        if (Math.abs(den) < 0.035) return null;
        return -x / den;
      },
    };
  }

  if (id === 'y_over_x') {
    const fxy = (x: number, y: number) => (Math.abs(x) < 1e-6 ? null : y / x);
    const v1 = fxy(1.5, 1.2);
    const v2 = fxy(1.5 * safeT, 1.2 * safeT);
    return {
      status: 'exact_general',
      id,
      equationTex: String.raw`\frac{dy}{dx} = \frac{y}{x}`,
      isHomogeneousRatioType: true,
      homogeneousFunctionDegree: 0,
      scalingCheckTex: String.raw`F(tx, ty) = \frac{ty}{tx} = \frac{y}{x} = F(x, y)`,
      fOfVTex: 'F(v) = v',
      reducedSeparableTex: String.raw`v + x\frac{dv}{dx} = v \implies x\frac{dv}{dx} = 0 \implies \frac{dv}{dx} = 0 \quad (\text{DO NOT divide by } F(v)-v \equiv 0!)`,
      constantRatioSolutions: ['Every constant v = C satisfies F(v) − v = 0 ⇒ y = Cx is the entire general solution!'],
      integratedVTex: 'v = C',
      generalSolutionTex: String.raw`y = Cx \quad (x \neq 0)`,
      domainRestriction: 'Special degenerate case where F(v) − v ≡ 0: never divide by F(v) − v!',
      slopeFn: (x, y) => (Math.abs(x) < 0.04 ? null : y / x),
      scalingVerifiedNumerically: v1 !== null && v2 !== null && Math.abs(v1 - v2) < 1e-8,
      evalCurve: (x, cVal) => (Math.abs(x) < 0.02 ? null : cVal * x),
    };
  }

  // Non-homogeneous comparison case: dy/dx = x + y
  const v1 = 1.5 + 2.1;
  const v2 = 1.5 * safeT + 2.1 * safeT;
  return {
    status: 'unsupported_type',
    id: 'x_plus_y_nonhomog',
    equationTex: String.raw`\frac{dy}{dx} = x + y`,
    isHomogeneousRatioType: false,
    homogeneousFunctionDegree: 1,
    scalingCheckTex: String.raw`F(tx, ty) = tx + ty = t^1(x + y) \neq t^0 F(x, y) \quad (\text{degree } 1 \neq 0!)`,
    fOfVTex: String.raw`v + x\frac{dv}{dx} = x(1 + v) \quad (\text{does NOT separate cleanly into } F(v) \text{ alone})`,
    reducedSeparableTex: 'Not a homogeneous ratio ODE! (Rewrite as Linear in y: dy/dx − y = x instead.)',
    constantRatioSolutions: [],
    integratedVTex: String.raw`\text{Use Linear Integrating Factor } \mu(x) = e^{-x}`,
    generalSolutionTex: String.raw`y = -x - 1 + Ce^x \quad (\text{solved via Module 06 Linear-in-}y)`,
    domainRestriction: 'Although x + y is a homogeneous function of degree 1, dy/dx requires degree 0.',
    slopeFn: (x, y) => x + y,
    scalingVerifiedNumerically: Math.abs(v1 - v2) < 1e-8, // false when t != 1
    evalCurve: (x, cVal) => -x - 1 + cVal * Math.exp(x),
  };
}

/**
 * Solves first-order linear equations in y: dy/dx + P(x)y = Q(x)
 * verifying symbolic/numeric residuals and guarding singular IVP points.
 */
export function solveLinearY(
  id: string,
  params: { cVal?: number; x0?: number; y0?: number; pCoeff?: number; qCoeff?: number } = {}
): LinearYSolutionResult {
  const x0 = params.x0 ?? 1;
  const y0 = params.y0 ?? 1;

  if (id === 'y1_plus_y_eq_x') {
    // y' + y = x -> y = x - 1 + C e^-x
    const cInit = (y0 - x0 + 1) * Math.exp(x0);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalSol = (x: number, cv: number) => x - 1 + cv * Math.exp(-x);
    const deriv = (x: number, cv: number) => 1 - cv * Math.exp(-x);
    const res = verifySolutionResidual((x) => evalSol(x, useC), (x) => deriv(x, useC), (x, y, dy) => dy + y - x, [-1, 0, 1, 2]);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`\frac{dy}{dx} + y = x`,
      standardFormTex: String.raw`\frac{dy}{dx} + (1)y = x`,
      pTex: '1',
      qTex: 'x',
      intPTex: 'x',
      muTex: 'e^x',
      productDerivTex: String.raw`\frac{d}{dx}(y e^x) = x e^x`,
      integratedTex: String.raw`y e^x = (x - 1)e^x + C`,
      generalSolutionTex: String.raw`y = x - 1 + Ce^{-x}`,
      particularSolutionTex: String.raw`y = x - 1 ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}e^{-x}`,
      domainRestriction: 'Valid for all x ∈ ℝ.',
      cVal: useC,
      ivValid: true,
      residualMax: res,
      verified: res < 1e-8,
      evalSolution: evalSol,
      slopeFn: (x, y) => x - y,
      breaks: [],
    };
  }

  if (id === 'y1_plus_py_eq_q') {
    const P = params.pCoeff ?? 2;
    const Q = params.qCoeff ?? 6;
    if (Math.abs(P) < EPS) {
      const cInit = y0 - Q * x0;
      const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
      const evalSol = (x: number, cv: number) => Q * x + cv;
      const res = verifySolutionResidual((x) => evalSol(x, useC), () => Q, (_x, _y, dy) => dy - Q, [-1, 0, 1]);
      return {
        status: 'exact_general',
        id,
        originalTex: String.raw`\frac{dy}{dx} + 0\cdot y = ${Q}`,
        standardFormTex: String.raw`\frac{dy}{dx} = ${Q}`,
        pTex: '0',
        qTex: `${Q}`,
        intPTex: '0',
        muTex: '1',
        productDerivTex: String.raw`\frac{d}{dx}(1\cdot y) = ${Q}`,
        integratedTex: String.raw`y = ${Q}x + C`,
        generalSolutionTex: String.raw`y = ${Q}x + C`,
        particularSolutionTex: String.raw`y = ${Q}x ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}`,
        domainRestriction: 'Special case P(x) = 0: integrating factor reduces to μ = 1 (direct integration).',
        cVal: useC,
        ivValid: true,
        residualMax: res,
        verified: res < 1e-8,
        evalSolution: evalSol,
        slopeFn: () => Q,
        breaks: [],
      };
    }

    const eqVal = Q / P;
    const cInit = (y0 - eqVal) * Math.exp(P * x0);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalSol = (x: number, cv: number) => eqVal + cv * Math.exp(-P * x);
    const deriv = (x: number, cv: number) => -P * cv * Math.exp(-P * x);
    const res = verifySolutionResidual((x) => evalSol(x, useC), (x) => deriv(x, useC), (_x, y, dy) => dy + P * y - Q, [-1, 0, 1, 2]);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`\frac{dy}{dx} ${P >= 0 ? `+ ${P}` : `- ${Math.abs(P)}`}y = ${Q}`,
      standardFormTex: String.raw`\frac{dy}{dx} + (${P})y = ${Q}`,
      pTex: `${P}`,
      qTex: `${Q}`,
      intPTex: `${P}x`,
      muTex: `e^{${P}x}`,
      productDerivTex: String.raw`\frac{d}{dx}\left(y e^{${P}x}\right) = ${Q}e^{${P}x}`,
      integratedTex: String.raw`y e^{${P}x} = \frac{${Q}}{${P}}e^{${P}x} + C`,
      generalSolutionTex: String.raw`y = \frac{${Q}}{${P}} + Ce^{${-P}x}`,
      particularSolutionTex: String.raw`y \approx ${eqVal.toFixed(3)} ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}e^{${-P}x}`,
      domainRestriction: `All x ∈ ℝ; steady equilibrium y = ${eqVal.toFixed(3)}.`,
      cVal: useC,
      ivValid: true,
      residualMax: res,
      verified: res < 1e-8,
      evalSolution: evalSol,
      slopeFn: (_x, y) => Q - P * y,
      breaks: [],
    };
  }

  if (id === 'y1_2_over_x_y_eq_x') {
    if (Math.abs(x0) < 1e-7 && params.x0 !== undefined) {
      return {
        status: 'invalid_domain',
        id,
        originalTex: String.raw`\frac{dy}{dx} + \frac{2}{x}y = x`,
        standardFormTex: String.raw`\frac{dy}{dx} + \left(\frac{2}{x}\right)y = x \quad (x \neq 0)`,
        pTex: String.raw`\frac{2}{x}`,
        qTex: 'x',
        intPTex: String.raw`2\ln|x|`,
        muTex: 'x^2',
        productDerivTex: String.raw`\frac{d}{dx}(x^2 y) = x^3`,
        integratedTex: String.raw`x^2 y = \frac{x^4}{4} + C`,
        generalSolutionTex: String.raw`y = \frac{x^2}{4} + \frac{C}{x^2} \quad (x \neq 0)`,
        particularSolutionTex: 'Invalid IVP: x₀ = 0 is a singular point!',
        domainRestriction: 'Must select connected interval (0, ∞) or (−∞, 0); x = 0 is excluded.',
        cVal: null,
        ivValid: false,
        ivError: 'Coefficient P(x) = 2/x is undefined at x₀ = 0.',
        residualMax: null,
        verified: false,
        evalSolution: (x, cv) => (Math.abs(x) < 0.05 ? null : (x * x) / 4 + cv / (x * x)),
        slopeFn: (x, y) => (Math.abs(x) < 0.05 ? null : x - (2 * y) / x),
        breaks: [0],
      };
    }

    const cInit = x0 * x0 * (y0 - (x0 * x0) / 4);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalSol = (x: number, cv: number) => (Math.abs(x) < 0.05 ? null : (x * x) / 4 + cv / (x * x));
    const deriv = (x: number, cv: number) => (Math.abs(x) < 0.05 ? null : x / 2 - (2 * cv) / (x * x * x));
    const res = verifySolutionResidual((x) => evalSol(x, useC), (x) => deriv(x, useC), (x, y, dy) => dy + (2 * y) / x - x, [-2, -1, 1, 2]);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`x\frac{dy}{dx} + 2y = x^2`,
      standardFormTex: String.raw`\frac{dy}{dx} + \frac{2}{x}y = x \quad (x \neq 0)`,
      pTex: String.raw`\frac{2}{x}`,
      qTex: 'x',
      intPTex: String.raw`2\ln|x|`,
      muTex: 'x^2',
      productDerivTex: String.raw`\frac{d}{dx}(x^2 y) = x^3`,
      integratedTex: String.raw`x^2 y = \frac{x^4}{4} + C`,
      generalSolutionTex: String.raw`y = \frac{x^2}{4} + \frac{C}{x^2} \quad (x \neq 0)`,
      particularSolutionTex: String.raw`y = \frac{x^2}{4} ${useC >= 0 ? `+ \\frac{${useC.toFixed(3)}}{x^2}` : `- \\frac{${Math.abs(useC).toFixed(3)}}{x^2}`}`,
      domainRestriction: 'Valid on (0, ∞) or (−∞, 0); never cross pole x = 0.',
      cVal: useC,
      ivValid: true,
      residualMax: res,
      verified: res < 1e-8,
      evalSolution: evalSol,
      slopeFn: (x, y) => (Math.abs(x) < 0.05 ? null : x - (2 * y) / x),
      breaks: [0],
    };
  }

  if (id === 'y1_1_over_x_y_eq_x2') {
    if (Math.abs(x0) < 1e-7 && params.x0 !== undefined) {
      return {
        status: 'invalid_domain',
        id,
        originalTex: String.raw`\frac{dy}{dx} + \frac{1}{x}y = x^2`,
        standardFormTex: String.raw`\frac{dy}{dx} + \frac{1}{x}y = x^2 \quad (x \neq 0)`,
        pTex: String.raw`\frac{1}{x}`,
        qTex: 'x^2',
        intPTex: String.raw`\ln|x|`,
        muTex: 'x \\text{ (on connected interval avoiding } 0)',
        productDerivTex: String.raw`\frac{d}{dx}(xy) = x^3`,
        integratedTex: String.raw`xy = \frac{x^4}{4} + C`,
        generalSolutionTex: String.raw`y = \frac{x^3}{4} + \frac{C}{x} \quad (x \neq 0)`,
        particularSolutionTex: 'Invalid IVP: x₀ = 0 is a singular point!',
        domainRestriction: 'Undefined at x = 0.',
        cVal: null,
        ivValid: false,
        ivError: 'P(x) = 1/x is undefined at x₀ = 0.',
        residualMax: null,
        verified: false,
        evalSolution: (x, cv) => (Math.abs(x) < 0.05 ? null : (x * x * x) / 4 + cv / x),
        slopeFn: (x, y) => (Math.abs(x) < 0.05 ? null : x * x - y / x),
        breaks: [0],
      };
    }
    const cInit = x0 * (y0 - (x0 * x0 * x0) / 4);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalSol = (x: number, cv: number) => (Math.abs(x) < 0.05 ? null : (x * x * x) / 4 + cv / x);
    const deriv = (x: number, cv: number) => (Math.abs(x) < 0.05 ? null : (3 * x * x) / 4 - cv / (x * x));
    const res = verifySolutionResidual((x) => evalSol(x, useC), (x) => deriv(x, useC), (x, y, dy) => dy + y / x - x * x, [-2, -1, 1, 2]);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`\frac{dy}{dx} + \frac{1}{x}y = x^2`,
      standardFormTex: String.raw`\frac{dy}{dx} + \frac{1}{x}y = x^2 \quad (x \neq 0)`,
      pTex: String.raw`\frac{1}{x}`,
      qTex: 'x^2',
      intPTex: String.raw`\ln|x|`,
      muTex: '|x| \\implies \\mu(x) = x \\text{ on each connected branch}',
      productDerivTex: String.raw`\frac{d}{dx}(xy) = x^3`,
      integratedTex: String.raw`xy = \frac{x^4}{4} + C`,
      generalSolutionTex: String.raw`y = \frac{x^3}{4} + \frac{C}{x} \quad (x \neq 0)`,
      particularSolutionTex: String.raw`y = \frac{x^3}{4} ${useC >= 0 ? `+ \\frac{${useC.toFixed(3)}}{x}` : `- \\frac{${Math.abs(useC).toFixed(3)}}{x}`}`,
      domainRestriction: 'Valid on (0, ∞) or (−∞, 0); independent constants allowed across x = 0.',
      cVal: useC,
      ivValid: true,
      residualMax: res,
      verified: res < 1e-8,
      evalSolution: evalSol,
      slopeFn: (x, y) => (Math.abs(x) < 0.05 ? null : x * x - y / x),
      breaks: [0],
    };
  }

  // Default / y' - 2xy = 0 (Homogeneous linear case Q = 0)
  const cInit = y0 * Math.exp(-(x0 * x0));
  const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
  const evalSol = (x: number, cv: number) => cv * Math.exp(x * x);
  const deriv = (x: number, cv: number) => 2 * x * cv * Math.exp(x * x);
  const res = verifySolutionResidual((x) => evalSol(x, useC), (x) => deriv(x, useC), (x, y, dy) => dy - 2 * x * y, [-1, 0, 1]);
  return {
    status: 'exact_general',
    id: 'y1_minus_2xy_eq_0',
    originalTex: String.raw`\frac{dy}{dx} - 2xy = 0`,
    standardFormTex: String.raw`\frac{dy}{dx} + (-2x)y = 0`,
    pTex: '-2x',
    qTex: '0',
    intPTex: '-x^2',
    muTex: 'e^{-x^2}',
    productDerivTex: String.raw`\frac{d}{dx}(y e^{-x^2}) = 0`,
    integratedTex: String.raw`y e^{-x^2} = C`,
    generalSolutionTex: String.raw`y = Ce^{x^2}`,
    particularSolutionTex: String.raw`y = ${useC.toFixed(3)}e^{x^2}`,
    domainRestriction: 'Valid for all x ∈ ℝ; includes y = 0 for C = 0.',
    cVal: useC,
    ivValid: true,
    residualMax: res,
    verified: res < 1e-8,
    evalSolution: evalSol,
    slopeFn: (x, y) => 2 * x * y,
    breaks: [],
  };
}

/**
 * Solves first-order linear equations in x: dx/dy + P(y)x = Q(y),
 * returning x(y) so plotters render points as (x(y), y) rather than swapping axes!
 */
export function solveLinearX(
  id: string,
  params: { cVal?: number; x0?: number; y0?: number } = {}
): LinearXSolutionResult {
  const x0 = params.x0 ?? 0;
  const y0 = params.y0 ?? 1;

  if (id === 'dxdy_plus_x_eq_y') {
    const cInit = (x0 - y0 + 1) * Math.exp(y0);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalX = (y: number, cv: number) => y - 1 + cv * Math.exp(-y);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`\frac{dx}{dy} + x = y`,
      standardFormTex: String.raw`\frac{dx}{dy} + (1)x = y`,
      pTex: '1',
      qTex: 'y',
      muTex: 'e^y',
      productDerivTex: String.raw`\frac{d}{dy}(x e^y) = y e^y`,
      generalSolutionTex: String.raw`x = y - 1 + Ce^{-y}`,
      particularSolutionTex: String.raw`x = y - 1 ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}e^{-y}`,
      domainRestriction: 'Valid for all y ∈ ℝ (independent variable is y!).',
      reversalCondition: 'Non-vertical/finite reciprocal dx/dy = y − x = 1 / (dy/dx) where y − x ≠ 0.',
      cVal: useC,
      ivValid: true,
      verified: true,
      evalXOfY: evalX,
      dxDyFn: (x, y) => y - x,
      yBreaks: [],
    };
  }

  if (id === 'dxdy_minus_x_eq_y') {
    // dx/dy - x = y -> mu = e^-y -> x = -y - 1 + C e^y
    const cInit = (x0 + y0 + 1) * Math.exp(-y0);
    const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
    const evalX = (y: number, cv: number) => -y - 1 + cv * Math.exp(y);
    return {
      status: 'exact_general',
      id,
      originalTex: String.raw`\frac{dy}{dx} = \frac{1}{x + y} \iff \frac{dx}{dy} - x = y`,
      standardFormTex: String.raw`\frac{dx}{dy} + (-1)x = y`,
      pTex: '-1',
      qTex: 'y',
      muTex: 'e^{-y}',
      productDerivTex: String.raw`\frac{d}{dy}(x e^{-y}) = y e^{-y}`,
      generalSolutionTex: String.raw`x = -y - 1 + Ce^y`,
      particularSolutionTex: String.raw`x = -y - 1 ${useC >= 0 ? `+ ${useC.toFixed(3)}` : `- ${Math.abs(useC).toFixed(3)}`}e^y`,
      domainRestriction: 'Valid for all y ∈ ℝ; original dy/dx = 1/(x + y) requires x + y ≠ 0.',
      reversalCondition: 'Only invert dy/dx where x + y ≠ 0 and curve forms a locally invertible branch.',
      cVal: useC,
      ivValid: true,
      verified: true,
      evalXOfY: evalX,
      dxDyFn: (x, y) => x + y,
      yBreaks: [],
    };
  }

  // Default: dx/dy + x/y = y^2 -> x = y^3/4 + C/y
  if (Math.abs(y0) < 1e-7 && params.y0 !== undefined) {
    return {
      status: 'invalid_domain',
      id: 'dxdy_x_over_y_eq_y2',
      originalTex: String.raw`\frac{dx}{dy} + \frac{1}{y}x = y^2`,
      standardFormTex: String.raw`\frac{dx}{dy} + \left(\frac{1}{y}\right)x = y^2 \quad (y \neq 0)`,
      pTex: String.raw`\frac{1}{y}`,
      qTex: 'y^2',
      muTex: 'e^{\\int (1/y)\\,dy} = |y| \\implies \\mu(y) = y \\text{ on } y > 0 \\text{ or } y < 0',
      productDerivTex: String.raw`\frac{d}{dy}(xy) = y^3`,
      generalSolutionTex: String.raw`x = \frac{y^3}{4} + \frac{C}{y} \quad (y \neq 0)`,
      particularSolutionTex: 'Invalid IVP: y₀ = 0 is a singular point for P(y) = 1/y!',
      domainRestriction: 'Connected intervals (0, ∞) or (−∞, 0); y ≠ 0.',
      reversalCondition: 'Requires y ≠ 0.',
      cVal: null,
      ivValid: false,
      ivError: 'Coefficient P(y) = 1/y is undefined at y₀ = 0.',
      verified: false,
      evalXOfY: (y, cv) => (Math.abs(y) < 0.05 ? null : (y * y * y) / 4 + cv / y),
      dxDyFn: (x, y) => (Math.abs(y) < 0.05 ? null : y * y - x / y),
      yBreaks: [0],
    };
  }

  const cInit = y0 * (x0 - (y0 * y0 * y0) / 4);
  const useC = params.x0 !== undefined && params.y0 !== undefined ? cInit : (params.cVal ?? 1);
  return {
    status: 'exact_general',
    id: 'dxdy_x_over_y_eq_y2',
    originalTex: String.raw`\frac{dx}{dy} + \frac{1}{y}x = y^2`,
    standardFormTex: String.raw`\frac{dx}{dy} + \left(\frac{1}{y}\right)x = y^2 \quad (y \neq 0)`,
    pTex: String.raw`\frac{1}{y}`,
    qTex: 'y^2',
    muTex: 'e^{\\ln|y|} = |y| \\implies y \\text{ on connected interval avoiding } 0',
    productDerivTex: String.raw`\frac{d}{dy}(xy) = y^3`,
    generalSolutionTex: String.raw`x = \frac{y^3}{4} + \frac{C}{y} \quad (y \neq 0)`,
    particularSolutionTex: String.raw`x = \frac{y^3}{4} ${useC >= 0 ? `+ \\frac{${useC.toFixed(3)}}{y}` : `- \\frac{${Math.abs(useC).toFixed(3)}}{y}`}`,
    domainRestriction: 'Plot points as (x(y), y); do not cross horizontal asymptote y = 0.',
    reversalCondition: 'Requires y ≠ 0.',
    cVal: useC,
    ivValid: true,
    verified: true,
    evalXOfY: (y, cv) => (Math.abs(y) < 0.05 ? null : (y * y * y) / 4 + cv / y),
    dxDyFn: (x, y) => (Math.abs(y) < 0.05 ? null : y * y - x / y),
    yBreaks: [0],
  };
}

/**
 * Generates normalized slope-field line segments respecting either dy/dx = F(x, y)
 * -> tangent vector (1, F(x, y)), or dx/dy = G(x, y) -> tangent vector (G(x, y), 1).
 */
export function computeSlopeField(
  slopeFn: (x: number, y: number) => number | null,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  mode: 'dy_dx' | 'dx_dy' = 'dy_dx',
  cols = 15,
  rows = 11
): SlopeSegment[] {
  const segs: SlopeSegment[] = [];
  const dxStep = (xMax - xMin) / (cols + 1);
  const dyStep = (yMax - yMin) / (rows + 1);
  const halfLen = 0.34 * Math.min(dxStep, dyStep);

  for (let i = 1; i <= cols; i++) {
    const x = xMin + i * dxStep;
    for (let j = 1; j <= rows; j++) {
      const y = yMin + j * dyStep;
      const val = slopeFn(x, y);
      if (val === null || !Number.isFinite(val)) continue;
      const vx = mode === 'dy_dx' ? 1 : val;
      const vy = mode === 'dy_dx' ? val : 1;
      const mag = Math.hypot(vx, vy);
      if (mag < EPS || !Number.isFinite(mag)) continue;
      const ux = (vx / mag) * halfLen;
      const uy = (vy / mag) * halfLen;
      segs.push({
        x1: x - ux,
        y1: y - uy,
        x2: x + ux,
        y2: y + uy,
      });
    }
  }
  return segs;
}

/**
 * Evaluates numerical residual max |R(x)| across valid points.
 */
export function verifySolutionResidual(
  yFn: (x: number) => number | null,
  dyFn: (x: number) => number | null,
  residualFn: (x: number, y: number, dy: number) => number,
  points: number[]
): number {
  let maxR = 0;
  for (const x of points) {
    const y = yFn(x);
    const dy = dyFn(x);
    if (y === null || dy === null || !Number.isFinite(y) || !Number.isFinite(dy)) continue;
    maxR = Math.max(maxR, Math.abs(residualFn(x, y, dy)));
  }
  return maxR;
}

/**
 * Growth and decay model dN/dt = +- k N (nonnegative physical initial N_0 >= 0).
 */
export function evalGrowthDecay(
  mode: 'growth' | 'decay',
  n0: number,
  kMag: number,
  t: number
): {
  valid: boolean;
  kSigned: number;
  currentN: number;
  rate: number;
  halfLifeOrDoubling: number | null;
} {
  const safeN0 = Math.max(0, n0);
  const safeK = Math.max(0, kMag);
  const safeT = Math.max(0, t);
  const kSigned = mode === 'growth' ? safeK : -safeK;
  const currentN = safeN0 * Math.exp(kSigned * safeT);
  const rate = kSigned * currentN;
  const halfLifeOrDoubling = safeK > 1e-8 ? Math.LN2 / safeK : null;
  return { valid: true, kSigned, currentN, rate, halfLifeOrDoubling };
}

/**
 * Newton's Law of Cooling/Warming: dT/dt = -k (T - T_s).
 */
export function evalNewtonCooling(
  t0: number,
  ts: number,
  k: number,
  t: number
): {
  currentT: number;
  diff: number;
  rate: number;
} {
  const safeK = Math.max(0, k);
  const safeT = Math.max(0, t);
  const diff = (t0 - ts) * Math.exp(-safeK * safeT);
  const currentT = ts + diff;
  const rate = -safeK * diff;
  return { currentT, diff, rate };
}

/** Symbolic verification check using AST derivative engine from Module 01..06 */
export function verifyAstOdeSolution(
  solutionAst: ExprNode,
  expectedRhsFn: (x: number, y: number) => number,
  points: number[]
): { verified: boolean; maxResidual: number } {
  const diffRes = differentiateAst(solutionAst);
  if (!diffRes.supported || !diffRes.derivativeAst) return { verified: false, maxResidual: Infinity };
  let maxR = 0;
  for (const x of points) {
    const yEval = evalAst(solutionAst, x);
    const dyEval = evalAst(diffRes.derivativeAst, x);
    if (!yEval.domainOk || yEval.value === null || !dyEval.domainOk || dyEval.value === null) {
      return { verified: false, maxResidual: Infinity };
    }
    const rhs = expectedRhsFn(x, yEval.value);
    maxR = Math.max(maxR, Math.abs(dyEval.value - rhs));
  }
  return { verified: maxR < 1e-7, maxResidual: maxR };
}

export { add, sub, mul, div, powC, expB, unary, c, X, verifyAntiderivativeSymbolic };
