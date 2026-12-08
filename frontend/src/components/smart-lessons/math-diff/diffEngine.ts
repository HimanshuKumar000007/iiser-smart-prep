// Shared Symbolic Differentiation & Domain Validation Engine
// Strictly uses validated AST expression trees (no eval/Function execution),
// propagates real-number domain exclusions explicitly, and generates steps from the exact AST.

export type UnaryFnName =
  | 'sin'
  | 'cos'
  | 'tan'
  | 'cot'
  | 'sec'
  | 'csc'
  | 'arcsin'
  | 'arccos'
  | 'arctan'
  | 'arccot'
  | 'arcsec'
  | 'arccsc'
  | 'exp'
  | 'ln'
  | 'sqrt'
  | 'abs'
  | 'neg';

export type ExprNode =
  | { kind: 'const'; value: number }
  | { kind: 'var'; name: 'x' }
  | { kind: 'add'; left: ExprNode; right: ExprNode }
  | { kind: 'sub'; left: ExprNode; right: ExprNode }
  | { kind: 'mul'; left: ExprNode; right: ExprNode }
  | { kind: 'div'; left: ExprNode; right: ExprNode }
  | { kind: 'powConst'; base: ExprNode; exp: number }
  | { kind: 'expBase'; base: number; power: ExprNode }
  | { kind: 'powVar'; base: ExprNode; power: ExprNode }
  | { kind: 'unary'; fn: UnaryFnName; arg: ExprNode };

export interface SymbolicEvalResult {
  value: number | null;
  domainOk: boolean;
  reason?: string;
}

export interface SymbolicDiffOutput {
  supported: boolean;
  reason?: string;
  derivativeAst?: ExprNode;
  derivativeTex: string;
  steps: string[];
  domainNotes: string[];
}

const EPS = 1e-12;

export function c(value: number): ExprNode {
  return { kind: 'const', value };
}
export const X: ExprNode = { kind: 'var', name: 'x' };
export function add(left: ExprNode, right: ExprNode): ExprNode {
  return { kind: 'add', left, right };
}
export function sub(left: ExprNode, right: ExprNode): ExprNode {
  return { kind: 'sub', left, right };
}
export function mul(left: ExprNode, right: ExprNode): ExprNode {
  return { kind: 'mul', left, right };
}
export function div(left: ExprNode, right: ExprNode): ExprNode {
  return { kind: 'div', left, right };
}
export function powC(base: ExprNode, exp: number): ExprNode {
  return { kind: 'powConst', base, exp };
}
export function expB(base: number, power: ExprNode): ExprNode {
  return { kind: 'expBase', base, power };
}
export function powV(base: ExprNode, power: ExprNode): ExprNode {
  return { kind: 'powVar', base, power };
}
export function unary(fn: UnaryFnName, arg: ExprNode): ExprNode {
  return { kind: 'unary', fn, arg };
}

export function fmtCoeff(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return 'undefined';
  if (Math.abs(v) < 1e-11) return '0';
  if (Math.abs(v - Math.round(v)) < 1e-9 && Math.abs(v) < 1e14) {
    return String(Math.round(v));
  }
  return Number(v.toFixed(digits)).toString();
}

function isConstZero(n: ExprNode): boolean {
  return n.kind === 'const' && Math.abs(n.value) < EPS;
}
function isConstOne(n: ExprNode): boolean {
  return n.kind === 'const' && Math.abs(n.value - 1) < EPS;
}

/**
 * Algebraic simplification WITHOUT dropping domain constraints:
 * Never cancels common variable factors in quotients (left/right stays explicit unless constant)!
 */
