import React, { useState, useEffect, useRef } from 'react';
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
  Check,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { CHAPTER_META, CONCEPTS } from './chapter1Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { ConceptNavigator } from './ConceptNavigator';
import { useModuleCompletion, type ModuleCompletionReport } from '../shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';
import { useConceptTargetScroll } from '../shared/useConceptTargetScroll';
import { ConceptTargetBanner } from '../shared/ConceptTargetBanner';

export type Chapter1TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter1RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export function Chapter1Redesign({
  onNavigate,
  isCompleted = false,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget = null,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}: Chapter1RedesignProps) {
  // ── State Persistence ──────────────────────────────────────────────────────
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (conceptTarget?.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= CONCEPTS.length) {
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
          if (parsed >= 1 && parsed <= CONCEPTS.length) {
            return parsed - 1;
          }
        }
      }
      const saved = localStorage.getItem('chapter1_current_concept');
      return saved !== null ? Math.min(CONCEPTS.length - 1, Math.max(0, parseInt(saved, 10) || 0)) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter1TabType>(() => {
    if (conceptTarget?.topicId) return 'read';
    try {
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const tabParam = urlParams.get('tab');
        if (tabParam && ['read', 'notes', 'formulas', 'concept_map', 'practice'].includes(tabParam)) {
          return tabParam as Chapter1TabType;
        }
      }
      const saved = localStorage.getItem('chapter1_active_tab');
      const validTabs: Chapter1TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter1TabType)) {
        return saved as Chapter1TabType;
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
    legacyPreserved,
    newModulesAvailable,
    pendingNewModules,
    toggleModuleComplete,
  } = useModuleCompletion({
    chapterId: 'phy_units',
    subject: 'Physics',
    totalModules: CONCEPTS.length,
    legacyModuleCount: 5,
    completedStorageKey: 'chapter1_completed_concepts',
    conceptStorageKey: 'chapter1_current_concept',
    tabStorageKey: 'chapter1_active_tab',
    isCompleted,
    onCompletionChange,
    onModuleProgressChange,
  });

  useEffect(() => {
    if (!conceptTarget?.topicId) return;
    setActiveTab('read');
    if (conceptTarget.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= CONCEPTS.length) {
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
        localStorage.setItem('chapter1_current_concept', index.toString());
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
    toggleModuleComplete(index);
  };

  const handleTabChange = (tab: Chapter1TabType) => {
    setActiveTab(tab);
    try {
      localStorage.setItem('chapter1_active_tab', tab);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', tab);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];

  const tabItems: { id: Chapter1TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Header & Breadcrumbs (Exact Chapter 2 Master Architecture) */}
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
              Chapter 01: Units and Measurements
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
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
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col gap-4 sm:gap-5 box-border">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                IISER IAT Physics • Chapter 01
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono">{CONCEPTS.length} Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Units, Measurements &amp; Error Analysis
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 leading-relaxed max-w-3xl">
              Comprehensive measurement science covering SI base units, significant figures, dimensional analysis, measurement errors &amp; propagation, and precision measuring instruments.
            </p>
          </div>

          {/* Module Selector Pills (Full-width wrap/scroll row matching multi-module chapters) */}
          <div ref={modulePillsRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto sm:flex-wrap pb-1 sm:pb-0 -mx-1 px-1 max-w-full no-scrollbar">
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
                  <span>{c.shortTitle || c.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar (Exact Chapter 2 Master Layout with Status Badge) */}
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

          {/* Module Status Badge (Exact Chapter 2 UI/UX System) */}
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

      {/* Main Container */}
      <main className={activeTab === 'notes' ? "flex-1 w-full max-w-5xl mx-auto px-2 min-[360px]:px-3 sm:px-6 py-2 sm:py-6 flex flex-col space-y-4 sm:space-y-6 box-border min-w-0" : "flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-6 box-border min-w-0"}>
        {/* Capsule Concept Navigator */}
        {['read', 'notes'].includes(activeTab) && (
          <ConceptNavigator
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            totalConcepts={CONCEPTS.length}
          />
        )}

        <ConceptTargetBanner
          target={conceptTarget}
          onOpenQuizExplanation={onOpenQuizExplanation}
          onDismiss={onDismissConceptTarget}
        />

        {legacyPreserved && newModulesAvailable && (
          <div
            role="status"
            data-testid="legacy-new-modules-banner"
            className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <div className="space-y-0.5 min-w-0 flex-1">
              <p className="font-bold text-amber-300">
                {pendingNewModules.length} new learning {pendingNewModules.length === 1 ? 'module' : 'modules'} available (Modules {pendingNewModules.join(' & ')})
              </p>
              <p className="text-white/80">
                Your previous completion of Modules 1–5 and chapter history is preserved. Study and track Modules 6 &amp; 7 independently.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {pendingNewModules.map((modNum) => (
                <button
                  key={modNum}
                  type="button"
                  onClick={() => {
                    setActiveTab('read');
                    handleSelectConcept(modNum - 1);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/25 hover:bg-amber-500/35 border border-amber-400/40 text-amber-200 font-semibold cursor-pointer transition-colors"
                >
                  Open Module 0{modNum}
                </button>
              ))}
            </div>
          </div>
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
              onNavigateNextChapter={() => onNavigate?.('/smart-lessons/phy_motion_straight')}
            />
          )}

          {activeTab === 'notes' && <NotesTab concept={currentConcept} />}
          {activeTab === 'formulas' && <FormulasTab concept={currentConcept} onSelectConcept={handleSelectConcept} />}
          {activeTab === 'concept_map' && (
            <ConceptMapTab
              onSelectConcept={handleSelectConcept}
              onSelectTab={(tab) => handleTabChange(tab as Chapter1TabType)}
            />
          )}
          {activeTab === 'practice' && <PracticeTab />}
        </div>

        {/* Previous & Next Chapter Milestone Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 pb-12">
          <button
            onClick={() => onNavigate?.('smart_lessons:Physics')}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-all text-xs font-semibold font-heading flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Physics Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate?.('lesson_reader:phy_motion_straight')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold font-heading text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
          >
            <span>Ch 02: Motion in a Straight Line</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* Mobile Outline Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
          <div className="w-4/5 max-w-sm h-full bg-[#080C1F] border-l border-white/10 p-5 space-y-5 overflow-y-auto font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-bold text-sm text-white">Chapter 01 Modules</span>
              <button
                onClick={() => setIsMobileOutlineOpen(false)}
                className="p-1 rounded-lg text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              {CONCEPTS.map((c, idx) => {
                const isSelected = idx === currentConceptIndex;
                const isDone = completedConcepts[idx];
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-black font-bold'
                        : isDone
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0 bg-white/10">
                        {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                      </span>
                      <span className="truncate">{c.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
