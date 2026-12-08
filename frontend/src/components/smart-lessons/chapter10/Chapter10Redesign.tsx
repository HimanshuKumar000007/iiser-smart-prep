import { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Menu,
  X,
  BookOpen,
  Sigma,
  FileText,
  Network,
  HelpCircle,
  Check,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { CHAPTER_META, CONCEPTS } from './chapter10Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { ConceptNavigator } from './ConceptNavigator';

export type Chapter10TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter10RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
}

export function Chapter10Redesign({ onNavigate }: Chapter10RedesignProps) {
  // ── State Persistence ───────────────────────────────────────────────────
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const conceptParam = urlParams.get('concept');
        if (conceptParam) {
          const parsed = parseInt(conceptParam, 10);
          if (parsed >= 1 && parsed <= CONCEPTS.length) {
            return parsed - 1;
          }
        }
      }
      const saved = localStorage.getItem('chapter10_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter10TabType>(() => {
    try {
      const saved = localStorage.getItem('chapter10_active_tab');
      const validTabs: Chapter10TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter10TabType)) {
        return saved as Chapter10TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter10_completed_concepts');
      if (saved) return JSON.parse(saved);
      return Array(CONCEPTS.length).fill(false);
    } catch {
      return Array(CONCEPTS.length).fill(false);
    }
  });

  const allModulesCompleted = completedConcepts.length === CONCEPTS.length && completedConcepts.every(Boolean);

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  // Auto-scroll active module pill into view on mobile/tablet
  useEffect(() => {
    if (modulePillsRef.current) {
      const activeBtn = modulePillsRef.current.children[currentConceptIndex] as HTMLElement;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentConceptIndex]);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      if (e.key === '1') setActiveTab('read');
      else if (e.key === '2') setActiveTab('notes');
      else if (e.key === '3') setActiveTab('formulas');
      else if (e.key === '4') setActiveTab('concept_map');
      else if (e.key === '5') setActiveTab('practice');
      else if (e.key === 'ArrowRight' && currentConceptIndex < CONCEPTS.length - 1) {
        handleSelectConcept(currentConceptIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentConceptIndex > 0) {
        handleSelectConcept(currentConceptIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentConceptIndex]);

  const handleSelectConcept = (index: number) => {
    if (index >= 0 && index < CONCEPTS.length) {
      setCurrentConceptIndex(index);
      try {
        localStorage.setItem('chapter10_current_concept', index.toString());
        if (typeof window !== 'undefined') {
          const url = new URL(window.location.href);
          url.searchParams.set('concept', (index + 1).toString());
          window.history.replaceState({}, '', url.toString());
        }
      } catch (err) {
        console.error(err);
      }
      window.scrollTo({ top: 120, behavior: 'smooth' });
      setIsMobileOutlineOpen(false);
    }
  };

  const handleToggleComplete = (index = currentConceptIndex) => {
    setCompletedConcepts((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      try {
        localStorage.setItem('chapter10_completed_concepts', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
  };

  const handleTabChange = (tab: Chapter10TabType) => {
    setActiveTab(tab);
    try {
      localStorage.setItem('chapter10_active_tab', tab);
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / CONCEPTS.length) * 100);
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];

  const tabItems: { id: Chapter10TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200 font-heading">
      {/* Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Header & Breadcrumbs (Standard Master Architecture) */}
      <header className="sticky top-0 z-30 w-full bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6 py-2.5">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4 box-border">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/50 truncate font-heading min-w-0">
            <button
              onClick={() => onNavigate?.('smart_lessons')}
              className="hover:text-white transition-colors cursor-pointer shrink-0 hidden xs:inline"
            >
              Smart Lessons
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30 hidden xs:inline" />
            <button
              onClick={() => onNavigate?.('smart_lessons:Physics')}
              className="hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Physics
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-white font-medium truncate">
              <span className="hidden sm:inline">Chapter 10: Thermal Properties of Matter</span>
              <span className="sm:hidden">Ch 10: Thermal</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-400 font-bold">{completedCount}/{CONCEPTS.length}</span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercentage}%)</span>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOutlineOpen(true)}
              className="md:hidden p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Title & Description Hero Card (Universal Chapter 02 UI/UX System) */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#181106] via-[#120F1C] to-[#080B18] border border-amber-500/20 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 box-border">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                IISER IAT Physics • Chapter 10
              </span>
              <span className="text-[11px] font-mono text-white/40">
                {CONCEPTS.length} Core Modules
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight font-heading">
              {CHAPTER_META.title}
            </h1>
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed font-sans">
              {CHAPTER_META.description}
            </p>

            {/* Top Module Pill Selector */}
            <div
              ref={modulePillsRef}
              className="flex items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 overflow-x-auto no-scrollbar scroll-smooth w-full"
            >
              {CONCEPTS.map((c, idx) => {
                const isActive = currentConceptIndex === idx;
                const isComp = completedConcepts[idx];

                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 font-heading select-none ${
                      isActive
                        ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20 scale-[1.02]'
                        : isComp
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
                        : 'bg-white/5 text-white/70 border border-white/5 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    <span className="hidden sm:inline">{c.shortTitle || c.title}</span>
                    <span className="sm:hidden">{c.shortTitle || c.title.split(' ')[0]}</span>
                    {isComp && <Check className="w-3 h-3 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation Bar (Exact Chapter 2 Master Layout with Status Badge) */}
      <div className="sticky top-[45px] z-20 bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2 box-border">
          <div ref={tabsRowRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1 flex-1 min-w-0 no-scrollbar">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap cursor-pointer shrink-0 select-none ${
                    isActive
                      ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20 font-bold'
                      : 'bg-transparent text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-black' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Module Status Badge (Exact Universal Master Layout) */}
          <div className="shrink-0 flex items-center pl-1">
            {completedConcepts[currentConceptIndex] ? (
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold font-heading flex items-center gap-1 sm:gap-1.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                <span className="hidden xs:inline">Completed</span>
                <span className="xs:hidden">Done</span>
              </span>
            ) : (
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-medium font-heading flex items-center gap-1 bg-white/5 text-white/50 border border-white/10 whitespace-nowrap">
                <span className="hidden xs:inline">In Progress</span>
                <span className="xs:hidden">Learning</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className={activeTab === 'notes' ? "w-full max-w-5xl mx-auto px-2 min-[360px]:px-3 sm:px-6 py-2 sm:py-8 box-border min-w-0" : "w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-8 box-border min-w-0"}>
        {/* Concept Capsule Navigator (shown in Detailed Read tab) */}
        {activeTab === 'read' && (
          <ConceptNavigator
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            totalConcepts={CONCEPTS.length}
          />
        )}

        {/* Tab Router */}
        {activeTab === 'read' && (
          <ReadTab
            concept={currentConcept}
            isCompleted={completedConcepts[currentConceptIndex]}
            onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
            onNextConcept={() => handleSelectConcept(currentConceptIndex + 1)}
            onPrevConcept={() => handleSelectConcept(currentConceptIndex - 1)}
            hasNextConcept={currentConceptIndex < CONCEPTS.length - 1}
            hasPrevConcept={currentConceptIndex > 0}
            allModulesCompleted={allModulesCompleted}
            onNavigate={onNavigate}
          />
        )}

        {activeTab === 'notes' && <NotesTab />}

        {activeTab === 'formulas' && <FormulasTab />}

        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={handleSelectConcept}
            onSelectTab={(tab) => handleTabChange(tab as Chapter10TabType)}
          />
        )}

        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Mobile Drawer / Outline Modal */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-xs h-full bg-[#0A0D1F] border-l border-white/10 p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-heading">
                  Chapter Modules
                </span>
                <button
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                {CONCEPTS.map((c, idx) => {
                  const isActive = currentConceptIndex === idx;
                  const isComp = completedConcepts[idx];

                  return (
                    <button
                      key={c.id}
                      onClick={() => handleSelectConcept(idx)}
                      className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-amber-500 text-black font-bold'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="truncate">
                        {idx + 1}. {c.title}
                      </span>
                      {isComp && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-center">
              <span className="text-[11px] font-mono text-white/40 block">
                Progress: {completedCount}/{CONCEPTS.length} Completed ({progressPercentage}%)
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