export function simplifyAst(node: ExprNode): ExprNode {
  switch (node.kind) {
    case 'const':
    case 'var':
      return node;
    case 'unary': {
      const arg = simplifyAst(node.arg);
      if (node.fn === 'neg') {
        if (arg.kind === 'const') return c(-arg.value);
        if (arg.kind === 'unary' && arg.fn === 'neg') return arg.arg;
      }
      return { kind: 'unary', fn: node.fn, arg };
    }
    case 'add': {
      const l = simplifyAst(node.left);
      const r = simplifyAst(node.right);
      if (l.kind === 'const' && r.kind === 'const') return c(l.value + r.value);
      if (isConstZero(l)) return r;
      if (isConstZero(r)) return l;
      if (r.kind === 'unary' && r.fn === 'neg') return simplifyAst(sub(l, r.arg));
      return add(l, r);
    }
    case 'sub': {
      const l = simplifyAst(node.left);
      const r = simplifyAst(node.right);
      if (l.kind === 'const' && r.kind === 'const') return c(l.value - r.value);
      if (isConstZero(r)) return l;
      if (isConstZero(l)) return simplifyAst(unary('neg', r));
      return sub(l, r);
    }
    case 'mul': {
      const l = simplifyAst(node.left);
      const r = simplifyAst(node.right);
      if (l.kind === 'const' && r.kind === 'const') return c(l.value * r.value);
      if (isConstZero(l) || isConstZero(r)) return c(0);
      if (isConstOne(l)) return r;
      if (isConstOne(r)) return l;
      if (l.kind === 'const' && Math.abs(l.value + 1) < EPS) return simplifyAst(unary('neg', r));
      if (r.kind === 'const' && Math.abs(r.value + 1) < EPS) return simplifyAst(unary('neg', l));
      // Flatten constant * (constant * expr)
      if (l.kind === 'const' && r.kind === 'mul' && r.left.kind === 'const') {
        return simplifyAst(mul(c(l.value * r.left.value), r.right));
      }
      if (r.kind === 'const' && l.kind !== 'const') {
        return simplifyAst(mul(r, l));
      }
      return mul(l, r);
    }
    case 'div': {
      const l = simplifyAst(node.left);
      const r = simplifyAst(node.right);
      if (isConstOne(r)) return l;
      if (l.kind === 'const' && r.kind === 'const' && Math.abs(r.value) > EPS) {
        if (Number.isInteger(l.value / r.value)) return c(l.value / r.value);
      }
      // NOTE: Deliberately preserve div(0, u) vs cancelling u/u only when r is nonzero constant,
      // so zero-denominator restrictions on variables are never silently erased.
      return div(l, r);
    }
    case 'powConst': {
      const b = simplifyAst(node.base);
      if (Math.abs(node.exp - 1) < EPS) return b;
      if (Math.abs(node.exp) < EPS && b.kind === 'const' && Math.abs(b.value) > EPS) return c(1);
      if (b.kind === 'const') {
        const val = Math.pow(b.value, node.exp);
        if (Number.isFinite(val)) return c(val);
      }
      return powC(b, node.exp);
    }
    case 'expBase':
      return expB(node.base, simplifyAst(node.power));
    case 'powVar':
      return powV(simplifyAst(node.base), simplifyAst(node.power));
  }
}

