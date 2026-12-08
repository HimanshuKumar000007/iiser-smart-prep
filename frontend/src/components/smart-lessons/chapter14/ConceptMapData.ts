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
    specialType?: 'transverse_longitudinal' | 'standing_wave' | 'beats_envelope' | 'interactive_wave' | 'interactive_beats';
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
  title: 'Stream A: Kinematic Wave Functions & Propagation Speeds (M1 - M3)',
  description: 'Disturbance propagation, polarization, progressive sinusoidal wave functions, particle velocity vs wave speed, and string/fluid speed derivations.',
  color: 'cyan',
  accentHex: '#06B6D4'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Superposition, Boundary Reflection & Acoustic Beats (M4 - M6)',
  description: 'Linear wave superposition, nodes and antinodes, standing wave harmonics, boundary phase inversions, organ pipes, and beat envelope modulation.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 6 Core Modules ───────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Transverse and Longitudinal Waves ───────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Transverse and Longitudinal Waves',
    shortTitle: 'Wave Types',
    conceptCue: 'Disturbance transfer, mechanical elasticity, particle oscillation vs wave propagation, and polarization',
    color: 'amber',
    iconName: 'Clock',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Mathematical Modeling',
      description: 'Physical disturbances of the medium are formalized into continuous space-time progressive wave functions'
    },
    concepts: [
      {
        id: 'c_wave_types_polarization',
        code: 'WAV.01',
        title: 'Transverse vs Longitudinal Waves & Polarization Criterion',
        shortCue: 'Transverse: particles vibrate ⟂ wave direction (can be polarized); Longitudinal: particles vibrate ∥ wave direction',
        hasFormula: false,
        hasTrap: true,
        children: [
          {
            id: 'b_polarization_test',
            name: 'Polarization Diagnostic',
            symbol: 'E-Vector',
            formulaLatex: 'I = I_0 \\cos^2\\theta',
            memoryCue: 'Only transverse waves can be polarized! Polarization serves as the definitive experimental test of transverse nature.',
            trapNote: 'Sound waves in air are longitudinal and therefore CANNOT be polarized under any circumstances.'
          },
          {
            id: 'b_elastic_modulus_medium',
            name: 'Medium Elasticity Requirements',
            symbol: 'G vs B',
            formulaLatex: 'v_{\\text{trans}} = \\sqrt{\\frac{G}{\\rho}}, \\quad v_{\\text{long}} = \\sqrt{\\frac{B}{\\rho}}',
            memoryCue: 'Transverse mechanical waves require shear modulus G > 0 (solids only). Longitudinal waves require bulk modulus B > 0 (all media).',
            trapNote: 'Gases and liquid interiors cannot sustain transverse mechanical waves because their shear modulus is zero (G = 0)!'
          }
        ],
        detail: {
          keyIdea:
            'A mechanical wave is a periodic disturbance that travels through an elastic medium, transporting energy and momentum without transporting bulk matter. In a transverse wave, medium particles oscillate perpendicular to the direction of wave propagation (e.g. waves on a taut string, light waves). In a longitudinal wave, medium particles oscillate back and forth parallel to the direction of wave propagation (e.g. sound waves, compressional waves in a spring). Polarization is the unique physical property exhibited exclusively by transverse waves.',
          formulaLabel: 'Diagnostic Property of Transverse Waves',
          example:
            'Plucking a guitar string creates a transverse wave. Speaking through air sends longitudinal compressions and rarefactions to the listener’s eardrum.',
          examTrap:
            'Surface water waves are neither purely transverse nor purely longitudinal; surface water particles actually move in approximately circular or elliptical orbits!',
          recallQuestion:
            'Can sound waves in a gas be polarized? Why or why not?',
          recallAnswer:
            'No. Sound waves in gases are longitudinal (particles oscillate parallel to propagation direction). Only transverse waves can be polarized.',
          isHighYield: true,
          specialType: 'transverse_longitudinal'
        }
      },
      {
        id: 'c_crests_compressions',
        code: 'WAV.02',
        title: 'Crests, Troughs, Compressions & Acoustic Pressure Waves',
        shortCue: 'Displacement nodes are pressure antinodes; Pressure wave leads displacement wave by π/2',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_acoustic_pressure_relation',
            name: 'Acoustic Overpressure Formula',
            symbol: 'ΔP(x,t)',
            formulaLatex: '\\Delta P(x,t) = -B \\frac{\\partial y}{\\partial x} = \\Delta P_0 \\cos(kx - \\omega t)',
            memoryCue: 'Overpressure ΔP is proportional to the negative spatial gradient of particle displacement: ΔP = -B (∂y/∂x).',
            trapNote: 'When displacement y is zero (mean position), pressure variation ΔP is at its maximum peak!'
          }
        ],
        detail: {
          keyIdea:
            'In transverse waves, high displacement regions are called crests (+A) and troughs (-A). In longitudinal waves, regions of high particle density and excess pressure are compressions (C), while regions of low density and reduced pressure are rarefactions (R). Because pressure variation is governed by volume strain, ΔP = -B (∂y/∂x). If particle displacement is y(x,t) = A sin(kx - ωt), the excess pressure wave is ΔP(x,t) = -B k A cos(kx - ωt) = ΔP_0 cos(kx - ωt) = ΔP_0 sin(kx - ωt + π/2). The pressure wave leads the displacement wave by π/2 radians (90°)!',
          formula: '\\Delta P(x,t) = -B \\frac{\\partial y}{\\partial x} = \\Delta P_0 \\sin\\left(kx - \\omega t + \\frac{\\pi}{2}\\right), \\quad \\Delta P_0 = B k A',
          formulaLabel: 'Acoustic Overpressure Wave & Phase Lead',
          example:
            'At a displacement antinode (maximum particle displacement), the slope ∂y/∂x is zero, so acoustic overpressure ΔP = 0 (pressure node). At a displacement node (particles stationary), slope is maximum, creating maximum compression or rarefaction (pressure antinode).',
          examTrap:
            'A displacement node is ALWAYS a pressure antinode, and a displacement antinode is ALWAYS a pressure node! IISER tests this inverse relationship in organ pipe questions.',
          recallQuestion:
            'What is the phase difference between the particle displacement wave and the acoustic pressure wave in a sound wave?',
          recallAnswer:
            'The acoustic pressure wave leads the particle displacement wave by a phase difference of π/2 radians (90°).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Displacement Relation in a Progressive Wave ─────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Displacement Relation in a Progressive Wave',
    shortTitle: 'Progressive Wave',
    conceptCue: 'Canonical function y(x,t) = A sin(kx ∓ ωt + φ), wave number k, phase difference, and 1D wave equation',
    color: 'cyan',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Dynamic Foundation',
      description: 'The kinematic parameters k and ω in y(x,t) are dynamically fixed by the elastic tension and inertial mass density of the medium'
    },
    concepts: [
      {
        id: 'c_progressive_wave_equation',
        code: 'PROG.01',
        title: 'Sinusoidal Wave Function & Propagation Sign Convention',
        shortCue: 'y(x,t) = A sin(kx - ωt) travels to +x; y(x,t) = A sin(kx + ωt) travels to -x',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_wave_parameters',
            name: 'Wavenumber & Speed Relations',
            symbol: 'k, ω, v',
            formulaLatex: 'k = \\frac{2\\pi}{\\lambda}, \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}, \\quad v = \\frac{\\omega}{k} = \\nu \\lambda',
            memoryCue: 'Spatial periodicity is wavelength λ (wavenumber k = 2π/λ); Temporal periodicity is period T (angular frequency ω = 2π/T).',
            trapNote: 'v = ω/k is the speed of propagation of the wave profile, not particle velocity!'
          },
          {
            id: 'b_phase_difference_formula',
            name: 'Path Difference & Time Lag to Phase',
            symbol: 'Δφ',
            formulaLatex: '\\Delta\\phi = \\frac{2\\pi}{\\lambda} \\Delta x = \\frac{2\\pi}{T} \\Delta t = k \\Delta x - \\omega \\Delta t',
            memoryCue: 'Phase shift Δφ scales linearly with spatial separation Δx and time delay Δt.',
            trapNote: 'A path difference of λ corresponds to a phase difference of 2π radians (360°).'
          }
        ],
        detail: {
          keyIdea:
            'A progressive (or travelling) wave is a wave that moves continuously through a medium without change in form. The general mathematical expression for a one-dimensional harmonic wave travelling in the positive x-direction is y(x,t) = A sin(kx - ωt + φ) or y(x,t) = A cos(kx - ωt + φ). If the wave travels in the negative x-direction, the sign inside the argument becomes positive: y(x,t) = A sin(kx + ωt + φ). The quantity (kx ∓ ωt + φ) is the instantaneous phase of the wave.',
          formula: 'y(x,t) = A \\sin(k x \\mp \\omega t + \\phi), \\quad k = \\frac{2\\pi}{\\lambda}, \\quad \\omega = 2\\pi f, \\quad v = \\frac{\\omega}{k}',
          formulaLabel: 'General Progressive Wave Equation',
          example:
            'For y(x,t) = 0.05 sin(80x - 320t), the amplitude is A = 0.05 m, wavenumber k = 80 rad/m (λ = 2π/80 ≈ 0.0785 m), ω = 320 rad/s (f = 50.9 Hz), and wave speed v = 320 / 80 = 4 m/s in the +x direction.',
          examTrap:
            'Students often reverse the direction sign convention: (kx - ωt) travels in the POSITIVE x-direction, while (kx + ωt) travels in the NEGATIVE x-direction!',
          recallQuestion:
            'In which direction does the wave y(x,t) = A sin(ωt + kx) propagate?',
          recallAnswer:
            'It propagates in the negative x-direction (-x direction), because the signs of kx and ωt are identical.',
          isHighYield: true,
          specialType: 'interactive_wave'
        }
      },
      {
        id: 'c_particle_velocity_1d_wave',
        code: 'PROG.02',
        title: 'Particle Velocity vs Wave Speed & Classical 1D Wave Equation',
        shortCue: 'v_y = ∂y/∂t = -v × (∂y/∂x); Classical Wave Equation: ∂²y/∂t² = v² (∂²y/∂x²)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_particle_velocity_slope_law',
            name: 'Slope-Particle Velocity Law',
            symbol: 'v_p',
            formulaLatex: 'v_y = -v_{\\text{wave}} \\times \\left(\\frac{\\partial y}{\\partial x}\\right)',
            memoryCue: 'Particle velocity is negative wave speed times the spatial slope. Positive slope ⟹ particle moves downwards!',
            trapNote: 'Maximum particle velocity is v_y,max = ωA, which can be greater than, equal to, or less than wave speed v!'
          },
          {
            id: 'b_wave_pde',
            name: 'Classical 1D Linear Wave Equation',
            symbol: 'Wave PDE',
            formulaLatex: '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}',
            memoryCue: 'Any function y = f(kx ± ωt) or y = f(x ± vt) satisfies this linear partial differential equation.',
            trapNote: 'Curvature in space (∂²y/∂x²) is proportional to acceleration in time (∂²y/∂t²), linked by v².'
          }
        ],
        detail: {
          keyIdea:
            'It is crucial to distinguish wave velocity v (the constant speed at which the wave profile moves through space) from particle velocity v_y (the time rate of change of displacement of a particular medium particle). Taking the partial time derivative: v_y = ∂y/∂t = -ω A cos(kx - ωt). Taking the spatial derivative gives the slope: ∂y/∂x = k A cos(kx - ωt). Dividing the two yields the fundamental relation: v_y = - (ω/k) (∂y/∂x) = -v_wave × (slope). Differentiating again verifies the classical 1D wave equation: ∂²y/∂t² = v² (∂²y/∂x²).',
          formula: 'v_y = -v \\left(\\frac{\\partial y}{\\partial x}\\right), \\quad \\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}, \\quad v_{y,\\text{max}} = \\omega A',
          formulaLabel: 'Particle Velocity Law & Wave Differential Equation',
          example:
            'If a wave travels to the right (+x) and the wave profile has a positive slope (rising from left to right), the particles at that location have negative velocity (moving downwards).',
          examTrap:
            'Do not equate wave speed v = ω/k with maximum particle speed v_max = ωA! Wave speed depends purely on medium properties, whereas particle speed depends on frequency and amplitude.',
          recallQuestion:
            'What is the ratio of maximum particle velocity to wave velocity for a transverse sinusoidal wave of amplitude A and wavelength λ?',
          recallAnswer:
            'v_p,max / v_wave = (ωA) / (ω/k) = kA = (2π/λ) A = 2π(A/λ).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Speed of a Travelling Wave ──────────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'The Speed of a Travelling Wave',
    shortTitle: 'Wave Speed',
    conceptCue: 'Elastic restoring tension vs inertia v = √(T/μ), Newton-Laplace fluid sound speed, and ideal gas v = √(γRT/M)',
    color: 'emerald',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Superposition Synthesis',
      description: 'When two travelling waves propagate with speed v along the same medium, their waveforms linearly superpose'
    },
    concepts: [
      {
        id: 'c_transverse_string_speed',
        code: 'SPD.01',
        title: 'Transverse Wave Speed on a Stretched String',
        shortCue: 'v = √(T / μ); Governed strictly by restoring tension T and linear mass density μ = m/L',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_string_density_area',
            name: 'Linear Mass Density & Volumetric Density',
            symbol: 'μ',
            formulaLatex: '\\mu = \\frac{m}{L} = \\rho A_{\\text{cross}} = \\rho \\pi r^2 \\implies v = \\sqrt{\\frac{T}{\\pi r^2 \\rho}}',
            memoryCue: 'Thicker strings have higher μ and lower wave speed, which is why bass guitar and piano strings are thicker and wire-wound.',
            trapNote: 'If radius of a wire is doubled at constant tension, speed is halved: v ∝ 1/r.'
          },
          {
            id: 'b_hanging_heavy_rope',
            name: 'Hanging Vertical Rope Speed Gradient',
            symbol: 'v(x)',
            formulaLatex: 'v(x) = \\sqrt{g x}, \\quad t_{\\text{total}} = 2\\sqrt{\\frac{L}{g}}',
            memoryCue: 'For a uniform heavy rope of mass M and length L hanging vertically, tension increases with height: T(x) = (M/L)gx = μgx.',
            trapNote: 'At the bottom end (x = 0), tension is zero, so wave speed is zero! Total travel time to the top is 2√(L/g).'
          }
        ],
        detail: {
          keyIdea:
            'The speed of any mechanical wave is determined by the ratio of an elastic restoring factor to an inertial mass factor: v = √(Elastic property / Inertial property). For a transverse wave on a flexible string under tension T with linear mass density μ (kg/m), the restoring force is provided by tension T and the inertia by μ, giving v = √(T/μ). Wave speed is entirely independent of frequency, wavelength, or amplitude; changing frequency f simply causes wavelength λ to adjust so that v = fλ remains constant.',
          formula: 'v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{T}{\\rho A_{\\text{cross}}}}, \\quad \\mu = \\frac{m}{L}',
          formulaLabel: 'Transverse Wave Speed on a Stretched String',
          example:
            'A steel guitar wire of length 0.65 m and mass 3.25 g (μ = 0.005 kg/m) under tension T = 80 N has wave speed v = √(80 / 0.005) = √16000 ≈ 126.5 m/s.',
          examTrap:
            'If the tension in a string is quadrupled (4T), the wave speed DOUBLES (√4 = 2), NOT quadruples!',
          recallQuestion:
            'A pulse is generated at the bottom of a heavy rope of length L hanging freely from a ceiling. How long does it take for the pulse to reach the top?',
          recallAnswer:
            't = 2 √(L/g). The wave accelerates upwards as v(x) = √(gx), and integrating dt = dx/√(gx) from 0 to L gives 2√(L/g).',
          isHighYield: true
        }
      },
      {
        id: 'c_sound_speed_newton_laplace',
        code: 'SPD.02',
        title: 'Speed of Sound in Fluids & Laplace’s Adiabatic Correction',
        shortCue: 'Newton assumed isothermal B = P (v = 280 m/s); Laplace corrected to adiabatic B = γP (v = √(γRT/M) = 332 m/s)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_newton_isothermal_error',
            name: 'Newton’s Formula & 15% Deficit',
            symbol: 'v_Newton',
            formulaLatex: 'v = \\sqrt{\\frac{B_{\\text{iso}}}{\\rho}} = \\sqrt{\\frac{P}{\\rho}} \\approx 280\\,\\text{m/s}',
            memoryCue: 'Newton assumed sound compressions and rarefactions happen slowly enough for temperature to remain constant (isothermal: PV = const ⟹ B = P).',
            trapNote: 'Measured speed of sound in air at STP is ~332 m/s; Newton’s value was 15% too low!'
          },
          {
            id: 'b_laplace_adiabatic_correction',
            name: 'Laplace’s Adiabatic Model',
            symbol: 'v_Laplace',
            formulaLatex: 'v = \\sqrt{\\frac{B_{\\text{adia}}}{\\rho}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}} \\approx 332\\,\\text{m/s}',
            memoryCue: 'Sound compressions occur so rapidly that no heat can be exchanged (adiabatic: PV^γ = const ⟹ B = γP). For air, γ ≈ 1.4.',
            trapNote: 'Speed of sound depends on absolute temperature T: v ∝ √T. It is strictly independent of atmospheric pressure P at constant T!'
          }
        ],
        detail: {
          keyIdea:
            'Sound is a longitudinal wave whose speed in an extended fluid medium is v = √(B/ρ), where B is bulk modulus and ρ is fluid density. Newton assumed the rapid compressions and rarefactions occur isothermally (B = P), predicting v = √(P/ρ) ≈ 280 m/s at STP (15% below experimental 332 m/s). Laplace recognized that sound vibrations are so fast and air such a poor thermal conductor that no heat exchange occurs, making the process strictly adiabatic: B_adia = γP. Hence, v = √(γP/ρ) = √(γRT/M). For air (diatomic, γ = 1.4, M = 29 g/mol) at 0°C, v ≈ 332 m/s, matching experimental data perfectly!',
          formula: 'v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}}, \\quad v \\propto \\sqrt{T}',
          formulaLabel: 'Laplace’s Adiabatic Sound Speed in Gases',
          example:
            'At T = 300 K (27°C), sound speed in air is v = 332 × √(300/273) ≈ 348 m/s.',
          examTrap:
            'Changing atmospheric pressure P at constant temperature does NOT change the speed of sound! Since P/ρ = RT/M = constant at constant T, an increase in pressure produces an exact proportional increase in density ρ, leaving v unchanged.',
          recallQuestion:
            'Why does sound travel faster in moist (humid) air than in dry air at the same temperature and pressure?',
          recallAnswer:
            'Water vapor (M_H2O = 18 g/mol) is lighter than dry air (M_air ≈ 29 g/mol). Humid air has lower density ρ than dry air, and since v = √(γP/ρ), lower density increases wave speed.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: The Principle of Superposition of Waves ─────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: 'The Principle of Superposition of Waves',
    shortTitle: 'Superposition & Interference',
    conceptCue: 'Linear algebraic wave addition, two-wave interference, standing waves, nodes/antinodes, and fixed-string harmonics',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Boundary Constraints',
      description: 'Superposition of incident and reflected waves at physical boundaries creates quantized standing wave normal modes'
    },
    concepts: [
      {
        id: 'c_linear_superposition_interference',
        code: 'SUP.01',
        title: 'Principle of Superposition & Two-Wave Interference',
        shortCue: 'y_res(x,t) = y₁(x,t) + y₂(x,t); Resultant amplitude A_R = √(A₁² + A₂² + 2A₁A₂ cos Δφ)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_constructive_destructive',
            name: 'Interference Extremes',
            symbol: 'A_max / A_min',
            formulaLatex: 'A_{\\text{max}} = A_1 + A_2 \\quad (\\Delta\\phi = 2n\\pi), \\quad A_{\\text{min}} = |A_1 - A_2| \\quad (\\Delta\\phi = (2n+1)\\pi)',
            memoryCue: 'Constructive interference: path diff Δx = nλ. Destructive interference: path diff Δx = (n + 1/2)λ.',
            trapNote: 'Wave intensity I is proportional to amplitude squared: I ∝ A². Thus I_max = (A₁ + A₂)² and I_min = (A₁ - A₂)².'
          }
        ],
        detail: {
          keyIdea:
            'The principle of superposition states that when two or more wave pulses or continuous waves travel simultaneously through an elastic medium, the resultant net displacement of any medium particle at any instant is the vector (algebraic for 1D) sum of the displacements that would have been caused by each individual wave independently: y_net(x,t) = y₁(x,t) + y₂(x,t). When two sinusoidal waves of identical frequency ω and wavelength λ interfere with phase difference Δφ, the resultant wave has amplitude A_R = √(A₁² + A₂² + 2A₁A₂ cos Δφ).',
          formula: 'y_{\\text{net}} = y_1 + y_2, \\quad A_R = \\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos(\\Delta\\phi)}, \\quad I \\propto A_R^2',
          formulaLabel: 'Linear Superposition & Resultant Interference Amplitude',
          example:
            'Two identical sound sources of amplitude A and frequency f interfere with phase difference Δφ = 2π/3 (120°). The resultant amplitude is A_R = √(A² + A² + 2A² cos 120°) = √(2A² - A²) = A.',
          examTrap:
            'Superposition is linear only for small-amplitude linear elastic disturbances. High-intensity non-linear shock waves (like sonic booms) violate linear superposition.',
          recallQuestion:
            'What is the ratio of maximum intensity to minimum intensity when two waves of amplitudes A₁ = 3A and A₂ = A interfere?',
          recallAnswer:
            'I_max / I_min = (A₁ + A₂)² / (A₁ - A₂)² = (3A + A)² / (3A - A)² = (4A)² / (2A)² = 16 / 4 = 4 : 1.',
          isHighYield: true
        }
      },
      {
        id: 'c_standing_waves_nodes_antinodes',
        code: 'SUP.02',
        title: 'Standing Waves on a Stretched String & Quantized Harmonics',
        shortCue: 'y(x,t) = 2A sin(kx) cos(ωt); Nodes at x = n(λ/2); Antinodes at x = (2n-1)(λ/4); f_n = nv/(2L)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_standing_wave_derivation',
            name: 'Opposing Wave Superposition',
            symbol: 'y(x,t)',
            formulaLatex: 'y_1 = A \\sin(kx - \\omega t), \\quad y_2 = -A \\sin(kx + \\omega t) \\implies y = [2A \\sin(kx)] \\cos(\\omega t)',
            memoryCue: 'Standing waves do NOT travel through space; their spatial profile 2A sin(kx) and temporal oscillation cos(ωt) are completely factored.',
            trapNote: 'Standing waves transport NO net energy through space because energy remains trapped between adjacent nodes!'
          },
          {
            id: 'b_fixed_string_harmonics',
            name: 'Fixed-End String Harmonics',
            symbol: 'f_n',
            formulaLatex: 'L = n \\frac{\\lambda_n}{2} \\implies f_n = n \\frac{v}{2L} = \\frac{n}{2L} \\sqrt{\\frac{T}{\\mu}} \\quad (n = 1, 2, 3, \\dots)',
            memoryCue: 'All integer harmonics (1st, 2nd, 3rd, ...) are allowed for a string clamped at both ends.',
            trapNote: 'The distance between two consecutive nodes is λ/2, and the distance between a node and adjacent antinode is λ/4.'
          }
        ],
        detail: {
          keyIdea:
            'When two identical harmonic waves of equal amplitude A, wavelength λ, and frequency ω travel in opposite directions along a medium, their superposition produces a standing (or stationary) wave: y(x,t) = [2A sin(kx)] cos(ωt). The medium particles oscillate in SHM with position-dependent amplitude 2A|sin(kx)|. Points of zero displacement at all times are Nodes (kx = nπ ⟹ x = nλ/2). Points of maximum oscillation amplitude (2A) are Antinodes (kx = (n - ½)π ⟹ x = (2n - 1)λ/4). For a string of length L clamped at both ends, boundary conditions require nodes at x = 0 and x = L, quantizing permitted frequencies to f_n = nv / (2L).',
          formula: 'y(x,t) = 2A \\sin(kx) \\cos(\\omega t), \\quad f_n = n \\frac{v}{2L} = \\frac{n}{2L} \\sqrt{\\frac{T}{\\mu}} \\quad (n = 1, 2, 3, \\dots)',
          formulaLabel: 'Standing Wave Equation & Fixed-End Harmonics',
          example:
            'The fundamental frequency of a violin string is f₁ = v / (2L). The 2nd harmonic (1st overtone) is f₂ = 2f₁ = v/L, and has one central node and two antinodes.',
          examTrap:
            'All particles between two consecutive nodes oscillate in phase with one another; particles in adjacent segments separated by a node oscillate in opposite phase (phase difference of π)!',
          recallQuestion:
            'What is the distance between two consecutive nodes in a standing wave with wavelength λ?',
          recallAnswer:
            'The distance between two consecutive nodes (or two consecutive antinodes) is λ/2.',
          isHighYield: true,
          specialType: 'standing_wave'
        }
      }
    ]
  },

  /* ── Module 05: Reflection of Waves ─────────────────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Reflection of Waves & Organ Pipe Resonance',
    shortTitle: 'Wave Reflection & Pipes',
    conceptCue: 'Rigid boundary phase reversal (π rad), free-end reflection, open/closed organ pipes, and acoustic impedance',
    color: 'rose',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Frequency Mismatch',
      description: 'When two acoustic sources reflect and superpose with slightly mismatched frequencies, beats emerge'
    },
    concepts: [
      {
        id: 'c_boundary_reflection_phase',
        code: 'REF.01',
        title: 'Rigid vs Free Boundary Reflection & Phase Inversion',
        shortCue: 'Fixed/Rigid End: Phase reversal by π (180°); Free/Open End: Zero phase change',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_rigid_boundary_rule',
            name: 'Rigid Boundary (Fixed End)',
            symbol: 'y_r(x,t)',
            formulaLatex: 'y_i = A \\sin(kx - \\omega t) \\implies y_r = -A \\sin(-kx - \\omega t) = -A \\sin(kx + \\omega t)',
            memoryCue: 'At a rigid wall, total displacement must be zero (node). The reflected pulse is upside down (phase inversion of π).',
            trapNote: 'Crest reflects as a trough at a rigid boundary.'
          },
          {
            id: 'b_free_boundary_rule',
            name: 'Free Boundary (Open End)',
            symbol: 'y_r(x,t)',
            formulaLatex: 'y_i = A \\sin(kx - \\omega t) \\implies y_r = A \\sin(-kx - \\omega t) = A \\sin(kx + \\omega t)',
            memoryCue: 'At a free ring or open pipe end, slope ∂y/∂x is zero (antinode). The reflected pulse returns upright with 0 phase change.',
            trapNote: 'Crest reflects as a crest at a free boundary.'
          }
        ],
        detail: {
          keyIdea:
            'When a wave travelling in a medium hits a boundary, part or all of it reflects back. At a rigid (fixed) boundary, the boundary exerts an equal and opposite reaction force by Newton’s 3rd law, inverting the reflected wave: the phase changes by π radians (180°). At an open (free) boundary, the boundary moves freely, creating a displacement antinode: the reflected wave undergoes zero phase change (Δφ = 0). Across a junction of two strings, reflection from denser (heavier) medium causes a π phase shift, while reflection from rarer (lighter) medium causes 0 phase shift.',
          formula: 'y_{\\text{rigid reflected}} = -A \\sin(kx + \\omega t), \\quad y_{\\text{free reflected}} = A \\sin(kx + \\omega t)',
          formulaLabel: 'Boundary Reflection Phase Change Equations',
          example:
            'When a transverse crest on a light string strikes a knot connecting it to a heavy rope, it reflects back as a trough (inverted by π), while the transmitted pulse in the heavy rope remains a crest (no phase inversion).',
          examTrap:
            'Transmission through any boundary NEVER involves a phase inversion! Only reflection from a denser medium induces a π phase shift.',
          recallQuestion:
            'What is the phase difference between an incident pulse and its reflected pulse when reflecting from a rigid wall?',
          recallAnswer:
            'Phase difference is π radians (180°); the reflected pulse is completely inverted.',
          isHighYield: true
        }
      },
      {
        id: 'c_organ_pipes_resonance',
        code: 'REF.02',
        title: 'Organ Pipes: Open vs Closed & End Correction',
        shortCue: 'Open Pipe: All harmonics f_n = n v/(2L); Closed Pipe: ONLY odd harmonics f_n = (2n-1) v/(4L)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_open_organ_pipe',
            name: 'Open Organ Pipe (Both Ends Open)',
            symbol: 'f_n,open',
            formulaLatex: 'f_n = n \\frac{v}{2L} = n f_1 \\quad (n = 1, 2, 3, 4, \\dots)',
            memoryCue: 'Both ends are displacement antinodes! All integer multiples of the fundamental frequency are present, giving a rich timbre.',
            trapNote: 'An open pipe of length L has the exact same fundamental frequency as a string of length L clamped at both ends.'
          },
          {
            id: 'b_closed_organ_pipe',
            name: 'Closed Organ Pipe (One End Closed)',
            symbol: 'f_n,closed',
            formulaLatex: 'f_n = (2n - 1) \\frac{v}{4L} = (2n - 1) f_1 \\quad (n = 1, 2, 3, \\dots)',
            memoryCue: 'Closed end is a node; open end is an antinode. ONLY ODD harmonics (1st, 3rd, 5th, ...) exist!',
            trapNote: 'An open pipe of length L has TWICE the fundamental frequency of a closed pipe of the same length: f_open = 2 f_closed.'
          },
          {
            id: 'b_end_correction_rayleigh',
            name: 'Rayleigh End Correction',
            symbol: 'e ≈ 0.6r',
            formulaLatex: 'L_{\\text{eff, closed}} = L + e, \\quad L_{\\text{eff, open}} = L + 2e \\quad (e \\approx 0.6 r)',
            memoryCue: 'Sound waves reflect slightly outside the physical open lip of the pipe by an extra distance e ≈ 0.6r (where r is pipe radius).',
            trapNote: 'Open pipe has TWO open ends, so effective length is L + 2(0.6r) = L + 1.2r!'
          }
        ],
        detail: {
          keyIdea:
            'Organ pipes are acoustic air columns where longitudinal sound waves reflect at the ends to establish standing waves. At an open end, air molecules move freely, forming a displacement antinode (pressure node). At a closed end, air cannot move, forming a displacement node (pressure antinode). In an open organ pipe (both ends open), standing wave boundary conditions require antinodes at both ends, yielding L = n(λ/2) ⟹ f_n = n v / (2L) (all integer harmonics 1, 2, 3, ... exist). In a closed organ pipe (one end closed, one open), L = (2n - 1)(λ/4) ⟹ f_n = (2n - 1) v / (4L) (only odd harmonics 1, 3, 5, ... exist).',
          formula: 'f_{n,\\text{open}} = n \\frac{v}{2L}, \\quad f_{n,\\text{closed}} = (2n - 1) \\frac{v}{4L}, \\quad e \\approx 0.6 r',
          formulaLabel: 'Organ Pipe Natural Harmonic Frequencies',
          example:
            'A closed organ pipe of length L = 20 cm in air (v = 340 m/s) has fundamental frequency f₁ = v / (4L) = 340 / (4 × 0.20) = 425 Hz. Its first overtone is the 3rd harmonic: f₃ = 3 × 425 = 1275 Hz (the 2nd harmonic 850 Hz does not exist).',
          examTrap:
            'For a closed pipe, the "1st overtone" is the THIRD harmonic (3f₁), the "2nd overtone" is the FIFTH harmonic (5f₁)! Never confuse harmonic number with overtone number.',
          recallQuestion:
            'If an open organ pipe and a closed organ pipe have the exact same physical length L, what is the ratio of their fundamental frequencies?',
          recallAnswer:
            'f_open / f_closed = [v / (2L)] / [v / (4L)] = 2 : 1. The open pipe has twice the fundamental frequency of the closed pipe.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Beats & Acoustic Superposition ──────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Beats & Acoustic Superposition',
    shortTitle: 'Acoustic Beats',
    conceptCue: 'Carrier frequency, envelope modulation, beat frequency f_beat = |f₁ - f₂|, and tuning fork diagnostics',
    color: 'amber',
    iconName: 'Volume2',
    outgoingProposition: {
      targetModuleId: 'm1',
      label: 'Full Wave Synthesis',
      description: 'Acoustic beats complete the physical synthesis of wave motion, returning to periodic variations of sound intensity'
    },
    concepts: [
      {
        id: 'c_beats_mathematical_derivation',
        code: 'BET.01',
        title: 'Mathematical Derivation of Beats & Modulation Envelope',
        shortCue: 'y(t) = 2A cos[π(f₁ - f₂)t] sin[π(f₁ + f₂)t]; Beat frequency f_beat = |f₁ - f₂|',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_sum_to_product',
            name: 'Sum-to-Product Trigonometric Identity',
            symbol: 'y_total(t)',
            formulaLatex: 'y_1 + y_2 = A \\sin(2\\pi f_1 t) + A \\sin(2\\pi f_2 t) = \\left[2A \\cos\\left(2\\pi \\frac{f_1 - f_2}{2} t\\right)\\right] \\sin\\left(2\\pi \\frac{f_1 + f_2}{2} t\\right)',
            memoryCue: 'The rapid carrier oscillates at average frequency (f₁ + f₂)/2, modulated by an amplitude envelope varying at (f₁ - f₂)/2.',
            trapNote: 'Since loudness (intensity) is proportional to amplitude squared, intensity peaks TWICE per envelope cycle, giving f_beat = |f₁ - f₂|.'
          },
          {
            id: 'b_persistence_hearing',
            name: 'Persistence of Hearing Limit',
            symbol: 'f_beat ≤ 10 Hz',
            formulaLatex: '\\Delta f \\le 10\\,\\text{Hz} \\implies \\Delta t \\ge 0.1\\,\\text{s}',
            memoryCue: 'The human ear cannot distinguish individual beats if frequency difference exceeds 10 Hz due to persistence of hearing.',
            trapNote: 'When Δf > 10 Hz, the ear perceives a harsh rough dissonance rather than periodic waxing and waning.'
          }
        ],
        detail: {
          keyIdea:
            'When two sound waves of equal amplitude A and slightly different frequencies f₁ and f₂ travel in the same direction, their superposition produces a periodic variation in sound intensity known as beats. Using the trigonometric identity sin α + sin β = 2 cos((α - β)/2) sin((α + β)/2), the resultant displacement is y(t) = [2A cos(2π (Δf/2) t)] sin(2π f_avg t). The amplitude envelope modulates with frequency Δf/2 = |f₁ - f₂|/2. Because maximum loudness occurs at both positive and negative peaks of the envelope (cos² = 1), the intensity waxes and wanes with beat frequency f_beat = |f₁ - f₂|.',
          formula: 'y(t) = 2A \\cos\\left(\\pi (f_1 - f_2) t\\right) \\sin\\left(\\pi (f_1 + f_2) t\\right), \\quad f_{\\text{beat}} = |f_1 - f_2|',
          formulaLabel: 'Acoustic Beat Waveform & Beat Frequency',
          example:
            'Two tuning forks of frequencies f₁ = 256 Hz and f₂ = 260 Hz sounded together produce f_beat = |256 - 260| = 4 beats per second (a waxing-waning cycle every 0.25 s).',
          examTrap:
            'The envelope frequency is (f₁ - f₂)/2, but the BEAT FREQUENCY is |f₁ - f₂|! Do not divide by 2 when asked for the number of beats heard per second.',
          recallQuestion:
            'What is the time interval between a maximum sound intensity (waxing) and the immediately following minimum sound intensity (waning)?',
          recallAnswer:
            'The time interval between consecutive waxing and waning is half the beat period: Δt = T_beat / 2 = 1 / (2|f₁ - f₂|).',
          isHighYield: true,
          specialType: 'beats_envelope'
        }
      },
      {
        id: 'c_tuning_fork_diagnostics',
        code: 'BET.02',
        title: 'Tuning Fork Diagnostics: Wax Loading vs Metal Filing',
        shortCue: 'Loading with wax increases inertia ⟹ frequency DECREASES; Filing prongs decreases mass ⟹ frequency INCREASES',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_waxing_prongs',
            name: 'Wax Loading Rule',
            symbol: 'f_loaded < f_original',
            formulaLatex: 'f \\propto \\sqrt{\\frac{k}{m}} \\implies m \\uparrow \\implies f \\downarrow',
            memoryCue: 'Adding wax adds mass to the oscillating prongs, decreasing its natural vibrational frequency.',
            trapNote: 'If original beat count was 4 bpm and after waxing it becomes 2 bpm, the original frequency was HIGHER than the standard.'
          },
          {
            id: 'b_filing_prongs',
            name: 'Prong Filing Rule',
            symbol: 'f_filed > f_original',
            formulaLatex: 'm \\downarrow \\implies f \\uparrow',
            memoryCue: 'Filing the prongs removes metal mass, increasing its vibrational frequency.',
            trapNote: 'Always write down both possibilities (f_unknown = f_known ± f_beat) before and after the modification to eliminate the incorrect branch.'
          }
        ],
        detail: {
          keyIdea:
            'A tuning fork prongs vibrate like cantilever beams with frequency f ∝ √(k/m). When a tuning fork is loaded with a small amount of wax, its mass increases, causing its frequency to decrease (f_new < f_old). When its prongs are filed, metal is removed, decreasing its mass and causing its frequency to increase (f_new > f_old). By observing whether the beat frequency increases or decreases after waxing or filing, the exact unknown frequency of a fork can be unambiguously identified from the two initial candidates: f_unknown = f_known ± f_beat.',
          formula: 'f_{\\text{loaded}} < f_{\\text{original}}, \\quad f_{\\text{filed}} > f_{\\text{original}}, \\quad f_{\\text{unknown}} = f_{\\text{known}} \\pm f_{\\text{beat}}',
          formulaLabel: 'Tuning Fork Frequency Modification Rules',
          example:
            'A fork A of unknown frequency produces 5 beats/s with standard fork B (256 Hz). Thus, f_A = 251 or 261 Hz. When fork A is loaded with wax, the beat frequency decreases to 2 beats/s. Since waxing decreases frequency (f_A drops), if f_A was 261, dropping it brings it closer to 256 (beat count decreases from 5 to 2). If f_A was 251, dropping it would move it further from 256 (beat count would increase to 7). Hence, f_A = 261 Hz!',
          examTrap:
            'Always verify whether the beat frequency decreased or increased. If waxing causes beat frequency to drop to zero and then increase, the frequency crossed over the standard frequency!',
          recallQuestion:
            'A tuning fork of unknown frequency gives 4 beats/s with a 300 Hz fork. When filed, it produces 6 beats/s. What is its original frequency?',
          recallAnswer:
            'Candidates: 296 or 304 Hz. Filing increases frequency. If 304 Hz, increasing it increases beats (304 → 306, beats = 6). If 296 Hz, increasing it would decrease beats (296 → 298, beats = 2). Therefore, original frequency was 304 Hz.',
          isHighYield: true,
          specialType: 'interactive_beats'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Progressive Wave Function (+x direction)',
    formulaLatex: 'y(x,t) = A \\sin(kx - \\omega t + \\phi)',
    condition: 'Undamped harmonic wave travelling towards positive x',
    notes: 'k = 2π/λ (rad/m); ω = 2πf (rad/s); v = ω/k (m/s)',
    category: 'Progressive Waves & Kinematics'
  },
  {
    name: 'Wavenumber & Phase Velocity Relation',
    formulaLatex: 'k = \\frac{2\\pi}{\\lambda}, \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}, \\quad v = \\frac{\\omega}{k} = f \\lambda',
    condition: 'Any progressive wave in non-dispersive medium',
    notes: 'v is the speed of propagation of the phase profile',
    category: 'Progressive Waves & Kinematics'
  },
  {
    name: 'Phase Difference from Path & Time Lag',
    formulaLatex: '\\Delta\\phi = \\frac{2\\pi}{\\lambda} \\Delta x = k \\Delta x, \\quad \\Delta\\phi = \\frac{2\\pi}{T} \\Delta t = \\omega \\Delta t',
    condition: 'Phase shift between two points or time intervals',
    notes: 'Path difference of λ corresponds to phase shift of 2π rad',
    category: 'Progressive Waves & Kinematics'
  },
  {
    name: 'Particle Velocity vs Wave Slope Law',
    formulaLatex: 'v_y = \\frac{\\partial y}{\\partial t} = -v_{\\text{wave}} \\left(\\frac{\\partial y}{\\partial x}\\right)',
    condition: 'Particle velocity in terms of wave speed and spatial gradient',
    notes: 'v_y,max = ωA; Particle moves opposite to the sign of the slope',
    category: 'Progressive Waves & Kinematics'
  },
  {
    name: 'Classical 1D Linear Wave Equation',
    formulaLatex: '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}',
    condition: 'Linear, non-dispersive medium',
    notes: 'Satisfied by any wave function of the form y = f(x ∓ vt)',
    category: 'Progressive Waves & Kinematics'
  },
  {
    name: 'Transverse Wave Speed on a String',
    formulaLatex: 'v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{T}{\\rho A_{\\text{cross}}}}',
    condition: 'Flexible uniform string under tension T with linear mass density μ',
    notes: 'μ = m/L = ρ π r²; Speed depends purely on medium properties',
    category: 'Wave Speed & Medium Elasticity'
  },
  {
    name: 'Sound Speed in Fluids (Newton-Laplace)',
    formulaLatex: 'v = \\sqrt{\\frac{B}{\\rho}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}}',
    condition: 'Adiabatic compressions in ideal gas (Laplace model)',
    notes: 'Newton isothermal B = P failed by 15%; Laplace adiabatic B = γP matches',
    category: 'Wave Speed & Medium Elasticity'
  },
  {
    name: 'Sound Speed Temperature Scaling',
    formulaLatex: 'v(T) = v_0 \\sqrt{\\frac{T}{T_0}} \\approx v_0 + 0.61 t \\quad (t \\text{ in } ^\\circ\\text{C})',
    condition: 'Sound speed in gas as a function of temperature',
    notes: 'v ∝ √T (T in Kelvin); In air, speed increases by ~0.61 m/s per °C',
    category: 'Wave Speed & Medium Elasticity'
  },
  {
    name: 'Resultant Interference Amplitude',
    formulaLatex: 'A_R = \\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos(\\Delta\\phi)}',
    condition: 'Superposition of two waves of equal frequency with phase shift Δφ',
    notes: 'Constructive: Δφ = 2nπ (A_max = A₁ + A₂); Destructive: Δφ = (2n+1)π',
    category: 'Superposition & Standing Waves'
  },
  {
    name: 'Standing Wave Function',
    formulaLatex: 'y(x,t) = [2A \\sin(kx)] \\cos(\\omega t)',
    condition: 'Superposition of two identical waves travelling in opposite directions',
    notes: 'Nodes at sin(kx) = 0 ⟹ x = n(λ/2); Antinodes at |sin(kx)| = 1',
    category: 'Superposition & Standing Waves'
  },
  {
    name: 'Fixed String Natural Harmonics',
    formulaLatex: 'f_n = n \\frac{v}{2L} = \\frac{n}{2L} \\sqrt{\\frac{T}{\\mu}} \\quad (n = 1, 2, 3, \\dots)',
    condition: 'String of length L clamped at both ends (nodes at boundaries)',
    notes: 'All integer harmonics present; Distance between nodes = λ/2',
    category: 'Superposition & Standing Waves'
  },
  {
    name: 'Rigid Boundary Phase Inversion',
    formulaLatex: 'y_{\\text{reflected}} = -A \\sin(kx + \\omega t) = A \\sin(kx + \\omega t + \\pi)',
    condition: 'Reflection from a rigid fixed boundary (denser medium)',
    notes: 'Phase changes by π radians (180°); Crest reflects as trough',
    category: 'Boundary Reflection & Acoustic Beats'
  },
  {
    name: 'Open Organ Pipe Harmonics (Both Ends Open)',
    formulaLatex: 'f_n = n \\frac{v}{2L} = n f_1 \\quad (n = 1, 2, 3, 4, \\dots)',
    condition: 'Organ pipe open at both ends (displacement antinodes at ends)',
    notes: 'All harmonics present (odd and even); Rich musical timbre',
    category: 'Boundary Reflection & Acoustic Beats'
  },
  {
    name: 'Closed Organ Pipe Harmonics (One End Closed)',
    formulaLatex: 'f_n = (2n - 1) \\frac{v}{4L} = (2n - 1) f_1 \\quad (n = 1, 2, 3, \\dots)',
    condition: 'Organ pipe closed at one end (node at closed end, antinode at open)',
    notes: 'ONLY odd harmonics exist (1st, 3rd, 5th, ...); f_1,closed = v/(4L)',
    category: 'Boundary Reflection & Acoustic Beats'
  },
  {
    name: 'Acoustic Beat Frequency',
    formulaLatex: 'f_{\\text{beat}} = |f_1 - f_2|, \\quad T_{\\text{beat}} = \\frac{1}{|f_1 - f_2|}',
    condition: 'Superposition of two acoustic sources with slightly different frequencies',
    notes: 'Human ear distinguishes beats if f_beat ≤ 10 Hz (persistence of hearing)',
    category: 'Boundary Reflection & Acoustic Beats'
  },
  {
    name: 'Rayleigh End Correction for Pipes',
    formulaLatex: 'e \\approx 0.6 r, \\quad L_{\\text{eff, closed}} = L + 0.6r, \\quad L_{\\text{eff, open}} = L + 1.2r',
    condition: 'Resonating pipe with open circular boundary of radius r',
    notes: 'Accounts for acoustic reflections occurring slightly outside the pipe lip',
    category: 'Boundary Reflection & Acoustic Beats'
  }
];

/* ── 6 Cross-Concept Scientific Bridges ─────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_wave_elastic_shear_bulk',
    sourceId: 'c_wave_types_polarization',
    targetId: 'c_elastic_moduli',
    sourceModuleId: 'm1',
    targetModuleId: 'chapter8_m4',
    label: 'Shear and Bulk Elastic Moduli (Ch 8)',
    relationship: 'Transverse wave speed v = √(G/ρ) and longitudinal speed v = √(B/ρ) depend directly on the elastic shear (G) and bulk (B) moduli defined in Chapter 8',
    significance: 'Unifies solid state elasticity with the microscopic restoring forces driving wave propagation.'
  },
  {
    id: 'link_fluid_acoustic_pressure',
    sourceId: 'c_crests_compressions',
    targetId: 'c_hydrostatic_pressure',
    sourceModuleId: 'm1',
    targetModuleId: 'chapter9_m1',
    label: 'Fluid Pressure & Bulk Modulus (Ch 9)',
    relationship: 'Acoustic overpressure ΔP = -B (∂y/∂x) establishes that sound waves represent dynamic perturbations around static fluid pressure P₀',
    significance: 'Connects continuum fluid mechanics in Chapter 9 to high-frequency acoustic wave dynamics in Chapter 14.'
  },
  {
    id: 'link_sound_temperature_scaling',
    sourceId: 'c_sound_speed_newton_laplace',
    targetId: 'c_ideal_gas_temperature',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter10_m3',
    label: 'Ideal Gas Law & Absolute Temperature (Ch 10)',
    relationship: 'Speed of sound in gases v = √(γRT/M) scales with absolute temperature T, explaining why musical pipes sharpen in warm weather',
    significance: 'Bridges Chapter 10 thermal properties with acoustic propagation speed in gases.'
  },
  {
    id: 'link_laplace_adiabatic_first_law',
    sourceId: 'c_sound_speed_newton_laplace',
    targetId: 'c_adiabatic_process',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter11_m7',
    label: 'Adiabatic Process & Poisson Law (Ch 11)',
    relationship: 'Laplace adiabatic bulk modulus B_adia = γP arises from rapid expansion without heat transfer (dQ = 0 ⟹ PV^γ = const)',
    significance: 'Demonstrates a direct macroscopic consequence of Chapter 11 First Law thermodynamics on wave speed.'
  },
  {
    id: 'link_sound_molecular_speed_ktg',
    sourceId: 'c_sound_speed_newton_laplace',
    targetId: 'c_speed_hierarchy_triad',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter12_m4',
    label: 'Kinetic Theory Speed Triad (Ch 12)',
    relationship: 'Speed of sound v = √(γRT/M) is fundamentally bounded by molecular thermal speed: v_sound = √(γ/3) v_rms ≈ 0.68 v_rms',
    significance: 'Reveals that pressure waves cannot propagate faster than the random thermal speeds of the colliding gas molecules.'
  },
  {
    id: 'link_wave_particle_shm_kinematics',
    sourceId: 'c_progressive_wave_equation',
    targetId: 'c_shm_definition_differential',
    sourceModuleId: 'm2',
    targetModuleId: 'chapter13_m2',
    label: 'Simple Harmonic Motion Kinematics (Ch 13)',
    relationship: 'Holding spatial coordinate x fixed in y(x,t) = A sin(kx - ωt) shows that every medium particle executes pure SHM with acceleration a_y = -ω²y',
    significance: 'Connects Chapter 13 harmonic oscillator dynamics as the elementary building block of Chapter 14 continuous waves.'
  }
];

/* ── 5 Micro-Challenge Questions (Exam Traps) ─────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Wave Speed vs Particle Speed Fallacy',
    topic: 'Wave Speed vs Particle Velocity',
    prompt:
      'A sinusoidal wave of amplitude A = 2 cm and wavelength λ = 20 cm travels along a string at wave speed v = 10 m/s. What is the maximum speed of a particle of the string, and how does it compare to the wave speed?',
    hint: 'Use v_p,max = ωA, with ω = 2πf = 2π(v/λ).',
    solution:
      'v_p,max = 6.28 m/s (less than wave speed)! Angular frequency is ω = 2π (v/λ) = 2π (10 / 0.20) = 100π rad/s. Maximum particle speed is v_p,max = ωA = (100π rad/s) × (0.02 m) = 2π ≈ 6.28 m/s. Medium particles do NOT move at wave speed (10 m/s); they oscillate in SHM with maximum speed 6.28 m/s.',
    conceptRef: 'c_particle_velocity_1d_wave'
  },
  {
    id: 2,
    title: 'Atmospheric Pressure vs Sound Speed Trap',
    topic: 'Sound Speed Pressure Independence',
    prompt:
      'A barometer reading in a physics laboratory rises from 74 cm of Hg to 76 cm of Hg while the temperature remains strictly constant at 25°C. By what percentage does the speed of sound in the laboratory change?',
    hint: 'Examine Laplace’s formula v = √(γP/ρ). When pressure P changes at constant temperature T, what happens to density ρ?',
    solution:
      'The speed of sound changes by EXACTLY 0% (remains completely unchanged)! For an ideal gas at constant temperature, P/ρ = RT/M = constant. When pressure increases by 2.7%, density increases by the exact same 2.7%, keeping the ratio P/ρ and therefore wave speed v = √(γP/ρ) invariant.',
    conceptRef: 'c_sound_speed_newton_laplace'
  },
  {
    id: 3,
    title: 'Closed vs Open Organ Pipe Harmonics',
    topic: 'Organ Pipe Normal Modes',
    prompt:
      'A closed organ pipe has fundamental frequency f_closed = 200 Hz. Can this pipe produce a resonance note at 600 Hz? Can it produce a resonance note at 800 Hz?',
    hint: 'Recall which harmonic multiples exist in a closed organ pipe: odd only, or all integers?',
    solution:
      'It CAN produce 600 Hz, but CANNOT produce 800 Hz! A closed organ pipe produces ONLY odd harmonics: f_n = (2n - 1) f₁ = 200 Hz (1st), 600 Hz (3rd), 1000 Hz (5th), etc. The 4th harmonic (800 Hz = 4 × 200 Hz) is an even harmonic and is physically impossible in a closed pipe.',
    conceptRef: 'c_organ_pipes_resonance'
  },
  {
    id: 4,
    title: 'Tuning Fork Waxing Diagnostic',
    topic: 'Tuning Fork Frequency & Beats',
    prompt:
      'A tuning fork A of unknown frequency produces 4 beats/s when sounded with a standard fork of frequency 288 Hz. When fork A is loaded with a small piece of wax, the beat frequency becomes 2 beats/s. What is the original frequency of fork A?',
    hint: 'Loading with wax increases mass and DECREASES frequency. Test both candidates: 284 Hz and 292 Hz.',
    solution:
      'Original frequency was 292 Hz! Candidates: 288 ± 4 = 284 Hz or 292 Hz. Waxing increases prong mass and decreases frequency (f_A drops). If f_A was 292 Hz, dropping its frequency brings it closer to 288 Hz, decreasing the beat difference from 4 to 2 (matches observation). If f_A was 284 Hz, dropping it would move it further from 288 Hz, increasing beats to 6. Thus, f_A = 292 Hz.',
    conceptRef: 'c_tuning_fork_diagnostics'
  },
  {
    id: 5,
    title: 'Rigid Boundary Reflection Phase Jump',
    topic: 'Wave Reflection Phase Inversion',
    prompt:
      'A transverse wave pulse y(x,t) = 0.02 sin(5x - 40t) travelling along a string is reflected from a rigid fixed boundary at x = 0. What is the mathematical expression for the reflected wave pulse?',
    hint: 'Reflection at a fixed end induces a π radian (180°) phase shift and reverses the direction of propagation.',
    solution:
      'y_reflected(x,t) = -0.02 sin(5x + 40t) [or 0.02 sin(5x + 40t + π)]! Reversing direction flips the sign of the temporal term to +40t (travelling in -x direction). The rigid boundary reaction flips the amplitude sign to -0.02 (phase jump of π).',
    conceptRef: 'c_boundary_reflection_phase'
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
