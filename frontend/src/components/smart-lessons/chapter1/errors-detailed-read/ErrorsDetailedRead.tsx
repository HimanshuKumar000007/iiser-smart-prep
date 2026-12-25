import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  Crosshair,
  FileCheck,
  Info,
  Sparkles,
  Target,
} from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import { ErrorCalculator } from '../ErrorCalculator';
import { ModuleCompletionButton } from '../../shared/ModuleCompletionButton';
import { COMPLETION_LABELS } from '../../shared/completionLabels';

interface ErrorsDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const SOLVED_ERROR_EXAMPLES = [
  {
    id: 'err_ex1',
    title: 'IAT Worked Example 1: Density Uncertainty & Rounding Convention',
    problem:
      'A metal cube has measured mass M = (5.30 ± 0.05) g and side length L = (1.20 ± 0.02) cm. Calculate density ρ with maximum absolute error rounded consistently to 3 significant figures (2 decimal places).',
    steps: [
      '1. Compute mean density: V = L³ = (1.20 cm)³ = 1.728 cm³; ρ = 5.30 / 1.728 = 3.0671 g/cm³ → 3.07 g/cm³ (3 sig figs).',
      '2. Apply power-law relative error: ρ = M L⁻³ ⇒ Δρ/ρ = ΔM/M + 3(ΔL/L).',
      '3. Substitute fractional uncertainties: ΔM/M = 0.05/5.30 = 0.00943; 3(ΔL/L) = 3 × (0.02/1.20) = 0.05000 ⇒ Δρ/ρ = 0.05943 (5.94%).',
      '4. Absolute error Δρ = 3.0671 × 0.05943 = 0.1823 g/cm³ → 0.18 g/cm³ (matching 2 decimal places of ρ).',
    ],
    answer: 'ρ = (3.07 ± 0.18) g/cm³',
  },
  {
    id: 'err_ex2',
    title: 'IAT Worked Example 2: Gravitational Acceleration via Simple Pendulum',
    problem:
      'Length L = (100.0 ± 0.1) cm and time for 100 oscillations t = (50.0 ± 0.5) s. Find percentage error in g.',
    steps: [
      '1. Use T = t / N = 2π √(L/g) ⇒ g = 4π² N² L / t².',
      '2. Maximum fractional error: Δg/g = ΔL/L + 2(Δt/t).',
      '3. ΔL/L = 0.1 / 100.0 = 0.001 (0.1%); Δt/t = 0.5 / 50.0 = 0.01 (1.0%).',
      '4. %Δg = 0.1% + 2 × (1.0%) = 2.1%. Notice N = 100 is an exact integer count with zero uncertainty.',
    ],
    answer: '2.1% maximum percentage error in g',
  },
  {
    id: 'err_ex3',
    title: 'IAT Worked Example 3: Series Resistance & Subtraction Cancellation Trap',
    problem:
      'Two resistors R₁ = (100 ± 3) Ω and R₂ = (200 ± 4) Ω are connected in series, and in a second setup a length difference Δℓ = ℓ₂ − ℓ₁ is formed from ℓ₂ = (12.6 ± 0.1) cm and ℓ₁ = (8.2 ± 0.1) cm.',
    steps: [
      '1. Series equivalent resistance R = R₁ + R₂ = 300 Ω with ΔR = ΔR₁ + ΔR₂ = 3 + 4 = 7 Ω ⇒ R = (300 ± 7) Ω.',
      '2. Length difference Δℓ = 12.6 − 8.2 = 4.4 cm.',
      '3. Even though values subtract, uncertainties ADD constructively: Δ(Δℓ) = 0.1 + 0.1 = 0.2 cm ⇒ Δℓ = (4.4 ± 0.2) cm.',
    ],
    answer: 'R = (300 ± 7) Ω and Δℓ = (4.4 ± 0.2) cm',
  },
];