export function evalAst(node: ExprNode, x: number): SymbolicEvalResult {
  if (!Number.isFinite(x)) return { value: null, domainOk: false, reason: 'Input x is not finite.' };

  switch (node.kind) {
    case 'const':
      return { value: node.value, domainOk: true };
    case 'var':
      return { value: x, domainOk: true };
    case 'add': {
      const l = evalAst(node.left, x);
      const r = evalAst(node.right, x);
      if (!l.domainOk || !r.domainOk || l.value === null || r.value === null) {
        return { value: null, domainOk: false, reason: l.reason ?? r.reason };
      }
      const v = l.value + r.value;
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'Overflow' };
    }
    case 'sub': {
      const l = evalAst(node.left, x);
      const r = evalAst(node.right, x);
      if (!l.domainOk || !r.domainOk || l.value === null || r.value === null) {
        return { value: null, domainOk: false, reason: l.reason ?? r.reason };
      }
      const v = l.value - r.value;
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'Overflow' };
    }
    case 'mul': {
      const l = evalAst(node.left, x);
      const r = evalAst(node.right, x);
      if (!l.domainOk || !r.domainOk || l.value === null || r.value === null) {
        return { value: null, domainOk: false, reason: l.reason ?? r.reason };
      }
      const v = l.value * r.value;
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'Overflow' };
    }
    case 'div': {
      const l = evalAst(node.left, x);
      const r = evalAst(node.right, x);
      if (!l.domainOk || !r.domainOk || l.value === null || r.value === null) {
        return { value: null, domainOk: false, reason: l.reason ?? r.reason };
      }
      if (Math.abs(r.value) < 1e-12) {
        return { value: null, domainOk: false, reason: 'Division by zero is outside the domain.' };
      }
      const v = l.value / r.value;
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'Overflow' };
    }
    case 'powConst': {
      const b = evalAst(node.base, x);
      if (!b.domainOk || b.value === null) return b;
      const p = node.exp;
      if (p < 0 && Math.abs(b.value) < 1e-12) {
        return { value: null, domainOk: false, reason: 'Zero base raised to negative power is undefined.' };
      }
      if (!Number.isInteger(p) && b.value < 0) {
        // Explicit check for odd-denominator rational powers like 1/3 vs general fractional
        const inv = 1 / p;
        if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.abs(Math.round(inv) % 2) === 1) {
          const v = -Math.pow(-b.value, p);
          return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false };
        }
        return { value: null, domainOk: false, reason: 'Even or irrational fractional power requires nonnegative base.' };
      }
      const v = Math.pow(b.value, p);
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false };
    }
    case 'expBase': {
      if (node.base <= 0) return { value: null, domainOk: false, reason: 'Exponential base must be strictly positive.' };
      const p = evalAst(node.power, x);
      if (!p.domainOk || p.value === null) return p;
      const v = Math.pow(node.base, p.value);
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'Exponential overflow' };
    }
    case 'powVar': {
      const b = evalAst(node.base, x);
      const p = evalAst(node.power, x);
      if (!b.domainOk || !p.domainOk || b.value === null || p.value === null) {
        return { value: null, domainOk: false, reason: b.reason ?? p.reason };
      }
      if (b.value <= 0) {
        return { value: null, domainOk: false, reason: 'Variable-exponent power u(x)^v(x) requires u(x) > 0.' };
      }
      const v = Math.pow(b.value, p.value);
      return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false };
    }
    case 'unary': {
      const a = evalAst(node.arg, x);
      if (!a.domainOk || a.value === null) return a;
      const u = a.value;
      switch (node.fn) {
        case 'neg':
          return { value: -u, domainOk: true };
        case 'sin':
          return { value: Math.sin(u), domainOk: true };
        case 'cos':
          return { value: Math.cos(u), domainOk: true };
        case 'tan':
          if (Math.abs(Math.cos(u)) < 1e-8) return { value: null, domainOk: false, reason: 'tan(u) undefined where cos(u) = 0.' };
          return { value: Math.tan(u), domainOk: true };
        case 'cot':
          if (Math.abs(Math.sin(u)) < 1e-8) return { value: null, domainOk: false, reason: 'cot(u) undefined where sin(u) = 0.' };
          return { value: Math.cos(u) / Math.sin(u), domainOk: true };
        case 'sec':
          if (Math.abs(Math.cos(u)) < 1e-8) return { value: null, domainOk: false, reason: 'sec(u) undefined where cos(u) = 0.' };
          return { value: 1 / Math.cos(u), domainOk: true };
        case 'csc':
          if (Math.abs(Math.sin(u)) < 1e-8) return { value: null, domainOk: false, reason: 'csc(u) undefined where sin(u) = 0.' };
          return { value: 1 / Math.sin(u), domainOk: true };
        case 'arcsin':
          if (u < -1 || u > 1) return { value: null, domainOk: false, reason: 'arcsin(u) requires -1 ≤ u ≤ 1.' };
          return { value: Math.asin(u), domainOk: true };
        case 'arccos':
          if (u < -1 || u > 1) return { value: null, domainOk: false, reason: 'arccos(u) requires -1 ≤ u ≤ 1.' };
          return { value: Math.acos(u), domainOk: true };
        case 'arctan':
          return { value: Math.atan(u), domainOk: true };
        case 'arccot':
          // Standard NCERT principal branch (0, pi): pi/2 - atan(u)
          return { value: Math.PI / 2 - Math.atan(u), domainOk: true };
        case 'arcsec':
          if (Math.abs(u) < 1) return { value: null, domainOk: false, reason: 'arcsec(u) requires |u| ≥ 1.' };
          return { value: Math.acos(1 / u), domainOk: true };
        case 'arccsc':
          if (Math.abs(u) < 1) return { value: null, domainOk: false, reason: 'arccsc(u) requires |u| ≥ 1.' };
          return { value: Math.asin(1 / u), domainOk: true };
        case 'exp': {
          const v = Math.exp(u);
          return Number.isFinite(v) ? { value: v, domainOk: true } : { value: null, domainOk: false, reason: 'exp overflow' };
        }
        case 'ln':
          if (u <= 0) return { value: null, domainOk: false, reason: 'ln(u) requires u > 0.' };
          return { value: Math.log(u), domainOk: true };
        case 'sqrt':
          if (u < 0) return { value: null, domainOk: false, reason: 'sqrt(u) requires u ≥ 0.' };
          return { value: Math.sqrt(u), domainOk: true };
        case 'abs':
          return { value: Math.abs(u), domainOk: true };
      }
    }
  }
}

