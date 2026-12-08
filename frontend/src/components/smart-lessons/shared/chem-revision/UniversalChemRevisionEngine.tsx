import React, { useState, useEffect, useMemo } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  ListCheck,
  X,
} from 'lucide-react';
import { ChemChapterData, RevisionMode } from './types';
import { FormattedMathText, useSafeIsLight } from './ChemMathView';
import { ChemRevisionHeader } from './ChemRevisionHeader';
import { TopicModuleSidebar } from './TopicModuleSidebar';
import { ModuleCard } from './ModuleCard';
import { ActiveRecallView, RecallStatus } from './ActiveRecallView';
import { ChapterMasterOverview } from './ChapterMasterOverview';
import { ChemSearchModal } from './ChemSearchModal';

export interface UniversalChemRevisionEngineProps {
  chapterData: ChemChapterData;
  storagePrefix: string;
  renderDiagram: (key: string) => React.ReactNode;
  renderTool: (key: string) => React.ReactNode;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const UniversalChemRevisionEngine: React.FC<UniversalChemRevisionEngineProps> = ({
  chapterData,
  storagePrefix,
  renderDiagram,
  renderTool,
}) => {
  const isLight = useSafeIsLight();
  const { topics, masterRevision } = chapterData;

  const KEYS = useMemo(
    () => ({
      activeTopic: `${storagePrefix}_active_topic`,
      viewMode: `${storagePrefix}_view_mode`,
      showOverview: `${storagePrefix}_show_overview`,
      completed: `${storagePrefix}_completed_modules`,
      bookmarkedModules: `${storagePrefix}_bookmarked_modules`,
      bookmarkedFormulas: `${storagePrefix}_bookmarked_formulas`,
      highlightedModules: `${storagePrefix}_highlighted_modules`,
      recall: `${storagePrefix}_active_recall`,
      checklist: `${storagePrefix}_master_checklist`,
    }),
    [storagePrefix]
  );

  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(KEYS.activeTopic);
      const parsed = raw !== null ? parseInt(raw, 10) : 0;
      return parsed >= 0 && parsed < topics.length ? parsed : 0;
    } catch {
      return 0;
    }
  });

  const [viewMode, setViewMode] = useState<RevisionMode>(() => {
    try {
      const raw = localStorage.getItem(KEYS.viewMode);
      if (raw === 'quick' || raw === 'complete' || raw === 'recall') return raw;
      return 'complete';
    } catch {
      return 'complete';
    }
  });

  const [showMasterOverview, setShowMasterOverview] = useState<boolean>(() => {
    try {
      return localStorage.getItem(KEYS.showOverview) === 'true';
    } catch {
      return false;
    }
  });

  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() =>
    loadJson(KEYS.completed, {})
  );
  const [bookmarkedModules, setBookmarkedModules] = useState<Record<string, boolean>>(() =>
    loadJson(KEYS.bookmarkedModules, {})
  );
  const [bookmarkedFormulas, setBookmarkedFormulas] = useState<Record<string, boolean>>(() =>
    loadJson(KEYS.bookmarkedFormulas, {})
  );
  const [highlightedModules, setHighlightedModules] = useState<Record<string, string>>(() =>
    loadJson(KEYS.highlightedModules, {})
  );
  const [recallState, setRecallState] = useState<Record<string, RecallStatus>>(() =>
    loadJson(KEYS.recall, {})
  );
  const [checklistState, setChecklistState] = useState<Record<number, boolean>>(() =>
    loadJson(KEYS.checklist, {})
  );

  const [filterMode, setFilterMode] = useState<'all' | 'bookmarked' | 'highlighted'>('all');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.activeTopic, String(activeTopicIdx));
    } catch {}
  }, [KEYS.activeTopic, activeTopicIdx]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.viewMode, viewMode);
    } catch {}
  }, [KEYS.viewMode, viewMode]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.showOverview, String(showMasterOverview));
    } catch {}
  }, [KEYS.showOverview, showMasterOverview]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.completed, JSON.stringify(completedMap));
    } catch {}
  }, [KEYS.completed, completedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.bookmarkedModules, JSON.stringify(bookmarkedModules));
    } catch {}
  }, [KEYS.bookmarkedModules, bookmarkedModules]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.bookmarkedFormulas, JSON.stringify(bookmarkedFormulas));
    } catch {}
  }, [KEYS.bookmarkedFormulas, bookmarkedFormulas]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.highlightedModules, JSON.stringify(highlightedModules));
    } catch {}
  }, [KEYS.highlightedModules, highlightedModules]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.recall, JSON.stringify(recallState));
    } catch {}
  }, [KEYS.recall, recallState]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.checklist, JSON.stringify(checklistState));
    } catch {}
  }, [KEYS.checklist, checklistState]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        setShowSearch(true);
      } else if (e.key === 'Escape') {
        setShowSearch(false);
        setMobileTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalModulesCount = useMemo(
    () => topics.reduce((acc, t) => acc + t.modules.length, 0),
    [topics]
  );

  const totalMinutes = useMemo(
    () => topics.reduce((acc, t) => acc + t.estimatedMinutes, 0),
    [topics]
  );

  const completedModulesCount = useMemo(
    () =>
      topics.reduce(
        (acc, t) => acc + t.modules.filter((m) => !!completedMap[m.id]).length,
        0
      ),
    [topics, completedMap]
  );

  const bookmarkCount = Object.values(bookmarkedModules).filter(Boolean).length;
  const highlightCount = Object.keys(highlightedModules).length;
  const activeTopic = topics[activeTopicIdx] ?? topics[0];

  const visibleModules = useMemo(() => {
    if (!activeTopic) return [];
    let list = activeTopic.modules;
    if (viewMode === 'quick') {
      list = list.filter((m) => !m.isExtension);
    }
    if (filterMode === 'bookmarked') {
      list = list.filter((m) => !!bookmarkedModules[m.id]);
    } else if (filterMode === 'highlighted') {
      list = list.filter((m) => highlightedModules[m.id] !== undefined);
    }
    return list;
  }, [activeTopic, viewMode, filterMode, bookmarkedModules, highlightedModules]);

  const handleToggleHighlight = (modId: string, note?: string) => {
    setHighlightedModules((prev) => {
      const next = { ...prev };
      if (note === undefined) {
        delete next[modId];
      } else {
        next[modId] = note;
      }
      return next;
    });
  };

  const handleJump = (topicIdx: number, moduleId?: string) => {
    setShowMasterOverview(false);
    if (viewMode === 'recall') setViewMode('complete');
    setActiveTopicIdx(topicIdx);
    setMobileTocOpen(false);
    if (moduleId) {
      setTimeout(() => {
        const el = document.getElementById(`chem-mod-${moduleId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      const scroller = document.getElementById('lesson-reader-scroll-container');
      scroller?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      data-revision-engine="universal"
      className="mx-auto w-full min-w-0 max-w-[1160px] box-border px-2 min-[360px]:px-3 min-[480px]:px-4 md:px-6 lg:px-8 space-y-3 sm:space-y-5"
    >
      {/* Compact Header & Modes */}
      <ChemRevisionHeader
        subject={chapterData.subject}
        chapterNumber={chapterData.chapterNumber}
        chapterTitle={chapterData.chapterTitle}
        topicCount={topics.length}
        moduleCount={totalModulesCount}
        totalMinutes={totalMinutes}
        completedModulesCount={completedModulesCount}
        bookmarkCount={bookmarkCount}
        highlightCount={highlightCount}
        viewMode={viewMode}
        onChangeViewMode={(mode) => {
          setViewMode(mode);
          if (mode === 'recall') setShowMasterOverview(false);
        }}
        showMasterOverview={showMasterOverview}
        onToggleMasterOverview={() => setShowMasterOverview((p) => !p)}
        filterMode={filterMode}
        onChangeFilterMode={setFilterMode}
        onOpenSearch={() => setShowSearch(true)}
        onToggleMobileToc={() => setMobileTocOpen((p) => !p)}
      />

      {/* Body Layout */}
      {showMasterOverview ? (
        <ChapterMasterOverview
          topics={topics}
          master={masterRevision}
          completedModules={completedMap}
          bookmarkedModules={bookmarkedModules}
          bookmarkedFormulas={bookmarkedFormulas}
          highlightedModules={highlightedModules}
          checklistState={checklistState}
          onToggleChecklist={(idx) =>
            setChecklistState((p) => ({ ...p, [idx]: !p[idx] }))
          }
          onJumpToTopic={(idx) => handleJump(idx)}
          onToggleFormulaBookmark={(fId) =>
            setBookmarkedFormulas((p) => ({ ...p, [fId]: !p[fId] }))
          }
          renderDiagram={renderDiagram}
        />
      ) : viewMode === 'recall' ? (
        <ActiveRecallView
          topics={topics}
          prompts={masterRevision.activeRecallPrompts}
          recallState={recallState}
          onMarkStatus={(id, status) =>
            setRecallState((p) => ({ ...p, [id]: status }))
          }
          onResetAll={() => setRecallState({})}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full min-w-0">
          {/* Sticky Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 max-h-[calc(100vh-110px)] overflow-y-auto pr-1">
            <TopicModuleSidebar
              topics={topics}
              activeTopicIdx={activeTopicIdx}
              showMasterOverview={showMasterOverview}
              completedMap={completedMap}
              bookmarkedModules={bookmarkedModules}
              highlightedModules={highlightedModules}
              onSelectTopic={(idx) => handleJump(idx)}
              onSelectOverview={() => setShowMasterOverview(true)}
              onJumpToModule={(tIdx, mId) => handleJump(tIdx, mId)}
            />
          </aside>

          {/* Main Active Topic Reading Canvas */}
          <main className="lg:col-span-9 w-full min-w-0">
            <div className="mx-auto w-full min-w-0 max-w-[900px] space-y-4 sm:space-y-6">
              {/* Compact Mobile Topic Selector Strip (< lg only) */}
              <div
                className={`lg:hidden flex items-center gap-1.5 pb-2 border-b ${
                  isLight ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <button
                  type="button"
                  disabled={activeTopicIdx <= 0}
                  onClick={() => handleJump(activeTopicIdx - 1)}
                  aria-label="Previous topic"
                  className={`min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35 ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-800'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileTocOpen(true)}
                  className={`flex-1 min-w-0 min-h-[40px] px-3 py-1.5 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                >
                  <span className="truncate text-[13px] font-semibold">
                    <span className="font-mono text-amber-400 mr-1.5">
                      {String(activeTopic.number).padStart(2, '0')}/{topics.length}
                    </span>
                    {activeTopic.shortTitle}
                  </span>
                  <ChevronDown className="w-4 h-4 opacity-70 shrink-0" />
                </button>

                <button
                  type="button"
                  disabled={activeTopicIdx >= topics.length - 1}
                  onClick={() => handleJump(activeTopicIdx + 1)}
                  aria-label="Next topic"
                  className={`min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35 ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-800'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Active Topic Header — Canvas-Flush on Mobile, Card on md+ */}
              <div
                className={`pb-4 border-b md:p-5 md:rounded-2xl md:border space-y-2.5 ${
                  isLight
                    ? 'border-slate-200 text-slate-900 md:bg-white md:shadow-sm'
                    : 'border-white/10 text-white md:bg-[#090D22] md:shadow-xl'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] min-[360px]:text-[13px] font-mono">
                  <span className="text-amber-400 font-bold">
                    Topic {String(activeTopic.number).padStart(2, '0')} of {topics.length} · {activeTopic.priority} Priority
                  </span>
                  <span className={isLight ? 'text-slate-600' : 'text-white/65'}>
                    {activeTopic.modules.length} Modules · ~{activeTopic.estimatedMinutes} min
                  </span>
                </div>

                <h3 className="text-[23px] min-[360px]:text-[26px] md:text-[32px] font-extrabold font-heading leading-tight tracking-tight">
                  {activeTopic.title}
                </h3>

                <p className="text-[15px] min-[360px]:text-base md:text-[16.5px] leading-[1.68] opacity-90">
                  <FormattedMathText text={activeTopic.overviewSummary} />
                </p>

                {/* Desktop / Tablet Quick Topic Switcher */}
                <div className="hidden md:flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 no-scrollbar">
                  {topics.map((t, idx) => {
                    const isAct = idx === activeTopicIdx;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleJump(idx)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap cursor-pointer border transition ${
                          isAct
                            ? 'bg-amber-500 text-black border-amber-400 font-bold'
                            : isLight
                            ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                            : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
                        }`}
                      >
                        {String(t.number).padStart(2, '0')}. {t.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modules List */}
              {visibleModules.length === 0 ? (
                <div
                  className={`p-6 rounded-2xl border text-center text-[15px] space-y-2 ${
                    isLight
                      ? 'bg-white border-slate-200 text-slate-600'
                      : 'bg-[#090D22] border-white/10 text-white/70'
                  }`}
                >
                  <p>No modules in this topic match your active filter ({filterMode}).</p>
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className="min-h-[40px] px-4 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-bold cursor-pointer"
                  >
                    Show All Modules
                  </button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-5">
                  {visibleModules.map((mod) => (
                    <ModuleCard
                      key={mod.id}
                      mod={mod}
                      mode={viewMode === 'quick' ? 'quick' : 'complete'}
                      isCompleted={!!completedMap[mod.id]}
                      isBookmarked={!!bookmarkedModules[mod.id]}
                      highlightNote={highlightedModules[mod.id]}
                      formulaBookmarks={bookmarkedFormulas}
                      onToggleComplete={() =>
                        setCompletedMap((p) => ({ ...p, [mod.id]: !p[mod.id] }))
                      }
                      onToggleModuleBookmark={() =>
                        setBookmarkedModules((p) => ({ ...p, [mod.id]: !p[mod.id] }))
                      }
                      onToggleHighlight={(note) => handleToggleHighlight(mod.id, note)}
                      onToggleFormulaBookmark={(fId) =>
                        setBookmarkedFormulas((p) => ({ ...p, [fId]: !p[fId] }))
                      }
                      renderDiagram={renderDiagram}
                      renderTool={renderTool}
                    />
                  ))}
                </div>
              )}

              {/* Topic Master Summary & Checklist — Single Level */}
              <div
                className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl border space-y-3 sm:space-y-4 ${
                  isLight
                    ? 'bg-amber-50/75 border-amber-300 text-slate-900'
                    : 'bg-amber-500/5 border-amber-500/25 text-white'
                }`}
              >
                <div className="flex items-center gap-2 text-[14px] min-[360px]:text-[15px] font-mono font-bold uppercase text-amber-400">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>
                    Topic {String(activeTopic.number).padStart(2, '0')} Master Revision &amp; Checklist
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[15px] leading-[1.65]">
                  <div className="space-y-2">
                    <div className="font-mono font-bold text-cyan-400 uppercase text-xs">
                      Key Takeaways
                    </div>
                    <ul className="space-y-2">
                      {activeTopic.masterSummary.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-amber-400 font-bold shrink-0">✓</span>
                          <span className="min-w-0">
                            <FormattedMathText text={line} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono font-bold text-emerald-400 uppercase text-xs flex items-center gap-1.5">
                      <ListCheck className="w-3.5 h-3.5" />
                      Topic Self-Check
                    </div>
                    <ul className="space-y-2">
                      {activeTopic.revisionChecklist.map((chk, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span className="min-w-0">
                            <FormattedMathText text={chk} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Topic Footer Navigation */}
              <div
                className={`py-2 flex flex-wrap items-center justify-between gap-2`}
              >
                <button
                  type="button"
                  disabled={activeTopicIdx <= 0}
                  onClick={() => handleJump(activeTopicIdx - 1)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-[13px] font-mono flex items-center gap-1.5 border disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed ${
                    isLight
                      ? 'bg-white border-slate-300 text-slate-800'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowMasterOverview(true)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl text-[13px] font-mono font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 cursor-pointer"
                >
                  Master Overview
                </button>

                <button
                  type="button"
                  disabled={activeTopicIdx >= topics.length - 1}
                  onClick={() => handleJump(activeTopicIdx + 1)}
                  className="min-h-[44px] px-4 py-2 rounded-xl text-[13px] font-mono font-bold flex items-center gap-1.5 bg-amber-500 text-black disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next Topic</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </main>
        </div>
      )}

      {/* Mobile Bottom Sheet / Tablet Topic Selector Drawer */}
      {mobileTocOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm lg:hidden flex items-end sm:items-stretch sm:justify-end"
          onClick={() => setMobileTocOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full sm:w-80 sm:max-w-[90vw] max-h-[82vh] sm:max-h-full sm:h-full rounded-t-2xl sm:rounded-none p-4 overflow-y-auto space-y-4 border-t sm:border-t-0 sm:border-l ${
              isLight
                ? 'bg-white border-slate-200 text-slate-900'
                : 'bg-[#090D22] border-white/15 text-white'
            }`}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <span className="font-bold text-base font-heading">
                {topics.length} Syllabus Topics
              </span>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg cursor-pointer"
                aria-label="Close topic selector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <TopicModuleSidebar
              topics={topics}
              activeTopicIdx={activeTopicIdx}
              showMasterOverview={showMasterOverview}
              completedMap={completedMap}
              bookmarkedModules={bookmarkedModules}
              highlightedModules={highlightedModules}
              onSelectTopic={(idx) => handleJump(idx)}
              onSelectOverview={() => {
                setShowMasterOverview(true);
                setMobileTocOpen(false);
              }}
              onJumpToModule={(tIdx, mId) => handleJump(tIdx, mId)}
            />
          </div>
        </div>
      )}

      {/* Search Modal */}
      {showSearch && (
        <ChemSearchModal
          topics={topics}
          chapterTraps={masterRevision.majorTraps}
          formulaBookmarks={bookmarkedFormulas}
          onJump={(tIdx, mId) => handleJump(tIdx, mId)}
          onClose={() => setShowSearch(false)}
        />
      )}
    </div>
  );
};
