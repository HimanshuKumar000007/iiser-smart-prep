import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Menu,
  Network,
  Sigma,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { MATH_LIMITS_MODULES } from './mathLimitsData';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';

export type MathLimitsTabKey = 'read' | 'notes' | 'formulas' | 'concept-map' | 'practice';

export interface MathLimitsRedesignProps {
  onBack?: () => void;
  onNavigate?: (view: string) => void;
}

const STORAGE_KEY = 'iiser_smartprep_math_limits_completed_v1';

export const MathLimitsRedesign: React.FC<MathLimitsRedesignProps> = ({
  onBack,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<MathLimitsTabKey>('read');
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab, activeModuleIndex]);

  const handleSelectModule = (index: number) => {
    const bounded = Math.max(0, Math.min(MATH_LIMITS_MODULES.length - 1, index));
    setActiveModuleIndex(bounded);
    setActiveTab('read');
    setMobileMenuOpen(false);
    mainTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'read') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && activeModuleIndex < MATH_LIMITS_MODULES.length - 1) {
        handleSelectModule(activeModuleIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeModuleIndex > 0) {
        handleSelectModule(activeModuleIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, activeModuleIndex]);

  const toggleModuleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentModule = MATH_LIMITS_MODULES[activeModuleIndex];
  const isCurrentCompleted = completedIds.includes(currentModule.id);

  const completionPercent = useMemo(
    () => Math.round((completedIds.length / MATH_LIMITS_MODULES.length) * 100),
    [completedIds]
  );

  const tabs: { key: MathLimitsTabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'read', label: 'Detailed Read', icon: <BookOpen className="w-4 h-4" /> },
    { key: 'notes', label: 'Revision Notes', icon: <Sparkles className="w-4 h-4" /> },
    { key: 'formulas', label: 'Formulas', icon: <Sigma className="w-4 h-4" /> },
    { key: 'concept-map', label: 'Concept Map', icon: <Network className="w-4 h-4" /> },
    { key: 'practice', label: 'IMP Questions', icon: <Target className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-900/80">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Sticky Breadcrumb Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060A18]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Back to lessons"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="flex items-center gap-1.5 text-xs sm:text-sm truncate">
              <span className="text-slate-400 hidden sm:inline">Mathematics</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600 hidden sm:inline" />
              <span className="font-semibold text-white truncate">
                Chapter 10: Limits &amp; Continuity
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs">
              <span className="text-cyan-300 font-semibold">
                {completedIds.length}/{MATH_LIMITS_MODULES.length}
              </span>
              <span className="text-slate-400">({completionPercent}%)</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
              aria-label="Toggle module outline"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Module Outline Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
          <div className="w-80 max-w-[85vw] h-full bg-[#080D1E] border-l border-white/10 p-5 overflow-y-auto space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                10 Modules · Chapter 10
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {MATH_LIMITS_MODULES.map((mod, idx) => {
                const active = idx === activeModuleIndex;
                const done = completedIds.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectModule(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-cyan-500/20 border border-cyan-400/40 text-white font-semibold'
                        : 'bg-white/[0.02] hover:bg-white/[0.06] text-slate-300 border border-transparent'
                    }`}
                  >
                    <span className="truncate">
                      {String(mod.moduleNumber).padStart(2, '0')} · {mod.title}
                    </span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Full-Width Stacked Chapter Hero Card */}
      <section className={`max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-4 ${activeTab === 'notes' ? 'hidden sm:block' : ''}`}>
        <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                <Sigma className="w-3.5 h-3.5" />
                IISER IAT Mathematics · Chapter 10
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] text-slate-300 border border-white/10">
                {MATH_LIMITS_MODULES.length} Core Modules
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Limits &amp; Continuity
            </h1>
            <p className="text-sm sm:text-base text-[#A9BAD6] max-w-3xl leading-relaxed">
              Build deep analytical and visual intuition for limits, one-sided behaviour, indeterminate resolution, noncircular trig and exponential limit proofs, continuity across real function families, and piecewise parameter analysis.
            </p>
          </div>

          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {MATH_LIMITS_MODULES.map((mod, idx) => {
                const active = activeTab === 'read' && idx === activeModuleIndex;
                const done = completedIds.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectModule(idx)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      active
                        ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-md shadow-amber-400/20'
                        : done
                        ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30 hover:bg-emerald-500/25'
                        : 'bg-[#0B1225] text-slate-300 border-white/10 hover:border-cyan-400/35 hover:text-white'
                    }`}
                  >
                    <span className="opacity-75">{String(mod.moduleNumber).padStart(2, '0')}</span>
                    <span>{mod.shortTitle}</span>
                    {done && !active && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky 5-Tab Bar + Right Status Badge */}
      <div ref={mainTopRef} className="sticky top-14 z-30 border-y border-white/10 bg-[#060A18]/92 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 py-2.5 overflow-x-auto">
          <div className="flex items-center gap-1.5 shrink-0">
            {tabs.map((t) => {
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="shrink-0 hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleModuleComplete(currentModule.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                isCurrentCompleted
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-amber-500/15 border-amber-400/30 text-amber-200 hover:bg-amber-500/25'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCurrentCompleted ? 'Completed' : 'In Progress'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className={`w-full ${
          (activeTab === 'concept-map' || activeTab === 'formulas') ? 'max-w-7xl' : 'max-w-5xl'
        } mx-auto ${activeTab === 'notes' ? 'px-0 py-2 sm:px-6' : 'px-3 sm:px-6'} ${activeTab === 'notes' ? 'sm:py-5' : 'py-8'} transition-all duration-300`}
      >
        {activeTab === 'read' && (
          <ReadTab
            activeConceptIndex={activeModuleIndex}
            onSelectConcept={handleSelectModule}
            completedIds={completedIds}
            onToggleComplete={toggleModuleComplete}
          />
        )}
        {activeTab === 'notes' && <NotesTab onBackToRead={() => setActiveTab('read')} />}
        {activeTab === 'formulas' && <FormulasTab onBackToRead={() => setActiveTab('read')} />}
        {activeTab === 'concept-map' && (
          <ConceptMapTab
            onSelectConcept={handleSelectModule}
            onSelectTab={(t) =>
              setActiveTab(t === 'concept_map' ? 'concept-map' : (t as MathLimitsTabKey))
            }
            onBackToRead={() => setActiveTab('read')}
          />
        )}
        {activeTab === 'practice' && <PracticeTab onBackToRead={() => setActiveTab('read')} />}

        {/* Chapter-to-Chapter Bottom Navigation */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate ? onNavigate('lesson_reader:math_seq_series') : onBack?.()
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs sm:text-sm text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Prev Chapter · Sequences &amp; Series</span>
          </button>

          {(onNavigate || onBack) && (
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('lesson_reader:math_stats') : onBack?.())}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs sm:text-sm font-medium text-cyan-200 transition-colors"
            >
              <span>Next Chapter · Statistics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

export default MathLimitsRedesign;
