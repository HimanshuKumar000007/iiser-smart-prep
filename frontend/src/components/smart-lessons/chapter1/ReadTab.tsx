import { BookOpen, Sparkles, Layers, ArrowRight } from 'lucide-react';
import { ConceptData } from './chapter1Data';
import { FormulaBlock } from './FormulaBlock';
import { SolvedExample } from './SolvedExample';
import { LessonCompletion } from './LessonCompletion';
import { SigFigTester } from './SigFigTester';
import { VernierSimulator } from './VernierSimulator';
import { ScrewGaugeSimulator } from './ScrewGaugeSimulator';
import { ErrorCalculator } from './ErrorCalculator';
import { TakeawayBlock } from './TakeawayBlock';
import { ConceptGridBlock, ConceptCardItem } from './ConceptGridBlock';
import { IatFocusBlock } from './IatFocusBlock';
import { CommonMistakeBlock } from './CommonMistakeBlock';
import { SIDetailedRead } from './si-detailed-read/SIDetailedRead';
import { SigFigDetailedRead } from './sigfig-detailed-read/SigFigDetailedRead';
import { DimensionsDetailedRead } from './dimensions-detailed-read/DimensionsDetailedRead';
import { DimensionalFormulaeDetailedRead } from './dimensional-formulae-detailed-read/DimensionalFormulaeDetailedRead';
import { DimensionalAnalysisDetailedRead } from './dimensional-analysis-detailed-read/DimensionalAnalysisDetailedRead';
import { ErrorsDetailedRead } from './errors-detailed-read/ErrorsDetailedRead';
import { InstrumentsDetailedRead } from './instruments-detailed-read/InstrumentsDetailedRead';

interface ReadTabProps {
  concept: ConceptData;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  onPrevConcept?: () => void;
  hasNextConcept: boolean;
  hasPrevConcept?: boolean;
  onNavigateNextChapter?: () => void;
}

const CONCEPT_CARDS_MAP: Record<number, ConceptCardItem[]> = {
  1: [
    { title: '7 SI Base Units', description: 'Independent fundamental standards: [M], [L], [T], [I], [K], [mol], [cd].', example: 'SI Framework', iconType: 'layers' },
    { title: 'Supplementary Angles', description: 'Plane angle (rad) and Solid angle (sr) possess units but zero dimensions.', example: '[M⁰ L⁰ T⁰]', iconType: 'sparkles' },
    { title: 'Astronomical Units', description: 'Light Year (9.46 × 10¹⁵ m), Parsec (3.08 × 10¹⁶ m, 3.26 ly), AU (1.496 × 10¹¹ m).', example: '1 pc = 3.26 ly', iconType: 'compass' },
  ],
  2: [
    { title: 'Significant Digits', description: 'All reliably certain digits plus the first single uncertain or estimated digit.', example: '0.002040 → 4 SF', iconType: 'sparkles' },
    { title: 'NCERT Rounding Rules', description: 'Round-half-to-even: 3.750 → 3.8 (odd rounds up), 3.650 → 3.6 (even unchanged).', example: 'Unbiased rounding', iconType: 'scale' },
    { title: 'Calculation Rules', description: 'Multiplication: least sig figs. Addition/subtraction: least decimal places.', example: 'Guard digits rule', iconType: 'target' },
  ],
  3: [
    { title: '7 Base Dimensions', description: 'Seven fundamental building blocks: [M], [L], [T], [I], [Θ], [N], [J].', example: 'Mass [M], Length [L]', iconType: 'layers' },
    { title: 'Dimensionless Ratios', description: 'Quantities with zero exponents [M⁰ L⁰ T⁰] like strain, refractive index, and solid angle.', example: 'Strain [1]', iconType: 'sparkles' },
    { title: 'Identical Dimensions', description: 'Quantities sharing identical dimensions like Work and Torque [M L² T⁻²].', example: 'Work ≡ Torque', iconType: 'scale' },
  ],
  4: [
    { title: 'Dimensional Formula', description: 'Standard expression [Q] = [Mᵃ Lᵇ Tᶜ] derived from physical definitions.', example: '[F] = [M L T⁻²]', iconType: 'layers' },
    { title: 'Universal Constants', description: 'Constants carrying dimensions: G [M⁻¹ L³ T⁻²], h [M L² T⁻¹], k_B [M L² T⁻² Θ⁻¹].', example: 'G, h, k_B', iconType: 'sparkles' },
    { title: 'Homogeneity Principle', description: 'Terms added, subtracted, or equated must share identical dimensions.', example: '[A] = [B] = [C]', iconType: 'scale' },
  ],
  5: [
    { title: 'Equation Verification', description: 'Testing dimensional consistency of formulas before analytical derivations.', example: 'v² = u² + 2as', iconType: 'target' },
    { title: 'Systematic Conversion', description: 'Transforming magnitudes: n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ.', example: '1 N = 10⁵ dyne', iconType: 'layers' },
    { title: '6 Strict Limitations', description: 'Cannot determine dimensionless constants (2π) or resolve trigonometric/exponential terms.', example: 'k undetermined', iconType: 'scale' },
  ],
  6: [
    { title: 'Accuracy vs. Precision', description: 'Closeness to true physical value vs. instrument least-count repeatability.', example: 'Systematic vs Random', iconType: 'target' },
    { title: 'Error Addition Rule', description: 'Absolute errors add in Z = A ± B; fractional errors add in A · B / C.', example: 'ΔZ = ΔA + ΔB', iconType: 'scale' },
    { title: 'Power-Law Scaling', description: 'Exponents act as multipliers: %ΔX = p(%A) + q(%B) + r(%C).', example: 'X = Aᵖ B^q / C^r', iconType: 'sparkles' },
  ],
  7: [
    { title: 'Vernier Least Count', description: 'LC = 1 MSD − 1 VSD; True = MSR + VSC·LC − Zero Error.', example: 'N VSD = (N − k) MSD', iconType: 'layers' },
    { title: 'Screw Gauge Resolution', description: 'LC = Pitch / Circular divisions; verify 1 MSD explicitly.', example: '0.5 mm / 100 = 0.005 mm', iconType: 'target' },
    { title: 'Zero Error Algebra', description: 'Positive ZE subtracts; negative ZE = −(N − n)·LC adds.', example: 'True = Obs − (±ZE)', iconType: 'scale' },
  ]
};

