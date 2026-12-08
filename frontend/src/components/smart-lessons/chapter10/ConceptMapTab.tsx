'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Flame,
  Gauge,
  Wind,
  Maximize2,
  Sparkles,
  Droplets,
  Layers,
  Sun,
  TrendingDown,
  Compass,
  Zap,
  Activity,
  Network,
  HelpCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Link2,
  LayoutList,
  FileText,
  Eye,
  ArrowRight
} from 'lucide-react';

import { EducationalConceptTree } from './EducationalConceptTree';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';

import {
  CONCEPT_MODULES,
  CROSS_LINKS,
  MICRO_CHALLENGES,
  FORMULA_SNAPSHOT,
  type ConceptModuleData,
  type ConceptSubNode,
  type CrossConceptLink
} from './ConceptMapData';

import {
  MathExpression,
  ThermometricScalesVisual,
  ThermalExpansionStressVisual,
  CalorimetryPhaseHeatingCurveVisual,
  HeatTransferConductionRadiationVisual,
  NewtonsCoolingDecayVisual,
  InteractiveThermalExpansionStressSimulator,
  InteractiveNewtonsCoolingSimulator
} from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  Flame,
  Gauge,
  Wind,
  Maximize2,
  Sparkles,
  Droplets,
  Layers,
  Sun,
  TrendingDown,
  Compass,
  Zap,
  Activity,
  Network
};

const COLOR_MAP: Record<string, {
  ring: string;
  badgeBg: string;
  badgeBorder: string;
  text: string;
  accentBg: string;
  borderActive: string;
  accentHex: string;
}> = {
  cyan: {
    ring: 'border-cyan-500/40 text-cyan-400',
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-500/20',
    text: 'text-cyan-300',
    accentBg: 'bg-cyan-500/10',
    borderActive: 'border-cyan-500/50',
    accentHex: '#06B6D4'
  },
  violet: {
    ring: 'border-purple-500/40 text-purple-400',
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/20',
    text: 'text-purple-300',
    accentBg: 'bg-purple-500/10',
    borderActive: 'border-purple-500/50',
    accentHex: '#A855F7'
  },
  amber: {
    ring: 'border-amber-500/40 text-amber-400',
    badgeBg: 'bg-amber-500/10',
    badgeBorder: 'border-amber-500/20',
    text: 'text-amber-300',
    accentBg: 'bg-amber-500/10',
    borderActive: 'border-amber-500/50',
    accentHex: '#F59E0B'
  },
  emerald: {
    ring: 'border-emerald-500/40 text-emerald-400',
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-500/20',
    text: 'text-emerald-300',
    accentBg: 'bg-emerald-500/10',
    borderActive: 'border-emerald-500/50',
    accentHex: '#10B981'
  },
  rose: {
    ring: 'border-rose-500/40 text-rose-400',
    badgeBg: 'bg-rose-500/10',
    badgeBorder: 'border-rose-500/20',
    text: 'text-rose-300',
    accentBg: 'bg-rose-500/10',
    borderActive: 'border-rose-500/50',
    accentHex: '#F43F5E'
  }
};

