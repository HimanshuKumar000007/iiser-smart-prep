import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Maximize2,
  Minimize2,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldAlert,
  Brain,
  Lightbulb,
  Layers,
  Compass,
  FileCheck2,
  RotateCcw
} from 'lucide-react';
import katex from 'katex';

interface MisconceptionItem {
  id: string;
  category: 'dimensional' | 'sigfigs' | 'error' | 'instruments';
  categoryLabel: string;
  title: string;
  shortTrap: string;
  myth: string;
  danger: string;
  reality: string;
  latexProof?: string;
  exampleProblem: {
    question: string;
    trapAnswer: string;
    correctAnswer: string;
    explanation: string;
  };
}

const MISCONCEPTIONS_DATA: MisconceptionItem[] = [
  {
    id: 'trap_dim_1',
    category: 'dimensional',
    categoryLabel: 'Dimensional Analysis',
    title: 'Can Dimensional Analysis Find All Numerical Constants?',
    shortTrap: 'Can find all constants',
    myth: 'Students assume that dimensional analysis can completely derive any physical law, including its dimensionless numerical constants (like 2π, 1/2, or 4π/3).',
    danger: 'In IISER IAT and NEST, questions often ask whether a formula can be deduced strictly by dimensions. If the relation contains dimensionless numbers or transcendental functions (sin, cos, log, exp), dimensional analysis alone cannot determine the coefficient or functional form.',
    reality: 'Dimensional analysis is based solely on equating powers of base dimensions [M], [L], [T]. Pure numbers like 2π or 1/2 have dimension [M⁰L⁰T⁰] and therefore cannot be derived without dynamic differential equations or experimental calibration.',
    latexProof: 'T = 2\\pi \\sqrt{\\frac{l}{g}} \\implies [T] = [l]^x [g]^y \\implies x = \\frac{1}{2},\\; y = -\\frac{1}{2} \\implies T = k \\sqrt{\\frac{l}{g}}',
    exampleProblem: {
      question: 'Which of the following equations CANNOT be fully derived using dimensional analysis alone?\n(A) Time period of simple pendulum T = 2π√(l/g)\n(B) Centripetal force F = mv²/r\n(C) Distance s = ut + ½at²\n(D) Both (A) and (C)',
      trapAnswer: 'Only (A) because of 2π',
      correctAnswer: '(D) Both (A) and (C)',
      explanation: 'Both formulas contain dimensionless numbers (2π in pendulum, and ½ in kinematics equation) which dimensional analysis cannot evaluate. Furthermore, equation (C) has a sum of two terms; dimensional analysis can only check homogeneity, not derive additive relations.'
    }
  },
  {
    id: 'trap_dim_2',
    category: 'dimensional',
    categoryLabel: 'Dimensional Analysis',
    title: 'Same Dimensions = Same Physical Quantity?',
    shortTrap: 'Same dimensions same concept',
    myth: 'Assuming that if two physical quantities have identical dimensional formulas, they represent the same concept and can be added or substituted.',
    danger: 'Exam setters frequently exploit this in MCQ match-the-column questions. Confusing vector torque with scalar work or frequency with angular velocity costs negative marks.',
    reality: 'Two vastly different physical concepts can share identical dimensions. Work is a scalar energy transfer (dot product F·s), measured in Joules (J). Torque is a turning effect (cross product r × F), measured in Newton-metres (N·m). They cannot be added, nor can torque be expressed in Joules.',
    latexProof: '[\\text{Torque}] = [\\vec{r} \\times \\vec{F}] = [M L^2 T^{-2}] \\quad \\text{vs} \\quad [\\text{Work}] = [\\vec{F} \\cdot \\vec{s}] = [M L^2 T^{-2}]',
    exampleProblem: {
      question: 'Which pair of quantities have identical dimensions, yet one is a scalar and the other is a vector?\n(A) Work and Kinetic Energy\n(B) Torque and Work\n(C) Impulse and Momentum\n(D) Stress and Pressure',
      trapAnswer: '(A) Work and Kinetic Energy (both scalars)',
      correctAnswer: '(B) Torque and Work',
      explanation: 'Both share [M L² T⁻²]. However, Torque is an axial vector (turning effect), whereas Work is a scalar. Torque must never be reported in Joules.'
    }
  },
  {
    id: 'trap_sig_1',
    category: 'sigfigs',
    categoryLabel: 'Significant Figures',
    title: 'Are All Zeros Always Significant?',
    shortTrap: 'All zeros count',
    myth: 'Believing that every zero appearing in a measured number counts as a significant figure.',
    danger: 'In IAT numerical and experimental physics questions, writing "5 significant figures" for 0.0025 instead of 2 is one of the most widespread beginner mistakes.',
    reality: 'Leading zeros serve strictly to locate the decimal point; they are NEVER significant. In 0.0025, only 2 and 5 are significant. In scientific notation, 0.0025 = 2.5 × 10⁻³ (clearly 2 sig figs). Trailing zeros AFTER a decimal point are significant (e.g. 2.500 has 4 sig figs).',
    latexProof: '0.00250 = 2.50 \\times 10^{-3} \\implies 3 \\text{ significant figures (2, 5, and trailing 0)}',
    exampleProblem: {
      question: 'Find the number of significant figures in: 0.004080 kg',
      trapAnswer: '6 (counting all zeros) or 3 (counting only 4, 0, 8)',
      correctAnswer: '4 significant figures',
      explanation: 'The three leading zeros (0.00) are non-significant placeholders. The zero between 4 and 8 is significant. The trailing zero after 8 is significant because it lies after the decimal point. Total = 4 (digits: 4, 0, 8, 0).'
    }
  },
  {
    id: 'trap_sig_2',
    category: 'sigfigs',
    categoryLabel: 'Significant Figures',
    title: 'Rounding Off Rules in Addition vs Multiplication',
    shortTrap: 'Final answer only / Misapplied rules',
    myth: 'Applying the significant figures rule of multiplication to addition/subtraction, or rounding prematurely at each intermediate step.',
    danger: 'Students count significant figures for addition when they should count decimal places, leading to incorrect rounding.',
    reality: 'In Addition & Subtraction: The result cannot have more DECIMAL PLACES than the measurement with the fewest decimal places. In Multiplication & Division: The result cannot have more SIGNIFICANT FIGURES than the measurement with the fewest significant figures.',
    latexProof: '4.327 + 2.1 = 6.427 \\to \\mathbf{6.4} \\text{ (rounded to 1 decimal place, NOT 2 sig figs!)}',
    exampleProblem: {
      question: 'Evaluate: 12.58 g + 3.2 g - 0.124 g with proper scientific significant figures.',
      trapAnswer: '15.656 g (no rounding) or 16 g (rounded to 2 sig figs)',
      correctAnswer: '15.7 g',
      explanation: 'In addition/subtraction, look at decimal places: 12.58 has 2, 3.2 has 1, 0.124 has 3. The minimum is 1 decimal place (from 3.2). 12.58 + 3.2 - 0.124 = 15.656 -> round to 1 decimal place gives 15.7 g.'
    }
  },
  {
    id: 'trap_err_1',
    category: 'error',
    categoryLabel: 'Error Analysis',
    title: 'Subtracting Errors in Difference of Two Quantities',
    shortTrap: 'Subtracting errors in Z = A - B',
    myth: 'When calculating the difference between two quantities (Z = A - B), students subtract the absolute errors: ΔZ = ΔA - ΔB.',
    danger: 'This fatal error produces zero uncertainty or underestimated error, which is immediately penalized in IISER IAT experimental questions.',
    reality: 'Uncertainties in independent measurements ALWAYS compound. In the worst-case scenario, the errors add together. In statistical terms, they add in quadrature. In standard syllabus: ΔZ = ΔA + ΔB. Errors NEVER cancel or subtract!',
    latexProof: 'Z = A - B \\implies \\Delta Z = \\Delta A + \\Delta B \\quad (\\text{Absolute errors always ADD})',
    exampleProblem: {
      question: 'Initial temperature of water θ₁ = (20.0 ± 0.5) °C, and final temperature θ₂ = (50.0 ± 0.5) °C. The temperature rise is:',
      trapAnswer: '(30.0 ± 0.0) °C or (30.0 ± 0.25) °C',
      correctAnswer: '(30.0 ± 1.0) °C',
      explanation: 'Rise in temperature Δθ = θ₂ - θ₁ = 50.0 - 20.0 = 30.0 °C. The absolute error is (0.5 + 0.5) = 1.0 °C. Hence Δθ = (30.0 ± 1.0) °C.'
    }
  },
  {
    id: 'trap_err_2',
    category: 'error',
    categoryLabel: 'Error Analysis',
    title: 'Exponent Power Factor in Fractional Error',
    shortTrap: 'Power factor omission in X = Aᵖ',
    myth: 'Forgetting that powers multiply the fractional error: students write the fractional error of A³ as (ΔA/A)³ or ΔA/A.',
    danger: 'High-weightage numerical problems in IAT regularly test expressions like X = a²b³ / (c√d). Forgetting that the power multiplies the relative error ruins the whole calculation.',
    reality: 'Using differential calculus: ln(X) = p·ln(A) -> dX/X = p·(dA/A). In worst-case error analysis, the exponent acts as a positive scaling factor: (ΔX/X) = p·(ΔA/A), regardless of whether the power is positive or negative!',
    latexProof: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p \\frac{\\Delta A}{A} + q \\frac{\\Delta B}{B} + r \\frac{\\Delta C}{C}',
    exampleProblem: {
      question: 'A physical quantity P = A³ B² / (√C · D). The percentage errors in A, B, C, D are 1%, 2%, 4%, and 2% respectively. Find % error in P.',
      trapAnswer: '3% + 2% - 2% - 2% = 1% (subtracting denominator powers)',
      correctAnswer: '11%',
      explanation: '%ΔP = 3(%ΔA) + 2(%ΔB) + ½(%ΔC) + 1(%ΔD) = 3(1%) + 2(2%) + ½(4%) + 1(2%) = 3 + 4 + 2 + 2 = 11%.'
    }
  },
  {
    id: 'trap_inst_1',
    category: 'instruments',
    categoryLabel: 'Instruments & Vernier',
    title: 'Zero Error: Subtracting Positive Error vs Adding Negative Error',
    shortTrap: 'Zero error sign confusion',
    myth: 'When an instrument has a positive zero error (+0.04 cm), students add it to the reading, and when it has negative zero error, they subtract it.',
    danger: 'Zero error sign confusion is the #1 reason students lose all marks in Vernier Caliper and Screw Gauge questions in IISER IAT and JEE Advanced.',
    reality: 'Always remember: True Reading = Observed Reading - (Zero Error WITH ITS SIGN). If Zero Error = +e, True = Observed - e. If Zero Error = -e, True = Observed - (-e) = Observed + e.',
    latexProof: '\\text{True Reading} = \\text{Observed} - (\\pm \\text{Zero Error})',
    exampleProblem: {
      question: 'A screw gauge has a least count of 0.01 mm and a negative zero error of -0.04 mm. If the observed reading is 3.42 mm, what is the actual diameter?',
      trapAnswer: '3.38 mm (subtracting 0.04 mm)',
      correctAnswer: '3.46 mm',
      explanation: 'True Reading = Observed - (Zero Error) = 3.42 mm - (-0.04 mm) = 3.42 + 0.04 = 3.46 mm.'
    }
  }
];

