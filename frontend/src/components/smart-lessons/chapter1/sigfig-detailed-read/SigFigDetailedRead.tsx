import { useState } from 'react';
import {
  Sparkles,
  Layers,
  ArrowRight,
  ArrowLeft,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  Scale,
  ChevronDown,
  ChevronUp,
  ListOrdered,
  FileCheck,
  Check,
  BookOpen,
  Info,
  Table
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  SIG_FIG_RULES,
  ROUNDING_RULES,
  SIG_FIG_COMMON_MISTAKES,
  SIG_FIG_REVISION_SUMMARY,
  SIG_FIG_DEEP_DIVE
} from './sigFigDetailedReadData';
import { SigFigCountingTester } from './SigFigCountingTester';
import { SigFigRoundingWidget } from './SigFigRoundingWidget';
import { SigFigSolvedExamplesAccordion } from './SigFigSolvedExamplesAccordion';

interface SigFigDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SigFigDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true
}: SigFigDetailedReadProps) {
  // Deep dive drawer
  const [showDeepDiveDrawer, setShowDeepDiveDrawer] = useState(false);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full mx-auto space-y-12 text-[#CAD4E5] font-sans antialiased box-border">
      {/* ── LESSON HERO HEADER (Master Chapter 2 Style) ────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E170A] via-[#161208] to-[#0A0D1A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 02 • Significant Figures & Measurement
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Significant Figures & Scientific Measurement
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Every physical measurement is fundamentally limited by experimental resolution. Discover the mathematical discipline of significant figures: from the six standard NCERT counting rules and unbiased round-half-to-even tie-breaking to calculation guard digits and avoiding subtractive precision loss.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              6 Counting Rules
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Rounding & Guard Digits
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              ± Propagation
            </span>
          </div>
        </div>
      </div>

      {/* ── SECTION 01 — UNDERSTANDING SIGNIFICANT FIGURES ─────────────────── */}
      <section id="sf-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Understanding Significant Figures
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Do Digits Matter in Physics?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In pure mathematics, numbers are abstract ideals: the integer <span className="font-mono text-cyan-300 font-bold">2</span> is identical to <span className="font-mono text-cyan-300 font-bold">2.000000...</span> to infinite precision. In experimental physics, however, <strong>numbers are never abstract</strong>. Every numerical value represents a physical measurement obtained with a real-world instrument having finite resolving power.
          </p>

          <p>
            Suppose you measure the length of an aluminum rod using an ordinary meter scale whose smallest division (least count) is <span className="font-mono text-white">1 mm (0.1 cm)</span>. The edge of the rod lies somewhere between <span className="font-mono text-white">14.3 cm</span> and <span className="font-mono text-white">14.4 cm</span>. By visual estimation between divisions, you judge that it lies roughly halfway across, recording the measurement as:
          </p>

          <div className="p-4 rounded-xl bg-[#090E1F] border border-cyan-500/20 text-center font-mono text-[16px] text-white">
            <span className="text-cyan-400 font-bold">14.3</span>
            <span className="text-amber-400 font-bold">5</span> cm
            <div className="text-[12px] font-sans text-white/50 mt-1">
              <span className="text-cyan-300 font-semibold">14.3</span> (reliably known digits) + <span className="text-amber-300 font-semibold">5</span> (first estimated, uncertain digit)
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0D1224] border border-white/5 space-y-3">
            <h4 className="text-[14px] font-bold text-white uppercase tracking-wider font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              The Formal Scientific Definition (NCERT)
            </h4>
            <blockquote className="border-l-2 border-cyan-400 pl-4 py-1 text-white/90 italic">
              &ldquo;The significant figures in a measured quantity are all the digits that are known reliably plus the first digit that is uncertain.&rdquo;
            </blockquote>
            <p className="text-[13.5px] text-white/70">
              Thus, reporting <span className="font-mono text-cyan-300">14.35 cm</span> explicitly communicates that the digits 1, 4, and 3 are reliably known from the meter scale divisions, while the final digit 5 represents the observer’s visual estimate between divisions.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
            <h4 className="text-[13.5px] font-bold text-cyan-300 uppercase tracking-wider font-heading flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              The "Honesty of Measurement" Principle
            </h4>
            <p className="text-[13.5px] text-white/85 leading-relaxed">
              When you divide mass <span className="font-mono text-white">m = 8.5 g</span> (measured on a rough scale) by volume <span className="font-mono text-white">V = 2.7 cm³</span> (measured in a beaker), a digital calculator displays:
            </p>
            <div className="p-2.5 rounded-lg bg-[#060916] font-mono text-[13.5px] text-cyan-300 text-center border border-white/5">
              8.5 ÷ 2.7 = 3.14814814815... g/cm³
            </div>
            <p className="text-[13px] text-white/75 leading-relaxed">
              Reporting all 10 digits creates the false impression that density has been determined to trillionths of a gram per cubic centimeter when the initial volume was only known to two digits. Significant figure rules ensure that calculated results honestly reflect the resolution of the physical apparatus used.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02 — RULES FOR COUNTING SIGNIFICANT FIGURES ────────────── */}
      <section id="sf-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Systematic Decision Framework
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Rules for Counting Significant Figures (6 NCERT Rules)
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Counting significant figures is governed by six clear rules formalized in the NCERT Physics curriculum:
        </p>

        {/* 6 Rules Table / Cards */}
        <div className="space-y-3">
          {SIG_FIG_RULES.map((r) => (
            <div
              key={r.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/5 hover:border-cyan-500/20 transition-all space-y-3 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-cyan-500/15 text-cyan-400 font-mono font-bold text-[12px] flex items-center justify-center border border-cyan-500/30">
                    {r.id}
                  </span>
                  <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                    {r.name}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-cyan-400/80 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  NCERT Standard
                </span>
              </div>

              <p className="text-[13.5px] text-white/85 leading-relaxed font-normal">
                {r.rule}
              </p>

              {/* Examples Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 font-mono text-[12px]">
                {r.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="p-2.5 rounded-xl bg-[#060916] border border-white/5 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-cyan-300">{ex.value}</span>
                      <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10.5px]">
                        {ex.sf === 999 ? '∞ SF' : `${ex.sf} SF`}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-sans text-white/50 mt-1 leading-tight">
                      {ex.explanation}
                    </span>
                  </div>
                ))}
              </div>

              {r.trapNote && (
                <div className="p-2.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[11.5px] text-cyan-200/90 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Rule Nuance:</strong> {r.trapNote}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Embedded Interactive Digit-by-Digit Inspector (Read-Only) */}
        <div className="pt-2">
          <SigFigCountingTester />
        </div>
      </section>

      {/* ── SECTION 03 — SCIENTIFIC NOTATION ───────────────────────────────── */}
      <section id="sf-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Eliminating Trailing Zero Ambiguity
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Scientific Notation & Order of Magnitude
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Consider a distance written as <span className="font-mono text-cyan-300 font-bold">4700 m</span>. Does this measurement mean it was measured to the nearest 100 meters (2 SF), nearest 10 meters (3 SF), or nearest 1 meter (4 SF)? Because trailing zeros in an integer without a decimal point can be ambiguous, <strong>scientific notation</strong> is the universal scientific standard. Every physical measurement is expressed in the canonical form:
          </p>

          <div className="p-4 rounded-xl bg-[#0C1226] border border-cyan-500/20 text-center font-mono text-[18px] text-white">
            <span className="text-cyan-400 font-bold">a</span> × 10<sup className="text-cyan-300">b</sup>
            <div className="text-[12px] font-sans text-white/50 mt-1">
              where <span className="font-mono text-cyan-300">1 ≤ a &lt; 10</span> (the mantissa) and <span className="font-mono text-cyan-300">b</span> is an integer exponent
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
              <span>← Scroll table horizontally →</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#070A18]">
              <table className="w-full min-w-[520px] text-left text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading">
                    <th className="py-2.5 px-3.5">Intended Precision</th>
                    <th className="py-2.5 px-3.5">Scientific Notation</th>
                    <th className="py-2.5 px-3.5">Significant Figures</th>
                    <th className="py-2.5 px-3.5">Instrument Least Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80 font-mono">
                  <tr>
                    <td className="py-2.5 px-3.5 font-sans text-white font-medium">To nearest 100 m</td>
                    <td className="py-2.5 px-3.5 text-cyan-400 font-bold">4.7 × 10³ m</td>
                    <td className="py-2.5 px-3.5 text-emerald-400 font-bold">2 SF</td>
                    <td className="py-2.5 px-3.5 text-white/50">100 m</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 font-sans text-white font-medium">To nearest 10 m</td>
                    <td className="py-2.5 px-3.5 text-cyan-400 font-bold">4.70 × 10³ m</td>
                    <td className="py-2.5 px-3.5 text-emerald-400 font-bold">3 SF</td>
                    <td className="py-2.5 px-3.5 text-white/50">10 m</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 font-sans text-white font-medium">To nearest 1 m</td>
                    <td className="py-2.5 px-3.5 text-cyan-400 font-bold">4.700 × 10³ m</td>
                    <td className="py-2.5 px-3.5 text-emerald-400 font-bold">4 SF</td>
                    <td className="py-2.5 px-3.5 text-white/50">1 m</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-2 text-[13.5px]">
            <h4 className="font-bold text-cyan-300 uppercase tracking-wider font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Preserving Precision During Unit Conversion
            </h4>
            <p className="text-white/80 leading-relaxed">
              Unit conversion does not alter actual measurement precision. For example, while <span className="font-mono text-cyan-300">230 cm</span> is numerically equal to <span className="font-mono text-cyan-300">2.30 m</span>, writing <span className="font-mono">230 cm</span> introduces ambiguous trailing zeros. To clearly preserve the 3 significant figures of the original measurement, express it in scientific notation as <span className="font-mono text-emerald-300 font-bold">2.30 × 10² cm</span>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B1024] border border-white/5 space-y-2 text-[13.5px]">
            <h4 className="font-bold text-violet-300 uppercase tracking-wider font-heading flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-violet-400" />
              NCERT Order of Magnitude Rule
            </h4>
            <p className="text-white/80 leading-relaxed">
              To express the order of magnitude of a quantity <span className="font-mono text-cyan-300">a × 10ᵇ</span>:
            </p>
            <ul className="list-disc list-inside space-y-1 text-white/70 pl-2">
              <li>If <span className="font-mono text-cyan-300">a ≤ 5</span>: the order of magnitude is <span className="font-mono text-cyan-300">10ᵇ</span> (e.g., <span className="font-mono">4.2 × 10⁶ m → 10⁶ m</span>).</li>
              <li>If <span className="font-mono text-cyan-300">a &gt; 5</span>: round <span className="font-mono text-cyan-300">a</span> to <span className="font-mono text-cyan-300">10¹</span>; the order of magnitude becomes <span className="font-mono text-cyan-300">10ᵇ⁺¹</span> (e.g., <span className="font-mono">7.8 × 10⁻⁴ kg → 10⁻³ kg</span>).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── SECTION 04 — ROUNDING RULES ────────────────────────────────────── */}
      <section id="sf-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Unbiased Scientific Rounding
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Rounding Rules (NCERT Round-Half-to-Even)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In elementary mathematics, children learn the simple heuristic: <em>&ldquo;If the next digit is 5 or greater, round up.&rdquo;</em> However, in scientific datasets, always rounding 5 up introduces a systematic positive bias.
          </p>

          <p>
            To neutralize statistical drift, NCERT adopts <strong>Round-Half-to-Even</strong> (also called Banker’s Rounding):
          </p>

          {/* 4 Rounding Rules Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROUNDING_RULES.map((rr) => (
              <div
                key={rr.id}
                className="p-4 rounded-xl bg-[#090E20] border border-white/5 space-y-2.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-5 h-5 rounded-md bg-violet-500/20 text-violet-300 font-mono font-bold text-[11px] flex items-center justify-center">
                      R{rr.id}
                    </span>
                    <span className="text-[11.5px] font-bold text-violet-300 uppercase tracking-wider font-heading">
                      {rr.id === 4 ? 'NCERT Tie-Breaking' : `Condition ${rr.id}`}
                    </span>
                  </div>
                  <p className="text-[13px] text-white/90 font-medium leading-snug">
                    {rr.condition}
                  </p>
                  <p className="text-[12.5px] text-cyan-300/90 leading-snug mt-1">
                    → <strong>Action:</strong> {rr.action}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-white/5 pt-2 font-mono text-[11.5px]">
                  {rr.examples.map((ex, exIdx) => (
                    <div key={exIdx} className="flex justify-between items-center text-white/70">
                      <span>{ex.original} → <strong className="text-emerald-400">{ex.rounded}</strong></span>
                      <span className="text-[10px] text-white/40 font-sans">{ex.reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Educational Highlight */}
          <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-3 text-[13.5px] text-cyan-200/90">
            <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-cyan-300 block mb-1">
                Comparing 2.7450 vs. 2.7350
              </strong>
              <span>
                Both values round off to the exact same number: <strong className="font-mono text-white">2.74</strong>.
                <br />
                • In <span className="font-mono">2.7450</span>, the preceding digit 4 is <em>even</em>, so it remains <strong className="font-mono text-white">2.74</strong>.
                <br />
                • In <span className="font-mono">2.7350</span>, the preceding digit 3 is <em>odd</em>, so it increases by 1 to make it even: <strong className="font-mono text-white">2.74</strong>.
              </span>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Rounding Simulator */}
        <div className="pt-2">
          <SigFigRoundingWidget />
        </div>
      </section>

      {/* ── SECTION 05 — ARITHMETIC WITH SIGNIFICANT FIGURES ───────────────── */}
      <section id="sf-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Arithmetic Operations Framework
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Arithmetic with Significant Figures
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            When performing mathematical operations on measured quantities, the final result can never be more precise than the least precise input. The governing criteria for <strong>addition/subtraction</strong> and <strong>multiplication/division</strong> differ fundamentally:
          </p>

          {/* Comparison Cards: Addition vs Multiplication */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Addition & Subtraction */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090F24] border border-cyan-500/30 space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[13px] font-bold text-cyan-400 uppercase tracking-wider font-heading">
                  1. Addition & Subtraction
                </span>
                <span className="text-[11px] font-mono bg-cyan-500/10 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/20">
                  Decimal Places Rule
                </span>
              </div>
              <p className="text-[13.5px] text-white/80 leading-relaxed">
                The final result must retain only as many <strong>decimal places</strong> as are present in the measurement with the fewest decimal places (absolute precision limit).
              </p>
              <div className="p-3 rounded-xl bg-[#050814] border border-white/5 font-mono text-[12.5px] space-y-1">
                <div className="flex justify-between text-white/70">
                  <span>&nbsp;&nbsp;436.32 g</span>
                  <span className="text-white/40 font-sans text-[11px]">(2 DP)</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>+ &nbsp;227.2 &nbsp;g</span>
                  <span className="text-cyan-300 font-sans text-[11px] font-bold">(1 DP ← limiting!)</span>
                </div>
                <div className="flex justify-between text-white/70 border-b border-white/10 pb-1">
                  <span>+ &nbsp;&nbsp;&nbsp;0.301 g</span>
                  <span className="text-white/40 font-sans text-[11px]">(3 DP)</span>
                </div>
                <div className="flex justify-between text-white font-bold pt-1">
                  <span>= 663.821 g</span>
                  <span className="text-white/50 font-sans text-[11px]">unrounded sum</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-emerald-500/20">
                  <span>Report: 663.8 g</span>
                  <span className="text-emerald-300 font-sans text-[11px]">1 DP (4 SF)</span>
                </div>
              </div>
            </div>

            {/* Multiplication & Division */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090F24] border border-violet-500/30 space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[13px] font-bold text-violet-400 uppercase tracking-wider font-heading">
                  2. Multiplication & Division
                </span>
                <span className="text-[11px] font-mono bg-violet-500/10 text-violet-300 px-2 py-0.5 rounded border border-violet-500/20">
                  Significant Figures Rule
                </span>
              </div>
              <p className="text-[13.5px] text-white/80 leading-relaxed">
                The final result must retain only as many <strong>significant figures</strong> as are present in the factor with the fewest significant figures (relative precision limit).
              </p>
              <div className="p-3 rounded-xl bg-[#050814] border border-white/5 font-mono text-[12.5px] space-y-1">
                <div className="flex justify-between text-white/70">
                  <span>Mass m = 4.237 g</span>
                  <span className="text-white/40 font-sans text-[11px]">(4 SF)</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Volume V = 2.5 cm³</span>
                  <span className="text-violet-300 font-sans text-[11px] font-bold">(2 SF ← limiting!)</span>
                </div>
                <div className="flex justify-between text-white font-bold pt-1 border-t border-white/10">
                  <span>ρ = m/V = 1.6948...</span>
                  <span className="text-white/50 font-sans text-[11px]">unrounded quotient</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-emerald-500/20">
                  <span>Report: 1.7 g/cm³</span>
                  <span className="text-emerald-300 font-sans text-[11px]">2 SF (governed by V)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Guard Digits Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
            <h4 className="text-[13.5px] font-bold text-cyan-300 uppercase tracking-wider font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              The Guard Digits Strategy
            </h4>
            <p className="text-[13.5px] text-white/85 leading-relaxed">
              In multi-step calculations, do not round intermediate steps. Retain at least <strong>1 or 2 extra guard digits</strong> during scratch calculations, and round off to the appropriate significant figures <em>only at the very final reported answer</em>. Early rounding leads to compounded numerical drift.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06 — COMMON MISTAKES ───────────────────────────────────── */}
      <section id="sf-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • Important Conceptual Pitfalls
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Avoid Precision Pitfalls in Long Calculations
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          In physics calculations, minor procedural oversights can distort reported precision. Review these eight key conceptual distinctions:
        </p>

        {/* 8 Common Mistake Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {SIG_FIG_COMMON_MISTAKES.map((cm) => (
            <div
              key={cm.id}
              className="p-4 rounded-xl bg-[#090D20] border border-white/5 space-y-2.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                    {cm.id}
                  </span>
                  <h4 className="text-[13.5px] font-bold text-white font-heading">
                    {cm.title}
                  </h4>
                </div>

                <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-500/20 text-[12px] text-rose-200/90 leading-snug">
                  <strong>Misconception:</strong> {cm.mistake}
                </div>

                <p className="text-[12px] text-white/70 leading-relaxed mt-2">
                  <strong className="text-white/90">Explanation:</strong> {cm.whyWrong}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-[11.5px] text-emerald-200/90 space-y-1">
                <div className="flex items-center gap-1 font-bold text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  <span>Correct Procedure:</span>
                </div>
                <p>{cm.correctWay}</p>
                <div className="font-mono text-[11px] text-white/90 pt-1 border-t border-emerald-500/15">
                  {cm.example}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 07 — LEARN THROUGH SOLVED PROBLEMS ─────────────────────── */}
      <section id="sf-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Step-by-Step Solved Exemplars
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Learn Through Solved Problems (4 Essential + 6 Expandable)
          </h3>
          <span className="text-[11.5px] font-mono text-cyan-300 bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20 self-start sm:self-auto">
            10 Worked Solutions
          </span>
        </div>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Carefully study these step-by-step exemplars covering counting nuances, round-half-to-even tie-breaking, density division, perimeter vs. area arithmetic distinctions, and subtractive cancellation:
        </p>

        {/* Solved Examples Accordion */}
        <SigFigSolvedExamplesAccordion />
      </section>

      {/* ── SECTION 08 — WHAT YOU MUST REMEMBER (SUMMARY ONLY) ─────────────── */}
      <section id="sf-sec-08" className="space-y-8 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Final Revision Summary
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Final Revision & Master Synthesis
        </h3>

        {/* ── PART 1: MASTER REVISION CARD ──────────────────────────────────── */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-cyan-400" />
                <h4 className="text-[16px] sm:text-[17px] font-bold text-white font-heading">
                  {SIG_FIG_REVISION_SUMMARY.title}
                </h4>
              </div>
              <p className="text-[12.5px] text-white/50 mt-0.5">
                {SIG_FIG_REVISION_SUMMARY.subtitle}
              </p>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/30 self-start sm:self-auto">
              Concise Synthesis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SIG_FIG_REVISION_SUMMARY.sections.map((sec, sIdx) => (
              <div
                key={sIdx}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 space-y-2"
              >
                <h5 className="text-[13px] font-bold text-cyan-300 font-heading">
                  {sec.heading}
                </h5>
                <ul className="space-y-1.5 text-[12px] text-white/75 leading-relaxed">
                  {sec.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── RAPID DECISION REFERENCE TABLE ─────────────────────────────────── */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2 text-white font-bold text-[13.5px] font-heading">
              <Table className="w-4 h-4 text-cyan-400" />
              <span>Rapid Decision Reference Table</span>
            </div>

            <div className="space-y-1.5">
              <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
                <span>← Scroll table horizontally →</span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#060916]">
                <table className="w-full min-w-[500px] text-left text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading">
                    <th className="py-2.5 px-3">Operation / Scenario</th>
                    <th className="py-2.5 px-3">Governing Principle</th>
                    <th className="py-2.5 px-3">Standard Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {SIG_FIG_REVISION_SUMMARY.rapidTable?.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.02]">
                      <td className="py-2 px-3 font-mono text-cyan-300 font-medium">{row.operation}</td>
                      <td className="py-2 px-3 text-white/70">{row.rule}</td>
                      <td className="py-2 px-3 font-mono text-emerald-400 font-bold">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          </div>
        </div>

        {/* ── OPTIONAL DEEP-DIVE DRAWER: GO DEEPER ───────────────────────────── */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#090E20] border border-violet-500/20 space-y-3">
          <button
            onClick={() => setShowDeepDiveDrawer(prev => !prev)}
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[14.5px] font-bold text-white font-heading">
                  {SIG_FIG_DEEP_DIVE.title}
                </h4>
                <p className="text-[12px] text-white/50">
                  {SIG_FIG_DEEP_DIVE.subtitle}
                </p>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/5 text-white/70">
              {showDeepDiveDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {showDeepDiveDrawer && (
            <div className="pt-3 border-t border-white/5 space-y-4 text-[13px] text-white/80 animate-in fade-in duration-200">
              {SIG_FIG_DEEP_DIVE.topics.map((top) => (
                <div key={top.id} className="p-3.5 rounded-xl bg-[#060916] border border-white/5 space-y-1.5">
                  <h5 className="text-[13.5px] font-bold text-violet-300 font-heading">
                    {top.title}
                  </h5>
                  <p className="leading-relaxed whitespace-pre-line text-white/70">
                    {top.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── LESSON COMPLETION & TOPIC NAVIGATION ───────────────────────────── */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] to-[#0A0E1F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <h4 className="text-[15px] font-bold text-white font-heading flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Lesson Progress Tracking
            </h4>
            <p className="text-[12.5px] text-white/60">
              Completed all 8 sections? Mark this lesson complete to update your IISER 2027 roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-white/10 text-white hover:bg-white/15 border border-white/20'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
            </button>

            {hasPrevConcept && onPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: SI Units</span>
              </button>
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 03 • Dimensions of Physical Quantities</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
