import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Gauge,
  Info,
  Ruler,
  Sliders,
  Sparkles,
} from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import { VernierSimulator } from '../VernierSimulator';
import { ScrewGaugeSimulator } from '../ScrewGaugeSimulator';
import { ModuleCompletionButton } from '../../shared/ModuleCompletionButton';
import { COMPLETION_LABELS } from '../../shared/completionLabels';

interface InstrumentsDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  onNavigateNextChapter?: () => void;
}

const INSTRUMENT_EXAMPLES = [
  {
    id: 'inst_ex1',
    title: 'IAT Worked Example 1: Non-Standard Vernier Scale (N VSD = (N − 2) MSD)',
    problem:
      'A Vernier calliper has main scale division (MSD) = 0.5 mm, and N divisions of the Vernier scale coincide with (N − 2) divisions of the main scale. If the least count is 0.05 mm, find N.',
    steps: [
      '1. Express 1 VSD in terms of 1 MSD: N · VSD = (N − 2) · MSD ⇒ 1 VSD = ((N − 2)/N) · MSD.',
      '2. Apply general definition: LC = 1 MSD − 1 VSD = [1 − (N − 2)/N] · MSD = (2/N) · MSD.',
      '3. Substitute LC = 0.05 mm and 1 MSD = 0.5 mm: 0.05 = (2/N) × 0.5 = 1/N ⇒ N = 20 divisions.',
    ],
    answer: 'N = 20 divisions',
  },
  {
    id: 'inst_ex2',
    title: 'IAT Worked Example 2: Vernier Reading with Zero Error',
    problem:
      'In a Vernier calliper, 10 VSD = 9 MSD with 1 MSD = 1 mm. While measuring a rod, Vernier zero lies between 3.1 cm and 3.2 cm and the 4th Vernier division coincides with a main scale mark. With zero error = +0.02 cm, find the true length.',
    steps: [
      '1. Least count LC = 1 mm − 0.9 mm = 0.1 mm = 0.01 cm.',
      '2. Observed reading = MSR + (VSC × LC) = 3.1 cm + (4 × 0.01 cm) = 3.14 cm.',
      '3. Corrected (true) reading = Observed − (+0.02 cm) = 3.14 − 0.02 = 3.12 cm.',
    ],
    answer: '3.12 cm (3.14 cm if zero error is zero)',
  },
  {
    id: 'inst_ex3',
    title: 'IAT Worked Example 3: Screw Gauge with Negative Zero Error & Explicit MSD',
    problem:
      'A screw gauge has pitch = 0.5 mm (1 main scale division = 0.5 mm) and 100 circular scale divisions. When closed, the 95th circular division aligns with the reference line. Measuring a glass plate shows 4 main scale divisions and the 30th circular division aligned. Find the actual thickness.',
    steps: [
      '1. Least count LC = Pitch / N = 0.5 mm / 100 = 0.005 mm.',
      '2. Circular scale shows 95th division above zero reference when closed ⇒ negative zero error of (100 − 95) = 5 divisions: Zero Error = −5 × 0.005 mm = −0.025 mm.',
      '3. Observed reading = (4 × 0.5 mm) + (30 × 0.005 mm) = 2.000 + 0.150 = 2.150 mm.',
      '4. True thickness = Observed − Zero Error = 2.150 − (−0.025) = 2.175 mm.',
    ],
    answer: '2.175 mm',
  },
];

