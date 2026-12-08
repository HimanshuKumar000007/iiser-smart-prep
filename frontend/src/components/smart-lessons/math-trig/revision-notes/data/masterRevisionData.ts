import {
  FormulaItem,
  ConceptTrapItem,
  TrigGraphPropertyRow,
  InverseTrigMasterRow,
  DecisionTreeNode,
} from '../types';

// ── A. ANGLE CONVERSION CHEAT SHEET ──────────────────────────────────────────
export const ANGLE_CONVERSION_SHEET: FormulaItem[] = [
  {
    id: 'acs-01',
    title: 'Basic Degree-Radian Conversion',
    latex: '180^\\circ = \\pi \\text{ rad} \\iff 1\\text{ rad} = \\frac{180^\\circ}{\\pi} \\approx 57.296^\\circ, \\quad 1^\\circ = \\frac{\\pi}{180} \\text{ rad} \\approx 0.0175 \\text{ rad}',
    meaning: 'Multiply degrees by π/180 to obtain radians. Multiply radians by 180/π to obtain degrees.',
  },
  {
    id: 'acs-02',
    title: 'Arc Length & Sector Area',
    latex: 's = r\\theta, \\quad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rs, \\quad A_{\\text{segment}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)',
    condition: '\\theta \\text{ MUST be in radians with } \\theta > 0.',
  },
  {
    id: 'acs-03',
    title: 'Coterminal Angle Identity',
    latex: '\\theta_{\\text{coterminal}} = \\theta + 2k\\pi \\text{ rad} = \\theta + k \\cdot 360^\\circ, \\quad k \\in \\mathbb{Z}',
    meaning: 'Coterminal angles share the exact same terminal side and trigonometric values.',
  },
  {
    id: 'acs-04',
    title: 'Sexagesimal Subdivisions',
    latex: '1^\\circ = 60\' \\text{ (arcminutes)}, \\quad 1\' = 60\'\' \\text{ (arcseconds)} \\implies 1^\\circ = 3600\'\'',
  },
];

// ── B. STANDARD VALUE TABLE ROWS ─────────────────────────────────────────────
export interface StandardTrigRow {
  deg: string;
  rad: string;
  sin: string;
  cos: string;
  tan: string;
  csc: string;
  sec: string;
  cot: string;
}

export const STANDARD_TRIG_TABLE: StandardTrigRow[] = [
  { deg: '0°', rad: '0', sin: '0', cos: '1', tan: '0', csc: 'Undef', sec: '1', cot: 'Undef' },
  { deg: '30°', rad: '\\pi/6', sin: '1/2', cos: '\\sqrt{3}/2', tan: '1/\\sqrt{3}', csc: '2', sec: '2/\\sqrt{3}', cot: '\\sqrt{3}' },
  { deg: '45°', rad: '\\pi/4', sin: '1/\\sqrt{2}', cos: '1/\\sqrt{2}', tan: '1', csc: '\\sqrt{2}', sec: '\\sqrt{2}', cot: '1' },
  { deg: '60°', rad: '\\pi/3', sin: '\\sqrt{3}/2', cos: '1/2', tan: '\\sqrt{3}', csc: '2/\\sqrt{3}', sec: '2', cot: '1/\\sqrt{3}' },
  { deg: '90°', rad: '\\pi/2', sin: '1', cos: '0', tan: 'Undef', csc: '1', sec: 'Undef', cot: '0' },
  { deg: '120°', rad: '2\\pi/3', sin: '\\sqrt{3}/2', cos: '-1/2', tan: '-\\sqrt{3}', csc: '2/\\sqrt{3}', sec: '-2', cot: '-1/\\sqrt{3}' },
  { deg: '135°', rad: '3\\pi/4', sin: '1/\\sqrt{2}', cos: '-1/\\sqrt{2}', tan: '-1', csc: '\\sqrt{2}', sec: '-\\sqrt{2}', cot: '-1' },
  { deg: '150°', rad: '5\\pi/6', sin: '1/2', cos: '-\\sqrt{3}/2', tan: '-1/\\sqrt{3}', csc: '2', sec: '-2/\\sqrt{3}', cot: '-\\sqrt{3}' },
  { deg: '180°', rad: '\\pi', sin: '0', cos: '-1', tan: '0', csc: 'Undef', sec: '-1', cot: 'Undef' },
  { deg: '210°', rad: '7\\pi/6', sin: '-1/2', cos: '-\\sqrt{3}/2', tan: '1/\\sqrt{3}', csc: '-2', sec: '-2/\\sqrt{3}', cot: '\\sqrt{3}' },
  { deg: '225°', rad: '5\\pi/4', sin: '-1/\\sqrt{2}', cos: '-1/\\sqrt{2}', tan: '1', csc: '-\\sqrt{2}', sec: '-\\sqrt{2}', cot: '1' },
  { deg: '240°', rad: '4\\pi/3', sin: '-\\sqrt{3}/2', cos: '-1/2', tan: '\\sqrt{3}', csc: '-2/\\sqrt{3}', sec: '-2', cot: '1/\\sqrt{3}' },
  { deg: '270°', rad: '3\\pi/2', sin: '-1', cos: '0', tan: 'Undef', csc: '-1', sec: 'Undef', cot: '0' },
  { deg: '300°', rad: '5\\pi/3', sin: '-\\sqrt{3}/2', cos: '1/2', tan: '-\\sqrt{3}', csc: '-2/\\sqrt{3}', sec: '2', cot: '-1/\\sqrt{3}' },
  { deg: '315°', rad: '7\\pi/4', sin: '-1/\\sqrt{2}', cos: '1/\\sqrt{2}', tan: '-1', csc: '-\\sqrt{2}', sec: '\\sqrt{2}', cot: '-1' },
  { deg: '330°', rad: '11\\pi/6', sin: '-1/2', cos: '\\sqrt{3}/2', tan: '-1/\\sqrt{3}', csc: '-2', sec: '2/\\sqrt{3}', cot: '-\\sqrt{3}' },
  { deg: '360°', rad: '2\\pi', sin: '0', cos: '1', tan: '0', csc: 'Undef', sec: '1', cot: 'Undef' },
];

