import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Menu,
  X,
  BookOpen,
  Sparkles,
  Zap,
  Atom,
  HelpCircle,
  Check,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { CHAPTER_META, CONCEPTS } from './chapter27Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';

interface Chapter27RedesignProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

type TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

export const Chapter27Redesign: React.FC<Chapter27RedesignProps> = ({
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    try {
      const saved = localStorage.getItem('chapter27_active_tab');
      const validTabs: TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as TabType)) {
        return saved as TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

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
      const saved = localStorage.getItem('chapter27_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  // Persistence of completed concepts in localStorage
  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter27_completed_concepts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === CONCEPTS.length) {
          return parsed;
        }
      }
    } catch {}
    return new Array(CONCEPTS.length).fill(false);
  });

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercent = Math.round((completedCount / CONCEPTS.length) * 100);

  // Auto-scroll active module pill into view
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

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('chapter27_current_concept', currentConceptIndex.toString());
    } catch {}
  }, [currentConceptIndex]);

  useEffect(() => {
    try {
      localStorage.setItem('chapter27_active_tab', activeTab);
    } catch {}
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('chapter27_completed_concepts', JSON.stringify(completedConcepts));
    } catch {}
  }, [completedConcepts]);

  const toggleConceptCompleted = (idx = currentConceptIndex) => {
    setCompletedConcepts((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleSelectConcept = (idx: number) => {
    if (idx >= 0 && idx < CONCEPTS.length) {
      setCurrentConceptIndex(idx);
      setIsMobileOutlineOpen(false);
    }
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabItems = [
    { id: 'read' as TabType, label: 'Detailed Read', icon: BookOpen },
    { id: 'notes' as TabType, label: 'Revision Notes', icon: Sparkles },
    { id: 'formulas' as TabType, label: 'Formulas', icon: Zap },
    { id: 'concept_map' as TabType, label: 'Concept Map', icon: Atom },
    { id: 'practice' as TabType, label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200 font-heading">
      {/* Scroll Progress Bar */}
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
              <span className="hidden sm:inline">Chapter 27: Nuclei</span>
              <span className="sm:hidden">Ch 27: Nuclei</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{CONCEPTS.length}</span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercent}%)</span>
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

      {/* Chapter Title & Description Hero Card */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'notes' || activeTab === 'concept_map') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 box-border">
          <div className="space-y-1.5 flex-1 min-w-0 sm:min-w-[360px] lg:min-w-[420px] max-w-xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT Physics • Chapter 27
              </span>
              <span className="whitespace-nowrap text-[11px] sm:text-xs text-white/40 font-mono shrink-0">{CONCEPTS.length} Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Nuclei
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-xl leading-relaxed font-heading">
              Master nuclear composition, mass defect, binding energy curves, saturated short-range nuclear forces, radioactive decay kinetics, decay modes, and nuclear fission and fusion energetics.
            </p>
          </div>

          {/* Module Selector Pills */}
          <div ref={modulePillsRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 flex-1 min-w-0 max-w-full lg:max-w-[48%] xl:max-w-[50%] justify-start no-scrollbar">
            {CONCEPTS.map((c, idx) => {
              const isSelected = idx === currentConceptIndex;
              const isDone = completedConcepts[idx];
              const shortName = c.title.split(' ')[0];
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
                  <span className="hidden sm:inline">{shortName}</span>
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
      <main className={(activeTab === 'formulas' || activeTab === 'concept_map') ? "flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" : activeTab === 'notes' ? "flex-1 w-full max-w-5xl mx-auto px-0 sm:px-6 py-2 sm:py-6 flex flex-col space-y-6 box-border min-w-0" : "flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-6 box-border min-w-0"}>
        {activeTab === 'read' && (
          <ReadTab
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            completedConcepts={completedConcepts}
            onToggleComplete={toggleConceptCompleted}
          />
        )}
        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={(idx) => {
              handleSelectConcept(idx);
              setActiveTab('read');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Chapter Footer Navigation */}
      <footer className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pb-12 box-border text-xs">
        <button
          onClick={() => onNavigate?.('lesson_reader:phy_atoms')}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Chapter: Atoms</span>
        </button>

        <span className="text-white/40 font-mono">IISER IAT Physics Curriculum</span>

        <button
          onClick={() => onNavigate?.('lesson_reader:phy_semiconductor')}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <span>Next Chapter: Semiconductor Electronics</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </footer>

      {/* Mobile Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-[#090D22] border-l border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-sm font-bold text-white font-heading">Chapter Modules</span>
                <button
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                {CONCEPTS.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`w-full p-3 rounded-xl text-left text-xs font-heading flex items-center justify-between transition-all cursor-pointer ${
                      idx === currentConceptIndex
                        ? 'bg-amber-500 text-black font-bold'
                        : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <span>{c.title}</span>
                    {completedConcepts[idx] && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-white/40 font-mono text-center">
              IISER SmartPrep Premium • Chapter 27
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chapter27Redesign;
