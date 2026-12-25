'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Ruler,
  Hash,
  Boxes,
  Braces,
  FlaskConical,
  Compass,
  Eye,
  Zap,
  HelpCircle,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Link2,
  Atom,
  Network,
  LayoutList
} from 'lucide-react';

import { EducationalConceptTree } from './EducationalConceptTree';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';

import {
  CONCEPT_MODULES,
  CROSS_LINKS,
  MICRO_CHALLENGES,
  type ConceptModuleData,
  type ConceptSubNode,
  type CrossLinkData
} from './ConceptMapData';

import {
  MathExpression,
  BaseUnitsTable,
  SigFigComparisonCard,
  WorkTorqueComparisonCard,
  EquationCheckingCard,
  SimplePendulumSvg,
  ScalingLawsInteractive
} from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

/* ── Icon Dictionary ─────────────────────────────────────────────────────── */

const ICONS: Record<string, LucideIcon> = {
  Ruler,
  Hash,
  Boxes,
  Braces,
  FlaskConical,
  AlertTriangle,
  Compass
};

/* ── Color Palette Helper (Unslopped: Restrained Accents, Zero Neon Glows) ─── */

interface ColorScheme {
  ring: string;
  badgeBg: string;
  badgeBorder: string;
  text: string;
  accentBg: string;
  borderActive: string;
  accentHex: string;
}

const COLOR_MAP: Record<string, ColorScheme> = {
  cyan: {
    ring: 'border-sky-500/40 text-sky-400',
    badgeBg: 'bg-sky-500/10',
    badgeBorder: 'border-sky-500/20',
    text: 'text-sky-300',
    accentBg: 'bg-sky-500/10',
    borderActive: 'border-sky-500/50',
    accentHex: '#38BDF8'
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
    accentHex: '#34D399'
  },
  violet: {
    ring: 'border-violet-500/40 text-violet-400',
    badgeBg: 'bg-violet-500/10',
    badgeBorder: 'border-violet-500/20',
    text: 'text-violet-300',
    accentBg: 'bg-violet-500/10',
    borderActive: 'border-violet-500/50',
    accentHex: '#A78BFA'
  },
  rose: {
    ring: 'border-rose-500/40 text-rose-400',
    badgeBg: 'bg-rose-500/10',
    badgeBorder: 'border-rose-500/20',
    text: 'text-rose-300',
    accentBg: 'bg-rose-500/10',
    borderActive: 'border-rose-500/50',
    accentHex: '#FB7185'
  }
};

/* ── Recall Quiz Modal (5 Micro-Challenges) ───────────────────────────────── */