// ── C. TRIGONOMETRIC IDENTITY VAULT ──────────────────────────────────────────
export const MASTER_IDENTITY_VAULT: FormulaItem[] = [
  {
    id: 'miv-01',
    title: 'Fundamental Pythagorean Identities',
    latex: '\\sin^2 x + \\cos^2 x = 1, \\quad 1 + \\tan^2 x = \\sec^2 x, \\quad 1 + \\cot^2 x = \\csc^2 x',
    condition: 'tan, sec require cos x ≠ 0; cot, csc require sin x ≠ 0.',
  },
  {
    id: 'miv-02',
    title: 'Reciprocal Factorization Pairs',
    latex: '(\\sec x - \\tan x)(\\sec x + \\tan x) = 1, \\quad (\\csc x - \\cot x)(\\csc x + \\cot x) = 1',
    meaning: 'If sec x + tan x = k, then sec x − tan x = 1/k.',
  },
  {
    id: 'miv-03',
    title: 'Compound Angle Formulas',
    latex: '\\begin{aligned} &\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B \\\\ &\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B \\\\ &\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B} \\end{aligned}',
  },
  {
    id: 'miv-04',
    title: 'Double-Angle Formulas',
    latex: '\\sin 2x = 2\\sin x\\cos x = \\frac{2t}{1+t^2}, \\quad \\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x = \\frac{1-t^2}{1+t^2}',
    condition: 't = \\tan x.',
  },
  {
    id: 'miv-05',
    title: 'Power-Reduction / Half-Angle Formulas',
    latex: '\\sin^2\\left(\\frac{x}{2}\\right) = \\frac{1 - \\cos x}{2}, \\quad \\cos^2\\left(\\frac{x}{2}\\right) = \\frac{1 + \\cos x}{2}, \\quad \\tan\\left(\\frac{x}{2}\\right) = \\frac{\\sin x}{1 + \\cos x} = \\frac{1 - \\cos x}{\\sin x}',
  },
  {
    id: 'miv-06',
    title: 'Triple-Angle Identities',
    latex: '\\sin 3x = 3\\sin x - 4\\sin^3 x, \\quad \\cos 3x = 4\\cos^3 x - 3\\cos x, \\quad \\tan 3x = \\frac{3\\tan x - \\tan^3 x}{1 - 3\\tan^2 x}',
  },
  {
    id: 'miv-07',
    title: 'Product-to-Sum Formulas',
    latex: '\\begin{aligned} &2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B) \\\\ &2\\cos A\\sin B = \\sin(A+B) - \\sin(A-B) \\\\ &2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B) \\\\ &2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B) \\end{aligned}',
  },
  {
    id: 'miv-08',
    title: 'Sum-to-Product (C-D) Formulas',
    latex: '\\begin{aligned} &\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}, \\quad \\sin C - \\sin D = 2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2} \\\\ &\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}, \\quad \\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2} \\end{aligned}',
  },
];

