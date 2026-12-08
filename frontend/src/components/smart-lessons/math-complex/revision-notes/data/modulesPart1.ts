import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  {
    id: 'mod-01',
    number: 1,
    title: 'Introduction to Complex Numbers',
    shortTitle: 'Intro to Complex Numbers',
    priority: 'High',
    category: 'Complex Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'The real number system \\(\\mathbb{R}\\) cannot solve simple polynomial equations whose discriminant is negative, such as \\(x^2 + 1 = 0\\). Introducing the imaginary unit \\(i\\) with defining axiom \\(i^2 = -1\\) expands \\(\\mathbb{R}\\) into the algebraically closed field of complex numbers \\(\\mathbb{C} = \\{a + ib : a, b \\in \\mathbb{R}\\}\\). Every real number is a complex number with zero imaginary part.',
    definitions: [
      {
        term: 'Imaginary Unit (i)',
        symbol: 'i = \\sqrt{-1}, \\quad i^2 = -1',
        definition:
          'The fundamental algebraic entity defined such that its square equals \\(-1\\). Solves the equation \\(x^2 + 1 = 0\\).',
      },
      {
        term: 'Standard Form of a Complex Number',
        symbol: 'z = a + ib',
        definition:
          'A complex number \\(z\\) expressed as a linear combination of its real part \\(a = \\text{Re}(z)\\) and imaginary coefficient \\(b = \\text{Im}(z)\\), where \\(a, b \\in \\mathbb{R}\\).',
      },
      {
        term: 'Real and Imaginary Parts',
        symbol: '\\text{Re}(z) = a, \\quad \\text{Im}(z) = b',
        definition:
          '\\(\\text{Re}(z)\\) is the real component; \\(\\text{Im}(z)\\) is the real multiplier of \\(i\\). Notice \\(\\text{Im}(z)\\) is a real number, not containing \\(i\\).',
      },
      {
        term: 'Purely Real & Purely Imaginary',
        symbol: 'b = 0 \\;(\\text{real}), \\quad a = 0, b \\ne 0 \\;(\\text{imaginary})',
        definition:
          '\\(z\\) is purely real if \\(\\text{Im}(z) = 0\\). \\(z\\) is purely imaginary if \\(\\text{Re}(z) = 0\\) and \\(\\text{Im}(z) \\ne 0\\). The number \\(0 = 0 + 0i\\) is both real and imaginary.',
      },
      {
        term: 'Equality of Complex Numbers',
        symbol: 'a + ib = c + id \\iff a = c \\;\\text{and}\\; b = d',
        definition:
          'Two complex numbers are equal if and only if their corresponding real parts are equal AND their imaginary parts are equal.',
        condition: 'Both components must match simultaneously; one inequality breaks equality.',
      },
    ],
    formulas: [
      {
        id: 'c1-f1',
        title: 'Ordered Pair Representation',
        latex: 'z = (a, b) \\in \\mathbb{R}^2 \\iff z = a + ib',
        meaning: 'Establishes a bijective correspondence between complex numbers and points in the Cartesian plane.',
      },
      {
        id: 'c1-f2',
        title: 'Component Equivalence Criterion',
        latex: 'z_1 = z_2 \\iff \\text{Re}(z_1) = \\text{Re}(z_2) \\quad \\text{and} \\quad \\text{Im}(z_1) = \\text{Im}(z_2)',
        meaning: 'Converts a single complex equation into a system of two independent real equations.',
      },
    ],
    visualKey: 'number-hierarchy',
    visualCaption:
      'Inclusion hierarchy showing natural numbers nested inside integers, rationals, reals, and complex numbers.',
    comparisonTables: [
      {
        title: 'Classification of Numbers in the Complex Plane',
        headers: ['Classification', 'Algebraic Condition', 'Canonical Example', 'Argand Plane Position'],
        rows: [
          { cells: ['Purely Real', 'b = \\text{Im}(z) = 0', 'z = 5 = 5 + 0i', 'Lies strictly on the horizontal Real Axis'], isLatexCell: [false, true, false, false] },
          { cells: ['Purely Imaginary', 'a = \\text{Re}(z) = 0, \\; b \\ne 0', 'z = -3i = 0 - 3i', 'Lies strictly on the vertical Imaginary Axis'], isLatexCell: [false, true, false, false] },
          { cells: ['General Complex', 'a \\ne 0, \\; b \\ne 0', 'z = 3 + 4i', 'Interior of one of the 4 quadrants'], isLatexCell: [false, true, false, false] },
          { cells: ['Zero Complex Number', 'a = 0 \\;\\text{and}\\; b = 0', 'z = 0 = 0 + 0i', 'The Origin (0, 0)'], isLatexCell: [false, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'No Total Field Ordering: The field of complex numbers \\(\\mathbb{C}\\) CANNOT be ordered. Expressions like \\(z_1 > z_2\\) or \\(z_1 < z_2\\) are mathematically meaningless unless both numbers are purely real.',
      'Set Inclusion: \\(\\mathbb{N} \\subset \\mathbb{W} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}\\).',
      'Complex Zero: \\(z = 0 \\iff |z| = 0 \\iff a^2 + b^2 = 0\\).',
    ],
    shortcuts: [
      {
        title: 'System Decoupling Technique',
        technique:
          'Whenever given an equation \\(F(z) = G(z)\\), instantly decouple into two real equations: \\(\\text{Re}(F) = \\text{Re}(G)\\) and \\(\\text{Im}(F) = \\text{Im}(G)\\). Solve simultaneously.',
        latex: '(x + y) + i(2x - y) = 5 + i \\implies x + y = 5, \\; 2x - y = 1',
      },
    ],
    microExamples: [
      {
        prompt: 'Find real values of \\(x\\) and \\(y\\) such that \\((3x - 2) + i(y + 4) = 7 - 2i\\).',
        steps: [
          'Equate real parts: \\(3x - 2 = 7 \\implies 3x = 9 \\implies x = 3\\).',
          'Equate imaginary parts: \\(y + 4 = -2 \\implies y = -6\\).',
          'Conclude: \\(x = 3, y = -6\\).',
        ],
        takeaway: 'Equating components turns 1 complex equation into 2 independent linear equations.',
      },
    ],
    traps: [
      {
        id: 't-01-1',
        trap: 'Stating that the imaginary part of \\(a + ib\\) is \\(ib\\).',
        whyWrong: 'By definition, \\(\\text{Im}(z)\\) is the real scalar coefficient \\(b\\), NOT the term \\(ib\\).',
        correction: '\\(\\text{Im}(3 + 4i) = 4\\), never \\(4i\\).',
        latex: '\\text{Im}(a + ib) = b \\in \\mathbb{R}',
      },
      {
        id: 't-01-2',
        trap: 'Writing inequalities like \\(3 + 2i > 1 + 4i\\).',
        whyWrong: 'The complex numbers cannot be given an ordered field structure compatible with arithmetic.',
        correction: 'Inequalities are valid only for moduli: \\(|3 + 2i| = \\sqrt{13} < |1 + 4i| = \\sqrt{17}\\).',
      },
    ],
    rapidRecall: [
      '\\(i^2 = -1\\), \\(i = \\sqrt{-1}\\)',
      '\\(z = a + ib\\); \\(\\text{Re}(z) = a\\), \\(\\text{Im}(z) = b \\in \\mathbb{R}\\)',
      'Purely real if \\(b = 0\\); purely imaginary if \\(a = 0, b \\ne 0\\)',
      '\\(a + ib = c + id \\iff a = c\\) and \\(b = d\\)',
      'No order relation (\\(<\\), \\(>\\)) exists in \\(\\mathbb{C}\\)',
    ],
  },
  {
    id: 'mod-02',
    number: 2,
    title: 'Algebra of Complex Numbers',
    shortTitle: 'Complex Algebra',
    priority: 'Very High',
    category: 'Complex Foundations',
    estimatedMinutes: 4,
    conceptSnapshot:
      'Complex numbers satisfy field axioms: addition, subtraction, multiplication, and division (by non-zero elements). Addition and subtraction act component-wise, while multiplication uses the distributive law combined with \\(i^2 = -1\\). Division is accomplished by multiplying the numerator and denominator by the conjugate of the denominator to realize a real denominator.',
    definitions: [
      {
        term: 'Complex Addition & Subtraction',
        symbol: 'z_1 \\pm z_2 = (a \\pm c) + i(b \\pm d)',
        definition:
          'Add or subtract corresponding real parts and imaginary parts independently. Identical to 2D vector addition.',
      },
      {
        term: 'Complex Multiplication',
        symbol: 'z_1 z_2 = (ac - bd) + i(ad + bc)',
        definition:
          'Derived by expanding \\((a + ib)(c + id) = ac + i(ad) + i(bc) + i^2(bd)\\) and substituting \\(i^2 = -1\\).',
      },
      {
        term: 'Complex Division',
        symbol: '\\frac{z_1}{z_2} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}',
        definition:
          'Multiply numerator and denominator by the complex conjugate \\(\\bar{z}_2 = c - id\\) so that the denominator becomes the real scalar \\(|z_2|^2 = c^2 + d^2\\).',
        condition: '\\(z_2 \\ne 0 \\iff c^2 + d^2 \\ne 0\\).',
      },
      {
        term: 'Multiplicative Inverse (Reciprocal)',
        symbol: 'z^{-1} = \\frac{1}{z} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - ib}{a^2 + b^2}',
        definition:
          'The unique complex number such that \\(z \\cdot z^{-1} = 1\\). Obtained directly by conjugating and scaling by \\(1/|z|^2\\).',
        condition: '\\(z \\ne 0\\).',
      },
    ],
    formulas: [
      {
        id: 'c2-f1',
        title: 'Master Division Formula',
        latex: '\\frac{a + ib}{c + id} = \\frac{(a + ib)(c - id)}{(c + id)(c - id)} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}',
        meaning: 'Converts any rational complex quotient into canonical a + ib form.',
      },
      {
        id: 'c2-f2',
        title: 'Square of Sum & Difference',
        latex: '(a + ib)^2 = (a^2 - b^2) + 2abi, \\qquad (a - ib)^2 = (a^2 - b^2) - 2abi',
        meaning: 'Notice the minus sign in a² - b² due to i² = -1.',
      },
      {
        id: 'c2-f3',
        title: 'Difference of Squares with i',
        latex: 'a^2 + b^2 = (a + ib)(a - ib)',
        meaning: 'Factorization of sum of two real squares into complex linear factors.',
      },
    ],
    visualKey: 'complex-arithmetic',
    visualCaption:
      'Interactive complex arithmetic lab: change real and imaginary parts to inspect addition, subtraction, multiplication, and division.',
    comparisonTables: [
      {
        title: 'Field Properties of Complex Numbers',
        headers: ['Property', 'Addition (z₁ + z₂)', 'Multiplication (z₁ · z₂)', 'Condition / Note'],
        rows: [
          { cells: ['Closure', 'z_1 + z_2 \\in \\mathbb{C}', 'z_1 z_2 \\in \\mathbb{C}', 'Always produces a complex number'], isLatexCell: [false, true, true, false] },
          { cells: ['Commutativity', 'z_1 + z_2 = z_2 + z_1', 'z_1 z_2 = z_2 z_1', 'Order of operands does not matter'], isLatexCell: [false, true, true, false] },
          { cells: ['Identity Element', '0 = 0 + 0i', '1 = 1 + 0i', 'z + 0 = z, \\; z \\cdot 1 = z'], isLatexCell: [false, true, true, false] },
          { cells: ['Inverse Element', '-z = -a - ib', 'z^{-1} = \\frac{\\bar{z}}{|z|^2}', 'z + (-z) = 0, \\; z \\cdot z^{-1} = 1 \\;(z \\ne 0)'], isLatexCell: [false, true, true, false] },
          { cells: ['Distributivity', 'z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3', 'Multiplication distributes over addition', 'Forms an algebraic field'], isLatexCell: [false, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Sum of two squares factorizes over \\(\\mathbb{C}\\): \\(x^2 + y^2 = (x + iy)(x - iy)\\).',
      'Denominator Realization: Never leave \\(i\\) in the denominator; always multiply by \\(\\bar{z}_2/\\bar{z}_2\\).',
      'The real part of a product \\(\\text{Re}(z_1 z_2) = a c - b d\\) is NOT equal to \\(\\text{Re}(z_1)\\text{Re}(z_2)\\).',
    ],
    shortcuts: [
      {
        title: 'Fast Reciprocal of Standard Values',
        technique:
          'To invert \\(a + ib\\), mentally take conjugate \\(a - ib\\) and divide both terms by \\(a^2 + b^2\\).',
        latex: '\\frac{1}{3 + 4i} = \\frac{3 - 4i}{3^2 + 4^2} = \\frac{3}{25} - \\frac{4}{25}i',
      },
      {
        title: 'Unimodular Inverse Trick',
        technique: 'If \\(|z| = 1\\), then \\(\\frac{1}{z} = \\bar{z}\\) instantly, because \\(z \\bar{z} = |z|^2 = 1\\).',
        latex: '|z| = 1 \\implies z^{-1} = \\bar{z}',
      },
    ],
    microExamples: [
      {
        prompt: 'Express \\(\\frac{2 + 3i}{1 - 2i}\\) in standard \\(a + ib\\) form.',
        steps: [
          'Multiply numerator and denominator by conjugate \\(1 + 2i\\): \\(\\frac{(2 + 3i)(1 + 2i)}{(1 - 2i)(1 + 2i)}\\).',
          'Expand numerator: \\(2(1) + 2(2i) + 3i(1) + 3i(2i) = 2 + 4i + 3i + 6(-1) = -4 + 7i\\).',
          'Simplify denominator: \\(1^2 + (-2)^2 = 1 + 4 = 5\\).',
          'Combine: \\(-\\frac{4}{5} + \\frac{7}{5}i\\).',
        ],
        takeaway: 'Conjugate multiplication turns complex division into real scalar division.',
      },
    ],
    traps: [
      {
        id: 't-02-1',
        trap: 'Multiplying complex numbers component-wise: \\((a+ib)(c+id) = ac + i(bd)\\).',
        whyWrong: 'Fails to distribute: cross-terms \\(ad\\) and \\(bc\\) are lost, and \\(i^2 bd = -bd\\) is missed.',
        correction: 'Always expand via FOIL: \\((ac - bd) + i(ad + bc)\\).',
      },
      {
        id: 't-02-2',
        trap: 'Assuming \\(\\frac{1}{a + ib} = \\frac{1}{a} + \\frac{1}{ib}\\).',
        whyWrong: 'Fractions cannot be split across denominator additions.',
        correction: 'Multiply by conjugate: \\(\\frac{a - ib}{a^2 + b^2}\\).',
      },
    ],
    rapidRecall: [
      '\\(z_1 \\pm z_2 = (a \\pm c) + i(b \\pm d)\\)',
      '\\(z_1 z_2 = (ac - bd) + i(ad + bc)\\)',
      '\\(\\frac{z_1}{z_2} = \\frac{z_1 \\bar{z}_2}{|z_2|^2} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}\\)',
      '\\(z^{-1} = \\frac{\\bar{z}}{|z|^2}\\)',
      '\\(a^2 + b^2 = (a + ib)(a - ib)\\)',
      'If \\(|z| = 1\\), then \\(1/z = \\bar{z}\\)',
    ],
  },
  {
    id: 'mod-03',
    number: 3,
    title: 'Powers of i and Algebraic Simplification',
    shortTitle: 'Powers of i',
    priority: 'High',
    category: 'Complex Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'Powers of \\(i\\) repeat in a strict 4-stage periodic cycle: \\(i^0 = 1, i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1\\). For any integer \\(n\\), dividing by 4 gives \\(n = 4q + r\\), yielding \\(i^n = i^r\\). The sum of any four consecutive powers of \\(i\\) is identically zero.',
    definitions: [
      {
        term: 'Four-Stage Power Cycle',
        symbol: '1 \\to i \\to -1 \\to -i \\to 1',
        definition:
          'Multiplication by \\(i\\) corresponds geometrically to a \\(+90^\\circ\\) anticlockwise rotation. Four successive rotations return to \\(1\\) (\\(360^\\circ\\)).',
      },
      {
        term: 'Division Algorithm for Powers',
        symbol: 'n = 4q + r \\implies i^n = i^r',
        definition:
          'Where \\(q \\in \\mathbb{Z}\\) and remainder \\(r \\in \\{0, 1, 2, 3\\}\\). Extends to negative exponents by taking modular remainder \\(\\pmod 4\\).',
      },
      {
        term: 'Consecutive Power Annihilation',
        symbol: 'i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0',
        definition:
          'The sum of any four consecutive integer powers of \\(i\\) is zero: \\(1 + i + (-1) + (-i) = 0\\).',
      },
    ],
    formulas: [
      {
        id: 'c3-f1',
        title: 'Fundamental Cyclic Values',
        latex: 'i^{4k} = 1, \\quad i^{4k+1} = i, \\quad i^{4k+2} = -1, \\quad i^{4k+3} = -i',
        meaning: 'Determines the value of any large integer power of i.',
      },
      {
        id: 'c3-f2',
        title: 'Negative Power Rules',
        latex: 'i^{-1} = \\frac{1}{i} = -i, \\quad i^{-2} = -1, \\quad i^{-3} = i, \\quad i^{-4} = 1',
        meaning: 'Derived by multiplying numerator and denominator by i.',
      },
      {
        id: 'c3-f3',
        title: 'High-Yield Binomial Powers of (1 ± i)',
        latex: '(1 + i)^2 = 2i, \\quad (1 - i)^2 = -2i, \\quad (1 + i)^4 = -4, \\quad (1 - i)^4 = -4',
        meaning: 'Reduces large powers: (1+i)^{2n} = (2i)^n.',
      },
      {
        id: 'c3-f4',
        title: 'Unit Quotient Identities',
        latex: '\\frac{1 + i}{1 - i} = i, \\qquad \\frac{1 - i}{1 + i} = -i',
        meaning: 'Direct multiplication by conjugate collapses quotient into ±i.',
      },
    ],
    visualKey: 'imaginary-power-cycle',
    visualCaption:
      'Interactive 4-stage circular rotor showing modular reduction n = 4q + r and rotational position.',
    comparisonTables: [
      {
        title: 'Modular Reductions of iⁿ',
        headers: ['Remainder r = n mod 4', 'Value of iⁿ', 'Geometric Angle', 'Negative Exponent Equivalent'],
        rows: [
          { cells: ['r = 0', '1', '0° / 360°', 'i^{-4k} = 1'], isLatexCell: [false, true, false, true] },
          { cells: ['r = 1', 'i', '+90° (North)', 'i^{-3} = i'], isLatexCell: [false, true, false, true] },
          { cells: ['r = 2', '-1', '180° (West)', 'i^{-2} = -1'], isLatexCell: [false, true, false, true] },
          { cells: ['r = 3', '-i', '270° / -90° (South)', 'i^{-1} = -i'], isLatexCell: [false, true, false, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Series of 4 consecutive powers cancels out: \\(\\sum_{k=1}^{4m} i^k = 0\\).',
      'Fallacy of \\(\\sqrt{a}\\sqrt{b} = \\sqrt{ab}\\): This identity is VALID ONLY when at least one of \\(a\\) or \\(b\\) is non-negative! For negative reals: \\(\\sqrt{-1}\\sqrt{-1} = i \\cdot i = -1 \\ne \\sqrt{(-1)(-1)} = \\sqrt{1} = 1\\).',
      'Alternating sum: \\(1 - i + i^2 - i^3 + \\dots\\) forms a geometric progression with ratio \\(-i\\).',
    ],
    shortcuts: [
      {
        title: 'Power of (1 + i) Reduction',
        technique:
          'When evaluating \\((1 + i)^n\\), write as \\([(1 + i)^2]^{n/2} = (2i)^{n/2} = 2^{n/2} i^{n/2}\\).',
        latex: '(1 + i)^{20} = [(1 + i)^2]^{10} = (2i)^{10} = 2^{10} i^{10} = 1024(-1) = -1024',
      },
      {
        title: 'Instant Unit Quotient Evaluation',
        technique: 'Recognize \\(\\left(\\frac{1+i}{1-i}\\right)^n = i^n\\). If \\(n\\) is a multiple of 4, the value is 1.',
        latex: '\\left(\\frac{1+i}{1-i}\\right)^4 = i^4 = 1',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate \\(i^{2023} + i^{2024} + i^{2025} + i^{2026}\\).',
        steps: [
          'Notice these are 4 consecutive integer powers: \\(2023, 2024, 2025, 2026\\).',
          'Factor out \\(i^{2023}\\): \\(i^{2023}(1 + i + i^2 + i^3)\\).',
          'Since \\(1 + i - 1 - i = 0\\), the entire sum is \\(i^{2023} \\times 0 = 0\\).',
        ],
        takeaway: 'Any block of 4 consecutive powers of i sums to zero.',
      },
    ],
    traps: [
      {
        id: 't-03-1',
        trap: 'Writing \\(\\sqrt{-2} \\times \\sqrt{-3} = \\sqrt{(-2)(-3)} = \\sqrt{6}\\).',
        whyWrong: 'The property \\(\\sqrt{a}\\sqrt{b} = \\sqrt{ab}\\) fails when both \\(a < 0\\) and \\(b < 0\\).',
        correction: 'Always factor \\(i\\) out first: \\((i\\sqrt{2})(i\\sqrt{3}) = i^2 \\sqrt{6} = -\\sqrt{6}\\).',
        latex: '\\sqrt{-a}\\sqrt{-b} = -\\sqrt{ab} \\quad (a, b > 0)',
      },
    ],
    rapidRecall: [
      '\\(i^0 = 1, \\; i^1 = i, \\; i^2 = -1, \\; i^3 = -i, \\; i^4 = 1\\)',
      '\\(i^n = i^{n \\bmod 4}\\)',
      '\\(1/i = -i\\), \\(i^{-2} = -1\\), \\(i^{-3} = i\\)',
      '\\(\\sum_{k=1}^4 i^{n+k} = 0\\)',
      '\\((1 + i)^2 = 2i\\), \\((1 - i)^2 = -2i\\), \\((1+i)^4 = -4\\)',
      '\\(\\frac{1+i}{1-i} = i\\), \\(\\frac{1-i}{1+i} = -i\\)',
      '\\(\\sqrt{-a}\\sqrt{-b} = -\\sqrt{ab}\\) for \\(a, b > 0\\)',
    ],
  },
  {
    id: 'mod-04',
    number: 4,
    title: 'Modulus and Conjugate',
    shortTitle: 'Modulus & Conjugate',
    priority: 'Very High',
    category: 'Complex Foundations',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Modulus \\(|z| = \\sqrt{a^2 + b^2}\\) measures the Euclidean distance from the origin, while conjugate \\(\\bar{z} = a - ib\\) reflects \\(z\\) across the real axis. Together, they satisfy the fundamental identity \\(z \\bar{z} = |z|^2\\). The Triangle Inequality \\(||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|\\) governs all distance bounds in the complex plane.',
    definitions: [
      {
        term: 'Modulus (Absolute Value)',
        symbol: '|z| = \\sqrt{a^2 + b^2}',
        definition:
          'A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).',
        condition: '\\(|z| \\ge 0\\); \\(|z| = 0 \\iff z = 0\\).',
      },
      {
        term: 'Complex Conjugate',
        symbol: '\\bar{z} = a - ib',
        definition:
          'Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.',
      },
      {
        term: 'Fundamental Modulus-Conjugate Identity',
        symbol: 'z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2',
        definition:
          'The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.',
      },
      {
        term: 'Triangle Inequality',
        symbol: '|z_1 + z_2| \\le |z_1| + |z_2|',
        definition:
          'The length of any side of a triangle cannot exceed the sum of the other two sides. Equality holds iff origin, \\(z_1\\), and \\(z_2\\) are collinear with \\(z_1, z_2\\) on the same ray from origin (\\(\\text{Arg}(z_1) = \\text{Arg}(z_2)\\)).',
      },
    ],
    formulas: [
      {
        id: 'c4-f1',
        title: 'Component Extraction via Conjugates',
        latex: '\\text{Re}(z) = \\frac{z + \\bar{z}}{2}, \\qquad \\text{Im}(z) = \\frac{z - \\bar{z}}{2i}',
        meaning: 'Converts complex expressions into pure real and imaginary parts.',
      },
      {
        id: 'c4-f2',
        title: 'Conjugate Distribution Laws',
        latex: '\\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2, \\quad \\overline{z_1 z_2} = \\bar{z}_1 \\bar{z}_2, \\quad \\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\bar{z}_1}{\\bar{z}_2}, \\quad \\overline{z^n} = (\\bar{z})^n',
        meaning: 'Conjugation distributes over all algebraic operations.',
      },
      {
        id: 'c4-f3',
        title: 'Modulus Multiplicative & Division Laws',
        latex: '|z_1 z_2| = |z_1||z_2|, \\qquad \\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}, \\qquad |z^n| = |z|^n',
        meaning: 'Modulus splits across products and quotients, but NEVER across sums!',
      },
      {
        id: 'c4-f4',
        title: 'Comprehensive Triangle Inequalities',
        latex: '||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|',
        meaning: 'Defines the absolute lower and upper bounds for distances between complex numbers.',
      },
      {
        id: 'c4-f5',
        title: 'Parallelogram Law of Complex Numbers',
        latex: '|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)',
        meaning: 'Sum of squares of diagonals of a parallelogram equals sum of squares of all 4 sides.',
      },
    ],
    visualKey: 'modulus-conjugate',
    visualCaption:
      'Modulus right triangle showing Euclidean hypotenuse and symmetric reflection across the real axis to z̄.',
    comparisonTables: [
      {
        title: 'Properties of Modulus vs Conjugate',
        headers: ['Property', 'Algebraic Expression', 'Geometric Meaning', 'Key Checkpoint'],
        rows: [
          { cells: ['Self-conjugate', 'z = \\bar{z} \\iff \\text{Im}(z) = 0', 'Point lies on Real Axis', 'z is purely real'], isLatexCell: [false, true, false, false] },
          { cells: ['Anti-conjugate', 'z = -\\bar{z} \\iff \\text{Re}(z) = 0', 'Point lies on Imaginary Axis', 'z is purely imaginary'], isLatexCell: [false, true, false, false] },
          { cells: ['Modulus of Conjugate', '|\\bar{z}| = |z| = |-z| = |-\\bar{z}|', 'All 4 points equidistant from origin', 'Distance is sign-invariant'], isLatexCell: [false, true, false, false] },
          { cells: ['Unimodular Condition', '|z| = 1 \\implies \\bar{z} = 1/z', 'Point lies on the unit circle', 'Crucial for simplification'], isLatexCell: [false, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Square of modulus is NOT square of number: \\(|z|^2 = a^2 + b^2\\) (real scalar), whereas \\(z^2 = (a^2 - b^2) + 2abi\\) (complex number).',
      'Expansion of \\(|z_1 + z_2|^2\\): \\(|z_1 + z_2|^2 = (z_1 + z_2)(\\bar{z}_1 + \\bar{z}_2) = |z_1|^2 + |z_2|^2 + 2\\text{Re}(z_1 \\bar{z}_2)\\).',
      'Expansion of \\(|z_1 - z_2|^2\\): \\(|z_1 - z_2|^2 = |z_1|^2 + |z_2|^2 - 2\\text{Re}(z_1 \\bar{z}_2)\\).',
    ],
    shortcuts: [
      {
        title: 'Modulus of Product Expansion',
        technique:
          'Never expand complicated products before taking modulus. Use \\(|z_1 z_2 \\dots| = |z_1||z_2|\\dots\\) directly.',
        latex: '|(1 + i)(2 - i)(3 + 4i)| = |1 + i| \\cdot |2 - i| \\cdot |3 + 4i| = \\sqrt{2} \\cdot \\sqrt{5} \\cdot 5 = 5\\sqrt{10}',
      },
      {
        title: 'Maximum/Minimum Distance on Circle',
        technique:
          'If \\(|z - z_0| = r\\), then maximum of \\(|z - p|\\) is \\(|p - z_0| + r\\), and minimum is \\(||p - z_0| - r|\\).',
        latex: '\\max |z - p| = |p - z_0| + r, \\quad \\min |z - p| = ||p - z_0| - r|',
      },
    ],
    microExamples: [
      {
        prompt: 'If \\(|z| = 2\\), find the maximum and minimum values of \\(|z + 3 - 4i|\\).',
        steps: [
          'Rewrite expression as distance from \\(w = -(3 - 4i) = -3 + 4i\\): \\(|z - (-3 + 4i)|\\).',
          'Calculate modulus of center: \\(|-3 + 4i| = \\sqrt{(-3)^2 + 4^2} = 5\\).',
          'Apply triangle inequality bounds: \\(|z| = 2\\), distance to origin is 5.',
          '\\(\\max = 5 + 2 = 7\\); \\(\\min = |5 - 2| = 3\\).',
        ],
        takeaway: 'Triangle inequality gives instantaneous bounds for distances from circles.',
      },
    ],
    traps: [
      {
        id: 't-04-1',
        trap: 'Assuming \\(|z_1 + z_2| = |z_1| + |z_2|\\).',
        whyWrong: 'Modulus represents vector length. In general, length of sum is strictly less than sum of lengths unless vectors point in the same direction.',
        correction: 'Use \\(|z_1 + z_2| \\le |z_1| + |z_2|\\). Equality holds iff \\(\\text{Arg}(z_1) = \\text{Arg}(z_2)\\).',
      },
      {
        id: 't-04-2',
        trap: 'Confusing \\(|z|^2\\) with \\(z^2\\).',
        whyWrong: '\\(|z|^2 = a^2 + b^2\\) is always a real number \\(\\ge 0\\); \\(z^2 = (a^2 - b^2) + 2abi\\) has an imaginary part.',
        correction: 'Remember \\(|z|^2 = z \\bar{z}\\), not \\(z \\cdot z\\).',
      },
    ],
    rapidRecall: [
      '\\(|z| = \\sqrt{a^2 + b^2}\\), \\(\\bar{z} = a - ib\\)',
      '\\(z \\bar{z} = |z|^2 = |\\bar{z}|^2\\)',
      '\\(\\text{Re}(z) = \\frac{z + \\bar{z}}{2}\\), \\(\\text{Im}(z) = \\frac{z - \\bar{z}}{2i}\\)',
      '\\(|z_1 z_2| = |z_1||z_2|\\), \\(|z_1/z_2| = |z_1|/|z_2|\\)',
      '\\(||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|\\)',
      '\\(|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)\\)',
      'If \\(|z| = 1\\), then \\(1/z = \\bar{z}\\)',
    ],
  },
  {
    id: 'mod-05',
    number: 5,
    title: 'Argand Plane and Geometric Interpretation',
    shortTitle: 'Argand Plane',
    priority: 'Very High',
    category: 'Complex Geometry',
    estimatedMinutes: 4,
    conceptSnapshot:
      'The Argand plane (complex plane) provides a 2D geometric visualization where the horizontal axis represents \\(\\text{Re}(z)\\) and the vertical axis represents \\(\\text{Im}(z)\\). Every complex number \\(z = a + ib\\) corresponds uniquely to the point \\((a, b)\\) and its position vector from the origin. Distances between points equal \\(|z_1 - z_2|\\), and geometric reflections and rotations map to elementary complex operations.',
    definitions: [
      {
        term: 'Argand Diagram / Complex Plane',
        symbol: '\\mathbb{C} \\cong \\mathbb{R}^2',
        definition:
          'A plane with mutually perpendicular axes: the horizontal Real Axis and vertical Imaginary Axis. The complex number \\(z = a + ib\\) is plotted at coordinates \\((a, b)\\).',
      },
      {
        term: 'Distance Between Two Complex Numbers',
        symbol: '|z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}',
        definition:
          'The Euclidean distance between the points representing \\(z_1 = a + ib\\) and \\(z_2 = c + id\\).',
      },
      {
        term: 'Midpoint of Segment',
        symbol: 'z_{\\text{mid}} = \\frac{z_1 + z_2}{2}',
        definition:
          'The complex number representing the midpoint of the segment joining \\(z_1\\) and \\(z_2\\).',
      },
    ],
    formulas: [
      {
        id: 'c5-f1',
        title: 'Geometric Transformation Dictionary',
        latex: '\\bar{z} = (a, -b) \\;[\\text{Reflect } x], \\quad -\\bar{z} = (-a, b) \\;[\\text{Reflect } y], \\quad -z = (-a, -b) \\;[180^\\circ \\text{ origin}]',
        meaning: 'Basic symmetry operations in the complex plane.',
      },
      {
        id: 'c5-f2',
        title: 'Rotational Multiplication by i',
        latex: 'i z = i(a + ib) = -b + ia \\implies \\text{Rotate } +90^\\circ \\text{ anticlockwise}',
        meaning: 'Multiplication by i rotates the vector by 90 degrees without altering magnitude.',
      },
      {
        id: 'c5-f3',
        title: 'Section Formula (Internal & External)',
        latex: 'z = \\frac{m z_2 + n z_1}{m + n} \\;(\\text{internal}), \\qquad z = \\frac{m z_2 - n z_1}{m - n} \\;(\\text{external})',
        meaning: 'Divides the segment joining z1 and z2 in the ratio m : n.',
      },
    ],
    visualKey: 'argand-plane-explorer',
    visualCaption:
      'Flagship interactive Argand plane: click anywhere or adjust sliders to inspect coordinates, projections, quadrant, modulus, and conjugate.',
    comparisonTables: [
      {
        title: 'Four Quadrants in the Argand Plane',
        headers: ['Quadrant / Location', 'Sign of a = Re(z)', 'Sign of b = Im(z)', 'Principal Argument Range', 'Example Point'],
        rows: [
          { cells: ['Quadrant I', 'a > 0', 'b > 0', '0 < \\theta < \\pi/2', 'z = 2 + 3i'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Quadrant II', 'a < 0', 'b > 0', '\\pi/2 < \\theta < \\pi', 'z = -2 + 3i'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Quadrant III', 'a < 0', 'b < 0', '-\\pi < \\theta < -\\pi/2', 'z = -2 - 3i'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Quadrant IV', 'a > 0', 'b < 0', '-\\pi/2 < \\theta < 0', 'z = 2 - 3i'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Positive Real Axis', 'a > 0', 'b = 0', '\\theta = 0', 'z = 4'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Negative Real Axis', 'a < 0', 'b = 0', '\\theta = \\pi', 'z = -4'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Positive Imag Axis', 'a = 0', 'b > 0', '\\theta = \\pi/2', 'z = 4i'], isLatexCell: [false, true, true, true, true] },
          { cells: ['Negative Imag Axis', 'a = 0', 'b < 0', '\\theta = -\\pi/2', 'z = -4i'], isLatexCell: [false, true, true, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Position Vector: Every complex number \\(z\\) can be viewed as an arrow starting at origin \\((0, 0)\\) and terminating at \\((a, b)\\).',
      'Displacement Vector: The vector from \\(z_1\\) to \\(z_2\\) is represented by \\(z_2 - z_1\\), whose length is \\(|z_2 - z_1|\\).',
      'Centroid of a triangle with vertices \\(z_1, z_2, z_3\\): \\(z_G = \\frac{z_1 + z_2 + z_3}{3}\\).',
    ],
    shortcuts: [
      {
        title: 'Instant Distance Calculation',
        technique:
          'To find the distance between \\(z_1 = 3 + 4i\\) and \\(z_2 = -1 + 7i\\), compute \\(|z_1 - z_2| = |(3 - (-1)) + (4 - 7)i| = |4 - 3i| = \\sqrt{4^2 + (-3)^2} = 5\\).',
        latex: '|z_1 - z_2| = |4 - 3i| = 5',
      },
      {
        title: 'Right-Angle Rotation by i',
        technique:
          'To rotate any vector by \\(90^\\circ\\) anticlockwise, swap components and negate the new real part: \\((a, b) \\to (-b, a)\\).',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the midpoint and length of the segment connecting \\(z_1 = 1 + 5i\\) and \\(z_2 = 7 - 3i\\).',
        steps: [
          'Midpoint: \\(z_{\\text{mid}} = \\frac{(1 + 7) + (5 - 3)i}{2} = \\frac{8 + 2i}{2} = 4 + i\\).',
          'Length: \\(|z_1 - z_2| = |(1 - 7) + (5 - (-3))i| = |-6 + 8i| = \\sqrt{(-6)^2 + 8^2} = 10\\).',
        ],
        takeaway: 'Midpoint is average of numbers; distance is modulus of difference.',
      },
    ],
    traps: [
      {
        id: 't-05-1',
        trap: 'Confusing vector addition with multiplying coordinates.',
        whyWrong: 'Vector addition adds components; multiplication mixes real and imaginary terms and scales/rotates.',
        correction: '\\(z_1 + z_2\\) is diagonal of parallelogram; \\(z_1 z_2\\) is rotation and scaling.',
      },
    ],
    rapidRecall: [
      'Point coordinates: \\(z = a + ib \\leftrightarrow (a, b)\\)',
      'Distance between \\(z_1\\) and \\(z_2\\): \\(|z_1 - z_2|\\)',
      'Midpoint: \\((z_1 + z_2)/2\\); Centroid: \\((z_1 + z_2 + z_3)/3\\)',
      '\\(iz\\) rotates by \\(+90^\\circ\\); \\(-iz\\) rotates by \\(-90^\\circ\\); \\(-z\\) rotates by \\(180^\\circ\\)',
      '\\(\\bar{z}\\) reflects across real axis; \\(-\\bar{z}\\) reflects across imaginary axis',
    ],
  },
  {
    id: 'mod-06',
    number: 6,
    title: 'Argument and Polar Representation',
    shortTitle: 'Argument & Polar Form',
    priority: 'Very High',
    category: 'Complex Geometry',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Any non-zero complex number \\(z = a + ib\\) can be uniquely expressed in polar coordinates as \\(z = r(\\cos\\theta + i\\sin\\theta)\\), where \\(r = |z| > 0\\) is the modulus and \\(\\theta\\) is the argument. By standard mathematical convention, the Principal Argument \\(\\text{Arg}(z)\\) is restricted to the interval \\(-\\pi < \\theta \\le \\pi\\). Calculating \\(\\theta\\) requires identifying the correct quadrant, as \\(\\arctan(b/a)\\) alone is ambiguous.',
    definitions: [
      {
        term: 'Polar Representation',
        symbol: 'z = r(\\cos\\theta + i\\sin\\theta) = r\\text{ cis }\\theta = r e^{i\\theta}',
        definition:
          'Representation in terms of radial distance \\(r = |z|\\) and direction angle \\(\\theta\\). \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).',
        condition: '\\(z \\ne 0\\); \\(r > 0\\).',
      },
      {
        term: 'Principal Argument (Arg z)',
        symbol: '-\\pi < \\text{Arg}(z) \\le \\pi',
        definition:
          'The unique angle measured from the positive real axis to the position vector of \\(z\\). Counterclockwise angles are positive \\((0, \\pi]\\); clockwise angles are negative \\((-\\pi, 0)\\).',
        condition: 'Argument of zero \\(z = 0\\) is strictly UNDEFINED.',
      },
      {
        term: 'General Argument (arg z)',
        symbol: '\\arg(z) = \\text{Arg}(z) + 2k\\pi, \\quad k \\in \\mathbb{Z}',
        definition:
          'Infinitely many equivalent angles differing by integer multiples of \\(2\\pi\\) representing the same geometric direction.',
      },
    ],
    formulas: [
      {
        id: 'c6-f1',
        title: 'Quadrant-Aware Argument Formula',
        latex: '\\text{Arg}(z) = \\begin{cases} \\alpha & \\text{Quad I } (a>0, b>0) \\\\[4pt] \\pi - \\alpha & \\text{Quad II } (a<0, b>0) \\\\[4pt] -(\\pi - \\alpha) = -\\pi + \\alpha & \\text{Quad III } (a<0, b<0) \\\\[4pt] -\\alpha & \\text{Quad IV } (a>0, b<0) \\end{cases}',
        meaning: 'Where alpha = arctan(|b/a|) is the acute reference angle.',
      },
      {
        id: 'c6-f2',
        title: 'Standard Polar Forms of Unit Numbers',
        latex: '1 = \\text{cis } 0, \\quad i = \\text{cis } \\frac{\\pi}{2}, \\quad -1 = \\text{cis } \\pi, \\quad -i = \\text{cis }\\left(-\\frac{\\pi}{2}\\right)',
        meaning: 'Fundamental axial constants in polar form.',
      },
      {
        id: 'c6-f3',
        title: 'Argument Product & Quotient Rules',
        latex: '\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2k\\pi, \\qquad \\text{Arg}\\left(\\frac{z_1}{z_2}\\right) = \\text{Arg}(z_1) - \\text{Arg}(z_2) + 2k\\pi',
        meaning: 'Arguments add under multiplication and subtract under division, adjusted into (-pi, pi].',
      },
      {
        id: 'c6-f4',
        title: 'Euler Form (cis notation)',
        latex: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\implies z = r e^{i\\theta}',
        meaning: 'Compact exponential formulation connecting trigonometry with complex numbers.',
      },
    ],
    visualKey: 'polar-conversion-lab',
    visualCaption:
      'Cartesian to polar conversion lab: drag or input values to observe the radial vector, angle arc, and quadrant-aware argument.',
    comparisonTables: [
      {
        title: 'Canonical Polar Forms for Common Complex Numbers',
        headers: ['Cartesian z', 'Modulus r', 'Reference Angle α', 'Principal Arg θ', 'Polar Representation'],
        rows: [
          { cells: ['1 + i', '\\sqrt{2}', '\\pi/4', '\\pi/4', '\\sqrt{2}[\\cos(\\pi/4) + i\\sin(\\pi/4)]'], isLatexCell: [true, true, true, true, true] },
          { cells: ['-1 + i', '\\sqrt{2}', '\\pi/4', '3\\pi/4', '\\sqrt{2}[\\cos(3\\pi/4) + i\\sin(3\\pi/4)]'], isLatexCell: [true, true, true, true, true] },
          { cells: ['-1 - i', '\\sqrt{2}', '\\pi/4', '-3\\pi/4', '\\sqrt{2}[\\cos(-3\\pi/4) + i\\sin(-3\\pi/4)]'], isLatexCell: [true, true, true, true, true] },
          { cells: ['1 - i', '\\sqrt{2}', '\\pi/4', '-\\pi/4', '\\sqrt{2}[\\cos(-\\pi/4) + i\\sin(-\\pi/4)]'], isLatexCell: [true, true, true, true, true] },
          { cells: ['1 + i\\sqrt{3}', '2', '\\pi/3', '\\pi/3', '2[\\cos(\\pi/3) + i\\sin(\\pi/3)]'], isLatexCell: [true, true, true, true, true] },
          { cells: ['-\\sqrt{3} + i', '2', '\\pi/6', '5\\pi/6', '2[\\cos(5\\pi/6) + i\\sin(5\\pi/6)]'], isLatexCell: [true, true, true, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Undefined Argument at Origin: The number \\(z = 0\\) has modulus \\(r = 0\\), but its direction angle \\(\\theta\\) is completely undefined.',
      'Negative Real Axis Boundary: \\(\\text{Arg}(-a) = \\pi\\) (not \\(-\\pi\\)), because the principal interval includes \\(\\pi\\) and excludes \\(-\\pi\\): \\((-\\pi, \\pi]\\).',
      'Conjugate Argument: \\(\\text{Arg}(\\bar{z}) = -\\text{Arg}(z)\\) (except when \\(z\\) lies on negative real axis, where \\(\\text{Arg}(z) = \\pi\\)).',
    ],
    shortcuts: [
      {
        title: 'Acute Reference Angle Protocol',
        technique:
          '1. Calculate acute \\(\\alpha = \\arctan\\left|\\frac{b}{a}\\right|\\). 2. Inspect signs of \\(a\\) and \\(b\\) to assign quadrant. 3. Apply: Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-(\\pi - \\alpha)\\); Q4: \\(-\\alpha\\).',
      },
    ],
    microExamples: [
      {
        prompt: 'Convert \\(z = -1 - i\\sqrt{3}\\) into polar form.',
        steps: [
          'Calculate modulus: \\(r = \\sqrt{(-1)^2 + (-\\sqrt{3})^2} = \\sqrt{1 + 3} = 2\\).',
          'Find acute reference angle: \\(\\tan\\alpha = |-\\sqrt{3}/(-1)| = \\sqrt{3} \\implies \\alpha = \\pi/3\\).',
          'Identify quadrant: \\(a < 0, b < 0 \\implies\\) Quadrant III.',
          'Calculate principal argument: \\(\\theta = -(\\pi - \\pi/3) = -2\\pi/3\\).',
          'Write polar form: \\(2[\\cos(-2\\pi/3) + i\\sin(-2\\pi/3)]\\).',
        ],
        takeaway: 'Quadrant III requires subtracting alpha from pi and negating.',
      },
    ],
    traps: [
      {
        id: 't-06-1',
        trap: 'Using \\(\\theta = \\arctan(b/a)\\) blindly without checking the quadrant.',
        whyWrong: 'For \\(z = -1 - i\\), \\(b/a = (-1)/(-1) = 1\\), giving \\(\\arctan(1) = \\pi/4\\) (Quadrant I), but \\(-1 - i\\) is in Quadrant III!',
        correction: 'Always use reference angle \\(\\alpha\\) and quadrant adjustment: \\(\\theta = -3\\pi/4\\).',
      },
      {
        id: 't-06-2',
        trap: 'Giving \\(\\text{Arg}(0) = 0\\).',
        whyWrong: 'The origin has zero length; it points in no unique direction.',
        correction: 'Argument of \\(0\\) is strictly undefined.',
      },
    ],
    rapidRecall: [
      '\\(z = r(\\cos\\theta + i\\sin\\theta)\\), \\(r = |z|\\)',
      'Principal argument: \\(-\\pi < \\text{Arg}(z) \\le \\pi\\)',
      'Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-\\pi + \\alpha\\); Q4: \\(-\\alpha\\)',
      '\\(\\text{Arg}(0)\\) is undefined',
      '\\(\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) \\pmod{2\\pi}\\)',
      '\\(\\text{Arg}(z_1 / z_2) = \\text{Arg}(z_1) - \\text{Arg}(z_2) \\pmod{2\\pi}\\)',
    ],
  },
  {
    id: 'mod-07',
    number: 7,
    title: 'Geometric Interpretation of Complex Operations',
    shortTitle: 'Geometric Operations',
    priority: 'High',
    category: 'Complex Geometry',
    estimatedMinutes: 4,
    conceptSnapshot:
      'Arithmetic operations on complex numbers map directly to fundamental 2D geometric transformations. Addition is vector translation via the Parallelogram Law. Multiplication by \\(r(\\cos\\theta + i\\sin\\theta)\\) scales the vector by \\(r\\) and rotates it by angle \\(\\theta\\). De Moivre\'s Theorem generalizes this to powers: \\([r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)\\).',
    definitions: [
      {
        term: 'Vector Addition (Parallelogram Law)',
        symbol: '\\vec{z}_1 + \\vec{z}_2',
        definition:
          'The sum \\(z_1 + z_2\\) is the fourth vertex of the parallelogram formed by origin \\(0\\), \\(z_1\\), and \\(z_2\\).',
      },
      {
        term: 'Multiplication as Rotation and Scaling',
        symbol: 'z_1 z_2 = (r_1 r_2) \\text{ cis}(\\theta_1 + \\theta_2)',
        definition:
          'Multiplication multiplies moduli \\(r_1 r_2\\) and adds arguments \\(\\theta_1 + \\theta_2\\). If \\(|z_2| = 1\\), it is a pure rotation without scaling.',
      },
      {
        term: 'Division as Inverse Rotation and Scaling',
        symbol: '\\frac{z_1}{z_2} = \\left(\\frac{r_1}{r_2}\\right) \\text{ cis}(\\theta_1 - \\theta_2)',
        definition:
          'Division divides moduli \\(r_1 / r_2\\) and subtracts arguments \\(\\theta_1 - \\theta_2\\).',
        condition: '\\(z_2 \\ne 0\\).',
      },
      {
        term: "De Moivre's Theorem (Supporting Tool)",
        symbol: '(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)',
        definition:
          'Valid for any integer \\(n\\). Enables rapid evaluation of large powers and roots of complex numbers.',
      },
    ],
    formulas: [
      {
        id: 'c7-f1',
        title: 'Polar Multiplication Law',
        latex: 'z_1 z_2 = r_1 r_2 [\\cos(\\theta_1 + \\theta_2) + i\\sin(\\theta_1 + \\theta_2)]',
        meaning: 'Length is multiplied; angle is rotated.',
      },
      {
        id: 'c7-f2',
        title: 'Polar Division Law',
        latex: '\\frac{z_1}{z_2} = \\frac{r_1}{r_2} [\\cos(\\theta_1 - \\theta_2) + i\\sin(\\theta_1 - \\theta_2)]',
        meaning: 'Length is scaled down; angle is rotated clockwise by theta2.',
      },
      {
        id: 'c7-f3',
        title: "De Moivre's Power Formula",
        latex: 'z^n = [r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)',
        meaning: 'Raises modulus to power n while multiplying argument by n.',
      },
    ],
    visualKey: 'complex-transformations',
    visualCaption:
      'Geometric transformation lab: inspect how multiplying by i (+90°), -1 (180°), or scaling alters the position vector.',
    comparisonTables: [
      {
        title: 'Geometric Transformation Matrix',
        headers: ['Operation', 'Transformation Effect', 'Modulus Change', 'Argument Change'],
        rows: [
          { cells: ['Multiply by i', 'Rotate +90° counterclockwise', 'Modulus unchanged (|i| = 1)', '\\theta \\to \\theta + \\pi/2'], isLatexCell: [false, false, false, true] },
          { cells: ['Multiply by -i', 'Rotate 90° clockwise', 'Modulus unchanged (|-i| = 1)', '\\theta \\to \\theta - \\pi/2'], isLatexCell: [false, false, false, true] },
          { cells: ['Multiply by -1', 'Point reflection through origin (180°)', 'Modulus unchanged (|-1| = 1)', '\\theta \\to \\theta + \\pi'], isLatexCell: [false, false, false, true] },
          { cells: ['Conjugation z̄', 'Reflection across Real Axis', 'Modulus unchanged (|z̄| = |z|)', '\\theta \\to -\\theta'], isLatexCell: [false, false, false, true] },
          { cells: ['Multiply by k > 0', 'Pure scaling / dilation along same ray', 'Scaled by k', 'Argument unchanged'], isLatexCell: [false, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Unimodular rotations: Multiplying any number by \\(e^{i\\theta}\\) rotates its position vector counterclockwise by angle \\(\\theta\\) without changing its distance from the origin.',
      'Perpendicularity: Two vectors \\(z_1\\) and \\(z_2\\) are perpendicular iff \\(z_1 / z_2\\) is purely imaginary (\\(\\text{Re}(z_1/z_2) = 0\\)).',
      'Collinearity: Three points \\(z_1, z_2, z_3\\) are collinear iff \\(\\frac{z_3 - z_1}{z_2 - z_1}\\) is purely real.',
    ],
    shortcuts: [
      {
        title: 'De Moivre High-Power Evaluation',
        technique:
          'To compute \\((1 + i\\sqrt{3})^{12}\\), convert to polar \\([2 \\text{ cis}(\\pi/3)]^{12} = 2^{12} \\text{ cis}(12 \\cdot \\pi/3) = 4096 \\text{ cis}(4\\pi) = 4096(1) = 4096\\).',
        latex: '(1 + i\\sqrt{3})^{12} = 4096',
      },
    ],
    microExamples: [
      {
        prompt: 'If \\(z = 3 + 4i\\), what complex number results from rotating \\(z\\) counterclockwise by \\(90^\\circ\\)?',
        steps: [
          'Counterclockwise rotation by \\(90^\\circ\\) corresponds to multiplying by \\(i\\).',
          'Compute: \\(i(3 + 4i) = 3i + 4i^2 = 3i - 4 = -4 + 3i\\).',
        ],
        takeaway: 'Multiplication by i swaps components: (a, b) -> (-b, a).',
      },
    ],
    traps: [
      {
        id: 't-07-1',
        trap: 'Assuming \\(\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2)\\) without range reduction.',
        whyWrong: 'If both arguments are \\(3\\pi/4\\), their sum is \\(6\\pi/4 = 3\\pi/2\\), which exceeds the principal interval \\((-\\pi, \\pi]\\).',
        correction: 'Subtract \\(2\\pi\\) to restore principal range: \\(3\\pi/2 - 2\\pi = -\\pi/2\\).',
      },
    ],
    rapidRecall: [
      'Addition = Parallelogram vector translation',
      '\\(z_1 z_2 = r_1 r_2 \\text{ cis}(\\theta_1 + \\theta_2)\\) (Scale & Rotate)',
      '\\(z_1 / z_2 = (r_1/r_2) \\text{ cis}(\\theta_1 - \\theta_2)\\)',
      '\\(iz\\) rotates by \\(+90^\\circ\\); \\(-iz\\) rotates by \\(-90^\\circ\\)',
      'De Moivre: \\((\\text{cis }\\theta)^n = \\text{cis}(n\\theta)\\)',
      '\\(z_1 \\perp z_2 \\iff z_1 / z_2\\) is purely imaginary',
    ],
  },
  {
    id: 'mod-08',
    number: 8,
    title: 'Complex Number Loci and Inequalities',
    shortTitle: 'Complex Loci & Regions',
    priority: 'High',
    category: 'Complex Geometry',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Geometric loci in the complex plane translate algebraic distance equations into familiar geometric shapes. The equation \\(|z - z_0| = r\\) defines a circle of radius \\(r\\) centered at \\(z_0\\), while \\(|z - z_1| = |z - z_2|\\) defines the perpendicular bisector of the segment connecting \\(z_1\\) and \\(z_2\\). Modulus inequalities represent disks, annular rings, and half-planes.',
    definitions: [
      {
        term: 'Circle Locus',
        symbol: '|z - z_0| = r',
        definition:
          'Set of all points \\(z\\) at constant Euclidean distance \\(r > 0\\) from a fixed center \\(z_0\\). Represents the circle boundary.',
      },
      {
        term: 'Closed & Open Disk',
        symbol: '|z - z_0| \\le r \\;(\\text{closed}), \\quad |z - z_0| < r \\;(\\text{open})',
        definition:
          '\\(\\le r\\) includes interior points and solid boundary; \\(< r\\) includes interior points and excludes dashed boundary.',
      },
      {
        term: 'Perpendicular Bisector Locus',
        symbol: '|z - z_1| = |z - z_2|',
        definition:
          'Set of all points \\(z\\) equidistant from two distinct points \\(z_1\\) and \\(z_2\\). Represents the perpendicular bisector line of the segment \\(z_1 z_2\\).',
      },
      {
        term: 'Ray Locus',
        symbol: '\\text{Arg}(z - z_0) = \\theta',
        definition:
          'A straight ray emanating from \\(z_0\\) at angle \\(\\theta\\) to the positive real direction, EXCLUDING the initial point \\(z_0\\).',
      },
    ],
    formulas: [
      {
        id: 'c8-f1',
        title: 'Circle Equation in Cartesian Coordinates',
        latex: '|z - (x_0 + iy_0)| = r \\iff (x - x_0)^2 + (y - y_0)^2 = r^2',
        meaning: 'Converts complex modulus circle into standard Cartesian circle equation.',
      },
      {
        id: 'c8-f2',
        title: 'Perpendicular Bisector Equation',
        latex: '|z - z_1|^2 = |z - z_2|^2 \\iff z(\\bar{z}_1 - \\bar{z}_2) + \\bar{z}(z_1 - z_2) = |z_1|^2 - |z_2|^2',
        meaning: 'Linear equation in z and z_bar defining a straight line.',
      },
      {
        id: 'c8-f3',
        title: 'Extremum Distances from Point to Circle',
        latex: '\\max |p - z| = |p - z_0| + r, \\qquad \\min |p - z| = ||p - z_0| - r|',
        meaning: 'Maximum and minimum distances from an external point p to circle |z - z0| = r.',
      },
      {
        id: 'c8-f4',
        title: 'Apollonius Circle Locus',
        latex: '\\left|\\frac{z - z_1}{z - z_2}\\right| = k \\quad (k \\ne 1, k > 0) \\implies \\text{Circle of Apollonius}',
        meaning: 'If k = 1, locus is perpendicular bisector; if k != 1, locus is a circle.',
      },
    ],
    visualKey: 'complex-locus',
    visualCaption:
      'Interactive locus explorer: select circle, disk, exterior, or perpendicular bisector to inspect boundary and interior regions.',
    comparisonTables: [
      {
        title: 'Standard Complex Loci Directory',
        headers: ['Complex Equation / Inequality', 'Geometric Locus Description', 'Boundary Status', 'IISER Exam Tip'],
        rows: [
          { cells: ['|z - z_0| = r', 'Circle centered at z₀ of radius r', 'Solid boundary line', 'Points strictly on the perimeter'], isLatexCell: [true, false, false, false] },
          { cells: ['|z - z_0| \\le r', 'Closed circular disk', 'Solid boundary included', 'Interior plus perimeter'], isLatexCell: [true, false, false, false] },
          { cells: ['|z - z_0| < r', 'Open circular disk', 'Dashed boundary excluded', 'Strictly interior points'], isLatexCell: [true, false, false, false] },
          { cells: ['|z - z_1| = |z - z_2|', 'Perpendicular bisector of z₁z₂', 'Straight line', 'If z₁ = a, z₂ = -a, bisector is imaginary axis'], isLatexCell: [true, false, false, false] },
          { cells: ['\\text{Re}(z) = c', 'Vertical line x = c', 'Straight vertical line', 'Infinite extent parallel to Im axis'], isLatexCell: [true, false, false, false] },
          { cells: ['\\text{Im}(z) = d', 'Horizontal line y = d', 'Straight horizontal line', 'Infinite extent parallel to Re axis'], isLatexCell: [true, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Collinear centers: For any point \\(p\\) outside the circle \\(|z - z_0| = r\\), the closest and farthest points on the circle lie on the straight line connecting \\(p\\) and \\(z_0\\).',
      'The ray \\(\\text{Arg}(z - z_0) = \\theta\\) does NOT contain \\(z_0\\) because \\(\\text{Arg}(0)\\) is undefined.',
      'Annular Ring: \\(r_1 \\le |z - z_0| \\le r_2\\) represents a washer region between concentric circles of radii \\(r_1\\) and \\(r_2\\).',
    ],
    shortcuts: [
      {
        title: 'Instant Bisector Check',
        technique:
          'To test if a point \\(w\\) lies on \\(|z - z_1| = |z - z_2|\\), compute the two Euclidean distances directly. If equal, \\(w\\) lies on the line.',
      },
      {
        title: 'Circle Modulus Bound Trick',
        technique:
          'If \\(|z - 3| = 2\\), find bounds of \\(|z|\\): center \\(z_0 = 3\\), radius \\(r = 2\\). Minimum \\(|z| = |3| - 2 = 1\\); Maximum \\(|z| = |3| + 2 = 5\\).',
        latex: '1 \\le |z| \\le 5',
      },
    ],
    microExamples: [
      {
        prompt: 'Identify the locus of \\(z\\) satisfying \\(|z - 2i| = |z + 2i|\\).',
        steps: [
          'Recognize form: \\(|z - z_1| = |z - z_2|\\) with \\(z_1 = 2i\\) and \\(z_2 = -2i\\).',
          'The segment connects \\((0, 2)\\) and \\((0, -2)\\) along the imaginary axis.',
          'The perpendicular bisector passes through midpoint \\((0, 0)\\) and is horizontal.',
          'Therefore, the locus is the entire Real Axis: \\(\\text{Im}(z) = 0\\) (or \\(y = 0\\)).',
        ],
        takeaway: 'Equal distance from 2i and -2i identifies the real axis.',
      },
    ],
    traps: [
      {
        id: 't-08-1',
        trap: 'Including the center in a ray locus: thinking \\(\\text{Arg}(z - z_0) = \\theta\\) starts at and includes \\(z_0\\).',
        whyWrong: 'At \\(z = z_0\\), \\(z - z_0 = 0\\), whose argument is undefined.',
        correction: 'The ray strictly excludes its vertex \\(z_0\\).',
      },
      {
        id: 't-08-2',
        trap: 'Assuming \\(|z - z_1| = k|z - z_2|\\) is always a straight line.',
        whyWrong: 'It is a straight line ONLY when \\(k = 1\\). For any positive \\(k \\ne 1\\), it is a circle (Circle of Apollonius).',
        correction: 'Check \\(k\\): \\(k = 1 \\implies\\) line; \\(k \\ne 1 \\implies\\) circle.',
      },
    ],
    rapidRecall: [
      '\\(|z - z_0| = r\\) is a circle of radius \\(r\\) centered at \\(z_0\\)',
      '\\(|z - z_0| \\le r\\) is a closed disk; \\(< r\\) is an open disk',
      '\\(|z - z_1| = |z - z_2|\\) is the perpendicular bisector line',
      '\\(\\text{Arg}(z - z_0) = \\theta\\) is a ray (excluding \\(z_0\\))',
      '\\(\\max |z - p| = |p - z_0| + r\\); \\(\\min |z - p| = ||p - z_0| - r|\\)',
      '\\(|z - z_1| / |z - z_2| = k\\; (k \\ne 1)\\) is an Apollonius circle',
    ],
  },
];
