import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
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
  activeIdx: 'smartprep_math_complex_rev_active_module',
  completed: 'smartprep_math_complex_rev_completed',
  moduleBookmarks: 'smartprep_math_complex_rev_module_bookmarks',
  formulaBookmarks: 'smartprep_math_complex_rev_formula_bookmarks',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function NotesTab() {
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
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        showSearch={showSearch}
        onToggleSearch={() => setShowSearch((prev) => !prev)}
        onlyBookmarked={onlyBookmarked}
        onToggleBookmarkedFilter={() => setOnlyBookmarked((prev) => !prev)}
        bookmarkCount={bookmarkCount}
      />

      {showSearch && (
        <FormulaSearchPanel
          modules={ALL_MODULES}
          formulaBookmarks={formulaBookmarks}
          onJumpToModule={handleSelectModule}
          onClose={() => setShowSearch(false)}
        />
      )}

      {viewMode === 'rapid' ? (
        <MasterRapidRevision
          formulaBookmarks={formulaBookmarks}
          onToggleFormulaBookmark={(id) =>
            setFormulaBookmarks((prev) => ({ ...prev, [id]: !prev[id] }))
          }
        />
      ) : (
        <div className="space-y-4">
          {/* Mobile Module Selector Bar */}
          <div className="lg:hidden flex items-center justify-between gap-2 p-3 rounded-xl bg-[#090D22] border border-white/10">
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-amber-300 block">
                Current Module ({activeModule.number}/15)
              </span>
              <span className="text-xs font-bold text-white truncate block">
                {activeModule.title}
              </span>
            </div>
            <button
              onClick={() => setMobileTocOpen((prev) => !prev)}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono flex items-center gap-1.5 shrink-0 cursor-pointer text-white/80 hover:text-white"
            >
              {mobileTocOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              Modules
            </button>
          </div>

          {mobileTocOpen && (
            <div className="lg:hidden p-3 rounded-xl bg-[#090D22] border border-white/15">
              <ModuleNavigation
                modules={visibleModules}
                activeIdx={Math.max(0, visibleModules.findIndex((m) => m.id === activeModule.id))}
                completedMap={completedMap}
                bookmarkedMap={moduleBookmarks}
                onSelect={handleSelectFromVisible}
              />
            </div>
          )}

          {/* Desktop 2-Column Sticky TOC + Central Reading Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-white/50 px-1">
                {onlyBookmarked ? `Bookmarked (${visibleModules.length})` : '15 Revision Modules'}
              </div>
              <ModuleNavigation
                modules={visibleModules}
                activeIdx={Math.max(0, visibleModules.findIndex((m) => m.id === activeModule.id))}
                completedMap={completedMap}
                bookmarkedMap={moduleBookmarks}
                onSelect={handleSelectFromVisible}
              />
            </aside>

            <div className="lg:col-span-9 min-w-0">
              {onlyBookmarked && visibleModules.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#090D22] border border-white/10 text-center space-y-2">
                  <p className="text-sm text-white/75 font-semibold">No bookmarked modules yet.</p>
                  <p className="text-xs text-white/50">
                    Click "Save" on any module header to build your personal pre-exam queue.
                  </p>
                </div>
              ) : (
                <RevisionModule
                  mod={activeModule}
                  totalModules={ALL_MODULES.length}
                  isCompleted={!!completedMap[activeModule.id]}
                  isBookmarked={!!moduleBookmarks[activeModule.id]}
                  formulaBookmarks={formulaBookmarks}
                  onToggleComplete={() =>
                    setCompletedMap((prev) => ({
                      ...prev,
                      [activeModule.id]: !prev[activeModule.id],
                    }))
                  }
                  onToggleModuleBookmark={() =>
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
                  onPrev={
                    activeGlobalIdx > 0 ? () => handleSelectModule(activeGlobalIdx - 1) : undefined
                  }
                  onNext={
                    activeGlobalIdx < ALL_MODULES.length - 1
                      ? () => handleSelectModule(activeGlobalIdx + 1)
                      : undefined
                  }
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