export function astToTex(node: ExprNode): string {
  switch (node.kind) {
    case 'const':
      if (Math.abs(node.value - Math.E) < 1e-10) return 'e';
      if (Math.abs(node.value - Math.PI) < 1e-10) return String.raw`\pi`;
      return fmtCoeff(node.value);
    case 'var':
      return 'x';
    case 'add':
      return `${astToTex(node.left)} + ${astToTex(node.right)}`;
    case 'sub': {
      const rTex = astToTex(node.right);
      const wrapR = node.right.kind === 'add' || node.right.kind === 'sub' ? `(${rTex})` : rTex;
      return `${astToTex(node.left)} - ${wrapR}`;
    }
    case 'mul': {
      const wrap = (n: ExprNode) =>
        n.kind === 'add' || n.kind === 'sub' ? `(${astToTex(n)})` : astToTex(n);
      if (node.left.kind === 'const' && (node.right.kind === 'var' || node.right.kind === 'powConst' || node.right.kind === 'unary')) {
        return `${fmtCoeff(node.left.value)}${astToTex(node.right)}`;
      }
      return `${wrap(node.left)} \\cdot ${wrap(node.right)}`;
    }
    case 'div':
      return String.raw`\frac{${astToTex(node.left)}}{${astToTex(node.right)}}`;
    case 'powConst': {
      const baseTex =
        node.base.kind === 'var' || node.base.kind === 'const'
          ? astToTex(node.base)
          : `(${astToTex(node.base)})`;
      return `${baseTex}^{${fmtCoeff(node.exp)}}`;
    }
    case 'expBase': {
      const bStr = Math.abs(node.base - Math.E) < 1e-10 ? 'e' : fmtCoeff(node.base);
      return `${bStr}^{${astToTex(node.power)}}`;
    }
    case 'powVar':
      return `(${astToTex(node.base)})^{${astToTex(node.power)}}`;
    case 'unary': {
      const argTex = astToTex(node.arg);
      switch (node.fn) {
        case 'neg':
          return node.arg.kind === 'add' || node.arg.kind === 'sub' ? `-(${argTex})` : `-${argTex}`;
        case 'sqrt':
          return String.raw`\sqrt{${argTex}}`;
        case 'abs':
          return String.raw`\left|${argTex}\right|`;
        case 'exp':
          return `e^{${argTex}}`;
        case 'ln':
          return String.raw`\ln(${argTex})`;
        case 'arccot':
          return String.raw`\operatorname{arccot}(${argTex})`;
        case 'arcsec':
          return String.raw`\operatorname{arcsec}(${argTex})`;
        case 'arccsc':
          return String.raw`\operatorname{arccsc}(${argTex})`;
        default:
          return `\\${node.fn}(${argTex})`;
      }
    }
  }
}

/**
 * Computes exact symbolic derivative from the AST, collecting domain warnings and derivation steps.
 */
