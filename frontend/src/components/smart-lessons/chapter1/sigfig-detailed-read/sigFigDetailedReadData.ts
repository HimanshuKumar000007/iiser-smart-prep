export interface SigFigRule {
  id: number;
  name: string;
  rule: string;
  examples: { value: string; sf: number; explanation: string }[];
  trapNote?: string;
}

export interface RoundingRule {
  id: number;
  condition: string;
  action: string;
  examples: { original: string; targetSf: number; rounded: string; reason: string }[];
}

export interface SigFigSolvedExample {
  id: string;
  number: number;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IAT Standard';
  problemStatement: string;
  givenData: { label: string; value: string; sfOrDp: string }[];
  governingRule: string;
  steps: { stepNumber: number; title: string; detail: string; mathExpression?: string }[];
  finalAnswer: { value: string; unit?: string; sigFigs: number; decimalPlaces?: number };
  examTrapInsight: string;
}

export interface SigFigMCQ {
  id: string;
  questionNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  topicTag: string;
  difficulty: 'Foundation' | 'Moderate' | 'IAT Standard';
  explanation: {
    coreConcept: string;
    stepByStep: string;
    distractorAnalysis: { option: string; explanation: string }[];
  };
}

export interface CommonMistakeItem {
  id: number;
  title: string;
  mistake: string;
  whyWrong: string;
  correctWay: string;
  example: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. SIX NCERT COUNTING RULES
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_RULES: SigFigRule[] = [
  {
    id: 1,
    name: 'All Non-Zero Digits are Significant',
    rule: 'Every digit from 1 to 9 appearing in a measurement is unconditionally significant, regardless of where the decimal point is placed.',
    examples: [
      { value: '287.5 m', sf: 4, explanation: 'All 4 digits (2, 8, 7, 5) are non-zero.' },
      { value: '0.24 g', sf: 2, explanation: 'Digits 2 and 4 are non-zero.' },
      { value: '1789 s', sf: 4, explanation: 'Four non-zero digits.' }
    ],
    trapNote: 'Non-zero digits never pose ambiguity. Any non-zero digit is an intentional part of the instrument reading.'
  },
  {
    id: 2,
    name: 'Interior (Trapped) Zeros are Significant',
    rule: 'All zeros occurring between two non-zero digits are significant, no matter where the decimal point is located or whether a decimal point exists at all.',
    examples: [
      { value: '2005 kg', sf: 4, explanation: 'The two zeros are sandwiched between 2 and 5.' },
      { value: '4.008 m', sf: 4, explanation: 'Both zeros lie between 4 and 8.' },
      { value: '0.05007 s', sf: 4, explanation: 'The two zeros between 5 and 7 are significant; leading zeros are not.' }
    ],
    trapNote: 'Even if there is a decimal point between them (e.g. 1.002), trapped zeros represent genuine measured precision.'
  },
  {
    id: 3,
    name: 'Leading Zeros are NEVER Significant',
    rule: 'Zeros appearing to the left of the first non-zero digit merely locate the position of the decimal point. They are never significant.',
    examples: [
      { value: '0.0025 m', sf: 2, explanation: 'The three zeros to the left of 2 only fix the scale (milli-scale). Only 2 and 5 are significant.' },
      { value: '0.00007 kg', sf: 1, explanation: 'Only the digit 7 is significant.' },
      { value: '0.0402 A', sf: 3, explanation: 'The leading 0.0 are not significant; the trapped zero between 4 and 2 is significant (4, 0, 2).' }
    ],
    trapNote: 'Leading zeros disappear when you convert units (e.g., 0.0025 m = 2.5 mm). Since changing units cannot alter precision, leading zeros cannot be significant.'
  },
  {
    id: 4,
    name: 'Trailing Zeros in a Number WITH a Decimal Point are Significant',
    rule: 'Zeros located at the end (to the right of a non-zero digit) in a number containing an explicit decimal point are significant. They demonstrate instrument precision.',
    examples: [
      { value: '4.500 cm', sf: 4, explanation: 'The two trailing zeros confirm measurement was precise to 0.001 cm (screw gauge / caliper level).' },
      { value: '0.0200 s', sf: 3, explanation: 'Leading zeros are not significant, but trailing zeros after 2 are significant (2, 0, 0).' },
      { value: '30.00 J', sf: 4, explanation: 'All digits including trailing zeros are significant because of the explicit decimal point.' }
    ],
    trapNote: 'Writing 4.50 cm instead of 4.5 cm conveys a 10× higher precision. Never drop trailing zeros from experimental readings!'
  },
  {
    id: 5,
    name: 'Trailing Zeros in a Number WITHOUT a Decimal Point are Ambiguous',
    rule: 'In an integer ending in zeros with no decimal point (e.g., 4700 m), trailing zeros are generally considered non-significant (serving merely as place-holders), but their significance is technically ambiguous unless scientific notation is used.',
    examples: [
      { value: '4700 m', sf: 2, explanation: 'Standard convention: 2 SF (digits 4 and 7). Trailing zeros act as placeholders.' },
      { value: '4700. m', sf: 4, explanation: 'With a trailing decimal point, all 4 digits are significant.' },
      { value: '4.70 × 10³ m', sf: 3, explanation: 'Scientific notation unambiguously specifies exactly 3 significant figures.' }
    ],
    trapNote: 'To eliminate all ambiguity in IISER IAT and international scientific papers, always write such values in scientific notation (a × 10ⁿ).'
  },
  {
    id: 6,
    name: 'Exact Numbers & Defined Constants Have INFINITE Significant Figures',
    rule: 'Numbers obtained by exact counting (not by continuous measurement) and geometrically or theoretically defined constants have an infinite number of significant figures (∞ SF). They never limit calculation precision.',
    examples: [
      { value: '4 apples / 20 students', sf: 999, explanation: 'Exact integer counts: 4.000000... (infinite precision).' },
      { value: 'The 2 in 2πr or ½ in ½mv²', sf: 999, explanation: 'Pure mathematical factor; does not restrict the significant figures of r or v.' },
      { value: 'c = 299,792,458 m/s', sf: 999, explanation: 'Exactly defined reference constant in SI; has infinite precision.' }
    ],
    trapNote: 'Never round an experimental calculation down to 1 significant figure because of a formula coefficient like "2" or "3"!'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. NCERT ROUNDING RULES (ROUND-HALF-TO-EVEN)
// ─────────────────────────────────────────────────────────────────────────────
export const ROUNDING_RULES: RoundingRule[] = [
  {
    id: 1,
    condition: 'Insignificant digit dropped is LESS than 5 (< 5)',
    action: 'Leave the preceding (retained) digit unchanged.',
    examples: [
      { original: '2.743 m', targetSf: 3, rounded: '2.74 m', reason: 'Digit dropped is 3 (< 5); 4 remains unchanged.' },
      { original: '18.24 s', targetSf: 3, rounded: '18.2 s', reason: 'Digit dropped is 4 (< 5); 2 remains unchanged.' }
    ]
  },
  {
    id: 2,
    condition: 'Insignificant digit dropped is GREATER than 5 (> 5)',
    action: 'Increase the preceding (retained) digit by 1.',
    examples: [
      { original: '2.747 m', targetSf: 3, rounded: '2.75 m', reason: 'Digit dropped is 7 (> 5); 4 increases by 1 to 5.' },
      { original: '0.0486 kg', targetSf: 2, rounded: '0.049 kg', reason: 'Digit dropped is 6 (> 5); 8 increases to 9.' }
    ]
  },
  {
    id: 3,
    condition: 'Insignificant digit dropped is 5 FOLLOWED by ANY non-zero digit (> 0)',
    action: 'Increase the preceding (retained) digit by 1 (the dropped tail is strictly > 5.000...).',
    examples: [
      { original: '2.7451 m', targetSf: 3, rounded: '2.75 m', reason: 'Dropped tail is 51 (> 50); 4 increases to 5 regardless of parity.' },
      { original: '3.625001 s', targetSf: 3, rounded: '3.63 s', reason: '5 is followed by non-zero digit 1; 2 increases to 3.' }
    ]
  },
  {
    id: 4,
    condition: 'Insignificant digit dropped is EXACTLY 5 or 5 followed ONLY by zeros (Tie-Breaking)',
    action: 'NCERT Round-Half-to-Even: If preceding digit is EVEN, leave it UNCHANGED. If preceding digit is ODD, increase it by 1 to make it EVEN.',
    examples: [
      { original: '2.7450 m', targetSf: 3, rounded: '2.74 m', reason: 'Preceding digit 4 is EVEN; leave unchanged.' },
      { original: '2.7350 m', targetSf: 3, rounded: '2.74 m', reason: 'Preceding digit 3 is ODD; increase by 1 to 4 (even).' },
      { original: '15.65 m', targetSf: 3, rounded: '15.6 m', reason: 'Preceding digit 6 is EVEN; leave unchanged.' },
      { original: '15.75 m', targetSf: 3, rounded: '15.8 m', reason: 'Preceding digit 7 is ODD; increase by 1 to 8 (even).' }
    ]
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 3. EIGHT COMMON EXAM MISTAKES & TRAPS
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_COMMON_MISTAKES: CommonMistakeItem[] = [
  {
    id: 1,
    title: 'Applying Multiplication Rules to Addition / Subtraction',
    mistake: 'Counting total significant figures in addition/subtraction instead of counting decimal places.',
    whyWrong: 'Addition/subtraction depends on the absolute resolution (least count / decimal places) of instruments, not relative precision (total sig figs).',
    correctWay: 'In addition and subtraction, round the final result to the least number of decimal places present in any operand.',
    example: '18.425 cm (3 DP) + 7.2 cm (1 DP) = 25.625 cm → Report 25.6 cm (1 DP, 3 SF, NOT 2 SF!).'
  },
  {
    id: 2,
    title: 'Premature Rounding in Intermediate Steps',
    mistake: 'Rounding numbers at each step of a multi-step calculation.',
    whyWrong: 'Rounding errors accumulate monotonically. By step 3 or 4, the final reported digit can deviate by 1 to 3 units, causing wrong MCQ selection.',
    correctWay: 'Keep at least 1 or 2 guard digits (extra intermediate digits) throughout all calculation steps, and round ONLY at the very final answer.',
    example: 'If intermediate result is 3.14159..., keep 3.142 during steps, then round the final answer to the required 2 or 3 SF.'
  },
  {
    id: 3,
    title: 'Counting Powers of 10 in Scientific Notation as Significant Figures',
    mistake: 'Thinking that 4.5 × 10³ has 5 significant figures because 10³ has three zeros.',
    whyWrong: 'The exponent 10ⁿ only designates the order of magnitude / decimal scale, not the precision of the physical measurement.',
    correctWay: 'Count significant figures ONLY in the mantissa (numerical factor a in a × 10ⁿ). The power 10ⁿ has zero effect on significant figures.',
    example: '6.022 × 10²³ mol⁻¹ has exactly 4 significant figures (6, 0, 2, 2).'
  },
  {
    id: 4,
    title: 'Treating Exact Numbers as Having 1 Significant Figure',
    mistake: 'Restricting the volume of a sphere V = (4/3)πr³ to 1 SF because 4 and 3 have 1 digit.',
    whyWrong: 'Mathematical factors (4, 3, 2, 1/2) and counted items are exact numbers with infinite significant figures (∞ SF).',
    correctWay: 'Exact constants and formula integers never limit the precision of calculated physical quantities.',
    example: 'For r = 2.14 cm (3 SF), V = (4/3)π(2.14)³ = 41.053... → Report 41.1 cm³ (3 SF), governed solely by r.'
  },
  {
    id: 5,
    title: 'Altering Significant Figures During Unit Conversion',
    mistake: 'Writing 2.400 m as 2400 mm and assuming it now has only 2 significant figures, or writing 2400.0 mm (5 SF).',
    whyWrong: 'Changing the unit of measurement is a mathematical transformation; it can neither create nor destroy physical measurement certainty.',
    correctWay: 'Use scientific notation when converting units to maintain the exact same number of significant figures.',
    example: '2.400 m (4 SF) = 2.400 × 10² cm (4 SF) = 2.400 × 10³ mm (4 SF) = 2.400 × 10⁻³ km (4 SF).'
  },
  {
    id: 6,
    title: 'The Conventional "Round 5 Up" Trap vs NCERT Round-Half-to-Even',
    mistake: 'Always rounding a 5 up (e.g. rounding 4.8450 to 4.85).',
    whyWrong: 'Always rounding 5 up introduces systematic positive bias in scientific data sets. NCERT and BIPM enforce round-half-to-even.',
    correctWay: 'If the dropped digit is 5 (or 5 followed by zeros), check the preceding digit: if even, leave unchanged; if odd, round up.',
    example: '4.8450 → 4.84 (4 is even, unchanged). But 4.8350 → 4.84 (3 is odd, rounded up to 4).'
  },
  {
    id: 7,
    title: 'Catastrophic Cancellation in Subtraction of Close Numbers',
    mistake: 'Assuming subtraction of two 5-SF numbers always yields a 5-SF result.',
    whyWrong: 'Subtracting two nearly equal measured values cancels out the leading certain digits, leaving only the uncertain tail.',
    correctWay: 'Be aware that relative precision drops drastically in subtraction. Decimal places are preserved, but significant figures plummet.',
    example: '12.004 g (5 SF) - 12.001 g (5 SF) = 0.003 g (ONLY 1 SF, though still 3 decimal places!).'
  },
  {
    id: 8,
    title: 'Confusing Precision (Decimal Places) with Accuracy (Closeness to Truth)',
    mistake: 'Assuming an instrument with more decimal places (higher precision) is automatically more accurate.',
    whyWrong: 'A high-precision screw gauge with a large uncorrected zero error gives highly repeatable, finely resolved, yet completely inaccurate readings.',
    correctWay: 'Precision is the limit of resolution / reproducibility; accuracy is closeness to the true physical value. Both are distinct.',
    example: 'A ruler measuring 10.000 cm when the true value is 9.000 cm has high precision (3 DP) but poor accuracy.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 4. TEN SOLVED EXAMPLES (4 Initially Visible + 6 Expandable)
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_SOLVED_EXAMPLES: SigFigSolvedExample[] = [
  // ── Example 1 (Visible)
  {
    id: 'sf-ex-1',
    number: 1,
    title: 'Comprehensive Significant Figures Counting Across Diverse Formats',
    category: 'Counting Rules',
    difficulty: 'Easy',
    problemStatement: 'Determine the number of significant figures in each of the following measurements:\n(a) 0.007020 m\n(b) 3.080 × 10⁸ m/s\n(c) 6400 N\n(d) 0.00060 kg\n(e) 500.00 mL',
    givenData: [
      { label: 'Value (a)', value: '0.007020 m', sfOrDp: 'Leading & trailing zeros present' },
      { label: 'Value (b)', value: '3.080 × 10⁸ m/s', sfOrDp: 'Scientific notation with interior & trailing zeros' },
      { label: 'Value (c)', value: '6400 N', sfOrDp: 'Integer trailing zeros without decimal' },
      { label: 'Value (d)', value: '0.00060 kg', sfOrDp: 'Leading zeros and trailing zero' },
      { label: 'Value (e)', value: '500.00 mL', sfOrDp: 'Trapped zeros and explicit trailing decimal zeros' }
    ],
    governingRule: 'NCERT Counting Rules 1 to 5: Leading zeros are placeholders; interior zeros are significant; trailing zeros with explicit decimal point are significant; powers of 10 are disregarded.',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate (a) 0.007020 m',
        detail: 'The leading zeros (0.00) locate the decimal and are non-significant. Digit 7 is non-zero (significant). The zero between 7 and 2 is interior (significant). Digit 2 is non-zero (significant). The final zero is trailing with a decimal point (significant).',
        mathExpression: '\\text{Significant digits: } \\{7, 0, 2, 0\\} \\implies 4\\text{ Significant Figures}'
      },
      {
        stepNumber: 2,
        title: 'Evaluate (b) 3.080 × 10⁸ m/s',
        detail: 'In scientific notation, ignore 10⁸ entirely. The mantissa 3.080 contains: 3 (non-zero), 0 (interior zero between 3 and 8), 8 (non-zero), 0 (trailing zero after decimal point).',
        mathExpression: '\\text{Mantissa digits: } \\{3, 0, 8, 0\\} \\implies 4\\text{ Significant Figures}'
      },
      {
        stepNumber: 3,
        title: 'Evaluate (c) 6400 N',
        detail: 'An integer with no decimal point. Trailing zeros are conventional placeholders. Only non-zero digits 6 and 4 are unambiguously significant.',
        mathExpression: '\\text{Significant digits: } \\{6, 4\\} \\implies 2\\text{ Significant Figures}'
      },
      {
        stepNumber: 4,
        title: 'Evaluate (d) 0.00060 kg & (e) 500.00 mL',
        detail: 'In 0.00060 kg: leading zeros are non-significant; 6 and trailing 0 are significant (2 SF). In 500.00 mL: zeros between 5 and the decimal point and zeros after the decimal point are all significant due to the explicit decimal (5 SF).',
        mathExpression: '0.00060 \\implies 2\\text{ SF}; \\quad 500.00 \\implies 5\\text{ SF}'
      }
    ],
    finalAnswer: {
      value: '(a) 4 SF,  (b) 4 SF,  (c) 2 SF,  (d) 2 SF,  (e) 5 SF',
      sigFigs: 4
    },
    examTrapInsight: 'Exam-Style Insight & Trap: Never count 10⁸ in (b) as additional digits! In (c), if the question specifically writes "6400. N" (with a period), it has 4 SF. Without the period, standard NCERT convention takes it as 2 SF.'
  },

  // ── Example 2 (Visible)
  {
    id: 'sf-ex-2',
    number: 2,
    title: 'Mastering the NCERT Round-Half-to-Even Tie-Breaking Rule',
    category: 'Rounding Rules',
    difficulty: 'Medium',
    problemStatement: 'Round off the following experimental values to three (3) significant figures using standard NCERT rounding conventions:\n(a) 3.7450 m\n(b) 3.7350 m\n(c) 14.851 s\n(d) 0.02345 kg',
    givenData: [
      { label: 'Value (a)', value: '3.7450 m', sfOrDp: '4th digit is 5 followed by 0; preceding digit is 4 (even)' },
      { label: 'Value (b)', value: '3.7350 m', sfOrDp: '4th digit is 5 followed by 0; preceding digit is 3 (odd)' },
      { label: 'Value (c)', value: '14.851 s', sfOrDp: '4th digit is 5 followed by 1 (non-zero)' },
      { label: 'Value (d)', value: '0.02345 kg', sfOrDp: '4th significant digit is 5 followed by nothing; preceding is 4 (even)' }
    ],
    governingRule: 'Rule 3 & 4: If 5 is followed by non-zero digits, round up unconditionally. If 5 is followed strictly by zeros (tie), round to nearest EVEN number (odd increases by 1, even remains unchanged).',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate (a) 3.7450 m to 3 SF',
        detail: 'The first 3 digits are 3.74. The digit to be dropped is 5, followed strictly by 0. Check the preceding digit: 4 is EVEN. Therefore, 4 remains UNCHANGED.',
        mathExpression: '3.7450 \\xrightarrow{\\text{preceding } 4 \\text{ is even}} 3.74 \\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Evaluate (b) 3.7350 m to 3 SF',
        detail: 'The first 3 digits are 3.73. The digit to be dropped is 5, followed strictly by 0. Check the preceding digit: 3 is ODD. Therefore, 3 is increased by 1 to 4 (to make it EVEN).',
        mathExpression: '3.7350 \\xrightarrow{\\text{preceding } 3 \\text{ is odd}} 3.74 \\text{ m}'
      },
      {
        stepNumber: 3,
        title: 'Evaluate (c) 14.851 s to 3 SF',
        detail: 'The first 3 digits are 14.8. The digit to be dropped is 5, but it is followed by 1 (non-zero!). Because 51 > 50, this is NOT a tie. Rule 3 applies unconditionally: increase 8 by 1.',
        mathExpression: '14.851 \\xrightarrow{51 > 50} 14.9 \\text{ s}'
      },
      {
        stepNumber: 4,
        title: 'Evaluate (d) 0.02345 kg to 3 SF',
        detail: 'Leading zeros (0.0) are not significant. The 3 significant figures are 2, 3, 4. The dropped digit is 5 (exact tie). Preceding digit 4 is EVEN, so it remains unchanged.',
        mathExpression: '0.02345 \\xrightarrow{\\text{preceding } 4 \\text{ is even}} 0.0234 \\text{ kg}'
      }
    ],
    finalAnswer: {
      value: '(a) 3.74 m,  (b) 3.74 m,  (c) 14.9 s,  (d) 0.0234 kg',
      sigFigs: 3
    },
    examTrapInsight: 'Important Exam Trap: Notice that both 3.7450 and 3.7350 round off to the EXACT SAME number: 3.74! Many students mistakenly round 3.7450 to 3.75 based on school grade-level math rules. In IISER IAT, you MUST follow NCERT round-half-to-even.'
  },

  // ── Example 3 (Visible)
  {
    id: 'sf-ex-3',
    number: 3,
    title: 'Experimental Density Determination from Mass and Volume',
    category: 'Multiplication & Division',
    difficulty: 'Medium',
    problemStatement: 'The mass of a metal block is measured to be m = 24.23 g using a high-precision digital balance, and its volume is measured as V = 6.4 cm³ using a graduated cylinder. Calculate the density of the metal block to the appropriate number of significant figures.',
    givenData: [
      { label: 'Mass (m)', value: '24.23 g', sfOrDp: '4 Significant Figures' },
      { label: 'Volume (V)', value: '6.4 cm³', sfOrDp: '2 Significant Figures' }
    ],
    governingRule: 'Multiplication & Division Rule: The final calculated result must contain only as many significant figures as are present in the least precise original measurement.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify the Limiting Precision',
        detail: 'Mass m has 4 SF (24.23). Volume V has only 2 SF (6.4). The least number of significant figures in the operation is 2 SF (from volume V). Therefore, our final density must be reported to exactly 2 significant figures.',
        mathExpression: '\\text{min}(4 \\text{ SF}, 2 \\text{ SF}) = 2 \\text{ SF}'
      },
      {
        stepNumber: 2,
        title: 'Perform the Unrounded Calculation',
        detail: 'Compute the quotient with full calculator precision (or keep at least 2 guard digits):',
        mathExpression: '\\rho = \\frac{m}{V} = \\frac{24.23 \\text{ g}}{6.4 \\text{ cm}^3} = 3.7859375 \\text{ g/cm}^3'
      },
      {
        stepNumber: 3,
        title: 'Round to 2 Significant Figures',
        detail: 'Retain the first 2 digits: 3.7. The third digit (to be dropped) is 8. Since 8 > 5, increase the preceding digit 7 by 1 to 8.',
        mathExpression: '3.7859... \\xrightarrow{8 > 5} 3.8 \\text{ g/cm}^3'
      }
    ],
    finalAnswer: {
      value: '3.8',
      unit: 'g/cm³',
      sigFigs: 2
    },
    examTrapInsight: 'Exam-Style Insight & Trap: Even though the digital balance gave 4 highly accurate figures (24.23 g), the final density is severely bottlenecked by the crude volume measurement (6.4 cm³). Reporting 3.786 g/cm³ is scientifically dishonest because it claims precision that the graduated cylinder could never support.'
  },

  // ── Example 4 (Visible)
  {
    id: 'sf-ex-4',
    number: 4,
    title: 'Perimeter vs. Area of a Thin Metal Sheet (Addition vs. Multiplication)',
    category: 'Combined Arithmetic',
    difficulty: 'IAT Standard',
    problemStatement: 'The length and breadth of a thin rectangular sheet are measured as l = 16.2 cm and b = 10.15 cm respectively. Find:\n(a) The perimeter of the sheet (P = 2(l + b))\n(b) The area of the sheet (A = l × b)\nto the correct number of significant figures.',
    givenData: [
      { label: 'Length (l)', value: '16.2 cm', sfOrDp: '3 SF, 1 Decimal Place' },
      { label: 'Breadth (b)', value: '10.15 cm', sfOrDp: '4 SF, 2 Decimal Places' },
      { label: 'Constant 2', value: '2', sfOrDp: 'Exact integer constant (∞ SF)' }
    ],
    governingRule: 'Addition is governed by least decimal places (1 DP). Multiplication is governed by least significant figures (3 SF). The factor 2 is exact and does not restrict precision.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Perimeter: Addition Step (l + b)',
        detail: 'First add l + b. Length l has 1 decimal place; breadth b has 2 decimal places. The sum is governed by least decimal places (1 DP):',
        mathExpression: 'l + b = 16.2 \\text{ cm} + 10.15 \\text{ cm} = 26.35 \\text{ cm}'
      },
      {
        stepNumber: 2,
        title: 'Calculate Perimeter: Multiply by Exact Factor 2',
        detail: 'The factor 2 is an exact mathematical count (2.000... with ∞ SF). Perimeter P = 2 × 26.35 cm = 52.70 cm. Since the addition was limited to 1 decimal place (tenths of a cm), the perimeter must be rounded to 1 decimal place (tenths):',
        mathExpression: 'P = 2(l + b) = 52.70 \\text{ cm} \\xrightarrow{\\text{round to 1 DP}} 52.7 \\text{ cm} \\quad (3 \\text{ SF})'
      },
      {
        stepNumber: 3,
        title: 'Calculate Area: Multiplication Step (l × b)',
        detail: 'Area A = l × b. Here length has 3 SF and breadth has 4 SF. The product is governed by the least number of significant figures (3 SF):',
        mathExpression: 'A = 16.2 \\times 10.15 = 164.43 \\text{ cm}^2'
      },
      {
        stepNumber: 4,
        title: 'Round Area to 3 Significant Figures',
        detail: 'Retain the first 3 digits: 164. The 4th digit is 4 (< 5). Therefore, 4 is dropped and 164 remains unchanged:',
        mathExpression: 'A = 164.43 \\xrightarrow{4 < 5} 164 \\text{ cm}^2 \\quad (3 \\text{ SF})'
      }
    ],
    finalAnswer: {
      value: 'Perimeter = 52.7 cm (3 SF); Area = 164 cm² (3 SF)',
      sigFigs: 3
    },
    examTrapInsight: 'Exam-Style Insight & Trap: Notice how Perimeter has 1 decimal place (52.7 cm) because of the addition rule, while Area has 0 decimal places (164 cm²) because of the multiplication rule (3 SF). Never blindly apply the 3-SF rule to perimeter!'
  },

  // ── Example 5 (Expandable)
  {
    id: 'sf-ex-5',
    number: 5,
    title: 'Multi-Step Calculation with Mixed Operations and Guard Digits',
    category: 'Multi-Step Strategy',
    difficulty: 'IAT Standard',
    problemStatement: 'Evaluate the expression X = [(2.54 + 0.123) × 4.60] / 1.250 to the correct number of significant figures.',
    givenData: [
      { label: 'Term 1', value: '2.54', sfOrDp: '3 SF, 2 Decimal Places' },
      { label: 'Term 2', value: '0.123', sfOrDp: '3 SF, 3 Decimal Places' },
      { label: 'Factor 3', value: '4.60', sfOrDp: '3 SF, 2 Decimal Places' },
      { label: 'Divisor 4', value: '1.250', sfOrDp: '4 SF, 3 Decimal Places' }
    ],
    governingRule: 'Evaluate step-by-step: determine the sig figs of intermediate operations, retain guard digits during execution, and round off at the very end to the governing precision.',
    steps: [
      {
        stepNumber: 1,
        title: 'Perform Addition Inside Parentheses',
        detail: '2.54 (2 DP) + 0.123 (3 DP) = 2.663. Under addition rules, this sum is justified to 2 decimal places (2.66, which is 3 SF). We KEEP the guard digit 3 for subsequent steps:',
        mathExpression: '(2.54 + 0.123) = 2.663 \\quad [\\text{valid to 2 DP } \\implies 3 \\text{ SF}]'
      },
      {
        stepNumber: 2,
        title: 'Identify Overall Limiting Significant Figures',
        detail: 'Now the operation is purely multiplication and division: [2.663 (3 SF)] × [4.60 (3 SF)] / [1.250 (4 SF)]. The minimum number of significant figures is min(3, 3, 4) = 3 SF.',
        mathExpression: '\\text{Governing Precision} = 3 \\text{ SF}'
      },
      {
        stepNumber: 3,
        title: 'Calculate with Guard Digits & Final Rounding',
        detail: 'Substitute unrounded values into calculator: X = (2.663 × 4.60) / 1.250 = 12.2498 / 1.250 = 9.79984. Round to 3 SF: the 4th digit is 9 (> 5), so 9.79 rounds up to 9.80.',
        mathExpression: 'X = 9.79984... \\xrightarrow{\\text{round to 3 SF}} 9.80'
      }
    ],
    finalAnswer: {
      value: '9.80',
      sigFigs: 3
    },
    examTrapInsight: 'Important Exam Trap: Notice the trailing zero in 9.80! Writing "9.8" would only convey 2 significant figures and lose marks. The 3rd digit is zero and is significant.'
  },

  // ── Example 6 (Expandable)
  {
    id: 'sf-ex-6',
    number: 6,
    title: 'Volume and Surface Area of a Solid Sphere',
    category: 'Formula Geometry',
    difficulty: 'Medium',
    problemStatement: 'The radius of a metal sphere is measured as r = 2.14 cm. Taking π = 3.14159, calculate:\n(a) Surface area S = 4πr²\n(b) Volume V = (4/3)πr³\nto the appropriate number of significant figures.',
    givenData: [
      { label: 'Radius (r)', value: '2.14 cm', sfOrDp: '3 Significant Figures' },
      { label: 'Constants (4, 3, π)', value: '4, 3 are exact; π to 6 SF', sfOrDp: 'Do not limit precision' }
    ],
    governingRule: 'Power operations preserve the significant figures of the base quantity (r has 3 SF). The integers 4 and 3 are exact mathematical factors with infinite significant figures (∞ SF).',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Surface Area S = 4πr²',
        detail: 'r = 2.14 cm (3 SF). r² = 4.5796 cm² (3 SF). Multiply by 4π: S = 4 × 3.14159 × 4.5796 = 57.5484 cm².',
        mathExpression: 'S = 4\\pi (2.14)^2 = 57.5484 \\text{ cm}^2'
      },
      {
        stepNumber: 2,
        title: 'Round Surface Area to 3 SF',
        detail: 'Retain 3 digits: 57.5. The 4th digit is 4 (< 5). Therefore, 4 is dropped and 57.5 remains unchanged:',
        mathExpression: 'S \\approx 57.5 \\text{ cm}^2 \\quad (3 \\text{ SF})'
      },
      {
        stepNumber: 3,
        title: 'Calculate Volume V = (4/3)πr³',
        detail: 'r³ = (2.14)³ = 9.800344 cm³. V = (4/3) × 3.14159265 × 9.800344 = 41.0516 cm³.',
        mathExpression: 'V = \\frac{4}{3}\\pi (2.14)^3 \\approx 41.0516 \\text{ cm}^3'
      },
      {
        stepNumber: 4,
        title: 'Round Volume to 3 SF',
        detail: 'Retain 3 digits: 41.0. The 4th digit is 5, followed by 16 (non-zero). Rule 3 applies: round up to 41.1 cm³.',
        mathExpression: 'V = 41.0516... \\xrightarrow{516 > 500} 41.1 \\text{ cm}^3 \\quad (3 \\text{ SF})'
      }
    ],
    finalAnswer: {
      value: 'S = 57.5 cm²,  V = 41.1 cm³',
      sigFigs: 3
    },
    examTrapInsight: 'Important Learning Insight: In V = (4/3)πr³, the fractional factor 4/3 and π do NOT limit precision because 4 and 3 are exact definition counts (∞ SF). Precision is governed solely by the measured radius r (3 SF).'
  },

  // ── Example 7 (Expandable)
  {
    id: 'sf-ex-7',
    number: 7,
    title: 'Ohm’s Law Resistance from Potential Difference and Current',
    category: 'Physics Application',
    difficulty: 'Easy',
    problemStatement: 'The potential difference across a resistor is V = (100.0 ± 0.5) V and the current flowing through it is I = (2.0 ± 0.1) A. Find the value of resistance R to the correct significant figures.',
    givenData: [
      { label: 'Voltage (V)', value: '100.0 V', sfOrDp: '4 Significant Figures' },
      { label: 'Current (I)', value: '2.0 A', sfOrDp: '2 Significant Figures' }
    ],
    governingRule: 'By Ohm’s Law R = V / I. The quotient is limited by current I, which has only 2 significant figures.',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Nominal Value of R',
        detail: 'R = V / I = 100.0 / 2.0 = 50 Ω.',
        mathExpression: 'R = \\frac{100.0 \\text{ V}}{2.0 \\text{ A}} = 50 \\ \\Omega'
      },
      {
        stepNumber: 2,
        title: 'Express to 2 Significant Figures Without Ambiguity',
        detail: 'Writing "50 Ω" is ambiguous because trailing zero in an integer may be construed as 1 SF. To unambiguously express 2 significant figures, we write 50. Ω or 5.0 × 10¹ Ω.',
        mathExpression: 'R = 50. \\ \\Omega \\quad \\text{or} \\quad 5.0 \\times 10^1 \\ \\Omega'
      }
    ],
    finalAnswer: {
      value: '5.0 × 10¹ Ω (or 50. Ω)',
      sigFigs: 2
    },
    examTrapInsight: 'Exam-Style Insight & Trap: IISER IAT often gives options: (A) 50 Ω, (B) 50.0 Ω, (C) 5.0 × 10¹ Ω, (D) 0.05 kΩ. Option (C) is the most scientifically unambiguous representation of 2 SF!'
  },

  // ── Example 8 (Expandable)
  {
    id: 'sf-ex-8',
    number: 8,
    title: 'Relative Uncertainty vs. Number of Significant Figures',
    category: 'Uncertainty Relation',
    difficulty: 'Medium',
    problemStatement: 'Two students measure lengths using different instruments: Student A reports L₁ = 1.0 m, and Student B reports L₂ = 9.9 m. Both numbers have 2 significant figures. Calculate the relative uncertainty in both measurements assuming an instrument least count uncertainty of ± 0.1 m.',
    givenData: [
      { label: 'Student A (L₁)', value: '1.0 ± 0.1 m', sfOrDp: '2 SF, ΔL = 0.1 m' },
      { label: 'Student B (L₂)', value: '9.9 ± 0.1 m', sfOrDp: '2 SF, ΔL = 0.1 m' }
    ],
    governingRule: 'Relative Uncertainty = (Absolute Uncertainty) / (Measured Value). Two values with identical significant figures can have drastically different relative uncertainties depending on the leading digit!',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Relative Uncertainty for Student A',
        detail: 'Fractional uncertainty = 0.1 / 1.0 = 0.10 = 10%.',
        mathExpression: '\\frac{\\Delta L_1}{L_1} = \\frac{0.1}{1.0} = 10\\%'
      },
      {
        stepNumber: 2,
        title: 'Compute Relative Uncertainty for Student B',
        detail: 'Fractional uncertainty = 0.1 / 9.9 = 0.0101 ≈ 1.0%.',
        mathExpression: '\\frac{\\Delta L_2}{L_2} = \\frac{0.1}{9.9} \\approx 1.0\\%'
      }
    ],
    finalAnswer: {
      value: 'Student A has 10% relative uncertainty; Student B has only 1.0% relative uncertainty.',
      sigFigs: 2
    },
    examTrapInsight: 'Exam-Style Insight & Trap: This reveals a profound truth in physics: "Significant figures are a crude step-function approximation of uncertainty." A measurement beginning with digit 1 (like 1.0) has roughly 10× higher percentage uncertainty than a measurement beginning with 9 (like 9.9), even though both have 2 SF!'
  },

  // ── Example 9 (Expandable)
  {
    id: 'sf-ex-9',
    number: 9,
    title: 'Preserving Measurement Precision During Unit Conversion',
    category: 'Unit Conversion',
    difficulty: 'Medium',
    problemStatement: 'A measured length is reported as L = 2.408 m. Convert this measurement into:\n(a) Centimeters (cm)\n(b) Millimeters (mm)\n(c) Kilometers (km)\nwithout altering the reported precision or significant figures.',
    givenData: [
      { label: 'Original Value', value: '2.408 m', sfOrDp: '4 Significant Figures' }
    ],
    governingRule: 'Fundamental Principle: The number of significant figures does not change when units are converted. Always use scientific notation if trailing zeros would otherwise introduce ambiguity.',
    steps: [
      {
        stepNumber: 1,
        title: 'Convert to Centimeters (1 m = 10² cm)',
        detail: 'Multiply by 100: L = 2.408 × 10² cm = 240.8 cm. All 4 digits are non-zero/trapped and significant (4 SF).',
        mathExpression: 'L = 240.8 \\text{ cm} \\quad (4 \\text{ SF})'
      },
      {
        stepNumber: 2,
        title: 'Convert to Millimeters (1 m = 10³ mm)',
        detail: 'Multiply by 1000: 2408 mm. All 4 digits are significant (4 SF).',
        mathExpression: 'L = 2408 \\text{ mm} \\quad (4 \\text{ SF})'
      },
      {
        stepNumber: 3,
        title: 'Convert to Kilometers (1 m = 10⁻³ km)',
        detail: 'Writing 0.002408 km has 4 SF (leading zeros are non-significant). In scientific notation: 2.408 × 10⁻³ km.',
        mathExpression: 'L = 2.408 \\times 10^{-3} \\text{ km} \\quad (4 \\text{ SF})'
      }
    ],
    finalAnswer: {
      value: '240.8 cm (4 SF) = 2408 mm (4 SF) = 2.408 × 10⁻³ km (4 SF)',
      sigFigs: 4
    },
    examTrapInsight: 'Important Learning Insight: Note that while 230 cm is numerically equal to 2.30 m, 230 cm has ambiguous trailing zeros (conventionally 2 SF). Writing 2.30 × 10² cm unambiguously communicates the full 3 significant figures of the original 2.30 m measurement.'
  },

  // ── Example 10 (Expandable)
  {
    id: 'sf-ex-10',
    number: 10,
    title: 'Subtractive Cancellation: Subtraction of Two Nearly Equal Quantities',
    category: 'Advanced Conceptual',
    difficulty: 'Hard',
    problemStatement: 'In an analytical laboratory procedure, the initial mass of a crucible with sample is m₁ = 25.438 g. After heating, the mass is m₂ = 25.421 g. Calculate the mass of volatile substance lost (Δm = m₁ - m₂) and determine the number of significant figures in the result.',
    givenData: [
      { label: 'Initial Mass (m₁)', value: '25.438 g', sfOrDp: '5 SF, 3 Decimal Places' },
      { label: 'Final Mass (m₂)', value: '25.421 g', sfOrDp: '5 SF, 3 Decimal Places' }
    ],
    governingRule: 'Addition/Subtraction Rule: The result retains 3 decimal places. However, subtracting two nearly equal numbers cancels out the leading certain digits (Subtractive Cancellation).',
    steps: [
      {
        stepNumber: 1,
        title: 'Perform Subtraction',
        detail: 'Δm = 25.438 g - 25.421 g = 0.017 g.',
        mathExpression: '\\Delta m = 25.438 - 25.421 = 0.017 \\text{ g}'
      },
      {
        stepNumber: 2,
        title: 'Count Significant Figures in the Result',
        detail: 'In 0.017 g, the leading zeros (0.0) are scale placeholders. Only digits 1 and 7 are significant.',
        mathExpression: '0.017 \\text{ g} \\implies 2 \\text{ Significant Figures}'
      }
    ],
    finalAnswer: {
      value: '0.017 g (or 1.7 × 10⁻² g)',
      unit: 'g',
      sigFigs: 2,
      decimalPlaces: 3
    },
    examTrapInsight: 'Important Learning Insight: Both original measurements possessed 5 significant figures of high precision. Yet, their difference contains only 2 significant figures. Subtraction of two close values inherently loses relative precision, which is why experimentalists avoid measuring tiny differences between large numbers.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 5. TEN ORIGINAL CONCEPT CHECK MCQs (IISER IAT Pattern)
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_MCQS: SigFigMCQ[] = [
  {
    id: 'sf-mcq-1',
    questionNumber: 1,
    topicTag: 'Counting Rules',
    difficulty: 'Foundation',
    question: 'How many significant figures are present in the measured value 0.0050800 m?',
    options: ['3', '5', '7', '8'],
    correctIndex: 1,
    explanation: {
      coreConcept: 'Leading zeros are never significant; interior and trailing zeros with a decimal point are significant.',
      stepByStep: 'The leading zeros (0.00) locate the decimal scale and are non-significant. Digit 5 is non-zero (1). The interior zero between 5 and 8 is significant (2). Digit 8 is non-zero (3). The two trailing zeros following 8 are significant because of the explicit decimal point (4, 5). Total = 5 SF.',
      distractorAnalysis: [
        { option: '3', explanation: 'Trap: Only counting 5, 0, 8 and ignoring the trailing zeros.' },
        { option: '7', explanation: 'Trap: Counting leading zeros after the decimal point (0050800).' },
        { option: '8', explanation: 'Trap: Counting all digits including the leading zero before the decimal point.' }
      ]
    }
  },
  {
    id: 'sf-mcq-2',
    questionNumber: 2,
    topicTag: 'NCERT Rounding Rules',
    difficulty: 'Moderate',
    question: 'Rounding off 4.8350 to three significant figures gives:',
    options: ['4.83', '4.84', '4.835', '4.80'],
    correctIndex: 1,
    explanation: {
      coreConcept: 'NCERT Round-Half-to-Even: If dropped digit is 5 followed by zeros, odd preceding digits round UP to become even.',
      stepByStep: 'The first three digits are 4.83. The dropped digit is 5, followed strictly by 0. The preceding digit is 3, which is ODD. By the NCERT tie-breaking rule, an odd preceding digit is increased by 1 to make it even: 3 becomes 4. Hence, 4.84.',
      distractorAnalysis: [
        { option: '4.83', explanation: 'Trap: Assuming tie-breaking leaves all digits unchanged.' },
        { option: '4.835', explanation: 'Trap: Fails to round to three significant figures (this has 4 SF).' },
        { option: '4.80', explanation: 'Trap: Gross error dropping valid significant digits.' }
      ]
    }
  },
  {
    id: 'sf-mcq-3',
    questionNumber: 3,
    topicTag: 'NCERT Rounding Rules',
    difficulty: 'Moderate',
    question: 'Rounding off 4.8450 to three significant figures gives:',
    options: ['4.85', '4.84', '4.80', '4.845'],
    correctIndex: 1,
    explanation: {
      coreConcept: 'NCERT Round-Half-to-Even: If dropped digit is 5 followed by zeros, even preceding digits remain UNCHANGED.',
      stepByStep: 'The first three digits are 4.84. The dropped digit is 5, followed strictly by 0. The preceding digit is 4, which is EVEN. By the NCERT rule, an even preceding digit is left unchanged. Hence, 4.84.',
      distractorAnalysis: [
        { option: '4.85', explanation: 'Trap: Grade school "always round 5 up" rule. In NCERT scientific rounding, 4.8450 rounds to 4.84.' },
        { option: '4.80', explanation: 'Trap: Prematurely truncating digits.' },
        { option: '4.845', explanation: 'Trap: Retains 4 significant figures instead of 3.' }
      ]
    }
  },
  {
    id: 'sf-mcq-4',
    questionNumber: 4,
    topicTag: 'Addition & Subtraction',
    difficulty: 'Moderate',
    question: 'Add the measurements: 18.425 cm + 7.2 cm + 0.33 cm. According to significant figures rules, the reported sum should be:',
    options: ['25.955 cm', '26.0 cm', '25.95 cm', '26 cm'],
    correctIndex: 1,
    explanation: {
      coreConcept: 'In addition and subtraction, the result is limited to the least number of decimal places.',
      stepByStep: 'The terms have: 18.425 (3 DP), 7.2 (1 DP), 0.33 (2 DP). The least number of decimal places is 1 DP (from 7.2). Raw sum = 18.425 + 7.2 + 0.33 = 25.955 cm. Rounding to 1 decimal place: dropped digit is 5 followed by 5 (strictly > 50), so the preceding digit 9 increases by 1 to 10 (carrying over 1 to 25): 26.0 cm.',
      distractorAnalysis: [
        { option: '25.955 cm', explanation: 'Trap: Direct calculator readout without scientific rounding.' },
        { option: '25.95 cm', explanation: 'Trap: Rounding to 2 decimal places instead of 1.' },
        { option: '26 cm', explanation: 'Trap: Forgetting the explicit ".0" to indicate resolution to tenths of a cm.' }
      ]
    }
  },
  {
    id: 'sf-mcq-5',
    questionNumber: 5,
    topicTag: 'Multiplication & Division',
    difficulty: 'Moderate',
    question: 'Evaluate the product: 3.8 × 0.125 × 1.450. The answer to the correct number of significant figures is:',
    options: ['0.68875', '0.689', '0.69', '0.7'],
    correctIndex: 2,
    explanation: {
      coreConcept: 'In multiplication, the result must retain as many significant figures as the least precise factor.',
      stepByStep: 'Significant figures of operands: 3.8 has 2 SF; 0.125 has 3 SF; 1.450 has 4 SF. The minimum is 2 SF (from 3.8). Raw product = 3.8 × 0.125 × 1.450 = 0.68875. Retaining 2 SF: first two digits are 6 and 8. The next digit is 8 (> 5), so 8 increases to 9: 0.69.',
      distractorAnalysis: [
        { option: '0.68875', explanation: 'Trap: Unrounded full calculator output.' },
        { option: '0.689', explanation: 'Trap: Rounding to 3 SF instead of 2 SF.' },
        { option: '0.7', explanation: 'Trap: Over-rounding to 1 SF.' }
      ]
    }
  },
  {
    id: 'sf-mcq-6',
    questionNumber: 6,
    topicTag: 'Ambiguity & Scientific Notation',
    difficulty: 'Foundation',
    question: 'A student records a distance as 4500 m. Which of the following expressions unambiguously conveys that this measurement has exactly THREE significant figures?',
    options: ['4500 m', '4500. m', '4.50 × 10³ m', '4.5 × 10³ m'],
    correctIndex: 2,
    explanation: {
      coreConcept: 'Scientific notation a × 10ⁿ displays all significant digits in the mantissa a with zero ambiguity.',
      stepByStep: 'In 4.50 × 10³ m, the mantissa is 4.50, which has an explicit non-zero 4, non-zero 5, and trailing zero after decimal (3 SF). (A) 4500 m is ambiguous (conventionally 2 SF). (B) 4500. m has 4 SF due to the decimal. (D) 4.5 × 10³ m has 2 SF.',
      distractorAnalysis: [
        { option: '4500 m', explanation: 'Ambiguous; standard NCERT convention takes this as 2 SF.' },
        { option: '4500. m', explanation: 'The trailing decimal point indicates 4 significant figures.' },
        { option: '4.5 × 10³ m', explanation: 'Has only 2 significant figures.' }
      ]
    }
  },
  {
    id: 'sf-mcq-7',
    questionNumber: 7,
    topicTag: 'Exact Numbers & Constants',
    difficulty: 'IAT Standard',
    question: 'A uniform copper wire of measured length 14.28 cm is divided into exactly 4 equal parts. What is the length of each piece expressed to the proper number of significant figures?',
    options: ['3.570 cm', '3.57 cm', '3.6 cm', '4 cm'],
    correctIndex: 0,
    explanation: {
      coreConcept: 'The number 4 is an exact counting integer with infinite significant figures (4.000...); it does not restrict the calculation.',
      stepByStep: 'Length L = 14.28 cm has 4 significant figures. The divisor 4 is an exact count (not an experimental measurement), so it has ∞ SF. Therefore, the result must preserve all 4 significant figures of L: 14.28 / 4 = 3.570 cm.',
      distractorAnalysis: [
        { option: '3.57 cm', explanation: 'Trap: Dropping the trailing zero, reducing precision to 3 SF.' },
        { option: '3.6 cm', explanation: 'Trap: Mistakenly believing 4 has 1 SF, so dividing restricts the answer to 1 or 2 SF.' },
        { option: '4 cm', explanation: 'Trap: Extreme rounding based on divisor having 1 digit.' }
      ]
    }
  },
  {
    id: 'sf-mcq-8',
    questionNumber: 8,
    topicTag: 'Physics Density Problem',
    difficulty: 'Moderate',
    question: 'A solid sphere has mass m = (5.24 ± 0.01) g and volume V = (1.2 ± 0.1) cm³. Its density reported to the correct number of significant figures is:',
    options: ['4.3667 g/cm³', '4.37 g/cm³', '4.4 g/cm³', '4 g/cm³'],
    correctIndex: 2,
    explanation: {
      coreConcept: 'In division ρ = m/V, the result is restricted to the least number of significant figures in the operands.',
      stepByStep: 'Mass m = 5.24 g has 3 SF. Volume V = 1.2 cm³ has 2 SF. The governing precision is min(3, 2) = 2 SF. Compute ρ = 5.24 / 1.2 = 4.36666... g/cm³. Rounding to 2 SF: the first two digits are 4.3; the 3rd digit is 6 (> 5), which rounds 3 up to 4: 4.4 g/cm³.',
      distractorAnalysis: [
        { option: '4.3667 g/cm³', explanation: 'Trap: Calculator output with 5 digits.' },
        { option: '4.37 g/cm³', explanation: 'Trap: Rounded to 3 SF (based on mass) instead of 2 SF (based on volume).' },
        { option: '4 g/cm³', explanation: 'Trap: Truncated to an integer (1 SF).' }
      ]
    }
  },
  {
    id: 'sf-mcq-9',
    questionNumber: 9,
    topicTag: 'Catastrophic Cancellation',
    difficulty: 'IAT Standard',
    question: 'Two lengths are measured as x = 12.000 cm and y = 11.996 cm. The difference (x - y) has how many significant figures?',
    options: ['5', '4', '3', '1'],
    correctIndex: 3,
    explanation: {
      coreConcept: 'Subtraction preserves decimal places, but subtraction of nearly equal numbers drastically reduces significant figures (catastrophic cancellation).',
      stepByStep: 'Both x and y have 3 decimal places (and 5 SF each). Difference = 12.000 - 11.996 = 0.004 cm. The result correctly retains 3 decimal places. However, in 0.004 cm, the leading zeros are non-significant; only the single digit 4 is significant. Total = 1 SF!',
      distractorAnalysis: [
        { option: '5', explanation: 'Trap: Believing that because inputs have 5 SF, the difference must have 5 SF.' },
        { option: '4', explanation: 'Trap: Arbitrary guess.' },
        { option: '3', explanation: 'Trap: Confusing decimal places (3 DP) with significant figures (1 SF).' }
      ]
    }
  },
  {
    id: 'sf-mcq-10',
    questionNumber: 10,
    topicTag: 'Order of Magnitude',
    difficulty: 'Moderate',
    question: 'According to NCERT physics conventions, the order of magnitude of the quantity 7.8 × 10⁻⁴ kg is:',
    options: ['10⁻⁴ kg', '10⁻³ kg', '10⁻⁵ kg', '7.8 kg'],
    correctIndex: 1,
    explanation: {
      coreConcept: 'In NCERT physics, if the mantissa a in a × 10ⁿ is > 5 (or > √10 ≈ 3.16 in higher physics), the order of magnitude rounds up to 10ⁿ⁺¹.',
      stepByStep: 'Here, the mantissa is 7.8. Since 7.8 > 5, 7.8 is rounded to 10¹ = 10. Therefore, 7.8 × 10⁻⁴ ≈ 10¹ × 10⁻⁴ = 10⁻³ kg.',
      distractorAnalysis: [
        { option: '10⁻⁴ kg', explanation: 'Trap: Simply taking the existing exponent without checking if mantissa exceeds 5.' },
        { option: '10⁻⁵ kg', explanation: 'Trap: Subtracting 1 instead of adding 1.' },
        { option: '7.8 kg', explanation: 'Trap: Meaningless option discarding the exponent.' }
      ]
    }
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 6. FINAL REVISION SHEET SUMMARY DATA
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_REVISION_SUMMARY = {
  title: 'Significant Figures — What You Must Remember',
  subtitle: 'The Complete Essential Reference for IISER IAT Physics',
  sections: [
    {
      heading: '1. The 6 NCERT Counting Rules',
      points: [
        'Non-Zero Digits: All non-zero digits are ALWAYS significant (e.g. 287.5 m → 4 SF).',
        'Interior Zeros: Zeros between two non-zero digits are ALWAYS significant (e.g. 2005 kg → 4 SF, 4.008 s → 4 SF).',
        'Leading Zeros: Zeros to the left of the first non-zero digit are NEVER significant (e.g. 0.0025 m → 2 SF).',
        'Trailing Zeros with Decimal: Zeros at the end of a number with an explicit decimal point ARE significant (e.g. 4.500 cm → 4 SF, 0.0200 s → 3 SF).',
        'Trailing Zeros without Decimal: Zeros at the end of an integer without a decimal point are ambiguous placeholders (e.g. 4700 m → 2 SF by conventional NCERT standard; use scientific notation!).',
        'Exact Numbers & Constants: Pure counting integers and theoretical factors have INFINITE significant figures (∞ SF, e.g. 2 in 2πr, c = 299,792,458 m/s).'
      ]
    },
    {
      heading: '2. Scientific Notation & Ambiguity',
      points: [
        'Canonical Form: N = a × 10ᵇ, where 1 ≤ a < 10 (mantissa) and b is an integer exponent.',
        'Eliminating Ambiguity: Write 4700 m as 4.7 × 10³ m (2 SF), 4.70 × 10³ m (3 SF), or 4.700 × 10³ m (4 SF).',
        'Preserving Precision: 2.30 m has 3 SF; in centimeters, write 2.30 × 10² cm (3 SF), because 230 cm introduces trailing zero ambiguity.',
        'Order of Magnitude: If a ≤ 5, order is 10ᵇ; if a > 5, order is 10ᵇ⁺¹ (e.g. 7.8 × 10⁻⁴ kg has order of magnitude 10⁻³ kg).'
      ]
    },
    {
      heading: '3. Rounding: NCERT Round-Half-to-Even',
      points: [
        'Dropped digit < 5: Preceding digit remains unchanged (3.743 → 3.74).',
        'Dropped digit > 5: Preceding digit increases by 1 (3.747 → 3.75).',
        'Dropped digit = 5 followed by non-zero: Preceding digit increases by 1 (3.7451 → 3.75).',
        'Dropped digit = 5 followed only by zeros: If preceding is EVEN, leave unchanged (3.7450 → 3.74); if ODD, round up to make it even (3.7350 → 3.74).'
      ]
    },
    {
      heading: '4. Arithmetic Operations: The Golden Distinction',
      points: [
        'Addition & Subtraction: Governed by LEAST NUMBER OF DECIMAL PLACES (absolute resolution). E.g. 18.425 + 7.2 = 25.625 → 25.6 (1 DP).',
        'Multiplication & Division: Governed by LEAST NUMBER OF SIGNIFICANT FIGURES (relative precision). E.g. 4.2 × 3.1415 = 13.1943 → 13 (2 SF).',
        'Guard Digits Rule: Retain at least 1–2 extra guard digits during intermediate calculation steps; round ONLY at the very final reported answer.'
      ]
    },
    {
      heading: '5. Key Conceptual Distinctions & Mistakes to Avoid',
      points: [
        'Subtractive Cancellation: Subtracting two nearly equal 5-SF numbers can result in 1 SF (12.000 - 11.996 = 0.004 → 1 SF). Relative precision plummets!',
        'Powers of 10: In a × 10ᵇ, significant figures belong solely to the mantissa a. The exponent 10ᵇ has 0 contribution to significant digits.',
        'Precision vs. Accuracy: High precision (many decimal places / small least count) does not guarantee accuracy if systematic zero errors are present.'
      ]
    }
  ],
  rapidTable: [
    { operation: 'Counting: 0.004050 m', rule: 'Leading zeros ignored, trapped & trailing count', result: '4 SF (4, 0, 5, 0)' },
    { operation: 'Counting: 4.50 × 10³ m', rule: 'Disregard 10ⁿ, count mantissa 4.50', result: '3 SF (4, 5, 0)' },
    { operation: 'Rounding: 2.7450 (to 3 SF)', rule: 'Dropped 5 followed by 0; preceding 4 is even', result: '2.74 (unchanged)' },
    { operation: 'Rounding: 2.7350 (to 3 SF)', rule: 'Dropped 5 followed by 0; preceding 3 is odd', result: '2.74 (rounds up to even)' },
    { operation: 'Addition: 12.1 + 0.045', rule: 'Governed by least decimal places (1 DP from 12.1)', result: '12.1 (3 SF, 1 DP)' },
    { operation: 'Multiplication: 2.5 × 1.250', rule: 'Governed by least sig figs (2 SF from 2.5)', result: '3.1 (2 SF)' },
    { operation: 'Formula: V = (4/3)πr³ (r = 2.14 cm)', rule: '4/3 and π are exact/constants; governed by r (3 SF)', result: '41.1 cm³ (3 SF)' }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. ADVANCED DEEP DIVE DRAWER DATA
// ─────────────────────────────────────────────────────────────────────────────
export const SIG_FIG_DEEP_DIVE = {
  title: 'Go Deeper — Advanced Significant Figures & Metrology',
  subtitle: 'For curious minds and IISER research aspirations',
  topics: [
    {
      id: 'log-sig-figs',
      title: 'Logarithmic Quantities (pH, Decibels, pKa)',
      content: 'In logarithms, a number consists of a characteristic (the integer before the decimal) and a mantissa (the digits after the decimal). The characteristic merely reflects the exponent (power of 10). Therefore, ONLY digits in the mantissa (after the decimal point) are significant!\n\nExample: If [H⁺] = 3.5 × 10⁻⁵ M (2 SF), pH = -log(3.5 × 10⁻⁵) = 4.4559... Here, 4 is the characteristic (from 10⁻⁵). To report 2 significant figures, we write pH = 4.46 (exactly 2 digits after the decimal point!).'
    },
    {
      id: 'gum-uncertainty',
      title: 'Beyond Significant Figures: ISO / BIPM GUM Standard',
      content: 'While significant figures provide a convenient shorthand for introductory physics, professional experimental physics uses the ISO/BIPM Guide to the Expression of Uncertainty in Measurement (GUM). Instead of arbitrary rounding, measurements are written with explicit standard uncertainty: x = x_best ± u(x). According to standard metrology rules, the uncertainty u(x) is rounded to 1 or at most 2 significant digits, and the best estimate is rounded to the same decimal position.'
    },
    {
      id: 'catastrophic-cancellation-computing',
      title: 'Catastrophic Cancellation in Scientific Computing',
      content: 'When subtracting two floating-point numbers that are nearly identical in computer simulations, the significant bits cancel out, leaving numerical noise in the least significant bits. In computational astrophysics and quantum mechanics, equations are routinely rewritten (e.g. using Taylor expansions or trigonometric identities) specifically to eliminate catastrophic cancellation.'
    }
  ]
};
