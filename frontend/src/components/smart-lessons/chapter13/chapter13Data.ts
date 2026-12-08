export interface ConceptMeta {
  id: string;
  title: string;
  description: string;
  duration: string;
  isCore: boolean;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  description: string;
  category: string;
  variables: { symbol: string; meaning: string; unit?: string }[];
  conditions: string;
}

export interface PracticeQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Level';
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  formulaUsed?: string;
  examTip?: string;
}

export const CHAPTER_META = {
  id: 'phy_oscillations',
  chapterNumber: 13,
  title: 'Oscillations',
  tagline: 'Master periodic motions, simple harmonic motion, reference circle projections, kinematics, Hooke’s restoring force, energy conservation, and simple pendulums for IISER IAT 2027.',
  estimatedTime: '4.5 Hours',
  totalConcepts: 7,
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'periodic-oscillatory',
    title: 'Periodic & Oscillatory Motion',
    description: 'Time period, frequency, equilibrium, phase, and the fundamental distinctions between periodic, oscillatory, and vibratory motions.',
    duration: '35 mins',
    isCore: true,
  },
  {
    id: 'simple-harmonic-motion',
    title: 'Simple Harmonic Motion',
    description: 'SHM defining acceleration law, differential equation, sinusoidal displacement solutions, and initial phase conditions.',
    duration: '45 mins',
    isCore: true,
  },
  {
    id: 'shm-circular-motion',
    title: 'SHM & Circular Motion',
    description: 'Reference circle geometry, orthogonal diameter projections, velocity/acceleration projections, and phase-angle mapping.',
    duration: '40 mins',
    isCore: true,
  },
  {
    id: 'velocity-acceleration',
    title: 'Velocity & Acceleration in SHM',
    description: 'Differential kinematic relations, phase-quadrature leads, position-dependent speed ellipses, and maximum turning values.',
    duration: '40 mins',
    isCore: true,
  },
  {
    id: 'force-law-shm',
    title: 'Force Law & Spring Systems',
    description: 'Hooke’s linear restoring law, horizontal and vertical spring-mass dynamics, effective gravity shifts, and spring combinations.',
    duration: '45 mins',
    isCore: true,
  },
  {
    id: 'energy-in-shm',
    title: 'Energy in Simple Harmonic Motion',
    description: 'Continuous transformation between kinetic and potential energy, total energy conservation, and the 2ω energy frequency.',
    duration: '40 mins',
    isCore: true,
  },
  {
    id: 'simple-pendulum',
    title: 'The Simple Pendulum',
    description: 'Small-angle restoring torque, time period derivation, effective gravity in accelerating frames, and thermal clock drifts.',
    duration: '45 mins',
    isCore: true,
  },
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'period-freq',
    name: 'Time Period & Frequency',
    latex: 'T = \\frac{1}{f}, \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}',
    description: 'Fundamental relationship connecting period T, linear frequency f, and angular frequency ω.',
    category: 'Periodic Motion',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: 's' },
      { symbol: 'f', meaning: 'Linear frequency', unit: 'Hz' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
    ],
    conditions: 'Valid for all periodic motions.',
  },
  {
    id: 'shm-def',
    name: 'SHM Acceleration Defining Law',
    latex: 'a = -\\omega^2 x',
    description: 'Defining physical condition for simple harmonic motion: acceleration is directly proportional to displacement and directed toward equilibrium.',
    category: 'Simple Harmonic Motion',
    variables: [
      { symbol: 'a', meaning: 'Acceleration', unit: 'm/s²' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'x', meaning: 'Displacement from mean position', unit: 'm' },
    ],
    conditions: 'Requires linear restoring mechanism and stable equilibrium.',
  },
  {
    id: 'shm-diff-eq',
    name: 'SHM Differential Equation',
    latex: '\\frac{d^2 x}{dt^2} + \\omega^2 x = 0',
    description: 'Second-order linear ordinary differential equation governing an ideal undamped harmonic oscillator.',
    category: 'Simple Harmonic Motion',
    variables: [
      { symbol: 'x(t)', meaning: 'Instantaneous displacement', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' },
      { symbol: '\\omega', meaning: 'Natural angular frequency', unit: 'rad/s' },
    ],
    conditions: 'Undamped, non-driven linear oscillator.',
  },
  {
    id: 'shm-disp',
    name: 'Displacement Equation',
    latex: 'x(t) = A \\cos(\\omega t + \\phi)',
    description: 'General kinematic position as a function of time, where A is amplitude and φ is initial phase.',
    category: 'Simple Harmonic Motion',
    variables: [
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\phi', meaning: 'Initial phase constant', unit: 'rad' },
      { symbol: '\\omega t + \\phi', meaning: 'Instantaneous phase', unit: 'rad' },
    ],
    conditions: 'Cosine convention (x = +A at t = 0 when φ = 0).',
  },
  {
    id: 'shm-vel-time',
    name: 'Velocity vs Time',
    latex: 'v(t) = \\frac{dx}{dt} = -A\\omega \\sin(\\omega t + \\phi)',
    description: 'Instantaneous velocity obtained by differentiating displacement; leads displacement by π/2 radians (90°).',
    category: 'Velocity & Acceleration',
    variables: [
      { symbol: 'v(t)', meaning: 'Instantaneous velocity', unit: 'm/s' },
      { symbol: 'v_{\\max}', meaning: 'Maximum speed (at x = 0) = A\\omega', unit: 'm/s' },
    ],
    conditions: 'Ideal SHM.',
  },
  {
    id: 'shm-vel-pos',
    name: 'Velocity vs Position',
    latex: 'v(x) = \\pm \\omega \\sqrt{A^2 - x^2}',
    description: 'Speed as a function of displacement from mean position; forms an ellipse in phase-space.',
    category: 'Velocity & Acceleration',
    variables: [
      { symbol: 'x', meaning: 'Displacement', unit: 'm' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
    ],
    conditions: '|x| ≤ A.',
  },
  {
    id: 'shm-acc-pos',
    name: 'Acceleration vs Position',
    latex: 'a(x) = -\\omega^2 x, \\quad a_{\\max} = \\omega^2 A',
    description: 'Acceleration is directly proportional to negative displacement; maximum at extreme positions x = ±A.',
    category: 'Velocity & Acceleration',
    variables: [
      { symbol: 'a_{\\max}', meaning: 'Maximum acceleration', unit: 'm/s²' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
    ],
    conditions: 'Linear SHM.',
  },
  {
    id: 'hooke-law',
    name: 'Hooke’s Law & Force Constant',
    latex: 'F = -kx, \\quad k = m\\omega^2',
    description: 'Linear restoring force proportional to displacement and opposite in direction.',
    category: 'Force Law & Springs',
    variables: [
      { symbol: 'F', meaning: 'Restoring force', unit: 'N' },
      { symbol: 'k', meaning: 'Spring / stiffness constant', unit: 'N/m' },
    ],
    conditions: 'Within elastic limit, linear restoring regime.',
  },
  {
    id: 'spring-period',
    name: 'Spring-Mass Time Period',
    latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}, \\quad \\omega = \\sqrt{\\frac{k}{m}}',
    description: 'Time period of an ideal horizontal or vertical spring-mass oscillator.',
    category: 'Force Law & Springs',
    variables: [
      { symbol: 'm', meaning: 'Attached mass', unit: 'kg' },
      { symbol: 'k', meaning: 'Spring constant', unit: 'N/m' },
    ],
    conditions: 'Massless spring, no damping or friction.',
  },
  {
    id: 'energy-potential',
    name: 'Potential Energy in SHM',
    latex: 'U(x) = \\frac{1}{2}kx^2 = \\frac{1}{2}m\\omega^2 x^2',
    description: 'Elastic potential energy stored in the oscillator at displacement x; parabolic curve centered at equilibrium.',
    category: 'Energy in SHM',
    variables: [
      { symbol: 'U', meaning: 'Potential energy', unit: 'J' },
      { symbol: 'k', meaning: 'Spring constant', unit: 'N/m' },
    ],
    conditions: 'U = 0 chosen at x = 0.',
  },
  {
    id: 'energy-kinetic',
    name: 'Kinetic Energy in SHM',
    latex: 'K(x) = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\omega^2(A^2 - x^2)',
    description: 'Kinetic energy of the oscillating mass as a function of position; maximum at x = 0, zero at x = ±A.',
    category: 'Energy in SHM',
    variables: [
      { symbol: 'K', meaning: 'Kinetic energy', unit: 'J' },
      { symbol: 'm', meaning: 'Oscillating mass', unit: 'kg' },
    ],
    conditions: 'Ideal undamped oscillator.',
  },
  {
    id: 'energy-total',
    name: 'Total Mechanical Energy',
    latex: 'E = K + U = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2',
    description: 'Total mechanical energy of an undamped harmonic oscillator; independent of time and position.',
    category: 'Energy in SHM',
    variables: [
      { symbol: 'E', meaning: 'Total mechanical energy', unit: 'J' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
    ],
    conditions: 'Conservative system, no dissipative forces.',
  },
  {
    id: 'pendulum-period',
    name: 'Simple Pendulum Time Period',
    latex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}, \\quad \\omega = \\sqrt{\\frac{g}{L}}',
    description: 'Time period of a simple pendulum for small angular displacements; independent of bob mass and amplitude.',
    category: 'Simple Pendulum',
    variables: [
      { symbol: 'L', meaning: 'Length of pendulum', unit: 'm' },
      { symbol: 'g', meaning: 'Local gravitational acceleration', unit: 'm/s²' },
    ],
    conditions: 'Small-angle approximation sin θ ≈ θ (θ ≤ 10° or ~0.17 rad).',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    title: 'Periodic vs Oscillatory Motion',
    difficulty: 'Easy',
    question: 'Which of the following statements is strictly correct regarding the physical classification of motion?',
    options: [
      { id: 'A', text: 'Every periodic motion is necessarily oscillatory.' },
      { id: 'B', text: 'Every oscillatory motion is necessarily periodic, even in the presence of damping.' },
      { id: 'C', text: 'Every oscillatory motion has a restoring force directed toward a stable equilibrium position.' },
      { id: 'D', text: 'Uniform circular motion is both periodic and oscillatory.' },
    ],
    correctAnswer: 'C',
    explanation: 'By definition, oscillatory motion requires a restoring force or torque that acts toward a stable equilibrium position (mean position). Uniform circular motion is periodic but not oscillatory because it does not move to-and-fro about an equilibrium point. Damped oscillations are oscillatory but not strictly periodic because their amplitude decays.',
    formulaUsed: 'F = -kx',
    examTip: 'Remember: All ideal oscillatory motions are periodic, but not all periodic motions are oscillatory (e.g. planetary revolution, clock hands).',
  },
  {
    id: 'q2',
    title: 'Displacement and Amplitude from Initial Conditions',
    difficulty: 'Medium',
    question: 'A particle executes SHM of angular frequency ω = 10 rad/s. At t = 0, its displacement is x₀ = 3 cm and its velocity is v₀ = -40 cm/s. The amplitude A and initial phase φ (in x(t) = A cos(ωt + φ)) are:',
    options: [
      { id: 'A', text: 'A = 5 cm, φ = tan⁻¹(4/3)' },
      { id: 'B', text: 'A = 5 cm, φ = tan⁻¹(4/3) with φ in first quadrant' },
      { id: 'C', text: 'A = 7 cm, φ = 0' },
      { id: 'D', text: 'A = 5 cm, φ = tan⁻¹(4/3) in first quadrant since x > 0 and v < 0' },
    ],
    correctAnswer: 'B',
    explanation: 'For x(t) = A cos(ωt + φ):\nAt t = 0: x(0) = A cos φ = 3 cm\nv(0) = -Aω sin φ = -40 cm/s\nDividing: (v(0)/ω) = -A sin φ = -40/10 = -4 cm => A sin φ = 4 cm.\nSquaring and adding:\nA² = (A cos φ)² + (A sin φ)² = 3² + 4² = 25 => A = 5 cm.\nAlso tan φ = (A sin φ)/(A cos φ) = 4/3. Since cos φ > 0 and sin φ > 0, φ is in the first quadrant: φ = tan⁻¹(4/3) ≈ 53.1° (0.927 rad).',
    formulaUsed: 'A = \\sqrt{x_0^2 + (v_0/\\omega)^2}, \\quad \\tan\\phi = -\\frac{v_0}{\\omega x_0}',
    examTip: 'Always verify the signs of both sin φ and cos φ independently to place φ into the correct trigonometric quadrant.',
  },
  {
    id: 'q3',
    title: 'Time Taken from Mean to Half Amplitude',
    difficulty: 'Medium',
    question: 'A particle starts from the mean position x = 0 at t = 0 and moves in the positive x-direction executing SHM of period T. The time taken to travel from x = 0 to x = A/2 is t₁, and from x = A/2 to x = A is t₂. The ratio t₁ / t₂ is:',
    options: [
      { id: 'A', text: '1 : 1' },
      { id: 'B', text: '1 : 2' },
      { id: 'C', text: '1 : √3' },
      { id: 'D', text: '2 : 1' },
    ],
    correctAnswer: 'B',
    explanation: 'Using the reference circle or sine equation x(t) = A sin(ωt):\n1) At x = A/2: A sin(ωt₁) = A/2 => sin(ωt₁) = 1/2 => ωt₁ = π/6 => t₁ = (π/6) / (2π/T) = T/12.\n2) At x = A: A sin(ωt) = A => ωt = π/2 => t = T/4.\nTherefore, the time from A/2 to A is t₂ = T/4 - T/12 = 2T/12 = T/6.\nRatio t₁ / t₂ = (T/12) / (T/6) = 1/2.',
    formulaUsed: 'x(t) = A \\sin(\\omega t), \\quad \\omega = \\frac{2\\pi}{T}',
    examTip: 'Because speed decreases as the particle approaches the turning point (x = A), the second half of the amplitude takes twice as long (T/6) as the first half (T/12)!',
  },
  {
    id: 'q4',
    title: 'Speed at Specified Displacement',
    difficulty: 'Medium',
    question: 'A body executing SHM has speeds of 8 m/s and 6 m/s at displacements of 3 m and 4 m from the mean position respectively. The amplitude of oscillation is:',
    options: [
      { id: 'A', text: '5 m' },
      { id: 'B', text: '7 m' },
      { id: 'C', text: '10 m' },
      { id: 'D', text: '√7 m' },
    ],
    correctAnswer: 'A',
    explanation: 'Using v² = ω²(A² - x²):\n1) 8² = ω²(A² - 3²) => 64 = ω²(A² - 9)\n2) 6² = ω²(A² - 4²) => 36 = ω²(A² - 16)\nDividing (1) by (2):\n64 / 36 = 16 / 9 = (A² - 9) / (A² - 16)\nCross-multiplying:\n16(A² - 16) = 9(A² - 9)\n16A² - 256 = 9A² - 81\n7A² = 175 => A² = 25 => A = 5 m.',
    formulaUsed: 'v^2 = \\omega^2(A^2 - x^2)',
    examTip: 'This is an iconic IISER IAT pattern: divide the two v² equations to eliminate ω and solve directly for A².',
  },
  {
    id: 'q5',
    title: 'Spring Cut into Two Unequal Pieces',
    difficulty: 'Hard',
    question: 'A massless spring of spring constant k has a block of mass m attached to it, oscillating with frequency f. The spring is now cut into two pieces whose lengths are in the ratio 1 : 2. If the mass m is attached to the shorter piece, the new frequency of oscillation will be:',
    options: [
      { id: 'A', text: 'f / 3' },
      { id: 'B', text: 'f √3' },
      { id: 'C', text: 'f / √3' },
      { id: 'D', text: '3f' },
    ],
    correctAnswer: 'B',
    explanation: 'For any spring, the product of spring constant and length is constant: k × L = constant.\nWhen cut in ratio 1 : 2, the shorter piece has length L₁ = L/3.\nIts new stiffness is k₁ = k × (L / L₁) = 3k.\nThe original frequency is f = (1/2π)√(k/m).\nThe new frequency is f\' = (1/2π)√(k₁/m) = (1/2π)√(3k/m) = f√3.',
    formulaUsed: 'k \\propto \\frac{1}{L}, \\quad f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}',
    examTip: 'Cutting a spring makes it stiffer (shorter length = higher k). A shorter spring always oscillates with a higher frequency.',
  },
  {
    id: 'q6',
    title: 'Displacement Where Kinetic Energy Equals Potential Energy',
    difficulty: 'Medium',
    question: 'At what displacement from the mean position is the kinetic energy of a simple harmonic oscillator equal to its potential energy?',
    options: [
      { id: 'A', text: 'x = ± A / 2' },
      { id: 'B', text: 'x = ± A / √2' },
      { id: 'C', text: 'x = ± (√3 / 2) A' },
      { id: 'D', text: 'x = ± A / 4' },
    ],
    correctAnswer: 'B',
    explanation: 'Equating K and U:\n(1/2)mω²(A² - x²) = (1/2)mω²x²\nA² - x² = x² => 2x² = A² => x² = A²/2 => x = ±A/√2 ≈ ±0.707 A.\nAt this displacement, K = U = E/2.',
    formulaUsed: 'K(x) = U(x) \\implies \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kx^2',
    examTip: 'Note the distinction: K = U at x = A/√2, whereas K = 3U at x = A/2!',
  },
  {
    id: 'q7',
    title: 'Pendulum in an Accelerating Elevator',
    difficulty: 'Medium',
    question: 'A simple pendulum has time period T in a stationary elevator. If the elevator begins accelerating downwards with constant acceleration a = g/4, its new time period T\' will be:',
    options: [
      { id: 'A', text: 'T / 2' },
      { id: 'B', text: '(2 / √3) T' },
      { id: 'C', text: '(√3 / 2) T' },
      { id: 'D', text: '2T' },
    ],
    correctAnswer: 'B',
    explanation: 'In a downward-accelerating frame, the effective gravitational acceleration is:\ng_eff = g - a = g - g/4 = 3g/4.\nThe new time period is:\nT\' = 2π√(L / g_eff) = 2π√(L / (3g/4)) = √(4/3) × 2π√(L/g) = (2 / √3) T ≈ 1.155 T.\nThe period increases because the restoring force is weaker.',
    formulaUsed: 'T\' = 2\\pi \\sqrt{\\frac{L}{g - a}}',
    examTip: 'Upward acceleration increases g_eff (T decreases, clock runs fast); downward acceleration decreases g_eff (T increases, clock runs slow); free fall makes g_eff = 0 (T -> infinity, no oscillation).',
  },
];
