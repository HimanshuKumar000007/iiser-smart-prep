import { ImpQuestionItem } from './ImpQuestionsBank';

export type MathImpChapterKey =
  | 'math-sets'
  | 'math-counting'
  | 'math-complex'
  | 'math-trig'
  | 'math-vectors'
  | 'math-matrices'
  | 'math-coord'
  | 'math-3d'
  | 'math-seq'
  | 'math-limits'
  | 'math-diff'
  | 'math-integ'
  | 'math-diff-eq'
  | 'math-stats-prob';

export interface MathImpChapterBank {
  chapterLabel: string;
  title: string;
  subtitle: string;
  storageKey: string;
  questions: ImpQuestionItem[];
}

export const MATH_IMP_QUESTIONS: Record<MathImpChapterKey, MathImpChapterBank> = {
  'math-sets': {
    chapterLabel: 'Chapter 01',
    title: 'Sets and Logic — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (20 IAT-Level, 10 Official IAT PYQs, 10 Challengers) covering sets, intervals, Venn diagrams, Cartesian products, equivalence relations, real-valued functions, and functional equations.',
    storageKey: 'imp_q_math_sets_v2',
    questions: [
      {
        id: 'ms-1',
        category: 'iat_level',
        topic: 'Set Operations & Venn Diagrams',
        statement:
          "Let $A, B, C$ be subsets of a finite universal set $U$ such that $n(U) = 100$, $n(A) = 50$, $n(B) = 40$, $n(C) = 30$, $n(A \\cap B) = 15$, $n(B \\cap C) = 10$, $n(C \\cap A) = 12$, and $n(A \\cap B \\cap C) = 5$. What is $n\\big((A \\cup B) \\cap C'\\big)$?",
        options: ['$53$', '$58$', '$63$', '$68$'],
        correctIndex: 1,
        keyFormula: "$n((A \\cup B) \\cap C') = n(A \\cup B) - n((A \\cup B) \\cap C)$",
        explanation:
          '$n(A \\cup B) = 50 + 40 - 15 = 75$. Also $n((A \\cup B) \\cap C) = n((A \\cap C) \\cup (B \\cap C)) = 12 + 10 - 5 = 17$. Therefore, $n((A \\cup B) \\cap C\') = 75 - 17 = 58$.',
      },
      {
        id: 'ms-2',
        category: 'iat_level',
        topic: 'Counting Functions & Relations',
        statement:
          'Let $A = \\{1, 2, 3\\}$ and $B = \\{a, b\\}$. If $m$ is the number of onto (surjective) functions from $A$ to $B$, and $n$ is the number of reflexive relations on $A$, then $m + n$ equals:',
        options: ['$68$', '$70$', '$72$', '$74$'],
        correctIndex: 1,
        keyFormula: 'Onto functions $= 2^3 - 2$; Reflexive relations $= 2^{n^2 - n}$',
        explanation:
          'Total functions from $A$ to $B$ is $2^3 = 8$; subtracting the $2$ constant functions leaves $m = 6$ onto functions. For a set of size $3$, a reflexive relation fixes the $3$ diagonal pairs $(i,i)$ and allows free choice for the $9 - 3 = 6$ off-diagonal pairs, giving $n = 2^6 = 64$. Thus $m + n = 70$.',
      },
      {
        id: 'ms-3',
        category: 'iat_level',
        topic: 'Modulus & Signum Functions',
        statement:
          'Consider the real-valued function $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x|x| + \\operatorname{sgn}(x)$, where $\\operatorname{sgn}(0) = 0$ and $\\operatorname{sgn}(x) = \\frac{x}{|x|}$ for $x \\neq 0$. Which of the following is true?',
        options: [
          '$f$ is one-one and onto',
          '$f$ is one-one, but not onto',
          '$f$ is onto, but not one-one',
          '$f$ is neither one-one nor onto',
        ],
        correctIndex: 1,
        explanation:
          'For $x > 0$, $f(x) = x^2 + 1 \\in (1, \\infty)$ (strictly increasing); $f(0) = 0$; for $x < 0$, $f(x) = -x^2 - 1 \\in (-\\infty, -1)$ (strictly increasing). Hence $f$ is strictly increasing on all of $\\mathbb{R}$ (one-one), while $[-1, 1] \\setminus \\{0\\}$ is missing from its range (not onto).',
      },
      {
        id: 'ms-4',
        category: 'iat_level',
        topic: 'Intervals & Rational Inequalities',
        statement:
          'The set of all real values of $x$ satisfying $\\dfrac{|x - 1| - 2}{x^2 - 4} \\ge 0$ is:',
        options: [
          '$(-\\infty, -2) \\cup [-1, 2) \\cup [3, \\infty)$',
          '$(-\\infty, -2] \\cup [-1, 2] \\cup [3, \\infty)$',
          '$(-\\infty, -2) \\cup (-1, 2) \\cup (3, \\infty)$',
          '$[-1, 2) \\cup [3, \\infty)$',
        ],
        correctIndex: 0,
        explanation:
          'Numerator $\\ge 0 \\iff |x-1| \\ge 2 \\iff x \\le -1$ or $x \\ge 3$. Denominator roots $x = \\pm 2$ are excluded. Testing signs across critical points $-2, -1, 2, 3$ yields $(-\\infty, -2) \\cup [-1, 2) \\cup [3, \\infty)$.',
      },
      {
        id: 'ms-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Matrix Relations & Equivalence',
        statement:
          'Let $X$ be the set of all $2 \\times 2$ matrices with real entries and $R \\subset X \\times X$ be the relation $R = \\{(A, B) : AB = BA\\}$. Which of the following statements is true?',
        options: [
          '$R$ is reflexive and symmetric, but not transitive.',
          '$R$ is reflexive and transitive, but not symmetric.',
          '$R$ is symmetric and transitive, but not reflexive.',
          '$R$ is an equivalence relation.',
        ],
        correctIndex: 0,
        explanation:
          '$AA = AA$ (reflexive) and $AB = BA \\implies BA = AB$ (symmetric). Taking $B = I_2$, $A = \\begin{pmatrix}1 & 0 \\\\ 0 & 0\\end{pmatrix}$, and $C = \\begin{pmatrix}0 & 1 \\\\ 0 & 0\\end{pmatrix}$ gives $AB = BA$ and $BC = CB$, but $AC \\neq CA$, so $R$ is not transitive.',
      },
      {
        id: 'ms-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Determinant Equivalence Relation',
        statement:
          'Let $M$ be the set of all $3 \\times 3$ matrices with real entries, and consider the relation $R$ on $M$ defined by $R = \\{(A, B) \\in M \\times M : \\det(A - B) \\in \\mathbb{Z}\\}$. Which of the following statements is true?',
        options: [
          '$R$ is an equivalence relation.',
          '$R$ is reflexive and symmetric, but not transitive.',
          '$R$ is reflexive and transitive, but not symmetric.',
          '$R$ is symmetric and transitive, but not reflexive.',
        ],
        correctIndex: 1,
        explanation:
          '$\\det(A - A) = 0 \\in \\mathbb{Z}$ (reflexive), and $\\det(B - A) = (-1)^3 \\det(A - B) \\in \\mathbb{Z}$ (symmetric). For $A = \\operatorname{diag}(1/2, 2, 1)$, $B = O$, $C = \\operatorname{diag}(0, 1/2, -2)$, we have $\\det(A-B) = 1 \\in \\mathbb{Z}$ and $\\det(B-C) = 0 \\in \\mathbb{Z}$, yet $\\det(A-C) = 9/4 \\notin \\mathbb{Z}$ (not transitive).',
      },
      {
        id: 'ms-7',
        category: 'challenger',
        topic: 'Constrained Equivalence Relations',
        statement:
          'Let $S = \\{1, 2, 3, 4, 5\\}$. How many equivalence relations $R$ on $S$ satisfy both $(1, 2) \\in R$ and $(3, 4) \\notin R$?',
        options: ['$8$', '$10$', '$12$', '$15$'],
        correctIndex: 1,
        keyFormula: 'Bell numbers: $B_4 - B_3$',
        explanation:
          'Equivalence relations correspond to set partitions. Merging $1$ and $2$ into a single block $X = \\{1, 2\\}$ leaves $4$ elements $\\{X, 3, 4, 5\\}$, which have $B_4 = 15$ total partitions. Subtracting the partitions where $3$ and $4$ also share a block $Y = \\{3, 4\\}$ (partitions of $\\{X, Y, 5\\}$, $B_3 = 5$) gives $15 - 5 = 10$.',
      },
      {
        id: 'ms-8',
        category: 'challenger',
        topic: 'Functional Equations & Composition',
        statement:
          'Let $f(x)$ be a polynomial with real coefficients satisfying $f(x + y) = f(x) + f(y) + 2xy - 1$ for all $x, y \\in \\mathbb{R}$, and $f(1) = 3$. Then the number of real solutions to $f(f(x)) = 2$ is:',
        options: ['$0$', '$1$', '$2$', '$4$'],
        correctIndex: 0,
        explanation:
          'Setting $x = y = 0$ gives $f(0) = 1$. Defining $g(x) = f(x) - x^2 - 1$ yields the additive polynomial $g(x+y) = g(x) + g(y)$, so $g(x) = cx$. Since $f(1) = 3$, $c = 1$ and $f(x) = x^2 + x + 1 \\ge \\frac{3}{4}$. Solving $f(f(x)) = 2$ gives $f(x)^2 + f(x) - 1 = 0 \\implies f(x) = \\frac{-1 \\pm \\sqrt{5}}{2} < \\frac{3}{4}$, yielding $0$ real solutions.',
      },
      {
        id: 'ms-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Counting Surjective Functions',
        statement:
          'For $n \\ge 2$, the number of onto functions from the set $\\{1, 2, \\dots, n\\}$ to the set $\\{1, 2\\}$ is:',
        options: [
          '$2^n$',
          '$2^n - 2$',
          '$n!$',
          '$2^n - 1$',
        ],
        correctIndex: 1,
        keyFormula: 'Onto maps from $n$ elements to $2$ elements $= 2^n - 2$',
        explanation:
          'Each of the $n$ elements can map to either $1$ or $2$, giving $2^n$ total functions. Exactly two functions are not onto (all elements mapped to $1$, or all to $2$), so the number of onto functions is $2^n - 2$.',
      },
      {
        id: 'ms-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Bijections & Function Composition',
        statement:
          'A function $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying $(f \\circ f \\circ f)(x) = x$ for all $x \\in \\mathbb{R}$ is:',
        options: [
          'Onto but not one-one',
          'Neither one-one nor onto',
          'One-one and onto',
          'One-one but not onto',
        ],
        correctIndex: 2,
        explanation:
          'Since $f \\circ (f \\circ f) = (f \\circ f) \\circ f = \\operatorname{id}_{\\mathbb{R}}$, the function $f \\circ f$ is a two-sided inverse of $f$. Any invertible function is bijective (both one-one and onto).',
      },
      {
        id: 'ms-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Algebra of Function Composition',
        statement:
          'Let $f, g, h$ be functions from $\\mathbb{R}$ to $\\mathbb{R}$, with $f$ and $g$ invertible. Which of the following is NOT always true?',
        options: [
          '$f \\circ (g + h) = (f \\circ g) + (f \\circ h)$',
          '$f \\circ (g \\circ h) = (f \\circ g) \\circ h$',
          '$(f \\cdot g) \\circ h = (f \\circ h) \\cdot (g \\circ h)$',
          '$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Composition is associative and distributes from the right over pointwise products, and $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$. However, $f(g(x) + h(x)) = f(g(x)) + f(h(x))$ fails in general unless $f$ is additive (e.g., for $f(x)=x^2$).',
      },
      {
        id: 'ms-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Mathematical Logic & Induction',
        statement:
          'Let $P(n)$ be a statement for each natural number $n$. Assume that $P(n+1)$ is true whenever $P(n)$ is true. Suppose $P(2018)$ is true. Which statement is necessarily true?',
        options: [
          '$P(n)$ is true for exactly two values of $n$',
          '$P(n)$ is false for at most finitely many values of $n$',
          '$P(n)$ is false for infinitely many values of $n$',
          '$P(n)$ is true for all $n$',
        ],
        correctIndex: 1,
        explanation:
          'By forward induction starting at $n = 2018$, $P(n)$ is true for every integer $n \\ge 2018$. Only integers $1 \\le n \\le 2017$ could possibly make $P(n)$ false, so $P(n)$ is false for at most finitely many natural numbers.',
      },
      {
        id: 'ms-13',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Distance-Preserving Real Functions',
        statement:
          'How many functions $f: \\mathbb{R} \\to \\mathbb{R}$ satisfy $f(1) = 10$ and $|f(x) - f(y)| = |x - y|$ for all $x, y \\in \\mathbb{R}$?',
        options: [
          '$2$',
          '$3$',
          '$1$',
          '$4$',
        ],
        correctIndex: 0,
        explanation:
          'Setting $y = 1$ gives $|f(x) - 10| = |x - 1|$. For any $x \\neq 0, 1$, testing triangle equality against $|f(x) - f(0)| = |x|$ forces a constant sign across $\\mathbb{R}$, leaving only the two linear isometries $f(x) = x + 9$ and $f(x) = -x + 11$.',
      },
      {
        id: 'ms-14',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Subset Counting',
        statement:
          'Let $S$ be a non-empty set such that the total number of subsets of $S$ containing at most two elements is equal to $16$. Then the number of elements in $S$ equals:',
        options: [
          '$5$',
          '$6$',
          '$16$',
          '$7$',
        ],
        correctIndex: 0,
        explanation:
          'If $|S| = n$, then $\\binom{n}{0} + \\binom{n}{1} + \\binom{n}{2} = 16 \\implies 1 + n + \\frac{n(n-1)}{2} = 16 \\implies n^2 + n - 30 = 0 \\implies (n+6)(n-5) = 0$. Since $n > 0$, $n = 5$.',
      },
      {
        id: 'ms-15',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Self-Inverse Functions (Involutions)',
        statement:
          'The number of functions $f: \\{1, 2, 3, 4, 5\\} \\to \\{1, 2, 3, 4, 5\\}$ such that $f(f(n)) = n$ for all $n$ in the domain is:',
        options: [
          '$41$',
          '$25$',
          '$26$',
          '$120$',
        ],
        correctIndex: 2,
        explanation:
          'An involution decomposes into $k$ disjoint $2$-cycles and $5-2k$ fixed points: for $k=0$, $1$ map; for $k=1$, $\\binom{5}{2} = 10$ maps; for $k=2$, $\\frac{1}{2}\\binom{5}{2}\\binom{3}{2} = 15$ maps. Total $= 1 + 10 + 15 = 26$.',
      },
      {
        id: 'ms-16',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Additive Functions & Bijectivity',
        statement:
          'Let $f: \\mathbb{Q} \\to \\mathbb{Q}$ be a function such that $f(x + y) = f(x) + f(y)$ for all $x, y \\in \\mathbb{Q}$, and $f(1) = 10$. Which one of the following statements is correct?',
        options: [
          '$f$ is bijective',
          '$f$ is injective but not surjective',
          '$f$ is surjective but not injective',
          '$f$ is neither injective nor surjective',
        ],
        correctIndex: 0,
        explanation:
          'By Cauchy’s additive equation over $\\mathbb{Q}$, $f(q) = q f(1) = 10q$ for every $q \\in \\mathbb{Q}$. Since $10 \\neq 0$, $f$ is strictly linear on $\\mathbb{Q}$ with inverse $f^{-1}(y) = y/10 \\in \\mathbb{Q}$, hence bijective.',
      },
      {
        id: 'ms-17',
        category: 'iat_level',
        topic: 'Set Representations & Unions',
        statement:
          'Let $A = \\{x \\in \\mathbb{R} : x^2 - 5x + 6 = 0\\}$ and $B = \\{x \\in \\mathbb{W} : x < 4\\}$, where $\\mathbb{W}$ is the set of whole numbers. Find the set $A \\cup B$.',
        options: [
          '$\\{0, 1, 2, 3\\}$',
          '$\\{2, 3\\}$',
          '$\\{1, 2, 3\\}$',
          '$\\{0, 1, 2, 3, 4\\}$',
        ],
        correctIndex: 0,
        explanation:
          'Solving $x^2 - 5x + 6 = (x-2)(x-3) = 0$ gives $A = \\{2, 3\\}$. Also $B = \\{0, 1, 2, 3\\}$. Hence $A \\cup B = \\{0, 1, 2, 3\\}$.',
      },
      {
        id: 'ms-18',
        category: 'iat_level',
        topic: 'Real Intervals & Set Difference',
        statement:
          'Let the closed interval $A = [2, 5]$ and the open interval $B = (3, 7)$. Then the set difference $A \\setminus B$ equals:',
        options: [
          '$[2, 3)$',
          '$[2, 3]$',
          '$(2, 3)$',
          '$[5, 7)$',
        ],
        correctIndex: 1,
        explanation:
          '$A \\setminus B$ contains all elements of $[2, 5]$ not in $(3, 7)$. Removing $(3, 5]$ from $[2, 5]$ leaves $[2, 3]$, since $3 \\notin (3, 7)$.',
      },
      {
        id: 'ms-19',
        category: 'iat_level',
        topic: 'Properties of Set Operations',
        statement:
          'For any two non-empty sets $A$ and $B$, the set expression $A \\setminus (A \\setminus B)$ simplifies identically to:',
        options: [
          '$A \\cup B$',
          '$A \\cap B$',
          '$A \\setminus B$',
          '$B \\setminus A$',
        ],
        correctIndex: 1,
        keyFormula: '$A \\setminus B = A \\cap B^\\prime$; De Morgan: $(A \\cap B^\\prime)^\\prime = A^\\prime \\cup B$',
        explanation:
          '$A \\setminus (A \\setminus B) = A \\cap (A \\cap B^\\prime)^\\prime = A \\cap (A^\\prime \\cup B) = (A \\cap A^\\prime) \\cup (A \\cap B) = \\emptyset \\cup (A \\cap B) = A \\cap B$.',
      },
      {
        id: 'ms-20',
        category: 'iat_level',
        topic: 'Symmetric Difference Cardinality',
        statement:
          'Let $A$ and $B$ be two subsets of a universal set $U$ with $n(U) = 100$, $n(A) = 40$, $n(B) = 60$, and $n(A \\cap B) = 15$. Find $n(A \\triangle B)$.',
        options: [
          '$55$',
          '$70$',
          '$85$',
          '$100$',
        ],
        correctIndex: 1,
        keyFormula: '$n(A \\triangle B) = n(A) + n(B) - 2n(A \\cap B)$',
        explanation:
          'The symmetric difference counts elements in exactly one of $A$ or $B$: $n(A \\triangle B) = 40 + 60 - 2(15) = 70$.',
      },
      {
        id: 'ms-21',
        category: 'iat_level',
        topic: 'Set Equality Deduction',
        statement:
          'Let $A, B,$ and $C$ be sets such that $A \\cap B = A \\cap C$ and $A \\cup B = A \\cup C$. Which condition must always hold?',
        options: [
          '$A = B$',
          '$A = C$',
          '$B = C$',
          '$A \\cap B = \\emptyset$',
        ],
        correctIndex: 2,
        explanation:
          'For any $x \\in B$, if $x \\in A$ then $x \\in A \\cap B = A \\cap C \\implies x \\in C$; if $x \\notin A$ then $x \\in A \\cup B = A \\cup C \\implies x \\in C$. Thus $B \\subseteq C$, and symmetrically $C \\subseteq B$, so $B = C$.',
      },
      {
        id: 'ms-22',
        category: 'iat_level',
        topic: 'Venn Diagrams & Three Sets',
        statement:
          'In a survey of $100$ students, $40$ like Python, $50$ like Java, and $30$ like C++. Furthermore, $15$ like Python and Java, $10$ like Java and C++, $8$ like Python and C++, and $5$ like all three. How many students like exactly one language?',
        options: [
          '$54$',
          '$69$',
          '$74$',
          '$92$',
        ],
        correctIndex: 1,
        explanation:
          'Strictly one language counts: Python only $= 40 - 15 - 8 + 5 = 22$; Java only $= 50 - 15 - 10 + 5 = 30$; C++ only $= 30 - 8 - 10 + 5 = 17$. Total $= 22 + 30 + 17 = 69$.',
      },
      {
        id: 'ms-23',
        category: 'iat_level',
        topic: 'Cartesian Products & Intersections',
        statement:
          'Let $A$ and $B$ be two finite sets such that $n(A) = 3$, $n(B) = 4$, and $n(A \\cap B) = 2$. What is the number of elements in $(A \\times B) \\cap (B \\times A)$?',
        options: [
          '$2$',
          '$4$',
          '$6$',
          '$12$',
        ],
        correctIndex: 1,
        keyFormula: '$(A \\times B) \\cap (C \\times D) = (A \\cap C) \\times (B \\cap D)$',
        explanation:
          'Using $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A) = (A \\cap B) \\times (A \\cap B)$, the cardinality is $[n(A \\cap B)]^2 = 2^2 = 4$.',
      },
      {
        id: 'ms-24',
        category: 'iat_level',
        topic: 'Counting Relations via Ordered Pairs',
        statement:
          'Set $A$ has $3$ elements and set $B$ has $4$ elements. How many relations from $A$ to $B$ contain exactly $2$ ordered pairs?',
        options: [
          '$12$',
          '$66$',
          '$132$',
          '$144$',
        ],
        correctIndex: 1,
        explanation:
          'Since $n(A \\times B) = 3 \\times 4 = 12$, a relation with exactly $2$ ordered pairs corresponds to selecting a $2$-element subset of $A \\times B$, which can be done in $\\binom{12}{2} = \\frac{12 \\times 11}{2} = 66$ ways.',
      },
      {
        id: 'ms-25',
        category: 'iat_level',
        topic: 'Types of Relations',
        statement:
          'A relation $R$ on the set of natural numbers $\\mathbb{N}$ is defined as $aRb \\iff a \\text{ divides } b$. Then $R$ is:',
        options: [
          'Reflexive and symmetric, but not transitive',
          'Reflexive and transitive, but not symmetric',
          'Symmetric and transitive, but not reflexive',
          'An equivalence relation',
        ],
        correctIndex: 1,
        explanation:
          '$a$ divides $a$ (reflexive); if $a \\mid b$ and $b \\mid c$ then $a \\mid c$ (transitive); however $2 \\mid 4$ while $4 \\nmid 2$, so $R$ is not symmetric.',
      },
      {
        id: 'ms-26',
        category: 'iat_level',
        topic: 'Reflexive & Symmetric Relations',
        statement:
          'Let $A = \\{1, 2, 3\\}$. How many distinct relations on $A$ are both reflexive and symmetric?',
        options: [
          '$8$',
          '$16$',
          '$32$',
          '$64$',
        ],
        correctIndex: 0,
        explanation:
          'All $3$ diagonal pairs $(1,1), (2,2), (3,3)$ are mandatory. The $6$ off-diagonal pairs split into $3$ symmetric pairs $\\{(1,2),(2,1)\\}$, $\\{(1,3),(3,1)\\}$, $\\{(2,3),(3,2)\\}$, each independently included or excluded: $2^3 = 8$.',
      },
      {
        id: 'ms-27',
        category: 'iat_level',
        topic: 'Equivalence Relations & Partitions',
        statement:
          'Let $A = \\{a, b, c\\}$. How many distinct equivalence relations can be defined on the set $A$?',
        options: [
          '$5$',
          '$8$',
          '$9$',
          '$27$',
        ],
        correctIndex: 0,
        explanation:
          'Equivalence relations on $A$ correspond bijectively to partitions of $A$: three singletons ($1$ way), one pair and one singleton ($\\binom{3}{2} = 3$ ways), and one block of all three ($1$ way), giving $1 + 3 + 1 = 5$.',
      },
      {
        id: 'ms-28',
        category: 'iat_level',
        topic: 'Modular Congruence Relations',
        statement:
          'Let $R$ be a relation on $\\mathbb{Z}$ defined by $aRb \\iff 3a + 4b$ is divisible by $7$. Which properties hold for $R$?',
        options: [
          'Reflexive, symmetric, and transitive (an equivalence relation)',
          'Reflexive and symmetric only',
          'Symmetric and transitive only',
          'Reflexive only',
        ],
        correctIndex: 0,
        explanation:
          'Note $4 \\equiv -3 \\pmod{7}$, so $3a + 4b \\equiv 3(a - b) \\pmod{7}$. Since $\\gcd(3, 7) = 1$, $7 \\mid (3a+4b) \\iff 7 \\mid (a-b)$, which is congruence modulo $7$ — a classic equivalence relation! (Checking transitivity: $a\\equiv b$ and $b\\equiv c \\pmod{7} \\implies a\\equiv c \\pmod{7}$.)',
      },
      {
        id: 'ms-29',
        category: 'iat_level',
        topic: 'Injectivity & Surjectivity',
        statement:
          'The real-valued function $f: \\mathbb{R} \\to (-1, 1)$ defined by $f(x) = \\dfrac{x}{1 + |x|}$ is:',
        options: [
          'One-one but not onto',
          'Onto but not one-one',
          'Neither one-one nor onto',
          'Bijective (both one-one and onto)',
        ],
        correctIndex: 3,
        explanation:
          'For $x \\ge 0$, $f(x) = \\frac{x}{1+x} = 1 - \\frac{1}{1+x}$ strictly increases on $[0, 1)$, and for $x < 0$, $f(x) = \\frac{x}{1-x}$ strictly increases on $(-1, 0)$. Hence $f$ strictly increases across $\\mathbb{R}$ with image $(-1, 1)$, so it is bijective.',
      },
      {
        id: 'ms-30',
        category: 'iat_level',
        topic: 'Inverse of a Function',
        statement:
          'Let $f: [1, \\infty) \\to [1, \\infty)$ be defined by $f(x) = 2^{x(x-1)}$. Its inverse function $f^{-1}(x)$ is:',
        options: [
          '$\\dfrac{1 + \\sqrt{1 + 4\\log_2 x}}{2}$',
          '$\\dfrac{1 - \\sqrt{1 + 4\\log_2 x}}{2}$',
          '$\\dfrac{-1 + \\sqrt{1 + 4\\log_2 x}}{2}$',
          '$\\dfrac{1 + \\sqrt{1 - 4\\log_2 x}}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Setting $y = 2^{x(x-1)}$ gives $x^2 - x - \\log_2 y = 0$, so $x = \\frac{1 \\pm \\sqrt{1 + 4\\log_2 y}}{2}$. Because $x \\ge 1$ and $\\log_2 y \\ge 0$, the $+$ root applies: $f^{-1}(x) = \\frac{1 + \\sqrt{1 + 4\\log_2 x}}{2}$.',
      },
      {
        id: 'ms-31',
        category: 'iat_level',
        topic: 'Domain of Composite Functions',
        statement:
          'Consider $f(x) = \\sqrt{x - 2}$ and $g(x) = x^2 - 7$. The domain of the composite function $(f \\circ g)(x)$ is:',
        options: [
          '$[3, \\infty)$',
          '$(-\\infty, -3] \\cup [3, \\infty)$',
          '$[-3, 3]$',
          '$[2, \\infty)$',
        ],
        correctIndex: 1,
        explanation:
          '$g(x)$ is defined for all $x \\in \\mathbb{R}$, and $f(g(x)) = \\sqrt{x^2 - 9}$ requires $x^2 - 9 \\ge 0$, giving $x \\le -3$ or $x \\ge 3$, i.e., $(-\\infty, -3] \\cup [3, \\infty)$.',
      },
      {
        id: 'ms-32',
        category: 'iat_level',
        topic: 'Floor & Fractional Part Functions',
        statement:
          'Let $\\lfloor x \\rfloor$ denote the greatest integer function and $\\{x\\} = x - \\lfloor x \\rfloor$ denote the fractional part function. Evaluate $\\lfloor 2.7 \\rfloor + \\{-1.2\\}$:',
        options: [
          '$1.5$',
          '$2.5$',
          '$2.8$',
          '$3.5$',
        ],
        correctIndex: 2,
        explanation:
          '$\\lfloor 2.7 \\rfloor = 2$, and since $\\lfloor -1.2 \\rfloor = -2$, we have $\\{-1.2\\} = -1.2 - (-2) = 0.8$. Their sum is $2 + 0.8 = 2.8$.',
      },
      {
        id: 'ms-33',
        category: 'challenger',
        topic: 'Logarithmic & Radical Domains',
        statement:
          'Find the maximal real domain of the function $f(x) = \\sqrt{\\log_3\\!\\left(\\dfrac{2x}{x - 1}\\right)}$.',
        options: [
          '$(-\\infty, -1] \\cup (1, \\infty)$',
          '$[-1, 1)$',
          '$(-\\infty, 0) \\cup (1, \\infty)$',
          '$[-1, \\infty)$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\log_3 u \\ge 0 \\iff u \\ge 1$ (which also ensures $u > 0$), we solve $\\frac{2x}{x-1} \\ge 1 \\iff \\frac{x+1}{x-1} \\ge 0$ with $x \\neq 1$. Sign analysis yields $x \\in (-\\infty, -1] \\cup (1, \\infty)$.',
      },
      {
        id: 'ms-34',
        category: 'challenger',
        topic: 'Decreasing-Base Log Domain',
        statement:
          'Find the maximal real domain of the function $f(x) = \\sqrt{\\log_{0.5}\\!\\left(\\dfrac{x}{x^2 - 1}\\right)}$.',
        options: [
          '$(-1, 0) \\cup \\left[\\dfrac{1 + \\sqrt{5}}{2}, \\infty\\right)$',
          '$\\left[\\dfrac{1 - \\sqrt{5}}{2}, 0\\right) \\cup \\left[\\dfrac{1 + \\sqrt{5}}{2}, \\infty\\right)$',
          '$(0, 1) \\cup \\left[\\dfrac{1 + \\sqrt{5}}{2}, \\infty\\right)$',
          '$\\left(-\\infty, \\dfrac{1 - \\sqrt{5}}{2}\\right] \\cup (1, \\infty)$',
        ],
        correctIndex: 1,
        explanation:
          'Log positivity $\\frac{x}{x^2-1} > 0$ gives $x \\in (-1, 0) \\cup (1, \\infty)$. Since base $0.5 < 1$, $\\log_{0.5}(u) \\ge 0 \\iff u \\le 1$. On $(-1, 0)$, $x^2-1 < 0$ flips the sign: $x \\ge x^2 - 1 \\implies x \\in \\left[\\frac{1-\\sqrt{5}}{2}, 0\\right)$. On $(1, \\infty)$, $x \\le x^2 - 1 \\implies x \\ge \\frac{1+\\sqrt{5}}{2}$. Union gives option B.',
      },
      {
        id: 'ms-35',
        category: 'challenger',
        topic: 'Range of Rational Quadratic',
        statement:
          'Determine the exact range of the real-valued rational function $f(x) = \\dfrac{x^2 - 3x + 4}{x^2 + 3x + 4}$ for all $x \\in \\mathbb{R}$.',
        options: [
          '$[-1, 1]$',
          '$\\left[\\dfrac{1}{7}, 7\\right]$',
          '$(-7, 7)$',
          '$\\left[\\dfrac{1}{4}, 4\\right]$',
        ],
        correctIndex: 1,
        explanation:
          'Since $x^2 + 3x + 4 > 0$ everywhere ($\\Delta = -7 < 0$), $y(x^2+3x+4) = x^2-3x+4 \\implies (y-1)x^2 + 3(y+1)x + 4(y-1) = 0$. Note $y=1$ occurs at $x=0$; otherwise $\\Delta_x = 9(y+1)^2 - 16(y-1)^2 \\ge 0 \\implies (-y+7)(7y-1) \\ge 0 \\implies \\frac{1}{7} \\le y \\le 7$.',
      },
      {
        id: 'ms-36',
        category: 'challenger',
        topic: 'Range of Inverse Trig Composition',
        statement:
          'Determine the exact range of the function $f(x) = \\sin^{-1}\\!\\left(\\dfrac{2x}{1 + x^2}\\right)$ for $x \\in \\mathbb{R}$.',
        options: [
          '$[0, \\pi]$',
          '$\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$',
          '$\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$',
          '$[-\\pi, \\pi]$',
        ],
        correctIndex: 1,
        explanation:
          'By AM-GM, $|2x| \\le 1 + x^2$, so $\\frac{2x}{1+x^2}$ takes all values in $[-1, 1]$ (attaining $\\pm 1$ at $x = \\pm 1$). Applying the principal branch $\\sin^{-1}: [-1, 1] \\to [-\\pi/2, \\pi/2]$ covers the full interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$.',
      },
      {
        id: 'ms-37',
        category: 'challenger',
        topic: 'Equivalence Class on Cartesian Product',
        statement:
          'Let $A = \\{1, 2, 3, \\dots, 15\\}$. An equivalence relation $R$ on $A \\times A$ is defined by $(x, y)R(u, v) \\iff xv = yu$. Find the number of elements in the equivalence class $[(2, 3)]$.',
        options: [
          '$3$',
          '$4$',
          '$5$',
          '$6$',
        ],
        correctIndex: 2,
        explanation:
          'The condition $3x = 2y$ means $\\frac{x}{y} = \\frac{2}{3}$, so $(x, y) = (2k, 3k)$ for positive integers $k$. Restricting $2k \\le 15$ and $3k \\le 15$ gives $k \\in \\{1, 2, 3, 4, 5\\}$, yielding $5$ elements.',
      },
      {
        id: 'ms-38',
        category: 'challenger',
        topic: 'Equivalence Classes & Relation Size',
        statement:
          'Let $A = \\{1, 2, 3, 4, 5, 6\\}$ and $R$ be an equivalence relation on $A$ with exactly $3$ equivalence classes such that $(1, 2) \\in R$, $(3, 4) \\in R$, and $(1, 3) \\notin R$. What is the maximum possible number of ordered pairs in $R$?',
        options: [
          '$12$',
          '$14$',
          '$16$',
          '$18$',
        ],
        correctIndex: 1,
        explanation:
          'Since $(1, 3) \\notin R$, the $3$ classes must have sizes $c_1 \\ge 2$ (containing $\\{1,2\\}$), $c_2 \\ge 2$ (containing $\\{3,4\\}$), and $c_3 \\ge 1$, with $c_1 + c_2 + c_3 = 6$. Maximizing $|R| = c_1^2 + c_2^2 + c_3^2$ occurs at sizes $(3, 2, 1)$: $3^2 + 2^2 + 1^2 = 14$.',
      },
      {
        id: 'ms-39',
        category: 'challenger',
        topic: 'Symmetric Functional Summation',
        statement:
          'Consider $f(x) = \\dfrac{4^x}{4^x + 2}$ for $x \\in \\mathbb{R}$. Evaluate the sum $S = \\sum_{k=1}^{2023} f\\!\\left(\\dfrac{k}{2024}\\right)$.',
        options: [
          '$1011$',
          '$1011.5$',
          '$1012$',
          '$1012.5$',
        ],
        correctIndex: 1,
        keyFormula: '$f(x) + f(1 - x) = 1$ for $f(x) = \\frac{a^x}{a^x + \\sqrt{a}}$',
        explanation:
          'Note $f(1 - x) = \\frac{4^{1-x}}{4^{1-x}+2} = \\frac{4}{4 + 2\\cdot 4^x} = \\frac{2}{4^x + 2}$, so $f(x) + f(1-x) = 1$. Pairing $k$ with $2024 - k$ gives $1011$ pairs summing to $1011$, plus the middle term $f(1/2) = \\frac{2}{2+2} = 0.5$. Thus $S = 1011.5$.',
      },
      {
        id: 'ms-40',
        category: 'challenger',
        topic: 'Permutations with Exact Fixed Points',
        statement:
          'Let $A = \\{1, 2, 3, 4\\}$. How many bijective functions $f: A \\to A$ exist such that $f(x) = x$ holds for exactly one element $x \\in A$?',
        options: [
          '$4$',
          '$8$',
          '$12$',
          '$24$',
        ],
        correctIndex: 1,
        explanation:
          'Choose the unique fixed point in $\\binom{4}{1} = 4$ ways. The remaining $3$ elements must form a derangement (no fixed points), which has $D_3 = 2$ ways. Total bijections $= 4 \\times 2 = 8$.',
      },
    ],
  },

  'math-counting': {
    chapterLabel: 'Chapter 02',
    title: 'Basic Counting Techniques — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (21 IAT-Level, 9 Official PYQs, 10 Challengers) covering fundamental counting, permutations, circular seating, combinations, stars-and-bars, derangements, Pascal’s identity, and the Binomial Theorem.',
    storageKey: 'imp_q_math_counting_v2',
    questions: [
      {
        id: 'mc-1',
        category: 'iat_level',
        topic: 'Permutations with Divisibility',
        statement:
          'How many $5$-digit numbers greater than $40000$ can be formed using the digits $\\{0, 2, 4, 6, 8\\}$ without repetition such that the number is divisible by $4$?',
        options: ['$36$', '$42$', '$48$', '$54$'],
        correctIndex: 1,
        explanation:
          'Since every available digit $d_4$ is even, $10d_4 + d_5 \\equiv 2d_4 + d_5 \\equiv d_5 \\pmod{4}$. Thus divisibility by $4$ holds iff $d_5 \\in \\{0, 4, 8\\}$. With $d_1 \\in \\{4, 6, 8\\}$ and $d_1 \\neq d_5$, there are $7$ valid $(d_1, d_5)$ pairs and $3! = 6$ arrangements for the middle three digits: $7 \\times 6 = 42$.',
      },
      {
        id: 'mc-2',
        category: 'iat_level',
        topic: 'Geometric Combinations',
        statement:
          'A convex polygon has $n$ sides ($n \\ge 6$). If the number of triangles formed by joining its vertices such that no side of the triangle is a side of the polygon is $50$, then $n$ equals:',
        options: ['$8$', '$9$', '$10$', '$12$'],
        correctIndex: 2,
        keyFormula: '$\\binom{n}{3} - n - n(n - 4) = \\frac{n(n - 4)(n - 5)}{6}$',
        explanation:
          'Subtract triangles using $2$ polygon sides ($n$) and $1$ polygon side ($n(n-4)$) from $\\binom{n}{3}$ to obtain $\\frac{n(n-4)(n-5)}{6} = 50 \\implies n(n-4)(n-5) = 300 = 10 \\cdot 6 \\cdot 5$, so $n = 10$.',
      },
      {
        id: 'mc-3',
        category: 'iat_level',
        topic: 'General & Middle Binomial Terms',
        statement:
          'In the expansion of $\\left(2x^2 - \\frac{1}{x}\\right)^{12}$ ($x \\neq 0$), the ratio of the term independent of $x$ to the coefficient of the middle term is:',
        options: [
          '$\\dfrac{15}{112}$',
          '$\\dfrac{15}{56}$',
          '$\\dfrac{5}{28}$',
          '$\\dfrac{15}{224}$',
        ],
        correctIndex: 0,
        explanation:
          '$T_{r+1} = \\binom{12}{r} 2^{12-r}(-1)^r x^{24 - 3r}$. The constant term occurs at $r = 8$ with value $\\binom{12}{8}2^4$, while the middle term occurs at $r = 6$ with coefficient $\\binom{12}{6}2^6$. Their ratio is $\\frac{495 \\cdot 16}{924 \\cdot 64} = \\frac{15}{112}$.',
      },
      {
        id: 'mc-4',
        category: 'iat_level',
        topic: 'Binomial Coefficient Summation',
        statement:
          'The value of the sum $\\sum_{r=0}^{10} (r + 1)\\binom{10}{r}$ is:',
        options: ['$5120$', '$6144$', '$5632$', '$12288$'],
        correctIndex: 1,
        keyFormula: '$\\sum_{r=0}^n r\\binom{n}{r} = n 2^{n-1}$',
        explanation:
          'Splitting the sum gives $\\sum_{r=0}^{10} r\\binom{10}{r} + \\sum_{r=0}^{10}\\binom{10}{r} = 10 \\cdot 2^9 + 2^{10} = 12 \\cdot 512 = 6144$.',
      },
      {
        id: 'mc-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Even-Indexed Binomial Sum',
        statement:
          'What is the value of $\\binom{23}{0} + \\binom{23}{2} + \\binom{23}{4} + \\cdots + \\binom{23}{22}$?',
        options: ['$2^{22}$', '$2^{22} - 1$', '$2^{23} + 1$', '$2^{23}$'],
        correctIndex: 0,
        keyFormula: '$\\binom{n}{0} + \\binom{n}{2} + \\cdots = 2^{n-1}$',
        explanation:
          'Adding $(1+1)^{23} = 2^{23}$ and $(1-1)^{23} = 0$ cancels all odd-indexed binomial coefficients, leaving twice the sum of even-indexed terms: $\\frac{2^{23}}{2} = 2^{22}$.',
      },
      {
        id: 'mc-6',
        category: 'pyq',
        examProvenance: 'IAT / KVPY Archive',
        topic: 'Binomial Remainder Theorem',
        statement:
          'Let $r$ be the remainder when $2021^{2020}$ is divided by $2020^2$. Then $r$ lies between:',
        options: [
          '$0$ and $5$',
          '$10$ and $15$',
          '$20$ and $100$',
          '$107$ and $120$',
        ],
        correctIndex: 0,
        explanation:
          'Expanding $(1 + 2020)^{2020} = 1 + 2020 \\cdot 2020 + \\binom{2020}{2}2020^2 + \\cdots = 1 + \\lambda \\cdot 2020^2$ for an integer $\\lambda$, the remainder is $r = 1$, which lies between $0$ and $5$.',
      },
      {
        id: 'mc-7',
        category: 'challenger',
        topic: 'Ordered Integer Partitions',
        statement:
          'The number of ordered triplets $(x, y, z)$ of positive integers such that $x + y + z = 20$ and $x < y < z$ is:',
        options: ['$22$', '$24$', '$26$', '$28$'],
        correctIndex: 1,
        explanation:
          'Total positive integer solutions is $\\binom{19}{2} = 171$. None satisfy $x = y = z$ since $3 \\nmid 20$. Exactly two variables equal ($2x + z = 20$ with $x \\in \\{1,\\dots,9\\}$) gives $9 \\times 3 = 27$ ordered triplets. The remaining $171 - 27 = 144$ triplets have three distinct entries; dividing by $3! = 6$ gives $24$.',
      },
      {
        id: 'mc-8',
        category: 'challenger',
        topic: 'Product of Binomial Expansions',
        statement:
          'The coefficient of $x^7$ in the expansion of $(1 - x - x^2 + x^3)^6$ is:',
        options: ['$-144$', '$-120$', '$144$', '$216$'],
        correctIndex: 0,
        explanation:
          'Factor $1 - x - x^2 + x^3 = (1 - x^2)(1 - x)$, so the expression is $(1 - x^2)^6(1 - x)^6$. Pairs $(j, k)$ with $2j + k = 7$ contribute $(-1)^{j+k}\\binom{6}{j}\\binom{6}{k}$: $(1,5) \\to +36$, $(2,3) \\to -300$, $(3,1) \\to +120$, summing to $-144$.',
      },
      {
        id: 'mc-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'General Term in Binomial Expansion',
        statement:
          'The coefficient of $x^9$ in the expansion of $\\left(x^2 - \\dfrac{1}{3x}\\right)^9$ is:',
        options: [
          '$3$',
          '$-\\dfrac{56}{9}$',
          '$-\\dfrac{28}{9}$',
          '$\\dfrac{28}{9}$',
        ],
        correctIndex: 2,
        explanation:
          'The general term is $T_{r+1} = \\binom{9}{r}(x^2)^{9-r}\\left(-\\frac{1}{3x}\\right)^r = \\binom{9}{r}\\left(-\\frac{1}{3}\\right)^r x^{18-3r}$. Setting $18 - 3r = 9$ gives $r = 3$, so the coefficient is $\\binom{9}{3}\\left(-\\frac{1}{27}\\right) = -\\frac{84}{27} = -\\frac{28}{9}$.',
      },
      {
        id: 'mc-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Counting Disjoint Subset Pairs',
        statement:
          'Let $S$ be a set with $3$ elements. What is the probability of choosing an ordered pair $(A, B)$ of subsets of $S$ such that $A$ and $B$ are disjoint?',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{26}{64}$',
          '$\\dfrac{27}{64}$',
          '$\\dfrac{1}{8}$',
        ],
        correctIndex: 2,
        explanation:
          'Total ordered pairs of subsets of $S$ is $2^3 \\times 2^3 = 64$. For $A \\cap B = \\emptyset$, each of the $3$ elements of $S$ independently belongs to $A$ only, $B$ only, or neither ($3$ choices per element), yielding $3^3 = 27$ pairs and probability $\\frac{27}{64}$.',
      },
      {
        id: 'mc-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Complementary Digit Counting',
        statement:
          'A number is picked uniformly at random from the set of all five-digit natural numbers. What is the probability that at least one of the digits of the number thus picked is $0$?',
        options: [
          '$\\dfrac{3987}{10000}$',
          '$\\dfrac{2601}{10000}$',
          '$\\dfrac{3439}{10000}$',
          '$\\dfrac{3095}{10000}$',
        ],
        correctIndex: 2,
        explanation:
          'There are $9 \\times 10^4 = 90000$ five-digit natural numbers, and $9^5 = 59049$ of them contain no zero digit. Thus the probability of containing at least one zero is $1 - \\frac{59049}{90000} = 1 - \\frac{6561}{10000} = \\frac{3439}{10000}$.',
      },
      {
        id: 'mc-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Plane Division by Lines',
        statement:
          'Consider $5$ straight lines in a plane such that no two of them are parallel and no three of them intersect at a point. The number of disjoint regions into which the plane is divided by these lines equals:',
        options: [
          '$17$',
          '$18$',
          '$16$',
          '$20$',
        ],
        correctIndex: 2,
        keyFormula: '$L_n = 1 + n + \\binom{n}{2} = \\frac{n(n+1)}{2} + 1$',
        explanation:
          'With $n$ lines in general position, the $k$-th line crosses $k-1$ previous lines and adds $k$ new regions, giving $1 + \\sum_{k=1}^{5} k = 1 + \\frac{5 \\times 6}{2} = 16$ regions.',
      },
      {
        id: 'mc-13',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Sequential Counting Principle',
        statement:
          'Let $\\hat{i}, \\hat{j}, \\hat{k}$ denote the standard unit vectors in $\\mathbb{R}^3$, and $X = \\{a\\hat{i} + b\\hat{j} + c\\hat{k} : a, b, c \\in \\{-1, 0, 1\\}\\}$. Let $Y$ be the set of all ordered orthonormal bases $(v_1, v_2, v_3)$ whose elements lie in $X$. The number of elements in $Y$ is:',
        options: [
          '$27$',
          '$24$',
          '$36$',
          '$48$',
        ],
        correctIndex: 3,
        explanation:
          'The only unit vectors in $X$ are $\\pm\\hat{i}, \\pm\\hat{j}, \\pm\\hat{k}$ ($6$ vectors). We have $6$ choices for $v_1$, $4$ orthogonal unit choices along the remaining two axes for $v_2$, and $2$ choices ($\\pm$) along the final axis for $v_3$: $6 \\times 4 \\times 2 = 48$.',
      },
      {
        id: 'mc-14',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Integer Partitions & Counting',
        statement:
          'Three elements $x, y, z$ are chosen independently and uniformly at random from the set $\\{1, 2, \\dots, 10\\}$. What is the probability that $x + y + z = 5$?',
        options: [
          '$\\dfrac{3}{1000}$',
          '$\\dfrac{1}{200}$',
          '$\\dfrac{1}{1000}$',
          '$\\dfrac{3}{500}$',
        ],
        correctIndex: 3,
        explanation:
          'Total ordered triples $= 10^3 = 1000$. By stars and bars for $x, y, z \\ge 1$, solutions to $x + y + z = 5$ equal $\\binom{5-1}{3-1} = \\binom{4}{2} = 6$ (namely permutations of $(3,1,1)$ and $(2,2,1)$). Probability $= \\frac{6}{1000} = \\frac{3}{500}$.',
      },
      {
        id: 'mc-15',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Fundamental Counting & Divisors',
        statement:
          'What is the total number of distinct positive divisors of $2^9 \\times 3^{19}$?',
        options: [
          '$200$',
          '$30$',
          '$435$',
          '$100$',
        ],
        correctIndex: 0,
        keyFormula: 'Number of positive divisors of $\\prod p_i^{e_i}$ is $\\prod (e_i + 1)$',
        explanation:
          'Every divisor has the form $2^a 3^b$ with $0 \\le a \\le 9$ ($10$ choices) and $0 \\le b \\le 19$ ($20$ choices). By the multiplication principle, the total count is $10 \\times 20 = 200$.',
      },
      {
        id: 'mc-16',
        category: 'iat_level',
        topic: 'Multiplication Principle with Repetition',
        statement:
          'How many $5$-letter words can be formed using the letters of the word `MATH` if repetition of letters is allowed?',
        options: [
          '$20$',
          '$120$',
          '$256$',
          '$1024$',
        ],
        correctIndex: 3,
        explanation:
          'Each of the $5$ positions can independently be filled by any of the $4$ distinct letters `M, A, T, H`, giving $4^5 = 1024$ words.',
      },
      {
        id: 'mc-17',
        category: 'iat_level',
        topic: 'Digit Counting Without Repetition',
        statement:
          'How many $4$-digit natural numbers with completely distinct digits can be formed that are divisible by $5$?',
        options: [
          '$952$',
          '$1008$',
          '$448$',
          '$504$',
        ],
        correctIndex: 0,
        explanation:
          'Case 1 (ends in $0$): $9 \\times 8 \\times 7 = 504$. Case 2 (ends in $5$): thousands place has $8$ choices (not $0$ or $5$), hundreds has $8$ choices (allowing $0$), tens has $7$: $8 \\times 8 \\times 7 = 448$. Total $= 504 + 448 = 952$.',
      },
      {
        id: 'mc-18',
        category: 'iat_level',
        topic: 'Bounded-Digit Counting',
        statement:
          'How many natural numbers strictly less than $1000$ can be formed using the digits $0, 1, 2, 3, 4, 5$ if repetition of digits is allowed?',
        options: [
          '$215$',
          '$216$',
          '$120$',
          '$125$',
        ],
        correctIndex: 0,
        explanation:
          'A $3$-digit string from $\\{0,1,2,3,4,5\\}$ with leading zeros permitted represents every integer from $0$ to $555$ ($6^3 = 216$ strings). Excluding $000$ (since natural numbers start at $1$) leaves $216 - 1 = 215$ numbers.',
      },
      {
        id: 'mc-19',
        category: 'iat_level',
        topic: 'Factorial Identities',
        statement:
          'Find the value of $x$ satisfying the factorial equation $\\dfrac{1}{6!} + \\dfrac{1}{7!} = \\dfrac{x}{8!}$.',
        options: [
          '$49$',
          '$56$',
          '$64$',
          '$81$',
        ],
        correctIndex: 2,
        explanation:
          'Multiplying both sides by $8!$ yields $\\frac{8!}{6!} + \\frac{8!}{7!} = x \\implies 8 \\times 7 + 8 = x \\implies x = 56 + 8 = 64$.',
      },
      {
        id: 'mc-20',
        category: 'iat_level',
        topic: 'Binomial Coefficient Equality',
        statement:
          'If $\\binom{n}{8} = \\binom{n}{6}$, what is the value of $\\binom{n}{2}$?',
        options: [
          '$21$',
          '$55$',
          '$91$',
          '$105$',
        ],
        correctIndex: 2,
        explanation:
          'Since $\\binom{n}{x} = \\binom{n}{y}$ with $x \\neq y$ implies $x + y = n$, we get $n = 8 + 6 = 14$. Hence $\\binom{14}{2} = \\frac{14 \\times 13}{2} = 91$.',
      },
      {
        id: 'mc-21',
        category: 'iat_level',
        topic: 'Permutations with Repeated Letters',
        statement:
          'The number of distinct words that can be formed by arranging all the letters of `MISSISSIPPI` such that all four `I`s always come together is:',
        options: [
          '$420$',
          '$840$',
          '$1680$',
          '$34650$',
        ],
        correctIndex: 1,
        explanation:
          'Treating `[IIII]` as one super-letter leaves $8$ items (`M`, $4\\times$`S`, $2\\times$`P`, `[IIII]`), which arrange in $\\frac{8!}{4!\\,2!} = \\frac{40320}{48} = 840$ distinct ways.',
      },
      {
        id: 'mc-22',
        category: 'iat_level',
        topic: 'Complementary Block Permutations',
        statement:
          'In how many ways can all the letters of the word `DAUGHTER` be arranged such that the three vowels (`A`, `U`, `E`) never all appear together?',
        options: [
          '$4320$',
          '$36000$',
          '$38880$',
          '$40320$',
        ],
        correctIndex: 1,
        explanation:
          'Total arrangements are $8! = 40320$. Arrangements with `(AUE)` as one block total $6! \\times 3! = 720 \\times 6 = 4320$. Subtracting gives $40320 - 4320 = 36000$.',
      },
      {
        id: 'mc-23',
        category: 'iat_level',
        topic: 'Dictionary Rank of a Word',
        statement:
          'If all distinct permutations of the letters of the word `INDIA` are arranged in alphabetical order as in a dictionary, what is the rank of `INDIA`?',
        options: [
          '$45$',
          '$46$',
          '$47$',
          '$48$',
        ],
        correctIndex: 1,
        explanation:
          'Alphabetical pool: `A, D, I, I, N`. Starting with `A`: $\\frac{4!}{2!}=12$; `D`: $\\frac{4!}{2!}=12$; `IA`: $3!=6$; `ID`: $3!=6$; `II`: $3!=6$; `INA`: $2!=2$; `INDAI`: $1$. Next word is `INDIA`, so its rank is $12+12+6+6+6+2+1+1 = 46$.',
      },
      {
        id: 'mc-24',
        category: 'iat_level',
        topic: 'Circular Permutations & Gap Method',
        statement:
          'In how many ways can $5$ boys and $5$ girls be seated around a circular table so that no two girls sit adjacent to each other?',
        options: [
          '$1440$',
          '$2880$',
          '$14400$',
          '$86400$',
        ],
        correctIndex: 1,
        explanation:
          'Seat the $5$ boys around the circle in $(5-1)! = 24$ ways, creating $5$ distinct gaps between them. Placing the $5$ girls into these $5$ gaps in $5! = 120$ ways gives $24 \\times 120 = 2880$ arrangements.',
      },
      {
        id: 'mc-25',
        category: 'iat_level',
        topic: 'Equal Distribution into Distinct Recipients',
        statement:
          'In how many ways can $6$ distinct books be distributed among $3$ specific students so that each student receives exactly $2$ books?',
        options: [
          '$15$',
          '$90$',
          '$120$',
          '$720$',
        ],
        correctIndex: 1,
        explanation:
          'Choose $2$ books for Student 1 ($\\binom{6}{2} = 15$), then $2$ of the remaining $4$ for Student 2 ($\\binom{4}{2} = 6$), and the last $2$ go to Student 3 ($1$). Total $= 15 \\times 6 \\times 1 = 90$.',
      },
      {
        id: 'mc-26',
        category: 'iat_level',
        topic: 'Combinatorial Geometry (Parallelograms)',
        statement:
          'A grid is formed by a set of $5$ parallel lines intersected by another set of $4$ parallel lines (in a different direction). How many distinct parallelograms are formed?',
        options: [
          '$20$',
          '$60$',
          '$120$',
          '$240$',
        ],
        correctIndex: 1,
        explanation:
          'Any parallelogram is uniquely bounded by $2$ lines from the first family and $2$ lines from the second: $\\binom{5}{2} \\times \\binom{4}{2} = 10 \\times 6 = 60$.',
      },
      {
        id: 'mc-27',
        category: 'iat_level',
        topic: 'Constrained Integer Solutions (Stars & Bars)',
        statement:
          'Find the number of integer solutions to $x_1 + x_2 + x_3 + x_4 = 15$ satisfying $x_1 \\ge 2$, $x_2 \\ge 3$, $x_3 \\ge 0$, and $x_4 \\ge 0$.',
        options: [
          '$286$',
          '$1001$',
          '$364$',
          '$120$',
        ],
        correctIndex: 0,
        keyFormula: 'Non-negative solutions to $\\sum_{i=1}^r y_i = n$: $\\binom{n + r - 1}{r - 1}$',
        explanation:
          'Substituting $y_1 = x_1 - 2 \\ge 0$ and $y_2 = x_2 - 3 \\ge 0$ transforms the equation to $y_1 + y_2 + x_3 + x_4 = 10$ in non-negative integers, giving $\\binom{10 + 4 - 1}{4 - 1} = \\binom{13}{3} = \\frac{13 \\times 12 \\times 11}{6} = 286$.',
      },
      {
        id: 'mc-28',
        category: 'iat_level',
        topic: 'Middle Term of Binomial Expansion',
        statement:
          'What is the exact value of the middle term in the binomial expansion of $\\left(x - \\dfrac{2}{x}\\right)^6$?',
        options: [
          '$160$',
          '$-160$',
          '$20$',
          '$-20$',
        ],
        correctIndex: 1,
        explanation:
          'Since $n = 6$ is even, the unique middle term is $T_{6/2 + 1} = T_4 = \\binom{6}{3} x^3 \\left(-\\frac{2}{x}\\right)^3 = 20 \\times (-8) = -160$.',
      },
      {
        id: 'mc-29',
        category: 'iat_level',
        topic: 'Term Independent of Variable',
        statement:
          'Find the term independent of $x$ in the binomial expansion of $\\left(2x^2 - \\dfrac{1}{x}\\right)^9$.',
        options: [
          '$672$',
          '$-672$',
          '$5376$',
          '$-5376$',
        ],
        correctIndex: 0,
        explanation:
          'The general term is $\\binom{9}{r} 2^{9-r}(-1)^r x^{18-3r}$. Setting $18 - 3r = 0$ gives $r = 6$, yielding $\\binom{9}{6} 2^3 (-1)^6 = 84 \\times 8 = 672$.',
      },
      {
        id: 'mc-30',
        category: 'iat_level',
        topic: 'Pascal’s Triangle Identity',
        statement:
          'Using Pascal’s identity, simplify the sum $\\binom{15}{5} + \\binom{15}{6} + \\binom{16}{7} + \\binom{17}{8}$.',
        options: [
          '$\\binom{18}{7}$',
          '$\\binom{18}{8}$',
          '$\\binom{19}{8}$',
          '$\\binom{17}{9}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$',
        explanation:
          'Telescoping from left to right via Pascal’s rule: $\\binom{15}{5}+\\binom{15}{6} = \\binom{16}{6}$, then $\\binom{16}{6}+\\binom{16}{7} = \\binom{17}{7}$, and finally $\\binom{17}{7}+\\binom{17}{8} = \\binom{18}{8}$.',
      },
      {
        id: 'mc-31',
        category: 'iat_level',
        topic: 'Ratio of Consecutive Binomial Terms',
        statement:
          'In the binomial expansion of $\\left(x + \\dfrac{2}{x}\\right)^n$, the ratio of the coefficient of the $4$th term to the coefficient of the $5$th term is $1 : 2$. What is the value of $n$?',
        options: [
          '$6$',
          '$7$',
          '$8$',
          '$9$',
        ],
        correctIndex: 1,
        explanation:
          'We have $\\frac{\\binom{n}{3} 2^3}{\\binom{n}{4} 2^4} = \\frac{1}{2} \\implies \\frac{\\binom{n}{3}}{\\binom{n}{4}} = 1 \\implies \\binom{n}{3} = \\binom{n}{4}$, so $n = 3 + 4 = 7$.',
      },
      {
        id: 'mc-32',
        category: 'iat_level',
        topic: 'Sum of Polynomial Coefficients',
        statement:
          'What is the sum of all coefficients in the expanded form of $(1 - 3x + x^2)^{111}$?',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          '$3^{111}$',
        ],
        correctIndex: 2,
        explanation:
          'Setting $x = 1$ gives the sum of all coefficients: $(1 - 3(1) + 1^2)^{111} = (-1)^{111} = -1$.',
      },
      {
        id: 'mc-33',
        category: 'challenger',
        topic: 'Multinomial Expansion Cancellation',
        statement:
          'Find the number of distinct terms in the simplified expansion of $(x + y + z)^7 + (x + y - z)^7$.',
        options: [
          '$20$',
          '$36$',
          '$16$',
          '$28$',
        ],
        correctIndex: 0,
        explanation:
          'Expanding in powers of $z$, terms with odd powers of $z$ cancel while even powers ($z^0, z^2, z^4, z^6$) double. For $z^{2k}$ ($k=0,1,2,3$), the coefficient is a homogeneous polynomial in $(x,y)$ of degree $7 - 2k$ with $(7 - 2k) + 1$ terms. Total $= 8 + 6 + 4 + 2 = 20$.',
      },
      {
        id: 'mc-34',
        category: 'challenger',
        topic: 'Weighted Squared Binomial Sums',
        statement:
          'Evaluate the finite sum $\\sum_{r=0}^{10} r^2 \\binom{10}{r}$.',
        options: [
          '$2560$',
          '$11264$',
          '$28160$',
          '$51200$',
        ],
        correctIndex: 2,
        keyFormula: '$\\sum_{r=0}^n r^2 \\binom{n}{r} = n(n+1)2^{n-2}$',
        explanation:
          'Writing $r^2 = r(r-1) + r$ gives $\\sum r(r-1)\\binom{10}{r} + \\sum r\\binom{10}{r} = 10 \\cdot 9 \\cdot 2^8 + 10 \\cdot 2^9 = (90 + 20) \\times 256 = 110 \\times 256 = 28160$.',
      },
      {
        id: 'mc-35',
        category: 'challenger',
        topic: 'Alternating Binomial Square Sum',
        statement:
          'Assuming $n$ is an even positive integer and $C_r = \\binom{n}{r}$, evaluate $C_0^2 - C_1^2 + C_2^2 - C_3^2 + \\cdots + (-1)^n C_n^2$.',
        options: [
          '$0$',
          '$(-1)^{n/2}\\binom{n}{n/2}$',
          '$\\binom{2n}{n}$',
          '$(-1)^n\\binom{2n}{n}$',
        ],
        correctIndex: 1,
        explanation:
          'Equating the coefficient of $x^n$ on both sides of $(1 + x)^n (1 - x)^n = (1 - x^2)^n$: on the LHS, $[x^n] = \\sum_{r=0}^n (-1)^r \\binom{n}{r}\\binom{n}{n-r} = \\sum_{r=0}^n (-1)^r C_r^2$; on the RHS, the $x^n$ term occurs at $k = n/2$, giving $(-1)^{n/2}\\binom{n}{n/2}$.',
      },
      {
        id: 'mc-36',
        category: 'challenger',
        topic: 'Integer Part via Conjugate Binomial',
        statement:
          'Find the greatest integer less than or equal to $(\\sqrt{3} + 1)^6$.',
        options: [
          '$414$',
          '$415$',
          '$416$',
          '$417$',
        ],
        correctIndex: 1,
        explanation:
          'Let $P = (\\sqrt{3}+1)^6 = I + f$ ($0 \\le f < 1$) and $F = (\\sqrt{3}-1)^6 \\in (0, 1)$. Then $P + F = 2\\left[\\binom{6}{0}(\\sqrt{3})^6 + \\binom{6}{2}(\\sqrt{3})^4 + \\binom{6}{4}(\\sqrt{3})^2 + \\binom{6}{6}\\right] = 2[27 + 135 + 45 + 1] = 416$. Since $0 < f + F < 2$ and $f + F \\in \\mathbb{Z}$, $f + F = 1$, giving $I = 415$.',
      },
      {
        id: 'mc-37',
        category: 'challenger',
        topic: 'Modular Remainder via Binomial Theorem',
        statement:
          'Determine the remainder when $3^{2026}$ is divided by $28$.',
        options: [
          '$1$',
          '$3$',
          '$25$',
          '$27$',
        ],
        correctIndex: 2,
        explanation:
          'Since $2026 = 3 \\times 675 + 1$, $3^{2026} = 3 \\cdot (27)^{675} = 3(28 - 1)^{675} \\equiv 3(-1)^{675} = -3 \\equiv 25 \\pmod{28}$.',
      },
      {
        id: 'mc-38',
        category: 'challenger',
        topic: 'Partial Derangements',
        statement:
          'A postman has $5$ distinct letters and $5$ corresponding addressed envelopes. In how many ways can the letters be placed into the envelopes (one per envelope) so that exactly $1$ letter goes into its correct envelope?',
        options: [
          '$44$',
          '$45$',
          '$76$',
          '$120$',
        ],
        correctIndex: 1,
        explanation:
          'Select the $1$ correctly placed letter in $\\binom{5}{1} = 5$ ways. The remaining $4$ letters must be completely deranged, which occurs in $D_4 = 4!\\left(\\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!}\\right) = 9$ ways. Total $= 5 \\times 9 = 45$.',
      },
      {
        id: 'mc-39',
        category: 'challenger',
        topic: 'Upper-Bounded Distribution',
        statement:
          'In how many ways can $15$ identical chocolates be distributed among $3$ children such that no child receives more than $6$ chocolates?',
        options: [
          '$10$',
          '$15$',
          '$21$',
          '$28$',
        ],
        correctIndex: 0,
        explanation:
          'We count integer solutions to $x_1 + x_2 + x_3 = 15$ with $0 \\le x_i \\le 6$. Letting $y_i = 6 - x_i \\ge 0$ gives $y_1 + y_2 + y_3 = 18 - 15 = 3$, whose non-negative solutions total $\\binom{3+3-1}{3-1} = \\binom{5}{2} = 10$.',
      },
      {
        id: 'mc-40',
        category: 'challenger',
        topic: 'Sum of All Digit Permutations',
        statement:
          'Let $S$ be the set of all $5$-digit natural numbers formed using the digits $0, 1, 2, 3, 4$ without repetition. What is the sum of all numbers in $S$?',
        options: [
          '$2666640$',
          '$2599980$',
          '$1111100$',
          '$2600000$',
        ],
        correctIndex: 1,
        explanation:
          'All $5!$ strings (including leading $0$) sum to $4!(0+1+2+3+4) \\times 11111 = 24 \\times 10 \\times 11111 = 2666640$. Strings starting with $0$ sum to $3!(1+2+3+4) \\times 1111 = 60 \\times 1111 = 66660$. Subtracting gives $2599980$.',
      },
    ],
  },

  'math-complex': {
    chapterLabel: 'Chapter 03',
    title: 'Complex Numbers & Quadratics — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (21 IAT-Level, 9 Official IAT PYQs, 10 Challengers) covering complex algebra, polar form, Argand loci, roots of unity, Fundamental Theorem of Algebra, quadratic roots, and linear/rational inequalities.',
    storageKey: 'imp_q_math_complex_v2',
    questions: [
      {
        id: 'mcx-1',
        category: 'iat_level',
        topic: 'Polar Form & Principal Argument',
        statement:
          'If $z = \\dfrac{(1 + i\\sqrt{3})^4}{(1 - i)^6}$, then $|z|$ and the principal argument $\\operatorname{Arg}(z) \\in (-\\pi, \\pi]$ are respectively:',
        options: [
          '$2,\\ \\dfrac{5\\pi}{6}$',
          '$2,\\ -\\dfrac{5\\pi}{6}$',
          '$4,\\ \\dfrac{5\\pi}{6}$',
          '$2,\\ \\dfrac{\\pi}{6}$',
        ],
        correctIndex: 0,
        explanation:
          '$1 + i\\sqrt{3} = 2e^{i\\pi/3} \\implies (1 + i\\sqrt{3})^4 = 16e^{i4\\pi/3}$, and $1 - i = \\sqrt{2}e^{-i\\pi/4} \\implies (1 - i)^6 = 8e^{-i3\\pi/2}$. Thus $z = 2e^{i(4\\pi/3 + 3\\pi/2)} = 2e^{i17\\pi/6} = 2e^{i5\\pi/6}$.',
      },
      {
        id: 'mcx-2',
        category: 'iat_level',
        topic: 'Locus in the Argand Plane',
        statement:
          'If $z$ is a complex number satisfying $\\left|\\dfrac{z - 2}{z + 2}\\right| = 3$, then the locus of $z$ in the Argand plane is a circle whose center and radius are respectively:',
        options: [
          '$\\left(-\\dfrac{5}{2}, 0\\right),\\ \\dfrac{3}{2}$',
          '$\\left(\\dfrac{5}{2}, 0\\right),\\ \\dfrac{3}{2}$',
          '$\\left(-\\dfrac{5}{2}, 0\\right),\\ \\dfrac{9}{4}$',
          '$(-5, 0),\\ 3$',
        ],
        correctIndex: 0,
        explanation:
          'Squaring $|z - 2|^2 = 9|z + 2|^2$ gives $(x-2)^2 + y^2 = 9((x+2)^2 + y^2) \\implies x^2 + y^2 + 5x + 4 = 0$, a circle centered at $(-5/2, 0)$ with radius $\\sqrt{25/4 - 4} = 3/2$.',
      },
      {
        id: 'mcx-3',
        category: 'iat_level',
        topic: 'Roots & Recurrence Relations',
        statement:
          'Let $\\alpha$ and $\\beta$ be the roots of $x^2 - 6x - 2 = 0$, with $\\alpha > \\beta$. If $a_n = \\alpha^n - \\beta^n$ for $n \\ge 1$, then the value of $\\dfrac{a_{10} - 2a_8}{2a_9}$ is:',
        options: ['$6$', '$3$', '$2$', '$1$'],
        correctIndex: 1,
        explanation:
          'Since $\\alpha^2 - 2 = 6\\alpha$ and $\\beta^2 - 2 = 6\\beta$, multiplying by $\\alpha^8$ and $\\beta^8$ and subtracting gives $a_{10} - 2a_8 = 6a_9$. Hence $\\frac{a_{10} - 2a_8}{2a_9} = 3$.',
      },
      {
        id: 'mcx-4',
        category: 'iat_level',
        topic: 'Linear Inequalities in One Variable',
        statement:
          'The solution set of the simultaneous inequalities $\\dfrac{2x - 1}{3} \\ge \\dfrac{3x - 2}{4} - \\dfrac{2 - x}{5}$ and $|2x - 3| < 7$ on the real line is:',
        options: ['$(-2, 2)$', '$[-2, 2]$', '$(-2, 2]$', '$(-2, 5)$'],
        correctIndex: 2,
        explanation:
          'Multiplying the first inequality by $60$ gives $40x - 20 \\ge 57x - 54 \\implies x \\le 2$. The second inequality $-7 < 2x - 3 < 7$ gives $-2 < x < 5$. Their intersection is $(-2, 2]$.',
      },
      {
        id: 'mcx-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Complex Plane & Conic Locus',
        statement:
          'Consider the subset $S = \\{(|z - iz|, |z|^2) : z \\in \\mathbb{C}\\}$ of the $XY$-plane. Which one of the following statements is correct?',
        options: [
          '$S$ is a parabola',
          '$S$ is a circle',
          '$S$ is an ellipse but not a circle',
          '$S$ is a hyperbola',
        ],
        correctIndex: 0,
        explanation:
          'Let $x = |z - iz| = |1 - i||z| = \\sqrt{2}|z|$ and $y = |z|^2$. Squaring gives $x^2 = 2y$, which is the equation of a parabola.',
      },
      {
        id: 'mcx-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Complex Binomial Substitution',
        statement:
          'For a complex number $z$, let $(1 + z)^{15} = a_0 + a_1 z + \\dots + a_{15} z^{15}$. The value of $$(a_0 - 4a_2 + 16a_4 - \\dots - 2^{14}a_{14})^2 + (2a_1 - 8a_3 + 32a_5 - \\dots - 2^{15}a_{15})^2$$ is equal to:',
        options: ['$2^{15}$', '$5^{15}$', '$1$', '$2^{30}$'],
        correctIndex: 1,
        explanation:
          'Setting $z = 2i$ separates $(1 + 2i)^{15}$ into real part $a_0 - 4a_2 + \\dots - 2^{14}a_{14}$ and imaginary part $2a_1 - 8a_3 + \\dots - 2^{15}a_{15}$. The expression equals $|(1 + 2i)^{15}|^2 = (\\sqrt{5})^{30} = 5^{15}$.',
      },
      {
        id: 'mcx-7',
        category: 'challenger',
        topic: 'Complex Quadratic Coefficients',
        statement:
          'Let $z_1, z_2$ be the roots of $z^2 + az + b = 0$, where $a, b \\in \\mathbb{C}$. If $|z_1| = |z_2| = 1$ and $\\operatorname{Arg}\\left(\\dfrac{z_1}{z_2}\\right) = \\dfrac{\\pi}{3}$, then $\\dfrac{|a|^2}{|b|}$ equals:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 2,
        explanation:
          '$|b| = |z_1 z_2| = 1$. Writing $z_1 = z_2 e^{i\\pi/3}$, we get $|a| = |z_1 + z_2| = |z_2||1 + e^{i\\pi/3}| = |\\frac{3}{2} + i\\frac{\\sqrt{3}}{2}| = \\sqrt{3}$, so $\\frac{|a|^2}{|b|} = 3$.',
      },
      {
        id: 'mcx-8',
        category: 'challenger',
        topic: 'Location of Quadratic Roots',
        statement:
          'The set of all real values of $a$ for which the equation $(a - 1)x^2 - (a + 1)x + a = 0$ has real roots (not necessarily distinct) both strictly greater than $1$ is:',
        options: [
          '$\\left(2,\\ 1 + \\dfrac{2}{\\sqrt{3}}\\right]$',
          '$\\left[2,\\ 1 + \\dfrac{2}{\\sqrt{3}}\\right]$',
          '$\\left(1,\\ 1 + \\dfrac{2}{\\sqrt{3}}\\right]$',
          '$(2, 3)$',
        ],
        correctIndex: 0,
        explanation:
          'For $a \\neq 1$: (1) $D \\ge 0 \\implies 3a^2 - 6a - 1 \\le 0 \\implies a \\in [1 - \\frac{2}{\\sqrt{3}}, 1 + \\frac{2}{\\sqrt{3}}]$; (2) $(a-1)f(1) = (a-1)(a-2) > 0$; (3) vertex $> 1 \\implies \\frac{a+1}{2(a-1)} > 1 \\implies 1 < a < 3$. Intersecting gives $(2, 1 + \\frac{2}{\\sqrt{3}}]$.',
      },
      {
        id: 'mcx-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Cubic Roots in Arithmetic Progression',
        statement:
          'The roots of the polynomial $x^3 - 39x^2 + 471x - 1729 = 0$ are in an arithmetic progression. Which of the following is the common difference of the progression?',
        options: [
          '$6$',
          '$19$',
          '$13$',
          '$7$',
        ],
        correctIndex: 0,
        explanation:
          'Let the roots be $a-d, a, a+d$. By Vieta’s relations, their sum is $3a = 39 \\implies a = 13$, and their product is $a(a^2 - d^2) = 1729 \\implies 13(169 - d^2) = 1729 \\implies 169 - d^2 = 133 \\implies d^2 = 36 \\implies |d| = 6$.',
      },
      {
        id: 'mcx-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Argand Plane & Unit Circle Mapping',
        statement:
          'Let $z$ be a given complex number with modulus $|z| < 1$. Then the set $\\left\\{\\dfrac{z - w}{1 - \\bar{z} w} : |w| = 1,\\ w \\in \\mathbb{C}\\right\\}$ in the Argand plane is a:',
        options: [
          'Straight line',
          'Hyperbola',
          'Circle',
          'Parabola',
        ],
        correctIndex: 2,
        explanation:
          'Since $|w| = 1$, $w\\bar{w} = 1$, so $|1 - \\bar{z}w| = |\\bar{w}w - \\bar{z}w| = |\\bar{w} - \\bar{z}| = |w - z|$. Thus $\\left|\\frac{z-w}{1-\\bar{z}w}\\right| = 1$, meaning every image point lies on the unit circle (in fact, the mapping is a bijection onto $\\{u : |u|=1\\}$).',
      },
      {
        id: 'mcx-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'nth Roots of Unity Sum',
        statement:
          'Let $1, \\zeta_2, \\zeta_3, \\dots, \\zeta_n$ be the roots of the equation $x^n = 1$ for $n \\ge 3$. Then the sum $S = \\dfrac{1}{2 - \\zeta_2} + \\dfrac{1}{2 - \\zeta_3} + \\cdots + \\dfrac{1}{2 - \\zeta_n}$ equals:',
        options: [
          '$\\dfrac{1 + (n-2)2^n}{2^n - 1}$',
          '$\\dfrac{1 + n2^{n-1} - 2^n}{2^n - 1}$',
          '$\\dfrac{1 + n2^{n-1} - 2^n}{2^{n-1} + 1}$',
          '$\\dfrac{1 + (n-1)2^n - 2^{n-1}}{2^{n-1} + 1}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\frac{P^\\prime(x)}{P(x)} = \\sum_{k=1}^n \\frac{1}{x - \\zeta_k}$',
        explanation:
          'For $P(x) = x^n - 1$, $\\frac{P^\\prime(x)}{P(x)} = \\frac{1}{x-1} + \\sum_{k=2}^n \\frac{1}{x-\\zeta_k}$. Evaluating at $x = 2$ gives $\\frac{n 2^{n-1}}{2^n - 1} = 1 + S$, hence $S = \\frac{n 2^{n-1} - (2^n - 1)}{2^n - 1} = \\frac{1 + n2^{n-1} - 2^n}{2^n - 1}$.',
      },
      {
        id: 'mcx-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Non-Real Roots via Discriminant',
        statement:
          'For each $a \\in \\mathbb{R}$, define the polynomial $p_a(z) = z^2 + 2e^{a - e^a} z + e^{a - e^a}$. Which of the following is true?',
        options: [
          '$p_a$ has only non-real complex roots for all $a \\in \\mathbb{R}$',
          '$p_a$ has a real root for all $a \\in \\mathbb{R}$',
          '$p_a$ has a real root iff $a \\ge 1$',
          '$p_a$ has a real root iff $a \\le -1$',
        ],
        correctIndex: 0,
        explanation:
          'The discriminant is $\\Delta = 4e^{a-e^a}(e^{a-e^a} - 1)$. Using $e^a \\ge a + 1$ for all $a \\in \\mathbb{R}$, we get $a - e^a \\le -1$, so $0 < e^{a-e^a} \\le e^{-1} < 1$. Hence $\\Delta < 0$ for every $a \\in \\mathbb{R}$, so both roots are non-real.',
      },
      {
        id: 'mcx-13',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Cube Roots of Unity Product',
        statement:
          'Let $\\omega$ be a non-real complex root of $x^2 + x + 1 = 0$. What is the value of the product $\\prod_{k=1}^{100} \\left(\\omega^k + \\dfrac{1}{\\omega^k}\\right)$?',
        options: [
          '$-2^{33}$',
          '$-2^{31}$',
          '$2^{33}$',
          '$2^{31}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\omega^3 = 1$ and $1 + \\omega + \\omega^2 = 0$, $\\omega^k + \\omega^{-k}$ equals $2$ when $3 \\mid k$ and $\\omega + \\omega^2 = -1$ when $3 \\nmid k$. In $\\{1, \\dots, 100\\}$, there are $33$ multiples of $3$ and $67$ non-multiples, giving $2^{33}(-1)^{67} = -2^{33}$.',
      },
      {
        id: 'mcx-14',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Systems of Linear Inequalities',
        statement:
          'Consider the linear objective $Z = x - y$ subject to the system of linear inequalities $x + 2y \\le 10$, $x + y \\ge 2$, $x \\ge 0$, and $y \\ge 0$. What is the minimum value of $Z$?',
        options: [
          '$-5$',
          '$-2$',
          '$2$',
          '$-10$',
        ],
        correctIndex: 0,
        explanation:
          'The feasible region is a bounded quadrilateral with vertices $(2, 0)$, $(10, 0)$, $(0, 5)$, and $(0, 2)$. Evaluating $Z = x - y$ at these corners gives $2, 10, -5, -2$, so the minimum is $-5$ at $(0, 5)$.',
      },
      {
        id: 'mcx-15',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Vieta Relations for Quadratic Roots',
        statement:
          'Let $p(x) = x^2 + bx + c$ satisfy $p(1) = 5$ and $p(-1) = 3$. What is the product of the roots of $p(x) = 0$?',
        options: [
          '$3$',
          '$-1$',
          '$2$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'From $1 + b + c = 5$ and $1 - b + c = 3$, adding both equations yields $2 + 2c = 8 \\implies c = 3$. The product of the roots of $x^2 + bx + c = 0$ is $c/1 = 3$.',
      },
      {
        id: 'mcx-16',
        category: 'iat_level',
        topic: 'Modulus of Complex Quotient',
        statement:
          'What is the modulus of the complex number $z = \\dfrac{3 + 4i}{1 - 2i}$?',
        options: [
          '$\\sqrt{5}$',
          '$5$',
          '$1$',
          '$\\dfrac{5}{\\sqrt{3}}$',
        ],
        correctIndex: 0,
        explanation:
          'Using $|z_1/z_2| = |z_1|/|z_2|$, we have $|3+4i| = \\sqrt{9+16} = 5$ and $|1-2i| = \\sqrt{1+4} = \\sqrt{5}$, so $|z| = \\frac{5}{\\sqrt{5}} = \\sqrt{5}$.',
      },
      {
        id: 'mcx-17',
        category: 'iat_level',
        topic: 'Principal Argument in Argand Plane',
        statement:
          'What is the principal argument $\\operatorname{Arg}(z)$ of the complex number $z = -1 - i\\sqrt{3}$ in $(-\\pi, \\pi]$?',
        options: [
          '$\\dfrac{2\\pi}{3}$',
          '$\\dfrac{4\\pi}{3}$',
          '$-\\dfrac{2\\pi}{3}$',
          '$-\\dfrac{\\pi}{3}$',
        ],
        correctIndex: 2,
        explanation:
          'Since $\\operatorname{Re}(z) = -1 < 0$ and $\\operatorname{Im}(z) = -\\sqrt{3} < 0$, $z$ lies in Quadrant III with reference angle $\\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$. Hence $\\operatorname{Arg}(z) = -\\left(\\pi - \\frac{\\pi}{3}\\right) = -\\frac{2\\pi}{3}$.',
      },
      {
        id: 'mcx-18',
        category: 'iat_level',
        topic: 'Powers of Complex Ratios',
        statement:
          'What is the least positive integer $n$ for which $\\left(\\dfrac{1 + i}{1 - i}\\right)^n = 1$?',
        options: [
          '$2$',
          '$4$',
          '$8$',
          '$16$',
        ],
        correctIndex: 1,
        explanation:
          '$\\frac{1+i}{1-i} = \\frac{(1+i)^2}{1+1} = \\frac{2i}{2} = i$. Since $i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1$, the smallest positive integer $n$ is $4$.',
      },
      {
        id: 'mcx-19',
        category: 'iat_level',
        topic: 'Algebra of Complex Numbers',
        statement:
          'Evaluate the sum $(1 + i)^4 + (1 - i)^4$.',
        options: [
          '$8$',
          '$-8$',
          '$8i$',
          '$-8i$',
        ],
        correctIndex: 1,
        explanation:
          'Since $(1+i)^2 = 2i$ and $(1-i)^2 = -2i$, we obtain $(1+i)^4 + (1-i)^4 = (2i)^2 + (-2i)^2 = -4 + (-4) = -8$.',
      },
      {
        id: 'mcx-20',
        category: 'iat_level',
        topic: 'Argand Half-Plane Locus',
        statement:
          'In the Argand plane ($z = x + iy$), the inequality $|z - 2| \\le |z + 2i|$ defines which half-plane?',
        options: [
          '$x - y \\ge 0$',
          '$x + y \\ge 0$',
          '$x + y \\le 0$',
          '$x - y \\le 0$',
        ],
        correctIndex: 1,
        explanation:
          'Squaring $(x-2)^2 + y^2 \\le x^2 + (y+2)^2$ cancels $x^2 + y^2 + 4$ on both sides, leaving $-4x \\le 4y \\implies x + y \\ge 0$.',
      },
      {
        id: 'mcx-21',
        category: 'iat_level',
        topic: 'Möbius Half-Plane Condition',
        statement:
          'For what region in the complex $z$-plane does the transformation $w = \\dfrac{z - i}{z + i}$ satisfy $|w| < 1$?',
        options: [
          '$\\operatorname{Re}(z) > 0$',
          '$\\operatorname{Re}(z) < 0$',
          '$\\operatorname{Im}(z) > 0$',
          '$\\operatorname{Im}(z) < 0$',
        ],
        correctIndex: 2,
        explanation:
          '$|w| < 1 \\iff |z - i| < |z - (-i)|$, meaning $z$ is strictly closer to $i$ than to $-i$, which is the upper half-plane $\\operatorname{Im}(z) > 0$.',
      },
      {
        id: 'mcx-22',
        category: 'iat_level',
        topic: 'Complex Rotation & Triangle Area',
        statement:
          'In the Argand plane, the complex numbers $z$, $iz$, and $z + iz$ form the vertices of a triangle of area $18$ square units. What is $|z|$?',
        options: [
          '$3$',
          '$6$',
          '$9$',
          '$36$',
        ],
        correctIndex: 1,
        explanation:
          'The vectors $z - iz$ (no, $(z+iz)-z = iz$ and $(z+iz)-iz = z$) have lengths $|z|$ and $|iz| = |z|$ and meet at a right angle ($90^\\circ$ rotation by $i$). Thus $\\frac{1}{2}|z|^2 = 18 \\implies |z|^2 = 36 \\implies |z| = 6$.',
      },
      {
        id: 'mcx-23',
        category: 'iat_level',
        topic: 'Algebra with Cube Roots of Unity',
        statement:
          'Let $\\omega$ be a non-real cube root of unity. Evaluate $(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5$.',
        options: [
          '$16$',
          '$32$',
          '$-32$',
          '$64$',
        ],
        correctIndex: 1,
        keyFormula: '$1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$',
        explanation:
          'Since $1+\\omega^2 = -\\omega$ and $1+\\omega = -\\omega^2$, the sum becomes $(-2\\omega)^5 + (-2\\omega^2)^5 = -32(\\omega^5 + \\omega^{10}) = -32(\\omega^2 + \\omega) = -32(-1) = 32$.',
      },
      {
        id: 'mcx-24',
        category: 'iat_level',
        topic: 'Fundamental Theorem & Conjugate Roots',
        statement:
          'Let $P(x) = x^3 + ax^2 + bx + c$ be a monic cubic polynomial with real coefficients having $1 + 2i$ and $3$ as two of its roots. Find the value of $a + b + c$.',
        options: [
          '$-8$',
          '$-4$',
          '$4$',
          '$-12$',
        ],
        correctIndex: 0,
        keyFormula: 'Non-real roots of real polynomials occur in conjugate pairs $p \\pm iq$',
        explanation:
          'By the Complex Conjugate Root Theorem (and Fundamental Theorem of Algebra), $1 - 2i$ must be the third root. Thus $P(x) = (x - 3)((x-1)^2 + 4) = (x - 3)(x^2 - 2x + 5)$, so $1 + a + b + c = P(1) = (-2)(4) = -8$.',
      },
      {
        id: 'mcx-25',
        category: 'iat_level',
        topic: 'Quadratic Parameter for Real Roots',
        statement:
          'For what values of $k$ does the quadratic equation $kx^2 - 4x + k = 0$ possess real roots?',
        options: [
          '$[-2, 2]$',
          '$(-\\infty, -2] \\cup [2, \\infty)$',
          '$[-2, 0) \\cup (0, 2]$',
          '$(-2, 2)$',
        ],
        correctIndex: 2,
        explanation:
          'Being a quadratic requires $k \\neq 0$, and real roots require $\\Delta = 16 - 4k^2 \\ge 0 \\implies k^2 \\le 4 \\implies k \\in [-2, 2]$. Excluding $k = 0$ gives $[-2, 0) \\cup (0, 2]$.',
      },
      {
        id: 'mcx-26',
        category: 'iat_level',
        topic: 'Forming Equation with Squared Roots',
        statement:
          'If $\\alpha$ and $\\beta$ are the roots of $x^2 - x + 2 = 0$, which quadratic equation has roots $\\alpha^2$ and $\\beta^2$?',
        options: [
          '$x^2 - 3x + 4 = 0$',
          '$x^2 + 3x + 4 = 0$',
          '$x^2 + 3x - 4 = 0$',
          '$x^2 - 3x - 4 = 0$',
        ],
        correctIndex: 1,
        explanation:
          'Here $\\alpha + \\beta = 1$ and $\\alpha\\beta = 2$. Then $\\alpha^2 + \\beta^2 = 1^2 - 2(2) = -3$ and $\\alpha^2\\beta^2 = 4$, giving $x^2 - (-3)x + 4 = x^2 + 3x + 4 = 0$.',
      },
      {
        id: 'mcx-27',
        category: 'iat_level',
        topic: 'Common Root of Two Quadratics',
        statement:
          'Let $a$ and $b$ be distinct non-zero real numbers. If $x^2 + ax + b = 0$ and $x^2 + bx + a = 0$ share a common root, what is $a + b$?',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          '$2$',
        ],
        correctIndex: 2,
        explanation:
          'Subtracting at the common root $\\alpha$ yields $(a - b)\\alpha + (b - a) = 0$. Since $a \\neq b$, $\\alpha = 1$. Substituting $\\alpha = 1$ gives $1 + a + b = 0 \\implies a + b = -1$.',
      },
      {
        id: 'mcx-28',
        category: 'iat_level',
        topic: 'Trigonometric Roots of a Quadratic',
        statement:
          'If $\\tan 25^\\circ$ and $\\tan 20^\\circ$ are the roots of $x^2 + px + q = 0$, find the value of $q - p$.',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          'By Vieta’s formulas, $\\tan 25^\\circ + \\tan 20^\\circ = -p$ and $\\tan 25^\\circ \\tan 20^\\circ = q$. Since $\\tan(25^\\circ + 20^\\circ) = \\tan 45^\\circ = 1$, $\\frac{-p}{1 - q} = 1 \\implies 1 - q = -p \\implies q - p = 1$.',
      },
      {
        id: 'mcx-29',
        category: 'iat_level',
        topic: 'Sign of Quadratic Roots',
        statement:
          'The roots of $x^2 + px + q = 0$ are real and distinct. If $p > 0$ and $q > 0$, then necessarily:',
        options: [
          'Both roots are positive',
          'Both roots are negative',
          'One root is positive and one is negative',
          'Zero is a root',
        ],
        correctIndex: 1,
        explanation:
          'Product $\\alpha\\beta = q > 0$ implies both roots share the same sign, while sum $\\alpha + \\beta = -p < 0$ forces both roots to be negative.',
      },
      {
        id: 'mcx-30',
        category: 'iat_level',
        topic: 'Simultaneous Linear Inequalities',
        statement:
          'Find the solution set of the system of linear inequalities $3x - 7 < 5 + x$ and $11 - 5x \\le 1$.',
        options: [
          '$(2, 6)$',
          '$[2, 6]$',
          '$[2, 6)$',
          '$(2, 6]$',
        ],
        correctIndex: 2,
        explanation:
          'The first inequality gives $2x < 12 \\implies x < 6$, and the second gives $10 \\le 5x \\implies x \\ge 2$. Their intersection is $[2, 6)$.',
      },
      {
        id: 'mcx-31',
        category: 'iat_level',
        topic: 'Nested Absolute Value Inequality',
        statement:
          'Determine the complete solution set for $\\big||x - 1| - 2\\big| \\le 3$.',
        options: [
          '$[-2, 4]$',
          '$[-4, 6]$',
          '$[0, 6]$',
          '$[-6, 4]$',
        ],
        correctIndex: 1,
        explanation:
          'Unwrapping the outer modulus gives $-3 \\le |x - 1| - 2 \\le 3 \\implies -1 \\le |x - 1| \\le 5$. Since $|x-1| \\ge 0$ always, this reduces to $-5 \\le x - 1 \\le 5 \\implies x \\in [-4, 6]$.',
      },
      {
        id: 'mcx-32',
        category: 'iat_level',
        topic: 'Rational Linear Inequalities',
        statement:
          'What is the complete solution set of $\\dfrac{2x - 1}{x + 3} \\ge 1$?',
        options: [
          '$(-\\infty, -3) \\cup [4, \\infty)$',
          '$(-3, 4]$',
          '$(-\\infty, -3] \\cup [4, \\infty)$',
          '$[-3, 4]$',
        ],
        correctIndex: 0,
        explanation:
          'Subtracting $1$ gives $\\frac{(2x-1)-(x+3)}{x+3} = \\frac{x-4}{x+3} \\ge 0$. Critical points are $x = 4$ (closed) and $x = -3$ (excluded denominator), yielding $(-\\infty, -3) \\cup [4, \\infty)$.',
      },
      {
        id: 'mcx-33',
        category: 'challenger',
        topic: 'Triangle Inequality Extremum',
        statement:
          'What is the maximum possible value of $|z|$ if the complex number $z$ satisfies $\\left|z - \\dfrac{4}{z}\\right| = 2$?',
        options: [
          '$\\sqrt{5} - 1$',
          '$1 + \\sqrt{5}$',
          '$2 + \\sqrt{5}$',
          '$2$',
        ],
        correctIndex: 1,
        keyFormula: '$\\big||z_1| - |z_2|\\big| \\le |z_1 - z_2|$',
        explanation:
          'Let $r = |z| > 0$. By the reverse triangle inequality, $r - \\frac{4}{r} \\le \\left|z - \\frac{4}{z}\\right| = 2 \\implies r^2 - 2r - 4 \\le 0$. Since the larger root is $1 + \\sqrt{5}$ (attained at $z = 1 + \\sqrt{5}$, where $(1+\\sqrt{5}) - \\frac{4}{1+\\sqrt{5}} = (1+\\sqrt{5}) - (\\sqrt{5}-1) = 2$), the maximum modulus is $1 + \\sqrt{5}$.',
      },
      {
        id: 'mcx-34',
        category: 'challenger',
        topic: 'Non-Linear Complex Equations',
        statement:
          'How many non-zero complex solutions exist for the equation $z^2 + |z| = 0$?',
        options: [
          '$1$',
          '$2$',
          '$3$',
          'Infinitely many',
        ],
        correctIndex: 1,
        explanation:
          'Writing $z = re^{i\\theta}$ with $r > 0$ gives $r^2 e^{2i\\theta} + r = 0 \\implies e^{2i\\theta} = -\\frac{1}{r}$. Taking moduli forces $r = 1$ and $e^{2i\\theta} = -1 \\implies \\theta = \\pm \\frac{\\pi}{2}$. Thus only $z = i$ and $z = -i$ ($2$ solutions) satisfy the equation.',
      },
      {
        id: 'mcx-35',
        category: 'challenger',
        topic: 'Möbius Map on Quadratic Roots',
        statement:
          'Let $z_1$ and $z_2$ be the complex roots of $z^2 - 2z + 2 = 0$, and define $w_k = \\dfrac{z_k - i}{z_k + i}$ for $k = 1, 2$. Evaluate $|w_1|^2 + |w_2|^2$.',
        options: [
          '$5$',
          '$\\dfrac{26}{5}$',
          '$\\dfrac{32}{5}$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          'The roots are $z_1 = 1 + i$ and $z_2 = 1 - i$. Then $w_1 = \\frac{1}{1+2i}$ gives $|w_1|^2 = \\frac{1}{5}$, and $w_2 = \\frac{1-2i}{1}$ gives $|w_2|^2 = 5$. Thus $|w_1|^2 + |w_2|^2 = 5 + \\frac{1}{5} = \\frac{26}{5}$.',
      },
      {
        id: 'mcx-36',
        category: 'challenger',
        topic: 'Equilateral Triangle in Argand Plane',
        statement:
          'Consider $x^2 - 2px + q = 0$ with $p, q \\in \\mathbb{R}$ and $p^2 < q$. Its complex roots represent points $A$ and $B$ in the Argand plane, and $O$ is the origin. If $\\triangle OAB$ is equilateral, which relation holds?',
        options: [
          '$q = 3p^2$',
          '$3q = 4p^2$',
          '$q = p^2 + 3$',
          '$4q = 3p^2$',
        ],
        correctIndex: 1,
        keyFormula: 'Equilateral $\\triangle$ with vertices $0, z_1, z_2$: $z_1^2 + z_2^2 = z_1 z_2$',
        explanation:
          'Since $0, z_1, z_2$ form an equilateral triangle iff $z_1^2 + z_2^2 = z_1 z_2$, we have $(z_1 + z_2)^2 = 3 z_1 z_2 \\implies (2p)^2 = 3q \\implies 4p^2 = 3q$.',
      },
      {
        id: 'mcx-37',
        category: 'challenger',
        topic: '7th Roots of Unity & Gaussian Periods',
        statement:
          'Let $\\zeta = \\cos\\left(\\dfrac{2\\pi}{7}\\right) + i\\sin\\left(\\dfrac{2\\pi}{7}\\right)$. Which quadratic equation has roots $\\alpha = \\zeta + \\zeta^2 + \\zeta^4$ and $\\beta = \\zeta^3 + \\zeta^5 + \\zeta^6$?',
        options: [
          '$x^2 - x + 2 = 0$',
          '$x^2 + x + 2 = 0$',
          '$x^2 + x - 2 = 0$',
          '$x^2 - x - 2 = 0$',
        ],
        correctIndex: 1,
        explanation:
          'Since $\\zeta^7 = 1$ and $\\sum_{k=0}^6 \\zeta^k = 0$, the sum is $\\alpha + \\beta = -1$. Expanding $\\alpha\\beta = (\\zeta+\\zeta^2+\\zeta^4)(\\zeta^3+\\zeta^5+\\zeta^6)$ using $\\zeta^7=1$ yields $(\\zeta^4+\\zeta^6+1) + (\\zeta^5+1+\\zeta) + (1+\\zeta^2+\\zeta^3) = 3 + (\\zeta+\\zeta^2+\\zeta^3+\\zeta^4+\\zeta^5+\\zeta^6) = 3 - 1 = 2$. Thus the quadratic is $x^2 + x + 2 = 0$.',
      },
      {
        id: 'mcx-38',
        category: 'challenger',
        topic: 'Wavy-Curve Rational Inequalities',
        statement:
          'Let $S$ be the set of all positive integers $x$ that do NOT satisfy the inequality $\\dfrac{2x + 3}{x - 2} \\ge \\dfrac{x + 1}{x - 4}$ (including points where either side is undefined). Find the sum of all elements in $S$.',
        options: [
          '$12$',
          '$15$',
          '$9$',
          '$7$',
        ],
        correctIndex: 0,
        explanation:
          'Moving terms left gives $\\frac{(2x+3)(x-4) - (x+1)(x-2)}{(x-2)(x-4)} = \\frac{x^2 - 4x - 10}{(x-2)(x-4)} \\ge 0$. The numerator vanishes at $2 \\pm \\sqrt{14} \\approx -1.74, 5.74$. Testing positive integers: $x=1$ gives $-13/3 < 0$; $x=2, 4$ are excluded (zero denominator); $x=3$ gives $+13 > 0$; $x=5$ gives $-5/3 < 0$; and all $x \\ge 6$ give $> 0$. Thus $S = \\{1, 2, 4, 5\\}$, summing to $12$.',
      },
      {
        id: 'mcx-39',
        category: 'challenger',
        topic: 'Modulus Rational Inequalities',
        statement:
          'Determine the complete real solution set of $\\dfrac{|x - 2| - 1}{|x - 2| - 2} \\le 0$.',
        options: [
          '$[0, 1] \\cup [3, 4]$',
          '$(0, 1] \\cup [3, 4)$',
          '$(1, 2) \\cup (2, 3)$',
          '$(-\\infty, 1] \\cup [3, \\infty)$',
        ],
        correctIndex: 1,
        explanation:
          'Putting $y = |x - 2|$, $\\frac{y-1}{y-2} \\le 0 \\iff 1 \\le y < 2$. Thus $1 \\le |x - 2| < 2$, splitting into $1 \\le x - 2 < 2 \\implies x \\in [3, 4)$ and $-2 < x - 2 \\le -1 \\implies x \\in (0, 1]$. Union: $(0, 1] \\cup [3, 4)$.',
      },
      {
        id: 'mcx-40',
        category: 'challenger',
        topic: 'Upper Bound on Complex Sum',
        statement:
          'If a complex number $z$ satisfies $|z| = 3$, what is the maximum possible value of $\\left|z + \\dfrac{4}{z}\\right|$?',
        options: [
          '$5$',
          '$\\dfrac{13}{3}$',
          '$\\dfrac{5}{3}$',
          '$\\dfrac{14}{3}$',
        ],
        correctIndex: 1,
        explanation:
          'By the triangle inequality, $\\left|z + \\frac{4}{z}\\right| \\le |z| + \\frac{4}{|z|} = 3 + \\frac{4}{3} = \\frac{13}{3}$, with equality achieved whenever $z$ is real ($z = \\pm 3$).',
      },
    ],
  },

  'math-trig': {
    chapterLabel: 'Chapter 04',
    title: 'Trigonometric Functions — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (22 IAT-Level, 8 Official IAT PYQs, 10 Challengers) covering radian/degree conversions, identities, graphs and periods, trigonometric equations, and inverse trigonometric principal branches.',
    storageKey: 'imp_q_math_trig_v2',
    questions: [
      {
        id: 'mt-1',
        category: 'iat_level',
        topic: 'Radian & Degree Measure',
        statement:
          'A circular wire of radius $7\\text{ cm}$ is cut and bent so as to lie along the circumference of a hoop of radius $12\\text{ cm}$. The angle (in degrees) subtended by the wire at the centre of the hoop is:',
        options: ['$180^\\circ$', '$210^\\circ$', '$240^\\circ$', '$150^\\circ$'],
        correctIndex: 1,
        explanation:
          'Wire length $= 2\\pi(7) = 14\\pi\\text{ cm}$. Subtended angle $\\theta = \\frac{14\\pi}{12} = \\frac{7\\pi}{6}\\text{ rad} = 210^\\circ$.',
      },
      {
        id: 'mt-2',
        category: 'iat_level',
        topic: 'Trigonometric Product Identity',
        statement:
          'The exact value of $\\cos\\left(\\dfrac{\\pi}{7}\\right)\\cos\\left(\\dfrac{2\\pi}{7}\\right)\\cos\\left(\\dfrac{4\\pi}{7}\\right)$ is:',
        options: [
          '$\\dfrac{1}{8}$',
          '$-\\dfrac{1}{8}$',
          '$-\\dfrac{1}{4}$',
          '$\\dfrac{1}{16}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\prod_{k=0}^{n-1} \\cos(2^k \\theta) = \\frac{\\sin(2^n \\theta)}{2^n \\sin\\theta}$',
        explanation:
          'Multiplying and dividing by $8\\sin(\\pi/7)$ telescopes via $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$ to $\\frac{\\sin(8\\pi/7)}{8\\sin(\\pi/7)} = \\frac{-\\sin(\\pi/7)}{8\\sin(\\pi/7)} = -\\frac{1}{8}$.',
      },
      {
        id: 'mt-3',
        category: 'iat_level',
        topic: 'Trigonometric Equations',
        statement:
          'The number of solutions of the equation $\\sin(2x) + \\cos(x) = 0$ in the interval $[0, 2\\pi]$ is:',
        options: ['$2$', '$3$', '$4$', '$5$'],
        correctIndex: 2,
        explanation:
          'Factoring gives $\\cos x(2\\sin x + 1) = 0$. In $[0, 2\\pi]$, $\\cos x = 0$ gives $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ and $\\sin x = -\\frac{1}{2}$ gives $x = \\frac{7\\pi}{6}, \\frac{11\\pi}{6}$, totaling $4$ solutions.',
      },
      {
        id: 'mt-4',
        category: 'iat_level',
        topic: 'Inverse Trigonometric Properties',
        statement:
          'The value of $\\sin\\left(2\\tan^{-1}\\left(\\dfrac{1}{3}\\right)\\right) + \\cos\\left(\\tan^{-1}\\left(2\\sqrt{2}\\right)\\right)$ is:',
        options: [
          '$\\dfrac{14}{15}$',
          '$\\dfrac{11}{15}$',
          '$\\dfrac{13}{15}$',
          '$\\dfrac{4}{5}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\sin(2\\tan^{-1}\\frac{1}{3}) = \\frac{2(1/3)}{1 + 1/9} = \\frac{3}{5}$, and $\\cos(\\tan^{-1}(2\\sqrt{2})) = \\frac{1}{\\sqrt{1 + 8}} = \\frac{1}{3}$. Their sum is $\\frac{3}{5} + \\frac{1}{3} = \\frac{14}{15}$.',
      },
      {
        id: 'mt-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Monotonicity of Trig Composition',
        statement:
          'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a strictly decreasing function with $|f(t)| < \\dfrac{\\pi}{2}$ for all $t \\in \\mathbb{R}$. Let $g: [0, \\pi] \\to \\mathbb{R}$ be defined by $g(t) = \\sin(f(t))$. Which one of the following statements is correct?',
        options: [
          '$g$ is increasing on $[0, \\pi]$',
          '$g$ is decreasing on $[0, \\pi]$',
          '$g$ is increasing on $(0, \\pi/2)$ and decreasing on $(\\pi/2, \\pi)$',
          '$g$ is decreasing on $(0, \\pi/2)$ and increasing on $(\\pi/2, \\pi)$',
        ],
        correctIndex: 1,
        explanation:
          'On $(-\\pi/2, \\pi/2)$, $\\sin$ is strictly increasing. Composing a strictly increasing function with a strictly decreasing function $f(t)$ yields a strictly decreasing function $g(t)$ on $[0, \\pi]$.',
      },
      {
        id: 'mt-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Inverse Trig Difference Formula',
        statement:
          'If $\\alpha = \\cos^{-1}\\left(\\dfrac{3}{5}\\right)$ and $\\beta = \\tan^{-1}\\left(\\dfrac{1}{3}\\right)$, where $0 < \\alpha, \\beta < \\dfrac{\\pi}{2}$, then $\\alpha - \\beta$ equals:',
        options: [
          '$\\tan^{-1}\\left(\\dfrac{9}{13}\\right)$',
          '$\\tan^{-1}\\left(\\dfrac{13}{9}\\right)$',
          '$\\sin^{-1}\\left(\\dfrac{9}{13}\\right)$',
          '$\\cos^{-1}\\left(\\dfrac{9}{13}\\right)$',
        ],
        correctIndex: 0,
        explanation:
          '$\\tan\\alpha = \\frac{4}{3}$ and $\\tan\\beta = \\frac{1}{3}$. Hence $\\tan(\\alpha - \\beta) = \\frac{4/3 - 1/3}{1 + 4/9} = \\frac{9}{13}$. Since $0 < \\alpha - \\beta < \\frac{\\pi}{2}$, $\\alpha - \\beta = \\tan^{-1}(\\frac{9}{13})$.',
      },
      {
        id: 'mt-7',
        category: 'challenger',
        topic: 'Domain Trap in Trig Equations',
        statement:
          'The number of solutions of the equation $\\tan x + \\sec x = 2\\cos x$ in the interval $[0, 2\\pi]$ is:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 1,
        explanation:
          'Multiplying by $\\cos x$ (requiring $\\cos x \\neq 0$) yields $\\sin x + 1 = 2(1 - \\sin^2 x) \\implies (2\\sin x - 1)(\\sin x + 1) = 0$. The root $\\sin x = -1$ ($x = 3\\pi/2$) makes $\\cos x = 0$, where $\\tan x, \\sec x$ are undefined, leaving only $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$ ($2$ solutions).',
      },
      {
        id: 'mt-8',
        category: 'challenger',
        topic: 'Telescoping Inverse Trig Series',
        statement:
          'The value of $\\cot\\left(\\sum_{k=1}^{19} \\cot^{-1}\\left(1 + \\sum_{p=1}^{k} 2p\\right)\\right)$ is:',
        options: [
          '$\\dfrac{19}{21}$',
          '$\\dfrac{21}{19}$',
          '$\\dfrac{20}{19}$',
          '$\\dfrac{19}{20}$',
        ],
        correctIndex: 1,
        explanation:
          '$1 + \\sum_{p=1}^k 2p = 1 + k(k+1)$. Rewriting each term as $\\tan^{-1}\\left(\\frac{(k+1)-k}{1 + k(k+1)}\\right) = \\tan^{-1}(k+1) - \\tan^{-1}(k)$ telescopes the sum to $\\tan^{-1}(20) - \\tan^{-1}(1) = \\tan^{-1}\\left(\\frac{19}{21}\\right)$, whose cotangent is $\\frac{21}{19}$.',
      },
      {
        id: 'mt-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Trigonometric Equations',
        statement:
          'The number of solutions of the equation $2\\sin^2 x + 1 = 3\\sin x$ in the open interval $(0, \\pi)$ is:',
        options: [
          '$0$',
          '$2$',
          '$1$',
          '$3$',
        ],
        correctIndex: 3,
        explanation:
          'Setting $s = \\sin x$ gives $2s^2 - 3s + 1 = (2s - 1)(s - 1) = 0$, so $\\sin x = 1$ or $\\sin x = \\frac{1}{2}$. Within $(0, \\pi)$, $\\sin x = 1$ gives $x = \\frac{\\pi}{2}$ and $\\sin x = \\frac{1}{2}$ gives $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$, for $3$ solutions total.',
      },
      {
        id: 'mt-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Trigonometric Extrema',
        statement:
          'In the interval $(0, \\pi)$, the function $f(x) = \\sin x + \\dfrac{1}{\\sin x}$ attains a:',
        options: [
          'Local minimum at $\\dfrac{\\pi}{2}$',
          'Local maximum at $\\dfrac{\\pi}{3}$',
          'Local minimum at $\\dfrac{\\pi}{6}$',
          'Local maximum at $\\dfrac{\\pi}{4}$',
        ],
        correctIndex: 0,
        explanation:
          'For $u = \\sin x \\in (0, 1]$, $g(u) = u + \\frac{1}{u}$ decreases strictly on $(0, 1]$ and attains its minimum $2$ at $u = 1$, which corresponds to $x = \\frac{\\pi}{2}$.',
      },
      {
        id: 'mt-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Inverse Trig Monotonicity',
        statement:
          'For a real number $a$, let $\\tan^{-1}(a)$ denote its principal value. The function $f(x) = \\tan^{-1}(bx^2 + 2bx + c)$, where $b$ and $c$ are positive real numbers, is increasing on:',
        options: [
          '$(-1, \\infty)$',
          '$(-2, b)$',
          '$(-2, 2)$',
          '$(-\\infty, c)$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\tan^{-1}$ is strictly increasing everywhere on $\\mathbb{R}$, $f(x)$ increases iff $u(x) = b(x+1)^2 + (c-b)$ increases. With $b > 0$, this upward parabola increases for $x \\in (-1, \\infty)$.',
      },
      {
        id: 'mt-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Homogeneous Trigonometric Equations',
        statement:
          'How many solutions does the equation $\\sin^2 x - 15\\sin x\\cos x + 50\\cos^2 x = 0$ have in $[0, 2\\pi]$?',
        options: [
          '$4$',
          '$0$',
          '$1$',
          '$2$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\cos x = 0$ fails the equation ($\\sin^2 x = 1 \\neq 0$), dividing by $\\cos^2 x$ gives $\\tan^2 x - 15\\tan x + 50 = (\\tan x - 5)(\\tan x - 10) = 0$. In $[0, 2\\pi]$, $\\tan x = 5$ and $\\tan x = 10$ each yield $2$ distinct roots (Quadrants I and III), totaling $4$ solutions.',
      },
      {
        id: 'mt-13',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Trigonometric Maximum Value',
        statement:
          'What is the maximum value of $\\cos^4 x + \\sin^2 x + \\cos x$ for $x \\ge 0$?',
        options: [
          '$2$',
          '$1$',
          '$\\sqrt{2}$',
          '$2\\sqrt{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Let $t = \\cos x \\in [-1, 1]$. The expression becomes $t^4 + (1 - t^2) + t = 1 + t - t^2(1 - t^2)$. Since $t \\le 1$ and $t^2(1 - t^2) \\ge 0$ on $[-1, 1]$, the value is at most $1 + 1 - 0 = 2$, attained at $x = 0$ ($t = 1$).',
      },
      {
        id: 'mt-14',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Graphs & Monotonicity of Sine',
        statement:
          'Consider $f(x) = \\sin(3x)$ on $\\left[0, \\dfrac{\\pi}{2}\\right]$. Which of the following statements is true?',
        options: [
          '$f$ is decreasing on $\\left[\\dfrac{\\pi}{4}, \\dfrac{\\pi}{2}\\right]$',
          '$f$ is increasing on $\\left[\\dfrac{\\pi}{4}, \\dfrac{\\pi}{2}\\right]$',
          '$f$ is increasing on $\\left[\\dfrac{\\pi}{4}, \\dfrac{\\pi}{3}\\right]$ and decreasing on $\\left[\\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}\\right]$',
          '$f$ is decreasing on $\\left[\\dfrac{\\pi}{4}, \\dfrac{\\pi}{3}\\right]$ and increasing on $\\left[\\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}\\right]$',
        ],
        correctIndex: 0,
        explanation:
          'As $x$ traverses $\\left[\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right]$, the argument $3x$ lies in $\\left[\\frac{3\\pi}{4}, \\frac{3\\pi}{2}\\right]$. Because $\\sin u$ strictly decreases throughout $\\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]$, $f(x) = \\sin(3x)$ is decreasing on $\\left[\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right]$.',
      },
      {
        id: 'mt-15',
        category: 'iat_level',
        topic: 'Angle Measures & Clocks',
        statement:
          'What is the exact acute angle in radians between the minute hand and the hour hand of an analog clock at $3:15\\text{ PM}$?',
        options: [
          '$\\dfrac{\\pi}{24}$',
          '$\\dfrac{\\pi}{12}$',
          '$0$',
          '$\\dfrac{\\pi}{36}$',
        ],
        correctIndex: 0,
        explanation:
          'At $3:15$, the minute hand points at $3$ ($90^\\circ$), while the hour hand has advanced $\\frac{15}{60} \\times 30^\\circ = 7.5^\\circ$ past $3$. Converting to radians: $7.5^\\circ \\times \\frac{\\pi}{180^\\circ} = \\frac{\\pi}{24}$.',
      },
      {
        id: 'mt-16',
        category: 'iat_level',
        topic: 'Arc Length & Radian Measure',
        statement:
          'Two circles have arcs of equal length subtending angles of $60^\\circ$ and $75^\\circ$ at their respective centers. What is the ratio of their radii $r_1 : r_2$?',
        options: [
          '$5 : 4$',
          '$4 : 5$',
          '$3 : 4$',
          '$4 : 3$',
        ],
        correctIndex: 0,
        keyFormula: '$l = r\\theta$ ($\\theta$ in radians)',
        explanation:
          'Since $l_1 = l_2$, $r_1\\theta_1 = r_2\\theta_2$, so $\\frac{r_1}{r_2} = \\frac{\\theta_2}{\\theta_1} = \\frac{75^\\circ}{60^\\circ} = \\frac{5}{4}$.',
      },
      {
        id: 'mt-17',
        category: 'iat_level',
        topic: 'Polygon Angles & Conversions',
        statement:
          'The interior angle of a regular polygon is $156^\\circ$. How many sides does the polygon have?',
        options: [
          '$12$',
          '$14$',
          '$15$',
          '$16$',
        ],
        correctIndex: 2,
        explanation:
          'Each exterior angle is $180^\\circ - 156^\\circ = 24^\\circ$. Since exterior angles sum to $360^\\circ$, $n = \\frac{360^\\circ}{24^\\circ} = 15$.',
      },
      {
        id: 'mt-18',
        category: 'iat_level',
        topic: 'Radian vs Degree Comparisons',
        statement:
          'Comparing trigonometric values evaluated at $1$ radian and $1^\\circ$, which inequality is true?',
        options: [
          '$\\sin 1 < \\sin 1^\\circ$',
          '$\\sin 1 > \\sin 2$',
          '$\\sin 1 < \\cos 1$',
          '$\\sin 1 > \\cos 1$',
        ],
        correctIndex: 3,
        explanation:
          'Since $1\\text{ rad} \\approx 57.3^\\circ \\in \\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$, in this interval $\\sin x > \\cos x$. Note also $\\sin 2 = \\sin(2\\text{ rad} \\approx 114.6^\\circ) = \\sin 65.4^\\circ > \\sin 57.3^\\circ = \\sin 1$. Thus $\\sin 1 > \\cos 1$ holds.',
      },
      {
        id: 'mt-19',
        category: 'iat_level',
        topic: 'Complementary Angle Identities',
        statement:
          'Evaluate the sum $\\sin^2(10^\\circ) + \\sin^2(20^\\circ) + \\sin^2(30^\\circ) + \\cdots + \\sin^2(80^\\circ)$.',
        options: [
          '$4$',
          '$4.5$',
          '$5$',
          '$8$',
        ],
        correctIndex: 0,
        explanation:
          'Pairing $\\sin(90^\\circ - \\theta) = \\cos\\theta$ yields four pairs $(\\sin^2 10^\\circ+\\cos^2 10^\\circ) + \\cdots + (\\sin^2 40^\\circ+\\cos^2 40^\\circ) = 4(1) = 4$.',
      },
      {
        id: 'mt-20',
        category: 'iat_level',
        topic: 'Compound Angle Identities',
        statement:
          'If $A$ and $B$ are acute angles satisfying $A + B = \\dfrac{\\pi}{4}$, evaluate $(1 + \\tan A)(1 + \\tan B)$.',
        options: [
          '$1$',
          '$2$',
          '$\\sqrt{2}$',
          '$4$',
        ],
        correctIndex: 1,
        explanation:
          'From $\\tan(A+B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = 1$, we get $\\tan A + \\tan B + \\tan A \\tan B = 1$. Hence $(1 + \\tan A)(1 + \\tan B) = 1 + 1 = 2$.',
      },
      {
        id: 'mt-21',
        category: 'iat_level',
        topic: 'Half-Angle Values',
        statement:
          'What is the exact value of $\\cos(22.5^\\circ)$?',
        options: [
          '$\\dfrac{\\sqrt{2 - \\sqrt{2}}}{2}$',
          '$\\dfrac{\\sqrt{2 + \\sqrt{2}}}{2}$',
          '$\\dfrac{\\sqrt{2 + \\sqrt{2}}}{4}$',
          '$\\sqrt{2 + \\sqrt{2}}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\cos(\\theta/2) = \\sqrt{\\frac{1 + \\cos\\theta}{2}}$ in Quadrant I',
        explanation:
          '$\\cos(22.5^\\circ) = \\sqrt{\\frac{1 + \\cos 45^\\circ}{2}} = \\sqrt{\\frac{1 + 1/\\sqrt{2}}{2}} = \\sqrt{\\frac{2 + \\sqrt{2}}{4}} = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}$.',
      },
      {
        id: 'mt-22',
        category: 'iat_level',
        topic: 'Double-Angle Product',
        statement:
          'Evaluate the exact value of $\\sin 75^\\circ \\cos 75^\\circ$.',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{4}$',
          '$\\dfrac{\\sqrt{3}}{4}$',
          '$1$',
        ],
        correctIndex: 1,
        explanation:
          '$\\sin 75^\\circ \\cos 75^\\circ = \\frac{1}{2}\\sin 150^\\circ = \\frac{1}{2}\\cdot \\frac{1}{2} = \\frac{1}{4}$.',
      },
      {
        id: 'mt-23',
        category: 'iat_level',
        topic: 'Quadrant Signs & Identities',
        statement:
          'If $\\sin\\theta = \\dfrac{12}{13}$ and $\\theta$ lies in the second quadrant, what is the value of $\\sec\\theta + \\tan\\theta$?',
        options: [
          '$-5$',
          '$5$',
          '$-\\dfrac{1}{5}$',
          '$\\dfrac{1}{5}$',
        ],
        correctIndex: 0,
        explanation:
          'In Quadrant II, $\\cos\\theta < 0$, so $\\cos\\theta = -\\frac{5}{13}$. Then $\\sec\\theta = -\\frac{13}{5}$ and $\\tan\\theta = -\\frac{12}{5}$, giving $\\sec\\theta + \\tan\\theta = -\\frac{25}{5} = -5$.',
      },
      {
        id: 'mt-24',
        category: 'iat_level',
        topic: 'Orthogonal Linear Combination',
        statement:
          'If $3\\sin x + 4\\cos x = 5$, what is the value of $3\\cos x - 4\\sin x$?',
        options: [
          '$5$',
          '$0$',
          '$1$',
          '$-5$',
        ],
        correctIndex: 1,
        explanation:
          'Using $(a\\sin x + b\\cos x)^2 + (a\\cos x - b\\sin x)^2 = a^2 + b^2$ gives $5^2 + (3\\cos x - 4\\sin x)^2 = 3^2 + 4^2 = 25 \\implies 3\\cos x - 4\\sin x = 0$.',
      },
      {
        id: 'mt-25',
        category: 'iat_level',
        topic: 'Range of Rational Trig Functions',
        statement:
          'Find the exact range of the function $f(x) = \\dfrac{1}{2 - \\cos 3x}$ for $x \\in \\mathbb{R}$.',
        options: [
          '$\\left[\\dfrac{1}{3}, 1\\right]$',
          '$[-1, 1]$',
          '$\\left[\\dfrac{1}{3}, \\dfrac{1}{2}\\right]$',
          '$[1, 3]$',
        ],
        correctIndex: 0,
        explanation:
          'Since $-1 \\le \\cos 3x \\le 1$, the denominator $2 - \\cos 3x$ varies over $[1, 3]$. Taking reciprocals flips the interval to $\\left[\\frac{1}{3}, 1\\right]$.',
      },
      {
        id: 'mt-26',
        category: 'iat_level',
        topic: 'Range of Even-Power Trig Expressions',
        statement:
          'What is the range of the function $f(x) = \\sin^2 x + \\cos^4 x$ for $x \\in \\mathbb{R}$?',
        options: [
          '$[0, 1]$',
          '$\\left[\\dfrac{3}{4}, 1\\right]$',
          '$\\left[\\dfrac{1}{2}, 1\\right]$',
          '$\\left[\\dfrac{1}{4}, \\dfrac{3}{4}\\right]$',
        ],
        correctIndex: 1,
        explanation:
          'Write $f(x) = 1 - \\cos^2 x + \\cos^4 x = \\left(\\cos^2 x - \\frac{1}{2}\\right)^2 + \\frac{3}{4}$. Since $\\cos^2 x \\in [0, 1]$, the minimum is $\\frac{3}{4}$ (at $\\cos^2 x = \\frac{1}{2}$) and the maximum is $1$ (at $\\cos^2 x = 0, 1$).',
      },
      {
        id: 'mt-27',
        category: 'iat_level',
        topic: 'Quadratic in sin x Extrema',
        statement:
          'Let $M$ and $m$ denote the absolute maximum and minimum values of $f(x) = \\sin^2 x - 4\\sin x + 5$. What is $M - m$?',
        options: [
          '$10$',
          '$8$',
          '$6$',
          '$4$',
        ],
        correctIndex: 1,
        explanation:
          'Completing the square gives $f(x) = (\\sin x - 2)^2 + 1$. As $\\sin x \\in [-1, 1]$, $\\sin x - 2 \\in [-3, -1]$, so $m = (-1)^2 + 1 = 2$ and $M = (-3)^2 + 1 = 10$. Thus $M - m = 8$.',
      },
      {
        id: 'mt-28',
        category: 'iat_level',
        topic: 'Graphs & Fundamental Period',
        statement:
          'What is the fundamental period of the function $f(x) = |\\sin 2x| + |\\cos 2x|$?',
        options: [
          '$\\pi$',
          '$\\dfrac{\\pi}{2}$',
          '$\\dfrac{\\pi}{4}$',
          '$2\\pi$',
        ],
        correctIndex: 2,
        keyFormula: '$|\\sin\\theta| + |\\cos\\theta|$ has fundamental period $\\frac{\\pi}{2}$',
        explanation:
          'Since $g(\\theta) = |\\sin\\theta| + |\\cos\\theta|$ satisfies $g(\\theta + \\pi/2) = |\\cos\\theta| + |-\\sin\\theta| = g(\\theta)$ and attains its maximum $\\sqrt{2}$ every $\\pi/2$ (no smaller period), scaling $\\theta = 2x$ halves the fundamental period to $\\frac{\\pi/2}{2} = \\frac{\\pi}{4}$.',
      },
      {
        id: 'mt-29',
        category: 'iat_level',
        topic: 'Trig Equation via Double Angle',
        statement:
          'Find the number of real solutions of $\\sin^4 x + \\cos^4 x = \\sin x \\cos x$ in the interval $[0, 2\\pi]$.',
        options: [
          '$0$',
          '$2$',
          '$4$',
          '$8$',
        ],
        correctIndex: 1,
        explanation:
          'Substituting $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x$ and $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$ gives $\\sin^2 2x + \\sin 2x - 2 = 0 \\implies (\\sin 2x + 2)(\\sin 2x - 1) = 0$. Since $\\sin 2x = 1$, $2x \\in \\left\\{\\frac{\\pi}{2}, \\frac{5\\pi}{2}\\right\\} \\subset [0, 4\\pi]$, yielding $x = \\frac{\\pi}{4}, \\frac{5\\pi}{4}$ ($2$ solutions).',
      },
      {
        id: 'mt-30',
        category: 'iat_level',
        topic: 'General Solution via Sum-to-Product',
        statement:
          'Find the general solution of $\\sin 2x + \\sin 4x + \\sin 6x = 0$ ($n \\in \\mathbb{Z}$).',
        options: [
          '$x = \\dfrac{n\\pi}{3}$ or $x = n\\pi \\pm \\dfrac{\\pi}{3}$',
          '$x = \\dfrac{n\\pi}{4}$ or $x = n\\pi \\pm \\dfrac{\\pi}{6}$',
          '$x = \\dfrac{n\\pi}{4}$ or $x = n\\pi \\pm \\dfrac{\\pi}{3}$',
          '$x = \\dfrac{n\\pi}{2}$',
        ],
        correctIndex: 2,
        explanation:
          'Grouping $\\sin 6x + \\sin 2x = 2\\sin 4x \\cos 2x$ yields $\\sin 4x(2\\cos 2x + 1) = 0$. Thus $\\sin 4x = 0 \\implies x = \\frac{n\\pi}{4}$, or $\\cos 2x = -\\frac{1}{2} \\implies 2x = 2n\\pi \\pm \\frac{2\\pi}{3} \\implies x = n\\pi \\pm \\frac{\\pi}{3}$.',
      },
      {
        id: 'mt-31',
        category: 'iat_level',
        topic: 'Principal Branch Cancellation',
        statement:
          'What is the principal value of $\\tan^{-1}\\!\\left(\\tan\\dfrac{3\\pi}{4}\\right)$?',
        options: [
          '$\\dfrac{3\\pi}{4}$',
          '$\\dfrac{\\pi}{4}$',
          '$-\\dfrac{\\pi}{4}$',
          '$-\\dfrac{3\\pi}{4}$',
        ],
        correctIndex: 2,
        explanation:
          'Since $\\frac{3\\pi}{4} \\notin \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, evaluate $\\tan\\frac{3\\pi}{4} = -1$ first; then $\\tan^{-1}(-1) = -\\frac{\\pi}{4}$.',
      },
      {
        id: 'mt-32',
        category: 'iat_level',
        topic: 'Inverse Trig Identities',
        statement:
          'If $x = \\dfrac{1}{5}$, evaluate $\\cos\\!\\left(2\\cos^{-1} x + \\sin^{-1} x\\right)$.',
        options: [
          '$-\\dfrac{2\\sqrt{6}}{5}$',
          '$\\dfrac{2\\sqrt{6}}{5}$',
          '$-\\dfrac{1}{5}$',
          '$\\dfrac{1}{5}$',
        ],
        correctIndex: 0,
        keyFormula: '$\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}$ for $x \\in [-1, 1]$',
        explanation:
          'Rewrite $2\\cos^{-1} x + \\sin^{-1} x = \\cos^{-1} x + \\frac{\\pi}{2}$. Then $\\cos\\left(\\cos^{-1} x + \\frac{\\pi}{2}\\right) = -\\sin(\\cos^{-1} x) = -\\sqrt{1 - x^2} = -\\sqrt{1 - \\frac{1}{25}} = -\\frac{2\\sqrt{6}}{5}$.',
      },
      {
        id: 'mt-33',
        category: 'challenger',
        topic: 'Exponential Trigonometric Equations',
        statement:
          'Find the number of solutions to $16^{\\sin^2 x} + 16^{\\cos^2 x} = 10$ in the closed interval $[0, 2\\pi]$.',
        options: [
          '$4$',
          '$6$',
          '$8$',
          '$2$',
        ],
        correctIndex: 2,
        explanation:
          'Let $y = 16^{\\sin^2 x}$. Then $y + \\frac{16}{y} = 10 \\implies y^2 - 10y + 16 = 0 \\implies y \\in \\{2, 8\\}$. Since $16^{1/4} = 2$ and $16^{3/4} = 8$, we obtain $\\sin^2 x = \\frac{1}{4}$ ($4$ solutions in $[0, 2\\pi]$) and $\\sin^2 x = \\frac{3}{4}$ ($4$ solutions in $[0, 2\\pi]$), giving $8$ solutions total.',
      },
      {
        id: 'mt-34',
        category: 'challenger',
        topic: 'Log-Trig Domain Restrictions',
        statement:
          'Find the number of solutions to $\\log_2(\\sin x) + \\log_2(\\cos x) = -1$ in the open interval $(0, 2\\pi)$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$4$',
        ],
        correctIndex: 1,
        explanation:
          'Logarithms require $\\sin x > 0$ and $\\cos x > 0$, confining $x$ strictly to Quadrant I: $x \\in \\left(0, \\frac{\\pi}{2}\\right)$. Combining gives $\\log_2(\\sin x\\cos x) = -1 \\implies \\sin 2x = 1 \\implies 2x = \\frac{\\pi}{2} \\implies x = \\frac{\\pi}{4}$ (only $1$ valid solution; $\\frac{5\\pi}{4}$ lies in Quadrant III and violates positivity).',
      },
      {
        id: 'mt-35',
        category: 'challenger',
        topic: 'Nested Trigonometric Equations',
        statement:
          'Find the number of solutions to $\\cos(\\pi \\sin x) = 0$ in $[0, 2\\pi]$.',
        options: [
          '$2$',
          '$4$',
          '$6$',
          '$8$',
        ],
        correctIndex: 1,
        explanation:
          '$\\cos(\\pi\\sin x) = 0 \\implies \\pi\\sin x = \\left(n + \\frac{1}{2}\\right)\\pi \\implies \\sin x = n + \\frac{1}{2}$. Since $\\sin x \\in [-1, 1]$, only $\\sin x = \\frac{1}{2}$ ($2$ solutions) and $\\sin x = -\\frac{1}{2}$ ($2$ solutions) occur in $[0, 2\\pi]$, giving $4$ solutions.',
      },
      {
        id: 'mt-36',
        category: 'challenger',
        topic: 'Harmonic Addition Extrema',
        statement:
          'What is the maximum value of $y = 5\\cos\\theta + 3\\cos\\left(\\theta + \\dfrac{\\pi}{3}\\right) + 3$?',
        options: [
          '$8$',
          '$10$',
          '$11$',
          '$13$',
        ],
        correctIndex: 1,
        explanation:
          'Expanding $\\cos\\left(\\theta + \\frac{\\pi}{3}\\right) = \\frac{1}{2}\\cos\\theta - \\frac{\\sqrt{3}}{2}\\sin\\theta$ yields $y = \\frac{13}{2}\\cos\\theta - \\frac{3\\sqrt{3}}{2}\\sin\\theta + 3$. Its amplitude is $\\sqrt{\\left(\\frac{13}{2}\\right)^2 + \\left(\\frac{3\\sqrt{3}}{2}\\right)^2} = \\sqrt{\\frac{169 + 27}{4}} = \\sqrt{49} = 7$, so the maximum is $7 + 3 = 10$.',
      },
      {
        id: 'mt-37',
        category: 'challenger',
        topic: 'Graph Analysis & Local Maxima',
        statement:
          'How many local maxima does the function $f(x) = x\\sin x$ possess in the interval $[-3\\pi, 3\\pi]$?',
        options: [
          '$3$',
          '$4$',
          '$6$',
          '$5$',
        ],
        correctIndex: 1,
        explanation:
          '$f^\\prime(x) = \\sin x + x\\cos x = 0 \\implies \\tan x = -x$, with $f^{\\prime\\prime}(x) = 2\\cos x - x\\sin x$. On $(0, 3\\pi)$, $\\tan x = -x$ crosses once in $(\\pi/2, \\pi)$ (where $\\sin x > 0, \\cos x < 0 \\implies f^{\\prime\\prime} < 0$, local max), once in $(3\\pi/2, 2\\pi)$ ($\\sin x < 0, \\cos x > 0 \\implies$ local min), and once in $(5\\pi/2, 3\\pi)$ (local max). Note $x=0$ is a local minimum and $x=\\pm 3\\pi$ are not maxima ($f$ is positive just inside $(-3\\pi, 3\\pi)$). By even symmetry, there are $2 + 2 = 4$ local maxima.',
      },
      {
        id: 'mt-38',
        category: 'challenger',
        topic: 'Piecewise Graph of cos⁻¹(cos x)',
        statement:
          'Evaluate the exact expression $\\cos^{-1}(\\cos 10)$, where the angle $10$ is measured in radians.',
        options: [
          '$10$',
          '$10 - 3\\pi$',
          '$4\\pi - 10$',
          '$3\\pi - 10$',
        ],
        correctIndex: 2,
        explanation:
          'Since $3\\pi \\approx 9.42 < 10 < 4\\pi \\approx 12.57$, let $\\theta = 4\\pi - 10 \\in (0, \\pi)$. Then $\\cos\\theta = \\cos(4\\pi - 10) = \\cos 10$, and because $\\theta \\in [0, \\pi]$, $\\cos^{-1}(\\cos 10) = 4\\pi - 10$.',
      },
      {
        id: 'mt-39',
        category: 'challenger',
        topic: 'Inverse Trig Equation Roots',
        statement:
          'How many real roots satisfy the equation $\\tan^{-1}(x - 1) + \\tan^{-1}(x) + \\tan^{-1}(x + 1) = \\tan^{-1}(3x)$?',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$3$',
        ],
        correctIndex: 3,
        explanation:
          'Rearranging $\\tan^{-1}(x-1)+\\tan^{-1}(x+1) = \\tan^{-1}(3x)-\\tan^{-1}(x)$ and checking branches for $|x| < 1$: $\\tan\\text{LHS} = \\frac{2x}{2-x^2}$ and $\\tan\\text{RHS} = \\frac{2x}{1+3x^2}$. Equating gives $x = 0$ or $2 - x^2 = 1 + 3x^2 \\implies x = \\pm\\frac{1}{2}$. Direct substitution verifies $0, \\pm\\frac{1}{2}$ lie inside the principal range $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, whereas $|x| \\ge 1$ fails sign/range bounds. Thus there are $3$ real roots.',
      },
      {
        id: 'mt-40',
        category: 'challenger',
        topic: 'Graphical Intersection Root Counting',
        statement:
          'How many real roots does the equation $\\sin x = \\dfrac{x}{10}$ have across all $x \\in \\mathbb{R}$?',
        options: [
          '$3$',
          '$5$',
          '$7$',
          '$9$',
        ],
        correctIndex: 2,
        explanation:
          'Real roots satisfy $|x| \\le 10$ since $|\\sin x| \\le 1$. On $(0, 10]$ ($\\approx (0, 3.18\\pi]$), the line $y = x/10$ rises from $0$ to $1$ at $x=10$, intersecting the positive arches of $\\sin x$ once near $\\pi$ (at $\\pi$ line is $\\approx 0.31$), once near $2\\pi$ and before $2.5\\pi$ (at $5\\pi/2 \\approx 7.85$, $\\sin = 1 > 0.785$), and once before $3\\pi \\approx 9.42$ (at $3\\pi$, $y=0.942 > 0 = \\sin 3\\pi$). That gives $3$ positive roots, $x = 0$, and $3$ negative roots by odd symmetry, totaling $7$.',
      },
    ],
  },

  'math-vectors': {
    chapterLabel: 'Chapter 05',
    title: 'Vectors — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (25 IAT-Level, 5 Official IAT PYQs, 10 Challengers) covering direction cosines, position vectors, section formulas, collinearity, projections, dot and cross products, and triple products.',
    storageKey: 'imp_q_math_vectors_v2',
    questions: [
      {
        id: 'mv-1',
        category: 'iat_level',
        topic: 'Section Formula & Position Vectors',
        statement:
          'Let $A$ and $B$ be points with position vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$ and $\\vec{b} = -\\hat{i} + 2\\hat{j} + 6\\hat{k}$. If $P$ divides $AB$ internally in the ratio $1:2$ and $Q$ divides $AB$ externally in the ratio $2:1$, then the distance $PQ$ is:',
        options: ['$3\\sqrt{3}$', '$4\\sqrt{3}$', '$5\\sqrt{3}$', '$6\\sqrt{3}$'],
        correctIndex: 2,
        explanation:
          '$\\vec{p} = \\frac{\\vec{b} + 2\\vec{a}}{3} = \\hat{i} + 4\\hat{k}$ and $\\vec{q} = 2\\vec{b} - \\vec{a} = -4\\hat{i} + 5\\hat{j} + 9\\hat{k}$. Thus $\\overrightarrow{PQ} = -5\\hat{i} + 5\\hat{j} + 5\\hat{k}$, so $|\\overrightarrow{PQ}| = 5\\sqrt{3}$.',
      },
      {
        id: 'mv-2',
        category: 'iat_level',
        topic: 'Dot Product & Unit Vectors',
        statement:
          'If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors satisfying $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, then $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ and the angle between $\\vec{a}$ and $\\vec{b}$ are respectively:',
        options: [
          '$-\\dfrac{3}{2},\\ \\dfrac{2\\pi}{3}$',
          '$-\\dfrac{3}{2},\\ \\dfrac{\\pi}{3}$',
          '$\\dfrac{3}{2},\\ \\dfrac{2\\pi}{3}$',
          '$-3,\\ \\dfrac{\\pi}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Squaring $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ gives $3 + 2\\sum \\vec{a}\\cdot\\vec{b} = 0 \\implies \\sum \\vec{a}\\cdot\\vec{b} = -\\frac{3}{2}$. Also $|\\vec{a}+\\vec{b}|^2 = |-\\vec{c}|^2 = 1 \\implies 1 + 1 + 2\\cos\\theta = 1 \\implies \\theta = \\frac{2\\pi}{3}$.',
      },
      {
        id: 'mv-3',
        category: 'iat_level',
        topic: 'Projection of a Vector',
        statement:
          'Let $\\vec{a} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 6\\hat{k}$. The vector projection of $\\vec{b}$ onto $\\vec{a}$ is:',
        options: [
          '$\\dfrac{11}{3}(\\hat{i} + 2\\hat{j} + 2\\hat{k})$',
          '$\\dfrac{11}{9}(\\hat{i} + 2\\hat{j} + 2\\hat{k})$',
          '$\\dfrac{11}{49}(3\\hat{i} - 2\\hat{j} + 6\\hat{k})$',
          '$\\dfrac{11}{7}(\\hat{i} + 2\\hat{j} + 2\\hat{k})$',
        ],
        correctIndex: 1,
        keyFormula: '$\\operatorname{proj}_{\\vec{a}}\\vec{b} = \\frac{\\vec{b}\\cdot\\vec{a}}{|\\vec{a}|^2}\\vec{a}$',
        explanation:
          '$\\vec{b}\\cdot\\vec{a} = 3 - 4 + 12 = 11$ and $|\\vec{a}|^2 = 1 + 4 + 4 = 9$, so the vector projection is $\\frac{11}{9}(\\hat{i} + 2\\hat{j} + 2\\hat{k})$.',
      },
      {
        id: 'mv-4',
        category: 'iat_level',
        topic: 'Cross Product & Triangle Area',
        statement:
          'Let $\\vec{a} = 2\\hat{i} + \\hat{j} - \\hat{k}$ and $\\vec{b} = \\hat{i} - \\hat{j} + \\hat{k}$. The area of the triangle with adjacent sides $\\vec{a}$ and $\\vec{b}$, and a unit vector perpendicular to both $\\vec{a}$ and $\\vec{b}$, are respectively:',
        options: [
          '$\\dfrac{3\\sqrt{2}}{2},\\ \\dfrac{\\hat{j} + \\hat{k}}{\\sqrt{2}}$',
          '$3\\sqrt{2},\\ \\dfrac{\\hat{j} + \\hat{k}}{\\sqrt{2}}$',
          '$\\dfrac{3\\sqrt{2}}{2},\\ \\dfrac{\\hat{j} - \\hat{k}}{\\sqrt{2}}$',
          '$\\dfrac{3}{2},\\ \\dfrac{\\hat{i} + \\hat{j}}{\\sqrt{2}}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\vec{a} \\times \\vec{b} = -3\\hat{j} - 3\\hat{k}$ with $|\\vec{a} \\times \\vec{b}| = 3\\sqrt{2}$. Triangle area is $\\frac{1}{2}|\\vec{a}\\times\\vec{b}| = \\frac{3\\sqrt{2}}{2}$, and a unit normal is $\\pm\\frac{\\hat{j} + \\hat{k}}{\\sqrt{2}}$.',
      },
      {
        id: 'mv-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Coplanarity & Scalar Triple Product',
        statement:
          'Consider the vectors $\\vec{a} = \\hat{i} + x\\hat{j} + 2\\hat{k}$, $\\vec{b} = \\hat{i} + 2\\hat{j} + x\\hat{k}$, and $\\vec{c} = 2\\hat{i} + \\hat{j} + 3\\hat{k}$. The values of $x$ for which there is at least one nonzero vector perpendicular to $\\vec{a}, \\vec{b}, \\vec{c}$ are:',
        options: ['$0, 2$', '$-2, 2$', '$7/2, 0$', '$4, -2$'],
        correctIndex: 0,
        explanation:
          'A nonzero vector orthogonal to all three vectors exists iff they are coplanar: $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 1(6 - x) - x(3 - 2x) + 2(1 - 4) = 2x^2 - 4x = 0 \\implies x = 0, 2$.',
      },
      {
        id: 'mv-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Direction Cosines Identity',
        statement:
          'Let $L$ be a straight line passing through the origin making angles $\\alpha, \\beta, \\gamma$ with the positive $X, Y, Z$-axes, respectively. What is the value of $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma$?',
        options: ['$1$', '$0$', '$-1$', '$-2$'],
        correctIndex: 2,
        keyFormula: '$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$',
        explanation:
          'Using $\\cos 2\\theta = 2\\cos^2\\theta - 1$, $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = 2(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) - 3 = 2(1) - 3 = -1$.',
      },
      {
        id: 'mv-7',
        category: 'challenger',
        topic: 'Orthogonal Cross-Product Geometry',
        statement:
          'Let $\\vec{a}$ and $\\vec{b}$ be two vectors with $|\\vec{a}| = 3$, $|\\vec{b}| = 4$, and angle $\\dfrac{\\pi}{3}$ between them. If $\\vec{c} = \\vec{a} + \\lambda\\vec{b}$ is perpendicular to $\\vec{a} - \\vec{b}$, and $\\vec{d}$ is a vector of magnitude $5$ perpendicular to both $\\vec{a}$ and $\\vec{b}$, then $|\\vec{c} \\times \\vec{d}|^2$ equals:',
        options: ['$225$', '$325$', '$351$', '$375$'],
        correctIndex: 2,
        explanation:
          '$\\vec{a}\\cdot\\vec{b} = 6$. From $(\\vec{a}+\\lambda\\vec{b})\\cdot(\\vec{a}-\\vec{b}) = 0$, $9 + 6(\\lambda-1) - 16\\lambda = 0 \\implies \\lambda = \\frac{3}{10}$. Then $|\\vec{c}|^2 = 9 + 2(\\frac{3}{10})(6) + \\frac{9}{100}(16) = \\frac{351}{25}$. Since $\\vec{d} \\perp \\vec{c}$, $|\\vec{c}\\times\\vec{d}|^2 = |\\vec{c}|^2|\\vec{d}|^2 = \\frac{351}{25}\\cdot 25 = 351$.',
      },
      {
        id: 'mv-8',
        category: 'challenger',
        topic: 'Vector Projections & Norm Identity',
        statement:
          'Let $\\vec{a}, \\vec{b}, \\vec{c}$ be vectors with $|\\vec{a}| = 1$, $|\\vec{b}| = 2$, $|\\vec{c}| = 3$. If the projection of $\\vec{b}$ along $\\vec{a}$ equals the projection of $\\vec{c}$ along $\\vec{a}$, and $\\vec{b} \\perp \\vec{c}$, then $|3\\vec{a} - 2\\vec{b} + 2\\vec{c}|$ equals:',
        options: ['$\\sqrt{53}$', '$\\sqrt{61}$', '$7$', '$\\sqrt{65}$'],
        correctIndex: 1,
        explanation:
          'Equal projections onto $\\vec{a}$ give $\\vec{a}\\cdot\\vec{b} = \\vec{a}\\cdot\\vec{c} = k$, and $\\vec{b}\\cdot\\vec{c} = 0$. Expanding $|3\\vec{a} - 2\\vec{b} + 2\\vec{c}|^2 = 9(1) + 4(4) + 4(9) - 12k + 12k - 0 = 61$, so the norm is $\\sqrt{61}$.',
      },
      {
        id: 'mv-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Vector Line Intersection',
        statement:
          'Let $\\ell_0$ be the line defined by the vector equation $(\\hat{i} + 2\\hat{j} + 3\\hat{k}) + \\lambda(\\hat{i} + \\hat{j} + \\hat{k})$. Which of the following vector equations defines a line intersecting $\\ell_0$?',
        options: [
          '$2\\hat{i} + 3\\hat{j} + \\mu(\\hat{i} - \\hat{j})$',
          '$3\\hat{i} - 2\\hat{j} + \\hat{k} + \\mu(-\\hat{i} + \\hat{j})$',
          '$\\hat{i} + 3\\hat{j} + 5\\hat{k} + \\mu(2\\hat{i} + 3\\hat{j} + 4\\hat{k})$',
          '$-\\hat{i} - 2\\hat{j} - 3\\hat{k} + \\mu(-\\hat{i} - \\hat{j} - \\hat{k})$',
        ],
        correctIndex: 2,
        explanation:
          'Equating components of $\\ell_0$ and Option C gives $1 + \\lambda = 1 + 2\\mu \\implies \\lambda = 2\\mu$, $2 + \\lambda = 3 + 3\\mu \\implies \\mu = -1, \\lambda = -2$, and checking $z$: $3 + (-2) = 1 = 5 + 4(-1)$. All three coordinate equations hold simultaneously, so the lines intersect at $(-1, 0, 1)$.',
      },
      {
        id: 'mv-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Vector Geometry in Parallelograms',
        statement:
          'Consider a parallelogram $ABCD$ whose diagonal $AC$ has length $a$. Points $E$ on side $AB$ and $F$ on side $CD$ satisfy $\\dfrac{AE}{AB} = \\dfrac{CF}{CD} = \\dfrac{1}{n}$ for some positive integer $n$. If segments $DE$ and $BF$ intersect diagonal $AC$ at $X$ and $Y$ respectively, what is the length $XY$?',
        options: [
          '$\\dfrac{na}{n + 1}$',
          '$\\dfrac{(n - 1)a}{n + 1}$',
          '$\\dfrac{(n - 1)a}{n}$',
          '$\\dfrac{a}{n}$',
        ],
        correctIndex: 1,
        explanation:
          'Take $A$ as origin with $\\vec{AB} = \\vec{u}$ and $\\vec{AD} = \\vec{v}$, so $\\vec{AC} = \\vec{u} + \\vec{v}$ and $\\vec{AE} = \\frac{1}{n}\\vec{u}$. Since $X$ lies on $AC$ ($\\vec{AX} = t(\\vec{u}+\\vec{v})$) and on $DE$ ($\\vec{AX} = (1-s)\\vec{v} + s\\frac{\\vec{u}}{n}$), equating independent coefficients gives $t = \\frac{s}{n} = 1 - s \\implies s = \\frac{n}{n+1}, t = \\frac{1}{n+1}$. By symmetry, $Y$ is $\\frac{1}{n+1}$ from $C$, i.e., $\\vec{AY} = \\frac{n}{n+1}\\vec{AC}$. Hence $XY = \\left(\\frac{n}{n+1} - \\frac{1}{n+1}\\right)a = \\frac{n-1}{n+1}a$.',
      },
      {
        id: 'mv-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Set of Unit Vectors',
        statement:
          'Let $S$ be the set of all unit vectors in the $XY$-plane. How many elements does $S$ contain?',
        options: [
          'Infinitely many elements',
          '$2$ elements',
          '$4$ elements',
          '$8$ elements',
        ],
        correctIndex: 0,
        explanation:
          'Every vector $\\cos\\theta\\,\\hat{i} + \\sin\\theta\\,\\hat{j}$ for $\\theta \\in [0, 2\\pi)$ has magnitude $1$ in the $XY$-plane, so $S$ contains infinitely many vectors.',
      },
      {
        id: 'mv-12',
        category: 'iat_level',
        topic: 'Unit Vectors & Scalar Multiplication',
        statement:
          'If $\\vec{a}$ is a non-zero vector of magnitude $a$ and $\\lambda$ is a non-zero scalar, then $\\lambda\\vec{a}$ is a unit vector if and only if:',
        options: [
          '$\\lambda = 1$',
          '$\\lambda = -1$',
          '$a = |\\lambda|$',
          '$a = \\dfrac{1}{|\\lambda|}$',
        ],
        correctIndex: 3,
        explanation:
          '$|\\lambda\\vec{a}| = 1 \\iff |\\lambda||\\vec{a}| = 1 \\iff |\\lambda|a = 1 \\iff a = \\frac{1}{|\\lambda|}$.',
      },
      {
        id: 'mv-13',
        category: 'iat_level',
        topic: 'Orthogonality & Vector Addition',
        statement:
          'Which of the following conditions guarantees that two non-zero vectors $\\vec{a}$ and $\\vec{b}$ are perpendicular?',
        options: [
          '$|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$',
          '$\\vec{a} \\times \\vec{b} = \\vec{0}$',
          '$\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|$',
          '$|\\vec{a} + \\vec{b}| = |\\vec{a}| + |\\vec{b}|$',
        ],
        correctIndex: 0,
        explanation:
          'Squaring $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$ gives $|\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2 + |\\vec{b}|^2 - 2\\vec{a}\\cdot\\vec{b} \\implies 4\\vec{a}\\cdot\\vec{b} = 0 \\implies \\vec{a} \\perp \\vec{b}$.',
      },
      {
        id: 'mv-14',
        category: 'iat_level',
        topic: 'Direction Angles Identity',
        statement:
          'If $\\alpha, \\beta, \\gamma$ are the direction angles made by a non-zero vector with the positive $X, Y, Z$-axes, what is the value of $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$?',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$3$',
        ],
        correctIndex: 2,
        explanation:
          'Using $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$, we obtain $\\sum (1 - \\cos^2\\alpha) = 3 - 1 = 2$.',
      },
      {
        id: 'mv-15',
        category: 'iat_level',
        topic: 'Direction Cosines & Ratios',
        statement:
          'What are the direction cosines of the vector $\\vec{v} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$?',
        options: [
          '$\\left(\\dfrac{2}{7}, -\\dfrac{3}{7}, \\dfrac{6}{7}\\right)$',
          '$\\left(\\dfrac{2}{11}, -\\dfrac{3}{11}, \\dfrac{6}{11}\\right)$',
          '$(2, -3, 6)$',
          '$\\left(\\dfrac{1}{7}, -\\dfrac{1}{7}, \\dfrac{1}{7}\\right)$',
        ],
        correctIndex: 0,
        keyFormula: 'Direction cosines of $(x,y,z)$: $\\left(\\frac{x}{r}, \\frac{y}{r}, \\frac{z}{r}\\right)$ with $r = \\sqrt{x^2+y^2+z^2}$',
        explanation:
          'The magnitude is $|\\vec{v}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = 7$. Dividing the components $(2, -3, 6)$ by $7$ gives direction cosines $\\left(\\frac{2}{7}, -\\frac{3}{7}, \\frac{6}{7}\\right)$.',
      },
      {
        id: 'mv-16',
        category: 'iat_level',
        topic: 'Scalar Projection on a Vector',
        statement:
          'Find the scalar projection of $\\vec{a} = 2\\hat{i} + 3\\hat{j} + 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + \\hat{k}$.',
        options: [
          '$\\dfrac{10}{\\sqrt{6}}$',
          '$\\dfrac{10}{\\sqrt{17}}$',
          '$\\dfrac{5}{\\sqrt{6}}$',
          '$\\dfrac{8}{\\sqrt{6}}$',
        ],
        correctIndex: 0,
        explanation:
          'Scalar projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{2(1) + 3(2) + 2(1)}{\\sqrt{1^2 + 2^2 + 1^2}} = \\frac{10}{\\sqrt{6}}$.',
      },
      {
        id: 'mv-17',
        category: 'iat_level',
        topic: 'Orthogonal Vector Component',
        statement:
          'Let $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = 3\\hat{i} + 4\\hat{j}$. Express $\\vec{b} = \\vec{b}_\\parallel + \\vec{b}_\\perp$ as the sum of a vector parallel to $\\vec{a}$ and a vector perpendicular to $\\vec{a}$. Then $\\vec{b}_\\perp$ equals:',
        options: [
          '$-\\dfrac{1}{2}\\hat{i} + \\dfrac{1}{2}\\hat{j}$',
          '$\\dfrac{7}{2}\\hat{i} + \\dfrac{7}{2}\\hat{j}$',
          '$\\dfrac{1}{2}\\hat{i} - \\dfrac{1}{2}\\hat{j}$',
          '$-\\hat{i} + \\hat{j}$',
        ],
        correctIndex: 0,
        explanation:
          'The projection along $\\vec{a}$ is $\\vec{b}_\\parallel = \\frac{\\vec{b}\\cdot\\vec{a}}{|\\vec{a}|^2}\\vec{a} = \\frac{3+4}{2}(\\hat{i}+\\hat{j}) = \\frac{7}{2}\\hat{i} + \\frac{7}{2}\\hat{j}$. Subtracting from $\\vec{b}$ yields $\\vec{b}_\\perp = \\left(3 - \\frac{7}{2}\\right)\\hat{i} + \\left(4 - \\frac{7}{2}\\right)\\hat{j} = -\\frac{1}{2}\\hat{i} + \\frac{1}{2}\\hat{j}$.',
      },
      {
        id: 'mv-18',
        category: 'iat_level',
        topic: 'Internal Section Formula',
        statement:
          'If points $A$ and $B$ have position vectors $\\vec{a}$ and $\\vec{b}$ respectively, what is the position vector of point $P$ dividing segment $AB$ internally in the ratio $2 : 3$?',
        options: [
          '$\\dfrac{2\\vec{a} + 3\\vec{b}}{5}$',
          '$\\dfrac{3\\vec{a} + 2\\vec{b}}{5}$',
          '$3\\vec{a} - 2\\vec{b}$',
          '$2\\vec{b} - 3\\vec{a}$',
        ],
        correctIndex: 1,
        keyFormula: 'Internal ratio $m : n \\implies \\vec{p} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}$',
        explanation:
          'Applying the internal section formula with $m = 2, n = 3$ gives $\\vec{p} = \\frac{2\\vec{b} + 3\\vec{a}}{2 + 3} = \\frac{3\\vec{a} + 2\\vec{b}}{5}$.',
      },
      {
        id: 'mv-19',
        category: 'iat_level',
        topic: 'External Division & Position Vectors',
        statement:
          'Let $A$ and $B$ have position vectors $\\vec{a} = \\hat{i} - \\hat{j} + 2\\hat{k}$ and $\\vec{b} = 3\\hat{i} + \\hat{j}$. If point $P$ divides segment $AB$ externally in the ratio $3 : 2$, what is $|\\overrightarrow{OP}|$?',
        options: [
          '$3\\sqrt{10}$',
          '$2\\sqrt{19}$',
          '$\\sqrt{82}$',
          '$10$',
        ],
        correctIndex: 0,
        explanation:
          'By the external section formula with ratio $3:2$, $\\overrightarrow{OP} = \\frac{3\\vec{b} - 2\\vec{a}}{3 - 2} = 3(3\\hat{i}+\\hat{j}) - 2(\\hat{i}-\\hat{j}+2\\hat{k}) = 7\\hat{i} + 5\\hat{j} - 4\\hat{k}$. Thus $|\\overrightarrow{OP}| = \\sqrt{7^2 + 5^2 + (-4)^2} = \\sqrt{90} = 3\\sqrt{10}$.',
      },
      {
        id: 'mv-20',
        category: 'iat_level',
        topic: 'Centroid & Median Vectors',
        statement:
          'A triangle $ABC$ has vertices with position vectors $\\vec{a} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$, $\\vec{b} = 3\\hat{i} + 4\\hat{j} + \\hat{k}$, and $\\vec{c} = 5\\hat{i} + 2\\hat{j} + 7\\hat{k}$. Find the length of the median from vertex $A$ to side $BC$.',
        options: [
          '$\\sqrt{11}$',
          '$\\sqrt{13}$',
          '$\\sqrt{7}$',
          '$3$',
        ],
        correctIndex: 0,
        explanation:
          'The midpoint $M$ of $BC$ has position vector $\\vec{m} = \\frac{\\vec{b}+\\vec{c}}{2} = 4\\hat{i} + 3\\hat{j} + 4\\hat{k}$. Thus $\\overrightarrow{AM} = \\vec{m} - \\vec{a} = 3\\hat{i} + \\hat{j} + \\hat{k}$, giving length $|\\overrightarrow{AM}| = \\sqrt{3^2 + 1^2 + 1^2} = \\sqrt{11}$.',
      },
      {
        id: 'mv-21',
        category: 'iat_level',
        topic: 'Collinearity via Position Vectors',
        statement:
          'Three points have position vectors $\\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k}$, $\\vec{b} = 2\\hat{i} + 3\\hat{j} - 4\\hat{k}$, and $\\vec{c} = -7\\hat{j} + \\lambda\\hat{k}$. If the three points are collinear, find $\\lambda$.',
        options: [
          '$10$',
          '$-10$',
          '$7$',
          '$-7$',
        ],
        correctIndex: 0,
        explanation:
          '$\\overrightarrow{AB} = \\vec{b} - \\vec{a} = \\hat{i} + 5\\hat{j} - 7\\hat{k}$ and $\\overrightarrow{AC} = \\vec{c} - \\vec{a} = -\\hat{i} - 5\\hat{j} + (\\lambda - 3)\\hat{k}$. Collinearity requires $\\overrightarrow{AC} = k\\,\\overrightarrow{AB}$; matching the $\\hat{i}$ and $\\hat{j}$ components gives $k = -1$, so $\\lambda - 3 = (-1)(-7) = 7 \\implies \\lambda = 10$.',
      },
      {
        id: 'mv-22',
        category: 'iat_level',
        topic: 'Parallelogram Area via Cross Product',
        statement:
          'Find the area of the parallelogram whose adjacent sides are $\\vec{a} = \\hat{i} - \\hat{j} + 3\\hat{k}$ and $\\vec{b} = 2\\hat{i} - 7\\hat{j} + \\hat{k}$.',
        options: [
          '$15$',
          '$15\\sqrt{2}$',
          '$10\\sqrt{2}$',
          '$5\\sqrt{6}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\vec{a} \\times \\vec{b} = (-1+21)\\hat{i} - (1-6)\\hat{j} + (-7+2)\\hat{k} = 20\\hat{i} + 5\\hat{j} - 5\\hat{k}$. Area $= |\\vec{a}\\times\\vec{b}| = \\sqrt{400 + 25 + 25} = \\sqrt{450} = 15\\sqrt{2}$.',
      },
      {
        id: 'mv-23',
        category: 'iat_level',
        topic: 'Orthogonal Sum Norm',
        statement:
          'Let $\\vec{a}, \\vec{b}, \\vec{c}$ be vectors of magnitudes $3, 4, 5$ respectively, such that each vector is perpendicular to the sum of the other two. Find $|\\vec{a} + \\vec{b} + \\vec{c}|$.',
        options: [
          '$5\\sqrt{2}$',
          '$12$',
          '$10\\sqrt{2}$',
          '$60$',
        ],
        correctIndex: 0,
        explanation:
          'Summing $\\vec{a}\\cdot(\\vec{b}+\\vec{c}) = 0$, $\\vec{b}\\cdot(\\vec{c}+\\vec{a}) = 0$, and $\\vec{c}\\cdot(\\vec{a}+\\vec{b}) = 0$ yields $2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$. Therefore $|\\vec{a}+\\vec{b}+\\vec{c}|^2 = 3^2 + 4^2 + 5^2 + 0 = 50 \\implies |\\vec{a}+\\vec{b}+\\vec{c}| = 5\\sqrt{2}$.',
      },
      {
        id: 'mv-24',
        category: 'iat_level',
        topic: 'Difference of Two Unit Vectors',
        statement:
          'If $\\hat{a}$ and $\\hat{b}$ are unit vectors inclined at an angle $\\theta$, then $|\\hat{a} - \\hat{b}|$ equals:',
        options: [
          '$\\cos\\left(\\dfrac{\\theta}{2}\\right)$',
          '$2\\cos\\left(\\dfrac{\\theta}{2}\\right)$',
          '$\\sin\\left(\\dfrac{\\theta}{2}\\right)$',
          '$2\\sin\\left(\\dfrac{\\theta}{2}\\right)$',
        ],
        correctIndex: 3,
        keyFormula: '$|\\hat{a} - \\hat{b}| = 2\\sin\\frac{\\theta}{2}$; $|\\hat{a} + \\hat{b}| = 2\\cos\\frac{\\theta}{2}$',
        explanation:
          '$|\\hat{a}-\\hat{b}|^2 = 1 + 1 - 2\\cos\\theta = 2(1 - \\cos\\theta) = 4\\sin^2(\\theta/2)$. Since $\\theta \\in [0, \\pi]$, $\\sin(\\theta/2) \\ge 0$, so $|\\hat{a}-\\hat{b}| = 2\\sin(\\theta/2)$.',
      },
      {
        id: 'mv-25',
        category: 'iat_level',
        topic: 'Coplanarity via Scalar Triple Product',
        statement:
          'The three vectors $\\vec{a} = \\hat{i} - \\hat{j} + \\hat{k}$, $\\vec{b} = 3\\hat{i} + \\hat{j} + 2\\hat{k}$, and $\\vec{c} = \\hat{i} + \\lambda\\hat{j} - 3\\hat{k}$ are coplanar. Find $\\lambda$.',
        options: [
          '$2$',
          '$4$',
          '$-4$',
          '$15$',
        ],
        correctIndex: 3,
        explanation:
          'Coplanarity means $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 0$: $1(-3 - 2\\lambda) - (-1)(-9 - 2) + 1(3\\lambda - 1) = \\lambda - 15 = 0 \\implies \\lambda = 15$.',
      },
      {
        id: 'mv-26',
        category: 'iat_level',
        topic: 'Cube Diagonals Angle',
        statement:
          'What is the acute angle between any two main (space) diagonals of a cube?',
        options: [
          '$\\cos^{-1}\\left(\\dfrac{1}{2}\\right)$',
          '$\\cos^{-1}\\left(\\dfrac{1}{\\sqrt{3}}\\right)$',
          '$\\cos^{-1}\\left(\\dfrac{1}{3}\\right)$',
          '$90^\\circ$',
        ],
        correctIndex: 2,
        explanation:
          'Two main diagonals of a unit cube follow $\\vec{d}_1 = (1, 1, 1)$ and $\\vec{d}_2 = (-1, 1, 1)$. Then $\\cos\\theta = \\frac{|\\vec{d}_1\\cdot\\vec{d}_2|}{|\\vec{d}_1||\\vec{d}_2|} = \\frac{|-1 + 1 + 1|}{\\sqrt{3}\\sqrt{3}} = \\frac{1}{3}$, so $\\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$.',
      },
      {
        id: 'mv-27',
        category: 'iat_level',
        topic: 'Dot of Two Cross Products',
        statement:
          'Which scalar expression is identically equal to $(\\vec{a} \\times \\vec{b}) \\cdot (\\vec{c} \\times \\vec{d})$?',
        options: [
          '$(\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) + (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$',
          '$(\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$',
          '$(\\vec{a}\\cdot\\vec{b})(\\vec{c}\\cdot\\vec{d})$',
          '$0$',
        ],
        correctIndex: 1,
        keyFormula: '$(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = \\begin{vmatrix}\\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d}\\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d}\\end{vmatrix}$',
        explanation:
          'Expanding via cyclic triple product $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = \\vec{a}\\cdot(\\vec{b}\\times(\\vec{c}\\times\\vec{d})) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$.',
      },
      {
        id: 'mv-28',
        category: 'iat_level',
        topic: 'Cyclic Symmetry of Scalar Triple Product',
        statement:
          'If $\\vec{a}, \\vec{b}, \\vec{c}$ are non-coplanar vectors, evaluate $\\dfrac{\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})}{(\\vec{c}\\times\\vec{a})\\cdot\\vec{b}} + \\dfrac{\\vec{b}\\cdot(\\vec{c}\\times\\vec{a})}{(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}}$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$-1$',
        ],
        correctIndex: 2,
        explanation:
          'By cyclic invariance of the scalar triple product, every numerator and denominator equals $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] \\neq 0$, so the sum is $1 + 1 = 2$.',
      },
      {
        id: 'mv-29',
        category: 'iat_level',
        topic: 'Volume of Tetrahedron',
        statement:
          'Find the volume of the tetrahedron bounded by the coordinate planes $x = 0$, $y = 0$, $z = 0$, and the plane $x + y + z = 1$.',
        options: [
          '$\\dfrac{1}{6}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{2}$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'The edge vectors from the origin to the axis intercepts are $\\hat{i}, \\hat{j}, \\hat{k}$. Hence $V = \\frac{1}{6}|[\\hat{i}\\ \\hat{j}\\ \\hat{k}]| = \\frac{1}{6}$.',
      },
      {
        id: 'mv-30',
        category: 'iat_level',
        topic: 'Internal Angle Bisector Vector',
        statement:
          'Which unit vector lies along the internal angle bisector of $\\vec{a} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$ and $\\vec{b} = 3\\hat{i} + 4\\hat{j}$?',
        options: [
          '$\\dfrac{4\\hat{i} + 6\\hat{j} + 2\\hat{k}}{\\sqrt{56}}$',
          '$\\dfrac{5\\hat{i} + 11\\hat{j} + 7\\hat{k}}{\\sqrt{195}}$',
          '$\\dfrac{7\\hat{i} + 11\\hat{j} + 5\\hat{k}}{\\sqrt{195}}$',
          '$\\dfrac{8\\hat{i} + 10\\hat{j} + 6\\hat{k}}{\\sqrt{200}}$',
        ],
        correctIndex: 2,
        keyFormula: 'Internal angle bisector direction: $\\hat{a} + \\hat{b}$',
        explanation:
          'Unit vectors are $\\hat{a} = \\frac{\\hat{i}+2\\hat{j}+2\\hat{k}}{3}$ and $\\hat{b} = \\frac{3\\hat{i}+4\\hat{j}}{5}$. Their sum is $\\hat{a}+\\hat{b} = \\frac{5(\\hat{i}+2\\hat{j}+2\\hat{k}) + 3(3\\hat{i}+4\\hat{j})}{15} = \\frac{14\\hat{i}+22\\hat{j}+10\\hat{k}}{15}$, which is parallel to $7\\hat{i}+11\\hat{j}+5\\hat{k}$. Dividing by $\\sqrt{7^2+11^2+5^2} = \\sqrt{195}$ gives the unit bisector vector.',
      },
      {
        id: 'mv-31',
        category: 'iat_level',
        topic: 'Lagrange Vector Identity',
        statement:
          'If two vectors $\\vec{a}$ and $\\vec{b}$ satisfy $|\\vec{a}\\times\\vec{b}|^2 + |\\vec{a}\\cdot\\vec{b}|^2 = 144$ and $|\\vec{a}| = 4$, what is $|\\vec{b}|$?',
        options: [
          '$3$',
          '$4$',
          '$6$',
          '$9$',
        ],
        correctIndex: 0,
        keyFormula: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$',
        explanation:
          'By Lagrange’s identity, $|\\vec{a}|^2|\\vec{b}|^2 = 144 \\implies 16|\\vec{b}|^2 = 144 \\implies |\\vec{b}|^2 = 9 \\implies |\\vec{b}| = 3$.',
      },
      {
        id: 'mv-32',
        category: 'iat_level',
        topic: 'Triangle Area from Vertices',
        statement:
          'Find the area of $\\triangle ABC$ with vertices $A(1, 1, 1)$, $B(1, 2, 3)$, and $C(2, 3, 1)$.',
        options: [
          '$\\dfrac{\\sqrt{21}}{2}$',
          '$\\sqrt{21}$',
          '$\\dfrac{\\sqrt{19}}{2}$',
          '$\\dfrac{7}{2}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\overrightarrow{AB} = \\hat{j} + 2\\hat{k}$ and $\\overrightarrow{AC} = \\hat{i} + 2\\hat{j}$. Their cross product is $\\overrightarrow{AB}\\times\\overrightarrow{AC} = -4\\hat{i} + 2\\hat{j} - \\hat{k}$ with magnitude $\\sqrt{16 + 4 + 1} = \\sqrt{21}$, so the triangle area is $\\frac{\\sqrt{21}}{2}$.',
      },
      {
        id: 'mv-33',
        category: 'challenger',
        topic: 'Coupled Cross & Dot Conditions',
        statement:
          'Let $\\vec{a} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\vec{b} = \\hat{i} + \\hat{j}$. Let $\\vec{c}$ be a vector such that $|\\vec{c} - \\vec{a}| = 3$, $|(\\vec{a} \\times \\vec{b}) \\times \\vec{c}| = 3$, and the angle between $\\vec{c}$ and $\\vec{a} \\times \\vec{b}$ is $30^\\circ$. Find $\\vec{a}\\cdot\\vec{c}$.',
        options: [
          '$2$',
          '$5$',
          '$8$',
          '$11$',
        ],
        correctIndex: 0,
        explanation:
          '$\\vec{a}\\times\\vec{b} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$, so $|\\vec{a}\\times\\vec{b}| = 3$. Then $|(\\vec{a}\\times\\vec{b})\\times\\vec{c}| = 3|\\vec{c}|\\sin 30^\\circ = \\frac{3}{2}|\\vec{c}| = 3 \\implies |\\vec{c}| = 2$. Squaring $|\\vec{c}-\\vec{a}| = 3$ gives $|\\vec{c}|^2 + |\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{c} = 9 \\implies 4 + 9 - 2\\vec{a}\\cdot\\vec{c} = 9 \\implies \\vec{a}\\cdot\\vec{c} = 2$.',
      },
      {
        id: 'mv-34',
        category: 'challenger',
        topic: 'Normal Unit Vector Projection',
        statement:
          'Let $\\vec{u} = \\hat{i} + \\hat{j}$, $\\vec{v} = \\hat{i} - \\hat{j}$, and $\\vec{w} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$. If $\\hat{n}$ is a unit vector satisfying $\\vec{u}\\cdot\\hat{n} = 0$ and $\\vec{v}\\cdot\\hat{n} = 0$, find $|\\vec{w}\\cdot\\hat{n}|$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$3$',
        ],
        correctIndex: 3,
        explanation:
          'Since $\\hat{n}$ is orthogonal to both $\\vec{u}$ and $\\vec{v}$, $\\hat{n}$ is parallel to $\\vec{u}\\times\\vec{v} = -2\\hat{k}$, forcing $\\hat{n} = \\pm\\hat{k}$. Thus $|\\vec{w}\\cdot\\hat{n}| = |3| = 3$.',
      },
      {
        id: 'mv-35',
        category: 'challenger',
        topic: 'Vector Triple Product Equation',
        statement:
          'If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors with $\\vec{b}, \\vec{c}$ non-collinear satisfying $\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = \\dfrac{1}{2}\\vec{b}$, what is the angle between $\\vec{a}$ and $\\vec{c}$?',
        options: [
          '$30^\\circ$',
          '$45^\\circ$',
          '$60^\\circ$',
          '$90^\\circ$',
        ],
        correctIndex: 2,
        keyFormula: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
        explanation:
          'Expanding $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = \\frac{1}{2}\\vec{b}$ and equating coefficients of the linearly independent vectors $\\vec{b}, \\vec{c}$ gives $\\vec{a}\\cdot\\vec{c} = \\frac{1}{2}$ and $\\vec{a}\\cdot\\vec{b} = 0$. Since $|\\vec{a}|=|\\vec{c}|=1$, $\\cos\\theta = \\frac{1}{2} \\implies \\theta = 60^\\circ$.',
      },
      {
        id: 'mv-36',
        category: 'challenger',
        topic: 'Reciprocal Basis Linear System',
        statement:
          'Given three non-coplanar vectors $\\vec{a}, \\vec{b}, \\vec{c}$, find the unique vector $\\vec{r}$ satisfying $\\vec{r}\\cdot\\vec{a} = 1$, $\\vec{r}\\cdot\\vec{b} = 1$, and $\\vec{r}\\cdot\\vec{c} = 1$.',
        options: [
          '$\\dfrac{\\vec{a} + \\vec{b} + \\vec{c}}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}$',
          '$\\dfrac{\\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a} + \\vec{a}\\times\\vec{b}}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}$',
          '$\\dfrac{\\vec{a} \\times (\\vec{b} \\times \\vec{c})}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}$',
          '$\\vec{a} + \\vec{b} + \\vec{c}$',
        ],
        correctIndex: 1,
        explanation:
          'Expressing $\\vec{r}$ in the reciprocal basis $(\\vec{a}^\\prime, \\vec{b}^\\prime, \\vec{c}^\\prime)$ yields $\\vec{r} = (\\vec{r}\\cdot\\vec{a})\\vec{a}^\\prime + (\\vec{r}\\cdot\\vec{b})\\vec{b}^\\prime + (\\vec{r}\\cdot\\vec{c})\\vec{c}^\\prime = \\frac{\\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a} + \\vec{a}\\times\\vec{b}}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}$, since dotting this with $\\vec{a}, \\vec{b}, \\vec{c}$ each returns $\\frac{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]} = 1$.',
      },
      {
        id: 'mv-37',
        category: 'challenger',
        topic: 'Orthogonal Cross Difference Norm',
        statement:
          'Let $\\hat{a}, \\hat{b}, \\hat{c}$ be unit vectors such that $\\hat{a}\\cdot\\hat{b} = 0 = \\hat{a}\\cdot\\hat{c}$ and the angle between $\\hat{b}$ and $\\hat{c}$ is $\\dfrac{\\pi}{3}$. Evaluate $|\\hat{a}\\times\\hat{b} - \\hat{a}\\times\\hat{c}|$.',
        options: [
          '$\\dfrac{1}{2}$',
          '$1$',
          '$2$',
          '$\\sqrt{3}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $\\hat{a} \\perp \\hat{b}$ and $\\hat{a} \\perp \\hat{c}$, we have $\\hat{a} \\perp (\\hat{b}-\\hat{c})$. Therefore $|\\hat{a}\\times(\\hat{b}-\\hat{c})| = |\\hat{a}||\\hat{b}-\\hat{c}|\\sin 90^\\circ = |\\hat{b}-\\hat{c}| = \\sqrt{1 + 1 - 2\\cos(\\pi/3)} = \\sqrt{2 - 1} = 1$.',
      },
      {
        id: 'mv-38',
        category: 'challenger',
        topic: 'Reciprocal System Cross Sum',
        statement:
          'If $(\\vec{a}, \\vec{b}, \\vec{c})$ is a non-coplanar triad and $(\\vec{a}^\\prime, \\vec{b}^\\prime, \\vec{c}^\\prime)$ is its reciprocal system ($\\vec{a}^\\prime = \\frac{\\vec{b}\\times\\vec{c}}{[\\vec{a}\\ \\vec{b}\\ \\vec{c}]}$, etc.), find $\\vec{a}\\times\\vec{a}^\\prime + \\vec{b}\\times\\vec{b}^\\prime + \\vec{c}\\times\\vec{c}^\\prime$.',
        options: [
          '$\\vec{a} + \\vec{b} + \\vec{c}$',
          '$\\vec{a}^\\prime + \\vec{b}^\\prime + \\vec{c}^\\prime$',
          '$\\vec{0}$',
          '$[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$',
        ],
        correctIndex: 2,
        explanation:
          'Multiplying by $[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$ gives $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) + \\vec{b}\\times(\\vec{c}\\times\\vec{a}) + \\vec{c}\\times(\\vec{a}\\times\\vec{b})$, which vanishes identically by the Jacobi identity $\\sum_{\\text{cyc}} [(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}] = \\vec{0}$.',
      },
      {
        id: 'mv-39',
        category: 'challenger',
        topic: 'Solving Vector Cross Equations',
        statement:
          'Let $\\vec{a} \\neq \\vec{0}$ and $\\vec{b}$ be perpendicular vectors ($\\vec{a}\\cdot\\vec{b} = 0$). If a vector $\\vec{r}$ satisfies $\\vec{r} \\times \\vec{a} = \\vec{b}$ and $\\vec{r}\\cdot\\vec{a} = k$, then $\\vec{r}$ equals:',
        options: [
          '$\\dfrac{k\\vec{a} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$',
          '$\\dfrac{k\\vec{a} - \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$',
          '$\\dfrac{k\\vec{b} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$',
          '$\\dfrac{k\\vec{a} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|}$',
        ],
        correctIndex: 0,
        explanation:
          'Crossing $\\vec{r}\\times\\vec{a} = \\vec{b}$ on the right with $\\vec{a}$ gives $(\\vec{r}\\cdot\\vec{a})\\vec{a} - |\\vec{a}|^2\\vec{r} = \\vec{b}\\times\\vec{a} = -\\vec{a}\\times\\vec{b}$. Substituting $\\vec{r}\\cdot\\vec{a} = k$ and solving for $\\vec{r}$ yields $\\vec{r} = \\frac{k\\vec{a} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$.',
      },
      {
        id: 'mv-40',
        category: 'challenger',
        topic: 'Parallelogram Area from Diagonals',
        statement:
          'Let $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, and the angle between $\\vec{a}$ and $\\vec{b}$ be $\\dfrac{\\pi}{3}$. What is the area of the parallelogram whose diagonals are $\\vec{p} = 3\\vec{a} + \\vec{b}$ and $\\vec{q} = \\vec{a} - 2\\vec{b}$?',
        options: [
          '$\\dfrac{21\\sqrt{3}}{2}$',
          '$21\\sqrt{3}$',
          '$\\dfrac{15\\sqrt{3}}{2}$',
          '$\\dfrac{21}{2}$',
        ],
        correctIndex: 0,
        keyFormula: 'Area of parallelogram with diagonals $\\vec{p}, \\vec{q}$ is $\\frac{1}{2}|\\vec{p} \\times \\vec{q}|$',
        explanation:
          'Compute $\\vec{p}\\times\\vec{q} = (3\\vec{a}+\\vec{b})\\times(\\vec{a}-2\\vec{b}) = -6(\\vec{a}\\times\\vec{b}) + (\\vec{b}\\times\\vec{a}) = -7(\\vec{a}\\times\\vec{b})$. Since $|\\vec{a}\\times\\vec{b}| = 2\\cdot 3\\sin\\frac{\\pi}{3} = 3\\sqrt{3}$, the area is $\\frac{1}{2}\\cdot 7\\cdot 3\\sqrt{3} = \\frac{21\\sqrt{3}}{2}$.',
      },
    ],
  },

  'math-matrices': {
    chapterLabel: 'Chapter 06',
    title: 'Matrices & Determinants — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (25 IAT-Level, 5 Official IAT PYQs, 10 Challengers) covering matrix algebra, transpose, symmetric and skew-symmetric matrices, elementary operations, determinants, minors/cofactors, adjoint and inverse, linear systems, and Cayley-Hamilton.',
    storageKey: 'imp_q_math_matrices_v2',
    questions: [
      {
        id: 'mm-1',
        category: 'iat_level',
        topic: 'Adjoint & Inverse Determinants',
        statement:
          'Let $A$ be a $3 \\times 3$ matrix satisfying $A^2 - 4A + 3I = O$. If $\\det(\\operatorname{adj}(A)) = 9$ and $\\det(A) > 0$, then $\\det(2A^{-1})$ equals:',
        options: [
          '$\\dfrac{2}{3}$',
          '$\\dfrac{8}{3}$',
          '$24$',
          '$\\dfrac{4}{3}$',
        ],
        correctIndex: 1,
        keyFormula: '$\\det(\\operatorname{adj}(A)) = (\\det A)^{n-1}$; $\\det(kA) = k^n \\det A$',
        explanation:
          '$\\det(\\operatorname{adj}(A)) = (\\det A)^{3-1} = (\\det A)^2 = 9 \\implies \\det A = 3$ (since $\\det A > 0$). Then $\\det(2A^{-1}) = 2^3 (\\det A)^{-1} = \\frac{8}{3}$.',
      },
      {
        id: 'mm-2',
        category: 'iat_level',
        topic: 'Determinant Area of Triangle',
        statement:
          'If the area of the triangle with vertices $(k, 0)$, $(4, 0)$, and $(0, 2)$ is $4$ square units, then the sum of all possible real values of $k$ is:',
        options: ['$4$', '$8$', '$0$', '$12$'],
        correctIndex: 1,
        explanation:
          'Using the determinant area formula, $\\frac{1}{2}\\left|\\det\\begin{pmatrix} k & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 0 & 2 & 1 \\end{pmatrix}\\right| = 4 \\implies |k - 4| = 4 \\implies k = 8$ or $0$. Their sum is $8$.',
      },
      {
        id: 'mm-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Orthogonal-like Determinant Power',
        statement:
          'Let $A = \\begin{pmatrix} \\cos\\theta & 0 & -\\sin\\theta \\\\ 1 & 1 & 1 \\\\ \\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$. For any natural number $k$, the determinant of $A^k$ is:',
        options: ['$1$', '$-1$', '$(-1)^k$', '$0$'],
        correctIndex: 0,
        explanation:
          'Expanding along column $2$ gives $\\det(A) = 1(\\cos^2\\theta + \\sin^2\\theta) = 1$, so $\\det(A^k) = (\\det A)^k = 1$.',
      },
      {
        id: 'mm-4',
        category: 'challenger',
        topic: 'Matrix Transpose Equations',
        statement:
          'Let $A$ be a $3 \\times 3$ real matrix satisfying $A^T = \\lambda A + (\\lambda - 1)I$ for some real $\\lambda$ with $|\\lambda| \\neq 1$. Then $\\det(A + 3I)$ equals:',
        options: ['$0$', '$4$', '$8$', '$27$'],
        correctIndex: 2,
        explanation:
          'Taking transpose: $A = \\lambda A^T + (\\lambda - 1)I = \\lambda^2 A + (\\lambda^2 - 1)I \\implies (1 - \\lambda^2)(A + I) = O$. Since $|\\lambda| \\neq 1$, $A = -I$, hence $\\det(A + 3I) = \\det(2I) = 2^3 = 8$.',
      },
      {
        id: 'mm-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Determinants & Integer Entries',
        statement:
          'Consider the matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 2 & x & y \\\\ 4 & 3 & 5 \\end{pmatrix}$ with integer entries and $\\det(A) = -5$. Which of the following is a possible value of $y$?',
        options: [
          '$10$',
          '$6$',
          '$8$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'Expanding along the first row gives $\\det(A) = 5x - 3y = -5$, so $3y = 5(x + 1)$. Since $x, y \\in \\mathbb{Z}$ and $\\gcd(3, 5) = 1$, $y$ must be a multiple of $5$. Checking $y = 10$ gives $x = 5 \\in \\mathbb{Z}$.',
      },
      {
        id: 'mm-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Column Space & Null Space',
        statement:
          'Let $A$ be a $4 \\times 4$ matrix with real entries. Consider $K = \\{x \\in \\mathbb{R}^4 : Ax = 0\\}$ and $J = \\{Ax : x \\in \\mathbb{R}^4\\}$. If $K = J$, which statement is necessarily true?',
        options: [
          '$A^2 = O$',
          '$A$ is symmetric',
          '$A$ is skew-symmetric',
          '$A^2 = A$',
        ],
        correctIndex: 0,
        explanation:
          'For any $v \\in \\mathbb{R}^4$, $Av \\in J = K$, which means $A(Av) = 0$. Since $A^2 v = 0$ for every $v \\in \\mathbb{R}^4$, we conclude $A^2 = O$.',
      },
      {
        id: 'mm-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Matrix Equations & Invertibility',
        statement:
          'Let $A$ be a $2 \\times 2$ matrix satisfying $A^2 + A + \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = O$. Which statement is true?',
        options: [
          'Both $A$ and $A + I$ are invertible',
          '$A$ is invertible, but $A + I$ may not be',
          '$A + I$ is invertible, but $A$ may not be',
          'Neither $A$ nor $A + I$ need be invertible',
        ],
        correctIndex: 0,
        explanation:
          'Let $P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$. We have $A(A + I) = -P$. Taking determinants gives $\\det(A)\\det(A + I) = \\det(-P) = (-1)^2(0 - 1) = -1 \\neq 0$, so neither $\\det(A)$ nor $\\det(A+I)$ can vanish.',
      },
      {
        id: 'mm-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Determinants & Arithmetic Progressions',
        statement:
          'If three real numbers $a, b, c$ are in arithmetic progression, the determinant $\\begin{vmatrix} x^2 + 3 & x^2 + 4 & x^2 + 5 \\\\ x^2 + 4 & x^2 + 5 & x^2 + 6 \\\\ x^2 + a & x^2 + b & x^2 + c \\end{vmatrix}$ equals:',
        options: [
          '$0$',
          '$2a$',
          '$a + c - b$',
          '$x^2 + 2b$',
        ],
        correctIndex: 0,
        explanation:
          'Applying $C_2 \\to C_2 - C_1$ and $C_3 \\to C_3 - C_2$ gives columns $C_2 = (1, 1, b-a)^T$ and $C_3 = (1, 1, c-b)^T$. Because $a, b, c$ are in AP, $b - a = c - b$, making columns $2$ and $3$ identical, so the determinant is $0$.',
      },
      {
        id: 'mm-9',
        category: 'iat_level',
        topic: 'Orders of Matrices',
        statement:
          'If a matrix has $18$ elements, what is the total number of distinct possible orders it can have?',
        options: [
          '$3$',
          '$4$',
          '$5$',
          '$6$',
        ],
        correctIndex: 3,
        explanation:
          'Each ordered pair $(m, n)$ of positive integers with $mn = 18$ gives an order: $(1,18), (18,1), (2,9), (9,2), (3,6), (6,3)$ — a total of $6$ possible orders.',
      },
      {
        id: 'mm-10',
        category: 'iat_level',
        topic: 'Matrix Construction',
        statement:
          'Construct the $2 \\times 2$ matrix $A = [a_{ij}]$ defined by $a_{ij} = |i^2 - j|$ ($1 \\le i, j \\le 2$):',
        options: [
          '$\\begin{pmatrix} 0 & 1 \\\\ 3 & 2 \\end{pmatrix}$',
          '$\\begin{pmatrix} 0 & -1 \\\\ 3 & 0 \\end{pmatrix}$',
          '$\\begin{pmatrix} 1 & 0 \\\\ 0 & 3 \\end{pmatrix}$',
          '$\\begin{pmatrix} 0 & 2 \\\\ 2 & 0 \\end{pmatrix}$',
        ],
        correctIndex: 0,
        explanation:
          '$a_{11}=|1-1|=0$, $a_{12}=|1-2|=1$, $a_{21}=|4-1|=3$, and $a_{22}=|4-2|=2$, yielding $\\begin{pmatrix}0 & 1 \\\\ 3 & 2\\end{pmatrix}$.',
      },
      {
        id: 'mm-11',
        category: 'iat_level',
        topic: 'Transpose & Algebraic Identities',
        statement:
          'Let $A$ and $B$ be $n \\times n$ matrices. Which identity ALWAYS holds?',
        options: [
          '$(A + B)^2 = A^2 + 2AB + B^2$',
          '$AB = BA$',
          '$(AB)^T = B^T A^T$',
          '$\\det(A + B) = \\det(A) + \\det(B)$',
        ],
        correctIndex: 2,
        explanation:
          'Matrix multiplication is non-commutative in general and determinants are non-linear over sums; however, the reversal law $(AB)^T = B^T A^T$ holds universally.',
      },
      {
        id: 'mm-12',
        category: 'iat_level',
        topic: 'Symmetric & Skew-Symmetric Decomposition',
        statement:
          'If a square matrix $A$ is both symmetric and skew-symmetric, then $A$ must be:',
        options: [
          'An identity matrix',
          'A scalar matrix',
          'A zero (null) matrix',
          'An orthogonal matrix',
        ],
        correctIndex: 2,
        explanation:
          'Having $A^T = A$ and $A^T = -A$ implies $A = -A \\implies 2A = O \\implies A = O$.',
      },
      {
        id: 'mm-13',
        category: 'iat_level',
        topic: 'Skew-Symmetric Matrix Entries',
        statement:
          'If $A = \\begin{pmatrix} 0 & 1 & 2 \\\\ -1 & 0 & x \\\\ -2 & -3 & 0 \\end{pmatrix}$ is skew-symmetric, find $x$.',
        options: [
          '$-2$',
          '$2$',
          '$3$',
          '$-3$',
        ],
        correctIndex: 2,
        explanation:
          'For skew-symmetry $a_{23} = -a_{32}$, so $x = -(-3) = 3$.',
      },
      {
        id: 'mm-14',
        category: 'iat_level',
        topic: 'Powers of Skew-Symmetric Matrices',
        statement:
          'If $A$ is a skew-symmetric matrix of order $3$, then $A^4$ is:',
        options: [
          'Skew-symmetric',
          'Symmetric',
          'Diagonal',
          'Singular and non-zero',
        ],
        correctIndex: 1,
        explanation:
          '$(A^4)^T = (A^T)^4 = (-A)^4 = A^4$, so $A^4$ is symmetric.',
      },
      {
        id: 'mm-15',
        category: 'iat_level',
        topic: 'Commutator Skew-Symmetry',
        statement:
          'If $A$ and $B$ are symmetric matrices of the same order, then $AB - BA$ is always a:',
        options: [
          'Symmetric matrix',
          'Skew-symmetric matrix',
          'Zero matrix',
          'Identity matrix',
        ],
        correctIndex: 1,
        explanation:
          '$(AB - BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)$, so $AB - BA$ is skew-symmetric.',
      },
      {
        id: 'mm-16',
        category: 'iat_level',
        topic: 'Matrix Order & Multiplication Compatibility',
        statement:
          'If $A$ is an $m \\times n$ matrix and $B$ is a matrix such that both $AB^T$ and $B^T A$ are defined, what is the order of $B$?',
        options: [
          '$m \\times m$',
          '$n \\times n$',
          '$n \\times m$',
          '$m \\times n$',
        ],
        correctIndex: 3,
        explanation:
          'Let $B$ be $p \\times q$, so $B^T$ is $q \\times p$. For $AB^T$ to be defined, $q = n$; for $B^T A$ to be defined, $p = m$. Thus $B$ has order $m \\times n$.',
      },
      {
        id: 'mm-17',
        category: 'iat_level',
        topic: 'Odd-Order Skew-Symmetric Determinant',
        statement:
          'If $A$ is a $3 \\times 3$ matrix satisfying $A^T = -A$, then $\\det(A)$ equals:',
        options: [
          '$1$',
          '$-1$',
          '$0$',
          'Cannot be determined',
        ],
        correctIndex: 2,
        explanation:
          '$\\det(A) = \\det(A^T) = \\det(-A) = (-1)^3\\det(A) = -\\det(A) \\implies 2\\det(A) = 0 \\implies \\det(A) = 0$.',
      },
      {
        id: 'mm-18',
        category: 'iat_level',
        topic: 'Scalar Scaling of Determinants',
        statement:
          'If $A$ is a $3 \\times 3$ matrix with $\\det(A) = 6$, evaluate $\\det(-2A)$.',
        options: [
          '$-12$',
          '$-48$',
          '$48$',
          '$-18$',
        ],
        correctIndex: 1,
        keyFormula: '$\\det(kA) = k^n \\det(A)$ for an $n \\times n$ matrix',
        explanation:
          'For $n = 3$, $\\det(-2A) = (-2)^3 \\det(A) = -8 \\times 6 = -48$.',
      },
      {
        id: 'mm-19',
        category: 'iat_level',
        topic: 'Trigonometric 2×2 Determinant',
        statement:
          'Evaluate the determinant $\\begin{vmatrix} \\sin 10^\\circ & -\\cos 10^\\circ \\\\ \\sin 80^\\circ & \\cos 80^\\circ \\end{vmatrix}$.',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          '$\\dfrac{1}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'Expanding gives $\\sin 10^\\circ\\cos 80^\\circ + \\cos 10^\\circ\\sin 80^\\circ = \\sin(10^\\circ + 80^\\circ) = \\sin 90^\\circ = 1$.',
      },
      {
        id: 'mm-20',
        category: 'iat_level',
        topic: 'Cofactor Orthogonality Property',
        statement:
          'In any $3 \\times 3$ determinant $\\Delta$, what is the sum of products of elements of Row $1$ with the cofactors of the corresponding elements of Row $2$?',
        options: [
          '$\\Delta$',
          '$0$',
          '$1$',
          '$-\\Delta$',
        ],
        correctIndex: 1,
        explanation:
          'The expansion $a_{11}C_{21} + a_{12}C_{22} + a_{13}C_{23}$ equals the determinant of a matrix with Rows $1$ and $2$ identical, which is always $0$.',
      },
      {
        id: 'mm-21',
        category: 'iat_level',
        topic: 'Collinearity via Determinants',
        statement:
          'If the points $(x, -2)$, $(5, 2)$, and $(8, 8)$ are collinear, find the value of $x$.',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$4$',
        ],
        correctIndex: 2,
        explanation:
          'Collinearity gives $\\begin{vmatrix} x & -2 & 1 \\\\ 5 & 2 & 1 \\\\ 8 & 8 & 1 \\end{vmatrix} = 0 \\implies x(2-8) + 2(5-8) + 1(40-16) = 0 \\implies -6x + 18 = 0 \\implies x = 3$.',
      },
      {
        id: 'mm-22',
        category: 'iat_level',
        topic: 'Cube Roots of Unity Determinant',
        statement:
          'If $\\omega$ is a non-real cube root of unity, evaluate $\\begin{vmatrix} 1 & \\omega & \\omega^2 \\\\ \\omega & \\omega^2 & 1 \\\\ \\omega^2 & 1 & \\omega \\end{vmatrix}$.',
        options: [
          '$1$',
          '$\\omega$',
          '$\\omega^2$',
          '$0$',
        ],
        correctIndex: 3,
        explanation:
          'Applying $C_1 \\to C_1 + C_2 + C_3$ turns every entry in column $1$ into $1 + \\omega + \\omega^2 = 0$, so the determinant is $0$.',
      },
      {
        id: 'mm-23',
        category: 'iat_level',
        topic: 'Matrix-Adjoint Fundamental Identity',
        statement:
          'Let $A$ be a $3 \\times 3$ matrix satisfying $A \\cdot \\operatorname{adj}(A) = \\operatorname{diag}(5, 5, 5)$. What is $\\det(A)$?',
        options: [
          '$25$',
          '$125$',
          '$5$',
          '$1$',
        ],
        correctIndex: 2,
        keyFormula: '$A \\cdot \\operatorname{adj}(A) = (\\det A)I_n$',
        explanation:
          'Comparing $A \\cdot \\operatorname{adj}(A) = (\\det A)I_3$ directly with $5I_3$ gives $\\det(A) = 5$.',
      },
      {
        id: 'mm-24',
        category: 'iat_level',
        topic: 'Adjoint Determinant Inversion',
        statement:
          'Let $A$ be a $3 \\times 3$ matrix with $\\det(\\operatorname{adj} A) = 144$. What are all possible values of $\\det(A)$?',
        options: [
          '$\\pm 12$',
          '$\\pm 144$',
          '$\\pm 6$',
          '$\\pm 24$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\det(\\operatorname{adj} A) = (\\det A)^{3-1} = (\\det A)^2 = 144$, we get $\\det(A) = \\pm 12$.',
      },
      {
        id: 'mm-25',
        category: 'iat_level',
        topic: 'Determinant Algebra with Inverse & Powers',
        statement:
          'Let $A$ and $B$ be $3 \\times 3$ matrices with $\\det(A) = -2$ and $\\det(B) = 3$. Evaluate $\\det(-3A^{-1}B^2)$.',
        options: [
          '$\\dfrac{27}{2}$',
          '$-\\dfrac{27}{2}$',
          '$\\dfrac{243}{2}$',
          '$-\\dfrac{243}{2}$',
        ],
        correctIndex: 2,
        explanation:
          '$\\det(-3A^{-1}B^2) = (-3)^3 \\det(A)^{-1} \\det(B)^2 = -27 \\cdot \\left(-\\frac{1}{2}\\right) \\cdot 9 = \\frac{243}{2}$.',
      },
      {
        id: 'mm-26',
        category: 'iat_level',
        topic: 'Cayley-Hamilton Inverse Extraction',
        statement:
          'If $A = \\begin{pmatrix} 3 & 1 \\\\ -1 & 2 \\end{pmatrix}$ satisfies $A^2 - 5A + 7I = O$, then $A^{-1}$ equals:',
        options: [
          '$\\dfrac{1}{7}\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$',
          '$\\dfrac{1}{7}\\begin{pmatrix} 3 & 1 \\\\ -1 & 2 \\end{pmatrix}$',
          '$\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$',
          '$\\dfrac{1}{5}\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$',
        ],
        correctIndex: 0,
        explanation:
          'Multiplying $A^2 - 5A + 7I = O$ by $A^{-1}$ gives $A - 5I + 7A^{-1} = O \\implies A^{-1} = \\frac{1}{7}(5I - A) = \\frac{1}{7}\\begin{pmatrix}2 & -1 \\\\ 1 & 3\\end{pmatrix}$.',
      },
      {
        id: 'mm-27',
        category: 'iat_level',
        topic: 'Idempotent Matrix Algebra',
        statement:
          'If $A$ is a square matrix satisfying $A^2 = A$, then $(I + A)^3 - 7A$ simplifies to:',
        options: [
          '$A$',
          '$I - A$',
          '$I$',
          '$3A$',
        ],
        correctIndex: 2,
        explanation:
          'Since $A^2 = A$ implies $A^3 = A$, $(I+A)^3 - 7A = I + 3A + 3A^2 + A^3 - 7A = I + 7A - 7A = I$.',
      },
      {
        id: 'mm-28',
        category: 'iat_level',
        topic: 'Matrix Rotation Group Property',
        statement:
          'If $R(\\theta) = \\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{pmatrix}$, then $R(\\alpha)\\,R(\\beta)$ equals:',
        options: [
          '$R(\\alpha - \\beta)$',
          '$R(\\alpha + \\beta)$',
          '$R(\\alpha\\beta)$',
          '$R(\\alpha) + R(\\beta)$',
        ],
        correctIndex: 1,
        explanation:
          'Multiplying entries yields $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = \\cos(\\alpha+\\beta)$ on the diagonal and $\\pm\\sin(\\alpha+\\beta)$ off the diagonal, which is $R(\\alpha + \\beta)$.',
      },
      {
        id: 'mm-29',
        category: 'iat_level',
        topic: 'Powers of Rank-One Matrix',
        statement:
          'Let $A$ be the $3 \\times 3$ matrix with every entry equal to $1$. What is $A^4$?',
        options: [
          '$27A$',
          '$81A$',
          '$9A$',
          '$3A$',
        ],
        correctIndex: 0,
        explanation:
          'Multiplying $A$ by itself sums three $1$s in each entry, so $A^2 = 3A$. Hence $A^4 = (3A)^2 = 9A^2 = 27A$.',
      },
      {
        id: 'mm-30',
        category: 'iat_level',
        topic: 'Orthogonal Matrix Parameters',
        statement:
          'If $A = \\begin{pmatrix} 0 & 2y & z \\\\ x & y & -z \\\\ x & -y & z \\end{pmatrix}$ is an orthogonal matrix ($A^T A = I$), then $(|x|, |y|, |z|)$ equals:',
        options: [
          '$\\left(\\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{6}}, \\dfrac{1}{\\sqrt{3}}\\right)$',
          '$\\left(\\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{6}}\\right)$',
          '$\\left(\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{6}}\\right)$',
          '$\\left(\\dfrac{1}{\\sqrt{6}}, \\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{3}}\\right)$',
        ],
        correctIndex: 0,
        explanation:
          'Each column has Euclidean norm $1$: $2x^2 = 1 \\implies |x| = \\frac{1}{\\sqrt{2}}$, $4y^2 + y^2 + y^2 = 6y^2 = 1 \\implies |y| = \\frac{1}{\\sqrt{6}}$, and $3z^2 = 1 \\implies |z| = \\frac{1}{\\sqrt{3}}$ (mutual orthogonality also holds automatically).',
      },
      {
        id: 'mm-31',
        category: 'iat_level',
        topic: 'Consistency of Linear Systems',
        statement:
          'The system $x + y + z = 1$, $x + 2y + 4z = k$, $x + 4y + 10z = k^2$ has at least one solution if and only if:',
        options: [
          '$k = 1$ only',
          '$k = 2$ only',
          '$k = 1$ or $k = 2$',
          'For every real $k$',
        ],
        correctIndex: 2,
        explanation:
          'Noting $R_3 - 3R_2 + 2R_1 = 0$ on the LHS: $(1-3+2)x + (4-6+2)y + (10-12+2)z = 0$, consistency requires the RHS linear combination $k^2 - 3k + 2 = 0 \\implies (k-1)(k-2) = 0 \\implies k = 1, 2$.',
      },
      {
        id: 'mm-32',
        category: 'challenger',
        topic: 'Determinant of adj(adj A)',
        statement:
          'Let $A$ be a $3 \\times 3$ matrix with $\\det(A) = 2$. Evaluate $\\det(\\operatorname{adj}(\\operatorname{adj}(A)))$.',
        options: [
          '$2$',
          '$4$',
          '$8$',
          '$16$',
        ],
        correctIndex: 3,
        keyFormula: '$\\det(\\operatorname{adj}(\\operatorname{adj} A)) = (\\det A)^{(n-1)^2}$',
        explanation:
          'For $n = 3$, $\\det(\\operatorname{adj} M) = (\\det M)^2$, so $\\det(\\operatorname{adj}(\\operatorname{adj} A)) = ((\\det A)^2)^2 = 2^4 = 16$.',
      },
      {
        id: 'mm-33',
        category: 'challenger',
        topic: 'Symmetric Pascal Matrix Determinant',
        statement:
          'Let $A$ be the $3 \\times 3$ matrix with entries $a_{ij} = \\binom{i+j-2}{j-1}$ for $1 \\le i, j \\le 3$. Find $\\det(A)$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$6$',
        ],
        correctIndex: 1,
        explanation:
          'Evaluating entries yields $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{pmatrix}$. Expanding: $1(12-9) - 1(6-3) + 1(3-2) = 3 - 3 + 1 = 1$.',
      },
      {
        id: 'mm-34',
        category: 'challenger',
        topic: 'Binary Matrix Maximum Determinant',
        statement:
          'Let $M$ be a $3 \\times 3$ matrix whose entries are chosen strictly from $\\{0, 1\\}$. What is the maximum possible value of $\\det(M)$?',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$6$',
        ],
        correctIndex: 1,
        explanation:
          'In $\\det(M) = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - (\\text{three negative products})$, the positive terms are at most $3$. Having all three positive diagonals equal $1$ forces all entries to be $1$ (giving $\\det=0$); having two equal $1$ forces at least one negative product to be $0$, achieving $2$ cleanly for $M = \\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}$.',
      },
      {
        id: 'mm-35',
        category: 'challenger',
        topic: 'Nilpotent Lower-Triangular Matrix Power',
        statement:
          'Let $P = \\begin{pmatrix} 1 & 0 & 0 \\\\ 4 & 1 & 0 \\\\ 16 & 4 & 1 \\end{pmatrix}$ and define $Q = P^{50}$. Find the entry $q_{31}$ in row $3$, column $1$ of $Q$.',
        options: [
          '$200$',
          '$800$',
          '$19600$',
          '$20400$',
        ],
        correctIndex: 3,
        explanation:
          'Write $P = I + N$ with $N = \\begin{pmatrix}0&0&0\\\\4&0&0\\\\16&4&0\\end{pmatrix}$. Then $N^2 = \\begin{pmatrix}0&0&0\\\\0&0&0\\\\16&0&0\\end{pmatrix}$ and $N^3 = O$. By the binomial theorem, $P^{50} = I + 50N + \\binom{50}{2}N^2$, so $q_{31} = 50(16) + 1225(16) = 800 + 19600 = 20400$.',
      },
      {
        id: 'mm-36',
        category: 'challenger',
        topic: 'Determinant of Function & Limit',
        statement:
          'Let $f(x) = \\begin{vmatrix} \\sin x & \\cos x & \\tan x \\\\ x & x^2 & x^3 \\\\ 1 & 2x & 3x^2 \\end{vmatrix}$. Evaluate $\\lim_{x \\to 0} \\dfrac{f(x)}{x^3}$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$-1$',
        ],
        correctIndex: 3,
        explanation:
          'Expanding along Row $1$ gives $f(x) = \\sin x(3x^4 - 2x^4) - \\cos x(3x^3 - x^3) + \\tan x(2x^2 - x^2) = x^4\\sin x - 2x^3\\cos x + x^2\\tan x$. Dividing by $x^3$ gives $x\\sin x - 2\\cos x + \\frac{\\tan x}{x} \\to 0 - 2(1) + 1 = -1$ as $x \\to 0$.',
      },
      {
        id: 'mm-37',
        category: 'challenger',
        topic: 'Matrix Cubic & Trace Extraction',
        statement:
          'Let $A$ be a $3 \\times 3$ matrix satisfying $A^3 - 3A^2 + 2A - I = O$. If $A$ has no repeated eigenvalue, find $\\det(A)$ and $\\operatorname{Tr}(A)$ respectively.',
        options: [
          '$1,\\ 3$',
          '$-1,\\ 3$',
          '$1,\\ -3$',
          '$2,\\ 3$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\lambda^3 - 3\\lambda^2 + 2\\lambda - 1 = 0$ has $3$ distinct roots (its discriminant is negative or derivative $3\\lambda^2 - 6\\lambda + 2$ doesn’t share roots: $1$ real and $2$ complex conjugate eigenvalues), these $3$ roots are the eigenvalues of $A$. By Vieta’s formulas, $\\operatorname{Tr}(A) = 3$ and $\\det(A) = 1$.',
      },
      {
        id: 'mm-38',
        category: 'challenger',
        topic: 'System with Parameter Condition',
        statement:
          'Consider the homogeneous system $ax + y + z = 0$, $x + by + z = 0$, $x + y + cz = 0$ where $a, b, c \\neq 1$. If it has a non-trivial solution, evaluate $\\dfrac{1}{1-a} + \\dfrac{1}{1-b} + \\dfrac{1}{1-c}$.',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$-1$',
        ],
        correctIndex: 1,
        explanation:
          'Subtracting Row $1$ from Rows $2$ and $3$ in $\\begin{vmatrix} a & 1 & 1 \\\\ 1 & b & 1 \\\\ 1 & 1 & c \\end{vmatrix} = 0$ gives $\\begin{vmatrix} a & 1 & 1 \\\\ 1-a & b-1 & 0 \\\\ 1-a & 0 & c-1 \\end{vmatrix} = 0$. Dividing by $(1-a)(1-b)(1-c) \\neq 0$ yields $\\frac{a}{1-a} + \\frac{1}{1-b} + \\frac{1}{1-c} = 0$, and adding $1$ to $\\frac{a}{1-a}$ gives $\\frac{1}{1-a} + \\frac{1}{1-b} + \\frac{1}{1-c} = 1$.',
      },
      {
        id: 'mm-39',
        category: 'challenger',
        topic: 'Trigonometric Determinant Extrema',
        statement:
          'Let $f(x) = \\begin{vmatrix} 1 + \\sin^2 x & \\cos^2 x & 4\\sin 2x \\\\ \\sin^2 x & 1 + \\cos^2 x & 4\\sin 2x \\\\ \\sin^2 x & \\cos^2 x & 1 + 4\\sin 2x \\end{vmatrix}$. What is the maximum value of $f(x)$ for $x \\in \\mathbb{R}$?',
        options: [
          '$2$',
          '$4$',
          '$6$',
          '$5$',
        ],
        correctIndex: 2,
        explanation:
          'Apply $R_1 \\to R_1 - R_2$ and $R_2 \\to R_2 - R_3$: $\\begin{vmatrix} 1 & -1 & 0 \\\\ 0 & 1 & -1 \\\\ \\sin^2 x & \\cos^2 x & 1 + 4\\sin 2x \\end{vmatrix}$. Expanding gives $1 + 4\\sin 2x + \\cos^2 x + \\sin^2 x = 2 + 4\\sin 2x$, whose maximum value is $2 + 4(1) = 6$.',
      },
      {
        id: 'mm-40',
        category: 'challenger',
        topic: 'Roots of Unity Matrix Determinant',
        statement:
          'Let $A$ be a $3 \\times 3$ real matrix with $A^3 = I$ and $A \\neq I$. Which statement about $\\det(A^2 + A + I)$ MUST be true? (Hint: Consider $A^3 - I = (A-I)(A^2+A+I) = O$.)',
        options: [
          '$\\det(A^2 + A + I) = 3$',
          '$\\det(A^2 + A + I) = 1$',
          '$\\det(A^2 + A + I) = 0$',
          '$\\det(A^2 + A + I) = 9$',
        ],
        correctIndex: 2,
        explanation:
          'Since $A \\neq I$ and $A^3 = I$, $A$ has at least one non-real cube root of unity $\\omega$ or $\\omega^2$ as an eigenvalue (if all eigenvalues were $1$, diagonalizability over $\\mathbb{C}$ via $x^3 - 1$ would force $A = I$). Thus $\\omega^2 + \\omega + 1 = 0$ is an eigenvalue of $A^2 + A + I$, forcing $\\det(A^2 + A + I) = 0$.',
      },
    ],
  },

  'math-coord': {
    chapterLabel: 'Chapter 07',
    title: 'Coordinate Geometry — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (23 IAT-Level, 7 Official IAT PYQs, 10 Challengers) covering straight lines, slopes and angle formulas, distance from a point to a line, origin shifting, circles, parabolas, ellipses, hyperbolas, and focal/tangent properties.',
    storageKey: 'imp_q_math_coord_v2',
    questions: [
      {
        id: 'mco-1',
        category: 'iat_level',
        topic: 'Shifting of Origin & Line Distance',
        statement:
          'If the origin is shifted to $(2, -3)$ without rotating the axes, the line $3x - 4y + 7 = 0$ transforms to $3X - 4Y + k = 0$. The perpendicular distance from the new origin $(0, 0)$ in the $(X, Y)$-system to this transformed line is:',
        options: ['$3$', '$4$', '$5$', '$\\dfrac{25}{7}$'],
        correctIndex: 2,
        explanation:
          'Substitute $x = X + 2, y = Y - 3$ to get $3X - 4Y + 25 = 0$. Distance from $(0,0)$ is $\\frac{|25|}{\\sqrt{3^2 + 4^2}} = 5$.',
      },
      {
        id: 'mco-2',
        category: 'iat_level',
        topic: 'Ellipse Latus Rectum',
        statement:
          'An ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ ($a > b$) passes through $(2, \\sqrt{3})$ and has eccentricity $\\dfrac{1}{2}$. The length of its latus rectum is:',
        options: [
          '$\\dfrac{3}{\\sqrt{2}}$',
          '$3\\sqrt{2}$',
          '$6\\sqrt{2}$',
          '$2\\sqrt{3}$',
        ],
        correctIndex: 1,
        explanation:
          '$e^2 = 1 - \\frac{b^2}{a^2} = \\frac{1}{4} \\implies b^2 = \\frac{3}{4}a^2$. Substituting $(2, \\sqrt{3})$ gives $\\frac{4}{a^2} + \\frac{4}{a^2} = 1 \\implies a^2 = 8, b^2 = 6$. Latus rectum $= \\frac{2b^2}{a} = \\frac{12}{2\\sqrt{2}} = 3\\sqrt{2}$.',
      },
      {
        id: 'mco-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Parabola & Pair of Lines Intersection',
        statement:
          'Let $\\alpha$ be a real number. What is the total number of distinct point(s) of intersection between the parabola $y = x^2 + 4x\\sin\\alpha + 6$ and the pair of lines $y^2 = 1$?',
        options: ['$1$', '$0$', '$2$', '$4$'],
        correctIndex: 1,
        explanation:
          'Completing the square: $y = (x + 2\\sin\\alpha)^2 + (6 - 4\\sin^2\\alpha) \\ge 2$ for all real $x$ and $\\alpha$. Since $y$ is always at least $2$, it never intersects $y = 1$ or $y = -1$.',
      },
      {
        id: 'mco-4',
        category: 'challenger',
        topic: 'Hyperbola Focal Triangle',
        statement:
          'Let $S_1$ and $S_2$ be the foci of the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$, and let $P$ be a point on the hyperbola in the first quadrant such that $\\angle S_1 P S_2 = 90^\\circ$. Then the area of $\\triangle S_1 P S_2$ is:',
        options: ['$8$', '$12$', '$16$', '$24$'],
        correctIndex: 2,
        explanation:
          '$a = 3, b = 4 \\implies c = 5$ and $S_1 S_2 = 10$. With $r_1 - r_2 = 2a = 6$ and $r_1^2 + r_2^2 = 100$, squaring gives $2r_1 r_2 = 64 \\implies \\text{Area} = \\frac{1}{2}r_1 r_2 = 16$.',
      },
      {
        id: 'mco-5',
        category: 'challenger',
        topic: 'Locus of Centroid on Ellipse',
        statement:
          'Let $P$ be a variable point on the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$ with foci $F_1$ and $F_2$. The locus of the centroid of $\\triangle P F_1 F_2$ is an ellipse whose eccentricity is:',
        options: [
          '$\\dfrac{1}{5}$',
          '$\\dfrac{3}{5}$',
          '$\\dfrac{4}{5}$',
          '$\\dfrac{3}{4}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $F_1 + F_2 = (0, 0)$, the centroid $G(h, k) = (\\frac{x_0}{3}, \\frac{y_0}{3})$, giving $\\frac{9h^2}{25} + \\frac{9k^2}{16} = 1$. Uniform scaling preserves eccentricity: $e = \\frac{\\sqrt{25 - 16}}{5} = \\frac{3}{5}$.',
      },
      {
        id: 'mco-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Intersection of Ellipse & Circle',
        statement:
          'The number of points of intersection of the curves $x^2 + 8y^2 = 4$ and $x^2 + y^2 = 1$ in the $XY$-plane is:',
        options: [
          '$0$',
          '$4$',
          '$1$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          'Subtracting $x^2 + y^2 = 1$ from $x^2 + 8y^2 = 4$ gives $7y^2 = 3 \\implies y = \\pm\\sqrt{3/7}$. Substituting back yields $x^2 = 4/7 \\implies x = \\pm 2/\\sqrt{7}$, producing $4$ distinct intersection points.',
      },
      {
        id: 'mco-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Circle & Tangent Line Equation',
        statement:
          'Consider the circle $C$ passing through $(1, 0)$ and $(0, 1)$ having the smallest possible area. The equation of the tangent to $C$ at $(0, 1)$ is:',
        options: [
          '$y = -x + 1$',
          '$y = x - 1$',
          '$y = x$',
          '$y = x + 1$',
        ],
        correctIndex: 3,
        explanation:
          'The smallest circle through $A(1,0)$ and $B(0,1)$ has diameter $AB$, so its center is $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$. The radius to $B(0,1)$ has slope $\\frac{1 - 1/2}{0 - 1/2} = -1$, hence the tangent at $(0,1)$ has slope $1$: $y - 1 = 1(x - 0) \\implies y = x + 1$.',
      },
      {
        id: 'mco-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Collinearity of Parametric Points',
        statement:
          'Suppose $a, b \\in \\mathbb{R}$ are such that the points $(a, b)$, $(a^2, b^2)$, and $(a^3, b^3)$ are distinct, collinear, and lie on a line not parallel to the $y$-axis. Then the slope of this line can take:',
        options: [
          'Exactly two values',
          'Infinitely many values',
          'Exactly three values',
          'Exactly one value',
        ],
        correctIndex: 0,
        explanation:
          'Distinctness and non-vertical line require $a \\neq 0, 1$. Equating slopes $\\frac{b^2-b}{a^2-a} = \\frac{b^3-b^2}{a^3-a^2} = \\frac{b}{a}\\cdot\\frac{b^2-b}{a^2-a}$ forces either $b(b-1) = 0$ (slope $0$) or $\\frac{b}{a} = 1$ (slope $1$). Thus exactly $2$ slopes ($0$ and $1$) are possible.',
      },
      {
        id: 'mco-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Locus of Circle Centers',
        statement:
          'What is the locus of the center of circles passing through the origin $(0, 0)$ with a fixed radius $r > 0$?',
        options: [
          'Circle',
          'Hyperbola',
          'Parabola',
          'Straight line',
        ],
        correctIndex: 0,
        explanation:
          'If the center is $(h, k)$, its distance to $(0,0)$ equals $r$, so $h^2 + k^2 = r^2$, which is a circle of radius $r$ centered at the origin.',
      },
      {
        id: 'mco-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Pairwise Line Intersections',
        statement:
          'Consider the lines $L_1: 5x - 2y = 1$, $L_2$: passing through $(0, 1)$ and $(100, 101)$, and $L_3$: passing through $(1, 11)$ parallel to $-\\hat{i} + 2\\hat{j}$. If $A = (L_1 \\cap L_2) \\cup (L_2 \\cap L_3) \\cup (L_3 \\cap L_1)$, find $|A|$.',
        options: [
          '$3$',
          '$0$',
          '$1$',
          '$2$',
        ],
        correctIndex: 0,
        explanation:
          '$L_2$ is $y = x + 1$ (slope $1$) and $L_3$ is $y = -2x + 13$ (slope $-2$), while $L_1$ has slope $5/2$. Solving pairs gives $L_1 \\cap L_2 = (1, 2)$, $L_2 \\cap L_3 = (4, 5)$, and $L_3 \\cap L_1 = (3, 7)$ — $3$ distinct points.',
      },
      {
        id: 'mco-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Parabola Focus-Directrix Locus',
        statement:
          'Let $A$ be the set of points in the $XY$-plane equidistant from $P(-1, 0)$ and $Q(1, 0)$, and $B$ be the set of points equidistant from line $A$ and point $Q$. If $(5, y) \\in B$, what is $y^2$?',
        options: [
          '$9$',
          '$1$',
          '$4$',
          '$16$',
        ],
        correctIndex: 0,
        explanation:
          '$A$ is the perpendicular bisector of $PQ$, namely the line $x = 0$. A point $(5, y) \\in B$ satisfies distance to $x = 0$ equals distance to $Q(1, 0)$: $5 = \\sqrt{(5-1)^2 + y^2} \\implies 25 = 16 + y^2 \\implies y^2 = 9$.',
      },
      {
        id: 'mco-12',
        category: 'iat_level',
        topic: 'Shifting of Origin',
        statement:
          'The origin of a Cartesian system is shifted to $(1, -2)$ without rotating axes. Find the new coordinates of the point $(3, 4)$.',
        options: [
          '$(2, 6)$',
          '$(4, 2)$',
          '$(2, 2)$',
          '$(4, 6)$',
        ],
        correctIndex: 0,
        explanation:
          '$X = x - h = 3 - 1 = 2$ and $Y = y - k = 4 - (-2) = 6$, giving $(2, 6)$.',
      },
      {
        id: 'mco-13',
        category: 'iat_level',
        topic: 'Removing Linear Terms via Shift',
        statement:
          'To which point $(h, k)$ must the origin be shifted (keeping axes parallel) so that the curve $xy - 2x + 3y - 6 = 0$ contains no first-degree terms in $X$ and $Y$?',
        options: [
          '$(-3, 2)$',
          '$(3, -2)$',
          '$(2, -3)$',
          '$(-2, 3)$',
        ],
        correctIndex: 0,
        explanation:
          'Factoring gives $(x + 3)(y - 2) = 0$. Setting $X = x + 3$ and $Y = y - 2$ converts the equation to $XY = 0$ with no linear terms, corresponding to shifting the origin to $(h, k) = (-3, 2)$.',
      },
      {
        id: 'mco-14',
        category: 'iat_level',
        topic: 'Angle Between Lines',
        statement:
          'Find the acute angle between the lines $y = \\sqrt{3}x + 4$ and $y = \\dfrac{1}{\\sqrt{3}}x - 2$.',
        options: [
          '$30^\\circ$',
          '$45^\\circ$',
          '$60^\\circ$',
          '$90^\\circ$',
        ],
        correctIndex: 0,
        explanation:
          '$\\tan\\theta = \\left|\\frac{\\sqrt{3} - 1/\\sqrt{3}}{1 + 1}\\right| = \\frac{2/\\sqrt{3}}{2} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$.',
      },
      {
        id: 'mco-15',
        category: 'iat_level',
        topic: 'Distance Between Parallel Lines',
        statement:
          'Find the perpendicular distance between the parallel lines $3x + 4y - 9 = 0$ and $6x + 8y - 15 = 0$.',
        options: [
          '$0.6$',
          '$0.3$',
          '$1.5$',
          '$3.0$',
        ],
        correctIndex: 1,
        explanation:
          'Rewriting the second line as $3x + 4y - 7.5 = 0$, $d = \\frac{|-9 - (-7.5)|}{\\sqrt{3^2 + 4^2}} = \\frac{1.5}{5} = 0.3$.',
      },
      {
        id: 'mco-16',
        category: 'iat_level',
        topic: 'Bisected Intercept Line Equation',
        statement:
          'A straight line passes through $(1, 2)$ such that the segment intercepted between the coordinate axes is bisected at $(1, 2)$. Find its equation.',
        options: [
          '$2x + y = 4$',
          '$x + 2y = 5$',
          '$2x - y = 0$',
          '$x - 2y = -3$',
        ],
        correctIndex: 0,
        explanation:
          'With intercepts $(a, 0)$ and $(0, b)$, midpoint $\\left(\\frac{a}{2}, \\frac{b}{2}\\right) = (1, 2) \\implies a = 2, b = 4$. Thus $\\frac{x}{2} + \\frac{y}{4} = 1 \\implies 2x + y = 4$.',
      },
      {
        id: 'mco-17',
        category: 'iat_level',
        topic: 'Concurrency of Three Lines',
        statement:
          'The lines $2x + y - 3 = 0$, $5x + ky - 3 = 0$, and $3x - y - 2 = 0$ are concurrent. Find $k$.',
        options: [
          '$2$',
          '$3$',
          '$-2$',
          '$-3$',
        ],
        correctIndex: 2,
        explanation:
          'Solving $2x + y = 3$ and $3x - y = 2$ gives $(1, 1)$. Substituting into $5x + ky - 3 = 0$ yields $5 + k - 3 = 0 \\implies k = -2$.',
      },
      {
        id: 'mco-18',
        category: 'iat_level',
        topic: 'Equilateral Triangle Altitude & Line',
        statement:
          'An equilateral triangle has one vertex at the origin $(0, 0)$ and its opposite side along $x + y = 2$. What is the side length of the triangle?',
        options: [
          '$\\sqrt{\\dfrac{2}{3}}$',
          '$\\sqrt{\\dfrac{8}{3}}$',
          '$\\sqrt{\\dfrac{4}{3}}$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          'The altitude from $(0,0)$ to $x+y-2=0$ is $h = \\frac{|-2|}{\\sqrt{2}} = \\sqrt{2}$. Since $h = \\frac{\\sqrt{3}}{2}s$, the side length is $s = \\frac{2\\sqrt{2}}{\\sqrt{3}} = \\sqrt{\\frac{8}{3}}$.',
      },
      {
        id: 'mco-19',
        category: 'iat_level',
        topic: 'Point Reflection Across a Line',
        statement:
          'Find the image of the point $(3, 8)$ across the line $x + 3y = 7$.',
        options: [
          '$(-1, -4)$',
          '$(1, 4)$',
          '$(-3, -8)$',
          '$(5, 2)$',
        ],
        correctIndex: 0,
        explanation:
          'Using $\\frac{X - 3}{1} = \\frac{Y - 8}{3} = \\frac{-2(3 + 24 - 7)}{1^2 + 3^2} = -4$ gives $X = -1$ and $Y = 8 - 12 = -4$.',
      },
      {
        id: 'mco-20',
        category: 'iat_level',
        topic: 'Circle Center & Radius',
        statement:
          'Find the center and radius of the circle $x^2 + y^2 - 4x + 6y - 12 = 0$.',
        options: [
          '$(2, -3),\\ r = 5$',
          '$(-2, 3),\\ r = 5$',
          '$(2, -3),\\ r = 25$',
          '$(4, -6),\\ r = 7$',
        ],
        correctIndex: 0,
        explanation:
          'Completing the square gives $(x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25$, so center is $(2, -3)$ and radius is $5$.',
      },
      {
        id: 'mco-21',
        category: 'iat_level',
        topic: 'Degenerate Conic Classification',
        statement:
          'What does the equation $x^2 + y^2 - 2x + 4y + 5 = 0$ represent in the Cartesian plane?',
        options: [
          'A circle of radius $5$',
          'A circle passing through the origin',
          'A degenerate point circle $(1, -2)$',
          'An empty (imaginary) locus',
        ],
        correctIndex: 2,
        explanation:
          'Completing the square yields $(x - 1)^2 + (y + 2)^2 = 0$, which is satisfied only by the single point $(1, -2)$.',
      },
      {
        id: 'mco-22',
        category: 'iat_level',
        topic: 'Circle Intercepts on Axes',
        statement:
          'Find the length of the intercept cut off by the circle $x^2 + y^2 - 10x + 8y + 9 = 0$ on the $x$-axis.',
        options: [
          '$4$',
          '$6$',
          '$8$',
          '$10$',
        ],
        correctIndex: 2,
        keyFormula: '$x$-intercept length $= 2\\sqrt{g^2 - c}$',
        explanation:
          'Setting $y = 0$ gives $x^2 - 10x + 9 = (x-1)(x-9) = 0$, so the chord along the $x$-axis runs from $1$ to $9$, having length $8$.',
      },
      {
        id: 'mco-23',
        category: 'iat_level',
        topic: 'Circle Touching Axes & Chord Intercept',
        statement:
          'A circle touches the $y$-axis at $(0, 4)$ and cuts an intercept of length $6$ on the $x$-axis. Find all possible centers of this circle.',
        options: [
          '$(\\pm 4, 5)$',
          '$(\\pm 5, 4)$',
          '$(0, 4)$',
          '$(\\pm 3, 4)$',
        ],
        correctIndex: 1,
        explanation:
          'Touching the $y$-axis at $(0, 4)$ forces center $(h, 4)$ and radius $r = |h|$. By Pythagoras, $r^2 = 4^2 + (6/2)^2 = 16 + 9 = 25 \\implies h = \\pm 5$. Centers are $(\\pm 5, 4)$.',
      },
      {
        id: 'mco-24',
        category: 'iat_level',
        topic: 'Orthogonal Circles Condition',
        statement:
          'The circles $x^2 + y^2 - 2x + 6y + c = 0$ and $x^2 + y^2 + 4x - 2y + 6 = 0$ intersect orthogonally. Find $c$.',
        options: [
          '$16$',
          '$-16$',
          '$8$',
          '$-8$',
        ],
        correctIndex: 1,
        keyFormula: 'Orthogonality: $2(g_1 g_2 + f_1 f_2) = c_1 + c_2$',
        explanation:
          'With $(g_1, f_1) = (-1, 3)$ and $(g_2, f_2) = (2, -1)$, $2(-2 - 3) = c + 6 \\implies -10 = c + 6 \\implies c = -16$.',
      },
      {
        id: 'mco-25',
        category: 'iat_level',
        topic: 'Shifted Parabola Directrix',
        statement:
          'Find the equation of the directrix of the parabola $x^2 + 4x + 4y + 8 = 0$.',
        options: [
          '$x = 0$',
          '$y = 0$',
          '$y = -1$',
          '$x = -1$',
        ],
        correctIndex: 1,
        explanation:
          'Completing the square gives $(x + 2)^2 = -4(y + 1)$, a downward parabola with vertex $(-2, -1)$ and $a = 1$. Its directrix is $y + 1 = 1 \\implies y = 0$.',
      },
      {
        id: 'mco-26',
        category: 'iat_level',
        topic: 'Parabola Latus Rectum Triangle',
        statement:
          'What is the area of the triangle formed by the vertex of the parabola $y^2 = 8x$ and the two endpoints of its latus rectum?',
        options: [
          '$4$',
          '$8$',
          '$16$',
          '$32$',
        ],
        correctIndex: 1,
        explanation:
          'Here $4a = 8 \\implies a = 2$. The endpoints of the latus rectum are $(2, \\pm 4)$, giving base $8$ and height $2$, so area $= \\frac{1}{2}(8)(2) = 8$.',
      },
      {
        id: 'mco-27',
        category: 'iat_level',
        topic: 'Ellipse Eccentricity from Foci & Latus Rectum',
        statement:
          'For an ellipse, the distance between its two foci equals the length of its latus rectum. What is its eccentricity $e$?',
        options: [
          '$\\dfrac{\\sqrt{5} - 1}{2}$',
          '$\\dfrac{\\sqrt{5} + 1}{2}$',
          '$\\dfrac{1}{\\sqrt{2}}$',
          '$\\dfrac{\\sqrt{3}}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Equating $2ae = \\frac{2b^2}{a}$ gives $e = \\frac{b^2}{a^2} = 1 - e^2 \\implies e^2 + e - 1 = 0$. Since $e \\in (0, 1)$, $e = \\frac{\\sqrt{5}-1}{2}$.',
      },
      {
        id: 'mco-28',
        category: 'iat_level',
        topic: 'Ellipse Through Given Points',
        statement:
          'An ellipse centered at the origin with its major axis along the $x$-axis passes through $(4, 3)$ and $(6, 2)$. Find its eccentricity.',
        options: [
          '$\\dfrac{\\sqrt{3}}{2}$',
          '$\\dfrac{2}{3}$',
          '$\\dfrac{\\sqrt{5}}{2}$',
          '$\\dfrac{\\sqrt{13}}{5}$',
        ],
        correctIndex: 0,
        explanation:
          'Substituting into $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ with $u = 1/a^2, v = 1/b^2$ gives $16u + 9v = 1$ and $36u + 4v = 1$, solving to $u = \\frac{1}{52}, v = \\frac{1}{13}$. Thus $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$.',
      },
      {
        id: 'mco-29',
        category: 'iat_level',
        topic: 'Ellipse Director Circle',
        statement:
          'Find the locus of the point of intersection of two mutually perpendicular tangents to the ellipse $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$.',
        options: [
          '$x^2 + y^2 = 7$',
          '$x^2 + y^2 = 25$',
          '$x^2 + y^2 = 16$',
          '$x^2 + y^2 = 9$',
        ],
        correctIndex: 1,
        keyFormula: 'Director circle of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$: $x^2 + y^2 = a^2 + b^2$',
        explanation:
          'The director circle of the ellipse has equation $x^2 + y^2 = a^2 + b^2 = 16 + 9 = 25$.',
      },
      {
        id: 'mco-30',
        category: 'iat_level',
        topic: 'Hyperbola & Conjugate Eccentricity',
        statement:
          'If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola respectively, evaluate $\\dfrac{1}{e_1^2} + \\dfrac{1}{e_2^2}$.',
        options: [
          '$1$',
          '$2$',
          '$e_1 e_2$',
          '$e_1^2 + e_2^2$',
        ],
        correctIndex: 0,
        explanation:
          'Since $e_1^2 = 1 + \\frac{b^2}{a^2} = \\frac{a^2+b^2}{a^2}$ and $e_2^2 = \\frac{a^2+b^2}{b^2}$, $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a^2 + b^2}{a^2 + b^2} = 1$.',
      },
      {
        id: 'mco-31',
        category: 'iat_level',
        topic: 'Hyperbola Asymptotes Angle',
        statement:
          'What is the acute angle between the asymptotes of the hyperbola $9x^2 - 16y^2 = 144$?',
        options: [
          '$2\\tan^{-1}\\!\\left(\\dfrac{4}{3}\\right)$',
          '$2\\tan^{-1}\\!\\left(\\dfrac{3}{4}\\right)$',
          '$\\tan^{-1}\\!\\left(\\dfrac{4}{3}\\right)$',
          '$\\tan^{-1}\\!\\left(\\dfrac{3}{4}\\right)$',
        ],
        correctIndex: 1,
        explanation:
          'Writing $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ gives $a = 4, b = 3$, so the asymptotes are $y = \\pm \\frac{3}{4}x$, forming an acute angle $2\\tan^{-1}\\left(\\frac{3}{4}\\right)$.',
      },
      {
        id: 'mco-32',
        category: 'iat_level',
        topic: 'Hyperbola Tangency Condition',
        statement:
          'The straight line $y = mx + c$ touches the hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ if and only if:',
        options: [
          '$c^2 = a^2 m^2 + b^2$',
          '$c^2 = a^2 m^2 - b^2$',
          '$c^2 = b^2 m^2 - a^2$',
          '$c^2 = a^2 + b^2 m^2$',
        ],
        correctIndex: 1,
        explanation:
          'Substituting $y = mx + c$ gives $(b^2 - a^2 m^2)x^2 - 2a^2 mcx - a^2(b^2 + c^2) = 0$; setting its discriminant to zero reduces to $c^2 = a^2 m^2 - b^2$.',
      },
      {
        id: 'mco-33',
        category: 'challenger',
        topic: 'Degenerate Pair of Intersecting Lines',
        statement:
          'The general second-degree equation $2x^2 + xy - y^2 + kx + 6y - 9 = 0$ represents a pair of straight lines. Find $k$.',
        options: [
          '$-1$',
          '$3$',
          '$-3$',
          '$1$',
        ],
        correctIndex: 2,
        explanation:
          'Applying $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ with $a=2, b=-1, c=-9, h=\\frac{1}{2}, f=3, g=\\frac{k}{2}$ gives $18 + \\frac{3k}{2} - 18 + \\frac{k^2}{4} + \\frac{9}{4} = 0 \\implies k^2 + 6k + 9 = 0 \\implies k = -3$.',
      },
      {
        id: 'mco-34',
        category: 'challenger',
        topic: 'Common Tangent to Circle & Parabola',
        statement:
          'Which of the following lines is a common tangent to both the circle $x^2 + y^2 = 2$ and the parabola $y^2 = 8x$?',
        options: [
          '$y = 2x + 1$',
          '$y = x - 2$',
          '$y = x + 2$',
          '$y = -x + 1$',
        ],
        correctIndex: 2,
        explanation:
          'A tangent to $y^2 = 8x$ ($a = 2$) is $y = mx + \\frac{2}{m}$. Distance from $(0,0)$ equals $\\sqrt{2} \\implies \\frac{4}{m^2(1+m^2)} = 2 \\implies m^4 + m^2 - 2 = 0 \\implies m^2 = 1 \\implies m = \\pm 1$, giving $y = \\pm(x + 2)$.',
      },
      {
        id: 'mco-35',
        category: 'challenger',
        topic: 'Common Tangent to Two Parabolas',
        statement:
          'Find the equation of the common tangent to the parabolas $y^2 = 4x$ and $x^2 = -32y$.',
        options: [
          '$x + 2y - 4 = 0$',
          '$x - 2y + 4 = 0$',
          '$2x - y + 4 = 0$',
          '$x - 2y - 4 = 0$',
        ],
        correctIndex: 1,
        explanation:
          'Tangent to $y^2 = 4x$ is $y = mx + \\frac{1}{m}$. Substituting into $x^2 = -32y$ gives $x^2 + 32mx + \\frac{32}{m} = 0$; zero discriminant requires $1024m^2 = \\frac{128}{m} \\implies m^3 = \\frac{1}{8} \\implies m = \\frac{1}{2}$, yielding $y = \\frac{1}{2}x + 2 \\implies x - 2y + 4 = 0$.',
      },
      {
        id: 'mco-36',
        category: 'challenger',
        topic: 'Shortest Distance Between Conics',
        statement:
          'Find the shortest distance between the parabola $y^2 = 4x$ and the circle $x^2 + y^2 - 24y + 128 = 0$.',
        options: [
          '$4\\sqrt{5} + 4$',
          '$4\\sqrt{5} - 4$',
          '$2\\sqrt{5} - 2$',
          '$4\\sqrt{5}$',
        ],
        correctIndex: 1,
        explanation:
          'Circle is $x^2 + (y - 12)^2 = 16$, center $C(0, 12)$ and radius $4$. Along the common normal at $P(t^2, 2t)$ of the parabola ($y + tx = 2t + t^3$), passing through $C(0, 12)$ gives $t^3 + 2t - 12 = 0 \\implies t = 2$, so $P = (4, 4)$. Distance $CP = \\sqrt{4^2 + 8^2} = 4\\sqrt{5}$, and shortest curve-to-curve distance is $4\\sqrt{5} - 4$.',
      },
      {
        id: 'mco-37',
        category: 'challenger',
        topic: 'Locus of Focal Chord Midpoint',
        statement:
          'Find the locus of the midpoint of a focal chord of the parabola $y^2 = 4ax$.',
        options: [
          '$y^2 = a(x - a)$',
          '$y^2 = 2a(x - a)$',
          '$y^2 = 4a(x - a)$',
          '$x^2 = 2a(y - a)$',
        ],
        correctIndex: 1,
        explanation:
          'Chord with midpoint $(h, k)$ has equation $T = S_1$: $ky - 2a(x + h) = k^2 - 4ah$. Passing through the focus $(a, 0)$ yields $-2a^2 - 2ah = k^2 - 4ah \\implies k^2 = 2a(h - a)$, giving $y^2 = 2a(x - a)$.',
      },
      {
        id: 'mco-38',
        category: 'challenger',
        topic: 'Triangle Inscribed in Parabola',
        statement:
          'An equilateral triangle is inscribed in the parabola $y^2 = 4ax$ with one vertex at the origin. What is the side length of this triangle?',
        options: [
          '$4a\\sqrt{3}$',
          '$8a\\sqrt{3}$',
          '$2a\\sqrt{3}$',
          '$16a\\sqrt{3}$',
        ],
        correctIndex: 1,
        explanation:
          'By symmetry the other vertices are $(at^2, \\pm 2at)$, giving $\\frac{2at}{at^2} = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\implies t = 2\\sqrt{3}$. The vertical side has length $4at = 8a\\sqrt{3}$.',
      },
      {
        id: 'mco-39',
        category: 'challenger',
        topic: 'Normal Distance on Ellipse',
        statement:
          'A normal is drawn to the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$ at a variable point $P$. What is the maximum perpendicular distance from the origin to this normal?',
        options: [
          '$2$',
          '$4$',
          '$5$',
          '$8$',
        ],
        correctIndex: 0,
        explanation:
          'The normal at $(a\\cos\\theta, b\\sin\\theta)$ is $ax\\sec\\theta - by\\csc\\theta = a^2 - b^2$, whose distance from $(0,0)$ is $\\frac{a^2 - b^2}{\\sqrt{a^2\\sec^2\\theta + b^2\\csc^2\\theta}}$. Since $\\min(a^2\\sec^2\\theta + b^2\\csc^2\\theta) = (a + b)^2$ (attained when $\\tan^2\\theta = b/a$), the maximum distance is $\\frac{a^2 - b^2}{a + b} = a - b = 5 - 3 = 2$.',
      },
      {
        id: 'mco-40',
        category: 'challenger',
        topic: 'Family of Concurrent Lines',
        statement:
          'A variable line $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ moves so that $\\dfrac{1}{a} + \\dfrac{1}{b} = k$ (for a fixed constant $k \\neq 0$). What fixed geometric constraint does this line always satisfy?',
        options: [
          'It always touches a fixed circle',
          'It always passes through the fixed point $\\left(\\dfrac{1}{k}, \\dfrac{1}{k}\\right)$',
          'It always remains parallel to a fixed line',
          'It sweeps a tangent to a fixed parabola',
        ],
        correctIndex: 1,
        explanation:
          'Dividing $\\frac{1}{a} + \\frac{1}{b} = k$ by $k$ yields $\\frac{1/k}{a} + \\frac{1/k}{b} = 1$, proving that $(x, y) = \\left(\\frac{1}{k}, \\frac{1}{k}\\right)$ lies on every line in the family.',
      },
    ],
  },

  'math-3d': {
    chapterLabel: 'Chapter 08',
    title: 'Three-Dimensional Geometry — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (28 IAT-Level, 2 Official IAT PYQs, 10 Challengers) covering 3D distance and section formulas, direction cosines and ratios, lines and skew-line shortest distance, planes, angles between lines/planes, and coplanarity.',
    storageKey: 'imp_q_math_3d_v2',
    questions: [
      {
        id: 'm3d-1',
        category: 'iat_level',
        topic: 'Direction Ratios & Angle Between Lines',
        statement:
          'Let $A(1, -2, 3)$ and $B(4, 2, -9)$ be two points in space, and let line $L$ have direction ratios $(2, -1, 2)$. If $\\theta$ is the acute angle between line $AB$ and line $L$, then $\\cos\\theta$ equals:',
        options: [
          '$\\dfrac{22}{39}$',
          '$\\dfrac{26}{39}$',
          '$\\dfrac{14}{39}$',
          '$\\dfrac{11}{39}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\overrightarrow{AB} = (3, 4, -12)$ with $|\\overrightarrow{AB}| = 13$, and $\\vec{d} = (2, -1, 2)$ with $|\\vec{d}| = 3$. Thus $\\cos\\theta = \\frac{|3(2) + 4(-1) + (-12)(2)|}{13 \\cdot 3} = \\frac{22}{39}$.',
      },
      {
        id: 'm3d-2',
        category: 'iat_level',
        topic: 'Plane Equation & Distance',
        statement:
          'The perpendicular distance of the point $(1, -2, 3)$ from the plane passing through $(2, 1, 0)$ and perpendicular to $2\\hat{i} - \\hat{j} + 2\\hat{k}$ is:',
        options: [
          '$\\dfrac{5}{3}$',
          '$\\dfrac{7}{3}$',
          '$3$',
          '$\\dfrac{8}{3}$',
        ],
        correctIndex: 1,
        explanation:
          'Plane equation: $2(x - 2) - (y - 1) + 2z = 0 \\implies 2x - y + 2z - 3 = 0$. Distance from $(1, -2, 3)$ is $\\frac{|2 + 2 + 6 - 3|}{\\sqrt{4 + 1 + 4}} = \\frac{7}{3}$.',
      },
      {
        id: 'm3d-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Closest Points on Skew Lines',
        statement:
          'Consider the lines $L_1 : x = 2 + \\lambda,\\ y = 3 + 2\\lambda,\\ z = 4 + 3\\lambda$ and $L_2 : x = 4 + \\mu,\\ y = 4,\\ z = 4 + \\mu$. If $(2, 3, 4)$ is the point of $L_1$ closest to $L_2$, then which point of $L_2$ is closest to $L_1$?',
        options: [
          '$(3, 4, 3)$',
          '$(3, 4, 4)$',
          '$(5, 4, 5)$',
          '$(4, 4, 4)$',
        ],
        correctIndex: 0,
        explanation:
          'The segment from $P_1(2,3,4)$ to $P_2(4+\\mu, 4, 4+\\mu)$ is $(\\mu+2, 1, \\mu)$, which is orthogonal to $L_2$\'s direction $(1, 0, 1)$: $2\\mu + 2 = 0 \\implies \\mu = -1 \\implies P_2 = (3, 4, 3)$.',
      },
      {
        id: 'm3d-4',
        category: 'challenger',
        topic: 'Intersection of 3D Lines',
        statement:
          'If the two lines $\\dfrac{x - 1}{2} = \\dfrac{y + 1}{3} = \\dfrac{z - 1}{4}$ and $\\dfrac{x - 3}{1} = \\dfrac{y - k}{2} = \\dfrac{z}{1}$ intersect at a point, then $k$ equals:',
        options: [
          '$\\dfrac{2}{9}$',
          '$\\dfrac{9}{2}$',
          '$5$',
          '$\\dfrac{7}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'Coplanarity requires $\\det\\begin{pmatrix} 2 & k+1 & -1 \\\\ 2 & 3 & 4 \\\\ 1 & 2 & 1 \\end{pmatrix} = 0 \\implies -10 + 2(k+1) - 1 = 0 \\implies k = \\frac{9}{2}$.',
      },
      {
        id: 'm3d-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Plane Normal to Line of Intersection',
        statement:
          'Let $P_1: x + y + z = 1$ and $P_2: 2x + y + z = 3$ be two planes, and let $L$ be their line of intersection. Which equation represents the plane passing through $(1, 2, 1)$ and normal to $L$?',
        options: [
          '$y - z = 1$',
          '$x + z = 2$',
          '$x + 2y + z = 6$',
          '$x + y + 2z = 5$',
        ],
        correctIndex: 0,
        explanation:
          'The direction of $L$ is $\\vec{n}_1 \\times \\vec{n}_2 = (1, 1, 1) \\times (2, 1, 1) = (0, 1, -1)$. This serves as the normal to the required plane through $(1, 2, 1)$: $0(x-1) + 1(y-2) - 1(z-1) = 0 \\implies y - z = 1$.',
      },
      {
        id: 'm3d-6',
        category: 'iat_level',
        topic: 'Distance from Coordinate Axes',
        statement:
          'Find the perpendicular distance of the point $P(3, 4, 5)$ from the $y$-axis.',
        options: [
          '$3$',
          '$4$',
          '$\\sqrt{34}$',
          '$\\sqrt{41}$',
        ],
        correctIndex: 2,
        explanation:
          'The foot of the perpendicular from $P(3,4,5)$ onto the $y$-axis is $(0,4,0)$, so the distance is $\\sqrt{3^2 + 5^2} = \\sqrt{34}$.',
      },
      {
        id: 'm3d-7',
        category: 'iat_level',
        topic: '3D Section Formula & Coordinate Planes',
        statement:
          'In what ratio does the $yz$-plane divide the line segment joining $A(1, 2, 3)$ and $B(4, -1, 5)$?',
        options: [
          '$1:4$ internally',
          '$1:4$ externally',
          '$4:1$ internally',
          '$4:1$ externally',
        ],
        correctIndex: 1,
        explanation:
          'On the $yz$-plane, $x = 0$. By section formula, $\\frac{k(4) + 1(1)}{k + 1} = 0 \\implies k = -\\frac{1}{4}$, denoting external division in the ratio $1 : 4$.',
      },
      {
        id: 'm3d-8',
        category: 'iat_level',
        topic: 'Centroid in 3D Space',
        statement:
          'If the origin $(0, 0, 0)$ is the centroid of $\\triangle ABC$ with vertices $A(a, 1, 3)$, $B(-2, b, -5)$, and $C(4, 7, c)$, find $(a, b, c)$.',
        options: [
          '$(-2, -8, 2)$',
          '$(2, 8, -2)$',
          '$(-2, 8, 2)$',
          '$(2, -8, -2)$',
        ],
        correctIndex: 0,
        explanation:
          'Equating centroid coordinates to $0$: $a - 2 + 4 = 0 \\implies a = -2$; $1 + b + 7 = 0 \\implies b = -8$; $3 - 5 + c = 0 \\implies c = 2$.',
      },
      {
        id: 'm3d-9',
        category: 'iat_level',
        topic: 'Direction Cosines from Angles',
        statement:
          'A line makes angles $90^\\circ$, $135^\\circ$, and $45^\\circ$ with the positive $x, y, z$-axes respectively. What are its direction cosines?',
        options: [
          '$\\left(0, \\dfrac{1}{\\sqrt{2}}, -\\dfrac{1}{\\sqrt{2}}\\right)$',
          '$\\left(0, -\\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{2}}\\right)$',
          '$\\left(1, -\\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{\\sqrt{2}}\\right)$',
          '$\\left(0, \\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\right)$',
        ],
        correctIndex: 1,
        explanation:
          '$(\\cos 90^\\circ, \\cos 135^\\circ, \\cos 45^\\circ) = \\left(0, -\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$.',
      },
      {
        id: 'm3d-10',
        category: 'iat_level',
        topic: 'Cartesian Equation of a 3D Line',
        statement:
          'Find the Cartesian equation of the line passing through $(1, 2, -4)$ and parallel to $3\\hat{i} - 2\\hat{j} + 5\\hat{k}$.',
        options: [
          '$\\dfrac{x - 1}{3} = \\dfrac{y - 2}{-2} = \\dfrac{z + 4}{5}$',
          '$\\dfrac{x + 1}{3} = \\dfrac{y + 2}{-2} = \\dfrac{z - 4}{5}$',
          '$\\dfrac{x - 3}{1} = \\dfrac{y + 2}{2} = \\dfrac{z - 5}{-4}$',
          '$\\dfrac{x - 1}{3} = \\dfrac{y - 2}{5} = \\dfrac{z + 4}{-2}$',
        ],
        correctIndex: 0,
        explanation:
          'Symmetric form through $(x_1, y_1, z_1)$ with direction ratios $(a, b, c)$ is $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}$.',
      },
      {
        id: 'm3d-11',
        category: 'iat_level',
        topic: 'Perpendicular 3D Lines',
        statement:
          'The lines $\\dfrac{x - 1}{-3} = \\dfrac{y - 2}{2k} = \\dfrac{z - 3}{2}$ and $\\dfrac{x - 1}{3k} = \\dfrac{y - 1}{1} = \\dfrac{z - 6}{-5}$ are perpendicular. Find $k$.',
        options: [
          '$\\dfrac{10}{7}$',
          '$-\\dfrac{7}{10}$',
          '$\\dfrac{7}{10}$',
          '$-\\dfrac{10}{7}$',
        ],
        correctIndex: 3,
        explanation:
          'Dot product of direction vectors vanishes: $(-3)(3k) + (2k)(1) + 2(-5) = 0 \\implies -7k - 10 = 0 \\implies k = -\\frac{10}{7}$.',
      },
      {
        id: 'm3d-12',
        category: 'iat_level',
        topic: 'Line Crossing Coordinate Plane',
        statement:
          'Find the coordinates of the point where the line joining $A(3, 4, 1)$ and $B(5, 1, 6)$ intersects the $XY$-plane.',
        options: [
          '$\\left(\\dfrac{13}{5}, \\dfrac{23}{5}, 0\\right)$',
          '$\\left(\\dfrac{17}{5}, \\dfrac{21}{5}, 0\\right)$',
          '$(1, 2, 0)$',
          '$\\left(\\dfrac{13}{5}, \\dfrac{26}{5}, 0\\right)$',
        ],
        correctIndex: 0,
        explanation:
          'Line parametric form is $(3 + 2t, 4 - 3t, 1 + 5t)$. On $XY$-plane, $z = 1 + 5t = 0 \\implies t = -\\frac{1}{5}$, giving $x = 3 - \\frac{2}{5} = \\frac{13}{5}$ and $y = 4 + \\frac{3}{5} = \\frac{23}{5}$.',
      },
      {
        id: 'm3d-13',
        category: 'iat_level',
        topic: 'Intercept Form of a Plane',
        statement:
          'Find the equation of the plane cutting intercepts of $2, 3, 4$ on the $x, y, z$-axes respectively.',
        options: [
          '$2x + 3y + 4z = 12$',
          '$6x + 4y + 3z = 12$',
          '$2x + 3y + 4z = 1$',
          '$x + y + z = 9$',
        ],
        correctIndex: 1,
        explanation:
          'Using $\\frac{x}{2} + \\frac{y}{3} + \\frac{z}{4} = 1$ and multiplying through by $12$ gives $6x + 4y + 3z = 12$.',
      },
      {
        id: 'm3d-14',
        category: 'iat_level',
        topic: 'Plane from Intercept Centroid',
        statement:
          'A plane meets the coordinate axes at $A, B, C$ such that the centroid of $\\triangle ABC$ is $(1, 2, 3)$. Find the equation of the plane.',
        options: [
          '$\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 1$',
          '$6x + 3y + 2z = 18$',
          '$x + 2y + 3z = 14$',
          '$3x + 2y + z = 10$',
        ],
        correctIndex: 1,
        explanation:
          'Intercepts $(a, b, c)$ satisfy $(a/3, b/3, c/3) = (1, 2, 3) \\implies a = 3, b = 6, c = 9$. Then $\\frac{x}{3} + \\frac{y}{6} + \\frac{z}{9} = 1 \\implies 6x + 3y + 2z = 18$.',
      },
      {
        id: 'm3d-15',
        category: 'iat_level',
        topic: 'Plane Through Three Non-Collinear Points',
        statement:
          'Find the Cartesian equation of the plane passing through $(1, 1, -1)$, $(6, 4, -5)$, and $(-4, -2, 0)$.',
        options: [
          '$3x - 5y + 2 = 0$',
          '$3x - 5y + z + 2 = 0$',
          '$5x - 3y + 2 = 0$',
          '$3x + 5y + 2 = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Vectors $\\overrightarrow{AB} = (5, 3, -4)$ and $\\overrightarrow{AC} = (-5, -3, 1)$ have normal $\\overrightarrow{AB}\\times\\overrightarrow{AC} = (-9, 15, 0) \\propto (3, -5, 0)$. Substituting $(1, 1, -1)$ gives $3x - 5y + 2 = 0$.',
      },
      {
        id: 'm3d-16',
        category: 'iat_level',
        topic: 'Angle Between Two Planes',
        statement:
          'Find the acute angle between the planes $2x - y + z = 6$ and $x + y + 2z = 7$.',
        options: [
          '$\\dfrac{\\pi}{6}$',
          '$\\dfrac{\\pi}{4}$',
          '$\\dfrac{\\pi}{3}$',
          '$\\dfrac{\\pi}{2}$',
        ],
        correctIndex: 2,
        explanation:
          '$\\cos\\theta = \\frac{|(2)(1) + (-1)(1) + (1)(2)|}{\\sqrt{6}\\sqrt{6}} = \\frac{3}{6} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$.',
      },
      {
        id: 'm3d-17',
        category: 'iat_level',
        topic: 'Angle Between Line and Plane',
        statement:
          'What is the angle $\\theta$ between the line $\\dfrac{x+1}{2} = \\dfrac{y}{3} = \\dfrac{z-3}{6}$ and the plane $10x + 2y - 11z = 3$?',
        options: [
          '$\\sin^{-1}\\!\\left(\\dfrac{8}{21}\\right)$',
          '$\\cos^{-1}\\!\\left(\\dfrac{8}{21}\\right)$',
          '$\\sin^{-1}\\!\\left(\\dfrac{11}{21}\\right)$',
          '$\\cos^{-1}\\!\\left(\\dfrac{11}{21}\\right)$',
        ],
        correctIndex: 0,
        keyFormula: '$\\sin\\theta = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}$',
        explanation:
          'With $\\vec{b} = (2, 3, 6)$ ($|\\vec{b}| = 7$) and $\\vec{n} = (10, 2, -11)$ ($|\\vec{n}| = 15$), $\\sin\\theta = \\frac{|20 + 6 - 66|}{7 \\times 15} = \\frac{40}{105} = \\frac{8}{21}$.',
      },
      {
        id: 'm3d-18',
        category: 'iat_level',
        topic: 'Distance from Origin to Plane',
        statement:
          'Find the perpendicular distance of the plane $2x - 3y + 6z + 14 = 0$ from the origin.',
        options: [
          '$14$',
          '$2$',
          '$7$',
          '$\\dfrac{14}{\\sqrt{11}}$',
        ],
        correctIndex: 1,
        explanation:
          '$d = \\frac{|14|}{\\sqrt{2^2 + (-3)^2 + 6^2}} = \\frac{14}{7} = 2$.',
      },
      {
        id: 'm3d-19',
        category: 'iat_level',
        topic: 'Equidistant Points from a Plane',
        statement:
          'If $P(1, 1, p)$ and $Q(-3, 0, 1)$ are equidistant from the plane $\\vec{r}\\cdot(3\\hat{i} + 4\\hat{j} - 12\\hat{k}) + 13 = 0$, find all possible values of $p$.',
        options: [
          '$1$ only',
          '$\\dfrac{7}{3}$ only',
          '$1$ and $\\dfrac{7}{3}$',
          '$1$ and $-\\dfrac{7}{3}$',
        ],
        correctIndex: 2,
        explanation:
          'Setting $|3(1)+4(1)-12p+13| = |3(-3)+4(0)-12(1)+13|$ gives $|20 - 12p| = |-8| = 8 \\implies 12p = 12$ or $28 \\implies p \\in \\{1, \\frac{7}{3}\\}$.',
      },
      {
        id: 'm3d-20',
        category: 'iat_level',
        topic: 'Reflection of Point Across Plane',
        statement:
          'Find the image of the point $P(1, 2, 3)$ in the plane $x + y + z = 12$.',
        options: [
          '$(3, 4, 5)$',
          '$(5, 6, 7)$',
          '$(7, 8, 9)$',
          '$(4, 5, 6)$',
        ],
        correctIndex: 1,
        explanation:
          '$\\frac{x-1}{1} = \\frac{y-2}{1} = \\frac{z-3}{1} = \\frac{-2(1+2+3-12)}{1^2+1^2+1^2} = 4 \\implies (x, y, z) = (5, 6, 7)$.',
      },
      {
        id: 'm3d-21',
        category: 'iat_level',
        topic: 'Foot of Perpendicular on 3D Line',
        statement:
          'Find the coordinates of the foot of the perpendicular from $P(1, 2, 3)$ to the line $\\dfrac{x-6}{3} = \\dfrac{y-7}{2} = \\dfrac{z-7}{-2}$.',
        options: [
          '$(3, 5, 9)$',
          '$(0, 3, 11)$',
          '$(9, 9, 5)$',
          '$(6, 7, 7)$',
        ],
        correctIndex: 0,
        explanation:
          'A point $F(3t+6, 2t+7, -2t+7)$ has $\\overrightarrow{PF} = (3t+5, 2t+5, -2t+4) \\perp (3, 2, -2)$, giving $9t+15+4t+10+4t-8 = 0 \\implies 17t + 17 = 0 \\implies t = -1 \\implies F(3, 5, 9)$.',
      },
      {
        id: 'm3d-22',
        category: 'iat_level',
        topic: 'Coplanarity of Two 3D Lines',
        statement:
          'Find $k$ so that the lines $\\dfrac{x-1}{2} = \\dfrac{y-2}{3} = \\dfrac{z-3}{4}$ and $\\dfrac{x-2}{3} = \\dfrac{y-3}{4} = \\dfrac{z-4}{k}$ are coplanar.',
        options: [
          '$4$',
          '$5$',
          '$6$',
          '$3$',
        ],
        correctIndex: 1,
        explanation:
          'Coplanarity requires $\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 4 \\\\ 3 & 4 & k \\end{vmatrix} = 0 \\implies (3k-16) - (2k-12) + (8-9) = k - 5 = 0 \\implies k = 5$.',
      },
      {
        id: 'm3d-23',
        category: 'iat_level',
        topic: 'Plane Containing Coplanar Lines',
        statement:
          'The lines $\\dfrac{x-1}{2} = \\dfrac{y-2}{3} = \\dfrac{z-3}{4}$ and $\\dfrac{x-4}{5} = \\dfrac{y-1}{2} = \\dfrac{z}{1}$ are coplanar. Find the equation of the plane containing them.',
        options: [
          '$5x - 18y + 11z = 2$',
          '$5x + 18y - 11z = 2$',
          '$2x - 3y + 4z = 8$',
          '$5x - 18y + 11z = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Normal $\\vec{n} = (2,3,4)\\times(5,2,1) = (-5, 18, -11)$. Using point $(1, 2, 3)$: $-5(x-1) + 18(y-2) - 11(z-3) = 0 \\implies 5x - 18y + 11z = 2$.',
      },
      {
        id: 'm3d-24',
        category: 'iat_level',
        topic: 'Shortest Distance Between Skew Lines',
        statement:
          'Find the shortest distance between the lines $\\vec{r} = (\\hat{i}+2\\hat{j}+\\hat{k}) + \\lambda(\\hat{i}-\\hat{j}+\\hat{k})$ and $\\vec{r} = (2\\hat{i}-\\hat{j}-\\hat{k}) + \\mu(2\\hat{i}+\\hat{j}+2\\hat{k})$.',
        options: [
          '$\\dfrac{3}{\\sqrt{2}}$',
          '$3\\sqrt{2}$',
          '$\\dfrac{5}{\\sqrt{2}}$',
          '$\\dfrac{1}{\\sqrt{2}}$',
        ],
        correctIndex: 0,
        keyFormula: 'Shortest distance $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$',
        explanation:
          '$\\vec{a}_2 - \\vec{a}_1 = (1, -3, -2)$ and $\\vec{b}_1\\times\\vec{b}_2 = (1,-1,1)\\times(2,1,2) = (-3, 0, 3)$, so $|\\vec{b}_1\\times\\vec{b}_2| = 3\\sqrt{2}$ and $d = \\frac{|-3 + 0 - 6|}{3\\sqrt{2}} = \\frac{9}{3\\sqrt{2}} = \\frac{3}{\\sqrt{2}}$.',
      },
      {
        id: 'm3d-25',
        category: 'iat_level',
        topic: 'Plane Through Line of Intersection',
        statement:
          'Find the equation of the plane passing through the line of intersection of $x + y + z = 1$ and $2x + 3y + 4z = 5$, and perpendicular to $x - y + z = 0$.',
        options: [
          '$x - z + 2 = 0$',
          '$x + z - 2 = 0$',
          '$x - y + 2 = 0$',
          '$y - z + 2 = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Plane $(1+2\\lambda)x + (1+3\\lambda)y + (1+4\\lambda)z - (1+5\\lambda) = 0$ is orthogonal to $(1, -1, 1) \\implies (1+2\\lambda) - (1+3\\lambda) + (1+4\\lambda) = 0 \\implies 1 + 3\\lambda = 0 \\implies \\lambda = -\\frac{1}{3}$, yielding $x - z + 2 = 0$.',
      },
      {
        id: 'm3d-26',
        category: 'iat_level',
        topic: 'Vector Equation of Line Parallel to Planes',
        statement:
          'Find the vector equation of the line through $(1, 2, 3)$ parallel to both $\\vec{r}\\cdot(\\hat{i}-\\hat{j}+2\\hat{k})=5$ and $\\vec{r}\\cdot(3\\hat{i}+\\hat{j}+\\hat{k})=6$.',
        options: [
          '$\\vec{r} = (\\hat{i}+2\\hat{j}+3\\hat{k}) + \\lambda(-3\\hat{i}+5\\hat{j}+4\\hat{k})$',
          '$\\vec{r} = (\\hat{i}+2\\hat{j}+3\\hat{k}) + \\lambda(3\\hat{i}-5\\hat{j}+4\\hat{k})$',
          '$\\vec{r} = (\\hat{i}+2\\hat{j}+3\\hat{k}) + \\lambda(\\hat{i}+\\hat{j}+\\hat{k})$',
          '$\\vec{r} = (\\hat{i}+2\\hat{j}+3\\hat{k}) + \\lambda(-3\\hat{i}-5\\hat{j}+4\\hat{k})$',
        ],
        correctIndex: 0,
        explanation:
          'Line direction is $\\vec{n}_1 \\times \\vec{n}_2 = (1, -1, 2)\\times(3, 1, 1) = (-3, 5, 4)$.',
      },
      {
        id: 'm3d-27',
        category: 'iat_level',
        topic: 'Distance from Point to Intersection Plane',
        statement:
          'Find the perpendicular distance from $(1, 1, 1)$ to the plane passing through the intersection of $x + y + z = 1$ and $2x + 3y - z + 4 = 0$ that is parallel to the $x$-axis.',
        options: [
          '$\\dfrac{4}{\\sqrt{10}}$',
          '$\\dfrac{2}{\\sqrt{10}}$',
          '$\\dfrac{1}{\\sqrt{10}}$',
          '$\\dfrac{3}{\\sqrt{10}}$',
        ],
        correctIndex: 0,
        explanation:
          'Setting the $x$-coefficient in $(1+2\\lambda)x + (1+3\\lambda)y + (1-\\lambda)z + (4\\lambda - 1) = 0$ to zero gives $\\lambda = -\\frac{1}{2}$, yielding $y - 3z + 6 = 0$. Distance from $(1, 1, 1)$ is $\\frac{|1 - 3 + 6|}{\\sqrt{1^2 + (-3)^2}} = \\frac{4}{\\sqrt{10}}$.',
      },
      {
        id: 'm3d-28',
        category: 'iat_level',
        topic: 'Plane Perpendicular to Two Given Planes',
        statement:
          'A plane passes through $(1, 1, 1)$ and is perpendicular to $2x + y - 2z = 5$ and $3x - 6y - 2z = 7$. Find its distance from the origin.',
        options: [
          '$\\dfrac{31}{25}$',
          '$\\dfrac{31}{\\sqrt{415}}$',
          '$\\dfrac{31}{\\sqrt{325}}$',
          '$\\dfrac{31}{\\sqrt{425}}$',
        ],
        correctIndex: 3,
        explanation:
          'Normal is $(2,1,-2)\\times(3,-6,-2) = (-14, -2, -15)$, giving $14x + 2y + 15z = 31$. Distance from $(0,0,0)$ is $\\frac{31}{\\sqrt{196+4+225}} = \\frac{31}{\\sqrt{425}}$.',
      },
      {
        id: 'm3d-29',
        category: 'iat_level',
        topic: 'Angle Between Skew/Coplanar Lines',
        statement:
          'Find the shortest distance between the parallel lines $\\vec{r} = (\\hat{i} + 2\\hat{j} - 4\\hat{k}) + \\lambda(2\\hat{i} + 3\\hat{j} + 6\\hat{k})$ and $\\vec{r} = (3\\hat{i} + 3\\hat{j} - 5\\hat{k}) + \\mu(2\\hat{i} + 3\\hat{j} + 6\\hat{k})$.',
        options: [
          '$\\dfrac{\\sqrt{293}}{7}$',
          '$\\dfrac{\\sqrt{290}}{7}$',
          '$\\dfrac{\\sqrt{289}}{7}$',
          '$\\dfrac{\\sqrt{301}}{7}$',
        ],
        correctIndex: 0,
        keyFormula: 'Parallel lines distance $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$',
        explanation:
          '$\\vec{a}_2 - \\vec{a}_1 = (2, 1, -1)$ and $\\vec{b} = (2, 3, 6)$ with $|\\vec{b}| = 7$. Cross product $(2,1,-1)\\times(2,3,6) = (9, -14, 4)$, so $d = \\frac{\\sqrt{81 + 196 + 16}}{7} = \\frac{\\sqrt{293}}{7}$.',
      },
      {
        id: 'm3d-30',
        category: 'iat_level',
        topic: 'Distance from Origin to Line of Intersection',
        statement:
          'Find the perpendicular distance from the origin $(0, 0, 0)$ to the line of intersection $L$ of the planes $x + y + z - 3 = 0$ and $2x - y + z - 2 = 0$.',
        options: [
          '$\\sqrt{2}$',
          '$\\sqrt{3}$',
          '$2\\sqrt{2}$',
          '$3$',
        ],
        correctIndex: 1,
        explanation:
          'Direction $\\vec{b} = (1,1,1)\\times(2,-1,1) = (2, 1, -3)$ ($|\\vec{b}| = \\sqrt{14}$). Choosing $y=0$ gives $A(-1, 0, 4) \\in L$. Then $|\\overrightarrow{OA}\\times\\vec{b}| = |(-4, 5, -1)| = \\sqrt{42}$, so $d = \\sqrt{42/14} = \\sqrt{3}$.',
      },
      {
        id: 'm3d-31',
        category: 'iat_level',
        topic: 'Distance Measured Parallel to a Line',
        statement:
          'Find the distance of $P(3, -4, 5)$ from the plane $2x + 5y - 6z = 16$ measured parallel to the line $\\dfrac{x}{2} = \\dfrac{y}{1} = \\dfrac{z}{-2}$.',
        options: [
          '$\\dfrac{30}{7}$',
          '$\\dfrac{60}{7}$',
          '$6$',
          '$9$',
        ],
        correctIndex: 1,
        explanation:
          'Points along the parallel line from $P$ are $(3 + 2r, -4 + r, 5 - 2r)$ where distance $= |r|\\sqrt{4+1+4} = 3|r|$. Substituting into the plane gives $2(3+2r) + 5(-4+r) - 6(5-2r) = 16 \\implies 21r = 60 \\implies r = \\frac{20}{7}$, so distance is $3 \\times \\frac{20}{7} = \\frac{60}{7}$.',
      },
      {
        id: 'm3d-32',
        category: 'challenger',
        topic: 'Image of a Point in a 3D Line',
        statement:
          'Find the coordinates of the image of $P(1, 6, 3)$ with respect to the line $\\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z - 2}{3}$.',
        options: [
          '$(1, 0, 7)$',
          '$(1, 3, 5)$',
          '$(2, 0, 7)$',
          '$(-1, 0, -7)$',
        ],
        correctIndex: 0,
        explanation:
          'Foot $Q(k, 2k+1, 3k+2)$ satisfies $(k-1, 2k-5, 3k-1)\\cdot(1,2,3) = 14k - 14 = 0 \\implies k = 1$, so $Q = (1, 3, 5)$. Using midpoint relation, image $P^\\prime = 2Q - P = (1, 0, 7)$.',
      },
      {
        id: 'm3d-33',
        category: 'challenger',
        topic: 'Skew Lines Distance Inverse Problem',
        statement:
          'If the shortest distance between $\\dfrac{x-1}{\\alpha} = \\dfrac{y+1}{-1} = \\dfrac{z}{1}$ and $\\dfrac{x+1}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ is $\\sqrt{2}$, what are the possible values of $\\alpha$?',
        options: [
          '$1$ and $-\\dfrac{13}{3}$',
          '$1$ only',
          '$-\\dfrac{13}{3}$ only',
          '$2$ and $-\\dfrac{13}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'Here $\\vec{a}_2 - \\vec{a}_1 = (-2, 1, 0)$ and $\\vec{b}_1\\times\\vec{b}_2 = (\\alpha,-1,1)\\times(1,1,1) = (-2, 1-\\alpha, \\alpha+1)$, giving scalar triple product $|(-2)(-2) + 1(1-\\alpha)| = |5 - \\alpha|$. Setting $\\frac{(5-\\alpha)^2}{4 + (1-\\alpha)^2 + (\\alpha+1)^2} = 2$ gives $(5-\\alpha)^2 = 2(6 + 2\\alpha^2) \\implies 3\\alpha^2 + 10\\alpha - 13 = 0 \\implies (\\alpha-1)(3\\alpha+13)=0 \\implies \\alpha \\in \\{1, -\\frac{13}{3}\\}$.',
      },
      {
        id: 'm3d-34',
        category: 'challenger',
        topic: 'Coplanarity Parameter Count',
        statement:
          'If the lines $\\dfrac{x-2}{1} = \\dfrac{y-3}{1} = \\dfrac{z-4}{-k}$ and $\\dfrac{x-1}{k} = \\dfrac{y-4}{2} = \\dfrac{z-5}{1}$ are coplanar, how many distinct real values can $k$ take?',
        options: [
          'Exactly two distinct values',
          'Exactly three distinct values',
          'Exactly one value',
          'No real values',
        ],
        correctIndex: 0,
        explanation:
          'Setting $\\begin{vmatrix} -1 & 1 & 1 \\\\ 1 & 1 & -k \\\\ k & 2 & 1 \\end{vmatrix} = 0$ expands to $-(1 + 2k) - (1 + k^2) + (2 - k) = -k^2 - 3k = 0 \\implies k = 0$ or $k = -3$ — exactly two distinct values.',
      },
      {
        id: 'm3d-35',
        category: 'challenger',
        topic: 'Plane Containing Line & Point',
        statement:
          'Find the equation of the plane containing the line $\\dfrac{x-1}{2} = \\dfrac{y+2}{-3} = \\dfrac{z}{5}$ and the point $(2, 4, -1)$.',
        options: [
          '$27x - 7y - 15z = 41$',
          '$27x + 7y - 15z = 41$',
          '$27x - 7y + 15z = 41$',
          '$x + 2y - z = 3$',
        ],
        correctIndex: 0,
        explanation:
          'Line passes through $A(1, -2, 0)$ with $\\vec{b} = (2, -3, 5)$, and $\\overrightarrow{AP} = (1, 6, -1)$. Normal $\\vec{n} = \\vec{b}\\times\\overrightarrow{AP} = (-27, 7, 15)$, giving $27(x-1) - 7(y+2) - 15z = 0 \\implies 27x - 7y - 15z = 41$.',
      },
      {
        id: 'm3d-36',
        category: 'challenger',
        topic: 'Distance from Point to Line-Plane Meet',
        statement:
          'Find the distance of $P(-1, -5, -10)$ from the intersection of $\\vec{r} = (2\\hat{i}-\\hat{j}+2\\hat{k}) + \\lambda(3\\hat{i}+4\\hat{j}+2\\hat{k})$ and the plane $\\vec{r}\\cdot(\\hat{i}-\\hat{j}+\\hat{k}) = 5$.',
        options: [
          '$12$',
          '$13$',
          '$14$',
          '$15$',
        ],
        correctIndex: 1,
        explanation:
          'Substituting $(2+3\\lambda, -1+4\\lambda, 2+2\\lambda)$ into $x - y + z = 5$ gives $5 + \\lambda = 5 \\implies \\lambda = 0$, so the intersection is $(2, -1, 2)$. Distance to $P(-1, -5, -10)$ is $\\sqrt{3^2 + 4^2 + 12^2} = 13$.',
      },
      {
        id: 'm3d-37',
        category: 'challenger',
        topic: 'Reflection of a 3D Line in a Plane',
        statement:
          'Let $L$ be the line $\\dfrac{x-1}{2} = \\dfrac{y-2}{3} = \\dfrac{z-3}{4}$ and $P$ be the plane $x + y + z = 3$. Which vector is parallel to the reflection of $L$ across $P$?',
        options: [
          '$(4, 3, 2)$',
          '$(2, 3, 4)$',
          '$(-4, 3, -2)$',
          '$(1, 1, 1)$',
        ],
        correctIndex: 0,
        explanation:
          'Using the vector reflection formula $\\vec{d}_{\\text{ref}} = \\vec{d} - 2\\frac{\\vec{d}\\cdot\\vec{n}}{|\\vec{n}|^2}\\vec{n}$ with $\\vec{d} = (2, 3, 4)$ and $\\vec{n} = (1, 1, 1)$ gives $\\frac{\\vec{d}\\cdot\\vec{n}}{|\\vec{n}|^2} = \\frac{9}{3} = 3$, so $\\vec{d}_{\\text{ref}} = (2,3,4) - 6(1,1,1) = (-4, -3, -2)$, which is parallel to $(4, 3, 2)$.',
      },
      {
        id: 'm3d-38',
        category: 'challenger',
        topic: '3D Intercept Locus of Variable Plane',
        statement:
          'A variable plane at constant perpendicular distance $p$ from the origin cuts the coordinate axes at $A, B, C$. Through $A, B, C$, planes are drawn parallel to the coordinate planes meeting at $Q$. Find the locus of $Q$.',
        options: [
          '$x^2 + y^2 + z^2 = p^2$',
          '$x^{-2} + y^{-2} + z^{-2} = p^{-2}$',
          '$x^{-1} + y^{-1} + z^{-1} = p^{-1}$',
          '$x^2 y^2 z^2 = p^6$',
        ],
        correctIndex: 1,
        explanation:
          'Plane $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ has origin distance $\\frac{1}{\\sqrt{a^{-2}+b^{-2}+c^{-2}}} = p \\implies a^{-2}+b^{-2}+c^{-2} = p^{-2}$. Since $Q = (a, b, c)$, replacing $(a, b, c)$ with $(x, y, z)$ gives $x^{-2} + y^{-2} + z^{-2} = p^{-2}$.',
      },
      {
        id: 'm3d-39',
        category: 'challenger',
        topic: 'Projection of Line Segment on a Line',
        statement:
          'Find the length of the projection of the segment joining $A(1, 2, -1)$ and $B(4, -2, 3)$ onto the line whose direction ratios are $2 : 1 : 2$.',
        options: [
          '$\\dfrac{10}{3}$',
          '$\\dfrac{8}{3}$',
          '$4$',
          '$\\dfrac{14}{3}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\overrightarrow{AB} = (3, -4, 4)$ and the unit direction along $(2, 1, 2)$ is $\\hat{u} = \\frac{1}{3}(2, 1, 2)$. Projection length is $|\\overrightarrow{AB}\\cdot\\hat{u}| = \\frac{|6 - 4 + 8|}{3} = \\frac{10}{3}$.',
      },
      {
        id: 'm3d-40',
        category: 'challenger',
        topic: 'Angle Between Bisector Planes',
        statement:
          'What is the angle between the two planes bisecting the dihedral angles formed by $x + 2y + 2z = 9$ and $4x - 3y + 12z + 13 = 0$?',
        options: [
          '$90^\\circ$',
          '$60^\\circ$',
          '$45^\\circ$',
          '$\\cos^{-1}\\!\\left(\\dfrac{22}{39}\\right)$',
        ],
        correctIndex: 0,
        explanation:
          'If $\\hat{n}_1$ and $\\hat{n}_2$ are the unit normal vectors of two intersecting planes, the two angle-bisector planes have normal vectors parallel to $\\hat{n}_1 + \\hat{n}_2$ and $\\hat{n}_1 - \\hat{n}_2$. Their dot product is $|\\hat{n}_1|^2 - |\\hat{n}_2|^2 = 1 - 1 = 0$, so the two bisector planes are always orthogonal ($90^\\circ$).',
      },
    ],
  },

  'math-seq': {
    chapterLabel: 'Chapter 09',
    title: 'Sequences & Series — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (26 IAT-Level, 4 Official IAT PYQs, 10 Challengers) covering arithmetic and geometric progressions, finite and infinite GP sums, AM-GM inequalities, AGP summation, telescoping series, and special power sums.',
    storageKey: 'imp_q_math_seq_v2',
    questions: [
      {
        id: 'msq-1',
        category: 'iat_level',
        topic: 'AM-GM Inequality',
        statement:
          'If $a, b, c$ are positive real numbers such that $a + 2b + 3c = 12$, then the maximum possible value of $a b^2 c^3$ is:',
        options: ['$32$', '$48$', '$64$', '$72$'],
        correctIndex: 2,
        explanation:
          'Applying $\\text{AM} \\ge \\text{GM}$ to the six numbers $\\{a, b, b, c, c, c\\}$ gives $\\frac{a + 2b + 3c}{6} = 2 \\ge (ab^2c^3)^{1/6} \\implies ab^2c^3 \\le 2^6 = 64$.',
      },
      {
        id: 'msq-2',
        category: 'iat_level',
        topic: 'Special Series Summation',
        statement:
          'The sum of the first $10$ terms of the series $1 \\cdot 2^2 + 2 \\cdot 3^2 + 3 \\cdot 4^2 + \\cdots$ is:',
        options: ['$3650$', '$3850$', '$3410$', '$4025$'],
        correctIndex: 1,
        explanation:
          '$T_k = k(k+1)^2 = k^3 + 2k^2 + k$. Summing from $k = 1$ to $10$ gives $\\sum k^3 + 2\\sum k^2 + \\sum k = 55^2 + 2(385) + 55 = 3025 + 770 + 55 = 3850$.',
      },
      {
        id: 'msq-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Sum-to-Term Recurrence',
        statement:
          'Let $a_1, a_2, a_3, \\dots$ be a sequence of real numbers and let $s_n = a_1 + a_2 + \\dots + a_n$. If $2s_n = n(c + a_n)$ for some real number $c$ and for all $n = 1, 2, 3, \\dots$, then which one of the following statements is correct?',
        options: [
          '$a_1, a_2, a_3, \\dots$ is an Arithmetic Progression',
          '$a_1, 2a_2, 3a_3, \\dots$ is an Arithmetic Progression',
          '$a_1, a_2, a_3, \\dots$ is a Geometric Progression',
          '$a_1, 2a_2, 3a_3, \\dots$ is a Geometric Progression',
        ],
        correctIndex: 0,
        explanation:
          '$n = 1$ gives $a_1 = c$. Subtracting $2s_{n-1} = (n-1)(c + a_{n-1})$ from $2s_n = n(c + a_n)$ gives $(n-2)a_n - (n-1)a_{n-1} = -c$, yielding $a_n = c + (n-1)(a_2 - c)$, an Arithmetic Progression.',
      },
      {
        id: 'msq-4',
        category: 'challenger',
        topic: 'Ratio of AP Partial Sums',
        statement:
          'Let $a_1, a_2, a_3, \\dots$ be an Arithmetic Progression with $a_1 = 1$ and common difference $d \\neq 0$, and let $S_n = \\sum_{r=1}^n a_r$. If $\\dfrac{S_{kx}}{S_x}$ is independent of $x$ for all positive integers $k$ and $x$, then $d$ equals:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 1,
        explanation:
          '$\\frac{S_{kx}}{S_x} = \\frac{k(2 - d + kxd)}{2 - d + xd}$ is independent of $x$ (with $d \\neq 0$) iff $2 - d = 0 \\implies d = 2$.',
      },
      {
        id: 'msq-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Power Means & Geometric Mean',
        statement:
          'Let $a$ and $b$ be distinct positive real numbers whose geometric mean equals $\\dfrac{a^{t-99} + b^{t-99}}{a^{t-100} + b^{t-100}}$. Then $t$ must equal:',
        options: [
          '$\\dfrac{199}{2}$',
          '$\\dfrac{99}{2}$',
          '$199$',
          '$99$',
        ],
        correctIndex: 0,
        explanation:
          'Let $p = t - 100$, so $\\frac{a^{p+1} + b^{p+1}}{a^p + b^p} = (ab)^{1/2}$. Cross-multiplying gives $a^{p+1} + b^{p+1} = a^{p+1/2}b^{1/2} + a^{1/2}b^{p+1/2} \\implies (a^{p+1/2} - b^{p+1/2})(a^{1/2} - b^{1/2}) = 0$. Since $a \\neq b$, $p + \\frac{1}{2} = 0 \\implies t - 100 = -\\frac{1}{2} \\implies t = \\frac{199}{2}$.',
      },
      {
        id: 'msq-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Finite Arithmetic Series Divisibility',
        statement:
          'The sum of $n$ consecutive terms of an arithmetic progression consisting of integers is $161$. Which of the following is a possible value of $n$?',
        options: [
          '$5$',
          '$7$',
          '$6$',
          '$8$',
        ],
        correctIndex: 1,
        explanation:
          'Here $S_n = \\frac{n}{2}[2a + (n-1)d] = 161 \\implies n[2a + (n-1)d] = 322 = 2 \\times 7 \\times 23$. Among $\\{5, 6, 7, 8\\}$, only $n = 7$ divides $322$ (giving $2a + 6d = 46$, e.g., $a = 20, d = 1$).',
      },
      {
        id: 'msq-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Geometric Compound Growth',
        statement:
          'A climate model reports the global average temperature in $2020$ was $14.9^\\circ\\text{C}$ and projects a geometric increase of $1\\%$ per year. What will the temperature be in $2035$?',
        options: [
          '$17.298^\\circ\\text{C}$',
          '$15.049^\\circ\\text{C}$',
          '$17.135^\\circ\\text{C}$',
          '$17.471^\\circ\\text{C}$',
        ],
        correctIndex: 0,
        explanation:
          'Over $15$ years ($2020$ to $2035$), $T = 14.9 \\times (1.01)^{15} \\approx 14.9 \\times 1.160969 \\approx 17.298^\\circ\\text{C}$.',
      },
      {
        id: 'msq-8',
        category: 'iat_level',
        topic: 'Ratio of AP Sums to Ratio of Terms',
        statement:
          'The ratio of the sums of the first $n$ terms of two arithmetic progressions is $(7n + 1) : (4n + 27)$. Find the ratio of their $11$th terms.',
        options: [
          '$4 : 3$',
          '$3 : 4$',
          '$7 : 4$',
          '$148 : 111$',
        ],
        correctIndex: 0,
        keyFormula: '$\\frac{T_k}{T^\\prime_k} = \\frac{S_{2k-1}}{S^\\prime_{2k-1}}$',
        explanation:
          'Since $\\frac{S_n}{S^\\prime_n} = \\frac{a_1 + \\frac{n-1}{2}d_1}{a_2 + \\frac{n-1}{2}d_2}$, setting $\\frac{n-1}{2} = 10 \\implies n = 21$ gives $\\frac{T_{11}}{T^\\prime_{11}} = \\frac{7(21) + 1}{4(21) + 27} = \\frac{148}{111} = \\frac{4}{3}$ ($37 \\times 4 = 148, 37 \\times 3 = 111$).',
      },
      {
        id: 'msq-9',
        category: 'iat_level',
        topic: 'AP Symmetric Term Property',
        statement:
          'In an Arithmetic Progression, the $p$-th term is $q$ and the $q$-th term is $p$ ($p \\neq q$). Find the $(p + q)$-th term.',
        options: [
          '$p + q$',
          '$p - q$',
          '$0$',
          '$1$',
        ],
        correctIndex: 2,
        explanation:
          'Subtracting $a + (q-1)d = p$ from $a + (p-1)d = q$ yields $(p-q)d = q - p \\implies d = -1$. Thus $a = p + q - 1$ and $T_{p+q} = a + (p+q-1)(-1) = 0$.',
      },
      {
        id: 'msq-10',
        category: 'iat_level',
        topic: 'Sum of AP via First and Last Terms',
        statement:
          'The first term of an AP is $5$, the last term is $45$, and the sum of its terms is $400$. How many terms does the AP contain?',
        options: [
          '$8$',
          '$12$',
          '$16$',
          '$20$',
        ],
        correctIndex: 2,
        explanation:
          '$S_n = \\frac{n}{2}(5 + 45) = 25n = 400 \\implies n = 16$.',
      },
      {
        id: 'msq-11',
        category: 'iat_level',
        topic: 'AP Sum & Term Swap Theorem',
        statement:
          'In an AP, $S_m = n$ and $S_n = m$ ($m \\neq n$). Find $S_{m+n}$.',
        options: [
          '$0$',
          '$-(m + n)$',
          '$m + n$',
          '$mn$',
        ],
        correctIndex: 1,
        explanation:
          'Expanding $S_m = n$ and $S_n = m$ and subtracting gives $2a(m-n) + d[(m-n)(m+n-1)] = 2(n-m) \\implies 2a + (m+n-1)d = -2$. Hence $S_{m+n} = \\frac{m+n}{2}(-2) = -(m+n)$.',
      },
      {
        id: 'msq-12',
        category: 'iat_level',
        topic: 'AP Quadratic Sum Coefficients',
        statement:
          'The sum of the first $n$ terms of an AP is $S_n = 3n^2 + 5n$. What is its common difference?',
        options: [
          '$3$',
          '$5$',
          '$6$',
          '$8$',
        ],
        correctIndex: 2,
        explanation:
          'In $S_n = \\frac{d}{2}n^2 + \\left(a - \\frac{d}{2}\\right)n$, comparing $\\frac{d}{2} = 3$ gives $d = 6$.',
      },
      {
        id: 'msq-13',
        category: 'iat_level',
        topic: 'Doubled & Tripled AP Sums',
        statement:
          'If $S_{2n} = 3S_n$ for an AP, evaluate the ratio $\\dfrac{S_{3n}}{S_n}$ (assuming $S_n \\neq 0$).',
        options: [
          '$4$',
          '$5$',
          '$6$',
          '$8$',
        ],
        correctIndex: 2,
        explanation:
          'From $n[2a + (2n-1)d] = \\frac{3n}{2}[2a + (n-1)d]$, cross-multiplying yields $2a - d = nd$. Therefore $S_n = \\frac{n}{2}(2a - d + nd) = \\frac{n}{2}(2nd) = n^2 d$, while $S_{3n} = \\frac{3n}{2}(nd + 3nd) = 6n^2 d$. Thus $S_{3n}/S_n = 6$.',
      },
      {
        id: 'msq-14',
        category: 'iat_level',
        topic: 'Convex Polygon Interior Angles in AP',
        statement:
          'The interior angles of a convex polygon are in AP with smallest angle $120^\\circ$ and common difference $5^\\circ$. Find the number of sides of the polygon.',
        options: [
          '$9$',
          '$16$',
          '$12$',
          '$9$ or $16$',
        ],
        correctIndex: 0,
        explanation:
          'Equating $\\frac{n}{2}[240 + 5(n-1)] = (n-2)180$ gives $n^2 - 25n + 144 = (n-9)(n-16) = 0$. For $n = 16$, the largest angle would be $120^\\circ + 15(5^\\circ) = 195^\\circ > 180^\\circ$, violating convexity. Thus $n = 9$.',
      },
      {
        id: 'msq-15',
        category: 'iat_level',
        topic: 'Product of GP Terms',
        statement:
          'In a Geometric Progression of positive real numbers, the $3$rd term is $4$. Find the product of the first $5$ terms.',
        options: [
          '$256$',
          '$1024$',
          '$4096$',
          '$3125$',
        ],
        correctIndex: 1,
        explanation:
          'The product $a(ar)(ar^2)(ar^3)(ar^4) = (ar^2)^5 = T_3^5 = 4^5 = 1024$.',
      },
      {
        id: 'msq-16',
        category: 'iat_level',
        topic: 'Infinite GP & Sum of Squares',
        statement:
          'The sum of an infinite geometric series is $15$ and the sum of the squares of its terms is $45$. What is its common ratio?',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{2}{3}$',
          '$\\dfrac{3}{4}$',
          '$\\dfrac{4}{5}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\frac{a}{1-r} = 15$ and $\\frac{a^2}{1-r^2} = 45$. Dividing $S^2$ by $S_{\\text{sq}}$ gives $\\frac{1+r}{1-r} = \\frac{225}{45} = 5 \\implies 1 + r = 5 - 5r \\implies 6r = 4 \\implies r = \\frac{2}{3}$.',
      },
      {
        id: 'msq-17',
        category: 'iat_level',
        topic: 'Infinite GP & Sum of Cubes',
        statement:
          'The sum of an infinite GP is $4$ and the sum of the cubes of its terms is $192$. Find its common ratio.',
        options: [
          '$\\dfrac{1}{2}$',
          '$-\\dfrac{1}{2}$',
          '$\\dfrac{1}{4}$',
          '$-\\dfrac{1}{4}$',
        ],
        correctIndex: 1,
        explanation:
          'From $\\frac{a}{1-r} = 4$ and $\\frac{a^3}{1-r^3} = 192$, substituting $a = 4(1-r)$ gives $\\frac{64(1-r)^2}{1+r+r^2} = 192 \\implies (1-r)^2 = 3(1+r+r^2) \\implies 2r^2 + 5r + 2 = (2r+1)(r+2) = 0$. Convergence ($|r|<1$) selects $r = -\\frac{1}{2}$.',
      },
      {
        id: 'msq-18',
        category: 'iat_level',
        topic: 'Quadratic from AM and GM',
        statement:
          'The AM and GM of the two roots of a quadratic equation are $8$ and $5$ respectively. Write the monic quadratic equation.',
        options: [
          '$x^2 - 16x + 25 = 0$',
          '$x^2 - 8x + 25 = 0$',
          '$x^2 - 16x + 5 = 0$',
          '$x^2 - 25x + 16 = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Sum of roots $= 2(\\text{AM}) = 16$ and product of roots $= (\\text{GM})^2 = 25$, yielding $x^2 - 16x + 25 = 0$.',
      },
      {
        id: 'msq-19',
        category: 'iat_level',
        topic: 'AM-GM Inequality for Exponentials',
        statement:
          'What is the minimum value of $2^x + 2^y$ over all real $x, y$ satisfying $x + y = 6$?',
        options: [
          '$8$',
          '$12$',
          '$16$',
          '$32$',
        ],
        correctIndex: 2,
        explanation:
          'By AM-GM, $\\frac{2^x + 2^y}{2} \\ge \\sqrt{2^{x+y}} = \\sqrt{2^6} = 8$, so $2^x + 2^y \\ge 16$ (attained at $x = y = 3$).',
      },
      {
        id: 'msq-20',
        category: 'iat_level',
        topic: 'Inserting Two Geometric Means',
        statement:
          'Let $A$ be the AM and $G_1, G_2$ be two Geometric Means inserted between positive numbers $a$ and $b$. Evaluate $\\dfrac{G_1^2}{G_2} + \\dfrac{G_2^2}{G_1}$.',
        options: [
          '$A$',
          '$2A$',
          '$\\dfrac{A}{2}$',
          '$A^2$',
        ],
        correctIndex: 1,
        explanation:
          'Since $a, G_1, G_2, b$ are in GP with common ratio $r$, $\\frac{G_1^2}{G_2} = \\frac{a^2r^2}{ar^2} = a$ and $\\frac{G_2^2}{G_1} = \\frac{a^2r^4}{ar} = ar^3 = b$. Thus the sum is $a + b = 2A$.',
      },
      {
        id: 'msq-21',
        category: 'iat_level',
        topic: 'AM, GM, HM Relationship',
        statement:
          'The AM and HM of two positive numbers are $10$ and $6.4$ respectively. Find their GM.',
        options: [
          '$8.2$',
          '$8$',
          '$32$',
          '$64$',
        ],
        correctIndex: 1,
        keyFormula: '$G^2 = A \\cdot H$ for two positive numbers',
        explanation:
          '$G = \\sqrt{A \\cdot H} = \\sqrt{10 \\times 6.4} = \\sqrt{64} = 8$.',
      },
      {
        id: 'msq-22',
        category: 'iat_level',
        topic: 'Logarithms & Harmonic Progression',
        statement:
          'If $a, b, c > 0$ ($a, b, c \\neq 1$) are distinct numbers in GP and $x > 1$, then $\\log_a x, \\log_b x, \\log_c x$ are in:',
        options: [
          'AP',
          'GP',
          'HP',
          'AGP',
        ],
        correctIndex: 2,
        explanation:
          'Since $b^2 = ac$, $2\\log_x b = \\log_x a + \\log_x c \\implies \\frac{2}{\\log_b x} = \\frac{1}{\\log_a x} + \\frac{1}{\\log_c x}$, which means $\\log_a x, \\log_b x, \\log_c x$ are in HP.',
      },
      {
        id: 'msq-23',
        category: 'iat_level',
        topic: 'Infinite Arithmetico-Geometric Series',
        statement:
          'Evaluate the infinite sum $S = 1 + \\dfrac{4}{5} + \\dfrac{7}{5^2} + \\dfrac{10}{5^3} + \\cdots$.',
        options: [
          '$\\dfrac{35}{16}$',
          '$\\dfrac{25}{16}$',
          '$\\dfrac{15}{8}$',
          '$\\dfrac{45}{16}$',
        ],
        correctIndex: 0,
        explanation:
          'Computing $S - \\frac{1}{5}S = \\frac{4}{5}S = 1 + \\frac{3}{5} + \\frac{3}{5^2} + \\cdots = 1 + \\frac{3/5}{1 - 1/5} = 1 + \\frac{3}{4} = \\frac{7}{4}$, giving $S = \\frac{5}{4}\\cdot \\frac{7}{4} = \\frac{35}{16}$.',
      },
      {
        id: 'msq-24',
        category: 'iat_level',
        topic: 'Special Power Series Differences',
        statement:
          'Evaluate the finite sum $\\sum_{k=1}^{10} (k^3 - k^2)$.',
        options: [
          '$2640$',
          '$2660$',
          '$3025$',
          '$2025$',
        ],
        correctIndex: 0,
        explanation:
          '$\\sum_{k=1}^{10} k^3 = \\left(\\frac{10\\cdot 11}{2}\\right)^2 = 55^2 = 3025$ and $\\sum_{k=1}^{10} k^2 = \\frac{10 \\cdot 11 \\cdot 21}{6} = 385$. Difference $= 3025 - 385 = 2640$.',
      },
      {
        id: 'msq-25',
        category: 'iat_level',
        topic: 'Consecutive Product Summation',
        statement:
          'What is the sum of the first $n$ terms of $1\\cdot 2 + 2\\cdot 3 + 3\\cdot 4 + \\cdots$?',
        options: [
          '$\\dfrac{n(n+1)(2n+1)}{6}$',
          '$\\dfrac{n(n+1)(n+2)}{3}$',
          '$\\dfrac{n(n+1)(n+2)}{6}$',
          '$\\dfrac{n^2(n+1)^2}{4}$',
        ],
        correctIndex: 1,
        explanation:
          'Writing $k(k+1) = \\frac{k(k+1)(k+2) - (k-1)k(k+1)}{3}$ telescopes to $\\frac{n(n+1)(n+2)}{3}$.',
      },
      {
        id: 'msq-26',
        category: 'iat_level',
        topic: 'Sum of Cubes of Odd Natural Numbers',
        statement:
          'Find the sum of the series $1^3 + 3^3 + 5^3 + \\cdots + (2n - 1)^3$.',
        options: [
          '$n^2(2n^2 - 1)$',
          '$n^2(2n^2 + 1)$',
          '$\\dfrac{n^2(2n-1)^2}{2}$',
          '$n^2(n^2 + 1)$',
        ],
        correctIndex: 0,
        explanation:
          'Subtracting $2^3\\sum_{k=1}^n k^3$ from $\\sum_{k=1}^{2n} k^3$ gives $n^2(2n+1)^2 - 2n^2(n+1)^2 = n^2(4n^2+4n+1 - 2n^2-4n-2) = n^2(2n^2 - 1)$.',
      },
      {
        id: 'msq-27',
        category: 'iat_level',
        topic: 'Method of Differences Series',
        statement:
          'Find the sum of the first $n$ terms of $3 + 7 + 13 + 21 + 31 + \\cdots$.',
        options: [
          '$\\dfrac{n(n^2 + 3n + 5)}{3}$',
          '$\\dfrac{n(n^2 + 2n + 3)}{3}$',
          '$\\dfrac{n(2n^2 + 3n + 1)}{6}$',
          '$\\dfrac{n(n^2 + 5n + 6)}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'Since first differences $4, 6, 8, \\dots$ form an AP, $T_k = k^2 + k + 1$. Summing gives $\\frac{n(n+1)(2n+1)}{6} + \\frac{n(n+1)}{2} + n = \\frac{n(n^2 + 3n + 5)}{3}$.',
      },
      {
        id: 'msq-28',
        category: 'iat_level',
        topic: 'Telescoping Partial Fractions',
        statement:
          'Evaluate the sum $\\sum_{k=1}^n \\dfrac{1}{k(k+1)(k+2)}$.',
        options: [
          '$\\dfrac{n(n+3)}{4(n+1)(n+2)}$',
          '$\\dfrac{n(n+1)}{4(n+2)(n+3)}$',
          '$\\dfrac{n^2+n+1}{4(n+1)(n+2)}$',
          '$\\dfrac{1}{4} - \\dfrac{1}{2(n+1)(n+2)}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\left[\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right]$, telescoping to $\\frac{1}{2}\\left[\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right] = \\frac{n(n+3)}{4(n+1)(n+2)}$.',
      },
      {
        id: 'msq-29',
        category: 'iat_level',
        topic: 'Rationalizing Telescoping Series in AP',
        statement:
          'If positive numbers $a_1, a_2, \\dots, a_n$ are in AP, simplify $\\dfrac{1}{\\sqrt{a_1}+\\sqrt{a_2}} + \\dfrac{1}{\\sqrt{a_2}+\\sqrt{a_3}} + \\cdots + \\dfrac{1}{\\sqrt{a_{n-1}}+\\sqrt{a_n}}$.',
        options: [
          '$\\dfrac{n-1}{\\sqrt{a_1} + \\sqrt{a_n}}$',
          '$\\dfrac{n}{\\sqrt{a_1} + \\sqrt{a_n}}$',
          '$\\dfrac{1}{\\sqrt{a_1} - \\sqrt{a_n}}$',
          '$\\dfrac{n-1}{\\sqrt{a_n} - \\sqrt{a_1}}$',
        ],
        correctIndex: 0,
        explanation:
          'Rationalizing gives $\\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{d}$, which telescopes to $\\frac{\\sqrt{a_n} - \\sqrt{a_1}}{d}$. Multiplying top and bottom by $(\\sqrt{a_n}+\\sqrt{a_1})$ gives $\\frac{a_n - a_1}{d(\\sqrt{a_n}+\\sqrt{a_1})} = \\frac{n-1}{\\sqrt{a_1}+\\sqrt{a_n}}$.',
      },
      {
        id: 'msq-30',
        category: 'iat_level',
        topic: 'Coupled GP and AP Ratio',
        statement:
          'Three distinct non-zero real numbers $x, y, z$ are in GP, while $x + y,\\ y + z,\\ z + x$ are in AP in that order. Find the common ratio $r$ of the GP.',
        options: [
          '$2$',
          '$-2$',
          '$3$',
          '$-\\dfrac{1}{2}$',
        ],
        correctIndex: 1,
        explanation:
          '$2(y+z) = (x+y)+(z+x) \\implies y+z = 2x \\implies r + r^2 = 2 \\implies (r+2)(r-1) = 0$. Since the numbers are distinct, $r \\neq 1$, so $r = -2$.',
      },
      {
        id: 'msq-31',
        category: 'iat_level',
        topic: 'Factorial Telescoping Series',
        statement:
          'Evaluate the finite sum $\\sum_{r=1}^n \\dfrac{r}{(r + 1)!}$.',
        options: [
          '$1 - \\dfrac{1}{n!}$',
          '$1 - \\dfrac{1}{(n+1)!}$',
          '$1 - \\dfrac{n}{(n+1)!}$',
          '$\\dfrac{n! - 1}{(n+1)!}$',
        ],
        correctIndex: 1,
        explanation:
          'Writing $\\frac{r}{(r+1)!} = \\frac{1}{r!} - \\frac{1}{(r+1)!}$ telescopes to $\\frac{1}{1!} - \\frac{1}{(n+1)!} = 1 - \\frac{1}{(n+1)!}$.',
      },
      {
        id: 'msq-32',
        category: 'challenger',
        topic: 'Reciprocal Transformation of Nonlinear Recurrence',
        statement:
          'A sequence satisfies $a_1 = 1$ and $a_{n+1} = \\dfrac{a_n}{1 + n a_n}$ for all $n \\ge 1$. Find $a_{2026}$.',
        options: [
          '$\\dfrac{1}{2025 \\cdot 2026 + 1}$',
          '$\\dfrac{2}{2026^2 - 2026 + 2}$',
          '$\\dfrac{2}{2025^2 + 2025 + 2}$',
          '$\\dfrac{1}{2026^2 - 1}$',
        ],
        correctIndex: 1,
        explanation:
          'Inverting gives $\\frac{1}{a_{n+1}} - \\frac{1}{a_n} = n$, so $\\frac{1}{a_{2026}} = 1 + \\sum_{k=1}^{2025} k = 1 + \\frac{2025 \\cdot 2026}{2} = \\frac{2026^2 - 2026 + 2}{2}$, making $a_{2026} = \\frac{2}{2026^2 - 2026 + 2}$.',
      },
      {
        id: 'msq-33',
        category: 'challenger',
        topic: 'AM-GM Equality Case in Quartic Polynomial',
        statement:
          'All four roots of $x^4 - 8x^3 + cx^2 - dx + 16 = 0$ are positive real numbers. Find $c + d$.',
        options: [
          '$24$',
          '$32$',
          '$48$',
          '$56$',
        ],
        correctIndex: 3,
        explanation:
          'AM of the $4$ roots is $\\frac{8}{4} = 2$ and GM is $16^{1/4} = 2$. Since $\\text{AM} = \\text{GM}$, all $4$ roots equal $2$, so the polynomial is $(x - 2)^4 = x^4 - 8x^3 + 24x^2 - 32x + 16$. Thus $c = 24, d = 32$, and $c + d = 56$.',
      },
      {
        id: 'msq-34',
        category: 'challenger',
        topic: 'Sum of Squares of Consecutive Odd Terms',
        statement:
          'If the sum of the first $n$ terms of an AP is $S_n = cn^2$ ($c \\neq 0$), find the sum of the squares of its first $n$ terms.',
        options: [
          '$\\dfrac{n c^2 (4n^2 - 1)}{3}$',
          '$\\dfrac{n c^2 (2n^2 + 1)}{3}$',
          '$\\dfrac{n^2 c^2 (2n - 1)}{3}$',
          '$\\dfrac{n c^2 (4n^2 + 1)}{6}$',
        ],
        correctIndex: 0,
        explanation:
          '$T_k = S_k - S_{k-1} = c(2k - 1)$, so $\\sum_{k=1}^n T_k^2 = c^2 \\sum_{k=1}^n (4k^2 - 4k + 1) = c^2\\left[\\frac{2n(n+1)(2n+1)}{3} - 2n(n+1) + n\\right] = \\frac{nc^2(4n^2 - 1)}{3}$.',
      },
      {
        id: 'msq-35',
        category: 'challenger',
        topic: 'Cauchy-Schwarz / Titu Inequality Optimization',
        statement:
          'Let $x, y, z > 0$ satisfy $x + y + z = 1$. What is the minimum value of $\\dfrac{x^2}{y+z} + \\dfrac{y^2}{x+z} + \\dfrac{z^2}{x+y}$?',
        options: [
          '$\\dfrac{1}{4}$',
          '$\\dfrac{1}{2}$',
          '$1$',
          '$\\dfrac{3}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'By Titu’s lemma (Cauchy-Schwarz), $\\sum \\frac{x^2}{y+z} \\ge \\frac{(x+y+z)^2}{(y+z)+(x+z)+(x+y)} = \\frac{1^2}{2(x+y+z)} = \\frac{1}{2}$, achieved at $x = y = z = \\frac{1}{3}$.',
      },
      {
        id: 'msq-36',
        category: 'challenger',
        topic: 'Infinite Double-Reciprocal Telescoping',
        statement:
          'Evaluate the infinite series $\\sum_{r=1}^\\infty \\dfrac{2r + 1}{r^2(r + 1)^2}$.',
        options: [
          '$1$',
          '$\\dfrac{3}{4}$',
          '$\\dfrac{5}{4}$',
          '$2$',
        ],
        correctIndex: 0,
        explanation:
          'Noting $2r + 1 = (r+1)^2 - r^2$, the $r$-th term equals $\\frac{1}{r^2} - \\frac{1}{(r+1)^2}$, so $S_n = 1 - \\frac{1}{(n+1)^2} \\to 1$ as $n \\to \\infty$.',
      },
      {
        id: 'msq-37',
        category: 'challenger',
        topic: 'Fibonacci Power Series',
        statement:
          'Let $\\{a_n\\}$ be the Fibonacci sequence $a_1 = 1$, $a_2 = 1$, and $a_n = a_{n-1} + a_{n-2}$ for $n \\ge 3$. Evaluate $\\sum_{n=1}^\\infty \\dfrac{a_n}{3^n}$.',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{3}{5}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{3}{4}$',
        ],
        correctIndex: 1,
        explanation:
          'Write $S = \\frac{1}{3} + \\frac{1}{9} + \\sum_{n=3}^\\infty \\frac{a_{n-1} + a_{n-2}}{3^n} = \\frac{4}{9} + \\frac{1}{3}\\left(S - \\frac{1}{3}\\right) + \\frac{1}{9}S$. Thus $S\\left(1 - \\frac{1}{3} - \\frac{1}{9}\\right) = \\frac{4}{9} - \\frac{1}{9} = \\frac{1}{3} \\implies \\frac{5}{9}S = \\frac{1}{3} \\implies S = \\frac{3}{5}$.',
      },
      {
        id: 'msq-38',
        category: 'challenger',
        topic: 'Second-Order Infinite AGP',
        statement:
          'Evaluate the infinite series $S = \\sum_{n=1}^\\infty \\dfrac{n^2}{2^n}$.',
        options: [
          '$4$',
          '$6$',
          '$8$',
          '$12$',
        ],
        correctIndex: 1,
        explanation:
          'Since $\\sum_{n=1}^\\infty nx^n = \\frac{x}{(1-x)^2}$, differentiating and multiplying by $x$ gives $\\sum_{n=1}^\\infty n^2 x^n = \\frac{x(1+x)}{(1-x)^3}$. At $x = \\frac{1}{2}$, $S = \\frac{\\frac{1}{2}\\cdot\\frac{3}{2}}{(1/2)^3} = \\frac{3/4}{1/8} = 6$.',
      },
      {
        id: 'msq-39',
        category: 'challenger',
        topic: 'Weighted AM-GM Polynomial Maximization',
        statement:
          'For $x, y > 0$ satisfying $x + y = 10$, what is the maximum possible value of $x^2 y^3$?',
        options: [
          '$1080$',
          '$2000$',
          '$3456$',
          '$5000$',
        ],
        correctIndex: 2,
        explanation:
          'Splitting $10 = \\frac{x}{2} + \\frac{x}{2} + \\frac{y}{3} + \\frac{y}{3} + \\frac{y}{3}$ and applying AM-GM to these $5$ terms yields $2 = \\frac{10}{5} \\ge \\left(\\frac{x^2 y^3}{2^2 \\cdot 3^3}\\right)^{1/5}$, so $x^2 y^3 \\le 32 \\times 4 \\times 27 = 3456$ (at $x=4, y=6$).',
      },
      {
        id: 'msq-40',
        category: 'challenger',
        topic: 'Odd-Denominator Factorial Series',
        statement:
          'Evaluate the infinite sum $\\dfrac{1}{1\\cdot 3} + \\dfrac{2}{1\\cdot 3\\cdot 5} + \\dfrac{3}{1\\cdot 3\\cdot 5\\cdot 7} + \\cdots$.',
        options: [
          '$\\dfrac{1}{2}$',
          '$1$',
          '$\\dfrac{1}{4}$',
          '$\\dfrac{e}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Let $B_n = 1\\cdot 3\\cdot 5\\cdots(2n+1)$ with $B_0 = 1$. Since $2n = (2n+1) - 1$, each term satisfies $\\frac{n}{B_n} = \\frac{1}{2}\\left(\\frac{1}{B_{n-1}} - \\frac{1}{B_n}\\right)$. The sum telescopes cleanly: $\\sum_{n=1}^\\infty \\frac{n}{B_n} = \\frac{1}{2}\\left(\\frac{1}{B_0} - \\lim_{n\\to\\infty}\\frac{1}{B_n}\\right) = \\frac{1}{2}$.',
      },
    ],
  },

  'math-limits': {
    chapterLabel: 'Chapter 10',
    title: 'Limit & Continuity — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (24 IAT-Level, 6 Official IAT PYQs, 10 Challengers) covering algebraic, trigonometric, exponential, and logarithmic limits, 1^∞ forms, sandwich theorem, piecewise continuity, and intermediate value properties.',
    storageKey: 'imp_q_math_limits_v2',
    questions: [
      {
        id: 'ml-1',
        category: 'iat_level',
        topic: 'Exponential & Trigonometric Limits',
        statement:
          'The value of $\\lim_{x \\to 0} \\dfrac{e^{x^2} - \\cos x}{\\sin^2 x}$ is:',
        options: [
          '$\\dfrac{1}{2}$',
          '$1$',
          '$\\dfrac{3}{2}$',
          '$2$',
        ],
        correctIndex: 2,
        explanation:
          'Using series expansions: $e^{x^2} = 1 + x^2 + O(x^4)$ and $\\cos x = 1 - \\frac{x^2}{2} + O(x^4)$, while $\\sin^2 x \\sim x^2$. The limit is $1 + \\frac{1}{2} = \\frac{3}{2}$.',
      },
      {
        id: 'ml-2',
        category: 'iat_level',
        topic: 'Continuity of Piecewise Functions',
        statement:
          'If the function $$f(x) = \\begin{cases} \\dfrac{1 - \\cos(4x)}{x^2}, & x < 0 \\\\ a, & x = 0 \\\\ \\dfrac{\\sqrt{x}}{\\sqrt{16 + \\sqrt{x}} - 4}, & x > 0 \\end{cases}$$ is continuous at $x = 0$, then $a$ equals:',
        options: ['$4$', '$8$', '$16$', '$2$'],
        correctIndex: 1,
        explanation:
          'LHL $= \\lim_{x\\to 0^-}\\frac{2\\sin^2(2x)}{x^2} = 8$. RHL after rationalizing $= \\lim_{x\\to 0^+}(\\sqrt{16+\\sqrt{x}} + 4) = 8$. Thus $a = 8$.',
      },
      {
        id: 'ml-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Continuity via Inverse Map',
        statement:
          'Let $f, g : \\mathbb{R} \\to \\mathbb{R}$ be functions. If $g$ is continuous, then which one of the following cases implies that $f$ is continuous?',
        options: [
          '$g(x) = (f(x))^3$',
          '$g(x) = |f(x)|$',
          '$g(x) = (f(x))^2$',
          '$g(x) = \\sin(f(x))$',
        ],
        correctIndex: 0,
        explanation:
          'Because $t \\mapsto t^{1/3}$ is continuous on all of $\\mathbb{R}$, $f(x) = (g(x))^{1/3}$ is continuous whenever $g$ is continuous. The other three allow jump discontinuities in $f$.',
      },
      {
        id: 'ml-4',
        category: 'challenger',
        topic: 'Discontinuities of Limit-Defined Functions',
        statement:
          'Let $g: \\mathbb{R} \\to \\mathbb{R}$ be defined by $$g(x) = (x - 1)\\lim_{n \\to \\infty} \\frac{(x^2 - 3x + 3)^n - 1}{(x^2 - 3x + 3)^n + 1}$$ How many points of discontinuity does $g(x)$ have on $\\mathbb{R}$?',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctIndex: 1,
        explanation:
          'Let $u(x) = x^2 - 3x + 3$. For $x \\in (1, 2)$, $0 < u < 1$ so the limit is $-1$; at $x = 1, 2$, $u = 1$ so the limit is $0$; elsewhere $u > 1$ so the limit is $+1$. Multiplying by $(x-1)$ eliminates the jump at $x = 1$ ($g(1) = 0$), leaving $1$ discontinuity at $x = 2$.',
      },
      {
        id: 'ml-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Piecewise Exponential & Trig Continuity',
        statement:
          'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = \\dfrac{e^{3x} - e^x - e^{2x} + 1}{x^2}$ for $x > 0$, $f(0) = a$, and $f(x) = \\dfrac{1 - \\cos(2x)}{x^2}$ for $x < 0$. Find $a$ such that $f$ is continuous at $x = 0$.',
        options: [
          '$1$',
          '$2$',
          '$0$',
          '$3$',
        ],
        correctIndex: 1,
        explanation:
          'Right limit: $\\frac{(e^x-1)(e^{2x}-1)}{x^2} \\to 1 \\cdot 2 = 2$. Left limit: $\\frac{2\\sin^2 x}{x^2} \\to 2$. Continuity at $x=0$ requires $a = 2$.',
      },
      {
        id: 'ml-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Intermediate Value Theorem & Polynomials',
        statement:
          'Let $p$ be a continuous polynomial with real coefficients such that $\\int_0^1 p(t)\\,dt = 0$. Which statement MUST always be true?',
        options: [
          '$p$ has no roots in $[0, 1]$',
          'All roots of $p$ lie in $[0, 1]$',
          '$p$ has exactly one root in $[0, 1]$',
          '$p$ has at least one root in $[0, 1]$',
        ],
        correctIndex: 3,
        explanation:
          'If $p$ had no roots in $[0, 1]$, by the Intermediate Value Theorem $p$ would be strictly positive or strictly negative throughout $[0, 1]$, forcing $\\int_0^1 p(t)\\,dt \\neq 0$.',
      },
      {
        id: 'ml-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Limits at Infinity & Max Functions',
        statement:
          'Let $f(x) = \\sqrt{x^2 + 1} - x$ and $g(x) = \\sin(\\pi e^{1-x})$, and define $h(x) = \\max\\{f(x), g(x)\\}$. What is $\\lim_{x \\to \\infty} h(x)$?',
        options: [
          'Does not exist',
          '$0$',
          '$-1$',
          '$1$',
        ],
        correctIndex: 1,
        explanation:
          'Rationalizing $f(x) = \\frac{1}{\\sqrt{x^2+1}+x} \\to 0$, and $g(x) \\to \\sin(0) = 0$ as $x \\to \\infty$. Because $\\max(f, g)$ lies between $\\min(f,g)$ and $|f|+|g|$, by the squeeze principle $\\lim_{x\\to\\infty} h(x) = 0$.',
      },
      {
        id: 'ml-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Continuity, Surjectivity & Asymptotics',
        statement:
          'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a continuous function. Then $f$ is guaranteed to be surjective onto $\\mathbb{R}$ if:',
        options: [
          '$\\lim_{x \\to \\infty} f(x) = \\infty$ and $\\lim_{x \\to -\\infty} f(x) = \\infty$',
          '$\\lim_{x \\to \\infty} f(x) = 0$ and $\\lim_{x \\to -\\infty} f(x) = \\infty$',
          '$\\lim_{x \\to \\infty} f(x) = 0$ and $\\lim_{x \\to -\\infty} f(x) = -\\infty$',
          '$\\lim_{x \\to \\infty} f(x) = -\\infty$ and $\\lim_{x \\to -\\infty} f(x) = \\infty$',
        ],
        correctIndex: 3,
        explanation:
          'Since $f$ is continuous, by the Intermediate Value Theorem any value $y \\in \\mathbb{R}$ lying between $\\lim_{-\\infty} f = +\\infty$ and $\\lim_{+\\infty} f = -\\infty$ must be attained.',
      },
      {
        id: 'ml-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Mixed Indeterminate Form Limit',
        statement:
          'Evaluate $\\lim_{x \\to 0^+} (\\sin x)^{\\sqrt{x}} (e^x + x)^{1/x}$.',
        options: [
          '$e^2$',
          '$1$',
          '$e$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'For the first factor, $\\ln((\\sin x)^{\\sqrt{x}}) = \\sqrt{x}\\ln(\\sin x) \\sim \\sqrt{x}\\ln x \\to 0$, so $(\\sin x)^{\\sqrt{x}} \\to 1$. For the second ($1^\\infty$ form), $\\exp\\!\\left(\\lim_{x\\to 0^+} \\frac{e^x + x - 1}{x}\\right) = e^{1 + 1} = e^2$. Thus the product limit is $e^2$.',
      },
      {
        id: 'ml-10',
        category: 'iat_level',
        topic: 'Rational Factorization Limits',
        statement:
          'Evaluate $\\lim_{x \\to 2} \\dfrac{x^3 - 8}{x^2 - 4}$.',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$4$',
        ],
        correctIndex: 2,
        explanation:
          'Canceling $(x - 2)$ yields $\\lim_{x\\to 2} \\frac{x^2 + 2x + 4}{x + 2} = \\frac{12}{4} = 3$.',
      },
      {
        id: 'ml-11',
        category: 'iat_level',
        topic: 'Standard Trigonometric Limits',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{1 - \\cos 4x}{x^2}$.',
        options: [
          '$2$',
          '$4$',
          '$8$',
          '$16$',
        ],
        correctIndex: 2,
        explanation:
          '$\\frac{2\\sin^2(2x)}{x^2} = 8\\left(\\frac{\\sin 2x}{2x}\\right)^2 \\to 8$.',
      },
      {
        id: 'ml-12',
        category: 'iat_level',
        topic: 'Standard Exponential Limits',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{e^{5x} - 1}{3x}$.',
        options: [
          '$\\dfrac{5}{3}$',
          '$\\dfrac{3}{5}$',
          '$5$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{5}{3}\\lim_{x\\to 0} \\frac{e^{5x}-1}{5x} = \\frac{5}{3}$.',
      },
      {
        id: 'ml-13',
        category: 'iat_level',
        topic: 'Removable Discontinuity Extension',
        statement:
          'If $f(x) = \\dfrac{x^2 - 9}{x - 3}$ for $x \\neq 3$, what value of $f(3)$ makes $f$ continuous at $x = 3$?',
        options: [
          '$3$',
          '$-3$',
          '$6$',
          '$9$',
        ],
        correctIndex: 2,
        explanation:
          '$\\lim_{x\\to 3} (x + 3) = 6$, so setting $f(3) = 6$ removes the discontinuity.',
      },
      {
        id: 'ml-14',
        category: 'iat_level',
        topic: 'Algebraic Properties of Limits',
        statement:
          'Given $\\lim_{x \\to a} f(x) = 4$ and $\\lim_{x \\to a} g(x) = -2$, evaluate $\\lim_{x \\to a} [2f(x) - 3g(x) + f(x)g(x)]$.',
        options: [
          '$6$',
          '$10$',
          '$-6$',
          '$14$',
        ],
        correctIndex: 0,
        explanation:
          'By limit linearity and product rules: $2(4) - 3(-2) + 4(-2) = 8 + 6 - 8 = 6$.',
      },
      {
        id: 'ml-15',
        category: 'iat_level',
        topic: '1^∞ Exponential Form',
        statement:
          'Evaluate $\\lim_{x \\to 0} (1 + 3\\tan x)^{\\cot x}$.',
        options: [
          '$e$',
          '$e^3$',
          '$e^{1/3}$',
          '$1$',
        ],
        correctIndex: 1,
        keyFormula: '$\\lim (1 + u)^v = e^{\\lim uv}$ when $u \\to 0$ and $v \\to \\infty$',
        explanation:
          'Since $\\lim_{x\\to 0} (3\\tan x)\\cot x = 3$, the limit equals $e^3$.',
      },
      {
        id: 'ml-16',
        category: 'iat_level',
        topic: 'Limits at Infinity by Rationalization',
        statement:
          'Evaluate $\\lim_{n \\to \\infty} \\left(\\sqrt{n^2 + 4n} - n\\right)$.',
        options: [
          '$0$',
          '$2$',
          '$4$',
          '$\\infty$',
        ],
        correctIndex: 1,
        explanation:
          'Multiplying by conjugate gives $\\frac{4n}{\\sqrt{n^2+4n} + n} = \\frac{4}{\\sqrt{1+4/n}+1} \\to 2$.',
      },
      {
        id: 'ml-17',
        category: 'iat_level',
        topic: 'Floor Function Limits',
        statement:
          'Let $[x]$ denote the greatest integer function. If $a \\in \\mathbb{Z}$, find $\\lim_{x \\to a} ([x] + [-x])$.',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          'Does not exist',
        ],
        correctIndex: 2,
        explanation:
          'For every non-integer $x$ near $a$, $[x] + [-x] = -1$ (on both $a^+$ and $a^-$). Since limits ignore $x = a$, the limit is $-1$.',
      },
      {
        id: 'ml-18',
        category: 'iat_level',
        topic: 'Inverse Trigonometric Limits',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{\\sin^{-1} x - \\tan^{-1} x}{x^3}$.',
        options: [
          '$\\dfrac{1}{6}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{2}$',
          '$1$',
        ],
        correctIndex: 2,
        explanation:
          'Using Maclaurin series $\\sin^{-1}x = x + \\frac{x^3}{6} + \\cdots$ and $\\tan^{-1}x = x - \\frac{x^3}{3} + \\cdots$, the coefficient of $x^3$ is $\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}$.',
      },
      {
        id: 'ml-19',
        category: 'iat_level',
        topic: 'Piecewise Trig Continuity Parameter',
        statement:
          'Let $f(x) = a\\sin\\!\\left(\\frac{\\pi}{2}(x+1)\\right)$ for $x \\le 0$ and $f(x) = \\dfrac{\\tan x - \\sin x}{x^3}$ for $x > 0$. Find $a$ so that $f$ is continuous at $x = 0$.',
        options: [
          '$1$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{4}$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{LHL} = a\\sin(\\pi/2) = a$. $\\text{RHL} = \\lim_{x\\to 0^+} \\frac{\\tan x(1-\\cos x)}{x^3} = 1 \\cdot \\frac{1}{2} = \\frac{1}{2}$. Hence $a = \\frac{1}{2}$.',
      },
      {
        id: 'ml-20',
        category: 'iat_level',
        topic: 'Fractional Part Discontinuities',
        statement:
          'How many points of discontinuity does $f(x) = \\{x\\} = x - \\lfloor x \\rfloor$ have in the open interval $(-2, 2)$?',
        options: [
          '$2$',
          '$3$',
          '$4$',
          '$5$',
        ],
        correctIndex: 1,
        explanation:
          'The fractional part function jumps by $1$ at every integer, and the integers in $(-2, 2)$ are $-1, 0, 1$ ($3$ points).',
      },
      {
        id: 'ml-21',
        category: 'iat_level',
        topic: 'Logarithmic Second-Order Limit',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{x - \\ln(1 + x)}{x^2}$.',
        options: [
          '$1$',
          '$\\dfrac{1}{2}$',
          '$0$',
          '$-\\dfrac{1}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'By $\\ln(1+x) = x - \\frac{x^2}{2} + \\cdots$, the ratio reduces to $\\frac{1}{2}$.',
      },
      {
        id: 'ml-22',
        category: 'iat_level',
        topic: 'Determining Unknowns from Finite Limit',
        statement:
          'If $\\lim_{x \\to 2} \\dfrac{x^2 + ax + b}{x - 2} = 5$, find the value of $a + b$.',
        options: [
          '$-5$',
          '$5$',
          '$-1$',
          '$1$',
        ],
        correctIndex: 0,
        explanation:
          'Denominator $\\to 0$ forces $4 + 2a + b = 0$, and L’Hôpital’s rule gives $2(2) + a = 5 \\implies a = 1$. Then $b = -6$, so $a + b = -5$.',
      },
      {
        id: 'ml-23',
        category: 'iat_level',
        topic: 'Domain of Continuity of Compositions',
        statement:
          'Let $g(x) = \\dfrac{1}{1 - x}$. Where is the composite function $f_2(x) = g(g(x))$ continuous?',
        options: [
          '$\\mathbb{R} \\setminus \\{1\\}$',
          '$\\mathbb{R} \\setminus \\{0, 1\\}$',
          '$\\mathbb{R} \\setminus \\{0\\}$',
          '$\\mathbb{R}$',
        ],
        correctIndex: 1,
        explanation:
          '$g(x)$ is undefined at $x = 1$, and $g(g(x)) = \\frac{1}{1 - \\frac{1}{1-x}} = \\frac{x-1}{x}$ is also undefined at $x = 0$. Everywhere else it is rational and continuous: $\\mathbb{R} \\setminus \\{0, 1\\}$.',
      },
      {
        id: 'ml-24',
        category: 'iat_level',
        topic: 'Squeeze Theorem with Oscillating Bound',
        statement:
          'Evaluate $\\lim_{x \\to 0} x^2 \\sin\\!\\left(\\dfrac{1}{x}\\right)$.',
        options: [
          '$0$',
          '$1$',
          '$-1$',
          'Does not exist',
        ],
        correctIndex: 0,
        explanation:
          'Since $-x^2 \\le x^2 \\sin(1/x) \\le x^2$ for all $x \\neq 0$ and $\\lim_{x\\to 0} (\\pm x^2) = 0$, the Squeeze Theorem gives $0$.',
      },
      {
        id: 'ml-25',
        category: 'iat_level',
        topic: 'Exponential Limits with Different Bases',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{a^x - b^x}{x}$ for positive constants $a, b$.',
        options: [
          '$\\ln(ab)$',
          '$\\ln\\!\\left(\\dfrac{a}{b}\\right)$',
          '$\\dfrac{a}{b}$',
          '$a - b$',
        ],
        correctIndex: 1,
        explanation:
          'Rewriting as $\\frac{a^x - 1}{x} - \\frac{b^x - 1}{x} \\to \\ln a - \\ln b = \\ln\\left(\\frac{a}{b}\\right)$.',
      },
      {
        id: 'ml-26',
        category: 'iat_level',
        topic: 'Continuity at x = 0 via Logarithm',
        statement:
          'Find $k$ if $f(x) = \\dfrac{\\ln(1 + 3x) - \\ln(1 - 2x)}{x}$ ($x \\neq 0$), $f(0) = k$, is continuous at $x = 0$.',
        options: [
          '$1$',
          '$5$',
          '$-1$',
          '$6$',
        ],
        correctIndex: 1,
        explanation:
          '$\\lim_{x\\to 0} \\left(\\frac{3\\ln(1+3x)}{3x} + \\frac{2\\ln(1-2x)}{-2x}\\right) = 3 + 2 = 5$.',
      },
      {
        id: 'ml-27',
        category: 'iat_level',
        topic: 'Limit of (1 + ax)^(b/x)',
        statement:
          'Evaluate $\\lim_{x \\to \\infty} \\left(1 + \\dfrac{2}{x} + \\dfrac{5}{x^2}\\right)^{3x}$.',
        options: [
          '$e^2$',
          '$e^3$',
          '$e^6$',
          '$e^5$',
        ],
        correctIndex: 2,
        explanation:
          'For this $1^\\infty$ form, $\\exp\\!\\left(\\lim_{x\\to\\infty} 3x\\left(\\frac{2}{x} + \\frac{5}{x^2}\\right)\\right) = \\exp(6 + 0) = e^6$.',
      },
      {
        id: 'ml-28',
        category: 'iat_level',
        topic: 'Signum & Greatest Integer Continuity',
        statement:
          'Consider $f(x) = (x - 1)\\operatorname{sgn}(x - 1)$ on $\\mathbb{R}$, where $\\operatorname{sgn}(0) = 0$. At $x = 1$, $f(x)$ is:',
        options: [
          'Discontinuous',
          'Continuous and differentiable',
          'Continuous but not differentiable',
          'Neither continuous nor bounded',
        ],
        correctIndex: 2,
        explanation:
          'In fact $f(x) = |x - 1|$, which is continuous at $x = 1$ ($\\text{LHL} = \\text{RHL} = f(1) = 0$) but has a corner there ($\\text{LHD} = -1 \\neq \\text{RHD} = +1$).',
      },
      {
        id: 'ml-29',
        category: 'iat_level',
        topic: 'Dirichlet-Type Continuity Points',
        statement:
          'Let $f(x) = x$ if $x \\in \\mathbb{Q}$ and $f(x) = 1 - x$ if $x \\notin \\mathbb{Q}$. At how many real values of $x$ is $f$ continuous?',
        options: [
          '$0$',
          '$1$',
          '$2$',
          'Infinitely many',
        ],
        correctIndex: 1,
        explanation:
          'Continuity requires the rational and irrational branches to meet: $x = 1 - x \\implies x = \\frac{1}{2}$ (exactly $1$ point).',
      },
      {
        id: 'ml-30',
        category: 'iat_level',
        topic: 'Zero-Over-Zero Algebraic Radical Limit',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{\\sqrt{1 + x} - \\sqrt{1 - x}}{\\sin^{-1} x}$.',
        options: [
          '$0$',
          '$\\dfrac{1}{2}$',
          '$1$',
          '$2$',
        ],
        correctIndex: 2,
        explanation:
          'Rationalizing the numerator gives $\\frac{2x}{\\sin^{-1} x \\cdot (\\sqrt{1+x} + \\sqrt{1-x})} \\to \\frac{2}{1 \\cdot (1 + 1)} = 1$.',
      },
      {
        id: 'ml-31',
        category: 'iat_level',
        topic: 'Continuity of Cosine Inverse Composition',
        statement:
          'Let $f(x) = \\dfrac{\\cos(\\sin x) - \\cos x}{x^4}$ for $x \\neq 0$. What value should $f(0)$ take for continuity at $x = 0$?',
        options: [
          '$\\dfrac{1}{6}$',
          '$\\dfrac{1}{12}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{24}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\cos(\\sin x) - \\cos x = 2\\sin\\left(\\frac{x+\\sin x}{2}\\right)\\sin\\left(\\frac{x-\\sin x}{2}\\right) \\sim 2 \\cdot x \\cdot \\frac{x^3/6}{2} = \\frac{x^4}{6}$, so the limit is $\\frac{1}{6}$.',
      },
      {
        id: 'ml-32',
        category: 'challenger',
        topic: 'Second-Order (1+x)^(1/x) Asymptotics',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{(1 + x)^{1/x} - e + \\dfrac{ex}{2}}{x^2}$.',
        options: [
          '$\\dfrac{11e}{24}$',
          '$\\dfrac{e}{24}$',
          '$\\dfrac{e}{2}$',
          '$\\dfrac{11}{24}$',
        ],
        correctIndex: 0,
        explanation:
          'Using $(1+x)^{1/x} = e^{\\frac{\\ln(1+x)}{x}} = e^{1 - \\frac{x}{2} + \\frac{x^2}{3} - \\cdots} = e\\left[1 + \\left(-\\frac{x}{2} + \\frac{x^2}{3}\\right) + \\frac{1}{2}\\left(\\frac{x^2}{4}\\right) + \\cdots\\right] = e\\left(1 - \\frac{x}{2} + \\frac{11}{24}x^2 + \\cdots\\right)$, subtracting $e - \\frac{ex}{2}$ and dividing by $x^2$ leaves $\\frac{11e}{24}$.',
      },
      {
        id: 'ml-33',
        category: 'challenger',
        topic: 'Inverse Function Cubic Limit',
        statement:
          'Let $f(x) = x^3 + x$ for all $x \\in \\mathbb{R}$, and let $g(x) = f^{-1}(x)$ be its inverse. Evaluate $\\lim_{x \\to 0} \\dfrac{g(x) - x}{x^3}$.',
        options: [
          '$1$',
          '$-1$',
          '$0$',
          '$-\\dfrac{1}{3}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $f(g(x)) = x$, we have $x = g(x)^3 + g(x) \\implies g(x) - x = -g(x)^3$. Thus $\\frac{g(x)-x}{x^3} = -\\left(\\frac{g(x)}{x}\\right)^3$. As $x \\to 0$, $\\frac{x}{g(x)} = g(x)^2 + 1 \\to 1$, so the limit is $-1$.',
      },
      {
        id: 'ml-34',
        category: 'challenger',
        topic: 'Circular Segment Area Limit',
        statement:
          'A ray from the origin $O$ at angle $\\theta \\in (0, \\pi/2)$ intersects a circle of radius $R$ centered at $O$ at $Q$, and intersects the vertical tangent line $x = R$ (touching the circle at $P(R, 0)$) at $T$. Let $A(\\theta)$ be the area of triangle $\\triangle PQT$, and $B(\\theta)$ be the area of the circular segment bounded by chord $PQ$ and arc $PQ$. Evaluate $\\lim_{\\theta \\to 0^+} \\dfrac{A(\\theta)}{B(\\theta)}$.',
        options: [
          '$2$',
          '$3$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'We have $A(\\theta) = \\text{Area}(\\triangle OPT) - \\text{Area}(\\triangle OPQ) = \\frac{R^2}{2}(\\tan\\theta - \\sin\\theta)$ and $B(\\theta) = \\text{Area}(\\text{sector } OPQ) - \\text{Area}(\\triangle OPQ) = \\frac{R^2}{2}(\\theta - \\sin\\theta)$. Using $\\tan\\theta = \\theta + \\frac{\\theta^3}{3} + O(\\theta^5)$ and $\\sin\\theta = \\theta - \\frac{\\theta^3}{6} + O(\\theta^5)$, $\\tan\\theta - \\sin\\theta \\sim \\frac{\\theta^3}{2}$ and $\\theta - \\sin\\theta \\sim \\frac{\\theta^3}{6}$, so $\\frac{A(\\theta)}{B(\\theta)} \\to \\frac{1/2}{1/6} = 3$.',
      },
      {
        id: 'ml-35',
        category: 'challenger',
        topic: 'Cosine Power-Exponential Limit',
        statement:
          'Evaluate $\\lim_{x \\to 0} (\\cos x)^{1/\\sin^2 x}$.',
        options: [
          '$e^{-1/2}$',
          '$1$',
          '$e^{1/2}$',
          '$e^{-1}$',
        ],
        correctIndex: 0,
        explanation:
          'This $1^\\infty$ form evaluates to $\\exp\\!\\left(\\lim_{x\\to 0} \\frac{\\cos x - 1}{\\sin^2 x}\\right) = \\exp\\!\\left(\\lim_{x\\to 0} \\frac{-2\\sin^2(x/2)}{x^2}\\right) = e^{-1/2}$.',
      },
      {
        id: 'ml-36',
        category: 'challenger',
        topic: 'Asymptotics of Nested Radicals',
        statement:
          'Evaluate $\\lim_{x \\to \\infty} x\\left(\\sqrt{x^2 + \\sqrt{x^4 + 1}} - x\\sqrt{2}\\right)$.',
        options: [
          '$0$',
          '$\\dfrac{1}{2\\sqrt{2}}$',
          '$\\dfrac{1}{4\\sqrt{2}}$',
          '$\\dfrac{1}{\\sqrt{2}}$',
        ],
        correctIndex: 0,
        explanation:
          'Factor $x$ from the outer radical: $\\sqrt{x^2 + x^2\\sqrt{1+x^{-4}}} = x\\sqrt{1 + \\sqrt{1+x^{-4}}} = x\\sqrt{2 + \\frac{1}{2}x^{-4} + \\cdots} = x\\sqrt{2}\\left(1 + \\frac{1}{8}x^{-4} + \\cdots\\right)$. Multiplying the excess by $x$ scales as $x^{-2} \\to 0$.',
      },
      {
        id: 'ml-37',
        category: 'challenger',
        topic: 'Removable Singularity in Rational Limit',
        statement:
          'Evaluate $\\lim_{x \\to 1} \\left(\\dfrac{1}{1 - x} - \\dfrac{3}{1 - x^3}\\right)$.',
        options: [
          '$-1$',
          '$1$',
          '$0$',
          '$-\\dfrac{1}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'Combining over $1 - x^3 = (1-x)(1+x+x^2)$ gives $\\frac{(1+x+x^2) - 3}{1 - x^3} = \\frac{x^2 + x - 2}{1 - x^3} = \\frac{(x-1)(x+2)}{-(x-1)(x^2+x+1)} = -\\frac{x+2}{x^2+x+1} \\to -\\frac{3}{3} = -1$.',
      },
      {
        id: 'ml-38',
        category: 'challenger',
        topic: 'Limit of (tan x)^tan(2x)',
        statement:
          'Evaluate $\\lim_{x \\to \\pi/4} (\\tan x)^{\\tan(2x)}$.',
        options: [
          '$1$',
          '$e$',
          '$e^{-1}$',
          '$e^{-2}$',
        ],
        correctIndex: 2,
        explanation:
          'Setting $x = \\frac{\\pi}{4} + h$ ($h \\to 0$) gives $\\tan x = \\frac{1+\\tan h}{1-\\tan h} = 1 + 2h + \\cdots$ and $\\tan(2x) = \\tan(\\frac{\\pi}{2} + 2h) = -\\cot(2h) \\sim -\\frac{1}{2h}$. The exponent of $e$ is $\\lim_{h\\to 0} (2h)\\left(-\\frac{1}{2h}\\right) = -1$, yielding $e^{-1}$.',
      },
      {
        id: 'ml-39',
        category: 'challenger',
        topic: 'Continuity with Floor & Cosine',
        statement:
          'Let $f(x) = \\lfloor x \\rfloor \\cos\\!\\left(\\frac{2x - 1}{2}\\pi\\right)$ for $x \\in \\mathbb{R}$. Where is $f(x)$ discontinuous?',
        options: [
          'At every integer $x \\in \\mathbb{Z}$',
          'At every half-integer $x = n + 1/2$',
          'Nowhere ($f$ is continuous on all of $\\mathbb{R}$)',
          'Only at $x = 0$',
        ],
        correctIndex: 2,
        explanation:
          'The potential jumps of $\\lfloor x \\rfloor$ occur exclusively at integers $n \\in \\mathbb{Z}$. However, at every $x = n \\in \\mathbb{Z}$, $\\cos\\!\\left(\\left(n - \\frac{1}{2}\\right)\\pi\\right) = 0$, killing the left/right jump: $\\text{LHL} = (n-1)\\cdot 0 = 0 = n \\cdot 0 = \\text{RHL} = f(n)$. Thus $f$ is continuous everywhere.',
      },
      {
        id: 'ml-40',
        category: 'challenger',
        topic: 'Piecewise Trigonometric Limit at Origin',
        statement:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{\\sin(\\pi \\cos^2 x)}{x^2}$.',
        options: [
          '$\\pi$',
          '$-\\pi$',
          '$\\dfrac{\\pi}{2}$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'Write $\\sin(\\pi\\cos^2 x) = \\sin(\\pi - \\pi\\sin^2 x) = \\sin(\\pi\\sin^2 x)$. Thus $\\frac{\\sin(\\pi\\sin^2 x)}{\\pi\\sin^2 x} \\cdot \\pi \\left(\\frac{\\sin x}{x}\\right)^2 \\to 1 \\cdot \\pi \\cdot 1 = \\pi$.',
      },
    ],
  },

  'math-diff': {
    chapterLabel: 'Chapter 11',
    title: 'Differentiation & AoD — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (22 IAT-Level, 8 Official IAT PYQs, 10 Challengers) covering first-principles derivatives, chain/implicit/parametric/logarithmic differentiation, higher-order derivatives, tangents and normals, monotonicity, and maxima/minima.',
    storageKey: 'imp_q_math_diff_v2',
    questions: [
      {
        id: 'md-1',
        category: 'iat_level',
        topic: 'Parametric Second Derivative',
        statement:
          'If $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$ ($a > 0$), then $\\dfrac{d^2 y}{dx^2}$ at $\\theta = \\dfrac{\\pi}{2}$ is:',
        options: [
          '$-\\dfrac{1}{a}$',
          '$\\dfrac{1}{a}$',
          '$-\\dfrac{2}{a}$',
          '$-\\dfrac{1}{2a}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{dy}{dx} = \\frac{\\sin\\theta}{1-\\cos\\theta} = \\cot(\\theta/2)$. Differentiating w.r.t. $x$ gives $\\frac{d^2y}{dx^2} = -\\frac{1}{2}\\csc^2(\\frac{\\theta}{2}) \\cdot \\frac{1}{a(1-\\cos\\theta)} = -\\frac{1}{a}$ at $\\theta = \\frac{\\pi}{2}$.',
      },
      {
        id: 'md-2',
        category: 'iat_level',
        topic: 'Implicit Differentiation & Normals',
        statement:
          'The equation of the normal to the curve $x^{2/3} + y^{2/3} = 2$ at the point $(1, 1)$ is:',
        options: [
          '$x + y = 2$',
          '$x - y = 0$',
          '$x - 2y + 1 = 0$',
          '$2x - y - 1 = 0$',
        ],
        correctIndex: 1,
        explanation:
          'Differentiating implicitly gives $\\frac{dy}{dx}\\big|_{(1,1)} = -1$, so the normal has slope $+1$ and passes through $(1, 1)$: $x - y = 0$.',
      },
      {
        id: 'md-3',
        category: 'iat_level',
        topic: 'Increasing & Decreasing Functions',
        statement:
          'The interval in which the function $f(x) = x^2 e^{-x}$ is strictly increasing is:',
        options: [
          '$(-\\infty, 0)$',
          '$(2, \\infty)$',
          '$(0, 2)$',
          '$(-\\infty, \\infty)$',
        ],
        correctIndex: 2,
        explanation:
          "$f'(x) = x(2 - x)e^{-x} > 0 \\iff x \\in (0, 2)$.",
      },
      {
        id: 'md-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Inscribed Rectangle Optimization',
        statement:
          'What is the largest area of a rectangle, whose sides are parallel to the coordinate axes, that can be inscribed under the graph of the curve $y = 1 - x^2$ and above the $X$-axis?',
        options: [
          '$\\dfrac{4}{3\\sqrt{3}}$',
          '$\\dfrac{2}{3\\sqrt{3}}$',
          '$\\dfrac{4}{3}$',
          '$\\dfrac{1}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'With vertices $(\\pm x, 0)$ and $(\\pm x, 1-x^2)$, $A(x) = 2x(1 - x^2)$. Setting $A\'(x) = 2 - 6x^2 = 0$ gives $x = \\frac{1}{\\sqrt{3}}$, and $A_{\\max} = \\frac{4}{3\\sqrt{3}}$.',
      },
      {
        id: 'md-5',
        category: 'challenger',
        topic: 'Wire-Cutting Area Minimization',
        statement:
          'A wire of length $28\\text{ m}$ is cut into two pieces. One piece is bent into a circle and the other into a square. For the sum of the areas of the circle and the square to be minimum, the ratio of the length of the piece bent into the square to that bent into the circle is:',
        options: [
          '$\\dfrac{\\pi}{4}$',
          '$\\dfrac{4}{\\pi}$',
          '$\\dfrac{2}{\\pi}$',
          '$\\dfrac{\\pi}{2}$',
        ],
        correctIndex: 1,
        explanation:
          'If $x$ goes to the circle and $28 - x$ to the square, $A(x) = \\frac{x^2}{4\\pi} + \\frac{(28-x)^2}{16}$. Setting $A\'(x) = \\frac{x}{2\\pi} - \\frac{28-x}{8} = 0$ yields $\\frac{28 - x}{x} = \\frac{4}{\\pi}$.',
      },
      {
        id: 'md-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Differentiability & Exponential Functional Equation',
        statement:
          'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a differentiable function with $f^\\prime(0) = 1$ and $f(x + y) = f(x)f(y)$ for all $x, y \\in \\mathbb{R}$. Which statement holds?',
        options: [
          '$f$ is decreasing, but $f^\\prime$ is increasing',
          'Both $f$ and $f^\\prime$ are increasing functions',
          '$f$ is increasing, but $f^\\prime$ is decreasing',
          'Both $f$ and $f^\\prime$ are decreasing functions',
        ],
        correctIndex: 1,
        explanation:
          'From $f^\\prime(x) = \\lim_{h\\to 0} f(x)\\frac{f(h)-1}{h} = f(x)f^\\prime(0) = f(x)$ and $f(0)=1$ ($f \\not\\equiv 0$), we obtain $f(x) = e^x$. Both $f(x) = e^x$ and $f^\\prime(x) = e^x$ are strictly increasing on $\\mathbb{R}$.',
      },
      {
        id: 'md-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'Higher-Order Differentiability at Origin',
        statement:
          'Consider $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^2 |x|$. Which of the following statements is correct?',
        options: [
          '$f^\\prime$ is differentiable, but $f^{\\prime\\prime}$ is not',
          '$f$ is continuous, but not differentiable',
          '$f$ is differentiable, but $f^\\prime$ is not differentiable',
          '$f^{\\prime\\prime}$ is differentiable everywhere',
        ],
        correctIndex: 0,
        explanation:
          '$f(x) = x^3$ ($x\\ge 0$) and $-x^3$ ($x<0$), so $f^\\prime(x) = 3x|x|$ everywhere (including $f^\\prime(0)=0$) and $f^{\\prime\\prime}(x) = 6|x|$ everywhere (with $f^{\\prime\\prime}(0)=0$). However, $f^{\\prime\\prime}(x) = 6|x|$ has a corner at $x=0$ ($\\text{LHD}=-6 \\neq 6=\\text{RHD}$), so $f^{\\prime\\prime}$ is not differentiable at $0$.',
      },
      {
        id: 'md-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Higher Derivatives of Polynomials',
        statement:
          'Let $f(x)$ be a polynomial satisfying $f(0) = 0$, $f^\\prime(0) = 1$, $f^{\\prime\\prime}(0) = 4$, and $f^{(3)}(x) = f^{(5)}(x)$ for all $x$. Find $f(5)$.',
        options: [
          '$55$',
          '$25$',
          '$35$',
          '$105$',
        ],
        correctIndex: 0,
        explanation:
          'Since $f^{(3)}$ is a polynomial equal to its own second derivative $f^{(5)}$, $f^{(3)}$ must be identically $0$ (differentiating a non-zero polynomial lowers its degree). Hence $\\deg f \\le 2$: $f(x) = 0 + 1x + \\frac{4}{2!}x^2 = 2x^2 + x$, giving $f(5) = 2(25) + 5 = 55$.',
      },
      {
        id: 'md-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Extrema of Composite Increasing Function',
        statement:
          'Let $a \\neq 0$ be real and $f: \\mathbb{R} \\to \\mathbb{R}$ be differentiable with $f^\\prime(x) > 0$ for all $x$. Consider $g(x) = f(2a^2 x - ax^2)$. Then $g$ has a:',
        options: [
          'Local maximum at $x = a$ if $a > 0$',
          'Local maximum at $x = a$ if $a < 0$',
          'Local minimum at $x = a$ if $a > 0$',
          'Point of inflection at $x = a$',
        ],
        correctIndex: 0,
        explanation:
          'Let $h(x) = 2a^2 x - ax^2$. Since $f$ strictly increases, extrema of $g = f \\circ h$ coincide with those of $h$. Here $h^\\prime(x) = 2a(a - x) = 0 \\implies x = a$, and $h^{\\prime\\prime}(a) = -2a < 0$ when $a > 0$, giving a local maximum.',
      },
      {
        id: 'md-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Monotonicity Intervals of Cubics',
        statement:
          'The cubic polynomial $f(x) = 2x^3 - 15x^2 + 36x - 5$ is strictly:',
        options: [
          'Increasing on $(0, 2)$',
          'Decreasing on $(-3, 0)$',
          'Increasing on $(2, 3)$',
          'Decreasing on $(3, \\infty)$',
        ],
        correctIndex: 0,
        explanation:
          '$f^\\prime(x) = 6x^2 - 30x + 36 = 6(x - 2)(x - 3) > 0$ on $(-\\infty, 2) \\cup (3, \\infty)$. Since $(0, 2) \\subset (-\\infty, 2)$, $f$ is strictly increasing on $(0, 2)$.',
      },
      {
        id: 'md-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Sign of Derivative & Integral Bounds',
        statement:
          'Let $f: (-1, 2) \\to \\mathbb{R}$ be differentiable with $f^\\prime(x) = \\dfrac{2}{x^2 - 5}$ and $f(0) = 0$. In which interval does $f(1)$ lie?',
        options: [
          '$(-\\infty, 0)$',
          '$(0, 2)$',
          '$(2, 4)$',
          '$(4, \\infty)$',
        ],
        correctIndex: 0,
        explanation:
          'For $x \\in [0, 1]$, $x^2 - 5 < 0 \\implies f^\\prime(x) < 0$, so $f$ is strictly decreasing on $[0, 1]$. Thus $f(1) < f(0) = 0$, placing $f(1) \\in (-\\infty, 0)$.',
      },
      {
        id: 'md-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Differentiability at x = 0',
        statement:
          'Which one of the following functions is differentiable at $x = 0$?',
        options: [
          '$\\cos|x|$',
          '$\\sin|x|$',
          '$|x|^{1/2}$',
          '$|x|$',
        ],
        correctIndex: 0,
        explanation:
          'Because $\\cos$ is even, $\\cos|x| = \\cos x$ for all $x \\in \\mathbb{R}$, which is infinitely differentiable at $0$. All other options have sharp corners or vertical tangents at $0$.',
      },
      {
        id: 'md-13',
        category: 'iat_level',
        topic: 'Chain Rule & Standard Derivatives',
        statement:
          'If $y = \\sin(\\cos x)$, find $\\dfrac{dy}{dx}$.',
        options: [
          '$-\\cos(\\cos x)\\sin x$',
          '$\\cos(\\cos x)\\sin x$',
          '$-\\sin(\\sin x)\\cos x$',
          '$\\cos(\\cos x)\\cos x$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{dy}{dx} = \\cos(\\cos x) \\cdot \\frac{d}{dx}(\\cos x) = -\\sin x\\cos(\\cos x)$.',
      },
      {
        id: 'md-14',
        category: 'iat_level',
        topic: 'Logarithmic Base-Change Derivative',
        statement:
          'Let $y = \\log_x(\\ln x)$ for $x > 1$. Find $\\dfrac{dy}{dx}$.',
        options: [
          '$\\dfrac{1}{x\\ln x}$',
          '$\\dfrac{1 - \\ln(\\ln x)}{x(\\ln x)^2}$',
          '$\\dfrac{\\ln(\\ln x)}{x\\ln x}$',
          '$\\dfrac{1}{x\\ln x} - \\dfrac{\\ln(\\ln x)}{x\\ln x}$',
        ],
        correctIndex: 1,
        explanation:
          'Using $y = \\frac{\\ln(\\ln x)}{\\ln x}$, the quotient rule yields $\\frac{(\\ln x)\\frac{1}{x\\ln x} - \\ln(\\ln x)\\frac{1}{x}}{(\\ln x)^2} = \\frac{1 - \\ln(\\ln x)}{x(\\ln x)^2}$.',
      },
      {
        id: 'md-15',
        category: 'iat_level',
        topic: 'Logarithmic Differentiation of x^sin x',
        statement:
          'Let $y = x^{\\sin x}$ ($x > 0$). Find $\\dfrac{dy}{dx}$ at $x = \\dfrac{\\pi}{2}$.',
        options: [
          '$0$',
          '$1$',
          '$\\dfrac{\\pi}{2}$',
          '$\\dfrac{2}{\\pi}$',
        ],
        correctIndex: 1,
        explanation:
          '$y^\\prime = x^{\\sin x}\\left(\\cos x \\ln x + \\frac{\\sin x}{x}\\right)$. At $x = \\frac{\\pi}{2}$, $\\cos(\\pi/2) = 0$, $\\sin(\\pi/2) = 1$, so $y^\\prime(\\pi/2) = \\frac{\\pi}{2}\\cdot \\frac{1}{\\pi/2} = 1$.',
      },
      {
        id: 'md-16',
        category: 'iat_level',
        topic: 'Inverse Trig Chain Rule Substitution',
        statement:
          'Let $f(x) = \\tan^{-1}\\!\\left(\\dfrac{2x}{1 - x^2}\\right)$ for $x \\in (-1, 1)$. Find $f^\\prime(x)$.',
        options: [
          '$\\dfrac{1}{1 + x^2}$',
          '$\\dfrac{2}{1 + x^2}$',
          '$-\\dfrac{2}{1 + x^2}$',
          '$\\dfrac{1}{\\sqrt{1 - x^2}}$',
        ],
        correctIndex: 1,
        explanation:
          'For $x \\in (-1, 1)$, setting $x = \\tan\\theta$ with $\\theta \\in (-\\frac{\\pi}{4}, \\frac{\\pi}{4})$ puts $2\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, so $f(x) = 2\\tan^{-1} x$ and $f^\\prime(x) = \\frac{2}{1 + x^2}$.',
      },
      {
        id: 'md-17',
        category: 'iat_level',
        topic: 'Inverse Trig Principal Branch Derivative',
        statement:
          'Let $y = \\sin^{-1}\\!\\left(\\dfrac{2x}{1 + x^2}\\right)$. For $x > 1$, find $\\dfrac{dy}{dx}$.',
        options: [
          '$\\dfrac{2}{1 + x^2}$',
          '$-\\dfrac{2}{1 + x^2}$',
          '$\\dfrac{1}{1 + x^2}$',
          '$-\\dfrac{1}{1 + x^2}$',
        ],
        correctIndex: 1,
        explanation:
          'With $x = \\tan\\theta$ and $\\theta \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$, $2\\theta \\in (\\frac{\\pi}{2}, \\pi)$, so $\\sin^{-1}(\\sin 2\\theta) = \\pi - 2\\theta = \\pi - 2\\tan^{-1} x$. Differentiating yields $-\\frac{2}{1+x^2}$.',
      },
      {
        id: 'md-18',
        category: 'iat_level',
        topic: 'Homogeneous Exponential Implicit Derivative',
        statement:
          'If $x^m y^n = (x + y)^{m + n}$ for $x, y > 0$, find $\\dfrac{dy}{dx}$.',
        options: [
          '$\\dfrac{x}{y}$',
          '$-\\dfrac{y}{x}$',
          '$\\dfrac{y}{x}$',
          '$\\dfrac{my}{nx}$',
        ],
        correctIndex: 2,
        explanation:
          'Taking logarithms gives $m\\ln x + n\\ln y = (m+n)\\ln(x+y)$, and differentiating yields $\\frac{m}{x} + \\frac{n}{y}y^\\prime = \\frac{m+n}{x+y}(1 + y^\\prime)$, which simplifies directly to $\\frac{dy}{dx} = \\frac{y}{x}$.',
      },
      {
        id: 'md-19',
        category: 'iat_level',
        topic: 'Implicit Second Derivative',
        statement:
          'If $x^2 + y^2 = a^2$, find $\\dfrac{d^2y}{dx^2}$ in terms of $a$ and $y$.',
        options: [
          '$-\\dfrac{a^2}{y^3}$',
          '$\\dfrac{a^2}{y^3}$',
          '$-\\dfrac{x^2}{y^3}$',
          '$\\dfrac{x^2}{y^3}$',
        ],
        correctIndex: 0,
        explanation:
          '$y^\\prime = -\\frac{x}{y}$, so $y^{\\prime\\prime} = -\\frac{y - x y^\\prime}{y^2} = -\\frac{y + x^2/y}{y^2} = -\\frac{x^2 + y^2}{y^3} = -\\frac{a^2}{y^3}$.',
      },
      {
        id: 'md-20',
        category: 'iat_level',
        topic: 'Differentiation w.r.t Another Function',
        statement:
          'Evaluate the derivative of $u = \\tan^{-1}\\!\\left(\\dfrac{\\sqrt{1 + x^2} - 1}{x}\\right)$ with respect to $v = \\tan^{-1} x$.',
        options: [
          '$1$',
          '$2$',
          '$\\dfrac{1}{2}$',
          '$-\\dfrac{1}{2}$',
        ],
        correctIndex: 2,
        explanation:
          'Putting $x = \\tan\\theta$ gives $u = \\tan^{-1}\\!\\left(\\frac{\\sec\\theta - 1}{\\tan\\theta}\\right) = \\tan^{-1}\\!\\left(\\tan\\frac{\\theta}{2}\\right) = \\frac{\\theta}{2} = \\frac{v}{2}$, so $\\frac{du}{dv} = \\frac{1}{2}$.',
      },
      {
        id: 'md-21',
        category: 'iat_level',
        topic: 'Non-Differentiability of |cos x - sin x|',
        statement:
          'Find the number of points in $(0, 2\\pi)$ where $f(x) = |\\cos x - \\sin x|$ is NOT differentiable.',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$4$',
        ],
        correctIndex: 1,
        explanation:
          'Sharp corners occur at simple zeros of $\\cos x - \\sin x = 0 \\implies \\tan x = 1$, which gives $x = \\frac{\\pi}{4}$ and $x = \\frac{5\\pi}{4}$ in $(0, 2\\pi)$ ($2$ points).',
      },
      {
        id: 'md-22',
        category: 'iat_level',
        topic: 'Differentiability Piecewise Matching',
        statement:
          'Find $(a, b)$ so that $f(x) = \\begin{cases} x^2 + 3x + a, & x \\le 1 \\\\ bx + 2, & x > 1 \\end{cases}$ is differentiable at $x = 1$.',
        options: [
          '$a = 3, b = 5$',
          '$a = 5, b = 3$',
          '$a = 4, b = 5$',
          '$a = 5, b = 4$',
        ],
        correctIndex: 0,
        explanation:
          'Matching derivatives gives $2(1) + 3 = b \\implies b = 5$; matching values gives $1 + 3 + a = b + 2 = 7 \\implies a = 3$.',
      },
      {
        id: 'md-23',
        category: 'iat_level',
        topic: 'Rate of Change Ratio (Sphere V vs S)',
        statement:
          'What is the instantaneous rate of change of the volume of a sphere with respect to its surface area when its radius is $10\\text{ cm}$?',
        options: [
          '$5\\text{ cm}$',
          '$10\\text{ cm}$',
          '$2.5\\text{ cm}$',
          '$0.5\\text{ cm}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{dV}{dS} = \\frac{dV/dr}{dS/dr} = \\frac{4\\pi r^2}{8\\pi r} = \\frac{r}{2} = \\frac{10}{2} = 5\\text{ cm}$.',
      },
      {
        id: 'md-24',
        category: 'iat_level',
        topic: 'Related Rates (Cube Surface & Volume)',
        statement:
          'The volume of a cube increases at $9\\text{ cm}^3/\\text{s}$. At what rate is its surface area increasing when the edge length is $10\\text{ cm}$?',
        options: [
          '$0.36\\text{ cm}^2/\\text{s}$',
          '$3.6\\text{ cm}^2/\\text{s}$',
          '$1.8\\text{ cm}^2/\\text{s}$',
          '$36\\text{ cm}^2/\\text{s}$',
        ],
        correctIndex: 1,
        explanation:
          '$V = x^3 \\implies \\frac{dx}{dt} = \\frac{9}{3(100)} = 0.03\\text{ cm/s}$. Surface area $S = 6x^2 \\implies \\frac{dS}{dt} = 12x\\frac{dx}{dt} = 120(0.03) = 3.6\\text{ cm}^2/\\text{s}$.',
      },
      {
        id: 'md-25',
        category: 'iat_level',
        topic: 'Related Rates (Lamppost Shadow)',
        statement:
          'A man of height $2\\text{ m}$ walks directly away from a $6\\text{ m}$-tall lamppost at $5\\text{ km/h}$. At what rate does the length of his shadow increase?',
        options: [
          '$2.5\\text{ km/h}$',
          '$5\\text{ km/h}$',
          '$7.5\\text{ km/h}$',
          '$1.25\\text{ km/h}$',
        ],
        correctIndex: 0,
        explanation:
          'By similar triangles, $\\frac{6}{x + s} = \\frac{2}{s} \\implies s = \\frac{x}{2}$, so $\\frac{ds}{dt} = \\frac{1}{2}\\frac{dx}{dt} = 2.5\\text{ km/h}$.',
      },
      {
        id: 'md-26',
        category: 'iat_level',
        topic: 'Tangent Parallel to Given Line',
        statement:
          'Find the tangent to $y = x\\ln x$ ($x > 0$) that is parallel to the line $y = 2x - 3$.',
        options: [
          '$y = 2x - e$',
          '$y = 2x + e$',
          '$y = 2x - 1$',
          '$y = 2x - e^2$',
        ],
        correctIndex: 0,
        explanation:
          '$y^\\prime = 1 + \\ln x = 2 \\implies x = e$, where $y = e$. Tangent: $y - e = 2(x - e) \\implies y = 2x - e$.',
      },
      {
        id: 'md-27',
        category: 'iat_level',
        topic: 'Equation of Normal via Implicit Derivative',
        statement:
          'Find the normal line to the curve $x^2 y + y^2 x = 6$ at $(1, 2)$.',
        options: [
          '$5x - 4y + 3 = 0$',
          '$4x - 5y + 6 = 0$',
          '$5x - 8y + 11 = 0$',
          '$5x + 4y - 13 = 0$',
        ],
        correctIndex: 2,
        explanation:
          'Differentiating gives $(2xy + y^2) + (x^2 + 2xy)y^\\prime = 0$. At $(1, 2)$, $8 + 5y^\\prime = 0 \\implies m_T = -\\frac{8}{5}$, so $m_N = \\frac{5}{8}$. Line: $y - 2 = \\frac{5}{8}(x - 1) \\implies 5x - 8y + 11 = 0$.',
      },
      {
        id: 'md-28',
        category: 'iat_level',
        topic: 'Angle Between Curves in First Quadrant',
        statement:
          'What is the acute angle of intersection between $y = x^2$ and $x^2 + y^2 = 2$ in the first quadrant?',
        options: [
          '$\\tan^{-1}(2)$',
          '$\\tan^{-1}(3)$',
          '$\\tan^{-1}\\!\\left(\\dfrac{1}{3}\\right)$',
          '$\\tan^{-1}(\\sqrt{2})$',
        ],
        correctIndex: 1,
        explanation:
          'In Quadrant I they intersect at $(1, 1)$ ($y + y^2 = 2$). Slopes are $m_1 = 2(1) = 2$ and $m_2 = -1/1 = -1$. Thus $\\tan\\theta = \\left|\\frac{2 - (-1)}{1 + 2(-1)}\\right| = 3 \\implies \\theta = \\tan^{-1}(3)$.',
      },
      {
        id: 'md-29',
        category: 'iat_level',
        topic: 'Monotonicity of Rational Function',
        statement:
          'On which maximal open interval is $f(x) = \\dfrac{x}{1 + x^2}$ strictly increasing?',
        options: [
          '$(-\\infty, -1) \\cup (1, \\infty)$',
          '$(-1, 1)$',
          '$(0, \\infty)$',
          '$\\mathbb{R}$',
        ],
        correctIndex: 1,
        explanation:
          '$f^\\prime(x) = \\frac{1 - x^2}{(1+x^2)^2} > 0 \\iff x^2 < 1 \\iff x \\in (-1, 1)$.',
      },
      {
        id: 'md-30',
        category: 'iat_level',
        topic: 'Absolute Minimum of x^x',
        statement:
          'Find the global minimum value of $f(x) = x^x$ for $x > 0$.',
        options: [
          '$1$',
          '$e$',
          '$e^{-1/e}$',
          '$e^{1/e}$',
        ],
        correctIndex: 2,
        explanation:
          '$f^\\prime(x) = x^x(1 + \\ln x) = 0 \\implies x = \\frac{1}{e}$, where $f^{\\prime\\prime}(1/e) > 0$, giving $f_{\\min} = (1/e)^{1/e} = e^{-1/e}$.',
      },
      {
        id: 'md-31',
        category: 'iat_level',
        topic: 'Global Monotonicity Parameter Condition',
        statement:
          'For what values of $k$ is $f(x) = kx^3 - 9kx^2 + 9x + 3$ increasing for all $x \\in \\mathbb{R}$?',
        options: [
          '$(0, 1/3]$',
          '$[0, 1/3]$',
          '$[0, 3]$',
          '$(0, 3)$',
        ],
        correctIndex: 1,
        explanation:
          '$f^\\prime(x) = 3(kx^2 - 6kx + 3) \\ge 0$ everywhere. For $k = 0$, $f^\\prime = 9 > 0$ holds; for $k > 0$, discriminant $\\Delta = 36k^2 - 12k \\le 0 \\implies 0 < k \\le \\frac{1}{3}$. Combined: $k \\in [0, 1/3]$.',
      },
      {
        id: 'md-32',
        category: 'challenger',
        topic: 'Second Derivative of Inverse Function',
        statement:
          'Let $f(x) = x^5 + x^3 + x$ and let $g = f^{-1}$ be its inverse function. Evaluate $g^{\\prime\\prime}(3)$.',
        options: [
          '$-\\dfrac{4}{27}$',
          '$-\\dfrac{8}{343}$',
          '$-\\dfrac{26}{729}$',
          '$-\\dfrac{14}{27}$',
        ],
        correctIndex: 2,
        keyFormula: '$(f^{-1})^{\\prime\\prime}(y) = -\\frac{f^{\\prime\\prime}(x)}{[f^\\prime(x)]^3}$ at $x = f^{-1}(y)$',
        explanation:
          'Notice $f(1) = 3 \\implies g(3) = 1$. With $f^\\prime(x) = 5x^4 + 3x^2 + 1 \\implies f^\\prime(1) = 9$ and $f^{\\prime\\prime}(x) = 20x^3 + 6x \\implies f^{\\prime\\prime}(1) = 26$, we obtain $g^{\\prime\\prime}(3) = -\\frac{26}{9^3} = -\\frac{26}{729}$.',
      },
      {
        id: 'md-33',
        category: 'challenger',
        topic: 'Newton-Leibniz Derivative of Integral',
        statement:
          'Let $g(x) = \\int_{\\sin x}^{\\cos x} e^{-t^2}\\,dt$. Evaluate $g^\\prime\\!\\left(\\dfrac{\\pi}{4}\\right)$.',
        options: [
          '$-\\sqrt{2}\\,e^{-1/2}$',
          '$\\sqrt{2}\\,e^{-1/2}$',
          '$-2e^{-1/2}$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'By Leibniz’s rule, $g^\\prime(x) = e^{-\\cos^2 x}(-\\sin x) - e^{-\\sin^2 x}(\\cos x)$. At $x = \\frac{\\pi}{4}$, $g^\\prime(\\pi/4) = e^{-1/2}\\left(-\\frac{1}{\\sqrt{2}} - \\frac{1}{\\sqrt{2}}\\right) = -\\sqrt{2}e^{-1/2}$.',
      },
      {
        id: 'md-34',
        category: 'challenger',
        topic: 'Parametric Second Derivative of Involute',
        statement:
          'A curve is defined parametrically by $x = a(\\cos t + t\\sin t)$ and $y = a(\\sin t - t\\cos t)$ ($a, t > 0$). Find $\\dfrac{d^2y}{dx^2}$ at $t = \\dfrac{\\pi}{4}$.',
        options: [
          '$\\dfrac{4\\sqrt{2}}{a\\pi}$',
          '$\\dfrac{8\\sqrt{2}}{a\\pi}$',
          '$\\dfrac{2\\sqrt{2}}{a\\pi}$',
          '$\\dfrac{\\sqrt{2}}{a\\pi}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\frac{dx}{dt} = at\\cos t$ and $\\frac{dy}{dt} = at\\sin t$, so $\\frac{dy}{dx} = \\tan t$. Then $\\frac{d^2y}{dx^2} = \\frac{\\sec^2 t}{at\\cos t} = \\frac{\\sec^3 t}{at}$. At $t = \\frac{\\pi}{4}$, $\\frac{(\\sqrt{2})^3}{a(\\pi/4)} = \\frac{8\\sqrt{2}}{a\\pi}$.',
      },
      {
        id: 'md-35',
        category: 'challenger',
        topic: 'Derivative Identity for Radical Power',
        statement:
          'If $y = \\left(x + \\sqrt{1 + x^2}\\right)^n$, which second-order identity does $y$ satisfy?',
        options: [
          '$(1 + x^2)y^{\\prime\\prime} + xy^\\prime - n^2 y = 0$',
          '$(1 + x^2)y^{\\prime\\prime} - xy^\\prime + n^2 y = 0$',
          '$(1 + x^2)y^{\\prime\\prime} + xy^\\prime + n^2 y = 0$',
          '$(1 - x^2)y^{\\prime\\prime} - xy^\\prime - n^2 y = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Differentiating gives $y^\\prime = \\frac{ny}{\\sqrt{1+x^2}} \\implies (1+x^2)(y^\\prime)^2 = n^2 y^2$. Differentiating again and dividing by $2y^\\prime$ yields $(1+x^2)y^{\\prime\\prime} + xy^\\prime - n^2 y = 0$.',
      },
      {
        id: 'md-36',
        category: 'challenger',
        topic: 'Rolle’s Theorem on Degree-4 Polynomial',
        statement:
          'Let $f(x)$ be a polynomial of degree $4$ with $f(1) = 1, f(2) = 2, f(3) = 3, f(4) = 4$, and $f(5) = 6$. How many distinct real roots does $f^{\\prime\\prime}(x) = 0$ possess?',
        options: [
          '$0$',
          '$1$',
          '$2$',
          '$3$',
        ],
        correctIndex: 2,
        explanation:
          '$g(x) = f(x) - x$ is a degree-$4$ polynomial with $4$ distinct real roots $1, 2, 3, 4$. By Rolle’s Theorem, $g^\\prime(x)$ has $3$ distinct real roots, so $g^{\\prime\\prime}(x) = f^{\\prime\\prime}(x)$ (degree $2$) has $2$ distinct real roots.',
      },
      {
        id: 'md-37',
        category: 'challenger',
        topic: 'Maximum Cylinder in a Cone',
        statement:
          'A right circular cylinder is inscribed inside a right circular cone of fixed radius $R$ and height $H$. Find the maximum volume of the inscribed cylinder.',
        options: [
          '$\\dfrac{4}{27}\\pi R^2 H$',
          '$\\dfrac{4}{9}\\pi R^2 H$',
          '$\\dfrac{2}{27}\\pi R^2 H$',
          '$\\dfrac{8}{27}\\pi R^2 H$',
        ],
        correctIndex: 0,
        explanation:
          'With cylinder radius $r$ and height $h = H(1 - r/R)$, $V(r) = \\pi H(r^2 - r^3/R)$. Setting $V^\\prime(r) = 0$ gives $r = \\frac{2R}{3}$ and $h = \\frac{H}{3}$, so $V_{\\max} = \\pi\\left(\\frac{4R^2}{9}\\right)\\left(\\frac{H}{3}\\right) = \\frac{4}{27}\\pi R^2 H$.',
      },
      {
        id: 'md-38',
        category: 'challenger',
        topic: 'Global Maximum on [0, ∞)',
        statement:
          'Find the global maximum value of $f(x) = (x^2 - x + 1)e^{-x}$ on the interval $[0, \\infty)$.',
        options: [
          '$\\dfrac{1}{e}$',
          '$\\dfrac{3}{e^2}$',
          '$1$',
          '$e$',
        ],
        correctIndex: 2,
        explanation:
          '$f^\\prime(x) = -e^{-x}(x-1)(x-2)$ gives critical points $1$ and $2$. Comparing $f(0) = 1$, $f(1) = e^{-1} \\approx 0.368$, $f(2) = 3e^{-2} \\approx 0.406$, and $\\lim_{x\\to\\infty} f(x) = 0$ reveals the global maximum is $1$ at $x = 0$.',
      },
      {
        id: 'md-39',
        category: 'challenger',
        topic: 'Shortest Distance: Parabola to Line',
        statement:
          'Find the shortest distance between the parabola $y = x^2 - 1$ and the line $y = x - 3$.',
        options: [
          '$\\dfrac{7}{4\\sqrt{2}}$',
          '$\\dfrac{9}{4\\sqrt{2}}$',
          '$\\dfrac{7}{2\\sqrt{2}}$',
          '$\\dfrac{9}{2\\sqrt{2}}$',
        ],
        correctIndex: 0,
        explanation:
          'Minimum distance occurs where the parabola’s tangent has slope $1$: $y^\\prime = 2x = 1 \\implies x = \\frac{1}{2}, y = -\\frac{3}{4}$. Distance from $\\left(\\frac{1}{2}, -\\frac{3}{4}\\right)$ to $x - y - 3 = 0$ is $\\frac{|1/2 + 3/4 - 3|}{\\sqrt{2}} = \\frac{7}{4\\sqrt{2}}$.',
      },
      {
        id: 'md-40',
        category: 'challenger',
        topic: 'Monotonicity on Difference of Increasing Functions',
        statement:
          'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be differentiable with $f^\\prime(x) > 0$ for all $x \\in \\mathbb{R}$, and define $g(x) = f(x) - f(2x) + f(3x)$. Which statement is ALWAYS true?',
        options: [
          '$g^\\prime(x) > 0$ for all $x \\in \\mathbb{R}$',
          '$g^\\prime(x) < 0$ for all $x \\in \\mathbb{R}$',
          '$g^\\prime(x)$ vanishes only at $x = 0$',
          'The sign of $g^\\prime(x)$ cannot be determined without specifying $f$',
        ],
        correctIndex: 3,
        explanation:
          '$g^\\prime(x) = f^\\prime(x) - 2f^\\prime(2x) + 3f^\\prime(3x)$. For $f(x) = x$, $g^\\prime(x) = 2 > 0$, so $g$ increases; whereas if $f(x)$ rises steeply near $0.1$ (for instance $f(x) = \\tan^{-1}(100(x - 0.1)) + \\epsilon x$), then at $x = 0.05$, $f^\\prime(0.1) \\gg f^\\prime(0.05), f^\\prime(0.15)$, making $g^\\prime(0.05) < 0$. Hence $g$ is neither guaranteed increasing nor decreasing.',
      },
    ],
  },

  'math-integ': {
    chapterLabel: 'Chapter 12',
    title: 'Integration & Applications — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (20 IAT-Level, 10 Official IAT PYQs, 10 Challengers) covering substitution, partial fractions, integration by parts, standard trigonometric/exponential forms, King’s property, Riemann sums, Leibniz differentiation, and bounded areas.',
    storageKey: 'imp_q_math_integ_v2',
    questions: [
      {
        id: 'mi-1',
        category: 'iat_level',
        topic: 'Exponential Integration Form',
        statement:
          'The indefinite integral $\\int e^x \\left(\\dfrac{x}{(x+1)^2}\\right)\\,dx$ equals (where $C$ is an arbitrary constant):',
        options: [
          '$\\dfrac{e^x}{x + 1} + C$',
          '$-\\dfrac{e^x}{x + 1} + C$',
          '$\\dfrac{x e^x}{x + 1} + C$',
          '$\\dfrac{e^x}{(x + 1)^2} + C$',
        ],
        correctIndex: 0,
        keyFormula: "$\\int e^x(f(x) + f'(x))\\,dx = e^x f(x) + C$",
        explanation:
          'Writing $\\frac{x}{(x+1)^2} = \\frac{1}{x+1} - \\frac{1}{(x+1)^2}$ matches $f(x) + f\'(x)$ with $f(x) = \\frac{1}{x+1}$, giving $\\frac{e^x}{x+1} + C$.',
      },
      {
        id: 'mi-2',
        category: 'iat_level',
        topic: "Definite Integrals & King's Property",
        statement:
          'The value of the definite integral $\\int_{0}^{\\pi/2} \\dfrac{x \\sin x \\cos x}{\\sin^4 x + \\cos^4 x}\\,dx$ is:',
        options: [
          '$\\dfrac{\\pi^2}{8}$',
          '$\\dfrac{\\pi^2}{16}$',
          '$\\dfrac{\\pi^2}{4}$',
          '$\\dfrac{\\pi}{8}$',
        ],
        correctIndex: 1,
        explanation:
          'By King\'s property, $2I = \\frac{\\pi}{2}\\int_0^{\\pi/2}\\frac{\\sin x\\cos x}{\\sin^4 x + \\cos^4 x}\\,dx$. Substituting $u = \\tan^2 x$ gives $2I = \\frac{\\pi}{4}\\int_0^\\infty \\frac{du}{u^2 + 1} = \\frac{\\pi^2}{8}$, so $I = \\frac{\\pi^2}{16}$.',
      },
      {
        id: 'mi-3',
        category: 'iat_level',
        topic: 'Area Between Two Curves',
        statement:
          'The area of the region enclosed between the parabola $y = x^2$ and the line $y = x + 2$ is:',
        options: [
          '$\\dfrac{7}{2}$',
          '$\\dfrac{9}{2}$',
          '$\\dfrac{11}{2}$',
          '$4$',
        ],
        correctIndex: 1,
        explanation:
          'The curves intersect at $x = -1$ and $x = 2$. Area $= \\int_{-1}^2 (x + 2 - x^2)\\,dx = \\frac{9}{2}$.',
      },
      {
        id: 'mi-4',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Substitution & Area Under Curve',
        statement:
          'What is the area of the region $\\{(x, y) : 0 \\le y \\le x e^{x^2},\\ 0 \\le x \\le 1\\}$?',
        options: [
          '$\\dfrac{1}{2}(e - 1)$',
          '$e - 1$',
          '$e - 2$',
          '$\\dfrac{1}{2}e$',
        ],
        correctIndex: 0,
        explanation:
          'Substituting $u = x^2$ in $\\int_0^1 x e^{x^2}\\,dx$ gives $\\frac{1}{2}\\int_0^1 e^u\\,du = \\frac{1}{2}(e - 1)$.',
      },
      {
        id: 'mi-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Maximization of Bounded Area',
        statement:
          'For a natural number $n$, let $C_n$ be the curve in the $XY$-plane given by $y = x^n$, where $0 \\le x \\le 1$. Let $A_n$ denote the area of the region bounded between $C_n$ and $C_{n+1}$. Then the largest value of $A_n$ is:',
        options: [
          '$\\dfrac{1}{6}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{12}$',
        ],
        correctIndex: 0,
        explanation:
          '$A_n = \\int_0^1 (x^n - x^{n+1})\\,dx = \\frac{1}{(n+1)(n+2)}$, which decreases with $n$ and attains its maximum at $n = 1$: $A_1 = \\frac{1}{6}$.',
      },
      {
        id: 'mi-6',
        category: 'challenger',
        topic: 'Even Symmetry with Exponential Denominator',
        statement:
          'The value of the definite integral $\\int_{-1}^{1} \\dfrac{x^2 + |x| + 1}{1 + e^x}\\,dx$ is:',
        options: [
          '$\\dfrac{5}{6}$',
          '$\\dfrac{11}{6}$',
          '$\\dfrac{11}{3}$',
          '$\\dfrac{7}{6}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $g(x) = x^2 + |x| + 1$ is even, substituting $x \\to -x$ and adding to $I$ gives $2I = \\int_{-1}^1 g(x)\\,dx = 2\\int_0^1 (x^2 + x + 1)\\,dx$, so $I = \\frac{1}{3} + \\frac{1}{2} + 1 = \\frac{11}{6}$.',
      },
      {
        id: 'mi-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Symmetric Limits & Odd-Even Decomposition',
        statement:
          'Evaluate the definite integral $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\dfrac{(1 + \\sqrt{|x|})\\sin^2 x + \\sin x}{1 + \\sqrt{|x|}}\\,dx$.',
        options: [
          '$0$',
          '$\\pi$',
          '$\\dfrac{\\pi}{2}$',
          '$2\\pi$',
        ],
        correctIndex: 2,
        explanation:
          'Split the integrand into $\\sin^2 x + \\frac{\\sin x}{1 + \\sqrt{|x|}}$. On $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, the second term is odd so its integral is $0$, while $\\sin^2 x$ is even: $I = 2\\int_0^{\\pi/2} \\sin^2 x\\,dx = 2 \\cdot \\frac{\\pi}{4} = \\frac{\\pi}{2}$.',
      },
      {
        id: 'mi-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Area Comparison via Integrand Bounds',
        statement:
          'Let $f : [-1, 1] \\to \\mathbb{R}$ be continuous. For which one of the following functions $f$ is the area of the region $S = \\{(x, y) : -1 \\le x \\le 1,\\ 0 \\le y \\le f(x)\\}$ the largest?',
        options: [
          '$f(x) = \\pi^x |\\sin(\\pi x)|$',
          '$f(x) = \\pi^x |\\cos(\\pi x)|$',
          '$f(x) = \\pi^x \\left(1 + \\left|\\tan\\dfrac{\\pi x}{10}\\right|\\right)$',
          '$f(x) = \\dfrac{\\pi^x}{|x| + 1}$',
        ],
        correctIndex: 2,
        explanation:
          'On $[-1, 1]$, $|\\sin(\\pi x)| \\le 1$, $|\\cos(\\pi x)| \\le 1$, and $\\frac{1}{|x|+1} \\le 1$, so the first, second, and fourth integrands are pointwise $\\le \\pi^x$. In contrast, $\\pi^x\\left(1 + \\left|\\tan\\frac{\\pi x}{10}\\right|\\right) \\ge \\pi^x$ (strictly $> \\pi^x$ for $x \\neq 0$), giving the strictly largest integral.',
      },
      {
        id: 'mi-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Definite Integral as Limit of a Sum',
        statement:
          'The limit $\\displaystyle \\lim_{n \\to \\infty} \\frac{1}{n^{2020}} \\sum_{k=1}^{n} k^{2019}$:',
        options: [
          'is $\\dfrac{1}{2018}$',
          'is $\\dfrac{1}{2020}$',
          'is $\\dfrac{1}{2019}$',
          'does not exist',
        ],
        correctIndex: 1,
        explanation:
          'Rewriting as $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^{2019}$ identifies this as the Riemann sum for $\\int_0^1 x^{2019}\\,dx = \\left[\\frac{x^{2020}}{2020}\\right]_0^1 = \\frac{1}{2020}$.',
      },
      {
        id: 'mi-10',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Even Function & Logistic Symmetry',
        statement:
          'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a non-zero even function such that $\\displaystyle \\int_{-1}^{1} f(x)\\,dx = \\alpha$. Then the value of $\\displaystyle \\int_{-1}^{1} \\dfrac{f(x)}{1 + e^x}\\,dx$ is:',
        options: [
          '$\\alpha$',
          '$\\alpha e^{-\\alpha}$',
          '$\\alpha^2$',
          '$\\dfrac{\\alpha}{2}$',
        ],
        correctIndex: 3,
        explanation:
          'Let $I = \\int_{-1}^1 \\frac{f(x)}{1+e^x}\\,dx$. Substituting $x \\mapsto -x$ and using $f(-x) = f(x)$ gives $I = \\int_{-1}^1 \\frac{e^x f(x)}{1+e^x}\\,dx$. Adding yields $2I = \\int_{-1}^1 f(x)\\,dx = \\alpha \\implies I = \\frac{\\alpha}{2}$.',
      },
      {
        id: 'mi-11',
        category: 'pyq',
        examProvenance: 'IISER IAT 2021',
        topic: 'King\'s Property with Composite Function',
        statement:
          'Let $f(x) = \\ln(1 + x)$ for $x \\ge 0$. Evaluate $\\displaystyle \\int_{0}^{\\pi/2} \\dfrac{f(\\sqrt[3]{\\cos\\theta})}{f(\\sqrt[3]{\\sin\\theta}) + f(\\sqrt[3]{\\cos\\theta})}\\,d\\theta$.',
        options: [
          '$\\dfrac{\\pi}{4}$',
          '$\\dfrac{\\pi}{6}$',
          '$\\dfrac{\\pi}{3}$',
          '$\\dfrac{\\pi}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Replacing $\\theta$ by $\\frac{\\pi}{2} - \\theta$ swaps $\\cos\\theta$ and $\\sin\\theta$. Adding the original and transformed integrals gives $2I = \\int_0^{\\pi/2} 1\\,d\\theta = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
      },
      {
        id: 'mi-12',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Fundamental Theorem of Calculus',
        statement:
          'Let $f$ be a continuous function on $[0, 1]$ and $F$ be an antiderivative of $f$. If $F(0) = 1$ and $\\displaystyle \\int_{0}^{1} f(x)\\,dx = 1$, then $F(1)$ equals:',
        options: [
          '$2$',
          '$0$',
          '$1$',
          '$12$',
        ],
        correctIndex: 0,
        explanation:
          'By the Fundamental Theorem of Calculus, $\\int_0^1 f(x)\\,dx = F(1) - F(0) = 1$, so $F(1) = F(0) + 1 = 1 + 1 = 2$.',
      },
      {
        id: 'mi-13',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Piecewise Definite Integral with Floor Function',
        statement:
          'The value of the definite integral $\\displaystyle \\int_{1}^{100} \\dfrac{\\lfloor x \\rfloor}{x}\\,dx$ (where $\\lfloor x \\rfloor$ is the greatest integer $\\le x$) is:',
        options: [
          '$\\ln\\!\\left(\\dfrac{100^{99}}{99!}\\right)$',
          '$\\ln\\!\\left(\\dfrac{100^{99}}{98!}\\right)$',
          '$\\ln\\!\\left(\\dfrac{100^{98}}{99!}\\right)$',
          '$\\ln\\!\\left(\\dfrac{100^{98}}{98!}\\right)$',
        ],
        correctIndex: 0,
        explanation:
          'Splitting at integers $k = 1, \\dots, 99$: $I = \\sum_{k=1}^{99} k\\int_k^{k+1}\\frac{dx}{x} = \\sum_{k=1}^{99} k\\ln\\frac{k+1}{k} = \\ln\\prod_{k=1}^{99}\\frac{(k+1)^k}{k^k} = \\ln\\left(\\frac{2^1\\cdot 3^2\\cdots 100^{99}}{1^1\\cdot 2^2\\cdots 99^{99}}\\right) = \\ln\\left(\\frac{100^{99}}{99!}\\right)$.',
      },
      {
        id: 'mi-14',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Logarithmic Substitution & Exact Derivative',
        statement:
          'Evaluate the definite integral $I = \\displaystyle \\int_{e^{-\\pi/2}}^{e^{\\pi/2}} \\left(\\sin^2(\\ln x) + \\sin(\\ln x^2)\\right)dx$.',
        options: [
          '$e^{\\pi/2} - e^{-\\pi/2}$',
          '$0$',
          '$\\dfrac{\\pi}{2}e^{\\pi/2}$',
          '$e^{\\pi/2} - 1$',
        ],
        correctIndex: 0,
        explanation:
          'Substitute $t = \\ln x$, so $x = e^t$, $dx = e^t\\,dt$, and $\\ln(x^2) = 2t$. Then $I = \\int_{-\\pi/2}^{\\pi/2} e^t(\\sin^2 t + \\sin 2t)\\,dt$. Because $\\frac{d}{dt}(e^t \\sin^2 t) = e^t(\\sin^2 t + \\sin 2t)$, $I = \\left[e^t\\sin^2 t\\right]_{-\\pi/2}^{\\pi/2} = e^{\\pi/2}(1) - e^{-\\pi/2}(1) = e^{\\pi/2} - e^{-\\pi/2}$.',
      },
      {
        id: 'mi-15',
        category: 'iat_level',
        topic: 'Indefinite Integral via Substitution',
        statement:
          'Evaluate $\\displaystyle \\int \\dfrac{e^x(1 + x)}{\\cos^2(x e^x)}\\,dx$.',
        options: [
          '$\\tan(xe^x) + C$',
          '$\\cot(xe^x) + C$',
          '$-\\tan(xe^x) + C$',
          '$\\sec(xe^x) + C$',
        ],
        correctIndex: 0,
        explanation:
          'Let $t = xe^x$, so $dt = e^x(1+x)\\,dx$. The integral becomes $\\int \\sec^2 t\\,dt = \\tan t + C = \\tan(xe^x) + C$.',
      },
      {
        id: 'mi-16',
        category: 'iat_level',
        topic: 'Partial Fractions',
        statement:
          'Evaluate $\\displaystyle \\int \\dfrac{dx}{x(x^2 + 1)}$.',
        options: [
          '$\\ln|x| - \\dfrac{1}{2}\\ln(x^2 + 1) + C$',
          '$\\ln|x| + \\dfrac{1}{2}\\ln(x^2 + 1) + C$',
          '$\\dfrac{1}{2}\\ln\\left|\\dfrac{x}{x^2 + 1}\\right| + C$',
          '$\\ln(x^2 + 1) - \\ln|x| + C$',
        ],
        correctIndex: 0,
        explanation:
          'Write $\\frac{1}{x(x^2+1)} = \\frac{1}{x} - \\frac{x}{x^2+1}$. Integrating termwise yields $\\ln|x| - \\frac{1}{2}\\ln(x^2+1) + C$.',
      },
      {
        id: 'mi-17',
        category: 'iat_level',
        topic: 'Substitution with Logarithms',
        statement:
          'Evaluate $\\displaystyle \\int \\dfrac{dx}{x \\ln x \\ln(\\ln x)}$ for $x > e$.',
        options: [
          '$\\ln(\\ln x) + C$',
          '$\\ln|\\ln(\\ln x)| + C$',
          '$\\dfrac{1}{\\ln x} + C$',
          '$\\ln|x| + C$',
        ],
        correctIndex: 1,
        explanation:
          'Let $u = \\ln(\\ln x)$, so $du = \\frac{dx}{x\\ln x}$. The integral equals $\\int \\frac{du}{u} = \\ln|\\ln(\\ln x)| + C$.',
      },
      {
        id: 'mi-18',
        category: 'iat_level',
        topic: 'Quadratic Substitution in Denominator',
        statement:
          'For $x > 1$, evaluate $\\displaystyle \\int \\dfrac{dx}{x\\sqrt{x^4 - 1}}$.',
        options: [
          '$\\sec^{-1}(x^2) + C$',
          '$\\dfrac{1}{2}\\sec^{-1}(x^2) + C$',
          '$\\dfrac{1}{2}\\tan^{-1}(x^2) + C$',
          '$\\ln\\left|x^2 + \\sqrt{x^4 - 1}\\right| + C$',
        ],
        correctIndex: 1,
        explanation:
          'Substitute $u = x^2$ ($du = 2x\\,dx$): $\\int \\frac{x\\,dx}{x^2\\sqrt{x^4-1}} = \\frac{1}{2}\\int \\frac{du}{u\\sqrt{u^2-1}} = \\frac{1}{2}\\sec^{-1}(x^2) + C$ for $x > 1$.',
      },
      {
        id: 'mi-19',
        category: 'iat_level',
        topic: 'Exponential Half-Angle Form',
        statement:
          'Evaluate $\\displaystyle \\int e^x \\left(\\dfrac{1 + \\sin x}{1 + \\cos x}\\right)dx$.',
        options: [
          '$e^x \\tan\\dfrac{x}{2} + C$',
          '$e^x \\cot\\dfrac{x}{2} + C$',
          '$e^x \\sec\\dfrac{x}{2} + C$',
          '$\\dfrac{1}{2}e^x \\tan\\dfrac{x}{2} + C$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{1+\\sin x}{1+\\cos x} = \\frac{1}{2}\\sec^2\\frac{x}{2} + \\tan\\frac{x}{2}$. This has the form $f(x) + f^\\prime(x)$ with $f(x) = \\tan\\frac{x}{2}$, so the integral is $e^x \\tan\\frac{x}{2} + C$.',
      },
      {
        id: 'mi-20',
        category: 'iat_level',
        topic: 'Integration by Parts',
        statement:
          'Evaluate $\\displaystyle \\int_1^e x \\ln x\\,dx$.',
        options: [
          '$\\dfrac{e^2 + 1}{4}$',
          '$\\dfrac{e^2 - 1}{4}$',
          '$\\dfrac{e^2}{2}$',
          '$\\dfrac{e^2 + 1}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Taking $u = \\ln x$, $dv = x\\,dx$: $\\left[\\frac{x^2}{2}\\ln x\\right]_1^e - \\int_1^e \\frac{x}{2}\\,dx = \\frac{e^2}{2} - \\frac{e^2 - 1}{4} = \\frac{e^2 + 1}{4}$.',
      },
      {
        id: 'mi-21',
        category: 'iat_level',
        topic: 'Substitution in Exponential Rational Form',
        statement:
          'Evaluate $\\displaystyle \\int \\dfrac{e^x}{e^{2x} - 5e^x + 6}\\,dx$.',
        options: [
          '$\\ln\\left|\\dfrac{e^x - 2}{e^x - 3}\\right| + C$',
          '$\\ln\\left|\\dfrac{e^x - 3}{e^x - 2}\\right| + C$',
          '$\\ln\\left|(e^x - 3)(e^x - 2)\\right| + C$',
          '$\\dfrac{1}{e^x - 3} - \\dfrac{1}{e^x - 2} + C$',
        ],
        correctIndex: 1,
        explanation:
          'Let $u = e^x$: $\\int \\frac{du}{(u-3)(u-2)} = \\int\\left(\\frac{1}{u-3} - \\frac{1}{u-2}\\right)du = \\ln\\left|\\frac{e^x - 3}{e^x - 2}\\right| + C$.',
      },
      {
        id: 'mi-22',
        category: 'iat_level',
        topic: 'Standard Reciprocal-Root Integral',
        statement:
          'Evaluate $\\displaystyle \\int \\dfrac{x^2 - 1}{x^4 + 1}\\,dx$.',
        options: [
          '$\\dfrac{1}{2\\sqrt{2}}\\ln\\left|\\dfrac{x^2 - \\sqrt{2}x + 1}{x^2 + \\sqrt{2}x + 1}\\right| + C$',
          '$\\dfrac{1}{2\\sqrt{2}}\\tan^{-1}\\!\\left(\\dfrac{x^2 - 1}{\\sqrt{2}x}\\right) + C$',
          '$\\dfrac{1}{2}\\ln\\left|\\dfrac{x^2 - 1}{x^2 + 1}\\right| + C$',
          '$\\dfrac{1}{\\sqrt{2}}\\ln\\left|\\dfrac{x^2 - \\sqrt{2}x + 1}{x^2 + \\sqrt{2}x + 1}\\right| + C$',
        ],
        correctIndex: 0,
        explanation:
          'Divide numerator and denominator by $x^2$: $\\int \\frac{1 - x^{-2}}{(x + x^{-1})^2 - 2}\\,dx$. Letting $u = x + \\frac{1}{x}$ gives $\\frac{1}{2\\sqrt{2}}\\ln\\left|\\frac{u-\\sqrt{2}}{u+\\sqrt{2}}\\right| + C = \\frac{1}{2\\sqrt{2}}\\ln\\left|\\frac{x^2 - \\sqrt{2}x + 1}{x^2 + \\sqrt{2}x + 1}\\right| + C$.',
      },
      {
        id: 'mi-23',
        category: 'iat_level',
        topic: 'Leibniz Differentiation Under Integral',
        statement:
          'For $F(x) = \\displaystyle \\int_{0}^{x^2} e^{-t^2}\\,dt$, find $F^\\prime(1)$.',
        options: [
          '$\\dfrac{1}{e}$',
          '$\\dfrac{2}{e}$',
          '$2e$',
          '$0$',
        ],
        correctIndex: 1,
        explanation:
          'By the Fundamental Theorem of Calculus and chain rule, $F^\\prime(x) = e^{-(x^2)^2}\\cdot 2x = 2xe^{-x^4}$. At $x = 1$, $F^\\prime(1) = \\frac{2}{e}$.',
      },
      {
        id: 'mi-24',
        category: 'iat_level',
        topic: 'Integral Equation via Differentiation',
        statement:
          'Let $f$ be a continuous function satisfying $\\displaystyle \\int_{0}^{x} f(t)\\,dt = x + \\int_{x}^{1} t f(t)\\,dt$ for all $x \\in \\mathbb{R}$. Find $f(x)$.',
        options: [
          '$\\dfrac{1}{1 - x}$',
          '$\\dfrac{1}{1 + x}$',
          '$1 + x$',
          '$1 - x$',
        ],
        correctIndex: 1,
        explanation:
          'Differentiating both sides with respect to $x$ gives $f(x) = 1 - x f(x)$, so $(1 + x)f(x) = 1 \\implies f(x) = \\frac{1}{1 + x}$.',
      },
      {
        id: 'mi-25',
        category: 'iat_level',
        topic: 'King\'s Property with Tangent-Log',
        statement:
          'Evaluate $\\displaystyle \\int_{0}^{\\pi/4} \\ln(1 + \\tan x)\\,dx$.',
        options: [
          '$\\dfrac{\\pi}{8}\\ln 2$',
          '$\\dfrac{\\pi}{4}\\ln 2$',
          '$\\dfrac{\\pi}{2}\\ln 2$',
          '$0$',
        ],
        correctIndex: 0,
        explanation:
          'Replacing $x$ by $\\frac{\\pi}{4} - x$ transforms $1 + \\tan x$ into $1 + \\frac{1-\\tan x}{1+\\tan x} = \\frac{2}{1+\\tan x}$. Hence $I = \\frac{\\pi}{4}\\ln 2 - I \\implies I = \\frac{\\pi}{8}\\ln 2$.',
      },
      {
        id: 'mi-26',
        category: 'iat_level',
        topic: 'Riemann Sum with Trigonometric Sine',
        statement:
          'Evaluate $\\displaystyle \\lim_{n \\to \\infty} \\dfrac{1}{n} \\left(\\sin\\dfrac{\\pi}{n} + \\sin\\dfrac{2\\pi}{n} + \\cdots + \\sin\\dfrac{(n-1)\\pi}{n}\\right)$.',
        options: [
          '$\\dfrac{2}{\\pi}$',
          '$\\dfrac{1}{\\pi}$',
          '$\\dfrac{\\pi}{2}$',
          '$2$',
        ],
        correctIndex: 0,
        explanation:
          'The limit equals $\\int_0^1 \\sin(\\pi x)\\,dx = \\left[-\\frac{\\cos(\\pi x)}{\\pi}\\right]_0^1 = \\frac{1 - (-1)}{\\pi} = \\frac{2}{\\pi}$.',
      },
      {
        id: 'mi-27',
        category: 'iat_level',
        topic: 'Riemann Sum Harmonic Window',
        statement:
          'Evaluate $\\displaystyle \\lim_{n \\to \\infty} \\left(\\dfrac{1}{n+1} + \\dfrac{1}{n+2} + \\cdots + \\dfrac{1}{6n}\\right)$.',
        options: [
          '$\\ln 5$',
          '$\\ln 6$',
          '$\\ln 7$',
          '$1$',
        ],
        correctIndex: 1,
        explanation:
          'Rewriting as $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^{5n}\\frac{1}{1 + k/n} = \\int_0^5 \\frac{dx}{1+x} = \\ln 6$.',
      },
      {
        id: 'mi-28',
        category: 'iat_level',
        topic: 'Periodic Modulus Integral',
        statement:
          'Evaluate $\\displaystyle \\int_{0}^{100\\pi} \\sqrt{1 - \\cos 2x}\\,dx$.',
        options: [
          '$100\\sqrt{2}$',
          '$200\\sqrt{2}$',
          '$0$',
          '$50\\sqrt{2}$',
        ],
        correctIndex: 1,
        explanation:
          '$\\sqrt{1-\\cos 2x} = \\sqrt{2}|\\sin x|$, which has period $\\pi$. Since $\\int_0^\\pi \\sin x\\,dx = 2$, the integral over $[0, 100\\pi]$ equals $100\\sqrt{2}(2) = 200\\sqrt{2}$.',
      },
      {
        id: 'mi-29',
        category: 'iat_level',
        topic: 'Area Bounded by Parabola & Line',
        statement:
          'What is the area of the region bounded by the parabola $y^2 = 4x$ and the straight line $y = 2x$?',
        options: [
          '$\\dfrac{2}{3}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{4}{3}$',
          '$1$',
        ],
        correctIndex: 1,
        explanation:
          'They intersect at $(0,0)$ and $(1,2)$. Area $= \\int_0^1 (2\\sqrt{x} - 2x)\\,dx = \\left[\\frac{4}{3}x^{3/2} - x^2\\right]_0^1 = \\frac{4}{3} - 1 = \\frac{1}{3}$.',
      },
      {
        id: 'mi-30',
        category: 'iat_level',
        topic: 'Area Bounded by Diamond Curve',
        statement:
          'Find the area of the region bounded by the curve $|x| + |y| = 1$.',
        options: [
          '$1$',
          '$2$',
          '$4$',
          '$\\dfrac{1}{2}$',
        ],
        correctIndex: 1,
        explanation:
          '$|x| + |y| = 1$ defines a square with vertices $(\\pm 1, 0)$ and $(0, \\pm 1)$, of side $\\sqrt{2}$, hence area $(\\sqrt{2})^2 = 2$.',
      },
      {
        id: 'mi-31',
        category: 'iat_level',
        topic: 'Area Between Sine, Cosine & y-axis',
        statement:
          'Find the area of the region in the first quadrant bounded by $y = \\cos x$, $y = \\sin x$, and the $y$-axis ($0 \\le x \\le \\frac{\\pi}{4}$).',
        options: [
          '$\\sqrt{2}$',
          '$\\sqrt{2} + 1$',
          '$\\sqrt{2} - 1$',
          '$1$',
        ],
        correctIndex: 2,
        explanation:
          'On $[0, \\pi/4]$, $\\cos x \\ge \\sin x$, so Area $= \\int_0^{\\pi/4} (\\cos x - \\sin x)\\,dx = [\\sin x + \\cos x]_0^{\\pi/4} = \\sqrt{2} - 1$.',
      },
      {
        id: 'mi-32',
        category: 'challenger',
        topic: 'Product Limit via Logarithm & Integration by Parts',
        statement:
          'Evaluate $\\displaystyle \\lim_{n \\to \\infty} \\left(\\prod_{k=1}^{n} \\left(1 + \\dfrac{k}{n}\\right)\\right)^{1/n}$.',
        options: [
          '$e$',
          '$\\dfrac{4}{e}$',
          '$\\dfrac{e}{4}$',
          '$2e$',
        ],
        correctIndex: 1,
        explanation:
          'Taking $\\ln$: $\\ln L = \\int_0^1 \\ln(1+x)\\,dx = \\left[(1+x)\\ln(1+x) - x\\right]_0^1 = 2\\ln 2 - 1 = \\ln\\left(\\frac{4}{e}\\right) \\implies L = \\frac{4}{e}$.',
      },
      {
        id: 'mi-33',
        category: 'challenger',
        topic: 'Area Enclosed by Loop of Cubic-Like Curve',
        statement:
          'Find the total area enclosed by the loop of the curve $y^2 = x^2(1 - x)$.',
        options: [
          '$\\dfrac{4}{15}$',
          '$\\dfrac{8}{15}$',
          '$\\dfrac{16}{15}$',
          '$\\dfrac{2}{15}$',
        ],
        correctIndex: 1,
        explanation:
          'The loop lies on $0 \\le x \\le 1$. By symmetry, Area $= 2\\int_0^1 x\\sqrt{1-x}\\,dx$. Setting $u = 1 - x$ gives $2\\int_0^1 (u^{1/2} - u^{3/2})\\,du = 2\\left(\\frac{2}{3} - \\frac{2}{5}\\right) = \\frac{8}{15}$.',
      },
      {
        id: 'mi-34',
        category: 'challenger',
        topic: 'Trigonometric Transformation of Algebraic Integral',
        statement:
          'Evaluate $\\displaystyle \\int_{0}^{1} \\dfrac{\\ln(1 + x)}{1 + x^2}\\,dx$.',
        options: [
          '$\\dfrac{\\pi}{4}\\ln 2$',
          '$\\dfrac{\\pi}{8}\\ln 2$',
          '$\\dfrac{\\pi}{2}\\ln 2$',
          '$\\pi\\ln 2$',
        ],
        correctIndex: 1,
        explanation:
          'Substituting $x = \\tan\\theta$ transforms the integral directly into $\\int_0^{\\pi/4} \\ln(1 + \\tan\\theta)\\,d\\theta = \\frac{\\pi}{8}\\ln 2$.',
      },
      {
        id: 'mi-35',
        category: 'challenger',
        topic: 'Euler-Wallis Reduction Formula',
        statement:
          'Let $I_n = \\displaystyle \\int_{0}^{1} (1 - x^2)^n\\,dx$ for integers $n \\ge 1$. Which recurrence relation holds?',
        options: [
          '$I_n = \\dfrac{2n}{2n + 1}I_{n-1}$',
          '$I_n = \\dfrac{2n - 1}{2n + 1}I_{n-1}$',
          '$I_n = \\dfrac{2n}{2n - 1}I_{n-1}$',
          '$I_n = \\dfrac{n}{n + 1}I_{n-1}$',
        ],
        correctIndex: 0,
        explanation:
          'Integrating by parts with $u = (1-x^2)^n$, $dv = dx$: $I_n = 2n\\int_0^1 x^2(1-x^2)^{n-1}\\,dx = 2n(I_{n-1} - I_n)$, hence $(2n+1)I_n = 2n I_{n-1}$.',
      },
      {
        id: 'mi-36',
        category: 'challenger',
        topic: 'Symmetric Log-Trig Integral on [0, pi]',
        statement:
          'Evaluate $\\displaystyle \\int_{0}^{\\pi} \\ln(1 - \\cos x)\\,dx$.',
        options: [
          '$\\pi \\ln 2$',
          '$-\\pi \\ln 2$',
          '$-\\dfrac{\\pi}{2}\\ln 2$',
          '$0$',
        ],
        correctIndex: 1,
        explanation:
          'Replacing $x$ with $\\pi - x$ gives $I = \\int_0^\\pi \\ln(1 + \\cos x)\\,dx$. Adding yields $2I = \\int_0^\\pi \\ln(\\sin^2 x)\\,dx = 4\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx = 4\\left(-\\frac{\\pi}{2}\\ln 2\\right) = -2\\pi\\ln 2$, so $I = -\\pi\\ln 2$.',
      },
      {
        id: 'mi-37',
        category: 'challenger',
        topic: 'Common Area of Circle and Parabola',
        statement:
          'Find the area of the region common to the interior of the circle $x^2 + y^2 = 8$ and the parabola $y^2 \\le 2x$.',
        options: [
          '$\\dfrac{4}{3} + 2\\pi$',
          '$\\dfrac{8}{3} + \\pi$',
          '$\\dfrac{2}{3} + 2\\pi$',
          '$\\dfrac{4}{3} + \\pi$',
        ],
        correctIndex: 0,
        explanation:
          'The curves intersect at $(2, \\pm 2)$. By symmetry about the $x$-axis, Area $= 2\\left[\\int_0^2 \\sqrt{2x}\\,dx + \\int_2^{2\\sqrt{2}} \\sqrt{8-x^2}\\,dx\\right] = 2\\left(\\frac{8}{3} + \\pi - 2\\right) = \\frac{4}{3} + 2\\pi$.',
      },
      {
        id: 'mi-38',
        category: 'challenger',
        topic: 'Bounded Area Between Absolute-Value V-Curves',
        statement:
          'Find the area of the region bounded by the curves $y = |x - 1|$ and $y = 3 - |x|$.',
        options: [
          '$2$',
          '$3$',
          '$4$',
          '$6$',
        ],
        correctIndex: 2,
        explanation:
          'The two piecewise-linear curves intersect at $(-1, 2)$ and $(2, 1)$, enclosing a quadrilateral with corners $(-1,2), (0,3), (2,1), (1,0)$ (a rectangle of side lengths $\\sqrt{2}$ and $2\\sqrt{2}$), whose area is $\\sqrt{2} \\cdot 2\\sqrt{2} = 4$.',
      },
      {
        id: 'mi-39',
        category: 'challenger',
        topic: 'Rational-Trig Integral via King\'s Property',
        statement:
          'Evaluate $\\displaystyle \\int_{0}^{\\pi} \\dfrac{x \\tan x}{\\sec x + \\tan x}\\,dx$.',
        options: [
          '$\\pi\\left(\\dfrac{\\pi}{2} - 1\\right)$',
          '$\\dfrac{\\pi^2}{2}$',
          '$\\pi(\\pi - 2)$',
          '$\\dfrac{\\pi}{2} - 1$',
        ],
        correctIndex: 0,
        explanation:
          'Rewrite as $\\int_0^\\pi \\frac{x\\sin x}{1+\\sin x}\\,dx$. Applying $x \\mapsto \\pi - x$ gives $2I = \\pi\\int_0^\\pi \\frac{\\sin x}{1+\\sin x}\\,dx = \\pi\\int_0^\\pi\\left(1 - \\frac{1}{1+\\sin x}\\right)dx = \\pi\\left(\\pi - 2\\int_0^{\\pi/2}\\frac{1-\\sin x}{\\cos^2 x}\\,dx\\right) = \\pi(\\pi - 2)$, so $I = \\pi\\left(\\frac{\\pi}{2} - 1\\right)$.',
      },
      {
        id: 'mi-40',
        category: 'challenger',
        topic: 'Inverse-Function Integral Reflection',
        statement:
          'Let $f : [0, 1] \\to [0, 1]$ be strictly increasing and continuous with $f(0) = 0$ and $f(1) = 1$, and suppose $\\displaystyle \\int_{0}^{1} f(x)\\,dx = \\dfrac{1}{3}$. What is the value of $\\displaystyle \\int_{0}^{1} f^{-1}(y)\\,dy$?',
        options: [
          '$\\dfrac{1}{3}$',
          '$\\dfrac{2}{3}$',
          '$1$',
          '$\\dfrac{1}{6}$',
        ],
        correctIndex: 1,
        explanation:
          'In the unit square $[0,1]^2$, the graph $y = f(x)$ partitions the square into the region below ($y \\le f(x)$) of area $\\int_0^1 f(x)\\,dx$ and the region to the left ($x \\le f^{-1}(y)$) of area $\\int_0^1 f^{-1}(y)\\,dy$. Hence $\\int_0^1 f^{-1}(y)\\,dy = 1 - \\frac{1}{3} = \\frac{2}{3}$.',
      },
    ],
  },

  'math-diff-eq': {
    chapterLabel: 'Chapter 13',
    title: 'Differential Equations — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (25 IAT-Level, 5 Official IAT PYQs, 10 Challengers) covering order and degree, formation of differential equations, variable separation, homogeneous DEs, first-order linear equations dy/dx + Py = Q and dx/dy + Px = Q, and applications.',
    storageKey: 'imp_q_math_diff_eq_v2',
    questions: [
      {
        id: 'mde-1',
        category: 'iat_level',
        topic: 'Order and Degree',
        statement:
          'The order and degree (if defined) of the differential equation $\\left(\\dfrac{d^2 y}{dx^2}\\right)^2 + \\cos\\left(\\dfrac{dy}{dx}\\right) = 0$ are respectively:',
        options: ['$2,\\ 2$', '$2,\\ 1$', '$2$, not defined', '$1,\\ 2$'],
        correctIndex: 2,
        explanation:
          'The highest derivative is $y\'\'$ (order $2$). Because $\\cos(y\')$ is not a polynomial in derivatives, the degree is not defined.',
      },
      {
        id: 'mde-2',
        category: 'iat_level',
        topic: 'Homogeneous Differential Equations',
        statement:
          'The general solution of the differential equation $(x^2 - y^2)\\,dx + 2xy\\,dy = 0$ ($x \\neq 0$) is (where $C$ is an arbitrary constant):',
        options: [
          '$x^2 + y^2 = Cx$',
          '$x^2 - y^2 = Cx$',
          '$x^2 + y^2 = Cy$',
          '$y^2 - x^2 = Cy$',
        ],
        correctIndex: 0,
        explanation:
          'Substituting $y = vx$ gives $\\frac{2v}{v^2 + 1}\\,dv = -\\frac{dx}{x}$. Integrating yields $\\ln(v^2 + 1) = -\\ln|x| + \\ln C \\implies x^2 + y^2 = Cx$.',
      },
      {
        id: 'mde-3',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Reducible Linear Differential Equation',
        statement:
          'Consider the differential equation $\\cos(y)\\dfrac{dy}{dx} + \\dfrac{1}{x}\\sin(y) = x$ ($x > 0$), given that $y = \\dfrac{\\pi}{2}$ at $x = \\sqrt{3}$. Which one of the following is a value of $y$ at $x = \\sqrt{\\dfrac{3}{2}}$?',
        options: [
          '$\\dfrac{\\pi}{6}$',
          '$\\dfrac{\\pi}{3}$',
          '$\\dfrac{\\pi}{2}$',
          '$\\dfrac{\\pi}{4}$',
        ],
        correctIndex: 0,
        explanation:
          'Let $u = \\sin y$, giving $\\frac{du}{dx} + \\frac{1}{x}u = x$ with integrating factor $x$. Thus $x\\sin y = \\frac{x^3}{3} + C$. At $(\\sqrt{3}, \\pi/2)$, $C = 0$, so $\\sin y = \\frac{x^2}{3}$. At $x = \\sqrt{3/2}$, $\\sin y = \\frac{1}{2} \\implies y = \\frac{\\pi}{6}$.',
      },
      {
        id: 'mde-4',
        category: 'challenger',
        topic: 'Linear Differential Equation in x',
        statement:
          'A curve $x = x(y)$ satisfies the differential equation $(1 + y^2)\\,dx = (\\tan^{-1}y - x)\\,dy$ and passes through $(0, 0)$. The value of $x$ when $y = 1$ is:',
        options: [
          '$\\dfrac{\\pi}{4} - 1 + e^{-\\pi/4}$',
          '$\\dfrac{\\pi}{4} + 1 - e^{-\\pi/4}$',
          '$\\dfrac{\\pi}{4} - 1 - e^{-\\pi/4}$',
          '$1 - \\dfrac{\\pi}{4} + e^{\\pi/4}$',
        ],
        correctIndex: 0,
        explanation:
          'Rewriting as $\\frac{dx}{dy} + \\frac{1}{1+y^2}x = \\frac{\\tan^{-1}y}{1+y^2}$ gives integrating factor $e^{\\tan^{-1}y}$. Integrating yields $x = \\tan^{-1}y - 1 + C e^{-\\tan^{-1}y}$. With $x(0) = 0$, $C = 1$, so $x(1) = \\frac{\\pi}{4} - 1 + e^{-\\pi/4}$.',
      },
      {
        id: 'mde-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2017',
        topic: 'Coupled First-Order System Trajectory',
        statement:
          'Consider functions $y_1$ and $y_2$ satisfying $\\dfrac{dy_1}{dx} = -y_2$, $\\dfrac{dy_2}{dx} = y_1$, with $y_1(0) = 1$ and $y_2(0) = 0$. The set $S = \\{(y_1(x), y_2(x)) : x \\in \\mathbb{R}\\}$ lies on a:',
        options: [
          'Hyperbola',
          'Straight line',
          'Circle',
          'Parabola',
        ],
        correctIndex: 2,
        explanation:
          'Compute $\\frac{d}{dx}(y_1^2 + y_2^2) = 2y_1 y_1^\\prime + 2y_2 y_2^\\prime = 2y_1(-y_2) + 2y_2(y_1) = 0$. Since $y_1(0)^2 + y_2(0)^2 = 1$, we have $y_1(x)^2 + y_2(x)^2 = 1$ for all $x$, which is a circle.',
      },
      {
        id: 'mde-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2018',
        topic: 'Direct Integration with Initial Condition',
        statement:
          'Let $y = f(x)$ be the curve passing through $(1, 1)$ having slope $\\ln x$ for $x > 0$. Then the curve:',
        options: [
          'passes through $(2, 3 + \\ln 4)$',
          'passes through $(2, \\ln 4)$',
          'passes through $(2, 3 - \\ln 4)$',
          'does not pass through $(2, \\ln 4)$',
        ],
        correctIndex: 1,
        explanation:
          'Integrating $\\frac{dy}{dx} = \\ln x$ gives $y = x\\ln x - x + C$. Since $y(1) = 1$, $1 = -1 + C \\implies C = 2$. At $x = 2$, $y(2) = 2\\ln 2 - 2 + 2 = \\ln 4$, so the curve passes through $(2, \\ln 4)$.',
      },
      {
        id: 'mde-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Formation of Differential Equation',
        statement:
          'For arbitrary constants $\\alpha, \\beta \\in \\mathbb{R}$, the differential equation representing the family of curves $y = (\\alpha x + \\beta)e^x$ is:',
        options: [
          '$y^{\\prime\\prime} - 2y^\\prime + y = 0$',
          '$y^{\\prime\\prime} - y^\\prime + y = 0$',
          '$y^{\\prime\\prime} - 2y^\\prime - y = 0$',
          '$y^{\\prime\\prime} - y^\\prime - y = 0$',
        ],
        correctIndex: 0,
        explanation:
          'Differentiating: $y^\\prime = \\alpha e^x + y$, so $\\alpha e^x = y^\\prime - y$. Differentiating again: $y^{\\prime\\prime} = \\alpha e^x + y^\\prime = (y^\\prime - y) + y^\\prime = 2y^\\prime - y \\implies y^{\\prime\\prime} - 2y^\\prime + y = 0$.',
      },
      {
        id: 'mde-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Verification of Particular Solution',
        statement:
          'Which of the following differential equations has $y = e^x$ as one of its particular solutions?',
        options: [
          '$y\\dfrac{d^2y}{dx^2} - e^x\\dfrac{dy}{dx} + y^2 = e^{2x}$',
          '$y\\dfrac{d^2y}{dx^2} + e^x\\dfrac{dy}{dx} + y^2 = e^{2x}$',
          '$y\\dfrac{d^2y}{dx^2} - e^x\\dfrac{dy}{dx} + y^2 = e^x$',
          '$y\\dfrac{d^2y}{dx^2} + e^x\\dfrac{dy}{dx} + y^2 = e^x$',
        ],
        correctIndex: 0,
        explanation:
          'For $y = e^x$, $y^\\prime = y^{\\prime\\prime} = e^x$. Substituting into the first equation yields $e^x\\cdot e^x - e^x\\cdot e^x + (e^x)^2 = e^{2x}$, matching the right-hand side identically.',
      },
      {
        id: 'mde-9',
        category: 'iat_level',
        topic: 'Order & Degree After Removing Radicals',
        statement:
          'What is the sum of the order and the degree of the differential equation $y = x\\dfrac{dy}{dx} + a\\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2}$ ($a \\neq 0$)?',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$4$',
        ],
        correctIndex: 2,
        explanation:
          'Squaring $(y - xy^\\prime)^2 = a^2(1 + (y^\\prime)^2)$ gives a polynomial of degree $2$ in the first derivative $y^\\prime$. Thus Order $= 1$, Degree $= 2$, and their sum is $1 + 2 = 3$.',
      },
      {
        id: 'mde-10',
        category: 'iat_level',
        topic: 'Order & Degree of Radical Equation',
        statement:
          'Find the order and degree of $\\left[1 + \\left(\\dfrac{dy}{dx}\\right)^2\\right]^{3/2} = k\\dfrac{d^2y}{dx^2}$ ($k \\neq 0$).',
        options: [
          'Order $2$, Degree $2$',
          'Order $2$, Degree $3$',
          'Order $1$, Degree $3$',
          'Order $2$, Degree not defined',
        ],
        correctIndex: 0,
        explanation:
          'Squaring both sides removes fractional powers: $\\left(1 + (y^\\prime)^2\\right)^3 = k^2\\left(y^{\\prime\\prime}\\right)^2$. The highest derivative $y^{\\prime\\prime}$ has order $2$ and exponent $2$.',
      },
      {
        id: 'mde-11',
        category: 'iat_level',
        topic: 'Order from Family Constants',
        statement:
          'What is the order of the differential equation representing the family of curves $y = Ae^x + Be^{-x} + C$ (where $A, B, C$ are independent arbitrary constants)?',
        options: [
          '$1$',
          '$2$',
          '$3$',
          '$4$',
        ],
        correctIndex: 2,
        explanation:
          'Because there are $3$ independent arbitrary constants ($A, B, C$), eliminating all three requires differentiating $3$ times, yielding a third-order DE.',
      },
      {
        id: 'mde-12',
        category: 'iat_level',
        topic: 'Formation: Vertical Parabolas at Origin',
        statement:
          'Form the differential equation representing all parabolas of the form $y = ax^2$ ($a \\neq 0$).',
        options: [
          '$y = x\\dfrac{dy}{dx} + \\left(\\dfrac{dy}{dx}\\right)^2$',
          '$y = 2x\\dfrac{dy}{dx}$',
          '$x\\dfrac{dy}{dx} = 2y$',
          '$x^2\\left(\\dfrac{dy}{dx}\\right)^2 = 4y^2$',
        ],
        correctIndex: 2,
        explanation:
          'From $y = ax^2$, we have $\\frac{dy}{dx} = 2ax$. Eliminating $a = \\frac{y}{x^2}$ gives $\\frac{dy}{dx} = \\frac{2y}{x}$, i.e., $x\\frac{dy}{dx} = 2y$.',
      },
      {
        id: 'mde-13',
        category: 'iat_level',
        topic: 'Formation: Circles Touching Axes',
        statement:
          'Find the differential equation of the family of all circles touching the $x$-axis at the origin.',
        options: [
          '$\\dfrac{dy}{dx} = \\dfrac{x^2 - y^2}{2xy}$',
          '$\\dfrac{dy}{dx} = \\dfrac{2xy}{x^2 - y^2}$',
          '$\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{2xy}$',
          '$\\dfrac{dy}{dx} = \\dfrac{2xy}{x^2 + y^2}$',
        ],
        correctIndex: 1,
        explanation:
          'Such circles have equation $x^2 + y^2 = 2ay$. Differentiating gives $2x + 2yy^\\prime = 2ay^\\prime$. Substituting $2a = \\frac{x^2+y^2}{y}$ yields $2x + 2yy^\\prime = \\frac{x^2+y^2}{y}y^\\prime \\implies 2xy = (x^2 - y^2)y^\\prime \\implies \\frac{dy}{dx} = \\frac{2xy}{x^2 - y^2}$.',
      },
      {
        id: 'mde-14',
        category: 'iat_level',
        topic: 'Separable Equations with Inverse Tangent',
        statement:
          'Find the general solution of $\\dfrac{dy}{dx} = \\dfrac{1 + y^2}{1 + x^2}$.',
        options: [
          '$\\dfrac{x - y}{1 + xy} = C$',
          '$\\dfrac{y - x}{1 + xy} = C$',
          '$\\dfrac{y + x}{1 - xy} = C$',
          '$xy = C$',
        ],
        correctIndex: 1,
        explanation:
          'Separating gives $\\tan^{-1}y - \\tan^{-1}x = C_1$, which by $\\tan^{-1}y - \\tan^{-1}x = \\tan^{-1}\\frac{y-x}{1+xy}$ simplifies to $\\frac{y-x}{1+xy} = C$.',
      },
      {
        id: 'mde-15',
        category: 'iat_level',
        topic: 'Separable Initial Value Problem',
        statement:
          'Let $y(x)$ satisfy $\\dfrac{dy}{dx} = y\\tan x$ on $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ with $y(0) = 1$. What is $y\\left(\\dfrac{\\pi}{4}\\right)$?',
        options: [
          '$\\dfrac{1}{\\sqrt{2}}$',
          '$\\sqrt{2}$',
          '$1$',
          '$2$',
        ],
        correctIndex: 1,
        explanation:
          '$\\frac{dy}{y} = \\tan x\\,dx \\implies \\ln|y| = \\ln|\\sec x| + C$. Using $y(0)=1$ gives $y = \\sec x$, so $y(\\frac{\\pi}{4}) = \\sec(\\frac{\\pi}{4}) = \\sqrt{2}$.',
      },
      {
        id: 'mde-16',
        category: 'iat_level',
        topic: 'Separable via Sum-to-Product',
        statement:
          'Solve $\\dfrac{dy}{dx} = \\sin(x + y) + \\sin(x - y)$ (for $\\cos y \\neq 0$).',
        options: [
          '$\\ln|\\sec y + \\tan y| = 2\\sin x + C$',
          '$\\ln|\\sec y + \\tan y| = -2\\cos x + C$',
          '$\\sec y = 2\\cos x + C$',
          '$\\cos y = C - 2\\sin x$',
        ],
        correctIndex: 1,
        explanation:
          'Since $\\sin(x+y) + \\sin(x-y) = 2\\sin x\\cos y$, separating variables gives $\\sec y\\,dy = 2\\sin x\\,dx \\implies \\ln|\\sec y + \\tan y| = -2\\cos x + C$.',
      },
      {
        id: 'mde-17',
        category: 'iat_level',
        topic: 'Reduction by Substitution x + y = v',
        statement:
          'Under the substitution $v = x + y$, the differential equation $\\dfrac{dy}{dx} = (x + y - 1)^2$ transforms into:',
        options: [
          '$\\dfrac{dv}{dx} = v^2 + 1$',
          '$\\dfrac{dv}{dx} = v^2$',
          '$\\dfrac{dv}{dx} = v^2 - 1$',
          '$\\dfrac{dv}{dx} = (v - 1)^2 + 1$',
        ],
        correctIndex: 3,
        explanation:
          'Differentiating $v = x + y$ gives $\\frac{dv}{dx} = 1 + \\frac{dy}{dx}$, so $\\frac{dv}{dx} - 1 = (v - 1)^2 \\implies \\frac{dv}{dx} = (v-1)^2 + 1$.',
      },
      {
        id: 'mde-18',
        category: 'iat_level',
        topic: 'Homogeneous DE Solution',
        statement:
          'Solve the homogeneous differential equation $(x^2 + y^2)\\,dx = 2xy\\,dy$ ($x \\neq 0$).',
        options: [
          '$x^2 - y^2 = Cx$',
          '$x^2 + y^2 = Cx$',
          '$x^2 - y^2 = Cy$',
          '$x^2 + y^2 = Cy$',
        ],
        correctIndex: 0,
        explanation:
          'Substituting $y = vx$ gives $v + x\\frac{dv}{dx} = \\frac{1+v^2}{2v} \\implies x\\frac{dv}{dx} = \\frac{1-v^2}{2v}$. Separating yields $\\frac{2v}{1-v^2}\\,dv = \\frac{dx}{x} \\implies -\\ln|1-v^2| = \\ln|x| + \\ln C_1 \\implies x^2 - y^2 = Cx$.',
      },
      {
        id: 'mde-19',
        category: 'iat_level',
        topic: 'Homogeneous DE Polynomial Ratio',
        statement:
          'Find the general solution of $\\dfrac{dy}{dx} = \\dfrac{y^2 - 2xy}{x^2}$ ($y \\neq 0,\\ x \\neq 0$).',
        options: [
          '$y = \\dfrac{3x}{1 + Cx^3}$',
          '$y = Cx^3$',
          '$y = Cx$',
          '$y = x^3 + C$',
        ],
        correctIndex: 0,
        explanation:
          'Putting $y = vx$: $x\\frac{dv}{dx} = v^2 - 3v$. Partial fractions $\\left(\\frac{1}{v-3} - \\frac{1}{v}\\right)dv = \\frac{3}{x}\\,dx$ integrate to $\\frac{v-3}{v} = C_1 x^3 \\implies v = \\frac{3}{1 + Cx^3} \\implies y = \\frac{3x}{1 + Cx^3}$.',
      },
      {
        id: 'mde-20',
        category: 'iat_level',
        topic: 'Homogeneous Trigonometric IVP',
        statement:
          'Find the particular solution of $\\dfrac{dy}{dx} = \\dfrac{y}{x} + \\sin\\left(\\dfrac{y}{x}\\right)$ for $x > 0$ given $y(1) = \\dfrac{\\pi}{2}$.',
        options: [
          '$y = 2x\\tan^{-1}x$',
          '$y = x\\tan^{-1}\\left(\\dfrac{x}{2}\\right)$',
          '$y = 2x\\sin^{-1}x$',
          '$y = x\\sin^{-1}(2x)$',
        ],
        correctIndex: 0,
        explanation:
          'Put $y = vx$: $x\\frac{dv}{dx} = \\sin v \\implies \\int \\csc v\\,dv = \\int\\frac{dx}{x} \\implies \\ln\\left|\\tan\\frac{v}{2}\\right| = \\ln x + C$. Since $v(1) = \\frac{\\pi}{2}$, $\\tan\\frac{\\pi}{4} = 1$ gives $C = 0$, so $\\tan\\frac{y}{2x} = x \\implies y = 2x\\tan^{-1}x$.',
      },
      {
        id: 'mde-21',
        category: 'iat_level',
        topic: 'Integrating Factor with Log',
        statement:
          'What is the integrating factor of the linear differential equation $x\\ln x\\,\\dfrac{dy}{dx} + y = 2\\ln x$ ($x > 1$)?',
        options: [
          '$\\ln x$',
          '$x\\ln x$',
          '$e^{\\ln x}$',
          '$\\dfrac{1}{\\ln x}$',
        ],
        correctIndex: 0,
        explanation:
          'Dividing by $x\\ln x$ puts the equation in standard form $\\frac{dy}{dx} + \\frac{1}{x\\ln x}y = \\frac{2}{x}$. The integrating factor is $e^{\\int \\frac{dx}{x\\ln x}} = e^{\\ln(\\ln x)} = \\ln x$.',
      },
      {
        id: 'mde-22',
        category: 'iat_level',
        topic: 'Integrating Factor with Tangent',
        statement:
          'Find the integrating factor of $\\dfrac{dy}{dx} + y\\tan x = \\sec x$ for $x \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$.',
        options: [
          '$\\cos x$',
          '$\\sec x$',
          '$e^{\\tan x}$',
          '$\\tan x$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{IF} = e^{\\int \\tan x\\,dx} = e^{\\ln|\\sec x|} = \\sec x$ on $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$. ',
      },
      {
        id: 'mde-23',
        category: 'iat_level',
        topic: 'Linear First-Order IVP',
        statement:
          'Solve the initial value problem $\\cos x\\,\\dfrac{dy}{dx} + y\\sin x = 1$ on $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, given $y(0) = 2$.',
        options: [
          '$y = \\sin x + 2\\cos x$',
          '$y = 2\\sin x + \\cos x$',
          '$y = \\tan x + 2$',
          '$y = \\sin x - 2\\cos x$',
        ],
        correctIndex: 0,
        explanation:
          'Standard form: $\\frac{dy}{dx} + (\\tan x)y = \\sec x$, with IF $= \\sec x$. Then $\\frac{d}{dx}(y\\sec x) = \\sec^2 x \\implies y\\sec x = \\tan x + C$. From $y(0)=2$, $C=2$, so $y = \\sin x + 2\\cos x$.',
      },
      {
        id: 'mde-24',
        category: 'iat_level',
        topic: 'Linear Differential Equation in y',
        statement:
          'Solve $(1 + x^2)\\dfrac{dy}{dx} + 2xy = \\cot x$ ($0 < x < \\pi$).',
        options: [
          '$y(1 + x^2) = \\ln|\\sin x| + C$',
          '$y = \\dfrac{\\cot x}{1 + x^2} + C$',
          '$y(1 + x^2) = \\sin x + C$',
          '$y = \\dfrac{\\ln|\\sin x|}{1 + x^2}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $\\frac{d}{dx}\\left(y(1+x^2)\\right) = (1+x^2)\\frac{dy}{dx} + 2xy = \\cot x$, integrating both sides yields $y(1 + x^2) = \\int \\cot x\\,dx = \\ln|\\sin x| + C$.',
      },
      {
        id: 'mde-25',
        category: 'iat_level',
        topic: 'Linear DE via Integration by Parts',
        statement:
          'Find the general solution of $x\\dfrac{dy}{dx} + 2y = x^2\\ln x$ ($x > 0$).',
        options: [
          '$y = \\dfrac{x^2}{4}\\ln x - \\dfrac{x^2}{16} + C x^{-2}$',
          '$y = \\dfrac{x^2}{2}\\ln x - \\dfrac{x^2}{4} + C x^{-2}$',
          '$y = \\dfrac{x^2}{4}\\ln x + \\dfrac{x^2}{16} + C x^{-2}$',
          '$y = x^2\\ln x - x^2 + C x^{-2}$',
        ],
        correctIndex: 0,
        explanation:
          'Dividing by $x$ gives $\\frac{dy}{dx} + \\frac{2}{x}y = x\\ln x$ with IF $= x^2$. Thus $x^2 y = \\int x^3\\ln x\\,dx = \\frac{x^4}{4}\\ln x - \\frac{x^4}{16} + C$, so $y = \\frac{x^2}{4}\\ln x - \\frac{x^2}{16} + Cx^{-2}$.',
      },
      {
        id: 'mde-26',
        category: 'iat_level',
        topic: 'Linear DE in Independent Variable x',
        statement:
          'Find the general solution of $(x + 2y^3)\\dfrac{dy}{dx} = y$ ($y > 0$).',
        options: [
          '$x = y^3 + Cy$',
          '$x = y^2 + Cy$',
          '$y = x^3 + Cx$',
          '$y = x^2 + Cx$',
        ],
        correctIndex: 0,
        explanation:
          'Rewriting as $\\frac{dx}{dy} - \\frac{1}{y}x = 2y^2$ gives IF $= \\frac{1}{y}$. Hence $\\frac{x}{y} = \\int 2y\\,dy = y^2 + C \\implies x = y^3 + Cy$.',
      },
      {
        id: 'mde-27',
        category: 'iat_level',
        topic: 'Linear DE with Secant-Tangent IF',
        statement:
          'Solve $\\dfrac{dy}{dx} + y\\sec x = \\tan x$ on $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$.',
        options: [
          '$y(\\sec x + \\tan x) = \\sec x + \\tan x - x + C$',
          '$y(\\sec x - \\tan x) = \\sec x - \\tan x + x + C$',
          '$y(\\sec x + \\tan x) = x + C$',
          '$y = \\sin x + C(\\sec x - \\tan x)$',
        ],
        correctIndex: 0,
        explanation:
          'IF $= e^{\\int \\sec x\\,dx} = \\sec x + \\tan x$. Then $y(\\sec x + \\tan x) = \\int (\\sec x\\tan x + \\tan^2 x)\\,dx = \\sec x + (\\tan x - x) + C$.',
      },
      {
        id: 'mde-28',
        category: 'iat_level',
        topic: 'Exponential Growth Law',
        statement:
          'A bacteria culture grows at a rate proportional to its present population $P(t)$. If $P$ doubles in $3\\text{ hours}$, how long does it take to triple?',
        options: [
          '$\\dfrac{3\\ln 3}{\\ln 2}\\text{ hours}$',
          '$4.5\\text{ hours}$',
          '$\\dfrac{3\\ln 2}{\\ln 3}\\text{ hours}$',
          '$6\\text{ hours}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\frac{dP}{dt} = kP \\implies P(t) = P_0 e^{kt}$. From $e^{3k} = 2$, $k = \\frac{\\ln 2}{3}$. Tripling gives $e^{kt} = 3 \\implies t = \\frac{\\ln 3}{k} = \\frac{3\\ln 3}{\\ln 2}\\text{ hours}$.',
      },
      {
        id: 'mde-29',
        category: 'iat_level',
        topic: 'Newton\'s Law of Cooling',
        statement:
          'According to Newton\'s law of cooling $\\dfrac{dT}{dt} = -k(T - 20)$, a block cools from $80^\\circ\\text{C}$ to $60^\\circ\\text{C}$ in $10\\text{ min}$. What will its temperature be at $t = 20\\text{ min}$?',
        options: [
          '$40^\\circ\\text{C}$',
          '$46\\dfrac{2}{3}^\\circ\\text{C}$',
          '$50^\\circ\\text{C}$',
          '$45^\\circ\\text{C}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $T(t) - 20 = 60 e^{-kt}$ and $T(10) - 20 = 40$, $e^{-10k} = \\frac{40}{60} = \\frac{2}{3}$. Thus $T(20) = 20 + 60\\left(\\frac{2}{3}\\right)^2 = 20 + \\frac{80}{3} = 46\\frac{2}{3}^\\circ\\text{C}$.',
      },
      {
        id: 'mde-30',
        category: 'iat_level',
        topic: 'Orthogonal Trajectories of Cubic Family',
        statement:
          'Find the orthogonal trajectories of the family of curves $y = ax^3$ (where $a \\neq 0$ is a parameter).',
        options: [
          '$x^2 + 3y^2 = C$',
          '$3x^2 + y^2 = C$',
          '$x^2 - 3y^2 = C$',
          '$y = Cx^{-3}$',
        ],
        correctIndex: 0,
        explanation:
          'For $y = ax^3$, $\\frac{dy}{dx} = 3ax^2 = \\frac{3y}{x}$. Replacing $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$ gives $\\frac{dy}{dx} = -\\frac{x}{3y} \\implies 3y\\,dy + x\\,dx = 0 \\implies x^2 + 3y^2 = C$.',
      },
      {
        id: 'mde-31',
        category: 'iat_level',
        topic: 'Surface-Proportional Evaporation Rate',
        statement:
          'A spherical raindrop evaporates so that $\\dfrac{dV}{dt} = -k(4\\pi r^2)$ ($k > 0$ constant). If its radius decreases from $3\\text{ mm}$ to $2\\text{ mm}$ in $10\\text{ min}$, how long from $t = 0$ does it take to evaporate completely?',
        options: [
          '$30\\text{ min}$',
          '$27\\text{ min}$',
          '$90\\text{ min}$',
          '$45\\text{ min}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $V = \\frac{4}{3}\\pi r^3$, $\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt} = -4\\pi k r^2 \\implies \\frac{dr}{dt} = -k$. Decreasing by $1\\text{ mm}$ in $10\\text{ min}$ means $k = 0.1\\text{ mm/min}$, so $r = 3 - 0.1t = 0$ at $t = 30\\text{ min}$.',
      },
      {
        id: 'mde-32',
        category: 'challenger',
        topic: 'Linear DE Followed by Definite Integral',
        statement:
          'A curve $y = f(x)$ satisfies $\\dfrac{dy}{dx} = x + y$ with $y(0) = 1$. Find the area bounded by $y = f(x)$, the $x$-axis, and $x = 0, x = 1$.',
        options: [
          '$2e - 3.5$',
          '$e - 1.5$',
          '$2e - 2.5$',
          '$e - 0.5$',
        ],
        correctIndex: 0,
        explanation:
          'Solving $\\frac{dy}{dx} - y = x$ with IF $= e^{-x}$ gives $ye^{-x} = -(x+1)e^{-x} + C$. From $y(0)=1$, $C=2$, so $y = 2e^x - x - 1 > 0$ on $[0,1]$. Area $= \\int_0^1 (2e^x - x - 1)\\,dx = 2(e-1) - \\frac{1}{2} - 1 = 2e - 3.5$.',
      },
      {
        id: 'mde-33',
        category: 'challenger',
        topic: 'Geometric Property of Subnormal',
        statement:
          'A closed curve passes through $(1, 1)$ and has the property that at every point $(x, y)$, the length of its subnormal equals $|x|$. Which equation represents this curve?',
        options: [
          '$x^2 + y^2 = 2$',
          '$x^2 - y^2 = 2$',
          '$y^2 = 2x$',
          '$x^2 + y^2 = 1$',
        ],
        correctIndex: 0,
        explanation:
          'Subnormal length is $|y y^\\prime| = |x|$, so $y y^\\prime = \\pm x$. Choosing $-x$ gives a closed curve $x^2 + y^2 = C$; passing through $(1,1)$ yields $C = 2$, i.e., $x^2 + y^2 = 2$ (whereas $+x$ gives an open hyperbola).',
      },
      {
        id: 'mde-34',
        category: 'challenger',
        topic: 'Asymptotic Behavior of Separable IVP',
        statement:
          'Let $y(x)$ be the positive solution of $\\dfrac{dy}{dx} + \\dfrac{y}{x^2 - 1} = 0$ for $x > 1$ satisfying $y(2) = \\sqrt{3}$. Evaluate $\\displaystyle \\lim_{x \\to \\infty} y(x)$.',
        options: [
          '$1$',
          '$\\sqrt{3}$',
          '$0$',
          '$\\infty$',
        ],
        correctIndex: 0,
        explanation:
          'Separating: $\\frac{dy}{y} = \\frac{1}{2}\\left(\\frac{1}{x+1} - \\frac{1}{x-1}\\right)dx \\implies y = K\\sqrt{\\frac{x+1}{x-1}}$. At $x = 2$, $y(2) = K\\sqrt{3} = \\sqrt{3} \\implies K = 1$. As $x \\to \\infty$, $\\sqrt{\\frac{x+1}{x-1}} \\to 1$.',
      },
      {
        id: 'mde-35',
        category: 'challenger',
        topic: 'Bernoulli Differential Equation',
        statement:
          'Find the general solution of $\\dfrac{dy}{dx} + \\dfrac{y}{x} = y^2$ ($x > 0,\\ y \\neq 0$).',
        options: [
          '$\\dfrac{1}{y} = Cx - x\\ln x$',
          '$\\dfrac{1}{y} = C - \\ln x$',
          '$y = Cx - x\\ln x$',
          '$\\dfrac{1}{y} = \\dfrac{C}{x} - \\ln x$',
        ],
        correctIndex: 0,
        explanation:
          'Let $v = y^{-1}$, so $\\frac{dv}{dx} = -y^{-2}\\frac{dy}{dx}$. The equation becomes $\\frac{dv}{dx} - \\frac{1}{x}v = -1$ with IF $= \\frac{1}{x}$. Thus $\\frac{v}{x} = -\\ln x + C \\implies \\frac{1}{y} = Cx - x\\ln x$.',
      },
      {
        id: 'mde-36',
        category: 'challenger',
        topic: 'Bernoulli Equation in Independent Variable x',
        statement:
          'Solve the differential equation $6y^2\\,dx - x(x^3 + 2y)\\,dy = 0$ ($x > 0,\\ y > 0$).',
        options: [
          '$\\dfrac{2y}{x^3} + \\ln y = C$',
          '$\\dfrac{2y}{x^3} - \\ln y = C$',
          '$\\dfrac{x^3}{y} + 2\\ln y = C$',
          '$x^3 y + 2\\ln y = C$',
        ],
        correctIndex: 0,
        explanation:
          'Dividing by $x^4 y^2\\,dy$ yields $\\frac{6}{x^4}\\frac{dx}{dy} - \\frac{2}{x^3 y} = \\frac{1}{y^2}$. Letting $u = x^{-3}$ gives $\\frac{du}{dy} + \\frac{1}{y}u = -\\frac{1}{2y^2}$ (integrating factor $y$). Hence $uy = -\\frac{1}{2}\\ln y + C_1$, so $\\frac{2y}{x^3} + \\ln y = C$.',
      },
      {
        id: 'mde-37',
        category: 'challenger',
        topic: 'Reducible Homogeneous Equation via Origin Shift',
        statement:
          'A curve $y = f(x)$ passes through $(2, 1)$ and satisfies $\\dfrac{dy}{dx} = \\dfrac{x + y - 2}{x - y}$ for $x > 1$. Which equation holds along the curve near $(2, 1)$?',
        options: [
          '$\\ln\\left[(x-1)^2 + (y-1)^2\\right] + 2\\tan^{-1}\\!\\left(\\dfrac{y-1}{x-1}\\right) = 0$',
          '$\\ln\\left[(x-1)^2 + (y-1)^2\\right] - 2\\tan^{-1}\\!\\left(\\dfrac{y-1}{x-1}\\right) = 0$',
          '$(x - 1)^2 + (y - 1)^2 = 1$',
          '$\\ln\\left[(x+1)^2 + (y-1)^2\\right] - 2\\tan^{-1}\\!\\left(\\dfrac{y-1}{x+1}\\right) = 0$',
        ],
        correctIndex: 1,
        explanation:
          'Shift origin to $(1,1)$ via $X = x - 1$, $Y = y - 1$: $\\frac{dY}{dX} = \\frac{X + Y}{X - Y}$. Setting $Y = vX$ gives $X\\frac{dv}{dX} = \\frac{1+v^2}{1-v}$, so $\\left(\\frac{1}{1+v^2} - \\frac{v}{1+v^2}\\right)dv = \\frac{dX}{X}$. Integrating yields $2\\tan^{-1}v - \\ln\\left(X^2 + Y^2\\right) = C$. Using $(2, 1)$ ($X=1, Y=0$) gives $C = 0$, so $\\ln\\left[(x-1)^2 + (y-1)^2\\right] - 2\\tan^{-1}\\!\\left(\\frac{y-1}{x-1}\\right) = 0$.',
      },
      {
        id: 'mde-38',
        category: 'challenger',
        topic: 'Integrating Factor for Exponential ODE',
        statement:
          'If $y(x)$ satisfies $(e^x + 1)\\,dy + (y + 1)e^x\\,dx = 0$ and $y(0) = 1$, find $y(\\ln 2)$.',
        options: [
          '$\\dfrac{1}{3}$',
          '$\\dfrac{2}{3}$',
          '$0$',
          '$-\\dfrac{1}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'Notice $(e^x + 1)\\,dy + (y+1)e^x\\,dx = d\\left((e^x + 1)(y + 1)\\right) = 0$, so $(e^x + 1)(y + 1) = C$. From $y(0) = 1$, $(2)(2) = 4 = C$. At $x = \\ln 2$, $(2 + 1)(y + 1) = 4 \\implies y + 1 = \\frac{4}{3} \\implies y = \\frac{1}{3}$.',
      },
      {
        id: 'mde-39',
        category: 'challenger',
        topic: 'Orthogonal Trajectories of Tangent Circles',
        statement:
          'Find the orthogonal trajectories of the family of circles $x^2 + y^2 = 2ax$ ($a \\neq 0$ parameter).',
        options: [
          '$x^2 + y^2 = Cy$',
          '$x^2 - y^2 = Cx$',
          '$y = Cx$',
          '$x^2 + y^2 = C$',
        ],
        correctIndex: 0,
        explanation:
          'Differentiating $x^2 + y^2 = 2ax$ gives $2x + 2yy^\\prime = 2a = \\frac{x^2+y^2}{x} \\implies y^\\prime = \\frac{y^2 - x^2}{2xy}$. For orthogonal trajectories, $y^\\prime = \\frac{2xy}{x^2 - y^2}$. Homogeneous substitution $x = vy$ or rearranging $2xy\\,dy + (y^2 - x^2)dx = 0$? Check: dividing $2xy\\,dx - (x^2-y^2)dy = 0$ gives $d(x^2/y) + dy = 0$? Wait: $(y\\,d(x^2) - x^2\\,dy)/y^2 + dy = 0 \\implies \\frac{x^2}{y} + y = C \\implies x^2 + y^2 = Cy$!',
      },
      {
        id: 'mde-40',
        category: 'challenger',
        topic: 'Linear DE Maximum Point Problem',
        statement:
          'Let $y = f(x)$ satisfy $\\dfrac{dy}{dx} + 2xy = 2x e^{-x^2}$ with $f(0) = 0$. What is the maximum value of $f(x)$ on $\\mathbb{R}$?',
        options: [
          '$\\dfrac{1}{\\sqrt{2e}}$',
          '$\\dfrac{1}{e}$',
          '$\\sqrt{\\dfrac{2}{e}}$',
          '$e^{-1/2}$',
        ],
        correctIndex: 1,
        explanation:
          'IF $= e^{\\int 2x\\,dx} = e^{x^2}$. Multiplying gives $\\frac{d}{dx}(ye^{x^2}) = 2x \\implies ye^{x^2} = x^2 + C$. With $f(0)=0$, $C=0$, so $f(x) = x^2 e^{-x^2}$. Since $f^\\prime(x) = 2x(1-x^2)e^{-x^2} = 0$ at $x = \\pm 1$, the maximum value is $f(\\pm 1) = \\frac{1}{e}$.',
      },
    ],
  },

  'math-stats-prob': {
    chapterLabel: 'Chapter 14',
    title: 'Statistics, Probability & Linear Programming — IMP Questions & IAT PYQs',
    subtitle:
      '40 curated questions (24 IAT-Level, 6 Official IAT PYQs, 10 Challengers) covering mean deviation, variance and standard deviation, coefficient of variation, conditional and independent probability, Bayes’ theorem, and linear programming optimization.',
    storageKey: 'imp_q_math_stats_prob_v2',
    questions: [
      {
        id: 'msp-1',
        category: 'iat_level',
        topic: 'Variance of Arithmetic Progression',
        statement:
          'If the variance of the first $n$ odd natural numbers $1, 3, 5, \\dots, (2n - 1)$ is $33$, then $n$ equals:',
        options: ['$9$', '$10$', '$11$', '$12$'],
        correctIndex: 1,
        keyFormula: '$\\operatorname{Var}(\\text{AP of } n \\text{ terms with diff } d) = \\frac{d^2(n^2 - 1)}{12}$',
        explanation:
          'Here $d = 2$, so $\\frac{4(n^2 - 1)}{12} = \\frac{n^2 - 1}{3} = 33 \\implies n^2 = 100 \\implies n = 10$.',
      },
      {
        id: 'msp-2',
        category: 'iat_level',
        topic: 'Conditional Probability',
        statement:
          "Two events $A$ and $B$ satisfy $P(A) = \\dfrac{1}{3}$, $P(B) = \\dfrac{1}{2}$, and $P(A \\cup B) = \\dfrac{2}{3}$. Then the conditional probability $P(A' \\mid B')$ equals:",
        options: [
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{2}{3}$',
          '$\\dfrac{5}{6}$',
        ],
        correctIndex: 2,
        explanation:
          '$P(A\' \\mid B\') = \\frac{P(A\' \\cap B\')}{P(B\')} = \\frac{1 - P(A \\cup B)}{1 - P(B)} = \\frac{1 - 2/3}{1 - 1/2} = \\frac{2}{3}$.',
      },
      {
        id: 'msp-3',
        category: 'pyq',
        examProvenance: 'IISER IAT Archive',
        topic: 'Shift Invariance of Mean & Variance',
        statement:
          'Consider the two data sets $S_1 = \\{1, 2, 4, 8, 9, 11, 15, 20, 27, 29, 33\\}$ and $S_2 = \\{51, 52, 54, 58, 59, 61, 65, 70, 77, 79, 83\\}$. Let $m_1, m_2$ and $v_1, v_2$ be the means and variances of $S_1$ and $S_2$, respectively. Which of the following relations is correct?',
        options: [
          '$m_2 = m_1 + 50,\\ v_2 = v_1$',
          '$m_2 = m_1,\\ v_2 = v_1$',
          '$m_2 = m_1 + 50,\\ v_2 < v_1$',
          '$m_2 = m_1 + 50,\\ v_2 = v_1 + 50$',
        ],
        correctIndex: 0,
        explanation:
          'Every value in $S_2$ equals the corresponding value in $S_1$ plus $50$. Adding a constant shifts the mean by $+50$ and leaves the variance unchanged.',
      },
      {
        id: 'msp-4',
        category: 'challenger',
        topic: "Bayes' Theorem",
        statement:
          'Box I contains $3$ red and $2$ blue balls; Box II contains $2$ red and $4$ blue balls. A fair die is rolled: if a prime number appears, a ball is drawn at random from Box I; otherwise, a ball is drawn at random from Box II. Given that the drawn ball is red, the probability that a prime number appeared on the die is:',
        options: [
          '$\\dfrac{5}{14}$',
          '$\\dfrac{9}{14}$',
          '$\\dfrac{3}{7}$',
          '$\\dfrac{4}{7}$',
        ],
        correctIndex: 1,
        explanation:
          '$P(\\text{Prime}) = \\frac{3}{6} = \\frac{1}{2}$. By Bayes\' theorem, $P(\\text{Prime} \\mid R) = \\frac{\\frac{1}{2}\\cdot\\frac{3}{5}}{\\frac{1}{2}\\cdot\\frac{3}{5} + \\frac{1}{2}\\cdot\\frac{1}{3}} = \\frac{9}{9 + 5} = \\frac{9}{14}$.',
      },
      {
        id: 'msp-5',
        category: 'pyq',
        examProvenance: 'IISER IAT 2019',
        topic: 'Mean Deviation of Grouped Data',
        statement:
          'What is the mean deviation about the mean for the frequency distribution $x_i : 1, 2, 3, 4$ with corresponding frequencies $f_i : 5, 10, 15, 20$?',
        options: [
          '$45$',
          '$35$',
          '$25$',
          '$0.8$',
        ],
        correctIndex: 3,
        explanation:
          '$N = 5 + 10 + 15 + 20 = 50$ and $\\bar{x} = \\frac{5(1) + 10(2) + 15(3) + 20(4)}{50} = \\frac{150}{50} = 3$. Then $\\text{MD} = \\frac{5|1-3| + 10|2-3| + 15|3-3| + 20|4-3|}{50} = \\frac{10 + 10 + 0 + 20}{50} = 0.8$.',
      },
      {
        id: 'msp-6',
        category: 'pyq',
        examProvenance: 'IISER IAT 2022',
        topic: 'Conditional Probability on Playing Cards',
        statement:
          'A randomly chosen card from a standard deck of $52$ cards is given to be a black card (Spade or Club). What is the probability that it is either a face card (King, Queen, or Jack) or a Spade?',
        options: [
          '$\\dfrac{8}{13}$',
          '$\\dfrac{9}{13}$',
          '$\\dfrac{19}{26}$',
          '$\\dfrac{7}{13}$',
        ],
        correctIndex: 0,
        explanation:
          'Given the card is black ($26$ cards: $13$ Spades and $13$ Clubs), the favorable cards are all $13$ Spades plus the $3$ Club face cards ($\\text{K, Q, J}$ of Clubs), totaling $16$ cards. Probability $= \\frac{16}{26} = \\frac{8}{13}$.',
      },
      {
        id: 'msp-7',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Effect of Mean-Preserving Observation on SD',
        statement:
          'Suppose the mean and standard deviation of $\\{x_1, x_2, \\dots, x_9\\}$ are $\\mu$ and $\\sigma \\neq 0$, respectively. When a tenth observation $x_{10}$ is included, the mean remains $\\mu$. What is the standard deviation of $\\{x_1, \\dots, x_{10}\\}$?',
        options: [
          '$\\dfrac{3}{\\sqrt{10}}\\sigma$',
          '$\\dfrac{\\sqrt{10}}{3}\\sigma$',
          '$\\dfrac{10}{9}\\sigma$',
          '$\\dfrac{9}{10}\\sigma$',
        ],
        correctIndex: 0,
        explanation:
          'Because the mean stays $\\mu$, we must have $x_{10} = \\mu$. The sum of squared deviations stays $\\sum_{i=1}^9 (x_i - \\mu)^2 + (x_{10} - \\mu)^2 = 9\\sigma^2 + 0 = 9\\sigma^2$. Dividing by $10$ gives new variance $\\frac{9}{10}\\sigma^2$, hence new SD $= \\frac{3}{\\sqrt{10}}\\sigma$.',
      },
      {
        id: 'msp-8',
        category: 'pyq',
        examProvenance: 'IISER IAT 2023',
        topic: 'Conditional Probability with Biased Coins',
        statement:
          'Three biased coins each land Heads with probability $\\dfrac{1}{3}$ and Tails with probability $\\dfrac{2}{3}$. Consider tossing them one by one, and let $E$ be the event “at least two heads show up” and $F$ be the event “the first coin shows tail”. Find $P(E \\mid F)$.',
        options: [
          '$\\dfrac{1}{9}$',
          '$\\dfrac{2}{9}$',
          '$\\dfrac{1}{4}$',
          '$\\dfrac{4}{9}$',
        ],
        correctIndex: 0,
        explanation:
          'Given $F$ (first toss is $T$), $E$ occurs iff the second and third coins both show $H$. By independence, $P(E \\mid F) = \\frac{1}{3} \\cdot \\frac{1}{3} = \\frac{1}{9}$.',
      },
      {
        id: 'msp-9',
        category: 'pyq',
        examProvenance: 'IISER IAT 2024',
        topic: 'Independent Engine Reliability',
        statement:
          'A ship has three independent engines $A, B, C$ and completes its voyage iff at least two engines keep working. Their breakdown probabilities are $\\dfrac{1}{4}$, $\\dfrac{1}{4}$, and $\\dfrac{1}{2}$, respectively. What is the probability that the ship completes the voyage?',
        options: [
          '$\\dfrac{3}{4}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{32}$',
          '$\\dfrac{1}{4}$',
        ],
        correctIndex: 0,
        explanation:
          'Working probabilities are $\\frac{3}{4}, \\frac{3}{4}, \\frac{1}{2}$. Note $P(A\\text{ and }B\\text{ work}) = \\frac{9}{16}$, while $P(\\text{exactly one of }A,B\\text{ works and }C\\text{ works}) = 2\\left(\\frac{3}{4}\\cdot\\frac{1}{4}\\right)\\cdot\\frac{1}{2} = \\frac{3}{16}$. Total $= \\frac{9}{16} + \\frac{3}{16} = \\frac{12}{16} = \\frac{3}{4}$.',
      },
      {
        id: 'msp-10',
        category: 'iat_level',
        topic: 'Mean Deviation About the Mean',
        statement:
          'Find the mean deviation about the mean for the data: $4, 7, 8, 9, 10, 12, 13, 17$.',
        options: [
          '$3$',
          '$3.5$',
          '$4$',
          '$2.75$',
        ],
        correctIndex: 0,
        explanation:
          'Mean $= \\frac{80}{8} = 10$. Absolute deviations are $6, 3, 2, 1, 0, 2, 3, 7$, whose sum is $24$, so $\\text{MD} = \\frac{24}{8} = 3$.',
      },
      {
        id: 'msp-11',
        category: 'iat_level',
        topic: 'Mean Deviation About the Median',
        statement:
          'Find the mean deviation about the median for the data: $2, 4, 6, 8, 10, 12, 14, 16, 18, 20$.',
        options: [
          '$5$',
          '$4.5$',
          '$5.5$',
          '$6$',
        ],
        correctIndex: 0,
        explanation:
          'The median is $\\frac{10 + 12}{2} = 11$. Deviations are $9, 7, 5, 3, 1, 1, 3, 5, 7, 9$, summing to $50$, so $\\text{MD} = \\frac{50}{10} = 5$.',
      },
      {
        id: 'msp-12',
        category: 'iat_level',
        topic: 'Variance of First n Natural Numbers',
        statement:
          'What is the variance of the first $n$ natural numbers $1, 2, 3, \\dots, n$?',
        options: [
          '$\\dfrac{n^2 - 1}{12}$',
          '$\\dfrac{n(n + 1)}{12}$',
          '$\\dfrac{n^2 + 1}{12}$',
          '$\\dfrac{n^2 - 1}{6}$',
        ],
        correctIndex: 0,
        explanation:
          '$\\operatorname{Var} = \\frac{1}{n}\\frac{n(n+1)(2n+1)}{6} - \\left(\\frac{n+1}{2}\\right)^2 = \\frac{n+1}{12}\\left(4n + 2 - 3n - 3\\right) = \\frac{n^2 - 1}{12}$.',
      },
      {
        id: 'msp-13',
        category: 'iat_level',
        topic: 'Scaling Property of Variance',
        statement:
          'If the variance of a dataset $\\{x_1, \\dots, x_n\\}$ is $16$ and each observation is transformed via $y_i = 3x_i - 5$, what is the variance of the new dataset?',
        options: [
          '$16$',
          '$48$',
          '$144$',
          '$139$',
        ],
        correctIndex: 2,
        explanation:
          'Shifting by $-5$ does not change variance, while scaling by $3$ multiplies variance by $3^2$: $\\operatorname{Var}(3X - 5) = 9\\operatorname{Var}(X) = 9 \\times 16 = 144$.',
      },
      {
        id: 'msp-14',
        category: 'iat_level',
        topic: 'Missing Observations from Mean & Variance',
        statement:
          'The mean and variance of $7$ observations are $8$ and $16$, respectively. If five of the observations are $2, 4, 10, 12, 14$, find the remaining two observations.',
        options: [
          '$6$ and $8$',
          '$5$ and $9$',
          '$4$ and $10$',
          '$7$ and $7$',
        ],
        correctIndex: 0,
        explanation:
          '$x + y = 56 - 42 = 14$ and $x^2 + y^2 = 7(16 + 64) - (4 + 16 + 100 + 144 + 196) = 560 - 460 = 100$. Since $2xy = 14^2 - 100 = 96 \\implies xy = 48$, the numbers are $6$ and $8$.',
      },
      {
        id: 'msp-15',
        category: 'iat_level',
        topic: 'Variance of Grouped Frequency Data',
        statement:
          'For the grouped data with class intervals $0\\text{–}10, 10\\text{–}20, 20\\text{–}30, 30\\text{–}40, 40\\text{–}50$ and respective frequencies $5, 8, 15, 16, 6$, find the variance.',
        options: [
          '$132$',
          '$112$',
          '$144$',
          '$136$',
        ],
        correctIndex: 0,
        explanation:
          'Midpoints are $5, 15, 25, 35, 45$; $N = 50$. Using step-deviations $u_i = \\frac{x_i - 25}{10} \\in \\{-2,-1,0,1,2\\}$, $\\sum f u = -10 - 8 + 0 + 16 + 12 = 10$ and $\\sum f u^2 = 20 + 8 + 0 + 16 + 24 = 68$. Thus $\\operatorname{Var} = 10^2\\left(\\frac{68}{50} - \\left(\\frac{10}{50}\\right)^2\\right) = 100(1.36 - 0.04) = 132$.',
      },
      {
        id: 'msp-16',
        category: 'iat_level',
        topic: 'Coefficient of Variation Comparison',
        statement:
          'A distribution has coefficient of variation $25\\%$ and arithmetic mean $40$. What is its variance?',
        options: [
          '$10$',
          '$100$',
          '$16$',
          '$25$',
        ],
        correctIndex: 1,
        explanation:
          '$\\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100 = 25 \\implies \\sigma = 0.25 \\times 40 = 10$, so the variance is $\\sigma^2 = 100$.',
      },
      {
        id: 'msp-17',
        category: 'iat_level',
        topic: 'Combined Variance of Two Groups',
        statement:
          'Two groups of $100$ and $150$ observations have means $20$ and $25$, and standard deviations $4$ and $5$, respectively. What is the exact variance of the combined $250$ observations?',
        options: [
          '$27.4$',
          '$26.8$',
          '$25.6$',
          '$29.2$',
        ],
        correctIndex: 0,
        explanation:
          'Combined mean $\\bar{x} = \\frac{100(20) + 150(25)}{250} = 23$, so $d_1 = -3$, $d_2 = 2$. Combined variance $= \\frac{100(4^2 + (-3)^2) + 150(5^2 + 2^2)}{250} = \\frac{2500 + 4350}{250} = 27.4$.',
      },
      {
        id: 'msp-18',
        category: 'iat_level',
        topic: 'Sample Space & Prime Sum with Two Dice',
        statement:
          'Two fair six-sided dice are thrown together. What is the probability that the sum of the numbers obtained is a prime number?',
        options: [
          '$\\dfrac{5}{12}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{7}{12}$',
          '$\\dfrac{4}{9}$',
        ],
        correctIndex: 0,
        explanation:
          'Prime sums in $\\{2,\\dots,12\\}$ are $2,3,5,7,11$, with outcome counts $1+2+4+6+2 = 15$ out of $36$, giving probability $\\frac{15}{36} = \\frac{5}{12}$.',
      },
      {
        id: 'msp-19',
        category: 'iat_level',
        topic: 'De Morgan Laws & Complement Event',
        statement:
          'If $A$ and $B$ are events such that $P(A \\cup B) = \\dfrac{3}{4}$, $P(A \\cap B) = \\dfrac{1}{4}$, and $P(A^\\prime) = \\dfrac{2}{3}$, find $P(B)$.',
        options: [
          '$\\dfrac{1}{3}$',
          '$\\dfrac{2}{3}$',
          '$\\dfrac{5}{12}$',
          '$\\dfrac{7}{12}$',
        ],
        correctIndex: 1,
        explanation:
          '$P(A) = \\frac{1}{3}$. By inclusion-exclusion, $P(B) = P(A\\cup B) + P(A\\cap B) - P(A) = \\frac{3}{4} + \\frac{1}{4} - \\frac{1}{3} = \\frac{2}{3}$.',
      },
      {
        id: 'msp-20',
        category: 'iat_level',
        topic: 'Committee Selection Probability',
        statement:
          'A committee of $5$ members is selected uniformly at random from $6$ men and $4$ women. Find the probability that it consists of exactly $3$ men and $2$ women.',
        options: [
          '$\\dfrac{10}{21}$',
          '$\\dfrac{5}{21}$',
          '$\\dfrac{20}{63}$',
          '$\\dfrac{1}{2}$',
        ],
        correctIndex: 0,
        explanation:
          '$P = \\frac{\\binom{6}{3}\\binom{4}{2}}{\\binom{10}{5}} = \\frac{20 \\times 6}{252} = \\frac{120}{252} = \\frac{10}{21}$.',
      },
      {
        id: 'msp-21',
        category: 'iat_level',
        topic: 'Multiplication Theorem Without Replacement',
        statement:
          'An urn contains $6$ red and $4$ blue balls. Three balls are drawn one after another without replacement. Find the probability that the first is red, the second is blue, and the third is red.',
        options: [
          '$\\dfrac{1}{6}$',
          '$\\dfrac{1}{5}$',
          '$\\dfrac{2}{15}$',
          '$\\dfrac{3}{25}$',
        ],
        correctIndex: 0,
        explanation:
          'By the multiplication rule, $P(R_1 \\cap B_2 \\cap R_3) = \\frac{6}{10}\\cdot\\frac{4}{9}\\cdot\\frac{5}{8} = \\frac{120}{720} = \\frac{1}{6}$.',
      },
      {
        id: 'msp-22',
        category: 'iat_level',
        topic: 'Independent vs Mutually Exclusive Events',
        statement:
          'Let $A$ and $B$ be two events with $P(A) > 0$ and $P(B) > 0$. Which pair of properties CANNOT hold simultaneously?',
        options: [
          'Mutually exclusive and independent',
          'Independent and exhaustive',
          'Mutually exclusive and exhaustive',
          'Dependent and mutually exclusive',
        ],
        correctIndex: 0,
        explanation:
          'Mutual exclusivity implies $P(A \\cap B) = 0$, whereas independence implies $P(A \\cap B) = P(A)P(B) > 0$, a contradiction.',
      },
      {
        id: 'msp-23',
        category: 'iat_level',
        topic: 'At Least One Success via Complement',
        statement:
          'The probabilities that $A$ and $B$ solve a problem independently are $\\dfrac{2}{3}$ and $\\dfrac{3}{4}$. What is the probability that the problem is solved?',
        options: [
          '$\\dfrac{11}{12}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{6}$',
          '$\\dfrac{5}{6}$',
        ],
        correctIndex: 0,
        explanation:
          '$P(\\text{solved}) = 1 - P(\\text{both fail}) = 1 - \\left(1 - \\frac{2}{3}\\right)\\left(1 - \\frac{3}{4}\\right) = 1 - \\frac{1}{12} = \\frac{11}{12}$.',
      },
      {
        id: 'msp-24',
        category: 'iat_level',
        topic: 'Exactly One of Three Independent Events',
        statement:
          'Three independent events $A, B, C$ have probabilities $\\dfrac{1}{2}$, $\\dfrac{1}{3}$, and $\\dfrac{1}{4}$. Find the probability that exactly one of them occurs.',
        options: [
          '$\\dfrac{11}{24}$',
          '$\\dfrac{1}{4}$',
          '$\\dfrac{13}{24}$',
          '$\\dfrac{5}{12}$',
        ],
        correctIndex: 0,
        explanation:
          '$P = \\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{3}{4} + \\frac{1}{2}\\cdot\\frac{1}{3}\\cdot\\frac{3}{4} + \\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{6 + 3 + 2}{24} = \\frac{11}{24}$.',
      },
      {
        id: 'msp-25',
        category: 'iat_level',
        topic: 'Law of Total Probability',
        statement:
          'Urn I contains $3$ white and $2$ black balls, while Urn II contains $2$ white and $4$ black balls. An urn is chosen at random and one ball is drawn. Find the probability that it is white.',
        options: [
          '$\\dfrac{7}{15}$',
          '$\\dfrac{5}{12}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{19}{30}$',
        ],
        correctIndex: 0,
        explanation:
          '$P(W) = \\frac{1}{2}\\cdot\\frac{3}{5} + \\frac{1}{2}\\cdot\\frac{2}{6} = \\frac{3}{10} + \\frac{1}{6} = \\frac{7}{15}$.',
      },
      {
        id: 'msp-26',
        category: 'iat_level',
        topic: 'Bayes\' Theorem with Factory Output',
        statement:
          'In a factory, machines $A, B, C$ produce $25\\%$, $35\\%$, and $40\\%$ of items, with defective rates $5\\%$, $4\\%$, and $2\\%$, respectively. A randomly chosen item is found to be defective. Find the exact probability it came from machine $A$.',
        options: [
          '$\\dfrac{25}{69}$',
          '$\\dfrac{5}{24}$',
          '$\\dfrac{28}{69}$',
          '$\\dfrac{16}{69}$',
        ],
        correctIndex: 0,
        explanation:
          '$P(A \\mid D) = \\frac{25\\times 5}{25\\times 5 + 35\\times 4 + 40\\times 2} = \\frac{125}{125 + 140 + 80} = \\frac{125}{345} = \\frac{25}{69}$.',
      },
      {
        id: 'msp-27',
        category: 'iat_level',
        topic: 'Bayes\' Theorem on Multi-Color Urns',
        statement:
          'Bag I contains $3$ red and $5$ black balls; Bag II contains $4$ red and $2$ black balls. One bag is chosen uniformly at random and a red ball is drawn. What is the probability it came from Bag I?',
        options: [
          '$\\dfrac{9}{25}$',
          '$\\dfrac{16}{25}$',
          '$\\dfrac{3}{7}$',
          '$\\dfrac{4}{7}$',
        ],
        correctIndex: 0,
        explanation:
          '$P(R \\mid I) = \\frac{3}{8}$ and $P(R \\mid II) = \\frac{2}{3}$. Thus $P(I \\mid R) = \\frac{3/8}{3/8 + 2/3} = \\frac{9}{9 + 16} = \\frac{9}{25}$.',
      },
      {
        id: 'msp-28',
        category: 'iat_level',
        topic: 'Conditional Probability on Reduced Sample Space',
        statement:
          'A family has two children (equally likely boy or girl independently). Given that at least one child is a boy, what is the probability that both children are boys?',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{4}$',
          '$\\dfrac{2}{3}$',
        ],
        correctIndex: 1,
        explanation:
          'Reduced sample space is $\\{BB, BG, GB\\}$, all equally likely. Only $BB$ has both boys, giving $\\frac{1}{3}$.',
      },
      {
        id: 'msp-29',
        category: 'iat_level',
        topic: 'Linear Programming Corner Optimization',
        statement:
          'Find the maximum value of $Z = 50x + 60y$ subject to $3x + 2y \\le 60$, $x + 2y \\le 40$, and $x, y \\ge 0$.',
        options: [
          '$1400$',
          '$1300$',
          '$1200$',
          '$1500$',
        ],
        correctIndex: 0,
        explanation:
          'The corner points of the feasible region are $(0,0)$, $(20,0)$, $(10,15)$, and $(0,20)$, yielding $Z = 0, 1000, 1400, 1200$. The maximum is $1400$ at $(10,15)$.',
      },
      {
        id: 'msp-30',
        category: 'iat_level',
        topic: 'Infeasible & Unbounded LPP Regions',
        statement:
          'For the linear programming problem: Maximize $Z = 3x + 4y$ subject to $x - y \\le 1$, $x \\ge 0$, $y \\ge 0$, the optimal solution is:',
        options: [
          'Unique maximum at $(1, 0)$',
          'Unbounded (no finite maximum exists)',
          'Attained along the entire ray $x = y$',
          'Infeasible (empty feasible region)',
        ],
        correctIndex: 1,
        explanation:
          'All points $(t, t)$ for $t \\ge 0$ satisfy $t - t = 0 \\le 1$, and along this ray $Z = 7t \\to \\infty$ as $t \\to \\infty$, so $Z$ is unbounded above.',
      },
      {
        id: 'msp-31',
        category: 'iat_level',
        topic: 'Multiple Optimal Solutions in LPP',
        statement:
          'For the LPP: Maximize $Z = 2x + 4y$ subject to $x + 2y \\le 10$, $3x + y \\le 15$, and $x, y \\ge 0$, where does the maximum occur?',
        options: [
          'Only at $(0, 5)$',
          'Only at $(4, 3)$',
          'At every point on the segment joining $(0, 5)$ and $(4, 3)$',
          'Only at $(5, 0)$',
        ],
        correctIndex: 2,
        explanation:
          'Corner points are $(0,0), (5,0), (4,3), (0,5)$, where $Z$ equals $0, 10, 20, 20$, respectively. Since the objective line $2x + 4y = 20$ coincides with the boundary $x + 2y = 10$, every point on the segment from $(0,5)$ to $(4,3)$ achieves the maximum $20$.',
      },
      {
        id: 'msp-32',
        category: 'challenger',
        topic: 'Two-Stage Urn Replacement & Bayes\' Theorem',
        statement:
          'Urn I has $2$ white and $3$ black balls; Urn II has $4$ white and $1$ black ball. An urn is chosen at random, a ball is drawn and replaced, and a second ball is drawn from the same urn. Given both drawn balls are white, find the exact probability that Urn I was chosen.',
        options: [
          '$\\dfrac{1}{17}$',
          '$\\dfrac{4}{17}$',
          '$\\dfrac{1}{5}$',
          '$\\dfrac{9}{25}$',
        ],
        correctIndex: 2,
        explanation:
          '$P(WW \\mid I) = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$ and $P(WW \\mid II) = \\left(\\frac{4}{5}\\right)^2 = \\frac{16}{25}$. By Bayes\\\' theorem, $P(I \\mid WW) = \\frac{4/25}{4/25 + 16/25} = \\frac{4}{20} = \\frac{1}{5}$.',
      },
      {
        id: 'msp-33',
        category: 'challenger',
        topic: 'Bayes\' Theorem in Diagnostic Screening',
        statement:
          'A rare condition affects $\\dfrac{1}{100}$ of a population. A test gives a true positive with probability $\\dfrac{4}{5}$ and a false positive with probability $\\dfrac{1}{10}$. If a randomly tested person tests positive, what is the exact probability they actually have the condition?',
        options: [
          '$\\dfrac{8}{107}$',
          '$\\dfrac{80}{107}$',
          '$\\dfrac{1}{12}$',
          '$\\dfrac{8}{99}$',
        ],
        correctIndex: 0,
        explanation:
          '$P(D \\mid T^+) = \\frac{\\frac{1}{100}\\cdot\\frac{4}{5}}{\\frac{1}{100}\\cdot\\frac{4}{5} + \\frac{99}{100}\\cdot\\frac{1}{10}} = \\frac{4/500}{4/500 + 495/5000} = \\frac{40}{40 + 495} = \\frac{40}{535} = \\frac{8}{107}$.',
      },
      {
        id: 'msp-34',
        category: 'challenger',
        topic: 'Probability on Three-Event Algebra',
        statement:
          'Three events $A, B, C$ satisfy $P(A) = P(B) = P(C) = \\dfrac{1}{4}$, $P(A \\cap B) = P(B \\cap C) = 0$, and $P(A \\cap C) = \\dfrac{1}{8}$. Find $P(A \\cup B \\cup C)$.',
        options: [
          '$\\dfrac{5}{8}$',
          '$\\dfrac{3}{4}$',
          '$\\dfrac{7}{8}$',
          '$\\dfrac{1}{2}$',
        ],
        correctIndex: 0,
        explanation:
          'Since $P(A\\cap B)=0$, $P(A\\cap B\\cap C) = 0$. By inclusion-exclusion, $P(A\\cup B\\cup C) = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} - 0 - 0 - \\frac{1}{8} + 0 = \\frac{5}{8}$.',
      },
      {
        id: 'msp-35',
        category: 'challenger',
        topic: 'Conditional Variance After Linear Shift & Scaling',
        statement:
          'Let $X = \\{1, 2, \\dots, 2n+1\\}$ be the first $2n+1$ positive integers, and define a new dataset $Y = \\{3x_i + 2 : x_i \\in X\\} \\cup \\{3n + 5\\}$. If the variance of $X$ is $10$, what is the variance of $Y$?',
        options: [
          '$\\dfrac{90(2n + 1)}{2n + 2}$',
          '$90$',
          '$\\dfrac{10(2n + 1)}{2n + 2}$',
          '$95$',
        ],
        correctIndex: 0,
        explanation:
          'Mean of $X$ is $n+1$, so $Y_0 = \\{3x_i + 2\\}$ has size $2n+1$, mean $3(n+1)+2 = 3n+5$, and variance $3^2(10) = 90$. Appending the exact mean $3n+5$ leaves the total squared deviation sum $(2n+1)\\cdot 90$ unchanged while increasing the count to $2n+2$, so $\\operatorname{Var}(Y) = \\frac{90(2n+1)}{2n+2}$.',
      },
      {
        id: 'msp-36',
        category: 'challenger',
        topic: 'Conditional Probability with Distinct Dice',
        statement:
          'Three fair dice are thrown once. Given that the numbers on all three dice are pairwise distinct, what is the probability that one of the three numbers equals $6$?',
        options: [
          '$\\dfrac{1}{2}$',
          '$\\dfrac{5}{12}$',
          '$\\dfrac{1}{3}$',
          '$\\dfrac{2}{3}$',
        ],
        correctIndex: 0,
        explanation:
          'Among all $\\binom{6}{3} = 20$ unordered $3$-element subsets of $\\{1,\\dots,6\\}$ (each appearing in $3! = 6$ equally likely orderings), those containing $6$ number $\\binom{5}{2} = 10$. Thus the conditional probability is $\\frac{10}{20} = \\frac{1}{2}$.',
      },
      {
        id: 'msp-37',
        category: 'challenger',
        topic: 'Minimum-Cost Diet LPP Optimization',
        statement:
          'A diet requires at least $80$ units of Vitamin A and $100$ units of Vitamin B. Food $F_1$ costs `₹4`/unit and supplies $3$A and $4$B; food $F_2$ costs `₹6`/unit and supplies $6$A and $3$B. Find the minimum cost of the diet.',
        options: [
          '`₹104`',
          '`₹100`',
          '`₹96`',
          '`₹120`',
        ],
        correctIndex: 0,
        explanation:
          'Minimize $Z = 4x + 6y$ subject to $3x + 6y \\ge 80$, $4x + 3y \\ge 100$, $x,y \\ge 0$. Unbounded-above corner points are $(\\frac{80}{3}, 0)$ ($Z = \\frac{320}{3} \\approx 106.7$), $(0, \\frac{100}{3})$ ($Z = 200$), and the intersection $(24, \\frac{4}{3})$ ($Z = 96 + 8 = 104$). Since $Z = 104$ is smallest, the minimum is `₹104`.',
      },
      {
        id: 'msp-38',
        category: 'challenger',
        topic: 'Bayes Update with Asymmetric Dice Selection',
        statement:
          'A box has $2$ fair coins and $1$ double-headed coin. A coin is drawn at random and tossed $3$ times, yielding Heads all $3$ times. What is the probability that the double-headed coin was drawn?',
        options: [
          '$\\dfrac{1}{3}$',
          '$\\dfrac{1}{2}$',
          '$\\dfrac{4}{5}$',
          '$\\dfrac{8}{9}$',
        ],
        correctIndex: 2,
        explanation:
          '$P(\\text{Fair}) = \\frac{2}{3}$ with $P(HHH \\mid \\text{Fair}) = \\frac{1}{8}$, while $P(\\text{Double-H}) = \\frac{1}{3}$ with $P(HHH \\mid \\text{Double-H}) = 1$. By Bayes\\\' theorem, $P(\\text{Double-H} \\mid HHH) = \\frac{1/3}{\\frac{2}{3}\\cdot\\frac{1}{8} + \\frac{1}{3}} = \\frac{4}{1 + 4} = \\frac{4}{5}$.',
      },
      {
        id: 'msp-39',
        category: 'challenger',
        topic: 'Combined Variance Back-Calculation',
        statement:
          'Two samples of sizes $10$ and $20$ have identical means $\\mu = 15$. If the variance of the first sample is $12$ and the variance of the combined $30$ observations is $16$, find the variance of the second sample.',
        options: [
          '$18$',
          '$20$',
          '$16$',
          '$22$',
        ],
        correctIndex: 0,
        explanation:
          'Since both means equal the combined mean ($d_1 = d_2 = 0$), combined variance is the weighted mean $\\frac{10(12) + 20\\sigma_2^2}{30} = 16 \\implies 120 + 20\\sigma_2^2 = 480 \\implies \\sigma_2^2 = 18$.',
      },
      {
        id: 'msp-40',
        category: 'challenger',
        topic: 'Mean Deviation About Median vs Algebraic Symmetry',
        statement:
          'The dataset $a, a + d, a + 2d, \\dots, a + 2nd$ ($d > 0$) consists of $2n + 1$ terms in AP. What is its mean deviation about the median?',
        options: [
          '$\\dfrac{n(n + 1)}{2n + 1}d$',
          '$\\dfrac{n^2}{2n + 1}d$',
          '$\\dfrac{n(n + 1)}{2}d$',
          '$\\dfrac{n}{2}d$',
        ],
        correctIndex: 0,
        explanation:
          'The median is the middle term $a + nd$. Deviations from it are $0, d, d, 2d, 2d, \\dots, nd, nd$, whose sum is $2d\\sum_{k=1}^n k = n(n+1)d$. Dividing by $2n+1$ gives $\\frac{n(n+1)}{2n+1}d$.',
      },
    ],
  },
};
