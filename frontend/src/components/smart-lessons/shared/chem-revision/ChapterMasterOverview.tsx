import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  AlertTriangle,
  Sparkles,
  GitFork,
  ListCheck,
  Highlighter,
  Sigma,
  Atom,
  Scale,
  ArrowUpRight,
} from 'lucide-react';
import {
  ChapterMasterRevisionData,
  ChemRevisionModule,
  ChemTopicData,
} from './types';
import { BlockMath, FormattedMathText, InlineMath, useSafeIsLight } from './ChemMathView';
import { ResponsiveDiagramFrame } from './ResponsiveDiagramFrame';
import { ResponsiveTable } from './ResponsiveTable';

interface ChapterMasterOverviewProps {
  topics: ChemTopicData[];
  master: ChapterMasterRevisionData;
  completedModules: Record<string, boolean>;
  bookmarkedModules: Record<string, boolean>;
  bookmarkedFormulas: Record<string, boolean>;
  highlightedModules: Record<string, string>;
  checklistState: Record<number, boolean>;
  onToggleChecklist: (idx: number) => void;
  onJumpToTopic: (topicIdx: number) => void;
  onToggleFormulaBookmark: (formulaId: string) => void;
  renderDiagram: (key: string) => React.ReactNode;
}

type OverviewSectionTab =
  | 'all'
  | 'syllabus'
  | 'formulas'
  | 'masses'
  | 'laws'
  | 'algorithms'
  | 'traps'
  | 'checklist';

