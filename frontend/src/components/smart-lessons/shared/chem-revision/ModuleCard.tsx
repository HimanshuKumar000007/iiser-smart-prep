import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Highlighter,
  AlertTriangle,
  Zap,
  Sparkles,
  Brain,
  FlaskConical,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import {
  ChemRevisionModule,
  RevisionMode,
} from './types';
import {
  InlineMath,
  BlockMath,
  FormattedMathText,
  useSafeIsLight,
} from './ChemMathView';
import { ResponsiveDiagramFrame } from './ResponsiveDiagramFrame';
import { ResponsiveTable } from './ResponsiveTable';

export interface ModuleCardProps {
  mod: ChemRevisionModule;
  mode: Extract<RevisionMode, 'quick' | 'complete'>;
  isCompleted: boolean;
  isBookmarked: boolean;
  highlightNote?: string;
  formulaBookmarks: Record<string, boolean>;
  onToggleComplete: () => void;
  onToggleModuleBookmark: () => void;
  onToggleHighlight: (note?: string) => void;
  onToggleFormulaBookmark: (formulaId: string) => void;
  renderDiagram: (key: string) => React.ReactNode;
  renderTool: (key: string) => React.ReactNode;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  mod,
  mode,
  isCompleted,
  isBookmarked,
  highlightNote,
  formulaBookmarks,
  onToggleComplete,
  onToggleModuleBookmark,
  onToggleHighlight,
  onToggleFormulaBookmark,
  renderDiagram,
  renderTool,
}) => {
  const isLight = useSafeIsLight();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllExamplesInQuick, setShowAllExamplesInQuick] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState(highlightNote ?? '');

  const isQuick = mode === 'quick';
  const isHighlighted = highlightNote !== undefined;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const definitions = (mod.definitions ?? []).filter((d) => !isQuick || !d.isExtension);
  const keyPoints = (mod.keyPoints ?? []).filter((p) => !isQuick || !p.isExtension);
  const formulas = (mod.formulas ?? []).filter((f) => !isQuick || !f.isExtension);
  const chemicalEquations = (mod.chemicalEquations ?? []).filter((e) => !isQuick || !e.isExtension);
  const derivations = isQuick ? [] : (mod.derivations ?? []);
  const tables = (mod.tables ?? []).filter((t) => !isQuick || !t.isExtension);
  const traps = (mod.traps ?? []).filter((t) => !isQuick || !t.isExtension);
  const conceptualApps = isQuick ? [] : (mod.conceptualApplications ?? []);
  const allExamples = mod.workedExamples ?? [];
  const quickExamples = allExamples.filter((ex) => ex.isQuickCore);
  const displayedExamples = isQuick
    ? showAllExamplesInQuick
      ? allExamples
      : quickExamples.slice(0, 1)
    : allExamples;

  // Canvas-flush on <768px (zero horizontal border/padding loss); subtle card elevation on md+
  const articleSurfaceCls = isHighlighted
    ? isLight
      ? 'border-amber-400 bg-amber-50/40 md:bg-amber-50/70 md:ring-1 md:ring-amber-300/60'
      : 'border-amber-400/50 bg-amber-500/[0.04] md:bg-[#0b1024] md:ring-1 md:ring-amber-400/30'
    : isLight
    ? 'border-slate-200 md:bg-white md:shadow-sm'
    : 'border-white/10 md:bg-[#090D22]/95 md:shadow-xl';

  const blockCardCls = isLight
    ? 'bg-slate-50/85 border-slate-200 text-slate-900'
    : 'bg-[#050814]/90 border-white/10 text-white/90';

  return (
    <article
      id={`chem-mod-${mod.id}`}
      className={`w-full min-w-0 py-4 px-0 border-b rounded-none md:p-6 md:rounded-2xl md:border space-y-4 md:space-y-5 transition-colors ${articleSurfaceCls}`}
    >
      {/* Module Header */}
      <header
        className={`flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 pb-3 border-b ${
          isLight ? 'border-slate-200' : 'border-white/10'
        }`}
      >
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-mono">
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                isLight
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}
            >
              Mod {mod.code}
            </span>
            <span
              className={`px-2 py-0.5 rounded font-semibold border ${
                mod.syllabusTag === 'IISER Extension'
                  ? isLight
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    : 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30'
                  : isLight
                  ? 'bg-cyan-50 text-cyan-800 border-cyan-200'
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30'
              }`}
            >
              {mod.syllabusTag}
            </span>
            <span className={isLight ? 'text-slate-600' : 'text-white/60'}>
              {mod.priority} · ~{mod.estimatedMinutes}m
            </span>
          </div>

          <h3
            className={`text-[19px] min-[360px]:text-[21px] md:text-[24px] font-bold font-heading leading-snug ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            {mod.title}
          </h3>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isHighlighted) {
                setEditingNote((p) => !p);
              } else {
                onToggleHighlight('Key point highlighted');
              }
            }}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl text-[12px] font-mono border flex items-center gap-1.5 transition cursor-pointer ${
              isHighlighted
                ? 'bg-yellow-400 text-black border-yellow-500 font-bold'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
            title={isHighlighted ? 'Highlighted (click to edit/remove note)' : 'Highlight module'}
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>{isHighlighted ? 'Highlighted' : 'Highlight'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleModuleBookmark}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl text-[12px] font-mono border flex items-center gap-1.5 transition cursor-pointer ${
              isBookmarked
                ? 'bg-amber-500/20 border-amber-400 text-amber-400 font-bold'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Save module'}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${isBookmarked ? 'text-amber-400 fill-amber-400' : ''}`}
            />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl text-[12px] font-mono font-bold border flex items-center gap-1.5 transition cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 text-black border-emerald-400'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                : 'bg-white/5 border-white/15 text-white/85 hover:bg-white/10'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Revised' : 'Mark Done'}</span>
          </button>
        </div>
      </header>

      {/* Personal Highlight Note Drawer */}
      {editingNote && isHighlighted && (
        <div
          className={`p-3 rounded-xl border space-y-2 text-[13px] ${
            isLight
              ? 'bg-amber-50 border-amber-300 text-slate-800'
              : 'bg-amber-500/10 border-amber-400/30 text-amber-100'
          }`}
        >
          <div className="flex items-center justify-between font-mono font-bold">
            <span>Personal Study Highlight Note</span>
            <button
              type="button"
              onClick={() => {
                onToggleHighlight(undefined);
                setEditingNote(false);
              }}
              className="text-rose-400 hover:underline cursor-pointer"
            >
              Remove
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              placeholder="Write personal reminder or formula note..."
              className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg border text-sm focus:outline-none ${
                isLight
                  ? 'bg-white border-amber-300 text-slate-900'
                  : 'bg-[#050814] border-white/15 text-white'
              }`}
            />
            <button
              type="button"
              onClick={() => {
                onToggleHighlight(draftNote.trim() || 'Key point highlighted');
                setEditingNote(false);
              }}
              className="min-h-[40px] px-4 py-1.5 rounded-lg bg-amber-500 text-black font-bold cursor-pointer"
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {isHighlighted && !editingNote && highlightNote && (
        <div
          className={`px-3 py-2 rounded-xl border text-[13px] flex items-center justify-between ${
            isLight
              ? 'bg-yellow-50 border-yellow-300 text-amber-900'
              : 'bg-yellow-500/10 border-yellow-400/30 text-yellow-200'
          }`}
        >
          <span>
            <strong className="font-mono text-[11px] uppercase mr-2">Note:</strong>
            {highlightNote}
          </span>
          <button
            type="button"
            onClick={() => {
              setDraftNote(highlightNote);
              setEditingNote(true);
            }}
            className="text-xs underline ml-2 shrink-0 cursor-pointer"
          >
            Edit
          </button>
        </div>
      )}

      {/* Concept Snapshot — Canvas-flush prose with crisp left accent stripe */}
      <div
        className={`pl-3 py-0.5 border-l-[3px] border-l-amber-400 md:p-4 md:rounded-xl md:border text-[15px] min-[360px]:text-base md:text-[16.5px] leading-[1.7] ${
          isLight
            ? 'text-slate-800 md:bg-slate-50 md:border-slate-200'
            : 'text-white/90 md:bg-[#060917] md:border-white/10'
        }`}
      >
        <FormattedMathText text={mod.conceptSnapshot} />
      </div>

      {/* Definitions — Clean flat reading rows on mobile, 2-col grid on md+ */}
      {definitions.length > 0 && (
        <section className="space-y-2 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading ${
              isLight ? 'text-cyan-800' : 'text-cyan-300'
            }`}
          >
            Essential Definitions &amp; Symbols
          </h4>
          <div
            className={`divide-y md:divide-y-0 md:grid md:grid-cols-2 md:gap-3 ${
              isLight ? 'divide-slate-200' : 'divide-white/10'
            }`}
          >
            {definitions.map((def, idx) => (
              <div
                key={idx}
                className={`py-2.5 px-0 md:p-3.5 md:rounded-xl md:border space-y-1.5 ${
                  isLight ? 'md:bg-slate-50 md:border-slate-200 md:text-slate-800' : 'md:bg-[#050814] md:border-white/10 md:text-white/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[15px] min-[360px]:text-base font-bold">{def.term}</span>
                  {def.symbol && (
                    <span
                      className={`px-2 py-0.5 rounded border text-[13px] font-mono max-w-full overflow-x-auto ${
                        isLight
                          ? 'bg-slate-100 border-slate-200 text-amber-800'
                          : 'bg-white/5 border-white/10 text-amber-300'
                      }`}
                    >
                      <InlineMath math={def.symbol} />
                    </span>
                  )}
                </div>
                <p className="text-[15px] min-[360px]:text-base leading-[1.65] opacity-90">
                  <FormattedMathText text={def.definition} />
                </p>
                {def.condition && (
                  <p
                    className={`text-[12.5px] min-[360px]:text-[13px] font-mono ${
                      isLight ? 'text-amber-700' : 'text-amber-300/85'
                    }`}
                  >
                    Condition: <FormattedMathText text={def.condition} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Key Concepts — Direct canvas prose list on mobile */}
      {keyPoints.length > 0 && (
        <section className="space-y-2 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading flex items-center gap-2 ${
              isLight ? 'text-slate-800' : 'text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Core Concepts &amp; Relationships</span>
          </h4>
          <ul
            className={`space-y-2.5 md:p-4 md:rounded-xl md:border text-[15px] min-[360px]:text-base leading-[1.68] ${
              isLight
                ? 'text-slate-800 md:bg-slate-50 md:border-slate-200'
                : 'text-white/90 md:bg-[#050814] md:border-white/10'
            }`}
          >
            {keyPoints.map((kp) => (
              <li key={kp.id} className="flex items-start gap-2.5">
                <span className="text-amber-400 font-bold mt-0.5 shrink-0">•</span>
                <div className="flex-1 min-w-0">
                  {kp.isExtension && (
                    <span className="mr-1.5 px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono text-[11px] font-bold">
                      Extension
                    </span>
                  )}
                  <FormattedMathText text={kp.text} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Chemical Equations (mhchem) — Single-level container */}
      {chemicalEquations.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading flex items-center gap-2 ${
              isLight ? 'text-emerald-800' : 'text-emerald-300'
            }`}
          >
            <FlaskConical className="w-4 h-4 shrink-0" />
            <span>Balanced Chemical Equations</span>
          </h4>
          <div className="space-y-2.5">
            {chemicalEquations.map((eq) => (
              <div key={eq.id} className={`p-2.5 sm:p-3.5 rounded-xl border space-y-1.5 ${blockCardCls}`}>
                <div className="flex items-center justify-between gap-2 text-[14px] min-[360px]:text-[15px]">
                  <span className="font-semibold">{eq.title}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(eq.id, eq.ce)}
                    className="p-1.5 rounded-lg hover:bg-white/10 opacity-75 hover:opacity-100 cursor-pointer shrink-0"
                    title="Copy equation LaTeX"
                    aria-label={`Copy ${eq.title}`}
                  >
                    {copiedId === eq.id ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <BlockMath math={eq.ce} bare />
                {eq.note && (
                  <p className="text-[13px] min-[360px]:text-sm opacity-85 leading-[1.6]">
                    <FormattedMathText text={eq.note} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formula Vault — Single-level highlighted boxes */}
      {formulas.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading ${
              isLight ? 'text-amber-800' : 'text-amber-300'
            }`}
          >
            Key Formulas &amp; Conditions
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {formulas.map((f) => {
              const fBkm = !!formulaBookmarks[f.id];
              return (
                <div
                  key={f.id}
                  className={`p-2.5 sm:p-3.5 rounded-xl border border-l-[3px] border-l-cyan-400 space-y-2 ${blockCardCls}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[14px] min-[360px]:text-[15px] font-bold ${
                        isLight ? 'text-cyan-800' : 'text-cyan-300'
                      }`}
                    >
                      {f.title}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(f.id, f.latex)}
                        className="p-1.5 rounded-lg hover:bg-white/10 opacity-70 hover:opacity-100 cursor-pointer"
                        title="Copy formula LaTeX"
                        aria-label={`Copy ${f.title}`}
                      >
                        {copiedId === f.id ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFormulaBookmark(f.id)}
                        className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                        title="Bookmark formula"
                        aria-label={`Bookmark ${f.title}`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${
                            fBkm ? 'text-amber-400 fill-amber-400' : 'opacity-45'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <BlockMath math={f.latex} bare />
                  <div className="space-y-1 text-[13px] min-[360px]:text-[13.5px] leading-[1.55]">
                    {f.symbols && (
                      <div className="opacity-90">
                        <strong>Symbols:</strong> <FormattedMathText text={f.symbols} />
                      </div>
                    )}
                    {f.units && (
                      <div className="opacity-90 font-mono text-[12.5px] min-[360px]:text-[13px]">
                        <strong>Units:</strong> <FormattedMathText text={f.units} />
                      </div>
                    )}
                    {f.condition && (
                      <div className={isLight ? 'text-amber-800' : 'text-amber-300/95'}>
                        <strong>Condition:</strong> <FormattedMathText text={f.condition} />
                      </div>
                    )}
                    {f.commonMistake && (
                      <div className={isLight ? 'text-rose-700' : 'text-rose-300'}>
                        <strong>Trap:</strong> <FormattedMathText text={f.commonMistake} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Sequential Derivations */}
      {derivations.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading ${
              isLight ? 'text-indigo-800' : 'text-indigo-300'
            }`}
          >
            Derivations &amp; First-Principles Proofs
          </h4>
          <div className="space-y-3">
            {derivations.map((der) => (
              <div key={der.id} className={`p-2.5 sm:p-4 rounded-xl border space-y-2 ${blockCardCls}`}>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[15px] font-bold">{der.title}</span>
                  {der.condition && (
                    <span className="text-[12px] font-mono opacity-75">{der.condition}</span>
                  )}
                </div>
                <ol className="list-decimal list-inside space-y-2 text-[15px] min-[360px]:text-base leading-[1.65] opacity-90">
                  {der.steps.map((s, idx) => (
                    <li key={idx}>
                      <FormattedMathText text={s} />
                    </li>
                  ))}
                </ol>
                <BlockMath math={der.conclusionLatex} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Scientific SVG Diagrams with Expand + Zoom/Pan Lightbox */}
      {mod.diagrams && mod.diagrams.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading flex items-center gap-2 ${
              isLight ? 'text-cyan-800' : 'text-cyan-300'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Scientific Diagrams &amp; Particle Visuals</span>
          </h4>
          <div className="space-y-3">
            {mod.diagrams.map((dKey) => (
              <ResponsiveDiagramFrame
                key={dKey}
                title={dKey.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                caption={mod.diagramCaptions?.[dKey]}
              >
                {renderDiagram(dKey)}
              </ResponsiveDiagramFrame>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Visualization Tool (Lazy-loaded cleanly) */}
      {mod.interactiveTool &&
        (!isQuick ? (
          <section className="pt-1">
            <React.Suspense
              fallback={
                <div className="p-4 rounded-xl border border-white/10 text-sm font-mono opacity-70">
                  Loading interactive simulation...
                </div>
              }
            >
              {renderTool(mod.interactiveTool)}
            </React.Suspense>
          </section>
        ) : (
          <details className={`rounded-xl border p-2.5 sm:p-3.5 text-sm ${blockCardCls}`}>
            <summary className="cursor-pointer font-mono font-bold text-cyan-400 flex items-center gap-2 min-h-[36px]">
              <FlaskConical className="w-4 h-4 shrink-0" />
              <span>Open Interactive Simulator / Calculator</span>
            </summary>
            <div className="mt-3">
              <React.Suspense
                fallback={
                  <div className="p-4 rounded-xl border border-white/10 text-sm font-mono opacity-70">
                    Loading interactive simulation...
                  </div>
                }
              >
                {renderTool(mod.interactiveTool)}
              </React.Suspense>
            </div>
          </details>
        ))}

      {/* Comparison Tables */}
      {tables.length > 0 && (
        <section className="space-y-3 pt-1">
          {tables.map((tbl, tIdx) => (
            <ResponsiveTable key={tIdx} table={tbl} />
          ))}
        </section>
      )}

      {/* Shortcuts & Memory Techniques */}
      {((mod.shortcuts && mod.shortcuts.length > 0) ||
        (mod.memoryTechniques && mod.memoryTechniques.length > 0)) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {mod.shortcuts?.map((s) => (
            <div
              key={s.id}
              className={`p-2.5 sm:p-3.5 rounded-xl border border-l-[3px] border-l-emerald-400 space-y-1.5 ${
                isLight
                  ? 'bg-emerald-50/80 border-emerald-200 text-slate-800'
                  : 'bg-emerald-500/[0.06] border-emerald-500/25 text-white/90'
              }`}
            >
              <div
                className={`text-[15px] font-bold flex items-center gap-1.5 ${
                  isLight ? 'text-emerald-800' : 'text-emerald-300'
                }`}
              >
                <Zap className="w-4 h-4 shrink-0" />
                <span>{s.title}</span>
              </div>
              <p className="text-[15px] min-[360px]:text-base leading-[1.65]">
                <FormattedMathText text={s.technique} />
              </p>
              {s.latex && <BlockMath math={s.latex} bare />}
            </div>
          ))}

          {mod.memoryTechniques && mod.memoryTechniques.length > 0 && (
            <div
              className={`p-2.5 sm:p-3.5 rounded-xl border space-y-1.5 ${
                isLight
                  ? 'bg-amber-50 border-amber-200 text-slate-800'
                  : 'bg-amber-500/[0.06] border-amber-500/25 text-white/90'
              }`}
            >
              <div
                className={`text-[15px] font-bold flex items-center gap-1.5 ${
                  isLight ? 'text-amber-800' : 'text-amber-300'
                }`}
              >
                <Brain className="w-4 h-4 shrink-0" />
                <span>Memory Technique</span>
              </div>
              <ul className="space-y-1.5 text-[15px] leading-[1.65]">
                {mod.memoryTechniques.map((m, idx) => (
                  <li key={idx}>
                    • <FormattedMathText text={m} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Worked Numerical Examples */}
      {allExamples.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4
              className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading ${
                isLight ? 'text-cyan-800' : 'text-cyan-300'
              }`}
            >
              Worked Examples ({isQuick ? `${displayedExamples.length}/${allExamples.length}` : `${allExamples.length} Solved`})
            </h4>
            {isQuick && allExamples.length > displayedExamples.length && (
              <button
                type="button"
                onClick={() => setShowAllExamplesInQuick((p) => !p)}
                className="min-h-[34px] px-2 text-[12px] font-mono text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                {showAllExamplesInQuick ? (
                  <>
                    Collapse <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Show all {allExamples.length} <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

          <div className="space-y-3">
            {displayedExamples.map((ex, idx) => (
              <div
                key={ex.id}
                className={`p-2.5 sm:p-4 rounded-xl border border-l-[3px] border-l-cyan-400 space-y-2 ${
                  isLight
                    ? 'bg-slate-50/85 border-cyan-200 text-slate-900'
                    : 'bg-[#050814]/90 border-cyan-500/25 text-white/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[15px] min-[360px]:text-base">
                    <span className="font-mono text-cyan-400 mr-1.5">
                      EX {idx + 1}
                      {ex.title ? ` · ${ex.title}` : ''}
                    </span>
                  </span>
                  {ex.isExtension && (
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[11px]">
                      Extension
                    </span>
                  )}
                </div>

                <p className="font-medium text-[15px] min-[360px]:text-base leading-[1.68]">
                  <FormattedMathText text={ex.prompt} />
                </p>

                {ex.assumptions && ex.assumptions.length > 0 && (
                  <div className="text-[12.5px] min-[360px]:text-[13px] opacity-80 italic">
                    Assumptions: {ex.assumptions.join(' · ')}
                  </div>
                )}

                {ex.formulaUsed && (
                  <div className="text-[13px] font-mono text-amber-400 overflow-x-auto">
                    Formula: <InlineMath math={ex.formulaUsed} />
                  </div>
                )}

                <ol className="list-decimal list-inside space-y-1.5 text-[15px] min-[360px]:text-base leading-[1.65] opacity-90">
                  {ex.steps.map((st, sIdx) => (
                    <li key={sIdx}>
                      <FormattedMathText text={st} />
                    </li>
                  ))}
                </ol>

                <BlockMath math={ex.finalAnswerLatex} bare />

                <div
                  className={`pt-2 border-t text-[13.5px] min-[360px]:text-[14px] leading-[1.6] ${
                    isLight
                      ? 'border-slate-200 text-amber-800'
                      : 'border-white/10 text-amber-300/95'
                  }`}
                >
                  <strong className="font-mono text-[11px] uppercase mr-1.5">Takeaway:</strong>
                  <FormattedMathText text={ex.takeaway} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conceptual Applications (Complete Mode) */}
      {conceptualApps.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading flex items-center gap-2 ${
              isLight ? 'text-purple-800' : 'text-purple-300'
            }`}
          >
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>Conceptual Applications</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {conceptualApps.map((app) => (
              <div key={app.id} className={`p-2.5 sm:p-3.5 rounded-xl border space-y-1.5 ${blockCardCls}`}>
                <div className="font-semibold text-[15px]">
                  {app.isExtension && (
                    <span className="mr-1.5 px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[11px]">
                      Extension
                    </span>
                  )}
                  <FormattedMathText text={app.prompt} />
                </div>
                <p className="text-[15px] leading-[1.65] opacity-90">
                  <FormattedMathText text={app.explanation} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conceptual Traps — Compact accent border */}
      {traps.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <h4
            className={`text-[16px] min-[360px]:text-[17px] md:text-[18px] font-bold font-heading flex items-center gap-2 ${
              isLight ? 'text-rose-800' : 'text-rose-300'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Common Examination Traps</span>
          </h4>
          <div className="space-y-2">
            {traps.map((t) => (
              <div
                key={t.id}
                className={`p-2.5 sm:p-3.5 rounded-xl border border-l-[3px] border-l-rose-400 space-y-1.5 ${
                  isLight
                    ? 'bg-rose-50/75 border-rose-200 text-slate-900'
                    : 'bg-rose-500/[0.06] border-rose-500/25 text-white/90'
                }`}
              >
                <div
                  className={`font-semibold text-[15px] min-[360px]:text-base leading-[1.6] ${
                    isLight ? 'text-rose-900' : 'text-rose-200'
                  }`}
                >
                  Trap: <FormattedMathText text={t.trap} />
                </div>
                {t.whyWrong && (
                  <div className="text-[14px] opacity-85 leading-[1.6]">
                    <strong>Why wrong:</strong> <FormattedMathText text={t.whyWrong} />
                  </div>
                )}
                <div
                  className={`text-[15px] min-[360px]:text-base leading-[1.65] ${
                    isLight ? 'text-emerald-800' : 'text-emerald-200'
                  }`}
                >
                  <strong className="font-mono text-xs uppercase mr-1.5">Fix:</strong>
                  <FormattedMathText text={t.correction} />
                </div>
                {t.latex && <BlockMath math={t.latex} bare />}
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