// ── D. GRAPH PROPERTIES MASTER TABLE ─────────────────────────────────────────
export const GRAPH_PROPERTIES_TABLE: TrigGraphPropertyRow[] = [
  {
    fn: '\\sin x',
    domain: '\\mathbb{R}',
    range: '[-1, 1]',
    period: '2\\pi',
    symmetry: 'Odd (Origin)',
    zeros: 'x = n\\pi',
    asymptotes: 'None',
  },
  {
    fn: '\\cos x',
    domain: '\\mathbb{R}',
    range: '[-1, 1]',
    period: '2\\pi',
    symmetry: 'Even (y-axis)',
    zeros: 'x = (2n+1)\\frac{\\pi}{2}',
    asymptotes: 'None',
  },
  {
    fn: '\\tan x',
    domain: '\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}',
    range: '\\mathbb{R}',
    period: '\\pi',
    symmetry: 'Odd (Origin)',
    zeros: 'x = n\\pi',
    asymptotes: 'x = (2n+1)\\frac{\\pi}{2}',
  },
  {
    fn: '\\cot x',
    domain: '\\mathbb{R} \\setminus \\{n\\pi\\}',
    range: '\\mathbb{R}',
    period: '\\pi',
    symmetry: 'Odd (Origin)',
    zeros: 'x = (2n+1)\\frac{\\pi}{2}',
    asymptotes: 'x = n\\pi',
  },
  {
    fn: '\\sec x',
    domain: '\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}',
    range: '(-\\infty, -1] \\cup [1, \\infty)',
    period: '2\\pi',
    symmetry: 'Even (y-axis)',
    zeros: 'None',
    asymptotes: 'x = (2n+1)\\frac{\\pi}{2}',
  },
  {
    fn: '\\csc x',
    domain: '\\mathbb{R} \\setminus \\{n\\pi\\}',
    range: '(-\\infty, -1] \\cup [1, \\infty)',
    period: '2\\pi',
    symmetry: 'Odd (Origin)',
    zeros: 'None',
    asymptotes: 'x = n\\pi',
  },
];

// ── E. EQUATION CHEAT SHEET & DECISION TREE ──────────────────────────────────
export const EQUATION_CHEAT_SHEET: FormulaItem[] = [
  {
    id: 'eq-sin',
    title: 'General Solution: sin x = sin α',
    latex: 'x = n\\pi + (-1)^n\\alpha, \\quad n \\in \\mathbb{Z}, \\; \\alpha \\in [-\\pi/2, \\pi/2]',
  },
  {
    id: 'eq-cos',
    title: 'General Solution: cos x = cos α',
    latex: 'x = 2n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}, \\; \\alpha \\in [0, \\pi]',
  },
  {
    id: 'eq-tan',
    title: 'General Solution: tan x = tan α',
    latex: 'x = n\\pi + \\alpha, \\quad n \\in \\mathbb{Z}, \\; \\alpha \\in (-\\pi/2, \\pi/2)',
  },
  {
    id: 'eq-squares',
    title: 'General Solution: sin²x = sin²α / cos²x = cos²α / tan²x = tan²α',
    latex: 'x = n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}',
  },
  {
    id: 'eq-linear-aux',
    title: 'Auxiliary Method: a sin x + b cos x = c',
    latex: '\\sqrt{a^2+b^2}\\sin(x + \\varphi) = c \\implies \\sin(x + \\varphi) = \\frac{c}{\\sqrt{a^2+b^2}}, \\quad \\text{Real roots exist } \\iff c^2 \\le a^2 + b^2',
  },
];