export function ReadTab({
  concept,
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept = true,
  onNavigateNextChapter,
}: ReadTabProps) {
  // If the active concept is Concept 1 (The International System of Units (SI)),
  // render the dedicated optimized Master Read lesson.
  if (concept.id === 1 || concept.slug === 'the-international-system-of-units-si') {
    return (
      <SIDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        hasNextConcept={hasNextConcept}
      />
    );
  }

  // If the active concept is Concept 2 (Significant Figures),
  // render the dedicated optimized Master Read lesson.
  if (concept.id === 2 || concept.slug === 'significant-figures' || concept.slug === 'significant-figures-accuracy-precision') {
    return (
      <SigFigDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // If the active concept is Concept 3 (Dimensions of Physical Quantities),
  // render the dedicated 8-section master lesson.
  if (concept.id === 3 || concept.slug === 'dimensions-of-physical-quantities' || concept.slug === 'dimensions') {
    return (
      <DimensionsDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // If the active concept is Concept 4 (Dimensional Formulae and Dimensional Equations),
  // render the dedicated 8-section master lesson.
  if (concept.id === 4 || concept.slug === 'dimensional-formulae-and-equations' || concept.slug === 'dimensional-formulae') {
    return (
      <DimensionalFormulaeDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // If the active concept is Concept 5 (Dimensional Analysis and Its Applications),
  // render the dedicated 8-section master lesson.
  if (concept.id === 5 || concept.slug === 'dimensional-analysis-and-applications' || concept.slug === 'dimensional-analysis' || concept.slug === 'dimensional-analysis-applications') {
    return (
      <DimensionalAnalysisDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // Concept 6: Measurement Errors and Error Propagation
  if (concept.id === 6 || concept.slug === 'measurement-errors-propagation' || concept.slug === 'measurement-errors') {
    return (
      <ErrorsDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // Concept 7: Measuring Instruments and Experimental Measurements
  if (concept.id === 7 || concept.slug === 'measuring-instruments-measurements' || concept.slug === 'measuring-instruments') {
    return (
      <InstrumentsDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
        onNavigateNextChapter={onNavigateNextChapter}
      />
    );
  }

  const cards = CONCEPT_CARDS_MAP[concept.id] || CONCEPT_CARDS_MAP[1];

  // Separate mistake tips vs general/IAT tips
  const mistakeTips = concept.tips?.filter(t => t.type === 'mistake') || [];
  const focusTips = concept.tips?.filter(t => t.type !== 'mistake') || [];

  return (
    <div className="w-full mx-auto box-border space-y-8 animate-in fade-in duration-300">
      {/* ── Signature NEST Takeaway Block ────────────────────────────────── */}
      <TakeawayBlock
        title={`${concept.title} — Key Takeaway`}
        text={concept.summary}
      />

      {/* ── Section A: Concept Introduction ──────────────────────────────── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] sm:text-[11.5px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Overview & Motivation
          </h2>
        </div>
        <p className="text-[14.5px] sm:text-[15px] text-white/90 leading-relaxed font-normal bg-[#0E1328] p-3.5 sm:p-5 rounded-2xl border border-white/5 shadow-md">
          {concept.introduction}
        </p>
      </section>

      {/* ── Signature NEST 3-Column Concept Cards ───────────────────────── */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <h3 className="text-[13.5px] sm:text-[13.5px] font-bold uppercase tracking-wider text-indigo-300 font-heading">
            Core Foundations Breakdown
          </h3>
        </div>
        <ConceptGridBlock items={cards} />
      </section>

      {/* ── Section B: Core Theory ────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-violet-400" />
          <h3 className="text-[13.5px] sm:text-[13.5px] font-bold uppercase tracking-wider text-violet-300 font-heading">
            Detailed Theory & Formulations
          </h3>
        </div>

        <div className="space-y-4">
          {concept.theoryParagraphs.map((para, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-6 rounded-2xl bg-[#0F1428] border border-white/5 space-y-2.5 shadow-sm"
            >
              <h4 className="text-[15px] sm:text-[15.5px] font-bold text-white tracking-wide font-heading">
                {para.heading}
              </h4>
              <p className="text-[14px] sm:text-[14px] text-white/85 leading-[1.72] whitespace-pre-line font-normal">
                {para.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section C: Important Formulas ─────────────────────────────────── */}
      {concept.formulas && concept.formulas.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="text-[13.5px] sm:text-[13.5px] font-bold uppercase tracking-wider text-cyan-300 font-heading">
                Essential Formulas & Relations
              </h3>
            </div>
            <span className="text-[10.5px] text-white/40 font-mono">
              KaTeX Rendered
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {concept.formulas.map((form) => (
              <FormulaBlock key={form.id} formula={form} />
            ))}
          </div>
        </section>
      )}

      {/* ── Section D: Visual Learning & Interactive Simulations ─────────── */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400" />
          <h3 className="text-[13.5px] sm:text-[13.5px] font-bold uppercase tracking-wider text-amber-300 font-heading">
            Visual Learning & Demonstrations
          </h3>
        </div>

        {/* Concept-Specific Interactive Widgets */}
        {concept.id === 1 && (
          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E1326] border border-white/10 space-y-3 shadow-lg">
            <span className="text-[12.5px] sm:text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Unit Invariance Scale Visualizer
            </span>
            <p className="text-[14px] sm:text-[13.5px] text-white/70">
              {"Notice that as unit size increases (1 mm \u2192 1 m \u2192 1 km), numerical magnitude scales downwards:"}
            </p>
            <div className="grid grid-cols-3 gap-2 text-center pt-1 font-mono text-[12.5px] sm:text-[12px]">
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#060814] border border-white/5">
                <span className="text-white/40 block text-[10.5px] sm:text-[10px]">Millimeters</span>
                <span className="text-cyan-300 font-bold tabular-nums">1,000,000 mm</span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#060814] border border-white/5">
                <span className="text-white/40 block text-[10.5px] sm:text-[10px]">Meters (SI)</span>
                <span className="text-white font-bold tabular-nums">1,000 m</span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#060814] border border-white/5">
                <span className="text-white/40 block text-[10.5px] sm:text-[10px]">Kilometers</span>
                <span className="text-violet-300 font-bold tabular-nums">1 km</span>
              </div>
            </div>
          </div>
        )}

        {concept.id === 2 && (
          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E1326] border border-white/10 space-y-3 shadow-lg">
            <span className="text-[12.5px] sm:text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              7 SI Base Quantities & 2019 Defining Invariants
            </span>
            <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#060814]">
              <table className="w-full text-left text-[13px] sm:text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading">
                    <th className="py-2.5 px-3">Quantity</th>
                    <th className="py-2.5 px-3">Unit</th>
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3">Anchor Invariant (2019 CIPM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80 font-mono">
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Length</td><td className="py-2 px-3">meter</td><td className="py-2 px-3 text-cyan-400 font-bold">m</td><td className="py-2 px-3 text-white/50">c = 299,792,458 m/s</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Mass</td><td className="py-2 px-3">kilogram</td><td className="py-2 px-3 text-cyan-400 font-bold">kg</td><td className="py-2 px-3 text-white/50">h = 6.62607015 × 10⁻³⁴ J·s</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Time</td><td className="py-2 px-3">second</td><td className="py-2 px-3 text-cyan-400 font-bold">s</td><td className="py-2 px-3 text-white/50">Δν_Cs = 9,192,631,770 Hz</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Electric Current</td><td className="py-2 px-3">ampere</td><td className="py-2 px-3 text-cyan-400 font-bold">A</td><td className="py-2 px-3 text-white/50">e = 1.602176634 × 10⁻¹⁹ C</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Temperature</td><td className="py-2 px-3">kelvin</td><td className="py-2 px-3 text-cyan-400 font-bold">K</td><td className="py-2 px-3 text-white/50">k = 1.380649 × 10⁻²³ J/K</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Amount of Substance</td><td className="py-2 px-3">mole</td><td className="py-2 px-3 text-cyan-400 font-bold">mol</td><td className="py-2 px-3 text-white/50">N_A = 6.02214076 × 10²³ mol⁻¹</td></tr>
                  <tr><td className="py-2 px-3 font-sans font-medium text-white">Luminous Intensity</td><td className="py-2 px-3">candela</td><td className="py-2 px-3 text-cyan-400 font-bold">cd</td><td className="py-2 px-3 text-white/50">K_cd = 683 lm/W</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {concept.id === 4 && (
          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E1326] border border-white/10 space-y-3 shadow-lg">
            <span className="text-[12.5px] sm:text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Frequent IAT Constants Dimensional Reference
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] sm:text-[13px]">
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Planck's Constant (h):</span>
                <span className="font-mono text-cyan-300 font-bold">[M L² T⁻¹]</span>
              </div>
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Gravitational Constant (G):</span>
                <span className="font-mono text-cyan-300 font-bold">[M⁻¹ L³ T⁻²]</span>
              </div>
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Permittivity (ε₀):</span>
                <span className="font-mono text-cyan-300 font-bold">[M⁻¹ L⁻³ T⁴ A²]</span>
              </div>
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Permeability (μ₀):</span>
                <span className="font-mono text-cyan-300 font-bold">[M L T⁻² A⁻²]</span>
              </div>
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Viscosity Coefficient (η):</span>
                <span className="font-mono text-cyan-300 font-bold">[M L⁻¹ T⁻¹]</span>
              </div>
              <div className="p-3 rounded-xl bg-[#060814] border border-white/5 flex justify-between items-center">
                <span className="text-white/70">Free Space Impedance:</span>
                <span className="font-mono text-cyan-300 font-bold">[M L² T⁻³ A⁻²]</span>
              </div>
            </div>
          </div>
        )}

        {concept.id === 3 && <SigFigTester />}

        {concept.id === 5 && <ErrorCalculator />}

        {concept.id === 6 && (
          <div className="space-y-4">
            <VernierSimulator />
            <ScrewGaugeSimulator />
          </div>
        )}
      </section>

      {/* ── Section E: Solved Examples ────────────────────────────────────── */}
      {concept.solvedExamples && concept.solvedExamples.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <h3 className="text-[13.5px] sm:text-[13.5px] font-bold uppercase tracking-wider text-emerald-300 font-heading">
              Step-by-Step Solved Exemplars
            </h3>
          </div>

          <div className="space-y-3.5">
            {concept.solvedExamples.map((ex) => (
              <SolvedExample key={ex.id} example={ex} />
            ))}
          </div>
        </section>
      )}

      {/* ── Signature NEST Common Mistakes & Focus Blocks ────────────────── */}
      {mistakeTips.map((tip, idx) => (
        <CommonMistakeBlock
          key={`mistake-${idx}`}
          title={tip.title || 'COMMON EXAM MISTAKE'}
          mistake={tip.content}
          correction="Always write down the full governing formula, substitute values strictly in consistent SI units with explicit powers of 10, and verify dimensional homogeneity before computing final decimal numbers."
        />
      ))}

      {focusTips.length > 0 && (
        <IatFocusBlock
          title={`IISER IAT FOCUS · ${concept.title.toUpperCase()}`}
          points={focusTips.map(t => t.content)}
          takeaway="IISER IAT directly tests whether you can calculate fractional errors and dimension powers without guessing."
        />
      )}

      {/* ── Lesson Completion Action ───────────────────────────────────────── */}
      <LessonCompletion
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        hasNextConcept={hasNextConcept}
      />
    </div>
  );
}