export function differentiateAst(rawNode: ExprNode): SymbolicDiffOutput {
  const node = simplifyAst(rawNode);
  const steps: string[] = [];
  const domainNotes: string[] = [];

  function rec(n: ExprNode): ExprNode {
    switch (n.kind) {
      case 'const':
        return c(0);
      case 'var':
        return c(1);
      case 'add': {
        steps.push(`Sum rule on (${astToTex(n.left)}) + (${astToTex(n.right)})`);
        return add(rec(n.left), rec(n.right));
      }
      case 'sub': {
        steps.push(`Difference rule on (${astToTex(n.left)}) - (${astToTex(n.right)})`);
        return sub(rec(n.left), rec(n.right));
      }
      case 'mul': {
        if (n.left.kind === 'const') {
          steps.push(`Constant multiple rule with factor ${fmtCoeff(n.left.value)}`);
          return mul(n.left, rec(n.right));
        }
        if (n.right.kind === 'const') {
          steps.push(`Constant multiple rule with factor ${fmtCoeff(n.right.value)}`);
          return mul(n.right, rec(n.left));
        }
        steps.push(`Product rule: d/dx[u·v] = u'·v + u·v' with u = ${astToTex(n.left)}, v = ${astToTex(n.right)}`);
        return add(mul(rec(n.left), n.right), mul(n.left, rec(n.right)));
      }
      case 'div': {
        domainNotes.push(`Denominator ${astToTex(n.right)} ≠ 0 required in both original function and derivative.`);
        steps.push(`Quotient rule: (u'v - uv') / v² with u = ${astToTex(n.left)}, v = ${astToTex(n.right)}`);
        return div(sub(mul(rec(n.left), n.right), mul(n.left, rec(n.right))), powC(n.right, 2));
      }
      case 'powConst': {
        if (n.exp === 0) return c(0);
        if (!Number.isInteger(n.exp)) {
          domainNotes.push(`Non-integer power exponent ${fmtCoeff(n.exp)} requires restricted real-base domain analysis.`);
        } else if (n.exp < 0) {
          domainNotes.push(`Negative power ${fmtCoeff(n.exp)} excludes points where base ${astToTex(n.base)} = 0.`);
        }
        const outer = mul(c(n.exp), powC(n.base, n.exp - 1));
        if (n.base.kind === 'var') {
          steps.push(`Power rule: d/dx[x^{${fmtCoeff(n.exp)}}] = ${fmtCoeff(n.exp)}x^{${fmtCoeff(n.exp - 1)}}`);
          return outer;
        }
        steps.push(`Chain + Power rule on (${astToTex(n.base)})^{${fmtCoeff(n.exp)}}`);
        return mul(outer, rec(n.base));
      }
      case 'expBase': {
        if (n.base <= 0) {
          throw new Error('Exponential base must be strictly positive.');
        }
        steps.push(`General exponential rule on ${fmtCoeff(n.base)}^{${astToTex(n.power)}}`);
        const baseFn = expB(n.base, n.power);
        const factor = Math.abs(n.base - Math.E) < 1e-10 ? c(1) : unary('ln', c(n.base));
        return mul(mul(baseFn, factor), rec(n.power));
      }
      case 'powVar': {
        domainNotes.push(`Logarithmic differentiation of (${astToTex(n.base)})^{${astToTex(n.power)}} requires ${astToTex(n.base)} > 0.`);
        steps.push(`Logarithmic differentiation: y' = u^v · [v' ln(u) + v · (u'/u)]`);
        const term1 = mul(rec(n.power), unary('ln', n.base));
        const term2 = mul(n.power, div(rec(n.base), n.base));
        return mul(n, add(term1, term2));
      }
      case 'unary': {
        const u = n.arg;
        const du = rec(u);
        const applyChain = (outerDeriv: ExprNode) => (u.kind === 'var' ? outerDeriv : mul(outerDeriv, du));

        switch (n.fn) {
          case 'neg':
            return unary('neg', du);
          case 'sin':
            steps.push(`d/du[sin(u)] = cos(u)`);
            return applyChain(unary('cos', u));
          case 'cos':
            steps.push(`d/du[cos(u)] = -sin(u)`);
            return applyChain(unary('neg', unary('sin', u)));
          case 'tan':
            domainNotes.push(`tan(${astToTex(u)}) & sec²(${astToTex(u)}) exclude cos(${astToTex(u)}) = 0.`);
            steps.push(`d/du[tan(u)] = sec²(u)`);
            return applyChain(powC(unary('sec', u), 2));
          case 'cot':
            domainNotes.push(`cot(${astToTex(u)}) & csc²(${astToTex(u)}) exclude sin(${astToTex(u)}) = 0.`);
            steps.push(`d/du[cot(u)] = -csc²(u)`);
            return applyChain(unary('neg', powC(unary('csc', u), 2)));
          case 'sec':
            domainNotes.push(`sec(${astToTex(u)}) excludes cos(${astToTex(u)}) = 0.`);
            steps.push(`d/du[sec(u)] = sec(u)tan(u)`);
            return applyChain(mul(unary('sec', u), unary('tan', u)));
          case 'csc':
            domainNotes.push(`csc(${astToTex(u)}) excludes sin(${astToTex(u)}) = 0.`);
            steps.push(`d/du[csc(u)] = -csc(u)cot(u)`);
            return applyChain(unary('neg', mul(unary('csc', u), unary('cot', u))));
          case 'arcsin':
            domainNotes.push(`Finite derivative of arcsin(${astToTex(u)}) requires |${astToTex(u)}| < 1.`);
            steps.push(`d/du[arcsin(u)] = 1/√(1 - u²)`);
            return applyChain(div(c(1), unary('sqrt', sub(c(1), powC(u, 2)))));
          case 'arccos':
            domainNotes.push(`Finite derivative of arccos(${astToTex(u)}) requires |${astToTex(u)}| < 1.`);
            steps.push(`d/du[arccos(u)] = -1/√(1 - u²)`);
            return applyChain(div(c(-1), unary('sqrt', sub(c(1), powC(u, 2)))));
          case 'arctan':
            steps.push(`d/du[arctan(u)] = 1/(1 + u²)`);
            return applyChain(div(c(1), add(c(1), powC(u, 2))));
          case 'arccot':
            domainNotes.push(`Standard NCERT decreasing branch: d/du[arccot(u)] = -1/(1 + u²).`);
            steps.push(`d/du[arccot(u)] = -1/(1 + u²)`);
            return applyChain(div(c(-1), add(c(1), powC(u, 2))));
          case 'arcsec':
            domainNotes.push(`Finite derivative of arcsec(${astToTex(u)}) requires |${astToTex(u)}| > 1.`);
            steps.push(`d/du[arcsec(u)] = 1/(|u|√(u² - 1))`);
            return applyChain(div(c(1), mul(unary('abs', u), unary('sqrt', sub(powC(u, 2), c(1))))));
          case 'arccsc':
            domainNotes.push(`Finite derivative of arccsc(${astToTex(u)}) requires |${astToTex(u)}| > 1.`);
            steps.push(`d/du[arccsc(u)] = -1/(|u|√(u² - 1))`);
            return applyChain(div(c(-1), mul(unary('abs', u), unary('sqrt', sub(powC(u, 2), c(1))))));
          case 'exp':
            steps.push(`d/du[e^u] = e^u`);
            return applyChain(unary('exp', u));
          case 'ln':
            domainNotes.push(`ln(${astToTex(u)}) requires ${astToTex(u)} > 0.`);
            steps.push(`d/du[ln(u)] = 1/u`);
            return applyChain(div(c(1), u));
          case 'sqrt':
            domainNotes.push(`Finite derivative of √(${astToTex(u)}) requires ${astToTex(u)} > 0.`);
            steps.push(`d/du[√u] = 1/(2√u)`);
            return applyChain(div(c(1), mul(c(2), unary('sqrt', u))));
          case 'abs':
            domainNotes.push(`|${astToTex(u)}| has a corner discontinuity in its derivative whenever ${astToTex(u)} = 0.`);
            steps.push(`d/du[|u|] = u/|u| for u ≠ 0`);
            return applyChain(div(u, unary('abs', u)));
        }
      }
    }
  }

  try {
    const rawDeriv = rec(node);
    const derivativeAst = simplifyAst(rawDeriv);
    return {
      supported: true,
      derivativeAst,
      derivativeTex: astToTex(derivativeAst),
      steps: Array.from(new Set(steps)),
      domainNotes: Array.from(new Set(domainNotes)),
    };
  } catch (err) {
    return {
      supported: false,
      reason: err instanceof Error ? err.message : 'Unsupported expression structure.',
      derivativeTex: '\\text{Unsupported}',
      steps,
      domainNotes,
    };
  }
}