export function ErrorsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: ErrorsDetailedReadProps) {
  const renderMath = (latex: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latex, isBlock);
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto space-y-12 text-[#CAD4E5] font-sans antialiased box-border animate-in fade-in duration-300">
      {/* ── MODULE 06 HERO HEADER ───────────────────────────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0C1226] via-[#0B1024] to-[#0A0C18] border border-rose-500/25 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-rose-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-rose-500/15 text-rose-300 border border-rose-500/30">
              Module 06 • Measurement Errors &amp; Propagation
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 22 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Measurement Errors and Error Propagation
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Every experimental measurement carries finite uncertainty. Master accuracy vs. precision, systematic and random error sources, absolute and relative errors, and worst-case error propagation across sums, products, quotients, and power laws.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-400" />
              Δ(A ± B) = ΔA + ΔB
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-400" />
              X = Aᵖ B^q / C^r
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-400" />
              Uncertainty Rounding
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — ACCURACY VS PRECISION                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-01" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 01 • Core Measurement Concepts
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Accuracy vs. Precision
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#0D1326] border border-emerald-500/25 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-300 font-bold font-heading text-sm">
              <Target className="w-4 h-4" />
              <span>Accuracy (Closeness to True Value)</span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-white/80">
              Measures how close a measured reading is to the accepted true physical value. High accuracy requires eliminating calibration bias and systematic offsets.
            </p>
            <p className="text-[12px] font-mono text-emerald-300/90 bg-emerald-950/30 border border-emerald-500/20 rounded-xl p-2.5">
              Example: True length = 3.678 cm. Tool A (resolution 0.1 cm) measures 3.5 cm → closer to true than Tool B (0.01 cm) reading 3.38 cm!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1326] border border-cyan-500/25 space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-300 font-bold font-heading text-sm">
              <Crosshair className="w-4 h-4" />
              <span>Precision (Resolution &amp; Repeatability)</span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-white/80">
              Tells you to what fine resolution or smallest limit a quantity is measured and how tightly repeated trials cluster together — determined by instrument least count.
            </p>
            <p className="text-[12px] font-mono text-cyan-300/90 bg-cyan-950/30 border border-cyan-500/20 rounded-xl p-2.5">
              Tool B (3.38 cm, 3.39 cm, 3.37 cm) is MORE precise (narrow spread, 0.01 cm least count), yet LESS accurate due to zero error.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — SYSTEMATIC AND RANDOM ERRORS                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-02" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-amber-400 font-heading">
            Section 02 • Error Classification
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Systematic Errors, Random Errors &amp; Least Count Error
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px]">
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-amber-500/25 space-y-2">
            <h3 className="font-bold text-amber-300 font-heading text-[15px]">1. Systematic Errors</h3>
            <p className="text-white/75 leading-relaxed">
              Tend to shift measurements consistently in <strong>one direction</strong> (+ or −). Arise from:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-white/70 text-[12px]">
              <li>Instrumental zero error or calibration drift</li>
              <li>Imperfect experimental technique (e.g. radiation heat loss)</li>
              <li>Personal parallax bias while reading scales</li>
            </ul>
            <p className="text-[11.5px] text-amber-300 font-semibold pt-1">
              Cannot be reduced by repeating measurements!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/25 space-y-2">
            <h3 className="font-bold text-cyan-300 font-heading text-[15px]">2. Random Errors</h3>
            <p className="text-white/75 leading-relaxed">
              Irregular fluctuations equally likely to be positive or negative due to voltage noise, temperature drift, or reaction timing.
            </p>
            <p className="text-[12px] text-cyan-200/90 font-mono bg-[#070A18] p-2 rounded-lg border border-white/10">
              Taking N observations reduces random error by a factor of N (or √N in standard error of the mean).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-violet-500/25 space-y-2">
            <h3 className="font-bold text-violet-300 font-heading text-[15px]">3. Least Count Error</h3>
            <p className="text-white/75 leading-relaxed">
              Associated directly with the smallest division (<strong>least count</strong>) the instrument can resolve. Occurs in both systematic and random regimes.
            </p>
            <p className="text-[11.5px] text-violet-300 font-semibold pt-1">
              Default single-reading uncertainty without stated ±Δx equals 1 LC (or ±0.5 LC analog).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — ABSOLUTE, MEAN ABSOLUTE & RELATIVE ERRORS              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-03" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 03 • Statistical Error Estimation
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Absolute Error, Mean Absolute Error, Relative &amp; Percentage Errors
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/25 space-y-4">
          <p className="text-[14.5px] text-white/85 leading-relaxed">
            When <span className="font-mono text-cyan-300">n</span> repeated measurements{' '}
            <span className="font-mono text-cyan-300">a₁, a₂, …, aₙ</span> are taken of the same quantity, the arithmetic mean{' '}
            <span className="font-mono text-cyan-300">a_mean</span> is taken as the best estimate of the true value:
          </p>

          <div
            className="p-3.5 rounded-xl bg-[#070B18] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`a_{\text{mean}} = \frac{1}{n}\sum_{i=1}^{n} a_i, \qquad \Delta a_i = |a_{\text{mean}} - a_i|, \qquad \overline{\Delta a} = \frac{1}{n}\sum_{i=1}^{n} |\Delta a_i|`,
                true
              ),
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-4 rounded-xl bg-[#080D1E] border border-white/10 space-y-1">
              <span className="font-bold text-cyan-300 block">1. Reporting Estimate</span>
              <span className="font-mono text-white block">a = a_mean ± Δa_mean</span>
              <p className="text-[11.5px] text-white/65">Always carries the same physical unit as the quantity a.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1E] border border-white/10 space-y-1">
              <span className="font-bold text-violet-300 block">2. Relative (Fractional) Error</span>
              <span className="font-mono text-white block">δa = Δa_mean / a_mean</span>
              <p className="text-[11.5px] text-white/65">Strictly dimensionless ratio measuring proportional error.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1E] border border-white/10 space-y-1">
              <span className="font-bold text-emerald-300 block">3. Percentage Error</span>
              <span className="font-mono text-white block">%Δa = (Δa_mean / a_mean) × 100%</span>
              <p className="text-[11.5px] text-white/65">Standard exam metric comparing precision across quantities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — ADDITION & SUBTRACTION ERROR PROPAGATION                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-04" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-rose-400 font-heading">
            Section 04 • Combination Rules (Part A)
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Error Propagation in Addition and Subtraction
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-rose-500/25 space-y-4">
          <div
            className="text-center py-2 text-rose-200 overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`Z = A \pm B \implies \boxed{\Delta Z_{\max} = \Delta A + \Delta B}`,
                true
              ),
            }}
          />

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-[13.5px] space-y-1">
              <strong className="text-rose-300 block">Critical Trap: Why Uncertainties NEVER Subtract</strong>
              <p className="text-white/80 leading-relaxed">
                Suppose A = (20.0 ± 0.5) °C and B = (50.0 ± 0.5) °C. When computing the temperature difference ΔT = B − A = 30.0 °C, A could be 0.5 °C low (19.5 °C) while B is simultaneously 0.5 °C high (50.5 °C), yielding ΔT = 31.0 °C. Hence the worst-case absolute error is <strong>0.5 + 0.5 = 1.0 °C</strong>, never zero!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — MULTIPLICATION & DIVISION ERROR PROPAGATION             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-05" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 05 • Combination Rules (Part B)
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Error Propagation in Multiplication and Division
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 space-y-4">
          <p className="text-[14.5px] text-white/85 leading-relaxed">
            When two or more measured quantities are multiplied or divided (<span className="font-mono text-cyan-300">Z = A · B</span> or{' '}
            <span className="font-mono text-cyan-300">Z = A / B</span>), the maximum <strong>fractional (relative) error</strong> equals the sum of individual fractional errors:
          </p>

          <div
            className="p-3.5 rounded-xl bg-[#070B18] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`Z = A \cdot B \;\text{ or }\; \frac{A}{B} \implies \boxed{\frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}}, \qquad \%\Delta Z = \%\Delta A + \%\Delta B`,
                true
              ),
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
            <div className="p-4 rounded-xl bg-[#080D1E] border border-cyan-500/20 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-cyan-300 block font-heading">
                Worked Check: Area of a Plate A = L × W
              </span>
              <p className="text-white/80 leading-relaxed">
                Given L = (10.0 ± 0.1) cm and W = (5.0 ± 0.1) cm:
              </p>
              <p className="font-mono text-emerald-300 text-[12.5px]">
                %ΔL = 0.1/10.0 = 1% | %ΔW = 0.1/5.0 = 2% ⇒ %ΔA = 1% + 2% = 3%
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1E] border border-amber-500/20 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-amber-300 block font-heading">
                Worked Check: Ohm&apos;s Law Resistance R = V / I
              </span>
              <p className="text-white/80 leading-relaxed">
                Even though I is in the denominator, fractional errors ADD:
              </p>
              <p className="font-mono text-amber-200 text-[12.5px]">
                %ΔR = %ΔV + %ΔI (e.g. V = 100±5 V, I = 10±0.2 A ⇒ 5% + 2% = 7%)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — ERROR PROPAGATION WITH POWERS & COMPOSITE LAWS          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-06" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-400 font-heading">
            Section 06 • Combination Rules (Part C)
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Error Propagation Involving Powers &amp; Composite Formulas
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-violet-500/30 space-y-4">
          <p className="text-[14.5px] text-white/85 leading-relaxed">
            For any general monomial relationship <span className="font-mono text-violet-300">X = Aᵖ B^q / C^r</span>, taking logarithms and differentiating yields the absolute-value power-law rule — powers multiply relative uncertainties while all terms carry a <strong>+</strong> sign:
          </p>

          <div
            className="p-3.5 rounded-xl bg-[#070B18] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`X = \frac{A^p B^q}{C^r} \implies \boxed{\frac{\Delta X}{X} = p\left(\frac{\Delta A}{A}\right) + q\left(\frac{\Delta B}{B}\right) + r\left(\frac{\Delta C}{C}\right)}`,
                true
              ),
            }}
          />

          <div className="p-4 rounded-xl bg-[#080D1E] border border-violet-500/20 flex items-start gap-3">
            <Info className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
            <p className="text-[13px] text-white/80 leading-relaxed">
              <strong className="text-violet-300">IAT Insight:</strong> In any formula <span className="font-mono">X = a³ b² / (c √d)</span>, the quantity raised to the largest exponent dominates total uncertainty. Here a 1% error in <em>a</em> creates 3% error in <em>X</em> — six times as sensitive as a 1% error in <em>d</em>! Always prioritize precision on high-exponent parameters during experiments.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — UNCERTAINTY REPORTING & INTERACTIVE CALCULATOR          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-07" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-emerald-400 font-heading">
            Section 07 • Uncertainty Reporting &amp; Interactive Sandbox
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Reporting Measurements with Uncertainties &amp; Error Simulator
        </h2>

        <div className="p-5 rounded-2xl bg-[#0B1024] border border-emerald-500/25 space-y-3 text-[13.5px]">
          <div className="flex items-center gap-2 text-emerald-300 font-bold font-heading">
            <BarChart3 className="w-4 h-4" />
            <span>Precision Alignment Rule for (x̄ ± Δx)</span>
          </div>
          <p className="text-white/80 leading-relaxed">
            The decimal place of the quoted central value <span className="font-mono text-white">x̄</span> and its absolute uncertainty{' '}
            <span className="font-mono text-white">± Δx</span> must always align:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-white/75 text-[12.5px]">
            <li>If measured inputs have 3 significant figures (giving ρ = 3.07 g/cm³, 2 decimal places) and Δρ = 0.1823 g/cm³, matching 2 decimal places gives <strong>(3.07 ± 0.18) g/cm³</strong> — never mix unaligned precision such as (3.07 ± 0.182) g/cm³.</li>
            <li>When an exam explicitly asks to round uncertainty to 1 significant figure, Δρ = 0.18 → 0.2 shifts ρ to the same tenths place: (3.1 ± 0.2) g/cm³.</li>
          </ul>
        </div>

        <ErrorCalculator />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — SOLVED EXAMPLES & MODULE COMPLETION                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="err-sec-08" className="space-y-6 scroll-mt-24 pt-2 border-t border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 08 • Worked IAT Examples &amp; Summary
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          IISER IAT-Level Worked Examples
        </h2>

        <div className="space-y-4">
          {SOLVED_ERROR_EXAMPLES.map((ex) => (
            <div key={ex.id} className="p-5 rounded-2xl bg-[#0B1022] border border-white/10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-bold text-white font-heading flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{ex.title}</span>
                </h3>
              </div>
              <p className="text-[13px] text-white/80 leading-relaxed">{ex.problem}</p>
              <div className="space-y-1.5 bg-[#060916] p-3.5 rounded-xl border border-white/5 text-[12.5px] text-white/75 font-mono">
                {ex.steps.map((s, idx) => (
                  <p key={idx}>{s}</p>
                ))}
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Answer: {ex.answer}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Completion Action Banner */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-rose-500/10 to-cyan-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold text-white font-heading">
                {isCompleted ? COMPLETION_LABELS.moduleCompleted : 'Finish Module 06: Error Analysis'}
              </h4>
              <p className="text-[12.5px] text-white/75">
                Next up: Module 07 — Vernier Callipers &amp; Micrometer Screw Gauge precision measurements.
              </p>
            </div>
          </div>

          <ModuleCompletionButton
            isCompleted={isCompleted}
            onToggle={onToggleComplete}
            variant="banner"
          />
        </div>

        {/* Navigation */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
          {hasPrevConcept && onPrevConcept ? (
            <button
              type="button"
              onClick={onPrevConcept}
              className="px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev: Dimensional Analysis</span>
            </button>
          ) : (
            <span />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              type="button"
              onClick={onNextConcept}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <span>Next: Measuring Instruments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