export const DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-01',
    question: 'Can the equation be easily factored into linear trigonometric terms?',
    detail: 'E.g., sin 2x − cos x = 0 ⇒ cos x(2 sin x − 1) = 0.',
    yesNext: 'rec-factor',
    noNext: 'dt-02',
  },
  {
    id: 'dt-02',
    question: 'Is it a linear combination of sin x and cos x (a sin x + b cos x = c)?',
    detail: 'First-degree in both sin x and cos x.',
    yesNext: 'rec-aux',
    noNext: 'dt-03',
  },
  {
    id: 'dt-03',
    question: 'Is it a quadratic equation in a single function (e.g. 2 cos²x + 3 sin x − 3 = 0)?',
    detail: 'Contains squared terms and linear terms.',
    yesNext: 'rec-quadratic',
    noNext: 'dt-04',
  },
  {
    id: 'dt-04',
    question: 'Does it contain a sum or difference of sinusoids (e.g. sin 5x + sin x = sin 3x)?',
    detail: 'Multiple frequencies of the same function.',
    yesNext: 'rec-cd',
    noNext: 'rec-weierstrass',
  },
];

// ── F. INVERSE TRIGONOMETRIC MASTER TABLE ─────────────────────────────────────
export const INVERSE_TRIG_TABLE: InverseTrigMasterRow[] = [
  {
    fn: '\\sin^{-1}x',
    domain: '[-1, 1]',
    range: '[-\\pi/2, \\pi/2]',
    monotonicity: 'Strictly Increasing',
    oddEven: 'Odd: \\sin^{-1}(-x) = -\\sin^{-1}x',
    keyValues: '\\sin^{-1}(1/2)=\\pi/6, \\; \\sin^{-1}(-1)=-\\pi/2',
    asymptotes: 'None (vertical tangents at x = ±1)',
  },
  {
    fn: '\\cos^{-1}x',
    domain: '[-1, 1]',
    range: '[0, \\pi]',
    monotonicity: 'Strictly Decreasing',
    oddEven: 'Neither: \\cos^{-1}(-x) = \\pi - \\cos^{-1}x',
    keyValues: '\\cos^{-1}(1/2)=\\pi/3, \\; \\cos^{-1}(-1/2)=2\\pi/3',
    asymptotes: 'None (symmetric about (0, π/2))',
  },
  {
    fn: '\\tan^{-1}x',
    domain: '\\mathbb{R}',
    range: '(-\\pi/2, \\pi/2)',
    monotonicity: 'Strictly Increasing',
    oddEven: 'Odd: \\tan^{-1}(-x) = -\\tan^{-1}x',
    keyValues: '\\tan^{-1}(1)=\\pi/4, \\; \\tan^{-1}(\\sqrt{3})=\\pi/3',
    asymptotes: 'Horizontal: y = \\pm\\pi/2',
  },
  {
    fn: '\\cot^{-1}x',
    domain: '\\mathbb{R}',
    range: '(0, \\pi)',
    monotonicity: 'Strictly Decreasing',
    oddEven: 'Neither: \\cot^{-1}(-x) = \\pi - \\cot^{-1}x',
    keyValues: '\\cot^{-1}(1)=\\pi/4, \\; \\cot^{-1}(-\\sqrt{3})=5\\pi/6',
    asymptotes: 'Horizontal: y = 0 \\text{ and } y = \\pi',
  },
  {
    fn: '\\sec^{-1}x',
    domain: '(-\\infty, -1] \\cup [1, \\infty)',
    range: '[0, \\pi] \\setminus \\{\\pi/2\\}',
    monotonicity: 'Increasing on each branch',
    oddEven: 'Neither: \\sec^{-1}(-x) = \\pi - \\sec^{-1}x',
    keyValues: '\\sec^{-1}(2)=\\pi/3, \\; \\sec^{-1}(-2)=2\\pi/3',
    asymptotes: 'Horizontal: y = \\pi/2',
  },
  {
    fn: '\\csc^{-1}x',
    domain: '(-\\infty, -1] \\cup [1, \\infty)',
    range: '[-\\pi/2, \\pi/2] \\setminus \\{0\\}',
    monotonicity: 'Decreasing on each branch',
    oddEven: 'Odd: \\csc^{-1}(-x) = -\\csc^{-1}x',
    keyValues: '\\csc^{-1}(2)=\\pi/6, \\; \\csc^{-1}(-2)=-\\pi/6',
    asymptotes: 'Horizontal: y = 0',
  },
];

