export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  memoryCue: string;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  children?: ConceptChildBranch[];
  detail: {
    keyIdea: string;
    formula?: string;
    formulaLabel?: string;
    example?: string;
    examTrap?: string;
    recallQuestion: string;
    recallAnswer: string;
    isHighYield: boolean;
    specialType?: 'shm_phasor' | 'energy_well' | 'simple_pendulum' | 'interactive_phasor' | 'interactive_pendulum';
  };
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'violet' | 'amber' | 'emerald' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface MasterFormulaItem {
  name: string;
  formulaLatex: string;
  condition: string;
  notes: string;
  category: string;
}

export interface CrossConceptLink {
  id: string;
  sourceId: string;
  targetId: string;
  sourceModuleId: string;
  targetModuleId: string;
  label: string;
  relationship: string;
  significance: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  topic: string;
  prompt: string;
  hint: string;
  solution: string;
  conceptRef: string;
}

/* ── 2 Learning Streams ───────────────────────────────────────────────────── */

export const STREAM_A = {
  id: 'stream_a',
  title: 'Stream A: Kinematic Foundations, Phasors & Harmonic Geometry (M1 - M4)',
  description: 'From periodic periodicities and mathematical SHM definitions to reference circle phasor projections and kinematic phase quadratures.',
  color: 'cyan',
  accentHex: '#06B6D4'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Dynamical Restoring Laws, Energy Wells & Pendulums (M5 - M7)',
  description: 'Hooke restoring dynamics, spring combinations, conservative parabolic energy wells, and the physical pendulum in gravitational frames.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 7 Core Modules ───────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Periodic and Oscillatory Motions ────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Periodic and Oscillatory Motions',
    shortTitle: 'Periodic Motion',
    conceptCue: 'Periodicity, frequency, restoring forces, and fundamental distinctions between periodic and oscillatory motions',
    color: 'amber',
    iconName: 'Clock',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Linearization to SHM',
      description: 'The simplest, fundamental form of oscillatory motion governed by a linear restoring force is Simple Harmonic Motion'
    },
    concepts: [
      {
        id: 'c_periodic_vs_oscillatory',
        code: 'OSC.01',
        title: 'Periodic vs Oscillatory Motion & Equilibrium',
        shortCue: 'All oscillatory motions are periodic, but not all periodic motions are oscillatory!',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_fourier_series',
            name: 'Fourier Harmonic Theorem',
            symbol: 'f(t)',
            formulaLatex: 'f(t) = a_0 + \\sum_{n=1}^{\\infty} [a_n \\cos(n\\omega t) + b_n \\sin(n\\omega t)]',
            memoryCue: 'Any bounded periodic function of period T can be expressed as a linear superposition of harmonic sine and cosine terms.',
            trapNote: 'Non-sinusoidal periodic motion (like a square wave) contains higher harmonic multiples, not just the fundamental frequency.'
          },
          {
            id: 'b_equilibrium_types',
            name: 'Equilibrium & Restoring Condition',
            symbol: 'F(x)',
            formulaLatex: 'F(x) = -k x^n \\quad (n = 1, 3, 5, \\dots)',
            memoryCue: 'Oscillation requires a restoring force directed opposite to displacement. For stable equilibrium, d²U/dx² > 0.',
            trapNote: 'If n is even (e.g. F = -kx²), the force is unidirectional and does not restore when displaced negatively!'
          }
        ],
        detail: {
          keyIdea:
            'A motion that repeats itself at regular intervals of time is periodic. An oscillatory (or vibratory) motion is a specific periodic motion where a body moves to and fro about a stable mean equilibrium position under the action of a restoring force directed towards the mean position. The time taken for one complete cycle is the period T (s), and frequency f = 1/T (Hz), with angular frequency ω = 2πf = 2π/T (rad/s).',
          formula: 'T = \\frac{1}{f}, \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}, \\quad f(t + T) = f(t)',
          formulaLabel: 'Period & Angular Frequency',
          example:
            'Planetary revolution around the Sun or the rotation of Earth on its axis is periodic but NOT oscillatory (no to-and-fro about a mean point). The oscillation of a pendulum or liquid in a U-tube is both periodic and oscillatory.',
          examTrap:
            'Every oscillatory motion is necessarily periodic, but every periodic motion is NOT oscillatory! IISER frequently tests this conceptual distinction in statement questions.',
          recallQuestion:
            'Is the uniform circular motion of the Moon around Earth an oscillatory motion?',
          recallAnswer:
            'No. It is periodic with a period of ~27.3 days, but not oscillatory because it does not move to-and-fro across a stable equilibrium point.',
          isHighYield: true
        }
      },
      {
        id: 'c_displacement_time_functions',
        code: 'OSC.02',
        title: 'Mathematical Formulation of Harmonic Displacement',
        shortCue: 'Sinusoidal functions sin(ωt) and cos(ωt) represent pure harmonic motion',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Any physical property that oscillates periodically (such as position, voltage, pressure, or electric field) can be represented by a harmonic function x(t) = A cos(ωt) or y(t) = A sin(ωt). Linear combinations like x(t) = A cos(ωt) + B sin(ωt) represent pure SHM with resultant amplitude R = √(A² + B²) and initial phase tan(φ) = -B/A.',
          formula: 'x(t) = A \\cos(\\omega t) + B \\sin(\\omega t) = R \\cos(\\omega t + \\phi), \\quad R = \\sqrt{A^2 + B^2}',
          formulaLabel: 'Superposition of Orthogonal Harmonic Terms',
          example:
            'For x(t) = 3 sin(ωt) + 4 cos(ωt), the motion is simple harmonic with amplitude R = √(3² + 4²) = 5 units and frequency ω.',
          recallQuestion:
            'What is the amplitude of the harmonic oscillation x(t) = a sin(ωt) + a cos(ωt)?',
          recallAnswer:
            'The resultant amplitude is R = √(a² + a²) = a√2.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Simple Harmonic Motion ──────────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Simple Harmonic Motion (SHM)',
    shortTitle: 'SHM Definition',
    conceptCue: 'Defining condition a = -ω²x, differential equation, displacement equation, amplitude, phase and epoch',
    color: 'cyan',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Geometric Mapping',
      description: 'The 1D sinusoidal kinematics of SHM can be elegantly visualized and solved using a rotating 2D reference circle phasor'
    },
    concepts: [
      {
        id: 'c_shm_definition_differential',
        code: 'SHM.01',
        title: 'SHM Defining Condition & Differential Equation',
        shortCue: 'Acceleration is directly proportional to displacement and opposite in sign: a = -ω²x',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_differential_solution',
            name: 'Linear 2nd Order ODE',
            symbol: 'd²x/dt²',
            formulaLatex: '\\frac{d^2x}{dt^2} + \\omega^2 x = 0',
            memoryCue: 'The characteristic roots are imaginary: r = ± iω, leading directly to Euler harmonic solutions e^(±iωt).',
            trapNote: 'If the sign was positive (+ω² instead of -ω²), the solution would be hyperbolic / exponential runaway (unstable equilibrium)!'
          },
          {
            id: 'b_phase_epoch',
            name: 'Phase & Initial Epoch',
            symbol: 'Φ(t)',
            formulaLatex: '\\Phi(t) = \\omega t + \\phi',
            memoryCue: 'Phase determines the instantaneous state (position and direction of velocity) of the oscillating particle at time t.',
            trapNote: 'Epoch φ depends strictly on the initial choice of t = 0 (origin of time).'
          }
        ],
        detail: {
          keyIdea:
            'Simple Harmonic Motion (SHM) is the simplest form of oscillatory motion in which the acceleration a(t) of the particle is at every instant directly proportional to its displacement x(t) from the mean equilibrium position, and always directed towards that mean position: a = -ω²x. The general solution of the 2nd order differential equation d²x/dt² + ω²x = 0 is x(t) = A cos(ωt + φ), where A is amplitude, ω is angular frequency, and φ is the initial phase (epoch).',
          formula: '\\frac{d^2 x}{dt^2} + \\omega^2 x = 0 \\implies x(t) = A \\cos(\\omega t + \\phi)',
          formulaLabel: 'SHM Differential Equation & General Solution',
          example:
            'If at t = 0 the particle is released from the positive extreme x = +A, then cos(φ) = 1 ⟹ φ = 0, so x(t) = A cos(ωt). If released from the mean position moving towards +A, x(t) = A sin(ωt) = A cos(ωt - π/2).',
          examTrap:
            'Do not confuse the linear restoring force law F = -kx with non-linear laws like F = -kx³. Only F ∝ -x yields true isochronous SHM where time period is strictly independent of amplitude.',
          recallQuestion:
            'What is the fundamental mathematical condition required for an oscillatory motion to be classified as Simple Harmonic?',
          recallAnswer:
            'Acceleration must be directly proportional to displacement from the mean position and directed towards the mean position: a = -ω²x.',
          isHighYield: true
        }
      },
      {
        id: 'c_amplitude_phase_boundary',
        code: 'SHM.02',
        title: 'Amplitude, Phase & Initial Boundary Conditions',
        shortCue: 'Initial position x₀ and velocity v₀ uniquely fix amplitude A and epoch φ',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The two integration constants of the SHM equation (amplitude A and epoch φ) are uniquely determined by the initial conditions at t = 0: x(0) = x₀ and v(0) = v₀. Squaring and dividing the relations x₀ = A cos(φ) and v₀ = -ω A sin(φ) gives A = √(x₀² + (v₀/ω)²) and tan(φ) = -v₀ / (ω x₀).',
          formula: 'A = \\sqrt{x_0^2 + \\left(\\frac{v_0}{\\omega}\\right)^2}, \\quad \\tan\\phi = -\\frac{v_0}{\\omega x_0}',
          formulaLabel: 'Amplitude & Epoch from Initial State',
          example:
            'If a particle is given a velocity v₀ from the mean position (x₀ = 0), its amplitude is A = v₀ / ω, and φ = -π/2.',
          examTrap:
            'When evaluating tan(φ) = -v₀ / (ω x₀), check the signs of both x₀ and v₀ independently to determine the correct quadrant of the initial phase angle φ.',
          recallQuestion:
            'If an oscillator at t = 0 is at x = +A/2 moving towards the positive extreme, what is its epoch φ in x(t) = A cos(ωt + φ)?',
          recallAnswer:
            'cos(φ) = 1/2 and velocity is positive (-ωA sin φ > 0 ⟹ sin φ < 0), so φ = -π/3 (or 5π/3).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 03: SHM and Uniform Circular Motion ─────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'SHM & Uniform Circular Motion (Reference Circle)',
    shortTitle: 'Circular Motion & SHM',
    conceptCue: 'Reference circle geometry, orthogonal diameter projections, and centripetal acceleration mapping',
    color: 'violet',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Kinematic Evolution',
      description: 'Projecting tangential velocity and centripetal acceleration onto the diameter yields instantaneous SHM velocity and acceleration'
    },
    concepts: [
      {
        id: 'c_reference_circle_method',
        code: 'REF.01',
        title: 'The Reference Circle & Diameter Projection Method',
        shortCue: 'SHM is the 1D orthogonal projection of 2D uniform circular motion onto a diameter',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_phasor_vector',
            name: 'Rotating Phasor Vector',
            symbol: 'A_vec',
            formulaLatex: '\\vec{r}(t) = A \\cos(\\omega t + \\phi) \\hat{i} + A \\sin(\\omega t + \\phi) \\hat{j}',
            memoryCue: 'A vector of constant length A rotating counter-clockwise at constant angular speed ω in the complex plane.',
            trapNote: 'Standard convention rotates counter-clockwise. Clockwise rotation introduces an opposite sign in angular velocity.'
          },
          {
            id: 'b_diameter_choice',
            name: 'X-axis vs Y-axis Projection',
            symbol: 'x(t) vs y(t)',
            formulaLatex: 'x(t) = A \\cos(\\omega t + \\phi), \\quad y(t) = A \\sin(\\omega t + \\phi)',
            memoryCue: 'Projection on horizontal diameter gives cosine; projection on vertical diameter gives sine.',
            trapNote: 'Both representations describe identical physical SHM, differing solely by an initial phase shift of π/2.'
          }
        ],
        detail: {
          keyIdea:
            'Consider a reference particle P revolving in a circle of radius A (the reference circle) with constant angular speed ω. If the initial radius vector OP makes an angle φ with the positive x-axis at t = 0, then at time t the angle is θ = ωt + φ. The projection of P on the x-diameter is point Q with coordinate x(t) = A cos(ωt + φ). As P executes uniform circular motion, Q executes pure Simple Harmonic Motion on the diameter between -A and +A.',
          formula: 'x(t) = A \\cos(\\omega t + \\phi), \\quad y(t) = A \\sin(\\omega t + \\phi)',
          formulaLabel: 'Reference Circle Projection Equations',
          example:
            'The shadow of a peg mounted on a turntable revolving at uniform speed, when illuminated by parallel horizontal rays onto a wall, oscillates back and forth in perfect SHM.',
          examTrap:
            'Do not confuse the constant speed of the reference particle v₀ = ωA with the variable speed of the SHM particle v(t) = -ωA sin(ωt + φ). The SHM particle only matches speed ωA as it passes through the mean position!',
          recallQuestion:
            'What physical quantity of a 2D uniform circular motion corresponds to the amplitude of the projected 1D SHM?',
          recallAnswer:
            'The radius of the reference circle equals the amplitude of the SHM (R = A).',
          isHighYield: true,
          specialType: 'shm_phasor'
        }
      },
      {
        id: 'c_phasor_superposition',
        code: 'REF.02',
        title: 'Phasor Addition & Superposition of Two Parallel SHMs',
        shortCue: 'Vector addition of rotating phasors gives resultant amplitude and phase',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_same_frequency_superposition',
            name: 'Same Frequency Superposition',
            symbol: 'A_res',
            formulaLatex: 'A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos(\\Delta\\phi)}',
            memoryCue: 'Identical to the vector addition formula for two vectors of magnitudes A₁ and A₂ separated by angle Δφ.',
            trapNote: 'Constructive interference occurs at Δφ = 0, 2π (A_res = A₁ + A₂); destructive at Δφ = π (A_res = |A₁ - A₂|).'
          }
        ],
        detail: {
          keyIdea:
            'When two SHMs along the same line with identical frequency ω but different amplitudes (A₁, A₂) and phases (φ₁, φ₂) superpose, the resultant motion is also an SHM with the same frequency ω. The resultant amplitude A_res and initial phase φ_res are obtained by vector addition of their two rotating phasors in the complex plane.',
          formula: 'A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos(\\phi_2 - \\phi_1)}, \\quad \\tan\\phi_{\\text{res}} = \\frac{A_1 \\sin\\phi_1 + A_2 \\sin\\phi_2}{A_1 \\cos\\phi_1 + A_2 \\cos\\phi_2}',
          formulaLabel: 'Resultant Amplitude of Superposed SHMs',
          example:
            'If two identical SHMs x₁ = A sin(ωt) and x₂ = A sin(ωt + π/3) superpose, their resultant amplitude is A_res = √(A² + A² + 2A² cos 60°) = A√3.',
          examTrap:
            'If the two superposing SHMs have different frequencies (ω₁ ≠ ω₂), the resultant motion is NOT simple harmonic; it produces beats or non-harmonic periodic waveforms!',
          recallQuestion:
            'Under what phase difference do two parallel SHMs of equal amplitude A completely cancel each other out?',
          recallAnswer:
            'Phase difference Δφ = π (180°), producing destructive interference with resultant amplitude A_res = 0.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Velocity and Acceleration in SHM ────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Velocity & Acceleration in Simple Harmonic Motion',
    shortTitle: 'Kinematics of SHM',
    conceptCue: 'Phase quadrature leads, velocity-displacement ellipses, and turning points vs mean equilibrium',
    color: 'amber',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Dynamic Synthesis',
      description: 'Multiplying acceleration a = -ω²x by mass m reveals the physical linear restoring force law F = -kx'
    },
    concepts: [
      {
        id: 'c_velocity_in_shm',
        code: 'KIN.01',
        title: 'Velocity in SHM & Velocity-Displacement Ellipse',
        shortCue: 'v(x) = ± ω √(A² - x²); Maximum speed v_max = ωA at mean position (x = 0)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_velocity_phase_lead',
            name: 'π/2 Phase Lead of Velocity',
            symbol: 'v(t)',
            formulaLatex: 'v(t) = \\omega A \\cos\\left(\\omega t + \\phi + \\frac{\\pi}{2}\\right)',
            memoryCue: 'Velocity leads displacement by π/2 radians (90°). When displacement is zero, speed is at maximum!',
            trapNote: 'Do not forget the negative sign when differentiating: d/dt [cos(ωt)] = -ω sin(ωt).'
          },
          {
            id: 'b_velocity_ellipse',
            name: 'Velocity-Displacement Ellipse',
            symbol: 'x-v Orbit',
            formulaLatex: '\\frac{x^2}{A^2} + \\frac{v^2}{\\omega^2 A^2} = 1',
            memoryCue: 'In the (x, v/ω) phase plane, the trajectory of SHM is a pure circle of radius A.',
            trapNote: 'In the standard (x, v) plane, the trajectory is an ellipse whose vertical axis scales with ω.'
          }
        ],
        detail: {
          keyIdea:
            'Differentiating displacement x(t) = A cos(ωt + φ) with respect to time gives the velocity: v(t) = dx/dt = -ω A sin(ωt + φ) = ω A cos(ωt + φ + π/2). Expressed as a function of position, v(x) = ± ω √(A² - x²). Velocity is maximum at the mean position (x = 0), where v_max = ωA, and momentarily drops to zero at the turning extreme positions (x = ±A). Velocity leads displacement in phase by π/2 (90°).',
          formula: 'v(x) = \\pm \\omega \\sqrt{A^2 - x^2}, \\quad v_{\\text{max}} = \\omega A, \\quad \\frac{x^2}{A^2} + \\frac{v^2}{\\omega^2 A^2} = 1',
          formulaLabel: 'SHM Velocity & State-Space Ellipse',
          example:
            'At half amplitude x = A/2, the speed is v = ω √(A² - (A/2)²) = (√3 / 2) ωA ≈ 0.866 v_max. The particle retains 86.6% of its maximum speed even halfway to the extreme!',
          examTrap:
            'Students often mistakenly assume that at x = A/2 speed is half (v_max/2). In reality, speed drops non-linearly: it is (√3/2) v_max!',
          recallQuestion:
            'At what displacement x from the mean position is the speed of an SHM oscillator equal to half its maximum speed (v_max / 2)?',
          recallAnswer:
            'v = ω √(A² - x²) = ωA/2 ⟹ A² - x² = A²/4 ⟹ x = ± (√3 / 2) A ≈ ± 0.866 A.',
          isHighYield: true,
          specialType: 'interactive_phasor'
        }
      },
      {
        id: 'c_acceleration_in_shm',
        code: 'KIN.02',
        title: 'Acceleration in SHM & Phase Relationships',
        shortCue: 'a(t) = -ω²x; Maximum acceleration a_max = ω²A at extremes (x = ±A)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Differentiating velocity yields acceleration: a(t) = dv/dt = -ω² A cos(ωt + φ) = ω² A cos(ωt + φ + π) = -ω² x(t). Acceleration is always proportional to displacement and in opposite direction. It is zero at the mean position (x = 0) and reaches its maximum magnitude a_max = ω²A at the extremes (x = ±A). Acceleration leads displacement by π radians (180°) and leads velocity by π/2 radians (90°).',
          formula: 'a(t) = -\\omega^2 x(t), \\quad a_{\\text{max}} = \\omega^2 A, \\quad \\frac{a_{\\text{max}}}{v_{\\text{max}}} = \\omega',
          formulaLabel: 'SHM Acceleration & Ratio Law',
          example:
            'Given a_max = 16 m/s² and v_max = 4 m/s, angular frequency is ω = a_max / v_max = 16 / 4 = 4 rad/s, and amplitude is A = v_max / ω = 1 m.',
          examTrap:
            'Acceleration and displacement are never in the same direction! When x is positive, a is negative; when x is negative, a is positive.',
          recallQuestion:
            'What is the ratio of maximum acceleration to maximum velocity in SHM?',
          recallAnswer:
            'a_max / v_max = ω²A / (ωA) = ω (the angular frequency).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: Force Law for Simple Harmonic Motion ────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Force Law for Simple Harmonic Motion & Spring Systems',
    shortTitle: 'Force Law & Springs',
    conceptCue: 'Hooke restoring law F = -kx, horizontal/vertical springs, effective gravity independence, and spring combinations',
    color: 'emerald',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Work-Energy Integration',
      description: 'Integrating the linear restoring force F = -kx yields the conservative parabolic potential energy well U(x) = ½kx²'
    },
    concepts: [
      {
        id: 'c_hookes_force_law',
        code: 'FOR.01',
        title: 'Hooke’s Law, Spring Stiffness & Natural Period',
        shortCue: 'F = -kx; Spring-mass period T = 2π √(m/k) depends ONLY on inertia m and stiffness k',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_spring_period_formula',
            name: 'Natural Frequency & Period',
            symbol: 'T_spring',
            formulaLatex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}, \\quad f = \\frac{1}{2\\pi} \\sqrt{\\frac{k}{m}}, \\quad \\omega = \\sqrt{\\frac{k}{m}}',
            memoryCue: 'Heavier mass slows oscillation (T ∝ √m); stiffer spring speeds up oscillation (T ∝ 1/√k).',
            trapNote: 'Time period is completely independent of amplitude A and independent of gravity g!'
          },
          {
            id: 'b_vertical_spring',
            name: 'Vertical Spring & Equilibrium Shift',
            symbol: 'y_eq',
            formulaLatex: 'k y_{\\text{eq}} = m g \\implies y_{\\text{eq}} = \\frac{mg}{k}, \\quad T = 2\\pi \\sqrt{\\frac{y_{\\text{eq}}}{g}}',
            memoryCue: 'Gravity merely shifts the equilibrium position downwards by mg/k; the frequency and period remain identical to the horizontal case!',
            trapNote: 'Do not add gravity to the restoring force when measuring displacement from the new equilibrium position.'
          }
        ],
        detail: {
          keyIdea:
            'Applying Newton’s second law F = ma to SHM (a = -ω²x) yields the restoring force law F = -mω²x = -kx, where k = mω² is the spring constant or force constant (N/m). This is Hooke’s linear law: the restoring force is directly proportional to displacement from equilibrium and directed towards it. The natural time period of a mass m attached to a spring of stiffness k is T = 2π √(m/k).',
          formula: 'F = -k x, \\quad k = m \\omega^2, \\quad T = 2\\pi \\sqrt{\\frac{m}{k}}',
          formulaLabel: 'Hooke Restoring Force & Mass-Spring Period',
          example:
            'A 0.5 kg mass attached to a spring of stiffness k = 200 N/m has angular frequency ω = √(200 / 0.5) = 20 rad/s, and period T = 2π/20 = π/10 ≈ 0.314 s.',
          examTrap:
            'A vertical spring-mass system taken to the Moon (where gravity is g/6) will have the EXACT same time period as on Earth! Gravity affects only the static extension y_eq = mg/k, not the period T = 2π√(m/k).',
          recallQuestion:
            'What happens to the oscillation period of a vertical spring-mass system if it is placed inside an elevator accelerating upwards at ' + 'a = g' + '?',
          recallAnswer:
            'The period remains completely unchanged: T = 2π√(m/k). Effective gravity shifts the mean equilibrium position, but does not alter spring stiffness k or mass m.',
          isHighYield: true
        }
      },
      {
        id: 'c_spring_combinations_cutting',
        code: 'FOR.02',
        title: 'Spring Combinations (Series & Parallel) & Cutting Laws',
        shortCue: 'Cutting a spring doubles stiffness: k ∝ 1/L; Series: 1/k_eq = 1/k₁ + 1/k₂; Parallel: k_eq = k₁ + k₂',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_cutting_rule',
            name: 'Inverse Length Stiffness Law',
            symbol: 'k · L = const',
            formulaLatex: 'k \\propto \\frac{1}{L} \\implies k_1 L_1 = k_2 L_2 = k L',
            memoryCue: 'A shorter spring is stiffer! Cutting a spring into n equal pieces multiplies each piece’s stiffness by n.',
            trapNote: 'If a spring of stiffness k is cut into two halves (L/2), each half has stiffness 2k (not k/2)!'
          },
          {
            id: 'b_series_parallel',
            name: 'Series & Parallel Combinations',
            symbol: 'k_series / k_parallel',
            formulaLatex: 'k_{\\text{parallel}} = k_1 + k_2, \\quad \\frac{1}{k_{\\text{series}}} = \\frac{1}{k_1} + \\frac{1}{k_2}',
            memoryCue: 'Spring combinations behave mathematically like electric capacitors (C_eq) or opposite to resistors.',
            trapNote: 'A mass suspended between two opposite fixed walls by two springs is in PARALLEL, because both stretch/compress simultaneously!'
          }
        ],
        detail: {
          keyIdea:
            'The stiffness k of a uniform spring is inversely proportional to its relaxed length L: k · L = constant. When a spring of stiffness k is cut into ratio m : n, the pieces have stiffnesses k₁ = k(m+n)/m and k₂ = k(m+n)/n. For two springs connected in parallel, effective stiffness is k_eq = k₁ + k₂. For two springs connected in series, 1/k_eq = 1/k₁ + 1/k₂ ⟹ k_eq = (k₁k₂)/(k₁ + k₂).',
          formula: 'k_1 L_1 = k L, \\quad k_{\\text{parallel}} = k_1 + k_2, \\quad k_{\\text{series}} = \\frac{k_1 k_2}{k_1 + k_2}',
          formulaLabel: 'Spring Cutting & Combination Equations',
          example:
            'If a spring of stiffness k is cut in half, each piece has k_new = 2k. If these two halves are then connected in parallel, k_eq = 2k + 2k = 4k, decreasing the time period by a factor of 2: T_new = T/2.',
          examTrap:
            'A mass placed between two horizontal springs attached to opposite walls (Wall - Spring 1 - Mass - Spring 2 - Wall) is in PARALLEL, NOT in series! Both springs resist any displacement x with restoring forces in the same direction: F = -(k₁ + k₂)x.',
          recallQuestion:
            'A spring of constant k is cut into two equal halves, and a mass m is attached to one half. What is the new period T_new in terms of the original period T?',
          recallAnswer:
            'Each half has stiffness k\' = 2k. Thus T_new = 2π√(m / 2k) = T / √2.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Energy in Simple Harmonic Motion ────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Energy in Simple Harmonic Motion',
    shortTitle: 'Energy in SHM',
    conceptCue: 'Continuous transformation between kinetic and potential energy, total energy conservation, and the 2ω energy frequency',
    color: 'rose',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Gravitational Energy Mapping',
      description: 'The conservative energy exchanges of spring SHM extend to gravitational potential energy wells in simple and physical pendulums'
    },
    concepts: [
      {
        id: 'c_energy_conservation_shm',
        code: 'ENG.01',
        title: 'Potential, Kinetic & Total Mechanical Energy',
        shortCue: 'E = K + U = ½ k A² = ½ m ω² A² = constant; K and U oscillate with frequency 2ω',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_potential_energy_well',
            name: 'Parabolic Potential Energy',
            symbol: 'U(x)',
            formulaLatex: 'U(x) = \\frac{1}{2} k x^2 = \\frac{1}{2} k A^2 \\cos^2(\\omega t + \\phi)',
            memoryCue: 'Minimum (zero) at the mean position (x = 0); Maximum (½kA²) at the turning extremes (x = ±A).',
            trapNote: 'If the reference potential energy at mean position is U₀ ≠ 0, then U(x) = U₀ + ½kx², and total energy E = U₀ + ½kA².'
          },
          {
            id: 'b_kinetic_energy_well',
            name: 'Inverted Parabolic Kinetic Energy',
            symbol: 'K(x)',
            formulaLatex: 'K(x) = \\frac{1}{2} m v^2 = \\frac{1}{2} k (A^2 - x^2) = \\frac{1}{2} k A^2 \\sin^2(\\omega t + \\phi)',
            memoryCue: 'Maximum (½kA²) at the mean position (x = 0); Zero at the turning extremes (x = ±A).',
            trapNote: 'Average kinetic energy over a complete cycle is ⟨K⟩ = ¼ kA² = E/2.'
          }
        ],
        detail: {
          keyIdea:
            'In ideal SHM, the linear restoring force is conservative, so total mechanical energy E = K + U is conserved. Potential energy is U(x) = ½kx², and kinetic energy is K(x) = ½mv² = ½k(A² - x²). Their sum is constant at all positions and times: E = ½kA² = ½mω²A². As the particle oscillates, energy continuously sloshes back and forth between pure kinetic at the mean position and pure potential at the extremes. Because sin²(ωt) = ½(1 - cos 2ωt), both K and U oscillate with twice the frequency of the displacement (frequency = 2f, angular frequency = 2ω).',
          formula: 'E = K(x) + U(x) = \\frac{1}{2} k A^2 = \\frac{1}{2} m \\omega^2 A^2 = \\text{const}, \\quad \\langle K \\rangle = \\langle U \\rangle = \\frac{1}{4} k A^2',
          formulaLabel: 'Mechanical Energy Conservation in SHM',
          example:
            'At the mean position (x = 0), U = 0 and K = E. At the extremes (x = ±A), K = 0 and U = E. At x = ± A/√2, K = U = E/2.',
          examTrap:
            'If an oscillator has frequency f, its kinetic energy and potential energy oscillate with frequency 2f! However, its total mechanical energy E has zero frequency (constant).',
          recallQuestion:
            'If an SHM has a time period of T = 4 seconds, what is the period of oscillation of its kinetic energy?',
          recallAnswer:
            'The kinetic energy oscillates with frequency 2f, so its period is half: T_K = T / 2 = 2 seconds.',
          isHighYield: true,
          specialType: 'energy_well'
        }
      },
      {
        id: 'c_equipartition_distance',
        code: 'ENG.02',
        title: 'Equipartition Distance & Energy-Position Ratios',
        shortCue: 'K = U at x = ± A / √2; K = 3U at x = ± A / 2; U = 3K at x = ± (√3/2) A',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The ratio of kinetic to potential energy at any displacement x is K/U = (A² - x²) / x² = (A/x)² - 1. When K = U, (A/x)² - 1 = 1 ⟹ x = ± A/√2 ≈ ± 0.707 A. At half amplitude (x = A/2), potential energy is only U = ¼ E, while kinetic energy retains K = ¾ E (a ratio of K : U = 3 : 1). At x = (√3/2)A, U = ¾ E and K = ¼ E (ratio K : U = 1 : 3).',
          formula: '\\frac{K}{U} = \\frac{A^2 - x^2}{x^2}, \\quad K = U \\implies x = \\pm \\frac{A}{\\sqrt{2}}',
          formulaLabel: 'Kinetic-to-Potential Energy Ratio',
          example:
            'For an oscillation with amplitude A = 10 cm, kinetic and potential energies are equal at displacement x = 10 / √2 ≈ 7.07 cm.',
          examTrap:
            'Do not guess that energy is equally split at half amplitude x = A/2! Because potential energy depends quadratically on x (U ∝ x²), at x = A/2 potential energy is only (1/2)² = 1/4 of total energy, meaning 75% remains as kinetic energy!',
          recallQuestion:
            'At what fraction of amplitude A is an oscillator’s energy 75% kinetic and 25% potential?',
          recallAnswer:
            'U = E/4 ⟹ ½kx² = ¼(½kA²) ⟹ x² = A²/4 ⟹ x = ± A/2 (half amplitude).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: The Simple Pendulum ─────────────────────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'The Simple Pendulum',
    shortTitle: 'Simple Pendulum',
    conceptCue: 'Small-angle restoring torque, period T = 2π√(L/g), accelerating frames, and thermal clock drifts',
    color: 'cyan',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm1',
      label: 'Harmonic Synthesis',
      description: 'The small-angle pendulum completes the chapter synthesis, linking angular SHM back to fundamental periodic kinematics'
    },
    concepts: [
      {
        id: 'c_simple_pendulum_derivation',
        code: 'PEN.01',
        title: 'Simple Pendulum Dynamics & Small-Angle Period',
        shortCue: 'Restoring torque τ = -mgL sin θ ≈ -mgL θ ⟹ T = 2π √(L/g)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_seconds_pendulum',
            name: 'Seconds Pendulum Length',
            symbol: 'L_sec',
            formulaLatex: 'T = 2.00\\,\\text{s} \\implies L = \\frac{g}{\\pi^2} \\approx \\frac{9.80}{9.87} \\approx 0.993\\,\\text{m} \\approx 1\\,\\text{m}',
            memoryCue: 'A pendulum that takes 1 second for each half-swing (tick from left to right) has a total period of 2 seconds and length ~1 meter.',
            trapNote: 'A seconds pendulum has period 2 seconds (not 1 second)!'
          },
          {
            id: 'b_large_angle_borda',
            name: 'Large Angle Borda Correction',
            symbol: 'T_corrected',
            formulaLatex: 'T = 2\\pi \\sqrt{\\frac{L}{g}} \\left(1 + \\frac{1}{4} \\sin^2\\frac{\\theta_0}{2} + \\dots\\right)',
            memoryCue: 'For large amplitudes, the restoring force is non-linear (sin θ < θ), which causes the period to increase with amplitude.',
            trapNote: 'The small angle formula T = 2π√(L/g) is valid only for θ₀ ≤ 10° (error < 0.2%).'
          }
        ],
        detail: {
          keyIdea:
            'A simple pendulum consists of a point mass m suspended from a rigid support by a light, inextensible string of length L. When deflected by angle θ, gravity exerts a restoring torque about the suspension point: τ = -mgL sin θ. For small angular deflections (θ ≤ 10°), sin θ ≈ θ (in radians), giving the angular SHM equation I (d²θ/dt²) = -mgL θ. With moment of inertia I = mL², d²θ/dt² + (g/L) θ = 0. The angular frequency is ω = √(g/L), and the time period is T = 2π √(L/g).',
          formula: '\\tau = -mgL \\sin\\theta \\approx -mgL \\theta \\implies T = 2\\pi \\sqrt{\\frac{L}{g}}, \\quad \\omega = \\sqrt{\\frac{g}{L}}',
          formulaLabel: 'Small-Angle Restoring Torque & Time Period',
          example:
            'On Earth where g ≈ 9.8 m/s², a pendulum of length L = 1.0 m has period T = 2π √(1.0 / 9.8) ≈ 2.006 s.',
          examTrap:
            'The time period of a simple pendulum is COMPLETELY INDEPENDENT of the bob’s mass m and bob’s material (as long as dimensions are negligible compared to length L). Replacing a wooden bob with an identical lead bob changes nothing!',
          recallQuestion:
            'Why does the small-angle time period of a simple pendulum not depend on the mass of the bob?',
          recallAnswer:
            'Because gravitational force is proportional to mass (F_g = mg), while inertial resistance is also proportional to mass (I = mL²); mass m cancels out identically on both sides of the equation of motion.',
          isHighYield: true,
          specialType: 'simple_pendulum'
        }
      },
      {
        id: 'c_pendulum_frames_thermal',
        code: 'PEN.02',
        title: 'Accelerating Frames, Effective Gravity & Thermal Drift',
        shortCue: 'T = 2π √(L/g_eff); Lift accelerating up: g_eff = g + a; Free fall: g_eff = 0 ⟹ T → ∞',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_accelerating_lift',
            name: 'Elevator & Inclined Frames',
            symbol: 'g_eff',
            formulaLatex: '\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a} \\implies T = 2\\pi \\sqrt{\\frac{L}{|\\vec{g} - \\vec{a}|}}',
            memoryCue: 'Upward acceleration: g_eff = g + a (faster, shorter period). Downward: g_eff = g - a (slower). Free fall: g_eff = 0 (infinite period, pendulum floats).',
            trapNote: 'In a car accelerating horizontally with a: g_eff = √(g² + a²), so the pendulum swings faster!'
          },
          {
            id: 'b_thermal_clock_drift',
            name: 'Thermal Expansion Time Drift',
            symbol: 'ΔT/T',
            formulaLatex: '\\frac{\\Delta T}{T} \\approx \\frac{1}{2} \\frac{\\Delta L}{L} = \\frac{1}{2} \\alpha \\Delta\\theta \\implies \\Delta t = \\frac{1}{2} \\alpha \\Delta\\theta \\times 86400\\,\\text{s/day}',
            memoryCue: 'In summer (Δθ > 0), length increases (ΔL > 0), period increases (clock runs slow / loses time). In winter, clock runs fast.',
            trapNote: 'Notice the factor of 1/2 from the square root derivative: dT/T = (1/2) dL/L.'
          }
        ],
        detail: {
          keyIdea:
            'In any non-inertial accelerating frame, the apparent acceleration of gravity is replaced by the effective gravity vector: g_eff = |g - a|. For an elevator accelerating upward with a, g_eff = g + a (period decreases). For downward acceleration a, g_eff = g - a (period increases). In free fall (a = g), g_eff = 0 and T → ∞ (the pendulum ceases to oscillate). In summer, thermal expansion increases pendulum length: ΔL = L α Δθ, causing fractional period increase ΔT/T = ½ α Δθ, so the pendulum clock loses time by Δt = ½ α Δθ × 86400 seconds per day.',
          formula: 'T = 2\\pi \\sqrt{\\frac{L}{g_{\\text{eff}}}}, \\quad \\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}, \\quad \\frac{\\Delta T}{T} = \\frac{1}{2} \\alpha \\Delta\\theta',
          formulaLabel: 'Effective Gravity & Fractional Thermal Drift',
          example:
            'A brass pendulum (α = 19 × 10⁻⁶ /°C) subjected to a 10°C temperature rise in summer loses Δt = 0.5 × (19 × 10⁻⁶) × 10 × 86400 ≈ 8.2 seconds per day.',
          examTrap:
            'When an elevator accelerates downward at a = g (free fall), the pendulum does NOT oscillate faster; it completely stops oscillating because effective gravity is zero (g_eff = 0 ⟹ T → ∞)!',
          recallQuestion:
            'What happens to the time kept by a pendulum clock during hot summer days if no temperature compensation is provided?',
          recallAnswer:
            'The rod expands (L increases), so its period T increases. The clock ticks slower and therefore loses time.',
          isHighYield: true,
          specialType: 'interactive_pendulum'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Period & Angular Frequency',
    formulaLatex: 'T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}, \\quad \\omega = 2\\pi f',
    condition: 'Any periodic harmonic oscillation of period T and frequency f',
    notes: 'ω measured in rad/s; f measured in Hz (cycles/s)',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'SHM General Displacement',
    formulaLatex: 'x(t) = A \\cos(\\omega t + \\phi)',
    condition: 'Linear SHM with amplitude A and epoch φ',
    notes: 'Cosine vs sine chosen based on initial t = 0 boundary state',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'Orthogonal Harmonic Superposition',
    formulaLatex: 'x(t) = A \\cos(\\omega t) + B \\sin(\\omega t) = R \\cos(\\omega t + \\phi), \\quad R = \\sqrt{A^2 + B^2}',
    condition: 'Superposition of two orthogonal harmonic components with equal ω',
    notes: 'Resultant amplitude is R = √(A² + B²); tan φ = -B/A',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'SHM Velocity Equation',
    formulaLatex: 'v(x) = \\pm \\omega \\sqrt{A^2 - x^2}, \\quad v(t) = -\\omega A \\sin(\\omega t + \\phi)',
    condition: 'Velocity as a function of instantaneous position x and time t',
    notes: 'Maximum velocity v_max = ωA occurs at mean position x = 0',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'Velocity-Displacement Ellipse',
    formulaLatex: '\\frac{x^2}{A^2} + \\frac{v^2}{\\omega^2 A^2} = 1',
    condition: 'State-space phase orbit in (x, v) coordinates',
    notes: 'Area of state-space phase ellipse = π ω A²',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'SHM Acceleration Equation',
    formulaLatex: 'a(t) = -\\omega^2 x(t) = -\\omega^2 A \\cos(\\omega t + \\phi)',
    condition: 'Fundamental defining differential relation of SHM',
    notes: 'Maximum acceleration a_max = ω²A occurs at turning extremes x = ±A',
    category: 'Kinematics & Phasor Foundations'
  },
  {
    name: 'Hooke Restoring Force Law',
    formulaLatex: 'F = -k x = -m \\omega^2 x, \\quad k = m \\omega^2',
    condition: 'Linear elastic restoring force within proportional limit',
    notes: 'Spring stiffness k measured in N/m; k determines restoring curvature',
    category: 'Force Laws & Spring Systems'
  },
  {
    name: 'Mass-Spring Time Period',
    formulaLatex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}, \\quad f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}',
    condition: 'Inertial mass m attached to ideal massless spring of constant k',
    notes: 'Independent of amplitude A and independent of local gravity g',
    category: 'Force Laws & Spring Systems'
  },
  {
    name: 'Spring Constant Inverse Length Law',
    formulaLatex: 'k \\propto \\frac{1}{L} \\implies k_1 L_1 = k_2 L_2 = k L',
    condition: 'Uniform homogeneous elastic spring cut into sections',
    notes: 'Cutting a spring in half doubles the stiffness of each piece',
    category: 'Force Laws & Spring Systems'
  },
  {
    name: 'Series & Parallel Spring Stiffness',
    formulaLatex: 'k_{\\text{parallel}} = k_1 + k_2, \\quad \\frac{1}{k_{\\text{series}}} = \\frac{1}{k_1} + \\frac{1}{k_2}',
    condition: 'Combination of two elastic springs supporting a single mass',
    notes: 'Parallel: same displacement, add stiffness; Series: same tension force',
    category: 'Force Laws & Spring Systems'
  },
  {
    name: 'Potential Energy in SHM',
    formulaLatex: 'U(x) = \\frac{1}{2} k x^2 = \\frac{1}{2} k A^2 \\cos^2(\\omega t + \\phi)',
    condition: 'Conservative linear restoring force with U(0) = 0 reference',
    notes: 'Parabolic potential well; maximum U_max = ½kA² at extremes x = ±A',
    category: 'Energy Conservation & Equipartition'
  },
  {
    name: 'Kinetic Energy in SHM',
    formulaLatex: 'K(x) = \\frac{1}{2} m v^2 = \\frac{1}{2} k (A^2 - x^2) = \\frac{1}{2} k A^2 \\sin^2(\\omega t + \\phi)',
    condition: 'Instantaneous kinetic energy at position x and time t',
    notes: 'Maximum K_max = ½kA² at mean position x = 0; zero at extremes',
    category: 'Energy Conservation & Equipartition'
  },
  {
    name: 'Total Mechanical Energy Conservation',
    formulaLatex: 'E = K + U = \\frac{1}{2} k A^2 = \\frac{1}{2} m \\omega^2 A^2 = \\text{constant}',
    condition: 'Undamped conservative simple harmonic oscillator',
    notes: 'Average values over one period: ⟨K⟩ = ⟨U⟩ = ¼ kA² = E/2',
    category: 'Energy Conservation & Equipartition'
  },
  {
    name: 'Energy Equipartition Displacement',
    formulaLatex: 'K = U \\implies x = \\pm \\frac{A}{\\sqrt{2}} \\approx \\pm 0.707\\, A',
    condition: 'Point of equal partition between kinetic and potential energy',
    notes: 'At x = A/2, K = 3U; At x = (√3/2)A, U = 3K',
    category: 'Energy Conservation & Equipartition'
  },
  {
    name: 'Simple Pendulum Time Period',
    formulaLatex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}, \\quad \\omega = \\sqrt{\\frac{g}{L}}',
    condition: 'Light string of length L, small angular deflection θ₀ ≤ 10°',
    notes: 'Independent of bob mass m; Seconds pendulum length L ≈ 1 meter',
    category: 'Pendulum Dynamics & Effective Gravity'
  },
  {
    name: 'Accelerating Frame & Thermal Clock Drift',
    formulaLatex: 'T = 2\\pi \\sqrt{\\frac{L}{|\\vec{g} - \\vec{a}|}}, \\quad \\frac{\\Delta T}{T} \\approx \\frac{1}{2} \\alpha \\Delta\\theta',
    condition: 'Pendulum in accelerating frame a or experiencing temperature change Δθ',
    notes: 'Free fall a = g ⟹ T → ∞; Fractional time drift Δt/day = ½ α Δθ × 86400 s',
    category: 'Pendulum Dynamics & Effective Gravity'
  }
];