/**
 * Evaluates a polynomial defined in ascending powers [a0, a1, a2, ...] along with its 1st & 2nd derivatives.
 */
export function evalPolyWithDerivatives(coeffsAsc: number[], x: number): {
  f: number;
  f1: number;
  f2: number;
} {
  let f = 0;
  let f1 = 0;
  let f2 = 0;
  for (let i = 0; i < coeffsAsc.length; i++) {
    const a = coeffsAsc[i];
    f += a * Math.pow(x, i);
    if (i >= 1) f1 += i * a * Math.pow(x, i - 1);
    if (i >= 2) f2 += i * (i - 1) * a * Math.pow(x, i - 2);
  }
  return { f, f1, f2 };
}

/**
 * One-sided difference quotient diagnostic near x = a (only for non-zero h, never h = 0).
 */
export function diffQuotientDiagnostic(
  fn: (x: number) => number | null,
  a: number,
  h = 1e-5
): { leftSlope: number | null; rightSlope: number | null; isDifferentiableEstimate: boolean } {
  const fa = fn(a);
  if (fa === null || !Number.isFinite(fa)) {
    return { leftSlope: null, rightSlope: null, isDifferentiableEstimate: false };
  }
  const fl = fn(a - h);
  const fr = fn(a + h);
  const leftSlope = fl !== null && Number.isFinite(fl) ? (fa - fl) / h : null;
  const rightSlope = fr !== null && Number.isFinite(fr) ? (fr - fa) / h : null;
  const bothOk = leftSlope !== null && rightSlope !== null && Number.isFinite(leftSlope) && Number.isFinite(rightSlope);
  const isDifferentiableEstimate = bothOk && Math.abs((leftSlope as number) - (rightSlope as number)) < 1e-2;
  return { leftSlope, rightSlope, isDifferentiableEstimate };
}