// ── G. INVERSE TRIGONOMETRIC IDENTITY VAULT ──────────────────────────────────
export const INVERSE_IDENTITY_VAULT: FormulaItem[] = [
  {
    id: 'iiv-01',
    title: 'Complementary Identities',
    latex: '\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2} \\; (x \\in [-1, 1]), \\quad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2} \\; (x \\in \\mathbb{R}), \\quad \\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2} \\; (|x| \\ge 1)',
  },
  {
    id: 'iiv-02',
    title: 'Inverse Tangent Addition (3 Cases)',
    latex: '\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy < 1 \\\\ \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x > 0, \\; y > 0 \\\\ -\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x < 0, \\; y < 0 \\end{cases}',
  },
  {
    id: 'iiv-03',
    title: 'Reciprocal Inversion Identities',
    latex: '\\csc^{-1}x = \\sin^{-1}\\left(\\frac{1}{x}\\right), \\; \\sec^{-1}x = \\cos^{-1}\\left(\\frac{1}{x}\\right); \\quad \\cot^{-1}x = \\begin{cases} \\tan^{-1}\\left(\\frac{1}{x}\\right) & x > 0 \\\\ \\pi + \\tan^{-1}\\left(\\frac{1}{x}\\right) & x < 0 \\end{cases}',
  },
  {
    id: 'iiv-04',
    title: 'Composite Inversion Simplifications',
    latex: '\\cos(\\sin^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\cos^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\tan^{-1}x) = \\frac{x}{\\sqrt{1 + x^2}}, \\quad \\cos(\\tan^{-1}x) = \\frac{1}{\\sqrt{1 + x^2}}',
  },
];