export const ChapterMasterOverview: React.FC<ChapterMasterOverviewProps> = ({
  topics,
  master,
  completedModules,
  bookmarkedModules,
  bookmarkedFormulas,
  highlightedModules,
  checklistState,
  onToggleChecklist,
  onJumpToTopic,
  onToggleFormulaBookmark,
  renderDiagram,
}) => {
  const isLight = useSafeIsLight();
  const [section, setSection] = useState<OverviewSectionTab>('all');
  const [trapQuery, setTrapQuery] = useState('');

  const allModules: { topicIdx: number; topicTitle: string; mod: ChemRevisionModule }[] = [];
  topics.forEach((t, tIdx) => {
    t.modules.forEach((m) => allModules.push({ topicIdx: tIdx, topicTitle: t.shortTitle, mod: m }));
  });

  const savedMods = allModules.filter((x) => !!bookmarkedModules[x.mod.id]);
  const hiMods = allModules.filter((x) => highlightedModules[x.mod.id] !== undefined);

  const filteredTraps = master.majorTraps.filter(
    (t) =>
      t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
      t.correction.toLowerCase().includes(trapQuery.toLowerCase())
  );

  const sectionShellCls = isLight
    ? 'py-4 px-0 border-b border-slate-200 md:p-5 md:rounded-2xl md:border md:bg-white text-slate-900 md:shadow-sm'
    : 'py-4 px-0 border-b border-white/10 md:p-5 md:rounded-2xl md:border md:bg-[#090D22] text-white md:shadow-xl';

  const cardCls = isLight
    ? 'bg-slate-50/85 border-slate-200 text-slate-900'
    : 'bg-[#050814]/90 border-white/10 text-white/90';

  const labels = master.sectionLabels;
  const lawsTableData = {
    title: labels?.lawsTitle || 'Laws of Chemical Combination Master Matrix',
    headers: labels?.lawMatrixHeaders || ['Law', 'Scientist', 'Core Statement', 'Conditions', 'Canonical Example', 'Common Trap'],
    rows: master.combinationLawsSummary.map((row) => ({
      cells: [
        `${row.law}${row.isExtension ? ' (Ext.)' : ''}`,
        row.scientist,
        row.statement,
        row.conditions,
        row.example,
        row.commonTrap,
      ],
    })),
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-[960px] space-y-4 md:space-y-6">
      {/* Top Filter Bar — Canvas Flush on Mobile */}
      <div
        className={`pb-4 border-b md:p-5 md:rounded-2xl md:border space-y-3 ${
          isLight
            ? 'border-indigo-200 text-slate-900 md:bg-white'
            : 'border-cyan-500/25 text-white md:bg-[#090D22]'
        }`}
      >
        <div>
          <span className="text-xs font-mono text-cyan-400 font-bold block">
            Master Revision Overview · Pre-Exam Pass
          </span>
          <h3 className="text-[20px] min-[360px]:text-[22px] md:text-[26px] font-bold font-heading mt-0.5 leading-snug">
            Syllabus Map, {master.formulaVault.length} Essential Formulas &amp; {master.majorTraps.length} Traps
          </h3>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {(
            [
              ['all', 'All'],
              ['syllabus', 'Topics & Saved'],
              ['formulas', `Formulas (${master.formulaVault.length})`],
              ['masses', labels?.massesTabLabel || 'Atomic Masses'],
              ['laws', labels?.lawsTabLabel || 'Laws'],
              ['algorithms', labels?.algorithmsTabLabel || 'Decision Maps'],
              ['traps', `Traps (${master.majorTraps.length})`],
              ['checklist', 'Checklist'],
            ] as [OverviewSectionTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl font-mono text-[12px] whitespace-nowrap shrink-0 transition cursor-pointer ${
                section === id
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : isLight
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  : 'bg-white/5 border border-white/10 text-white/80 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Syllabus Map + Bookmarked & Highlighted Digest */}
      {(section === 'all' || section === 'syllabus') && (
        <section className={`space-y-3 ${sectionShellCls}`}>
          <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-amber-400">
            Syllabus Map &amp; Completion Status
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
            {topics.map((t, idx) => {
              const total = t.modules.length;
              const done = t.modules.filter((m) => !!completedModules[m.id]).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onJumpToTopic(idx)}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 hover:border-amber-400/60 ${cardCls}`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11.5px] font-mono">
                      <span className="text-amber-400 font-bold">
                        Topic {String(t.number).padStart(2, '0')}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded ${
                          t.priority === 'Very High'
                            ? 'bg-rose-500/20 text-rose-400'
                            : t.priority === 'High'
                            ? 'bg-cyan-500/20 text-cyan-400'
                            : 'bg-slate-500/20 text-slate-400'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </div>
                    <div className="text-[15px] font-bold leading-snug">{t.title}</div>
                    <div className="text-[12px] opacity-75 font-mono">
                      {t.modules.length} modules · ~{t.estimatedMinutes}m
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono opacity-85">
                      <span>
                        {done}/{total} revised
                      </span>
                      <span className="flex items-center gap-0.5 text-cyan-400 font-bold">
                        Open <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                    <div
                      className={`h-1.5 rounded-full overflow-hidden ${
                        isLight ? 'bg-slate-200' : 'bg-white/10'
                      }`}
                    >
                      <div
                        className="h-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
            <div className={`p-3 rounded-xl border space-y-2 text-[14px] ${cardCls}`}>
              <div className="font-mono font-bold text-amber-400 flex items-center gap-1.5 text-[13px]">
                <Bookmark className="w-3.5 h-3.5 fill-amber-400" />
                Bookmarked Modules ({savedMods.length})
              </div>
              {savedMods.length === 0 ? (
                <p className="opacity-65">Bookmark any module while studying to pin it here.</p>
              ) : (
                <ul className="space-y-1.5">
                  {savedMods.map(({ topicIdx, mod }) => (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => onJumpToTopic(topicIdx)}
                        className="hover:underline text-left font-mono text-cyan-400 cursor-pointer"
                      >
                        {mod.code} · {mod.shortTitle}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={`p-3 rounded-xl border space-y-2 text-[14px] ${cardCls}`}>
              <div className="font-mono font-bold text-yellow-400 flex items-center gap-1.5 text-[13px]">
                <Highlighter className="w-3.5 h-3.5" />
                Personal Highlights ({hiMods.length})
              </div>
              {hiMods.length === 0 ? (
                <p className="opacity-65">
                  Use Highlight on any module to add quick-review personal notes.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {hiMods.map(({ topicIdx, mod }) => (
                    <li key={mod.id} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => onJumpToTopic(topicIdx)}
                        className="hover:underline text-left font-mono font-bold cursor-pointer"
                      >
                        {mod.code} · {mod.shortTitle}
                      </button>
                      <div className="opacity-80 text-[13px] pl-2">
                        — {highlightedModules[mod.id]}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. Chapter Formula Vault Summary */}
      {(section === 'all' || section === 'formulas') && (
        <section className={`space-y-3 ${sectionShellCls}`}>
          <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-cyan-400 flex items-center gap-2">
            <Sigma className="w-4 h-4 shrink-0" />
            <span>Chapter Formula Vault ({master.formulaVault.length})</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {master.formulaVault.map((item) => {
              const isBkm = !!bookmarkedFormulas[item.id];
              return (
                <div key={item.id} className={`p-2.5 sm:p-3.5 rounded-xl border space-y-1.5 ${cardCls}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono uppercase text-amber-400 block">
                        {item.group}
                      </span>
                      <span className="font-bold text-[15px]">{item.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFormulaBookmark(item.id)}
                      className="p-1.5 rounded hover:bg-white/10 cursor-pointer shrink-0"
                      title="Bookmark formula"
                      aria-label={`Bookmark ${item.title}`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          isBkm ? 'text-amber-400 fill-amber-400' : 'opacity-45'
                        }`}
                      />
                    </button>
                  </div>
                  <BlockMath math={item.latex} bare />
                  <div className="space-y-1 text-[13px] min-[360px]:text-[13.5px] leading-[1.55] opacity-90">
                    <div>
                      <strong>Symbols:</strong> <FormattedMathText text={item.symbols} />
                    </div>
                    <div className="font-mono text-[12.5px]">
                      <strong>Units:</strong> <FormattedMathText text={item.units} />
                    </div>
                    <div className={isLight ? 'text-amber-800' : 'text-amber-300'}>
                      <strong>Condition:</strong> <FormattedMathText text={item.condition} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Essential Atomic Masses / Physical Constants Reference Table */}
      {(section === 'all' || section === 'masses') && (
        <section className={`space-y-3 ${sectionShellCls}`}>
          <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-emerald-400 flex items-center gap-2">
            <Atom className="w-4 h-4 shrink-0" />
            <span>{labels?.massesTitle || 'Essential Rounded Exam Atomic Masses'}</span>
          </h4>
          <div
            className={
              labels?.massesBadgeUnit === ''
                ? 'grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 gap-2 font-mono'
                : 'grid grid-cols-3 min-[420px]:grid-cols-4 md:grid-cols-6 gap-1.5 sm:gap-2 font-mono'
            }
          >
            {master.atomicMassTable.map((row) => (
              <div key={row.symbol} className={`p-2 rounded-xl border text-center space-y-0.5 ${cardCls}`}>
                <div className="text-[15px] font-extrabold text-amber-400">{row.symbol}</div>
                <div className="text-[11px] opacity-75 truncate">{row.name}</div>
                <div className="text-[13px] font-bold text-cyan-400">
                  {row.roundedMass}
                  {labels?.massesBadgeUnit ?? ' u'}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Laws / Principles Summary */}
      {(section === 'all' || section === 'laws') && (
        <section className={`space-y-3 ${sectionShellCls}`}>
          <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-amber-400 flex items-center gap-2">
            <Scale className="w-4 h-4 shrink-0" />
            <span>{labels?.lawsTitle || 'Laws of Chemical Combination Matrix'}</span>
          </h4>
          <ResponsiveTable table={lawsTableData} />
        </section>
      )}

      {/* 5. Decision Maps & Workflow Trees */}
      {(section === 'all' || section === 'algorithms') && (
        <section className={`space-y-4 ${sectionShellCls}`}>
          <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-cyan-400 flex items-center gap-2">
            <GitFork className="w-4 h-4 shrink-0" />
            <span>{labels?.algorithmsTitle || 'Mole Map, Empirical Algorithm & Decision Tree'}</span>
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {master.moleMapDiagramKey && (
              <ResponsiveDiagramFrame title={labels?.moleMapTitle || 'Universal Mole Conversion Map'}>
                {renderDiagram(master.moleMapDiagramKey)}
              </ResponsiveDiagramFrame>
            )}

            <div className="space-y-2.5">
              {master.empiricalFlowDiagramKey && (
                <ResponsiveDiagramFrame title={labels?.empiricalFlowTitle || 'Empirical & Molecular Formula Algorithm'}>
                  {renderDiagram(master.empiricalFlowDiagramKey)}
                </ResponsiveDiagramFrame>
              )}
              <ol className="list-decimal list-inside space-y-1.5 text-[15px] leading-[1.65]">
                {master.empiricalAlgorithmSteps.map((st, idx) => (
                  <li key={idx}>
                    <FormattedMathText text={st} />
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {master.stoichiometryDecisionTree.map((node) => (
              <div key={node.id} className={`p-2.5 sm:p-3.5 rounded-xl border space-y-2 ${cardCls}`}>
                <div className="font-bold text-[15px] flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                  <span>{node.question}</span>
                </div>
                <p className="opacity-85 text-[13.5px] leading-[1.55]">{node.detail}</p>
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/25 font-mono text-[12.5px] leading-[1.55]">
                  <strong className="text-cyan-400">Protocol:</strong>{' '}
                  <FormattedMathText text={node.actionSummary} />
                </div>
                {node.formulaLatex && <BlockMath math={node.formulaLatex} bare />}
                {node.example && (
                  <div className="text-[13.5px] opacity-85">
                    <strong>Example:</strong> <FormattedMathText text={node.example} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Chapter-Wide 30+ Conceptual Traps */}
      {(section === 'all' || section === 'traps') && (
        <section className={`space-y-3 ${sectionShellCls}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-rose-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Chapter Traps ({filteredTraps.length}/{master.majorTraps.length})</span>
            </h4>
            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter traps by keyword..."
              className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-sm w-full sm:w-72 focus:outline-none ${
                isLight
                  ? 'bg-slate-50 border-slate-300 text-slate-900'
                  : 'bg-[#050814] border-white/15 text-white'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:max-h-[680px] md:overflow-y-auto md:pr-1">
            {filteredTraps.map((t, idx) => (
              <div key={t.id} className={`p-2.5 sm:p-3 rounded-xl border space-y-1.5 ${cardCls}`}>
                <div className="font-semibold text-[15px] leading-[1.6] text-rose-400">
                  #{idx + 1}. <FormattedMathText text={t.trap} />
                </div>
                <div className="text-[14.5px] leading-[1.6]">
                  <strong className="text-emerald-400 font-mono text-xs uppercase mr-1">
                    Fix:
                  </strong>
                  <FormattedMathText text={t.correction} />
                </div>
                {t.latex && (
                  <div className="pt-0.5 text-center overflow-x-auto">
                    <InlineMath math={t.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Chapter Revision Checklist */}
      {(section === 'all' || section === 'checklist') && (
        <section className={`space-y-3 border-b-0 ${sectionShellCls}`}>
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-[17px] min-[360px]:text-[19px] font-bold font-heading text-amber-400 flex items-center gap-2">
              <ListCheck className="w-4 h-4 shrink-0" />
              <span>Revision Checklist</span>
            </h4>
            <span className="text-xs font-mono text-amber-400 font-bold">
              {Object.values(checklistState).filter(Boolean).length}/{master.chapterChecklist.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[15px] leading-[1.6]">
            {master.chapterChecklist.map((point, idx) => {
              const checked = !!checklistState[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleChecklist(idx)}
                  className={`min-h-[44px] p-2.5 sm:p-3 rounded-xl border text-left flex items-start gap-2.5 cursor-pointer transition ${
                    checked
                      ? isLight
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-emerald-950/25 border-emerald-500/35 text-emerald-200'
                      : cardCls
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                      checked ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/30'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                  <span className="min-w-0">
                    <FormattedMathText text={point} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
