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
import { BIO_CH01_MODULES } from './bioDiversityData';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { useModuleCompletion, type ModuleCompletionReport } from '../shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';
import { useConceptTargetScroll } from '../shared/useConceptTargetScroll';
import { ConceptTargetBanner } from '../shared/ConceptTargetBanner';

export type BioCh01TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

export interface BioDiversityRedesignProps {
  progress?: number;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
  isCompleted?: boolean;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

const STORAGE_CONCEPT_KEY = 'bio_ch01_current_concept';
const STORAGE_TAB_KEY = 'bio_ch01_active_tab';
const STORAGE_COMPLETED_KEY = 'bio_ch01_completed_concepts';

export const BioDiversityRedesign: React.FC<BioDiversityRedesignProps> = ({
  onNavigate,
  onBack,
  isCompleted = false,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget = null,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}) => {
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (conceptTarget?.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= BIO_CH01_MODULES.length) {
        return conceptTarget.moduleNumber - 1;
      }
      if (conceptTarget && !conceptTarget.exactMatch) {
        return 0;
      }
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const conceptParam = urlParams.get('concept');
        if (conceptParam) {
          const parsed = parseInt(conceptParam, 10);
          if (parsed >= 1 && parsed <= BIO_CH01_MODULES.length) return parsed - 1;
        }
      }
      const saved = localStorage.getItem(STORAGE_CONCEPT_KEY);
      if (saved !== null) {
        const idx = parseInt(saved, 10);
        if (!Number.isNaN(idx) && idx >= 0 && idx < BIO_CH01_MODULES.length) return idx;
      }
      return 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<BioCh01TabType>(() => {
    if (conceptTarget?.topicId) return 'read';
    try {
      const saved = localStorage.getItem(STORAGE_TAB_KEY);
      const validTabs: BioCh01TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as BioCh01TabType)) {
        return saved as BioCh01TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const {
    completedConcepts,
    completedCount,
    progressPercentage,
    toggleModuleComplete,
  } = useModuleCompletion({
    totalModules: BIO_CH01_MODULES.length,
    completedStorageKey: STORAGE_COMPLETED_KEY,
    conceptStorageKey: STORAGE_CONCEPT_KEY,
    tabStorageKey: STORAGE_TAB_KEY,
    isCompleted,
    onCompletionChange,
    onModuleProgressChange,
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (modulePillsRef.current) {
      const activeBtn = modulePillsRef.current.querySelector(
        `[data-mod-idx="${currentConceptIndex}"]`
      ) as HTMLElement | null;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectConcept = (index: number) => {
    if (index >= 0 && index < BIO_CH01_MODULES.length) {
      setCurrentConceptIndex(index);
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleComplete = (index: number) => {
    toggleModuleComplete(index);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONCEPT_KEY, String(currentConceptIndex));
    } catch {
      // ignore
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TAB_KEY, activeTab);
    } catch {
      // ignore
    }
  }, [activeTab]);

  useEffect(() => {
    if (!conceptTarget?.topicId) return;
    setActiveTab('read');
    if (conceptTarget.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= BIO_CH01_MODULES.length) {
      setCurrentConceptIndex(conceptTarget.moduleNumber - 1);
    } else if (!conceptTarget.exactMatch) {
      setCurrentConceptIndex(0);
    }
  }, [conceptTarget?.topicId, conceptTarget?.moduleNumber, conceptTarget?.anchorId, conceptTarget?.exactMatch]);

  useConceptTargetScroll({
    anchorId: conceptTarget?.anchorId,
    topicId: conceptTarget?.topicId,
    enabled: activeTab === 'read' && Boolean(conceptTarget?.anchorId),
    activeKey: `${currentConceptIndex}-${conceptTarget?.anchorId ?? ''}`,
  });

  const tabItems: {
    id: BioCh01TabType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  const renderModulePill = (c: (typeof BIO_CH01_MODULES)[number], idx: number) => {
    const isSelected = idx === currentConceptIndex;
    const isDone = completedConcepts[idx];
    return (
      <button
        key={c.id}
        type="button"
        data-mod-idx={idx}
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
  };

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200">
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Header */}
      <header className="sticky top-0 z-30 w-full bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6 py-2.5">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4 box-border">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/50 truncate font-heading min-w-0">
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('smart_lessons') : onBack?.())}
              className="hover:text-white transition-colors cursor-pointer shrink-0 hidden xs:inline"
            >
              Smart Lessons
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30 hidden xs:inline" />
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('smart_lessons:Biology') : onBack?.())}
              className="hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Biology
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-white font-medium truncate">
              <span className="hidden sm:inline">Chapter 01: Diversity in the Living World</span>
              <span className="sm:hidden">Ch 01: Living World</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">
                {completedCount}/{BIO_CH01_MODULES.length}
              </span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercentage}%)</span>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileOutlineOpen(true)}
              aria-label="Open module outline"
              className="md:hidden p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Hero Card (Exact Physics Ch 2 top styling) */}
      <div
        className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${
          activeTab === 'concept_map' ? 'hidden sm:block' : ''
        }`}
      >
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col gap-4 sm:gap-5 box-border">
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT • BIOLOGY • CHAPTER 01
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono shrink-0">
                {BIO_CH01_MODULES.length} CORE MODULES
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight leading-tight break-words">
              Diversity in the Living World
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-3xl leading-relaxed">
              Explore the remarkable diversity of living organisms, biological classification, microorganisms, plant groups and animal phyla through scientifically accurate explanations, interactive classification systems and detailed biological illustrations.
            </p>

            <div
              ref={modulePillsRef}
              className="flex items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 w-full no-scrollbar scroll-smooth"
            >
              {BIO_CH01_MODULES.map((c, idx) => renderModulePill(c, idx))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky 5-Tab Bar */}
      <div className="sticky top-[45px] z-20 bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2 box-border">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1 flex-1 min-w-0 no-scrollbar">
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
                  <Icon
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-black' : 'text-amber-400'}`}
                  />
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

      {/* Main Content */}
      <main
        className={`w-full ${
          activeTab === 'concept_map' || activeTab === 'formulas' ? 'max-w-7xl' : 'max-w-5xl'
        } mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-6 box-border transition-all duration-300`}
      >
        {activeTab === 'read' && (
          <>
            <ConceptTargetBanner
              target={conceptTarget}
              onOpenQuizExplanation={onOpenQuizExplanation}
              onDismiss={onDismissConceptTarget}
            />
            <ReadTab
              currentConceptIndex={currentConceptIndex}
              onSelectConcept={handleSelectConcept}
              isCompleted={completedConcepts[currentConceptIndex]}
              onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
            />
          </>
        )}
        {activeTab === 'notes' && <NotesTab onBackToRead={() => setActiveTab('read')} />}
        {activeTab === 'formulas' && <FormulasTab onBackToRead={() => setActiveTab('read')} />}
        {activeTab === 'concept_map' && <ConceptMapTab onBackToRead={() => setActiveTab('read')} />}
        {activeTab === 'practice' && <PracticeTab onBackToRead={() => setActiveTab('read')} />}
      </main>

      {/* Chapter-to-Chapter Footer */}
      <footer className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pb-12 box-border text-xs">
        <button
          type="button"
          onClick={() => (onNavigate ? onNavigate('smart_lessons:Biology') : onBack?.())}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Biology Hub</span>
        </button>

        <span className="text-white/40 font-mono">IISER IAT Biology Curriculum</span>

        <button
          type="button"
          onClick={() => (onNavigate ? onNavigate('lesson_reader:bio_struct_org') : onBack?.())}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
        >
          <span>Next Chapter: Structural Organisation in Animals and Plants</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </footer>

      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-[#090D22] border-l border-white/10 p-5 overflow-y-auto flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-sm font-bold text-white font-heading">18 Chapter Modules</span>
                <button
                  type="button"
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-1.5">
                {BIO_CH01_MODULES.map((m, i) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectConcept(i)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      i === currentConceptIndex
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-500/35 font-semibold'
                        : 'text-white/75 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className="truncate">
                      {String(m.moduleNumber).padStart(2, '0')} · {m.shortTitle}
                    </span>
                    {completedConcepts[i] && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