// ── H. 38 HIGH-PRIORITY CONCEPTUAL TRAPS & PITFALLS ──────────────────────────
export const MASTER_CONCEPT_TRAPS: ConceptTrapItem[] = [
  {
    id: 'trap-m-01',
    trap: 'Using θ in degrees inside s = rθ or A = ½r²θ.',
    whyWrong: 'The arc formulas are derived from the circular definition of radian measure.',
    correction: 'Always convert θ from degrees to radians before evaluating geometric lengths or areas.',
    latex: 's = r\\left(\\theta^\\circ \\times \\frac{\\pi}{180^\\circ}\\right)',
  },
  {
    id: 'trap-m-02',
    trap: 'Assuming π radians equals 360°.',
    whyWrong: 'A full circle revolution is 2π radians = 360°. Hence π radians is a straight angle = 180°.',
    correction: 'π rad = 180°, 2π rad = 360°.',
  },
  {
    id: 'trap-m-03',
    trap: 'Writing tan 90° = ∞ as a real number.',
    whyWrong: 'Infinity is not a real number. At 90°, cos 90° = 0, so division by zero makes tan 90° mathematically undefined.',
    correction: 'State tan 90° is undefined (or lim_{x→π/2⁻} tan x = +∞).',
  },
  {
    id: 'trap-m-04',
    trap: 'Accepting solutions to sec x = 0.5 or csc x = -0.7.',
    whyWrong: 'Since |cos x| ≤ 1 and |sin x| ≤ 1, their reciprocals must have magnitude ≥ 1.',
    correction: 'sec x and csc x have range (−∞, −1] ∪ [1, ∞); reject any magnitude < 1.',
  },
  {
    id: 'trap-m-05',
    trap: 'Treating tan x as having period 2π like sine and cosine.',
    whyWrong: 'Because both sin and cos change signs in opposite quadrants, their quotient tan = sin/cos preserves signs every π radians.',
    correction: 'tan(x + π) = tan x and cot(x + π) = cot x; fundamental period is π.',
  },
  {
    id: 'trap-m-06',
    trap: 'Believing cos(-x) = -cos x.',
    whyWrong: 'Cosine measures the horizontal x-coordinate, which is identical for angles +x and −x.',
    correction: 'cos(-x) = +cos x and sec(-x) = +sec x (even functions).',
  },
  {
    id: 'trap-m-07',
    trap: 'Confusing sin²x with sin(x²).',
    whyWrong: 'sin²x means (sin x)², squaring the ratio; sin(x²) squares the input angle before taking sine.',
    correction: 'sin²x = (sin x)² ≠ sin(x²).',
  },
  {
    id: 'trap-m-08',
    trap: 'Dividing an equation by a trigonometric factor without checking for zero.',
    whyWrong: 'Dividing sin 2x = sin x by sin x loses the roots where sin x = 0 (x = nπ).',
    correction: 'Bring all terms to one side and factor: sin x(2 cos x − 1) = 0.',
  },
  {
    id: 'trap-m-09',
    trap: 'Assuming sin(A + B) = sin A + sin B.',
    whyWrong: 'Trigonometric functions are non-linear circular operators.',
    correction: 'Always expand via compound angle formulas: sin(A + B) = sin A cos B + cos A sin B.',
  },
  {
    id: 'trap-m-10',
    trap: 'Writing cos(A + B) = cos A cos B + sin A sin B.',
    whyWrong: 'Cosine addition uses a minus sign between terms.',
    correction: 'cos(A + B) = cos A cos B − sin A sin B.',
  },
  {
    id: 'trap-m-11',
    trap: 'Selecting the sign of ±√[(1 - cos x)/2] using the quadrant of x.',
    whyWrong: 'The value being evaluated is sin(x/2), so its sign depends solely on the quadrant of x/2.',
    correction: 'Determine which quadrant x/2 terminates in to choose + or −.',
  },
  {
    id: 'trap-m-12',
    trap: 'Simplifying √(cos²x) as cos x without absolute value.',
    whyWrong: '√a² = |a|. When cos x < 0, √(cos²x) = −cos x.',
    correction: 'Always write √(cos²x) = |cos x|.',
  },
  {
    id: 'trap-m-13',
    trap: 'Forgetting the minus sign in cos C − cos D.',
    whyWrong: 'cos C − cos D expands to −2 sin((C+D)/2) sin((C-D)/2).',
    correction: 'cos C − cos D = −2 sin((C+D)/2) sin((C-D)/2) = 2 sin((C+D)/2) sin((D-C)/2).',
  },
  {
    id: 'trap-m-14',
    trap: 'Connecting discontinuous branches of tan x across its vertical asymptotes.',
    whyWrong: 'As x crosses π/2, tan x jumps from +∞ to −∞.',
    correction: 'Draw separate branches on each interval (−π/2 + kπ, π/2 + kπ).',
  },
  {
    id: 'trap-m-15',
    trap: 'Reading the phase shift of sin(3x + π) as −π.',
    whyWrong: 'The coefficient of x must be factored: sin[3(x + π/3)].',
    correction: 'Phase shift = −C/B = −π/3.',
  },
  {
    id: 'trap-m-16',
    trap: 'Claiming y = 3 tan x has an amplitude of 3.',
    whyWrong: 'Tangent values diverge to ±∞. It has no finite maximum, so amplitude is undefined.',
    correction: 'Amplitude is defined only for bounded sinusoids (sine/cosine).',
  },
  {
    id: 'trap-m-17',
    trap: 'Solving cos 2x = 0 by finding x = π/4 and appending 2nπ.',
    whyWrong: 'The period of cos 2x is π, so roots occur every π/2, not 2π.',
    correction: 'Set 2x = (2n + 1)π/2 ⇒ x = (2n + 1)π/4.',
  },
  {
    id: 'trap-m-18',
    trap: 'Attempting to solve a sin x + b cos x = c when |c| > √(a² + b²).',
    whyWrong: 'The maximum value of a sin x + b cos x is √(a² + b²); it cannot equal a larger number.',
    correction: 'State immediately: No real solutions exist.',
  },
  {
    id: 'trap-m-19',
    trap: 'Squaring both sides of a sin x + b cos x = c to solve it.',
    whyWrong: 'Squaring introduces extraneous solutions that satisfy a sin x + b cos x = −c.',
    correction: 'Use the auxiliary angle method by dividing by √(a² + b²).',
  },
  {
    id: 'trap-m-20',
    trap: 'Conflating sin⁻¹x with 1/sin x.',
    whyWrong: 'sin⁻¹x denotes arcsin x (the angle whose sine is x). 1/sin x is csc x.',
    correction: 'sin⁻¹x = arcsin x; (sin x)⁻¹ = csc x.',
  },
  {
    id: 'trap-m-21',
    trap: 'Assuming sin⁻¹(sin θ) = θ for all real θ.',
    whyWrong: 'sin⁻¹(sin θ) = θ is valid ONLY when θ lies within the principal branch [−π/2, π/2].',
    correction: 'Fold θ into [−π/2, π/2] before evaluating (e.g. sin⁻¹(sin 5π/6) = π/6).',
  },
  {
    id: 'trap-m-22',
    trap: 'Writing cos⁻¹(-1/2) = -cos⁻¹(1/2) = -π/3.',
    whyWrong: 'The range of cos⁻¹ is [0, π], containing no negative angles.',
    correction: 'cos⁻¹(-x) = π − cos⁻¹x ⇒ cos⁻¹(-1/2) = π − π/3 = 2π/3.',
  },
  {
    id: 'trap-m-23',
    trap: 'Using tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1-xy)] when xy > 1 and x, y > 0.',
    whyWrong: 'When xy > 1, 1 − xy < 0, giving a negative angle for two positive acute angles.',
    correction: 'tan⁻¹x + tan⁻¹y = π + tan⁻¹[(x+y)/(1-xy)] when xy > 1 and x, y > 0.',
  },
  {
    id: 'trap-m-24',
    trap: 'Assuming cot⁻¹x = tan⁻¹(1/x) for negative x.',
    whyWrong: 'cot⁻¹x ∈ (0, π) is always positive, whereas tan⁻¹(1/x) is negative for negative arguments.',
    correction: 'For x < 0: cot⁻¹x = π + tan⁻¹(1/x).',
  },
  {
    id: 'trap-m-25',
    trap: 'Reflecting the entire unbounded sine wave across y = x to sketch sin⁻¹x.',
    whyWrong: 'A full wave reflection fails the vertical line test and is not a function.',
    correction: 'Reflect strictly the restricted bijective interval [−π/2, π/2].',
  },
  {
    id: 'trap-m-26',
    trap: 'Believing tan⁻¹x has vertical asymptotes.',
    whyWrong: 'tan⁻¹x is defined for all real x ∈ ℝ. It has HORIZONTAL asymptotes y = ±π/2.',
    correction: 'Horizontal asymptotes at y = ±π/2 as x → ±∞.',
  },
  {
    id: 'trap-m-27',
    trap: 'Applying AM-GM to tan x + cot x when x is in Quadrant II.',
    whyWrong: 'AM-GM applies strictly to positive real numbers. In QII, tan x and cot x are negative.',
    correction: 'State tan x, cot x > 0 or apply AM-GM to absolute values.',
  },
  {
    id: 'trap-m-28',
    trap: 'Using tan A + tan B + tan C = tan A tan B tan C in a right-angled triangle.',
    whyWrong: 'If one angle is 90°, tan 90° is undefined.',
    correction: 'The identity is valid only for non-right triangles.',
  },
  {
    id: 'trap-m-29',
    trap: 'Thinking sin x + cos x can equal 2.',
    whyWrong: 'sin x and cos x cannot simultaneously equal 1; their peak occurs at x = 45° where sum = √2 ≈ 1.414.',
    correction: 'Max value of sin x + cos x is √2.',
  },
  {
    id: 'trap-m-30',
    trap: 'Missing the period halving of |sin x| and sin²x.',
    whyWrong: 'Squaring or taking absolute value reflects negative half-cycles upward, repeating every π.',
    correction: 'Period of |sin x|, |cos x|, sin²x, cos²x is π.',
  },
  {
    id: 'trap-m-31',
    trap: 'Confusing sec⁻¹x with 1/cos⁻¹x.',
    whyWrong: 'sec⁻¹x = cos⁻¹(1/x). It inverts the input argument, not the output angle.',
    correction: 'sec⁻¹x = cos⁻¹(1/x) ≠ 1/cos⁻¹x.',
  },
  {
    id: 'trap-m-32',
    trap: 'Setting sin x = 0 ⇒ x = 2nπ.',
    whyWrong: 'sin x = 0 at both 0 and π. The zeros occur at ALL integer multiples of π.',
    correction: 'sin x = 0 ⇔ x = nπ (not 2nπ).',
  },
  {
    id: 'trap-m-33',
    trap: 'Assuming sin(2x) = 2 sin x.',
    whyWrong: 'Argument scaling cannot be pulled out as a linear factor.',
    correction: 'sin 2x = 2 sin x cos x.',
  },
  {
    id: 'trap-m-34',
    trap: 'Evaluating cos(3π/2 + x) as -sin x.',
    whyWrong: '3π/2 + x is in Quadrant IV, where the original function (cosine) is POSITIVE.',
    correction: 'cos(3π/2 + x) = +sin x.',
  },
  {
    id: 'trap-m-35',
    trap: 'Assuming csc⁻¹(0) exists.',
    whyWrong: 'The domain of csc⁻¹ is (−∞, −1] ∪ [1, ∞). Since |0| < 1, csc⁻¹(0) is undefined.',
    correction: 'csc⁻¹x is defined only for |x| ≥ 1.',
  },
  {
    id: 'trap-m-36',
    trap: 'Writing 1 + tan²x = sec²x without checking cos x ≠ 0.',
    whyWrong: 'The identity is invalid at x = (2n + 1)π/2 where both tan and sec diverge.',
    correction: 'State x ≠ (2n + 1)π/2.',
  },
  {
    id: 'trap-m-37',
    trap: 'Forgetting to check the substituted variable range in quadratic forms.',
    whyWrong: 'If factoring 2 sin²x − 5 sin x + 2 = 0 gives sin x = 2 or sin x = 1/2, solving sin x = 2 yields fake roots.',
    correction: 'Reject sin x = 2 immediately because |sin x| ≤ 1.',
  },
  {
    id: 'trap-m-38',
    trap: 'Using degrees when evaluating calculus limits of trigonometric functions.',
    whyWrong: 'lim_{x→0} (sin x)/x = 1 holds strictly when x is measured in radians.',
    correction: 'If in degrees: lim_{x→0} (sin x°)/x = π/180.',
  },
];

