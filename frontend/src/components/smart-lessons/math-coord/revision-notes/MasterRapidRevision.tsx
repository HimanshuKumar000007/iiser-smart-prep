import React, { useState } from 'react';
import {
  Flame,
  AlertTriangle,
  Bookmark,
  Copy,
  Check,
  Zap,
  Sparkles,
  GitFork,
  ArrowRight,
  CheckCircle2,
  ListCheck,
} from 'lucide-react';
import {
  CONIC_PARAMETERS_MASTER,
  LINE_FORMS_MATRIX,
  GENERAL_CONIC_CLASSIFICATION,
  CONIC_DECISION_TREE,
  CONCEPT_TRAPS_MASTER,
  RAPID_RECALL_CHECKLIST,
} from './data/masterRevisionData';
import { InlineMath, BlockMath } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'conics-master'
  | 'lines-matrix'
  | 'general-classification'
  | 'tangents-chords'
  | 'decision-tree'
  | 'traps'
  | 'recall'
  | 'high-yield';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = ({
  formulaBookmarks,
  onToggleFormulaBookmark,
}) => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [trapQuery, setTrapQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const filteredTraps = CONCEPT_TRAPS_MASTER.filter(
    (t) =>
      t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
      t.correction.toLowerCase().includes(trapQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Section Filter Tabs */}
      <div className="p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold block">
              Master Rapid Revision Section · 10–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Consolidated Coordinate Geometry Vault, Conic Synthesis &amp; 36 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'conics-master', label: 'C. Conic Parameters Master' },
            { id: 'lines-matrix', label: 'D. Line Forms Matrix' },
            { id: 'general-classification', label: 'E. 2nd-Degree Conic Tree' },
            { id: 'tangents-chords', label: 'F. Tangents & Chords' },
            { id: 'decision-tree', label: 'I. Conic Decision Engine' },
            { id: 'traps', label: 'J. 36 Concept Traps' },
            { id: 'recall', label: 'K. 28-Point Exam Checklist' },
            { id: 'high-yield', label: 'L. IISER IAT High-Yield' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id as RapidSectionTab)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition cursor-pointer ${
                section === tab.id
                  ? 'bg-amber-500 text-black font-bold shadow-md'
                  : 'bg-white/5 border border-white/5 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION C: CONIC PARAMETERS MASTER COMPARISON */}
      {(section === 'all' || section === 'conics-master') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              Section C: Conic Parameters Master Comparison Table
            </h4>
            <span className="text-[11px] font-mono text-white/40">Circle, Parabola, Ellipse, Hyperbola</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Conic Section</th>
                  <th className="py-2.5 px-3">Standard Equation</th>
                  <th className="py-2.5 px-3">Eccentricity (e)</th>
                  <th className="py-2.5 px-3">Foci</th>
                  <th className="py-2.5 px-3">Directrices</th>
                  <th className="py-2.5 px-3">Latus Rectum</th>
                  <th className="py-2.5 pl-3">Focal Property</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-slate-300 text-[11px]">
                {CONIC_PARAMETERS_MASTER.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition">
                    <td className="py-3 pr-3 font-bold font-sans text-white">{row.conic}</td>
                    <td className="py-3 px-3 text-cyan-200">
                      <InlineMath math={row.standardEquation} />
                    </td>
                    <td className="py-3 px-3 text-amber-300">
                      <InlineMath math={row.eccentricity} />
                    </td>
                    <td className="py-3 px-3 text-emerald-300">
                      <InlineMath math={row.foci} />
                    </td>
                    <td className="py-3 px-3 text-rose-300">
                      <InlineMath math={row.directrices} />
                    </td>
                    <td className="py-3 px-3 text-amber-200">
                      <InlineMath math={row.latusRectumLength} />
                    </td>
                    <td className="py-3 pl-3 text-slate-300 font-sans">
                      <InlineMath math={row.focalDistanceProperty} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: LINE FORMS MATRIX */}
      {(section === 'all' || section === 'lines-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-cyan-400" />
              Section D: The 6 Straight Line Forms Matrix
            </h4>
            <span className="text-[11px] font-mono text-white/40">Canonical Forms &amp; Usage</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {LINE_FORMS_MATRIX.map((item, idx) => (
              <div key={idx} className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.formName}</span>
                </div>
                <div className="p-2 bg-black/40 rounded border border-white/5 text-center font-mono text-cyan-300 text-xs">
                  <BlockMath math={item.equationLatex} />
                </div>
                <div className="text-[11px] text-slate-300">
                  <span className="text-amber-400 font-semibold font-sans">Parameters: </span>
                  <InlineMath math={item.parametersLatex} />
                </div>
                <div className="text-[11px] text-emerald-300">
                  <span className="text-slate-400 font-sans font-semibold">Best Used When: </span>
                  {item.bestUsedWhen}
                </div>
                <div className="text-[10.5px] text-rose-300/90 bg-rose-500/10 p-1.5 rounded border border-rose-500/20">
                  <strong>Caution: </strong> {item.caution}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION E: GENERAL SECOND-DEGREE EQUATION CLASSIFICATION */}
      {(section === 'all' || section === 'general-classification') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-emerald-400" />
              Section E: General Second-Degree Equation Classification Table
            </h4>
            <span className="text-[11px] font-mono text-white/40">ax² + 2hxy + by² + 2gx + 2fy + c = 0</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-emerald-300 font-heading">
                  <th className="py-2.5 pr-3">Discriminant Δ</th>
                  <th className="py-2.5 px-3">Second Invariant (h² - ab)</th>
                  <th className="py-2.5 px-3">Additional Condition</th>
                  <th className="py-2.5 px-3">Conic Nature</th>
                  <th className="py-2.5 pl-3">Canonical Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-slate-300 text-[11px]">
                {GENERAL_CONIC_CLASSIFICATION.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition">
                    <td className="py-2.5 pr-3 text-cyan-300">
                      <InlineMath math={row.discriminantDelta} />
                    </td>
                    <td className="py-2.5 px-3 text-amber-300">
                      <InlineMath math={row.secondInvariant} />
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 font-sans">
                      <InlineMath math={row.additionalCondition} />
                    </td>
                    <td className="py-2.5 px-3 font-sans font-bold text-white">{row.conicNature}</td>
                    <td className="py-2.5 pl-3 text-slate-400">{row.realWorldExample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION F: TANGENTS, NORMALS & CHORD CONDITIONS MATRIX */}
      {(section === 'all' || section === 'tangents-chords') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              Section F: Tangent &amp; Director Circle Synthesis
            </h4>
            <span className="text-[11px] font-mono text-white/40">Slope Forms &amp; Orthogonality</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {
                curve: 'Circle: x² + y² = r²',
                tangentSlope: 'y = mx \\pm r\\sqrt{1 + m^2}',
                tangencyCond: 'c^2 = r^2(1 + m^2)',
                directorCircle: 'x^2 + y^2 = 2r^2',
                directorNote: 'Radius is r√2. Mutually perpendicular tangents intersect here.',
              },
              {
                curve: 'Parabola: y² = 4ax',
                tangentSlope: 'y = mx + \\frac{a}{m} \\quad (m \\neq 0)',
                tangencyCond: 'c = \\frac{a}{m}',
                directorCircle: 'x = -a \\text{ (The Directrix!)}',
                directorNote: 'Perpendicular tangents meet on the directrix (Director circle is a straight line).',
              },
              {
                curve: 'Ellipse: x²/a² + y²/b² = 1',
                tangentSlope: 'y = mx \\pm \\sqrt{a^2 m^2 + b^2}',
                tangencyCond: 'c^2 = a^2 m^2 + b^2',
                directorCircle: 'x^2 + y^2 = a^2 + b^2',
                directorNote: 'Concentric circle of radius √(a² + b²).',
              },
              {
                curve: 'Hyperbola: x²/a² - y²/b² = 1',
                tangentSlope: 'y = mx \\pm \\sqrt{a^2 m^2 - b^2}',
                tangencyCond: 'c^2 = a^2 m^2 - b^2 \\quad (|m| > b/a)',
                directorCircle: 'x^2 + y^2 = a^2 - b^2 \\quad (a > b)',
                directorNote: 'Real only if a > b; empty if a < b; point (0,0) if a = b.',
              },
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-white font-heading">{item.curve}</div>
                <div className="p-2 bg-black/40 rounded border border-white/5 text-center font-mono text-cyan-300 text-xs">
                  <BlockMath math={item.tangentSlope} />
                </div>
                <div className="text-[11px] text-amber-300">
                  <span className="text-slate-400 font-sans font-semibold">Condition: </span>
                  <InlineMath math={item.tangencyCond} />
                </div>
                <div className="text-[11px] text-emerald-300">
                  <span className="text-slate-400 font-sans font-semibold">Director Circle: </span>
                  <InlineMath math={item.directorCircle} />
                </div>
                <div className="text-[10.5px] text-slate-400 font-sans pt-0.5">
                  {item.directorNote}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION I: CONIC DECISION TREE ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-cyan-400" />
              Section I: Interactive Conic Recognition Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">10-Node Classification Tree</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CONIC_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 hover:border-cyan-500/30 transition"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-500/10">
                    {node.id}
                  </span>
                  <span className="text-xs font-bold text-white font-heading">{node.question}</span>
                </div>
                <p className="text-xs text-slate-300">{node.detail}</p>

                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-black/40 border border-emerald-500/20 text-xs space-y-1">
                    <span className="text-emerald-300 font-bold font-heading">
                      {node.recommendation.technique}
                    </span>
                    <div className="font-mono text-cyan-300 text-[11px]">
                      <InlineMath math={node.recommendation.formulaLatex} />
                    </div>
                    <div className="text-[10.5px] text-slate-400">
                      Example: {node.recommendation.example}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION J: 36 CONCEPTUAL TRAPS & PITFALLS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-2">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section J: 36 Conceptual Traps &amp; Pitfalls for IISER IAT
              </h4>
              <p className="text-xs text-slate-400">
                Exam mistakes that cost -1 marks in IISER IAT Mathematics
              </p>
            </div>
            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter traps (e.g. slope, ellipse, normal)..."
              className="px-3 py-1 text-xs rounded-lg bg-black/40 border border-white/10 text-white font-mono outline-none placeholder-white/30 w-full sm:w-64"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredTraps.map((tr) => (
              <div
                key={tr.id}
                className="p-3 rounded-xl bg-black/50 border border-rose-500/20 text-xs space-y-1.5"
              >
                <div className="text-rose-300 font-semibold flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                  <span>{tr.trap}</span>
                </div>
                {tr.whyWrong && (
                  <div className="text-slate-400 pl-3">
                    <span className="text-rose-400/80 font-medium">Why it fails: </span>
                    {tr.whyWrong}
                  </div>
                )}
                <div className="text-emerald-300 pl-3">
                  <span className="text-emerald-400 font-medium">Correction: </span>
                  {tr.correction}
                </div>
                {tr.latex && (
                  <div className="pl-3 font-mono text-cyan-300 pt-0.5">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION K: 28-POINT RAPID RECALL CHECKLIST */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-300 font-heading flex items-center gap-2">
              <ListCheck className="w-4 h-4 text-amber-400" />
              Section K: 28-Point Pre-Exam Rapid Recall Checklist
            </h4>
            <span className="text-[11px] font-mono text-white/40">Quick 3-Minute Pass</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
            {RAPID_RECALL_CHECKLIST.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2.5 hover:border-amber-400/30 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION L: IISER IAT HIGH-YIELD PATTERNS & STRATEGY */}
      {(section === 'all' || section === 'high-yield') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section L: IISER IAT High-Yield Question Archetypes &amp; Strategy
            </h4>
            <span className="text-[11px] font-mono text-white/40">Exam Intelligence</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
              <span className="text-amber-300 font-bold font-heading block">
                Archetype 1: Conic Identification &amp; Completing Square
              </span>
              <p className="text-slate-300 leading-relaxed">
                IISER IAT questions regularly present expanded second-degree equations with non-zero linear terms.
                Complete the square to find center (h, k), extract a and b, and immediately deduce eccentricity e and focal distance.
              </p>
            </div>

            <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
              <span className="text-cyan-300 font-bold font-heading block">
                Archetype 2: Common Tangents &amp; Distance Condition
              </span>
              <p className="text-slate-300 leading-relaxed">
                Problems asking for common tangents between a circle and parabola or two circles. Equate the slope form tangent conditions:
                r√(1 + m²) = a/m, solve for m directly, and count the number of real common tangents.
              </p>
            </div>

            <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
              <span className="text-emerald-300 font-bold font-heading block">
                Archetype 3: Focal Chords &amp; Locus Problems
              </span>
              <p className="text-slate-300 leading-relaxed">
                Focal chord endpoints (at², 2at) and (a/t², -2a/t) with t₁t₂ = -1. Use parametric points to eliminate parameters when
                finding loci of midpoints, circumcenters, or points of intersection of tangents.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
