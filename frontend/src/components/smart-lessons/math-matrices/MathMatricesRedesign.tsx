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
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { MATH_MATRICES_MODULES } from './mathMatricesData';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { ConceptNavigator } from './ConceptNavigator';

export type MathMatricesTabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface MathMatricesRedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
}

export function MathMatricesRedesign({ onNavigate }: MathMatricesRedesignProps) {
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const conceptParam = urlParams.get('concept');
        if (conceptParam) {
          const parsed = parseInt(conceptParam, 10);
          if (parsed >= 1 && parsed <= 12) return parsed - 1;
        }
      }
      const saved = localStorage.getItem('math_matrices_current_concept');
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < MATH_MATRICES_MODULES.length) {
          return parsed;
        }
      }
    } catch {
      return 0;
    }
    return 0;
  });

  const [activeTab, setActiveTab] = useState<MathMatricesTabType>(() => {
    try {
      const saved = localStorage.getItem('math_matrices_active_tab');
      const validTabs: MathMatricesTabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as MathMatricesTabType)) {
        return saved as MathMatricesTabType;
      }
    } catch {
      return 'read';
    }
    return 'read';
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('math_matrices_completed_concepts');
      if (saved) return JSON.parse(saved);
    } catch {
      return new Array(12).fill(false);
    }
    return new Array(12).fill(false);
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (modulePillsRef.current) {
      const activeBtn = modulePillsRef.current.children[currentConceptIndex] as HTMLElement;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        if (currentConceptIndex < MATH_MATRICES_MODULES.length - 1) {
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

  useEffect(() => {
    try {
      localStorage.setItem('math_matrices_current_concept', currentConceptIndex.toString());
    } catch {
      // ignore storage quota errors
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    try {
      localStorage.setItem('math_matrices_active_tab', activeTab);
    } catch {
      // ignore storage quota errors
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('math_matrices_completed_concepts', JSON.stringify(completedConcepts));
    } catch {
      // ignore storage quota errors
    }
  }, [completedConcepts]);

  const handleToggleComplete = (conceptIdx = currentConceptIndex) => {
    setCompletedConcepts((prev) => {
      const updated = [...prev];
      updated[conceptIdx] = !updated[conceptIdx];
      return updated;
    });
  };

  const handleSelectConcept = (idx: number) => {
    if (idx >= 0 && idx < MATH_MATRICES_MODULES.length) {
      setCurrentConceptIndex(idx);
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / MATH_MATRICES_MODULES.length) * 100);
  const currentConcept = MATH_MATRICES_MODULES[currentConceptIndex] || MATH_MATRICES_MODULES[0];

  const tabItems: { id: MathMatricesTabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200 flex flex-col">
      {/* Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Header & Breadcrumbs matching Physics Chapter 2 */}
      <header className="sticky top-0 z-30 w-full bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6 py-2.5">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4 box-border">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/50 truncate font-heading min-w-0">
            <button
              type="button"
              onClick={() => onNavigate?.('smart_lessons')}
              className="hover:text-white transition-colors cursor-pointer shrink-0 hidden xs:inline"
            >
              Smart Lessons
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30 hidden xs:inline" />
            <button
              type="button"
              onClick={() => onNavigate?.('smart_lessons:Mathematics')}
              className="hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Mathematics
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-white font-medium truncate">
              <span className="hidden sm:inline">Chapter 06: Matrices &amp; Determinants</span>
              <span className="sm:hidden">Ch 06: Matrices</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{MATH_MATRICES_MODULES.length}</span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercentage}%)</span>
            </div>

            <button
              type="button"
              aria-label="Open module outline"
              onClick={() => setIsMobileOutlineOpen(true)}
              className="md:hidden p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Title & Description Card (Full width column layout so 12 pills never squish the header) */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col gap-4 sm:gap-5 box-border">
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT • MATHEMATICS • CHAPTER 06
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono uppercase shrink-0">
                12 CORE MODULES
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Matrices &amp; Determinants
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-3xl leading-relaxed">
              Master matrix algebra, elementary transformations, determinants, cofactors, adjoint, inverse matrices and their mathematical applications through rigorous explanations and interactive visualizations.
            </p>

            {/* Module Selector Pills */}
            <div
              ref={modulePillsRef}
              className="flex items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 w-full no-scrollbar scroll-smooth"
            >
              {MATH_MATRICES_MODULES.map((c, idx) => {
                const isSelected = idx === currentConceptIndex;
                const isDone = completedConcepts[idx];
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectConcept(idx)}
                    className={`px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 whitespace-nowrap select-none ${
                      isSelected
                        ? 'bg-amber-500 text-black shadow-md font-bold'
                        : isDone
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
                        : 'bg-[#090D22] text-white/70 hover:text-white border border-white/10 hover:bg-white/5'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0">
                      {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                    </span>
                    <span className="hidden sm:inline">{c.shortTitle}</span>
                    <span className="sm:hidden font-mono">M{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar + Single Module Status Badge matching Physics Ch 2 */}
      <div className="sticky top-[45px] z-20 bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2 box-border">
          <div ref={tabsRowRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1 flex-1 min-w-0 no-scrollbar">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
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
      <main className={`flex-1 w-full ${(activeTab === 'concept_map' || activeTab === 'formulas') ? 'max-w-7xl' : 'max-w-5xl'} mx-auto ${activeTab === 'notes' ? 'px-0 py-2 sm:px-6' : 'px-3 sm:px-6'} ${activeTab === 'notes' ? 'sm:py-5' : 'py-4 sm:py-6'} flex flex-col space-y-6 box-border`}>
        {activeTab === 'read' && (
          <ConceptNavigator
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            totalConcepts={MATH_MATRICES_MODULES.length}
          />
        )}

        {activeTab === 'read' && (
          <ReadTab
            currentConceptIndex={currentConceptIndex}
            concept={currentConcept}
            isCompleted={!!completedConcepts[currentConceptIndex]}
            onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
            onSelectConcept={handleSelectConcept}
          />
        )}

        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={handleSelectConcept}
            onSelectTab={setActiveTab}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Chapter-to-Chapter Footer matching Physics Ch 2 */}
      <footer className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pb-12 box-border text-xs">
        <button
          type="button"
          onClick={() => onNavigate?.('lesson_reader:math_trig')}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Chapter: Trigonometry</span>
        </button>

        <span className="text-white/40 font-mono">IISER IAT Mathematics Curriculum</span>

        <button
          type="button"
          onClick={() => onNavigate?.('lesson_reader:math_straight_lines')}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <span>Next Chapter: Coordinate Geometry</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </footer>

      {/* Mobile Outline Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end md:hidden">
          <div className="w-4/5 max-w-xs h-full bg-[#090D22] border-l border-white/10 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                  CHAPTER 06 MODULES
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5 max-h-[75vh] overflow-y-auto pr-1">
                {MATH_MATRICES_MODULES.map((m, idx) => {
                  const isSel = idx === currentConceptIndex;
                  const isDone = completedConcepts[idx];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={`w-full p-2.5 rounded-xl text-left text-xs font-heading flex items-center justify-between transition ${
                        isSel
                          ? 'bg-amber-500 text-black font-bold'
                          : isDone
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-white/5 text-white/70 hover:text-white'
                      }`}
                    >
                      <span className="truncate pr-2">
                        {idx + 1}. {m.shortTitle}
                      </span>
                      {isDone && <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-center text-[11px] text-white/40 font-mono">
              Progress: {completedCount}/12 ({progressPercentage}%)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