// ── I. FINAL RAPID RECALL ────────────────────────────────────────────────────
export const FINAL_RAPID_RECALL: string[] = [
  'π rad = 180° ⇒ 1 rad ≈ 57.3°; s = rθ and A = ½r²θ (θ in radians)',
  'Unit circle: P(x, y) = (cos θ, sin θ); cos²θ + sin²θ = 1',
  'ASTC rule: All (QI), Sine (QII), Tan (QIII), Cos (QIV)',
  'Period: 2π for sin, cos, sec, csc; π for tan, cot; π for |sin x| and sin²x',
  'Parity: cos(−x) = cos x, sec(−x) = sec x (even); others odd',
  'sec²x − tan²x = 1 ⇔ (sec x − tan x)(sec x + tan x) = 1',
  'sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B',
  'Allied master rule: Odd π/2 changes co-function; Even π/2 keeps function; ASTC sets sign',
  'sin 2x = 2sin x cos x = 2t/(1+t²); cos 2x = cos²x − sin²x = (1−t²)/(1+t²)',
  '1 + cos 2x = 2cos²x,  1 − cos 2x = 2sin²x',
  'tan(x/2) = sin x / (1 + cos x) (no ± ambiguity)',
  'sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2); cos C − cos D = −2 sin((C+D)/2) sin((C-D)/2)',
  'cos θ cos 2θ ... cos(2ⁿ⁻¹θ) = sin(2ⁿθ) / (2ⁿ sin θ)',
  'y = A sin(Bx + C) + D: Amp = |A|, Period = 2π/|B|, Phase = −C/B, Midline = D',
  'sin x = sin α ⇔ x = nπ + (−1)ⁿα; cos x = cos α ⇔ x = 2nπ ± α; tan x = tan α ⇔ x = nπ + α',
  'sin²x = sin²α ⇔ x = nπ ± α',
  'a sin x + b cos x = R sin(x + φ), R = √(a² + b²); Solvable ⇔ c² ≤ a² + b²',
  'sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2)',
  'sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x',
  'sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2',
  'tan⁻¹x + tan⁻¹y = π + tan⁻¹((x+y)/(1−xy)) when xy > 1 and x, y > 0',
  '−√2 ≤ sin x + cos x ≤ √2; ½ ≤ sin⁴x + cos⁴x ≤ 1',
  'In any triangle: tan A + tan B + tan C = tan A tan B tan C',
];