export function MisconceptionBusterTab() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTrapId, setSelectedTrapId] = useState<string>('trap_dim_1');
  const [isMindMapExpanded, setIsMindMapExpanded] = useState<boolean>(false);
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // Spot-the-flaw quiz state
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const toggleSolution = (id: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredMisconceptions = selectedCategory === 'all'
    ? MISCONCEPTIONS_DATA
    : MISCONCEPTIONS_DATA.filter((m) => m.category === selectedCategory);

  const activeTrap = MISCONCEPTIONS_DATA.find((m) => m.id === selectedTrapId) || MISCONCEPTIONS_DATA[0];

  const renderKatex = (latex: string) => {
    try {
      return { __html: katex.renderToString(latex, { throwOnError: false, displayMode: true }) };
    } catch {
      return { __html: latex };
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ── Top Misconception Buster Header (Matching Reference Image) ─────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#10152C]/90 via-[#0B0E20]/95 to-[#070916]/95 border border-violet-500/30 shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_35px_rgba(139,92,246,0.1)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-violet-500/20 text-violet-300 border border-violet-500/40 shadow-sm shadow-violet-500/20 font-heading">
              <ShieldAlert className="w-3.5 h-3.5 text-violet-400" />
              MISCONCEPTION BUSTER
            </span>
            <span className="text-[11px] font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 font-mono">
              7 High-Yield Pitfalls
            </span>
          </div>

          <h1 className="text-[23.3px] sm:text-[29.1px] lg:text-[38.8px] font-black text-white tracking-tight font-heading leading-tight">
            Units and Measurement — Where Students Go Wrong
          </h1>

          <p className="text-[13.5px] sm:text-[14.5px] text-white/75 max-w-4xl leading-relaxed">
            Units and Measurement forms the foundation of all physics calculations, yet students make critical errors that cascade through their entire physics journey. These misconceptions don't just cost marks — they create fundamental gaps that affect problem-solving in mechanics, thermodynamics, and beyond. Understanding these common pitfalls is crucial because even a small error in units or significant figures can turn a perfectly solved numerical problem into zero marks. This guide reveals the most dangerous misconceptions that trap even good students in IISER IAT and NEST exams.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-white/50 block font-medium">Avg Negative Marks Lost</span>
              <span className="text-lg font-black text-rose-400 font-mono">-4 to -8 Qs</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-white/50 block font-medium">#1 Failure Area</span>
              <span className="text-lg font-black text-amber-400 font-mono">Zero Error Sign</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-white/50 block font-medium">Dimensional Fallacy</span>
              <span className="text-lg font-black text-violet-400 font-mono">Work vs Torque</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-white/50 block font-medium">Sig Fig Trap</span>
              <span className="text-lg font-black text-cyan-400 font-mono">Leading Zeros</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Interactive Visual Mind Map (Inspired by Reference Screenshot) ───── */}
      <div className={`rounded-3xl border border-white/10 bg-[#0A0D1F] p-5 sm:p-7 shadow-2xl transition-all duration-300 relative overflow-hidden ${
        isMindMapExpanded ? 'fixed inset-4 z-50 overflow-y-auto bg-[#070916]/98 backdrop-blur-2xl border-cyan-500/40 p-8 shadow-[0_0_100px_rgba(0,0,0,0.9)]' : ''
      }`}>
        {/* Mind Map Header */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-cyan-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
                Common Units and Measurement Misconceptions
              </h2>
            </div>
            <p className="text-[12px] text-white/50 mt-0.5">
              Interactive diagnostic mind map. Click any node to inspect the exact exam trap and solution.
            </p>
          </div>

          <button
            onClick={() => setIsMindMapExpanded(!isMindMapExpanded)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-semibold bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer transition-all"
          >
            {isMindMapExpanded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Expand</span>
              </>
            )}
          </button>
        </div>

        {/* Visual Mind Map Canvas (SVG Graph with Glowing Connectors) */}
        <div className="py-6 overflow-x-auto">
          <div className="min-w-[680px] max-w-4xl mx-auto flex flex-col items-center gap-8">
            {/* Central Node */}
            <div className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white font-black text-sm sm:text-base shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-white/30 text-center tracking-wide font-heading">
              Units & Measurement Traps
            </div>

            {/* Branch Lines Container */}
            <div className="w-full grid grid-cols-4 gap-4 relative">
              {/* Connector lines visual indicator */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3/4 h-4 border-t-2 border-l-2 border-r-2 border-dashed border-white/20 rounded-t-xl pointer-events-none" />

              {/* Branch 1: Dimensional Analysis */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-full text-center py-2 px-2.5 rounded-xl bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 font-bold text-[12px] shadow-sm shadow-cyan-500/10 font-heading">
                  Dimensional Analysis
                </div>
                <div className="w-full space-y-2">
                  <button
                    onClick={() => setSelectedTrapId('trap_dim_1')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_dim_1'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Can find all constants
                  </button>
                  <button
                    onClick={() => setSelectedTrapId('trap_dim_2')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_dim_2'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Same dimensions same concept
                  </button>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/40 italic">
                    Ignores homogeneity
                  </div>
                </div>
              </div>

              {/* Branch 2: Significant Figures */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-full text-center py-2 px-2.5 rounded-xl bg-amber-950/70 border border-amber-500/40 text-amber-300 font-bold text-[12px] shadow-sm shadow-amber-500/10 font-heading">
                  Significant Figures
                </div>
                <div className="w-full space-y-2">
                  <button
                    onClick={() => setSelectedTrapId('trap_sig_1')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_sig_1'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    All zeros count
                  </button>
                  <button
                    onClick={() => setSelectedTrapId('trap_sig_2')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_sig_2'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Final answer only
                  </button>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/40 italic">
                    Ambiguous trailing zeros
                  </div>
                </div>
              </div>

              {/* Branch 3: Error Propagation */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-full text-center py-2 px-2.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 font-bold text-[12px] shadow-sm shadow-rose-500/10 font-heading">
                  Error Propagation
                </div>
                <div className="w-full space-y-2">
                  <button
                    onClick={() => setSelectedTrapId('trap_err_1')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_err_1'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Subtracting errors
                  </button>
                  <button
                    onClick={() => setSelectedTrapId('trap_err_2')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_err_2'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Power factor omission
                  </button>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/40 italic">
                    Relative vs Absolute
                  </div>
                </div>
              </div>

              {/* Branch 4: Instruments */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-full text-center py-2 px-2.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold text-[12px] shadow-sm shadow-emerald-500/10 font-heading">
                  Vernier & Screw Gauge
                </div>
                <div className="w-full space-y-2">
                  <button
                    onClick={() => setSelectedTrapId('trap_inst_1')}
                    className={`w-full text-left p-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedTrapId === 'trap_inst_1'
                        ? 'bg-amber-400/20 text-amber-200 border-2 border-amber-400 shadow-md shadow-amber-400/10'
                        : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] border border-white/10'
                    }`}
                  >
                    Zero error sign flip
                  </button>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/40 italic">
                    MSD vs VSD count
                  </div>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/40 italic">
                    Backlash error
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Active Misconception Focused Card ───────────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0F1428] border-2 border-violet-500/30 shadow-2xl space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold uppercase bg-violet-950/80 text-violet-300 border border-violet-500/30 font-heading">
              {activeTrap.categoryLabel}
            </span>
            <span className="text-[12px] text-white/40">Focused Misconception</span>
          </div>

          <span className="text-[12px] font-mono text-cyan-400">
            Node: #{activeTrap.id}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          {activeTrap.title}
        </h2>

        {/* 2-Column Comparison Grid: The Myth vs The Reality */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* The Dangerous Trap */}
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-[13px] font-heading">
              <XCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>THE COMMON TRAP (What Students Assume)</span>
            </div>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              {activeTrap.myth}
            </p>
            <div className="p-3 rounded-xl bg-black/40 border border-rose-500/20 text-[12px] text-rose-300/90 leading-normal">
              <strong>Why it fails in IAT:</strong> {activeTrap.danger}
            </div>
          </div>

          {/* The Scientific Reality */}
          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-[13px] font-heading">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>THE SCIENTIFIC REALITY (The Truth)</span>
            </div>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              {activeTrap.reality}
            </p>
            {activeTrap.latexProof && (
              <div
                className="p-3 rounded-xl bg-black/40 border border-emerald-500/20 overflow-x-auto text-[12px] text-emerald-300"
                dangerouslySetInnerHTML={renderKatex(activeTrap.latexProof)}
              />
            )}
          </div>
        </div>

        {/* Step-by-Step Trap Breakdown Example */}
        <div className="p-5 rounded-2xl bg-[#090C1B] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-[13px] font-heading">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>IISER IAT Style Pitfall Example</span>
            </div>

            <button
              onClick={() => toggleSolution(activeTrap.id)}
              className="text-[12px] font-bold text-violet-300 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <span>{revealedSolutions[activeTrap.id] ? 'Hide Solution' : 'Reveal Solution'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${revealedSolutions[activeTrap.id] ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="text-[13.5px] text-white/90 whitespace-pre-line leading-relaxed font-mono bg-black/30 p-3.5 rounded-xl border border-white/5">
            {activeTrap.exampleProblem.question}
          </div>

          {revealedSolutions[activeTrap.id] && (
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
                  <strong className="block text-rose-400 mb-0.5">❌ Common Trap Option:</strong>
                  {activeTrap.exampleProblem.trapAnswer}
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  <strong className="block text-emerald-400 mb-0.5">✅ Correct Option:</strong>
                  {activeTrap.exampleProblem.correctAnswer}
                </div>
              </div>
              <p className="text-[12.5px] text-white/70 leading-relaxed border-t border-white/5 pt-2">
                <strong>Mechanism:</strong> {activeTrap.exampleProblem.explanation}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Interactive "Spot the Flaw" Challenge ─────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121832] to-[#0A0D1E] border border-cyan-500/30 shadow-xl space-y-5">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <h3 className="text-lg font-bold text-white font-heading">
            Live Trap Buster Quiz: Can You Catch The Misconception?
          </h3>
        </div>

        <p className="text-[13px] text-white/70">
          A student measures a cylinder's diameter with a Vernier Caliper. The Main Scale reads <strong>2.8 cm</strong>, the <strong>4th vernier division</strong> coincides with a main scale division (LC = 0.01 cm), and the instrument has a <strong>zero error of +0.02 cm</strong>.
          <br />
          The student calculates: <em>Diameter = 2.8 + (4 × 0.01) + 0.02 = 2.86 cm</em>.
        </p>

        <div className="space-y-2">
          {[
            { id: 0, text: 'The student made no error; 2.86 cm is completely correct.' },
            { id: 1, text: 'The student forgot that Least Count is 0.1 cm, not 0.01 cm.' },
            { id: 2, text: 'The student added the positive zero error instead of subtracting it (Correct = 2.82 cm).' },
            { id: 3, text: 'The vernier reading should be multiplied by 2.' }
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                setQuizAnswer(opt.id);
                setQuizSubmitted(true);
              }}
              className={`w-full text-left p-3 rounded-xl text-[12.5px] font-medium border transition-all cursor-pointer flex items-center justify-between ${
                quizSubmitted && opt.id === 2
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                  : quizSubmitted && quizAnswer === opt.id && opt.id !== 2
                  ? 'bg-rose-500/20 border-rose-500 text-rose-200'
                  : quizAnswer === opt.id
                  ? 'bg-violet-600/30 border-violet-400 text-white'
                  : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
              }`}
            >
              <span>{opt.text}</span>
              {quizSubmitted && opt.id === 2 && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
            </button>
          ))}
        </div>

        {quizSubmitted && (
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-[12.5px] space-y-1 animate-fadeIn">
            <span className="font-bold text-emerald-400 block">
              {quizAnswer === 2 ? '🎯 Outstanding! You avoided the classic zero error trap.' : '⚠️ Caught in the trap!'}
            </span>
            <p className="text-white/70">
              Positive zero error means the scale already reads higher than zero when jaws are closed. You must <strong>subtract</strong> positive zero error: True = 2.8 + 0.04 - 0.02 = <strong>2.82 cm</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
