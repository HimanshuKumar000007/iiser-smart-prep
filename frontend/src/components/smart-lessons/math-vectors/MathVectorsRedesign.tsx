import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  FileText,
  Sigma,
  Network,
  HelpCircle,
  ArrowLeft,
  Check,
  Menu,
  X,
  Compass,
} from 'lucide-react';
import { MATH_VECTORS_MODULES } from './mathVectorsData';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';

export type VectorsTabType = 'detailed_read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

export function MathVectorsRedesign() {
  // Persistence state
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('math_vectors_current_concept');
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < MATH_VECTORS_MODULES.length) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to read math_vectors_current_concept from localStorage', e);
    }
    return 0;
  });

  const [activeTab, setActiveTab] = useState<VectorsTabType>(() => {
    try {
      const saved = localStorage.getItem('math_vectors_active_tab');
      if (saved && ['detailed_read', 'notes', 'formulas', 'concept_map', 'practice'].includes(saved)) {
        return saved as VectorsTabType;
      }
    } catch (e) {
      console.warn('Failed to read math_vectors_active_tab from localStorage', e);
    }
    return 'detailed_read';
  });

  const [completedConcepts, setCompletedConcepts] = useState<{ [key: number]: boolean }>(() => {
    try {
      const saved = localStorage.getItem('math_vectors_completed_concepts');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to read math_vectors_completed_concepts from localStorage', e);
    }
    return {};
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('math_vectors_current_concept', currentConceptIndex.toString());
    } catch (e) {
      console.warn(e);
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    try {
      localStorage.setItem('math_vectors_active_tab', activeTab);
    } catch (e) {
      console.warn(e);
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('math_vectors_completed_concepts', JSON.stringify(completedConcepts));
    } catch (e) {
      console.warn(e);
    }
  }, [completedConcepts]);

  const toggleConceptCompletion = (index: number) => {
    setCompletedConcepts((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleSelectConcept = (index: number) => {
    setCurrentConceptIndex(index);
    setIsMobileOutlineOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completedCount = Object.values(completedConcepts).filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / MATH_VECTORS_MODULES.length) * 100);

  const activeModule = MATH_VECTORS_MODULES[currentConceptIndex] || MATH_VECTORS_MODULES[0];

  const tabItems: { id: VectorsTabType; label: string; icon: React.ElementType }[] = [
    { id: 'detailed_read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#060916] text-white flex flex-col font-sans selection:bg-amber-500/20 selection:text-amber-300">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[#060916]/90 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 py-2.5">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
          {/* Back button and breadcrumbs */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => {
                if (window.history.length > 1) {
                  window.history.back();
                } else {
                  window.location.href = '/dashboard-react.html';
                }
              }}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs sm:text-sm text-white/50 font-mono truncate">
              Mathematics <span className="text-white/30">&gt;</span>{' '}
              <span className="text-white/80 hidden sm:inline">Chapter 05: Vectors</span>
              <span className="sm:hidden">Ch 05: Vectors</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{MATH_VECTORS_MODULES.length}</span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercentage}%)</span>
            </div>

            {/* Mobile Outline Toggle */}
            <button
              onClick={() => setIsMobileOutlineOpen(true)}
              className="md:hidden p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Title & Description Card (Full width column layout) */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col gap-4 sm:gap-5 box-border">
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT MATHEMATICS • CHAPTER 05
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono shrink-0">12 Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Vectors
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-3xl leading-relaxed">
              Master the complete vector algebra curriculum: scalars and vectors, magnitude and direction, direction cosines and ratios, types of vectors, position vectors, addition and subtraction, scalar multiplication, section formulas, scalar dot products, vector cross products, projections, and geometrical applications.
            </p>

            {/* Module Selector Pills (Horizontal scroll row across full width) */}
            <div
              ref={modulePillsRef}
              className="flex items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 w-full no-scrollbar scroll-smooth"
            >
              {MATH_VECTORS_MODULES.map((c, idx) => {
                const isSelected = idx === currentConceptIndex;
                const isDone = completedConcepts[idx];
                return (
                  <button
                    key={c.id}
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
        </div>
      </div>

      {/* Main Body Content Container */}
      <main className={`w-full ${(activeTab === 'concept_map' || activeTab === 'formulas') ? 'max-w-7xl' : 'max-w-5xl'} mx-auto ${activeTab === 'notes' ? 'px-0 py-2 sm:px-6' : 'px-3 sm:px-6'} ${activeTab === 'notes' ? 'sm:py-5' : 'py-6 sm:py-8'} box-border flex-1`}>
        {activeTab === 'detailed_read' && (
          <ReadTab
            currentConceptIndex={currentConceptIndex}
            concept={activeModule}
            isCompleted={!!completedConcepts[currentConceptIndex]}
            onToggleComplete={() => toggleConceptCompletion(currentConceptIndex)}
            onSelectConcept={handleSelectConcept}
            totalConcepts={MATH_VECTORS_MODULES.length}
          />
        )}

        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={handleSelectConcept}
            onSelectTab={(tab) => {
              if (tab === 'read') setActiveTab('detailed_read');
              else setActiveTab(tab as any);
            }}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Mobile Drawer Outline Modal */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-[#0A0D1D] border border-white/10 rounded-t-3xl sm:rounded-2xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber-400" />
                <h3 className="font-heading font-bold text-white text-base">Chapter 05: Module Directory</h3>
              </div>
              <button
                onClick={() => setIsMobileOutlineOpen(false)}
                className="p-1 rounded-lg bg-white/5 text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 overflow-y-auto space-y-1.5 flex-1">
              {MATH_VECTORS_MODULES.map((module, idx) => {
                const isSelected = idx === currentConceptIndex;
                const isDone = completedConcepts[idx];
                return (
                  <button
                    key={module.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`w-full text-left p-3 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                      isSelected
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-white/[0.02] hover:bg-white/[0.06] text-white/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                        isDone ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/60'
                      }`}>
                        {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </span>
                      <div className="truncate">
                        <div className="text-xs font-semibold truncate">{module.title}</div>
                        <div className="text-[10px] text-white/40">{module.readTimeMinutes} min read • {module.solvedExamplesCount} examples</div>
                      </div>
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