export function ConceptMapTab({ onSelectConcept, onSelectTab }: ConceptMapTabProps) {
  // Navigation & View state
  const [activeModuleId, setActiveModuleId] = useState<string>('m1');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [isGraphView, setIsGraphView] = useState<boolean>(false);
  const [mode, setMode] = useState<'explore' | 'quick' | 'recall'>('explore');

  // Modal dialog states
  const [isFormulaSheetOpen, setIsFormulaSheetOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [activeQuizIndex, setActiveQuizIndex] = useState(0);
  const [showQuizHint, setShowQuizHint] = useState(false);
  const [showQuizSolution, setShowQuizSolution] = useState(false);
  const [formulaFilter, setFormulaFilter] = useState<string>('all');

  // Active module data
  const activeModule = useMemo(() => {
    return CONCEPT_MODULES.find((m) => m.id === activeModuleId) || CONCEPT_MODULES[0];
  }, [activeModuleId]);

  const colors = COLOR_MAP[activeModule.color] || COLOR_MAP.amber;
  const ActiveIcon = MODULE_ICONS[activeModule.iconName] || Flame;

  // Study module handler
  const handleStudyModule = useCallback(
    (index: number) => {
      if (onSelectConcept) onSelectConcept(index);
      if (onSelectTab) onSelectTab('read');
    },
    [onSelectConcept, onSelectTab]
  );

  // Filtered formulas
  const filteredFormulas = useMemo(() => {
    if (formulaFilter === 'all') return FORMULA_SNAPSHOT;
    return FORMULA_SNAPSHOT.filter((f) => f.category === formulaFilter);
  }, [formulaFilter]);

  return (
    <div className="w-full space-y-4 sm:space-y-6 pb-20 font-heading">
      {/* ── Toolbar: Modes, View Switcher & Resource Modals ────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-2 sm:p-2.5 rounded-2xl bg-[#0E111A] border border-white/[0.08] shadow-sm">
        {/* Left: View Mode Toggle */}
        <div className="flex items-center gap-1 bg-[#141824] p-1 rounded-xl border border-white/[0.06]">
          <button
            onClick={() => setIsGraphView(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              !isGraphView
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>Roadmap</span>
          </button>
          <button
            onClick={() => setIsGraphView(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              isGraphView
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Graph View</span>
          </button>
        </div>

        {/* Right: Study Modes & Resource Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Quick Revision High-Yield Toggle */}
          <button
            onClick={() => setMode(mode === 'quick' ? 'explore' : 'quick')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors border flex items-center gap-1.5 cursor-pointer ${
              mode === 'quick'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-sm'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">High Yield</span>
            <span className="sm:hidden">Revision</span>
          </button>

          {/* Active Recall Toggle */}
          <button
            onClick={() => setMode(mode === 'recall' ? 'explore' : 'recall')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors border flex items-center gap-1.5 cursor-pointer ${
              mode === 'recall'
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-sm'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
            <span>Active Recall</span>
          </button>

          {/* Formula Sheet Trigger */}
          <button
            onClick={() => setIsFormulaSheetOpen(true)}
            className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden xs:inline">16 Formulas</span>
            <span className="xs:hidden">Formulas</span>
          </button>

          {/* Micro-Challenges Trigger */}
          <button
            onClick={() => {
              setIsQuizModalOpen(true);
              setShowQuizHint(false);
              setShowQuizSolution(false);
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xs:inline">5 Traps Quiz</span>
            <span className="xs:hidden">Quiz</span>
          </button>
        </div>
      </div>

      {/* ── 9-Module Horizontal Jump Bar (Universal Mobile Touch-Optimized) ── */}
      <div className="w-full overflow-x-auto no-scrollbar scroll-smooth">
        <div className="flex items-center gap-1.5 sm:gap-2 pb-1 min-w-max">
          {CONCEPT_MODULES.map((mod) => {
            const isActive = activeModuleId === mod.id;
            const Icon = MODULE_ICONS[mod.iconName] || Flame;
            const modColors = COLOR_MAP[mod.color] || COLOR_MAP.amber;

            return (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModuleId(mod.id);
                  setSelectedConceptId(null);
                  setSelectedChildId(null);
                }}
                className={`min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border select-none ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/20 scale-[1.02]'
                    : 'bg-[#0E111A] text-slate-300 border-white/[0.08] hover:border-white/20 hover:text-white'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-slate-950 text-amber-400' : 'bg-white/5 text-slate-300'
                  }`}
                >
                  <Icon className="w-3 h-3 stroke-[2.5]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className={`text-[9px] font-mono leading-none ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                    0{mod.moduleNumber}
                  </span>
                  <span className="leading-tight mt-0.5">{mod.shortTitle}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main View Switcher ─────────────────────────────────────────────── */}
      {isGraphView ? (
        <ChapterFlowCanvas
          selectedConceptId={selectedConceptId}
          onSelectConcept={setSelectedConceptId}
          onSelectTab={onSelectTab}
          onSelectConceptIndex={onSelectConcept}
          mode={mode}
          setMode={setMode}
        />
      ) : (
        <div className="space-y-4">
          {/* Active Module Header Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0E111A] border border-white/[0.08] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
                style={{ backgroundColor: colors.accentHex }}
              >
                <ActiveIcon className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-amber-300">
                    Module 0{activeModule.moduleNumber} of 09
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {activeModule.concepts.length} Concept Nodes
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {activeModule.title}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed max-w-2xl font-sans">
                  {activeModule.conceptCue}
                </p>
              </div>
            </div>

            {onSelectTab && onSelectConcept && (
              <button
                onClick={() => handleStudyModule(activeModule.moduleIndex)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-heading flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all cursor-pointer self-start sm:self-auto shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Detailed Read</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Educational Concept Tree (Desktop Branch Fan + Mobile Accordion) */}
          <EducationalConceptTree
            module={activeModule}
            selectedConceptId={selectedConceptId}
            onSelectConcept={setSelectedConceptId}
            selectedChildId={selectedChildId}
            onSelectChild={setSelectedChildId}
            mode={mode}
            onStudyModule={handleStudyModule}
          />
        </div>
      )}

      {/* ── Cross-Concept Scientific Links ─────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0D14] border border-white/[0.08] space-y-3">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
              Cross-Concept Scientific Bridges
            </h3>
          </div>
          <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            6 Conceptual Links
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CROSS_LINKS.map((link) => (
            <div
              key={link.id}
              className="p-3 rounded-xl bg-[#10131C] border border-white/[0.06] hover:border-amber-500/30 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-amber-400">
                <span className="font-bold">{link.label}</span>
                <span className="text-[10px] text-slate-400">Bridge</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                {link.relationship}
              </p>
              <p className="text-[10.5px] text-slate-400 leading-relaxed font-sans">
                {link.significance}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Modal 1: 16 Formulas Master Vault ───────────────────────────────── */}
      {isFormulaSheetOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-3xl max-h-[90vh] bg-[#0E111A] border border-white/15 rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Chapter 10: Thermal Physics Master Formula Vault
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    16 Core Equations · Verified with NCERT &amp; IISER IAT Guidelines
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsFormulaSheetOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 py-3 border-b border-white/[0.06]">
              {['all', 'Thermometry & Gas Laws', 'Thermal Expansion & Stress', 'Calorimetry & Phase Change', 'Heat Transfer & Newton Cooling'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setFormulaFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                      formulaFilter === cat
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {cat === 'all' ? 'All (16)' : cat}
                  </button>
                )
              )}
            </div>

            {/* Formula Cards List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1">
              {filteredFormulas.map((f, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#121622] border border-white/[0.08] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white font-heading">{f.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-amber-300 border border-white/10">
                      {f.category}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.06]">
                    <MathExpression expr={f.formulaLatex} className="text-amber-300 text-xs sm:text-sm" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-300 font-mono">
                    <div>
                      <span className="text-slate-400">Condition: </span>
                      {f.condition}
                    </div>
                    <div>
                      <span className="text-slate-400">Note: </span>
                      {f.notes}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setIsFormulaSheetOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-semibold transition-colors cursor-pointer"
              >
                Close Vault
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal 2: 5 Micro-Challenges / Exam Traps Quiz ─────────────────── */}
      {isQuizModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-xl bg-[#0E111A] border border-white/15 rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    IISER IAT Thermal Traps Challenge
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    Question {activeQuizIndex + 1} of {MICRO_CHALLENGES.length} · Test Intuition
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsQuizModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Question Body */}
            {(() => {
              const quiz = MICRO_CHALLENGES[activeQuizIndex];
              return (
                <div className="py-4 space-y-4 flex-1 overflow-y-auto">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                      {quiz.topic}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white pt-1">
                      {quiz.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-1">
                      {quiz.prompt}
                    </p>
                  </div>

                  {/* Hint Accordion */}
                  <div className="p-3 rounded-xl bg-[#121622] border border-white/[0.06] space-y-2">
                    <button
                      onClick={() => setShowQuizHint((prev) => !prev)}
                      className="w-full flex items-center justify-between text-xs font-mono text-amber-300 hover:text-amber-200 cursor-pointer"
                    >
                      <span>{showQuizHint ? 'Hide Physics Hint' : '💡 Need a Hint?'}</span>
                      {showQuizHint ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    {showQuizHint && (
                      <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1 border-t border-white/[0.06]">
                        {quiz.hint}
                      </p>
                    )}
                  </div>

                  {/* Solution Reveal */}
                  {showQuizSolution ? (
                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 space-y-1.5 animate-in fade-in duration-150">
                      <strong className="text-emerald-400 font-mono text-[10px] uppercase block">
                        Verified IISER Solution:
                      </strong>
                      <p className="leading-relaxed font-sans">{quiz.solution}</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowQuizSolution(true)}
                      className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-semibold transition-colors cursor-pointer"
                    >
                      Reveal Step-by-Step Solution
                    </button>
                  )}
                </div>
              );
            })()}

            {/* Navigation Buttons */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                disabled={activeQuizIndex === 0}
                onClick={() => {
                  setActiveQuizIndex((prev) => prev - 1);
                  setShowQuizHint(false);
                  setShowQuizSolution(false);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-1.5">
                {MICRO_CHALLENGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveQuizIndex(idx);
                      setShowQuizHint(false);
                      setShowQuizSolution(false);
                    }}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      activeQuizIndex === idx ? 'w-5 bg-amber-400' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <button
                disabled={activeQuizIndex === MICRO_CHALLENGES.length - 1}
                onClick={() => {
                  setActiveQuizIndex((prev) => prev + 1);
                  setShowQuizHint(false);
                  setShowQuizSolution(false);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-mono bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConceptMapTab;
