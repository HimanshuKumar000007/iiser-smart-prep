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
import { CHAPTER_META, CONCEPTS } from './chapter16Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';

export type Chapter16TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter16RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
}

export const Chapter16Redesign: React.FC<Chapter16RedesignProps> = ({ onNavigate }) => {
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
      const saved = localStorage.getItem('chapter16_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter16TabType>(() => {
    try {
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const tabParam = urlParams.get('tab');
        const validTabs: Chapter16TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
        if (tabParam && validTabs.includes(tabParam as Chapter16TabType)) {
          return tabParam as Chapter16TabType;
        }
      }
      const saved = localStorage.getItem('chapter16_active_tab');
      const validTabs: Chapter16TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter16TabType)) {
        return saved as Chapter16TabType;
      }
      return 'formulas'; // Default to formulas as requested by user
    } catch {
      return 'formulas';
    }
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter16_completed_concepts');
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

  useEffect(() => {
    try {
      localStorage.setItem('chapter16_current_concept', currentConceptIndex.toString());
      const url = new URL(window.location.href);
      url.searchParams.set('concept', (currentConceptIndex + 1).toString());
      window.history.replaceState({}, '', url.toString());
    } catch (e) {
      console.error(e);
    }
  }, [currentConceptIndex]);

  useEffect(() => {
    try {
      localStorage.setItem('chapter16_active_tab', activeTab);
      const url = new URL(window.location.href);
      url.searchParams.set('tab', activeTab);
      window.history.replaceState({}, '', url.toString());
    } catch (e) {
      console.error(e);
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('chapter16_completed_concepts', JSON.stringify(completedConcepts));
    } catch (e) {
      console.error(e);
    }
  }, [completedConcepts]);

  const handleSelectConcept = (index: number) => {
    setCurrentConceptIndex(index);
    if (activeTab !== 'read') {
      setActiveTab('read');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (index: number) => {
    setCompletedConcepts(prev => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const progressPercent = Math.round(
    (completedConcepts.filter(Boolean).length / CONCEPTS.length) * 100
  );

  return (
    <div className="min-h-screen bg-[#050816] text-white flex flex-col selection:bg-amber-500/20 selection:text-amber-300">
      {/* ── Top Reading Progress Bar ───────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-50">
        <div
          className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-orange-400 transition-all duration-150"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* ── Sticky Chapter Sub-Header ──────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#080C1F]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileOutlineOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80"
              aria-label="Toggle Outline"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                  Physics • Chapter 16
                </span>
                <span className="text-[11px] text-white/40 hidden sm:inline">
                  IISER IAT 2027 Master Suite
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-bold font-display text-white truncate max-w-xs sm:max-w-md">
                {CHAPTER_META.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                Syllabus Progress
              </span>
              <span className="text-xs font-bold text-amber-400 font-mono">
                {completedConcepts.filter(Boolean).length} / {CONCEPTS.length} Modules ({progressPercent}%)
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Secondary Navigation: 5 Primary Tabs ───────────────────────── */}
      <nav
        ref={tabsRowRef}
        className="sticky top-[57px] z-30 bg-[#060918]/95 backdrop-blur-md border-b border-white/5 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto py-2 scrollbar-none">
          {[
            { id: 'formulas', label: 'Formula Vault', icon: Sigma, count: '108' },
            { id: 'read', label: 'Detailed Read', icon: BookOpen },
            { id: 'notes', label: 'Revision Notes', icon: FileText },
            { id: 'concept_map', label: 'Concept Map', icon: Network },
            { id: 'practice', label: 'IMP Questions', icon: HelpCircle, count: '3' },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Chapter16TabType)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{tab.label}</span>
                {tab.count && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── Main Tab View Content ──────────────────────────────────────── */}
      <main className="flex-1 w-full">
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'read' && <ReadTab progress={progressPercent} onNavigate={onNavigate} />}
        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={handleSelectConcept}
            onSelectTab={(tab) => setActiveTab(tab as Chapter16TabType)}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* ── Mobile Outline Drawer ──────────────────────────────────────── */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm lg:hidden flex justify-start">
          <div className="w-80 max-w-[85vw] h-full bg-[#080C1F] border-r border-white/10 p-5 flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="font-display font-bold text-sm text-white">Chapter Modules</span>
              <button
                onClick={() => setIsMobileOutlineOpen(false)}
                className="p-1 rounded bg-white/5 text-white/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {CONCEPTS.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => {
                    handleSelectConcept(i);
                    setIsMobileOutlineOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between gap-2 ${
                    currentConceptIndex === i
                      ? 'bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30'
                      : 'text-white/70 hover:bg-white/5'
                  }`}
                >
                  <span className="truncate">
                    {i + 1}. {c.title}
                  </span>
                  {completedConcepts[i] && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chapter16Redesign;
