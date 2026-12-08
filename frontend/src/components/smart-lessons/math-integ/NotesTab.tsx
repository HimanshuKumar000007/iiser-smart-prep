import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { MODULES_PART_1 } from './revision-notes/data/modulesPart1';
import { MODULES_PART_2 } from './revision-notes/data/modulesPart2';
import {
  RevisionChapterHeader,
  ModuleNavigation,
  RevisionModule,
} from './revision-notes/RevisionPrimitives';
import { MasterRapidRevision } from './revision-notes/MasterRapidRevision';
import { FormulaSearchPanel } from './revision-notes/FormulaSearchPanel';

const ALL_MODULES = [...MODULES_PART_1, ...MODULES_PART_2];

const STORAGE_KEYS = {
  activeIdx: 'smartprep_math_integ_rev_active_module',
  completed: 'smartprep_math_integ_rev_completed',
  moduleBookmarks: 'smartprep_math_integ_rev_module_bookmarks',
  formulaBookmarks: 'smartprep_math_integ_rev_formula_bookmarks',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface NotesTabProps {
  onBackToRead?: () => void;
}

export const NotesTab: React.FC<NotesTabProps> = ({ onBackToRead }) => {
  const [activeIdx, setActiveIdx] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.activeIdx);
      const parsed = raw !== null ? parseInt(raw, 10) : 0;
      return parsed >= 0 && parsed < ALL_MODULES.length ? parsed : 0;
    } catch {
      return 0;
    }
  });

  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(STORAGE_KEYS.completed, {})
  );
  const [moduleBookmarks, setModuleBookmarks] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(STORAGE_KEYS.moduleBookmarks, {})
  );
  const [formulaBookmarks, setFormulaBookmarks] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(STORAGE_KEYS.formulaBookmarks, {})
  );

  const [viewMode, setViewMode] = useState<'handbook' | 'rapid'>('handbook');
  const [showSearch, setShowSearch] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activeIdx, String(activeIdx));
    } catch {}
  }, [activeIdx]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedMap));
    } catch {}
  }, [completedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.moduleBookmarks, JSON.stringify(moduleBookmarks));
    } catch {}
  }, [moduleBookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.formulaBookmarks, JSON.stringify(formulaBookmarks));
    } catch {}
  }, [formulaBookmarks]);

  // Global key listener for '/' shortcut to search and Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)
      ) {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
        setMobileTocOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalMinutes = useMemo(
    () => ALL_MODULES.reduce((acc, m) => acc + m.estimatedMinutes, 0),
    []
  );
  const completedCount = ALL_MODULES.filter((m) => !!completedMap[m.id]).length;
  const bookmarkCount = ALL_MODULES.filter((m) => !!moduleBookmarks[m.id]).length;

  const visibleModules = onlyBookmarked
    ? ALL_MODULES.filter((m) => !!moduleBookmarks[m.id])
    : ALL_MODULES;

  const activeModule = useMemo(() => {
    const chosen = ALL_MODULES[activeIdx] || ALL_MODULES[0];
    if (onlyBookmarked && visibleModules.length > 0 && !moduleBookmarks[chosen.id]) {
      return visibleModules[0];
    }
    return chosen;
  }, [activeIdx, onlyBookmarked, visibleModules, moduleBookmarks]);

  const activeGlobalIdx = ALL_MODULES.findIndex((m) => m.id === activeModule.id);

  const handleSelectModule = (idx: number) => {
    if (idx >= 0 && idx < ALL_MODULES.length) {
      setActiveIdx(idx);
      setViewMode('handbook');
      setMobileTocOpen(false);
    }
  };

  const handleSelectFromVisible = (visibleIdx: number) => {
    const targetMod = visibleModules[visibleIdx];
    if (!targetMod) return;
    const globalIdx = ALL_MODULES.findIndex((m) => m.id === targetMod.id);
    if (globalIdx >= 0) handleSelectModule(globalIdx);
  };

  return (
    <div data-smartprep-rev="true" className="w-full space-y-5 text-gray-200">
      <RevisionChapterHeader
        totalModules={ALL_MODULES.length}
        totalMinutes={totalMinutes}
        completedCount={completedCount}
        bookmarkCount={bookmarkCount}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onOpenSearch={() => setShowSearch(true)}
        onlyBookmarked={onlyBookmarked}
        onToggleOnlyBookmarked={() => setOnlyBookmarked(!onlyBookmarked)}
        onToggleMobileToc={() => setMobileTocOpen(!mobileTocOpen)}
      />

      {viewMode === 'rapid' ? (
        <MasterRapidRevision
          formulaBookmarks={formulaBookmarks}
          onToggleFormulaBookmark={(fId) =>
            setFormulaBookmarks((prev) => ({ ...prev, [fId]: !prev[fId] }))
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Desktop Left TOC */}
          <aside className="hidden md:block md:col-span-4 lg:col-span-3 sticky top-4 space-y-3">
            <div className="p-3 rounded-2xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold">
                  Modules Directory
                </span>
                <span className="text-[10px] font-mono text-white/40">
                  {visibleModules.length} {onlyBookmarked ? 'Bookmarked' : 'Total'}
                </span>
              </div>
              <ModuleNavigation
                modules={visibleModules}
                activeIdx={visibleModules.findIndex((m) => m.id === activeModule.id)}
                completedMap={completedMap}
                bookmarkMap={moduleBookmarks}
                onSelect={handleSelectFromVisible}
              />
            </div>

            {onBackToRead && (
              <button
                type="button"
                onClick={onBackToRead}
                className="w-full py-2 px-3 text-xs font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-xl transition cursor-pointer text-center"
              >
                ← Return to Detailed Read
              </button>
            )}
          </aside>

          {/* Mobile TOC Drawer */}
          {mobileTocOpen && (
            <div className="fixed inset-0 z-40 bg-black/80 md:hidden flex justify-end">
              <div className="w-80 max-w-full h-full bg-[#090D22] p-4 space-y-3 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-mono uppercase text-cyan-300 font-bold">
                    Modules Directory
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen(false)}
                    className="p-1 text-white/60 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <ModuleNavigation
                  modules={visibleModules}
                  activeIdx={visibleModules.findIndex((m) => m.id === activeModule.id)}
                  completedMap={completedMap}
                  bookmarkMap={moduleBookmarks}
                  onSelect={handleSelectFromVisible}
                />
                {onBackToRead && (
                  <button
                    type="button"
                    onClick={onBackToRead}
                    className="w-full py-2 px-3 text-xs font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-xl transition cursor-pointer text-center"
                  >
                    ← Return to Detailed Read
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Main Module Content */}
          <main className="md:col-span-8 lg:col-span-9 space-y-6">
            {onlyBookmarked && visibleModules.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#090D22] border border-white/10 text-center space-y-2 text-xs">
                <p className="text-white font-semibold">No modules bookmarked yet.</p>
                <p className="text-slate-400">
                  Turn off the Bookmarked filter or click Bookmark on any module to pin it for fast review.
                </p>
              </div>
            ) : (
              <RevisionModule
                module={activeModule}
                isCompleted={!!completedMap[activeModule.id]}
                isBookmarked={!!moduleBookmarks[activeModule.id]}
                formulaBookmarks={formulaBookmarks}
                onToggleComplete={() =>
                  setCompletedMap((prev) => ({
                    ...prev,
                    [activeModule.id]: !prev[activeModule.id],
                  }))
                }
                onToggleBookmark={() =>
                  setModuleBookmarks((prev) => ({
                    ...prev,
                    [activeModule.id]: !prev[activeModule.id],
                  }))
                }
                onToggleFormulaBookmark={(fId) =>
                  setFormulaBookmarks((prev) => ({
                    ...prev,
                    [fId]: !prev[fId],
                  }))
                }
                hasPrev={activeGlobalIdx > 0}
                hasNext={activeGlobalIdx < ALL_MODULES.length - 1}
                onPrev={() => handleSelectModule(activeGlobalIdx - 1)}
                onNext={() => handleSelectModule(activeGlobalIdx + 1)}
              />
            )}
          </main>
        </div>
      )}

      {/* Formula Search Modal */}
      {showSearch && (
        <FormulaSearchPanel
          modules={ALL_MODULES}
          formulaBookmarks={formulaBookmarks}
          onJumpToModule={handleSelectModule}
          onClose={() => setShowSearch(false)}
        />
      )}
    </div>
  );
};
