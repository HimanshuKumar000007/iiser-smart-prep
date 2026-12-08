import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
import { ATOMS_MODULES } from './revision-notes/data/modules';
import {
  RevisionChapterHeader,
  ModuleNavigation,
  RevisionModule,
} from './revision-notes/RevisionPrimitives';
import { MasterRapidRevision } from './revision-notes/MasterRapidRevision';
import { FormulaSearchPanel } from './revision-notes/FormulaSearchPanel';

const STORAGE_KEYS = {
  activeIdx: 'smartprep_phy_atoms_rev_active_module',
  completed: 'smartprep_phy_atoms_rev_completed',
  moduleBookmarks: 'smartprep_phy_atoms_rev_module_bookmarks',
  formulaBookmarks: 'smartprep_phy_atoms_rev_formula_bookmarks',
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
      return parsed >= 0 && parsed < ATOMS_MODULES.length ? parsed : 0;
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

  // Global key listener for '/' shortcut to search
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
    () => ATOMS_MODULES.reduce((acc, m) => acc + m.estimatedMinutes, 0),
    []
  );

  const completedCount = useMemo(
    () => ATOMS_MODULES.filter((m) => !!completedMap[m.id]).length,
    [completedMap]
  );

  const bookmarkCount = useMemo(
    () => Object.values(moduleBookmarks).filter(Boolean).length,
    [moduleBookmarks]
  );

  const displayedModules = useMemo(() => {
    if (!onlyBookmarked) return ATOMS_MODULES;
    return ATOMS_MODULES.filter((m) => !!moduleBookmarks[m.id]);
  }, [onlyBookmarked, moduleBookmarks]);

  const activeModule = ATOMS_MODULES[activeIdx] || ATOMS_MODULES[0];

  const handleToggleComplete = (modId: string) => {
    setCompletedMap((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const handleToggleModuleBookmark = (modId: string) => {
    setModuleBookmarks((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const handleToggleFormulaBookmark = (formulaId: string) => {
    setFormulaBookmarks((prev) => ({
      ...prev,
      [formulaId]: !prev[formulaId],
    }));
  };

  const handlePrev = () => {
    if (activeIdx > 0) setActiveIdx(activeIdx - 1);
  };

  const handleNext = () => {
    if (activeIdx < ATOMS_MODULES.length - 1) setActiveIdx(activeIdx + 1);
  };

  return (
    <div data-smartprep-rev="true" className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Chapter Top Header */}
      <RevisionChapterHeader
        totalModules={ATOMS_MODULES.length}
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

      {/* Main Content Area */}
      {viewMode === 'rapid' ? (
        <MasterRapidRevision
          formulaBookmarks={formulaBookmarks}
          onToggleFormulaBookmark={handleToggleFormulaBookmark}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Left Sidebar TOC (3.5 cols) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-6 space-y-3">
            <div className="p-3.5 rounded-2xl bg-[#070A18] border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-white/50 px-1">
                <span>Modules Navigation</span>
                <span>5 Units</span>
              </div>
              <ModuleNavigation
                modules={displayedModules}
                activeIdx={activeIdx}
                completedMap={completedMap}
                bookmarkMap={moduleBookmarks}
                onSelect={(idx) => {
                  const targetModule = displayedModules[idx];
                  const realIdx = ATOMS_MODULES.findIndex((m) => m.id === targetModule.id);
                  if (realIdx >= 0) setActiveIdx(realIdx);
                }}
              />
            </div>
          </aside>

          {/* Active Module Content (8.5 cols) */}
          <main className="lg:col-span-8">
            <RevisionModule
              module={activeModule}
              isCompleted={!!completedMap[activeModule.id]}
              isBookmarked={!!moduleBookmarks[activeModule.id]}
              formulaBookmarks={formulaBookmarks}
              onToggleComplete={() => handleToggleComplete(activeModule.id)}
              onToggleBookmark={() => handleToggleModuleBookmark(activeModule.id)}
              onToggleFormulaBookmark={handleToggleFormulaBookmark}
              onPrev={handlePrev}
              onNext={handleNext}
              hasPrev={activeIdx > 0}
              hasNext={activeIdx < ATOMS_MODULES.length - 1}
            />
          </main>
        </div>
      )}

      {/* Mobile Collapsible TOC Drawer */}
      {mobileTocOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-80 h-full bg-[#090D22] border-l border-white/10 p-4 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="font-bold text-white font-heading text-sm">Chapter Modules</span>
              <button
                onClick={() => setMobileTocOpen(false)}
                className="p-1 rounded text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ModuleNavigation
              modules={displayedModules}
              activeIdx={activeIdx}
              completedMap={completedMap}
              bookmarkMap={moduleBookmarks}
              onSelect={(idx) => {
                const targetModule = displayedModules[idx];
                const realIdx = ATOMS_MODULES.findIndex((m) => m.id === targetModule.id);
                if (realIdx >= 0) setActiveIdx(realIdx);
                setMobileTocOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Formula & Concept Search Modal */}
      {showSearch && (
        <FormulaSearchPanel
          modules={ATOMS_MODULES}
          formulaBookmarks={formulaBookmarks}
          onJumpToModule={(mIdx) => {
            setActiveIdx(mIdx);
            setViewMode('handbook');
          }}
          onClose={() => setShowSearch(false)}
        />
      )}
    </div>
  );
};
