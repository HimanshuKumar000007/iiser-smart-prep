import React, { useState, useEffect, useRef } from 'react';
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
  Zap,
} from 'lucide-react';
import { CHAPTER_META, CONCEPTS } from './chapter18Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';

export type Chapter18TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter18RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
}

export const Chapter18Redesign: React.FC<Chapter18RedesignProps> = ({ onNavigate }) => {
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
      const saved = localStorage.getItem('chapter18_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter18TabType>(() => {
    try {
      const saved = localStorage.getItem('chapter18_active_tab');
      const validTabs: Chapter18TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter18TabType)) {
        return saved as Chapter18TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter18_completed_concepts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === CONCEPTS.length) {
          return parsed;
        }
      }
      return new Array(CONCEPTS.length).fill(false);
    } catch {
      return new Array(CONCEPTS.length).fill(false);
    }
  });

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

  const handleSelectConcept = (index: number) => {
    if (index >= 0 && index < CONCEPTS.length) {
      setCurrentConceptIndex(index);
      setActiveTab('read');
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  // Sync currentConceptIndex with URL query parameter
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('concept', (currentConceptIndex + 1).toString());
      window.history.replaceState({}, '', url.toString());
      localStorage.setItem('chapter18_current_concept', currentConceptIndex.toString());
    } catch (err) {
      console.error(err);
    }
  }, [currentConceptIndex]);

  // Track scroll percentage
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const current = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, current)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard Navigation: numbers 1-5 for tabs, ArrowLeft / ArrowRight for concepts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === '1') handleTabChange('read');
      if (e.key === '2') handleTabChange('notes');
      if (e.key === '3') handleTabChange('formulas');
      if (e.key === '4') handleTabChange('concept_map');
      if (e.key === '5') handleTabChange('practice');

      if (activeTab === 'read') {
        if (e.key === 'ArrowRight' && currentConceptIndex < CONCEPTS.length - 1) {
          setCurrentConceptIndex((prev) => prev + 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (e.key === 'ArrowLeft' && currentConceptIndex > 0) {
          setCurrentConceptIndex((prev) => prev - 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, currentConceptIndex]);

  const toggleConceptCompletion = (conceptId: string) => {
    const index = CONCEPTS.findIndex((c) => c.id === conceptId);
    if (index === -1) return;

    setCompletedConcepts((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      try {
        localStorage.setItem('chapter18_completed_concepts', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
  };

  const handleTabChange = (tab: Chapter18TabType) => {
    setActiveTab(tab);
    try {
      localStorage.setItem('chapter18_active_tab', tab);
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / CONCEPTS.length) * 100);
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];

  const completedConceptIds = CONCEPTS.filter((_, idx) => completedConcepts[idx]).map((c) => c.id);

  const tabItems: { id: Chapter18TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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

      {/* Top Header & Breadcrumbs */}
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
              <span className="hidden sm:inline">Chapter 18: Moving Charges & Magnetism</span>
              <span className="sm:hidden">Ch 18: Moving Charges</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{CONCEPTS.length}</span>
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

      {/* Chapter Title & Description Card */}
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border">
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 box-border">
          <div className="space-y-1.5 flex-1 min-w-0 sm:min-w-[360px] lg:min-w-[420px] max-w-xl shrink-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT Physics • Chapter 18
              </span>
              <span className="whitespace-nowrap text-[11px] sm:text-xs text-white/40 font-mono shrink-0">{CONCEPTS.length} Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Moving Charges and Magnetism
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-xl leading-relaxed font-heading">
              {CHAPTER_META.tagline}
            </p>
          </div>

          {/* Module Selector Pills (Horizontally scrollable for 10 modules) */}
          <div ref={modulePillsRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 flex-1 min-w-0 max-w-full lg:max-w-[48%] xl:max-w-[50%] lg:justify-end no-scrollbar">
            {CONCEPTS.map((c, idx) => {
              const isSelected = idx === currentConceptIndex;
              const isDone = completedConcepts[idx];
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectConcept(idx)}
                  className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-500 text-black shadow-md font-bold'
                      : isDone
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-[#090D22] text-white/70 hover:text-white border border-white/10'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0">
                    {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                  </span>
                  <span className="hidden sm:inline">{c.title.split(':')[0]}</span>
                  <span className="sm:hidden font-mono">M{idx + 1}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar */}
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
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg font-bold'
                      : 'bg-transparent text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-black' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Single Non-Duplicate Module Status Badge */}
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

      {/* Main Content Viewport */}
      <main className={(activeTab === 'formulas' || activeTab === 'concept_map') ? "flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" : "max-w-5xl mx-auto px-4 sm:px-6 py-8"}>
        {activeTab === 'read' && (
          <ReadTab
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={(idx) => {
              setCurrentConceptIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            completedConcepts={completedConceptIds}
            onToggleComplete={toggleConceptCompletion}
          />
        )}

        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={(idx) => {
              setCurrentConceptIndex(idx);
              handleTabChange('read');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectTab={(tab) => handleTabChange(tab as Chapter18TabType)}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Mobile Modules Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileOutlineOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative ml-auto w-4/5 max-w-xs h-full bg-[#080C1F] border-l border-white/10 p-5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
                  Chapter Modules (10)
                </span>
                <button
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                {CONCEPTS.map((c, i) => {
                  const isCurrent = currentConceptIndex === i;
                  const isDone = completedConcepts[i];
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        setCurrentConceptIndex(i);
                        setActiveTab('read');
                        setIsMobileOutlineOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-2.5 rounded-lg text-xs transition flex items-center justify-between cursor-pointer ${
                        isCurrent
                          ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                          : 'text-white/70 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-mono text-[10px] opacity-60">
                          {String(i + 1).padStart(2, '0')}.
                        </span>
                        <span className="truncate">{c.title}</span>
                      </div>
                      {isDone && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-center">
              <span className="text-xs text-white/40">
                IISER SmartPrep • Master Notes
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chapter18Redesign;