function ChallengeModal({ onClose }: { onClose: () => void }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const challenge = MICRO_CHALLENGES[selectedIdx];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#121622] border border-white/[0.1] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-150">
        <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#151A28]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-white">5 Micro-recall challenges</h3>
              <p className="text-xs text-slate-400">High-yield IISER IAT conceptual test items</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          <div className="flex gap-1.5 flex-wrap">
            {MICRO_CHALLENGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelectedIdx(i)}
                className={`w-9 h-9 min-w-[36px] min-h-[36px] rounded-lg font-mono text-xs font-medium transition-colors ${
                  selectedIdx === i
                    ? 'bg-white text-slate-950 font-bold'
                    : revealed[i]
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-[#181C28] text-slate-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3">
            <span className="text-xs font-mono text-amber-300 uppercase tracking-wider block">
              Question {selectedIdx + 1} of {MICRO_CHALLENGES.length}
            </span>
            <p className="text-base text-white font-medium leading-relaxed">
              {challenge.question}
            </p>

            {!revealed[selectedIdx] ? (
              <button
                onClick={() => setRevealed(prev => ({ ...prev, [selectedIdx]: true }))}
                className="w-full py-2.5 px-4 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[44px] transition-colors"
              >
                <Eye className="w-4 h-4" />
                Reveal answer &amp; derivation
              </button>
            ) : (
              <div className="space-y-3 pt-2 border-t border-white/[0.08] animate-in fade-in duration-150">
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
                  <p className="text-xs uppercase font-mono tracking-wider text-emerald-400 font-medium mb-1">
                    Correct answer
                  </p>
                  <p className="font-semibold text-white text-sm sm:text-base leading-relaxed">{challenge.answer}</p>
                </div>
                <div className="p-3 rounded-lg bg-[#141824] border border-white/[0.08] text-xs sm:text-sm text-slate-200 leading-relaxed space-y-1">
                  <p className="text-xs uppercase font-mono tracking-wider text-slate-400 font-medium">
                    Explanation
                  </p>
                  <p className="text-slate-300">{challenge.explanation}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-3.5 border-t border-white/[0.08] bg-[#151A28] flex justify-between items-center text-xs sm:text-sm">
          <button
            onClick={() => setSelectedIdx(prev => (prev > 0 ? prev - 1 : MICRO_CHALLENGES.length - 1))}
            className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 font-medium min-h-[38px] transition-colors"
          >
            ← Prev
          </button>
          <span className="text-slate-400 font-mono text-xs">
            {selectedIdx + 1} / {MICRO_CHALLENGES.length}
          </span>
          <button
            onClick={() => setSelectedIdx(prev => (prev < MICRO_CHALLENGES.length - 1 ? prev + 1 : 0))}
            className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 font-medium min-h-[38px] transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Desktop Inline Revision Note (For wide screens only) ─────────────────── */

interface ConceptDetailCardProps {
  concept: ConceptSubNode;
  module: ConceptModuleData;
  mode: 'explore' | 'quick' | 'recall';
  onClose: () => void;
  onStudyModule?: () => void;
  isFormulaRevealed: boolean;
  onToggleFormulaReveal: () => void;
  isAnswerRevealed: boolean;
  onToggleAnswerReveal: () => void;
  crossLink?: CrossLinkData;
}

function InlineRevisionNote({
  concept,
  module,
  mode,
  onClose,
  onStudyModule,
  isFormulaRevealed,
  onToggleFormulaReveal,
  isAnswerRevealed,
  onToggleAnswerReveal,
  crossLink
}: ConceptDetailCardProps) {
  const detail = concept.detail;

  return (
    <div className="mt-3.5 p-4 sm:p-5 rounded-xl bg-[#121622] border border-white/[0.08] text-slate-200 space-y-3.5 animate-in fade-in duration-150 shadow-md">
      <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-white text-sm sm:text-base">
            {concept.title}
          </span>
          {detail.isHighYield && (
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-medium border border-amber-500/25">
              High yield
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          title="Close revision note"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-sm text-slate-200 leading-relaxed">
        {detail.keyIdea}
      </p>

      {detail.formula && (
        <div className="py-1">
          {mode === 'recall' && !isFormulaRevealed ? (
            <button
              onClick={onToggleFormulaReveal}
              className="w-full py-2.5 rounded-lg bg-[#0B0D14] hover:bg-[#141824] border border-dashed border-sky-400/40 text-sky-300 text-xs sm:text-sm font-mono font-medium transition-colors flex items-center justify-center gap-2 min-h-[44px]"
            >
              <Eye className="w-4 h-4" />
              Can you recall the formula? Tap to reveal
            </button>
          ) : (
            <div className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/[0.08]">
              <MathExpression latex={detail.formula} />
              {mode === 'recall' && (
                <button
                  onClick={onToggleFormulaReveal}
                  className="mt-1 text-xs text-slate-400 hover:text-sky-300 underline block"
                >
                  Hide formula
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {detail.specialType === 'base_units_table' && <BaseUnitsTable />}
      {detail.specialType === 'sigfig_comparison' && <SigFigComparisonCard />}
      {detail.specialType === 'work_torque' && <WorkTorqueComparisonCard />}
      {detail.specialType === 'equation_comparison' && <EquationCheckingCard />}
      {detail.specialType === 'pendulum' && <SimplePendulumSvg />}
      {detail.specialType === 'scaling_laws' && <ScalingLawsInteractive />}

      {detail.example && (
        <div className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
          <strong className="text-slate-400 font-mono text-xs uppercase mr-1.5">Example:</strong>
          <span>{detail.example}</span>
        </div>
      )}

      {detail.examTrap && (
        <div className="p-3 rounded-lg bg-amber-500/10 border-l-2 border-amber-500/70 text-xs sm:text-[13px] text-amber-100 leading-relaxed flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-amber-300 font-medium">Exam trap: </strong>
            {detail.examTrap}
          </span>
        </div>
      )}

      <div className="pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm">
        <div className="leading-relaxed">
          <span className="text-slate-400 font-medium mr-1.5">Recall:</span>
          <span className="text-slate-200 italic">"{detail.recallQuestion}"</span>
        </div>
        {!isAnswerRevealed ? (
          <button
            onClick={onToggleAnswerReveal}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-xs font-medium hover:bg-emerald-500/25 transition-colors self-stretch sm:self-auto flex items-center justify-center min-h-[38px]"
          >
            Reveal answer
          </button>
        ) : (
          <span className="font-medium text-emerald-300 text-xs sm:text-sm">
            ✓ {detail.recallAnswer}
          </span>
        )}
      </div>

      {crossLink && (
        <div className="pt-1.5 border-t border-white/[0.08] text-xs text-sky-300 flex items-center gap-1.5">
          <Link2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span><strong>Cross-link ({crossLink.relationLabel}):</strong> {crossLink.proposition}</span>
        </div>
      )}

      <div className="pt-2 flex justify-end">
        <button
          onClick={onStudyModule}
          className="text-xs sm:text-sm text-sky-400 hover:text-sky-300 flex items-center gap-1.5 font-medium transition-colors py-1.5 min-h-[36px]"
        >
          Study module in detailed read <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ── DRY Unified Module Card Component (Spacious, Clear Typography) ──────── */

interface ModuleCardProps {
  module: ConceptModuleData;
  isExpanded: boolean;
  onToggle: () => void;
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  selectedChildId: string | null;
  onSelectChild: (id: string | null) => void;
  mode: 'explore' | 'quick' | 'recall';
  isCrossLinked: boolean;
  revealedFormulas: Record<string, boolean>;
  onToggleFormulaReveal: (id: string) => void;
  revealedAnswers: Record<string, boolean>;
  onToggleAnswerReveal: (id: string) => void;
  onStudyModule: (index: number) => void;
  activeCrossLink?: CrossLinkData;
}

function ModuleCard({
  module,
  isExpanded,
  onToggle,
  selectedConceptId,
  onSelectConcept,
  selectedChildId,
  onSelectChild,
  mode,
  isCrossLinked,
  revealedFormulas,
  onToggleFormulaReveal,
  revealedAnswers,
  onToggleAnswerReveal,
  onStudyModule,
  activeCrossLink
}: ModuleCardProps) {
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
  const IconComponent = ICONS[module.iconName] || Ruler;

  return (
    <div
      id={`module-card-${module.id}`}
      className={`p-4 sm:p-5 rounded-2xl bg-[#10131C] border transition-colors duration-150 scroll-mt-24 shadow-sm ${
        isCrossLinked
          ? `${colors.ring} border-sky-500/40 bg-[#141824]`
          : isExpanded
          ? 'border-white/20'
          : 'border-white/[0.08] hover:border-white/15 hover:bg-[#121622]'
      }`}
    >
      {/* Module Header with Generous 56px Tap Target */}
      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
        <div
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer flex-1 min-w-0 select-none active:opacity-80 transition-opacity"
          onClick={onToggle}
        >
          <div
            className={`shrink-0 w-10 h-10 rounded-xl border ${colors.ring} bg-[#141824] flex items-center justify-center font-bold text-xs`}
          >
            <span className="flex flex-col items-center leading-none">
              <IconComponent className="w-4 h-4 mb-0.5" />
              <span className="text-[10px] font-mono font-medium">{String(module.moduleNumber).padStart(2, '0')}</span>
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 flex-wrap">
              <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight leading-snug break-words">
                {module.title}
              </h3>
              <span className="text-[11px] sm:text-xs text-slate-400 font-mono shrink-0">
                ({module.concepts.length} topics)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 leading-snug break-words line-clamp-2 sm:line-clamp-none">
              {module.conceptCue}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStudyModule(module.moduleIndex);
            }}
            className="flex items-center gap-1 text-xs px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/[0.08] transition-colors min-h-[36px] font-medium"
            title="Study in Detailed Read"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="text-[11px] sm:text-xs">Read</span>
          </button>

          <button
            onClick={onToggle}
            className={`p-2 rounded-lg border transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center ${
              isExpanded
                ? 'bg-white/10 text-white border-white/20'
                : 'bg-white/5 text-slate-400 border-white/[0.08] hover:text-white hover:bg-white/10'
            }`}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Learning Tree */}
      {isExpanded && (
        <div className="mt-3.5 pt-3.5 border-t border-white/[0.08] animate-in fade-in duration-150">
          <EducationalConceptTree
            module={module}
            selectedConceptId={selectedConceptId}
            onSelectConcept={(id) => {
              onSelectConcept(id);
              onSelectChild(null);
            }}
            selectedChildId={selectedChildId}
            onSelectChild={onSelectChild}
            mode={mode}
            onStudyModule={onStudyModule}
          />

          {/* Desktop-only: Inline Revision Note */}
          <div className="hidden md:block">
            {!selectedChildId && module.concepts.map((concept) => {
              if (concept.id !== selectedConceptId) return null;
              return (
                <InlineRevisionNote
                  key={concept.id}
                  concept={concept}
                  module={module}
                  mode={mode}
                  onClose={() => {
                    onSelectConcept(null);
                    onSelectChild(null);
                  }}
                  onStudyModule={() => onStudyModule(module.moduleIndex)}
                  isFormulaRevealed={!!revealedFormulas[concept.id]}
                  onToggleFormulaReveal={() => onToggleFormulaReveal(concept.id)}
                  isAnswerRevealed={!!revealedAnswers[concept.id]}
                  onToggleAnswerReveal={() => onToggleAnswerReveal(concept.id)}
                  crossLink={activeCrossLink}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Concept Map Tab Component ──────────────────────────────────────── */

export function ConceptMapTab({ onSelectConcept, onSelectTab }: ConceptMapTabProps) {
  const [mode, setMode] = useState<'explore' | 'quick' | 'recall'>('explore');
  const [viewMode, setViewMode] = useState<'roadmap' | 'canvas'>('roadmap');

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    m1: true,
    m2: false,
    m3: false,
    m4: false,
    m5: false
  });

  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [highlightCrossLinks, setHighlightCrossLinks] = useState(false);
  const [revealedFormulas, setRevealedFormulas] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [showChallengeModal, setShowChallengeModal] = useState(false);

  const toggleModule = useCallback((moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  }, []);


  const handleStudyModule = useCallback(
    (moduleIndex: number) => {
      onSelectConcept?.(moduleIndex);
      onSelectTab?.('read');
    },
    [onSelectConcept, onSelectTab]
  );

  const handleJumpToModule = useCallback((moduleId: string) => {
    setExpandedModules(prev => ({ ...prev, [moduleId]: true }));
    setTimeout(() => {
      const el = document.getElementById(`module-card-${moduleId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }, []);

  const activeCrossLink = useMemo(() => {
    if (!selectedConceptId) return undefined;
    return CROSS_LINKS.find(
      cl => cl.sourceId === selectedConceptId || cl.targetId === selectedConceptId
    );
  }, [selectedConceptId]);

  return (
    <div className="w-full min-h-screen bg-[#0B0D14] text-slate-100 py-3 sm:py-5 px-3 sm:px-6 md:px-8 selection:bg-sky-500/20">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5">

        {/* ── 1. DESKTOP CONTROLS BAR (≥ 640px) ───────────────────────────── */}
        <header className="hidden sm:flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">

            <div className="flex items-center gap-2">
              <div className="flex items-center p-1 rounded-lg bg-[#141824] border border-white/[0.08] text-xs">
                <button
                  onClick={() => setMode('explore')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-colors duration-150 flex items-center gap-1.5 ${
                    mode === 'explore'
                      ? 'bg-[#1E2536] text-white border border-white/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  Explore
                </button>
                <button
                  onClick={() => setMode('quick')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-colors duration-150 flex items-center gap-1.5 ${
                    mode === 'quick'
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Quick revise
                </button>
                <button
                  onClick={() => setMode('recall')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-colors duration-150 flex items-center gap-1.5 ${
                    mode === 'recall'
                      ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                  Recall
                </button>
              </div>

              <div className="flex items-center p-1 rounded-lg bg-[#141824] border border-white/[0.08] text-xs">
                <button
                  onClick={() => setViewMode('roadmap')}
                  className={`px-3 py-1.5 rounded-md transition-colors duration-150 flex items-center gap-1.5 ${
                    viewMode === 'roadmap'
                      ? 'bg-[#1E2536] text-white font-medium border border-white/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Roadmap View"
                >
                  <LayoutList className="w-3.5 h-3.5 text-sky-400" />
                  <span>Roadmap</span>
                </button>
                <button
                  onClick={() => setViewMode('canvas')}
                  className={`px-3 py-1.5 rounded-md transition-colors duration-150 flex items-center gap-1.5 ${
                    viewMode === 'canvas'
                      ? 'bg-[#1E2536] text-white font-medium border border-white/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Full Interactive React Flow Graph Canvas"
                >
                  <Network className="w-3.5 h-3.5 text-sky-400" />
                  <span>Graph</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowChallengeModal(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-slate-300 transition-colors flex items-center gap-1.5"
                  title="5 Recall Challenges"
                >
                  <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
                  <span>Quiz</span>
                </button>

                <button
                  onClick={() => setHighlightCrossLinks(prev => !prev)}
                  className={`px-3 py-1.5 rounded-lg border text-xs transition-colors flex items-center gap-1.5 ${
                    highlightCrossLinks
                      ? 'bg-sky-500/15 border-sky-500/40 text-sky-300 font-medium'
                      : 'bg-[#141824] border-white/[0.08] text-slate-400 hover:text-white'
                  }`}
                  title="Toggle Cross-Concept Connections"
                >
                  <Link2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Links</span>
                </button>

              </div>
            </div>
        </header>

        {/* ── 1. MOBILE STREAMLINED CONTROLS BAR (< 640px) ─────────────────── */}
        <div className="sm:hidden space-y-2 pb-2.5 border-b border-white/[0.08]">
          {/* Row 1: Mode Switcher (Full width on mobile, balanced tap zones) */}
          <div className="grid grid-cols-3 p-1 rounded-xl bg-[#141824] border border-white/[0.08] text-xs gap-1">
            <button
              onClick={() => setMode('explore')}
              className={`py-1.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-1.5 min-h-[38px] ${
                mode === 'explore'
                  ? 'bg-[#1E2536] text-white border border-white/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span>Explore</span>
            </button>
            <button
              onClick={() => setMode('quick')}
              className={`py-1.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-1.5 min-h-[38px] ${
                mode === 'quick'
                  ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Revise</span>
            </button>
            <button
              onClick={() => setMode('recall')}
              className={`py-1.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-1.5 min-h-[38px] ${
                mode === 'recall'
                  ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Test</span>
            </button>
          </div>

          {/* Row 2: Action Tools (View Mode, Quiz, Cross-links) */}
          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <button
              onClick={() => setViewMode(prev => (prev === 'roadmap' ? 'canvas' : 'roadmap'))}
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 text-xs font-medium min-h-[36px] transition-colors ${
                viewMode === 'canvas'
                  ? 'bg-[#1E2536] text-white border-white/20'
                  : 'bg-[#141824] text-slate-300 border-white/[0.08]'
              }`}
            >
              {viewMode === 'canvas' ? <LayoutList className="w-3.5 h-3.5 text-sky-400" /> : <Network className="w-3.5 h-3.5 text-sky-400" />}
              <span>{viewMode === 'canvas' ? 'Roadmap' : 'Graph view'}</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowChallengeModal(true)}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium text-xs flex items-center gap-1.5 min-h-[36px] transition-colors"
                title="5 Recall Challenges"
              >
                <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
                <span>Quiz</span>
              </button>

              <button
                onClick={() => setHighlightCrossLinks(prev => !prev)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors flex items-center gap-1.5 min-h-[36px] ${
                  highlightCrossLinks
                    ? 'bg-sky-500/15 border-sky-500/40 text-sky-300 font-medium'
                    : 'bg-[#141824] border-white/[0.08] text-slate-400 hover:text-white'
                }`}
                title="Toggle Cross-Concept Connections"
              >
                <Link2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Links</span>
              </button>
            </div>
          </div>

          {/* Row 3: Horizontal Module Jump Bar with Clear Active Feedback */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar -mx-2 px-2">
            {CONCEPT_MODULES.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => handleJumpToModule(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 shrink-0 border transition-colors min-h-[36px] ${
                  expandedModules[m.id]
                    ? 'bg-sky-500/15 text-sky-200 border-sky-500/40 font-semibold'
                    : 'bg-[#141824] text-slate-400 border-white/[0.08] hover:text-white'
                }`}
              >
                <span className="text-sky-400 font-semibold text-[11px]">{String(idx + 1).padStart(2, '0')}</span>
                <span className="font-sans text-xs whitespace-nowrap">
                  {m.id === 'm1'
                    ? 'SI Units'
                    : m.id === 'm2'
                    ? 'Sig Figs'
                    : m.id === 'm3'
                    ? 'Dimensions'
                    : m.id === 'm4'
                    ? 'Equations'
                    : 'Analysis'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── 2. VIEW SWITCH: REACT FLOW CANVAS VS ROADMAP ─────────────────── */}
        {viewMode === 'canvas' ? (
          <ChapterFlowCanvas
            selectedConceptId={selectedConceptId}
            onSelectConcept={setSelectedConceptId}
            onSelectTab={onSelectTab}
            onSelectConceptIndex={onSelectConcept}
            mode={mode}
            setMode={setMode}
          />
        ) : (
          <>
            {/* Desktop-only Root Drafting Anchor */}
            <div className="hidden sm:flex flex-col items-center pt-1 pb-1">
              <div className="px-5 py-1.5 rounded-full bg-[#141824] border border-white/[0.08] text-slate-200 text-xs font-medium flex items-center gap-2">
                <Atom className="w-3.5 h-3.5 text-sky-400" />
                <span>Physical quantities</span>
              </div>
            </div>

            {/* Dynamic Mode Helper Banners */}
            {mode === 'quick' && (
              <div className="px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between text-xs sm:text-sm text-amber-200 animate-in fade-in duration-150">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    <strong>Quick revise mode:</strong> High-yield exam concepts and traps are highlighted.
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-300 font-medium hidden sm:inline">8 High yield</span>
              </div>
            )}

            {mode === 'recall' && (
              <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between text-xs sm:text-sm text-emerald-200 animate-in fade-in duration-150">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Active recall mode:</strong> Key formulas and answers are masked. Tap sub-concepts to test your recall.
                  </span>
                </div>
                <span className="text-xs font-mono text-emerald-300 font-medium hidden sm:inline">Self-test</span>
              </div>
            )}

            {/* ── 3. CONTINUOUS CONCEPT MAP (Spacious Rhythm) ───────────────── */}
            <div className="relative space-y-4 sm:space-y-5 pt-1">

              {/* ════════ STREAM A: MEASUREMENT & REPORTING ════════════════════ */}
              <div className="space-y-3 sm:space-y-3.5">
                <div className="hidden sm:flex items-center justify-center px-1">
                  <div className="px-4 py-1.5 rounded-full bg-[#141824] border border-white/[0.08] text-slate-300 text-xs font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                    <span>Stream A: Measurement &amp; reporting (standards &amp; precision)</span>
                  </div>
                </div>

                <div className="sm:hidden flex items-center gap-2 px-1 pt-1 text-xs font-semibold text-slate-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span>Stream A: Measurement &amp; standards</span>
                </div>

                <div className="hidden sm:flex items-center justify-center">
                  <span className="text-[11px] text-slate-400 font-mono bg-[#0B0D14] px-3 py-0.5 rounded-full border border-white/[0.08]">
                    measured using ▾
                  </span>
                </div>

                <ModuleCard
                  module={CONCEPT_MODULES[0]}
                  isExpanded={!!expandedModules[CONCEPT_MODULES[0].id]}
                  onToggle={() => toggleModule(CONCEPT_MODULES[0].id)}
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={setSelectedConceptId}
                  selectedChildId={selectedChildId}
                  onSelectChild={setSelectedChildId}
                  mode={mode}
                  isCrossLinked={highlightCrossLinks}
                  revealedFormulas={revealedFormulas}
                  onToggleFormulaReveal={(id) => setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))}
                  revealedAnswers={revealedAnswers}
                  onToggleAnswerReveal={(id) => setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))}
                  onStudyModule={handleStudyModule}
                  activeCrossLink={activeCrossLink}
                />

                <div className="hidden sm:flex items-center justify-center">
                  <span className="text-[11px] text-slate-400 font-mono bg-[#0B0D14] px-3 py-0.5 rounded-full border border-white/[0.08]">
                    results reported with ▾
                  </span>
                </div>

                <ModuleCard
                  module={CONCEPT_MODULES[1]}
                  isExpanded={!!expandedModules[CONCEPT_MODULES[1].id]}
                  onToggle={() => toggleModule(CONCEPT_MODULES[1].id)}
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={setSelectedConceptId}
                  selectedChildId={selectedChildId}
                  onSelectChild={setSelectedChildId}
                  mode={mode}
                  isCrossLinked={highlightCrossLinks}
                  revealedFormulas={revealedFormulas}
                  onToggleFormulaReveal={(id) => setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))}
                  revealedAnswers={revealedAnswers}
                  onToggleAnswerReveal={(id) => setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))}
                  onStudyModule={handleStudyModule}
                  activeCrossLink={activeCrossLink}
                />
              </div>

              {/* ════════ STREAM B: DIMENSIONAL REASONING ═══════════════════════ */}
              <div className="space-y-3 sm:space-y-3.5 pt-2 sm:pt-4">
                <div className="hidden sm:flex items-center justify-center">
                  <span className="text-[11px] text-slate-400 font-mono bg-[#0B0D14] px-3.5 py-1 rounded-full border border-white/[0.08]">
                    structured &amp; validated by ▾
                  </span>
                </div>

                <div className="hidden sm:flex items-center justify-center px-1">
                  <div className="px-4 py-1.5 rounded-full bg-[#141824] border border-white/[0.08] text-slate-300 text-xs font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                    <span>Stream B: Dimensional reasoning (structure, consistency &amp; scaling)</span>
                  </div>
                </div>

                <div className="sm:hidden flex items-center gap-2 px-1 pt-1 text-xs font-semibold text-slate-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>Stream B: Dimensional reasoning</span>
                </div>

                <ModuleCard
                  module={CONCEPT_MODULES[2]}
                  isExpanded={!!expandedModules[CONCEPT_MODULES[2].id]}
                  onToggle={() => toggleModule(CONCEPT_MODULES[2].id)}
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={setSelectedConceptId}
                  selectedChildId={selectedChildId}
                  onSelectChild={setSelectedChildId}
                  mode={mode}
                  isCrossLinked={highlightCrossLinks}
                  revealedFormulas={revealedFormulas}
                  onToggleFormulaReveal={(id) => setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))}
                  revealedAnswers={revealedAnswers}
                  onToggleAnswerReveal={(id) => setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))}
                  onStudyModule={handleStudyModule}
                  activeCrossLink={activeCrossLink}
                />

                <div className="hidden sm:flex items-center justify-center">
                  <span className="text-[11px] text-slate-400 font-mono bg-[#0B0D14] px-3 py-0.5 rounded-full border border-white/[0.08]">
                    expressed through ▾
                  </span>
                </div>

                <ModuleCard
                  module={CONCEPT_MODULES[3]}
                  isExpanded={!!expandedModules[CONCEPT_MODULES[3].id]}
                  onToggle={() => toggleModule(CONCEPT_MODULES[3].id)}
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={setSelectedConceptId}
                  selectedChildId={selectedChildId}
                  onSelectChild={setSelectedChildId}
                  mode={mode}
                  isCrossLinked={highlightCrossLinks}
                  revealedFormulas={revealedFormulas}
                  onToggleFormulaReveal={(id) => setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))}
                  revealedAnswers={revealedAnswers}
                  onToggleAnswerReveal={(id) => setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))}
                  onStudyModule={handleStudyModule}
                  activeCrossLink={activeCrossLink}
                />

                <div className="hidden sm:flex items-center justify-center">
                  <span className="text-[11px] text-slate-400 font-mono bg-[#0B0D14] px-3 py-0.5 rounded-full border border-white/[0.08]">
                    applied through ▾
                  </span>
                </div>

                <ModuleCard
                  module={CONCEPT_MODULES[4]}
                  isExpanded={!!expandedModules[CONCEPT_MODULES[4].id]}
                  onToggle={() => toggleModule(CONCEPT_MODULES[4].id)}
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={setSelectedConceptId}
                  selectedChildId={selectedChildId}
                  onSelectChild={setSelectedChildId}
                  mode={mode}
                  isCrossLinked={highlightCrossLinks}
                  revealedFormulas={revealedFormulas}
                  onToggleFormulaReveal={(id) => setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))}
                  revealedAnswers={revealedAnswers}
                  onToggleAnswerReveal={(id) => setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))}
                  onStudyModule={handleStudyModule}
                  activeCrossLink={activeCrossLink}
                />
              </div>

            </div>

            {/* ── 4. CROSS-LINKS DRAWER (IF TOGGLED) ──────────────────────────── */}
            {highlightCrossLinks && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#121622] border border-white/[0.08] text-xs sm:text-[13px] space-y-3 animate-in fade-in duration-150">
                <div className="flex items-center justify-between text-slate-200 font-medium text-sm">
                  <span className="flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-sky-400 shrink-0" />
                    Cross-concept scientific connections
                  </span>
                  <button
                    onClick={() => setHighlightCrossLinks(false)}
                    className="text-slate-400 hover:text-white p-1 rounded-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CROSS_LINKS.map((cl) => (
                    <div key={cl.id} className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
                      <p className="font-semibold text-white text-xs sm:text-sm">
                        {cl.sourceLabel} ⟷ {cl.targetLabel}
                      </p>
                      <p className="text-sky-300 text-xs font-mono">{cl.relationLabel}</p>
                      <p className="text-slate-300 text-xs leading-relaxed">{cl.pedagogicalNote}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </>
        )}

        {/* ── 5. COMPACT FOOTER JUMP (Spacious, Roomy Padding) ──────────────── */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#10131C] border border-white/[0.08] flex items-center justify-between gap-3 flex-wrap text-xs sm:text-sm shadow-sm">
          <span className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Ready to read comprehensive textbook notes or solve exam PYQs?
          </span>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => onSelectTab?.('read')}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-white text-slate-950 font-semibold hover:bg-slate-100 transition-colors min-h-[40px] flex items-center justify-center active:scale-95 text-xs sm:text-sm"
            >
              Detailed read tab →
            </button>
            <button
              onClick={() => onSelectTab?.('practice')}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/[0.08] text-white font-medium transition-colors min-h-[40px] flex items-center justify-center active:scale-95 text-xs sm:text-sm"
            >
              Practice PYQs →
            </button>
          </div>
        </div>

      </div>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      {showChallengeModal && <ChallengeModal onClose={() => setShowChallengeModal(false)} />}
    </div>
  );
}

export default ConceptMapTab;