export function InstrumentsDetailedRead({
  isCompleted,
  onToggleComplete,
  onPrevConcept,
  hasPrevConcept = true,
  onNavigateNextChapter,
}: InstrumentsDetailedReadProps) {
  const renderMath = (latex: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latex, isBlock);
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto space-y-12 text-[#CAD4E5] font-sans antialiased box-border animate-in fade-in duration-300">
      {/* ── MODULE 07 HERO HEADER ───────────────────────────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0C1226] via-[#0B1024] to-[#0A0C18] border border-cyan-500/25 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 07 • Experimental Instruments
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 24 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Measuring Instruments and Experimental Measurements
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master sub-millimetre length measurements using Vernier Callipers and the Micrometer Screw Gauge. Learn least-count derivations for non-standard scales, positive and negative zero-error sign conventions, and interactive instrument reading checks.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              LC = 1 MSD − 1 VSD
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              LC = Pitch / N_CSD
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              True = Observed − ZE
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — LEAST COUNT PRINCIPLE                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-01" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 01 • Resolving Sub-Millimetre Lengths
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Why We Need Least Count Precision Beyond an Ordinary Metre Scale
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0D1426] border border-white/10 space-y-3 text-[14.5px] leading-relaxed">
          <p>
            A standard laboratory metre scale is graduated in <span className="font-mono text-cyan-300">1 mm</span> intervals — its smallest direct resolution is{' '}
            <span className="font-mono text-cyan-300">1 mm</span>. Measuring wire diameters (<span className="font-mono">~0.5 mm</span>) or thin cover slips accurately requires magnifying fractions of a main-scale division using an auxiliary scale:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px] pt-1">
            <div className="p-3.5 rounded-xl bg-[#070B18] border border-white/10">
              <span className="text-white/50 uppercase text-[10.5px] block font-bold">Metre Scale</span>
              <span className="font-mono text-white font-bold text-[15px]">LC = 1 mm = 0.1 cm</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#070B18] border border-violet-500/25">
              <span className="text-violet-300 uppercase text-[10.5px] block font-bold">Vernier Calliper (Standard)</span>
              <span className="font-mono text-violet-200 font-bold text-[15px]">LC = 0.1 mm = 0.01 cm</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#070B18] border border-cyan-500/25">
              <span className="text-cyan-300 uppercase text-[10.5px] block font-bold">Screw Gauge (Standard)</span>
              <span className="font-mono text-cyan-200 font-bold text-[15px]">LC = 0.01 mm = 0.001 cm</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — VERNIER CALLIPERS: SCALES & LEAST COUNT                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-02" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-400 font-heading">
            Section 02 • Vernier Callipers Mechanics
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Main Scale, Vernier Scale &amp; Least Count Formula
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-violet-500/30 space-y-4">
          <p className="text-[14.5px] text-white/85 leading-relaxed">
            A Vernier calliper pairs a stationary <strong>Main Scale (MSD)</strong> with a sliding <strong>Vernier Scale (VSD)</strong>. The difference between one main scale division and one vernier scale division defines the <strong>Least Count (Vernier Constant)</strong>:
          </p>

          <div
            className="p-3.5 rounded-xl bg-[#070B18] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`\boxed{\text{LC} = 1\,\text{MSD} - 1\,\text{VSD}}, \qquad \text{If } N\,\text{VSD} = (N - k)\,\text{MSD} \implies \boxed{\text{LC} = \frac{k}{N}\,\text{MSD}}`,
                true
              ),
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
            <div className="p-4 rounded-xl bg-[#080D1E] border border-white/10 space-y-1.5">
              <span className="font-bold text-violet-300 flex items-center gap-1.5">
                <Ruler className="w-4 h-4" /> Step-by-Step Observed Reading
              </span>
              <ol className="list-decimal pl-4 space-y-1 text-white/75 text-[12.5px]">
                <li>Read the main scale mark immediately to the left of the Vernier 0 mark → <strong>MSR</strong>.</li>
                <li>Find which Vernier division aligns most closely with any main scale mark → <strong>VSC (coinciding div)</strong>.</li>
                <li className="font-mono text-cyan-300">Observed Reading = MSR + (VSC × LC)</li>
              </ol>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1E] border border-amber-500/25 space-y-1.5">
              <span className="font-bold text-amber-300 flex items-center gap-1.5">
                <Info className="w-4 h-4" /> Exam Generalization Trap
              </span>
              <p className="text-white/75 leading-relaxed text-[12.5px]">
                Do NOT blindly memorize <span className="font-mono">LC = 0.01 cm</span>! IISER IAT often gives non-standard designs like{' '}
                <span className="font-mono text-amber-200">N VSD = (N − 2) MSD</span> or <span className="font-mono text-amber-200">10 VSD = 11 MSD</span> (reversed reading). Always derive from <span className="font-mono">LC = 1 MSD − 1 VSD</span> first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — VERNIER ZERO ERROR & INTERACTIVE DEMO                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-03" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-400 font-heading">
            Section 03 • Zero Error &amp; Interactive Caliper Lab
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Positive &amp; Negative Zero Errors in Vernier Callipers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-amber-500/25 space-y-2">
            <h3 className="font-bold text-amber-300 font-heading">Positive Zero Error (+ZE)</h3>
            <p className="text-white/75 leading-relaxed">
              With jaws closed, the Vernier zero lies to the <strong>right</strong> of Main Scale zero (ahead). Instrument already shows a non-zero positive value.
            </p>
            <p className="font-mono text-amber-200 bg-[#070A18] p-2.5 rounded-lg border border-white/10">
              ZE = +(coinciding div) × LC → Subtract from observed reading!
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-rose-500/25 space-y-2">
            <h3 className="font-bold text-rose-300 font-heading">Negative Zero Error (−ZE)</h3>
            <p className="text-white/75 leading-relaxed">
              With jaws closed, the Vernier zero lies to the <strong>left</strong> of Main Scale zero. If the <span className="font-mono">n</span>th division out of <span className="font-mono">N</span> coincides:
            </p>
            <p className="font-mono text-rose-200 bg-[#070A18] p-2.5 rounded-lg border border-white/10">
              ZE = −(N − n) × LC → Subtract negative = ADD |ZE|!
            </p>
          </div>
        </div>

        <VernierSimulator />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — SCREW GAUGE: PITCH, MSD & CIRCULAR SCALE               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-04" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 04 • Micrometer Screw Gauge Mechanics
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Pitch, Main Scale Division, Circular Scale &amp; Least Count
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 space-y-4">
          <p className="text-[14.5px] text-white/85 leading-relaxed">
            A <strong>screw gauge (micrometer)</strong> advances linearly by exactly one <strong>Pitch</strong> for every single complete rotation (360°) of its thimble. Its circular scale splits one rotation into{' '}
            <span className="font-mono text-cyan-300">N</span> equal divisions (typically 50 or 100):
          </p>

          <div
            className="p-3.5 rounded-xl bg-[#070B18] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath(
                String.raw`\boxed{\text{LC} = \frac{\text{Pitch}}{N_{\text{circular}}}}, \qquad \text{Observed Reading} = (\text{PSR divisions} \times 1\,\text{MSD}) + (\text{CSR} \times \text{LC})`,
                true
              ),
            }}
          />

          <div className="p-4 rounded-xl bg-[#080D1E] border border-amber-500/25 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[13px] text-white/80 leading-relaxed">
              <strong className="text-amber-300">Pay Strict Attention to Main Scale Division Size (MSD):</strong> When a problem states &ldquo;the main scale shows 4 divisions&rdquo;, check what 1 MSD represents! Standard 0.5 mm-pitch screw gauges have <span className="font-mono text-white">1 MSD = 0.5 mm</span> (4 divisions = 2.0 mm), whereas some 0.5 mm-pitch drums mark <span className="font-mono text-white">1 MSD = 1.0 mm</span> with two rotations per division.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — SCREW GAUGE ZERO ERROR & INTERACTIVE DEMO              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-05" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 05 • Screw Gauge Zero Correction &amp; Sandbox
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Zero Error Conventions &amp; Corrected Reading Formula
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-amber-500/25 space-y-2">
            <h3 className="font-bold text-amber-300 font-heading flex items-center gap-2">
              <Gauge className="w-4 h-4" /> Positive Zero Error
            </h3>
            <p className="text-white/75 leading-relaxed">
              Circular scale zero stays <strong>below</strong> the horizontal reference line when jaws touch. If the <span className="font-mono">k</span>th division aligns:
            </p>
            <p className="font-mono text-amber-200 bg-[#070A18] p-2 rounded-lg border border-white/10">
              ZE = +k × LC → Subtract ZE from observed reading.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-emerald-500/25 space-y-2">
            <h3 className="font-bold text-emerald-300 font-heading flex items-center gap-2">
              <Sliders className="w-4 h-4" /> Negative Zero Error
            </h3>
            <p className="text-white/75 leading-relaxed">
              Circular scale zero rises <strong>above</strong> the reference line. If division <span className="font-mono">n</span> aligns on an <span className="font-mono">N</span>-division scale (e.g. 95th of 100):
            </p>
            <p className="font-mono text-emerald-200 bg-[#070A18] p-2 rounded-lg border border-white/10">
              ZE = −(N − n) × LC (e.g. −(100−95) × 0.005 = −0.025 mm)
            </p>
          </div>
        </div>

        <ScrewGaugeSimulator />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — IAT NUMERICAL EXAMPLES                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-06" className="space-y-6 scroll-mt-24 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-emerald-400 font-heading">
            Section 06 • Exam Application Mastery
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          IISER IAT-Level Numericals
        </h2>

        <div className="space-y-4">
          {INSTRUMENT_EXAMPLES.map((ex) => (
            <div key={ex.id} className="p-5 rounded-2xl bg-[#0B1022] border border-white/10 space-y-3">
              <h3 className="text-[15px] font-bold text-white font-heading flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{ex.title}</span>
              </h3>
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
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — FINAL MODULE COMPLETION & NAVIGATION                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="inst-sec-07" className="space-y-6 scroll-mt-24 pt-2 border-t border-white/10">
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold text-white font-heading">
                {isCompleted ? COMPLETION_LABELS.moduleCompleted : 'Final module of Chapter 01'}
              </h4>
              <p className="text-[12.5px] text-emerald-200/80">
                {isCompleted
                  ? 'You have completed all 7 modules in Units, Measurements & Error Analysis. Check your chapter summary below to attempt the chapter quiz.'
                  : 'Complete this concluding experimental-instruments module to finish Units, Measurements & Error Analysis.'}
              </p>
            </div>
          </div>

          <ModuleCompletionButton
            isCompleted={isCompleted}
            onToggle={onToggleComplete}
            variant="banner"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
          {hasPrevConcept && onPrevConcept ? (
            <button
              type="button"
              onClick={onPrevConcept}
              className="px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev: Measurement Errors</span>
            </button>
          ) : (
            <span />
          )}

          {onNavigateNextChapter ? (
            <button
              type="button"
              onClick={onNavigateNextChapter}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <span>Next Chapter: Ch 02 • Motion in a Straight Line</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <a
              href="/chapter2.html"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <span>Next Chapter: Ch 02 • Motion in a Straight Line</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
