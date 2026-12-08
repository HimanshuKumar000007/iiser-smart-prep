import { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Menu,
  X,
  Keyboard,
  BookOpen,
  Sigma,
  FileText,
  Network,
  HelpCircle,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  Award
} from 'lucide-react';
import { CHAPTER_META, CONCEPTS } from './chapter3Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { ConceptNavigator } from './ConceptNavigator';

export type Chapter3TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter3RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
}

export function Chapter3Redesign({ onNavigate }: Chapter3RedesignProps) {
  // ── State Persistence ──────────────────────────────────────────────────────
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
      const saved = localStorage.getItem('chapter3_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter3TabType>(() => {
    try {
      const saved = localStorage.getItem('chapter3_active_tab');
      const validTabs: Chapter3TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter3TabType)) {
        return saved as Chapter3TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter3_completed_concepts');
      if (saved) return JSON.parse(saved);
      return Array(CONCEPTS.length).fill(false);
    } catch {
      return Array(CONCEPTS.length).fill(false);
    }
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  // Auto-scroll active module pill into view on mobile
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
      else if (e.key === 'j' || e.key === 'ArrowRight') {
        if (currentConceptIndex < CONCEPTS.length - 1) {
          handleSelectConcept(currentConceptIndex + 1);
        }
      } else if (e.key === 'k' || e.key === 'ArrowLeft') {
        if (currentConceptIndex > 0) {
          handleSelectConcept(currentConceptIndex - 1);
        }
      } else if (e.key === 'm' || e.key === 'M') {
        handleToggleComplete(currentConceptIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentConceptIndex]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('chapter3_current_concept', currentConceptIndex.toString());
  }, [currentConceptIndex]);

  useEffect(() => {
    localStorage.setItem('chapter3_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('chapter3_completed_concepts', JSON.stringify(completedConcepts));
  }, [completedConcepts]);

  const handleToggleComplete = (conceptIdx = currentConceptIndex) => {
    setCompletedConcepts((prev) => {
      const updated = [...prev];
      updated[conceptIdx] = !updated[conceptIdx];
      return updated;
    });
  };

  const handleSelectConcept = (idx: number) => {
    if (idx >= 0 && idx < CONCEPTS.length) {
      setCurrentConceptIndex(idx);
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / CONCEPTS.length) * 100);
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];
  const allModulesCompleted = completedCount === CONCEPTS.length;

  const tabItems: { id: Chapter3TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200">
      {/* Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 pointer-events-none"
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
              <span className="hidden sm:inline">Chapter 03: Motion in a Plane</span>
              <span className="sm:hidden">Ch 03: 2D Motion</span>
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

      {/* Chapter Title & Description Card (Hidden on mobile when in concept_map to let the map start immediately) */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 box-border">
          <div className="space-y-1.5 flex-1 min-w-0 sm:min-w-[360px] lg:min-w-[420px] max-w-xl shrink-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT Physics • Chapter 03
              </span>
              <span className="whitespace-nowrap text-[11px] sm:text-xs text-white/40 font-mono shrink-0">{CONCEPTS.length} Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Motion in a Plane
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-xl leading-relaxed font-heading">
              Master 2D kinematics, vector algebra, orthogonal resolution, relative velocity, projectile motion under gravity, and uniform circular dynamics.
            </p>
          </div>

          {/* Module Selector Pills (Horizontally scrollable for 9 modules) */}
          <div ref={modulePillsRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 flex-1 min-w-0 max-w-full lg:max-w-[48%] xl:max-w-[50%] justify-start no-scrollbar">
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
                  <span className="hidden sm:inline">{c.shortTitle}</span>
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
                  onClick={() => setActiveTab(tab.id)}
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

      {/* Main Content Area */}
      <main className={activeTab === 'notes' ? "flex-1 w-full max-w-5xl mx-auto px-2 min-[360px]:px-3 sm:px-6 py-2 sm:py-6 flex flex-col space-y-4 sm:space-y-6 box-border min-w-0" : "flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-6 box-border min-w-0"}>
        {/* Capsule Concept Navigator (matching user screenshot) */}
        {['read', 'notes'].includes(activeTab) && (
          <ConceptNavigator
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            totalConcepts={CONCEPTS.length}
          />
        )}

        {/* Tab Content Rendering */}
        <div className="w-full">
          {activeTab === 'read' && (
            <ReadTab
              concept={currentConcept}
              isCompleted={completedConcepts[currentConceptIndex]}
              onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
              onNextConcept={() => handleSelectConcept(currentConceptIndex + 1)}
              onPrevConcept={() => handleSelectConcept(currentConceptIndex - 1)}
              hasNextConcept={currentConceptIndex < CONCEPTS.length - 1}
              hasPrevConcept={currentConceptIndex > 0}
            />
          )}

          {activeTab === 'notes' && <NotesTab />}
          {activeTab === 'formulas' && <FormulasTab />}
          {activeTab === 'concept_map' && (
            <ConceptMapTab
              onSelectConcept={(idx) => {
                handleSelectConcept(idx);
                setActiveTab('read');
              }}
              onSelectTab={(tab) => {
                const validTabs: Chapter3TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
                if (validTabs.includes(tab as Chapter3TabType)) {
                  setActiveTab(tab as Chapter3TabType);
                }
              }}
            />
          )}
          {activeTab === 'practice' && <PracticeTab />}
        </div>

        {/* Bottom Concept Navigation & Lesson Status */}
        {activeTab === 'read' && (
          <div className="w-full mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 pb-12">
            <button
              onClick={() => handleToggleComplete(currentConceptIndex)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                completedConcepts[currentConceptIndex]
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {completedConcepts[currentConceptIndex]
                  ? 'Module Completed'
                  : 'Mark Module Complete'}
              </span>
            </button>

            <div className="flex items-center gap-3">
              {currentConceptIndex > 0 && (
                <button
                  onClick={() => handleSelectConcept(currentConceptIndex - 1)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-heading font-semibold transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Module</span>
                </button>
              )}

              {currentConceptIndex < CONCEPTS.length - 1 ? (
                <button
                  onClick={() => handleSelectConcept(currentConceptIndex + 1)}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-heading font-bold text-xs sm:text-sm transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
                >
                  <span>Next Module</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onNavigate?.('lesson_reader:phy_mechanics')}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white font-heading font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
                >
                  <span>Proceed to Chapter 04</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Next Chapter Card / Milestone */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => onNavigate?.('lesson_reader:phy_motion_straight')}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-all text-xs font-semibold font-heading flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ch 02: Motion in a Straight Line</span>
          </button>

          <button
            onClick={() => onNavigate?.('lesson_reader:phy_mechanics')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold font-heading text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
          >
            <span>Ch 04: Laws of Motion</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* Mobile Outline Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
          <div className="w-4/5 max-w-sm h-full bg-[#080C1F] border-l border-white/10 p-5 space-y-5 overflow-y-auto font-heading">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-bold text-white">Chapter 03 Modules</h3>
              <button
                onClick={() => setIsMobileOutlineOpen(false)}
                className="p-1 rounded-lg text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              {CONCEPTS.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => handleSelectConcept(idx)}
                  className={`w-full p-3 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    idx === currentConceptIndex
                      ? 'bg-amber-500 text-black font-bold'
                      : completedConcepts[idx]
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] opacity-60">M{idx + 1}</span>
                    <span>{c.shortTitle}</span>
                  </div>
                  {completedConcepts[idx] && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