/* ── 6 Cross-Concept Scientific Bridges ─────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_shm_circular_centripetal',
    sourceId: 'c_reference_circle_method',
    targetId: 'c_centripetal_acceleration',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter4_m8',
    label: 'Centripetal Acceleration (Ch 4)',
    relationship: 'SHM acceleration a = -ω²x is the 1D orthogonal diameter projection of 2D circular centripetal acceleration a_c = ω²R',
    significance: 'Bridges Chapter 4 circular kinematics with Chapter 13 harmonic motion analysis.'
  },
  {
    id: 'link_shm_potential_well_energy',
    sourceId: 'c_energy_conservation_shm',
    targetId: 'c_potential_energy_spring',
    sourceModuleId: 'm6',
    targetModuleId: 'chapter5_m8',
    label: 'Spring Potential Energy Well (Ch 5)',
    relationship: 'Parabolic potential energy U = ½kx² derived from conservative spring work W = -ΔU establishes parabolic phase orbits',
    significance: 'Unifies Chapter 5 work-energy theorem with continuous kinetic-potential energy trading in Chapter 13.'
  },
  {
    id: 'link_pendulum_restoring_torque',
    sourceId: 'c_simple_pendulum_derivation',
    targetId: 'c_torque_angular_momentum',
    sourceModuleId: 'm7',
    targetModuleId: 'chapter6_m6',
    label: 'Rotational Restoring Torque (Ch 6)',
    relationship: 'Small angle restoring torque τ = -mgL θ leads directly to rotational dynamics I α = τ with moment of inertia I = mL²',
    significance: 'Connects Chapter 6 rotational dynamics and moment of inertia to angular SHM formulations.'
  },
  {
    id: 'link_pendulum_effective_gravity',
    sourceId: 'c_pendulum_frames_thermal',
    targetId: 'c_gravity_acceleration_earth',
    sourceModuleId: 'm7',
    targetModuleId: 'chapter7_m4',
    label: 'Gravitational Acceleration Variations (Ch 7)',
    relationship: 'Pendulum period T = 2π√(L/g) enables high-precision gravimetry to measure variations in g with altitude, depth, and latitude',
    significance: 'Links Chapter 7 planetary gravitational fields with experimental pendulum timing in Chapter 13.'
  },
  {
    id: 'link_thermal_clock_expansion',
    sourceId: 'c_pendulum_frames_thermal',
    targetId: 'c_thermal_expansion_solids',
    sourceModuleId: 'm7',
    targetModuleId: 'chapter10_m4',
    label: 'Thermal Linear Expansion (Ch 10)',
    relationship: 'Linear expansion ΔL = L α Δθ alters pendulum length, generating seasonal clock drifts Δt/day = ½ α Δθ × 86400 s',
    significance: 'Connects Chapter 10 thermal expansion coefficients with chronometer accuracy in Chapter 13.'
  },
  {
    id: 'link_superposition_wave_motion',
    sourceId: 'c_phasor_superposition',
    targetId: 'c_wave_superposition_interference',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter14_m6',
    label: 'Superposition & Wave Interference (Ch 14)',
    relationship: 'Vector addition of rotating phasors provides the mathematical foundation for wave interference and standing waves',
    significance: 'Prepares the mathematical framework of Chapter 13 phasors for full wave propagation in Chapter 14.'
  }
];

/* ── 5 Micro-Challenge Questions (Exam Traps) ─────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Free-Falling Elevator Pendulum Trap',
    topic: 'Effective Gravity & Time Period',
    prompt:
      'A simple pendulum of length L is swinging inside an elevator. If the support cable suddenly snaps and the elevator falls freely under gravity (a = g downwards), what happens to the time period of the pendulum?',
    hint: 'Calculate the effective gravity vector in the accelerating frame: g_eff = |g - a|.',
    solution:
      'The time period becomes INFINITE (T → ∞); the pendulum ceases to oscillate! In free fall, effective gravity is g_eff = g - g = 0. Without any effective restoring force, the bob does not return to the equilibrium position and instead floats relative to the elevator.',
    conceptRef: 'c_pendulum_frames_thermal'
  },
  {
    id: 2,
    title: 'Spring Cutting & Period Change Fallacy',
    topic: 'Spring Stiffness & Cutting Law',
    prompt:
      'A mass m attached to a spring has time period T. If the spring is cut exactly into two equal halves and the same mass m is attached to one of the halves, what is the new time period T\'?',
    hint: 'Recall the inverse length law: k · L = constant. When length is halved, what happens to stiffness k?',
    solution:
      'T\' = T / √2! When a spring of length L is cut into two equal halves (L/2), each half has DOUBLE the stiffness: k\' = 2k. Since period T = 2π√(m/k), the new period is T\' = 2π√(m / 2k) = T / √2 ≈ 0.707 T (it oscillates faster, not slower).',
    conceptRef: 'c_spring_combinations_cutting'
  },
  {
    id: 3,
    title: 'Kinetic Energy Oscillation Frequency',
    topic: 'Energy Frequency Doubling (2ω)',
    prompt:
      'A particle executes SHM with linear frequency f = 50 Hz. What is the frequency with which its kinetic energy oscillates between zero and maximum?',
    hint: 'Express kinetic energy as a function of time using sin²(ωt) = ½(1 - cos 2ωt).',
    solution:
      'The kinetic energy oscillates at 100 Hz (2f)! Since K(t) = ½kA² sin²(ωt) = ¼kA² (1 - cos 2ωt), the kinetic energy completes TWO full cycles (zero → peak → zero → peak → zero) for every single cycle of the particle’s displacement.',
    conceptRef: 'c_energy_conservation_shm'
  },
  {
    id: 4,
    title: 'Equal Energy Partition Displacement',
    topic: 'Equipartition of Energy',
    prompt:
      'At what displacement x from the mean equilibrium position is the kinetic energy of an oscillating mass equal to its potential energy (K = U)? Express your answer in terms of amplitude A.',
    hint: 'Set ½k(A² - x²) = ½kx² and solve for x.',
    solution:
      'x = ± A / √2 ≈ ± 0.707 A! Setting K = U gives A² - x² = x² ⟹ 2x² = A² ⟹ x = ± A/√2. (A common exam trap is guessing half amplitude x = A/2, where U is actually only ¼ of total energy and K is ¾)!',
    conceptRef: 'c_equipartition_distance'
  },
  {
    id: 5,
    title: 'Vertical Spring-Mass Gravity Invariance',
    topic: 'Spring-Mass Gravity Independence',
    prompt:
      'A student measures the time period of a vertical spring-mass oscillator on Earth as T = 2.0 s. If this exact apparatus is taken to the surface of the Moon where g_moon = g_earth / 6, what will be its new oscillation period?',
    hint: 'Does the formula T = 2π√(m/k) contain g?',
    solution:
      'The time period remains EXACTLY 2.0 s! The period of a spring-mass system T = 2π√(m/k) depends solely on inertia (mass m) and elastic stiffness (k). The lower gravity on the Moon merely reduces the static equilibrium extension y_eq = mg/k, but does not alter the oscillation period.',
    conceptRef: 'c_hookes_force_law'
  }
];

export default {
  STREAM_A,
  STREAM_B,
  CONCEPT_MODULES,
  FORMULA_SNAPSHOT,
  CROSS_LINKS,
  MICRO_CHALLENGES
};
