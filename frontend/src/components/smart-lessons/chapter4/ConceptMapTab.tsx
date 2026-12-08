'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Shield,
  Scale,
  Zap,
  ArrowLeftRight,
  Activity,
  Anchor,
  Sliders,
  RotateCw,
  Compass,
  Eye,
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
  MoveRight,
  Network,
  LayoutList,
  FileText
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
  InertiaGalileoVisual,
  FbdBlockInclineVisual,
  ImpulseForceTimeVisual,
  ActionReactionVisual,
  MomentumConservationVisual,
  ParticleEquilibriumVisual,
  FrictionCurveVisual,
  BankedRoadVisual,
  InteractiveFrictionSimulator,
  InteractiveBankedTurnCalculator
} from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  Shield,
  Scale,
  Zap,
  ArrowLeftRight,
  Activity,
  Anchor,
  Sliders,
  RotateCw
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
    ring: 'border-sky-500/40 text-sky-400',
    badgeBg: 'bg-sky-500/10',
    badgeBorder: 'border-sky-500/20',
    text: 'text-sky-300',
    accentBg: 'bg-sky-500/10',
    borderActive: 'border-sky-500/50',
    accentHex: '#38BDF8'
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
  emerald: {
    ring: 'border-emerald-500/40 text-emerald-400',
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-500/20',
    text: 'text-emerald-300',
    accentBg: 'bg-emerald-500/10',
    borderActive: 'border-emerald-500/50',
    accentHex: '#34D399'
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
              <p className="text-xs text-slate-400">High-yield IISER IAT conceptual test items for Laws of Motion</p>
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
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-white/[0.08]'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 font-semibold">{challenge.topic}</span>
              <span className="text-slate-400">{challenge.conceptRef}</span>
            </div>

            <h4 className="font-semibold text-white text-sm sm:text-base leading-snug">
              {challenge.title}
            </h4>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              {challenge.prompt}
            </p>

            <div className="p-3 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs text-sky-200">
              <strong className="text-sky-300 font-mono">Hint: </strong> {challenge.hint}
            </div>

            {!revealed[challenge.id] ? (
              <button
                onClick={() => setRevealed(prev => ({ ...prev, [challenge.id]: true }))}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[44px] transition-colors"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                Reveal Exam Solution & Rationale
              </button>
            ) : (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-100 text-xs sm:text-sm space-y-1.5 animate-in fade-in duration-150">
                <div className="font-semibold text-emerald-300 flex items-center gap-1.5 font-mono text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  IISER IAT Solution
                </div>
                <p className="leading-relaxed">{challenge.solution}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Formula Sheet Modal (18 High-Yield Formulas) ─────────────────────────── */
function FormulaSheetModal({ onClose }: { onClose: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Fundamental Laws', 'Momentum & Impulse', 'Equilibrium & FBD', 'Friction & Contact', 'Circular Dynamics'];

  const filteredFormulas = useMemo(() => {
    if (selectedCategory === 'All') return FORMULA_SNAPSHOT;
    return FORMULA_SNAPSHOT.filter(f => f.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#121622] border border-white/[0.1] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-150">
        <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#151A28]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
              <FileText className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-white">Laws of Motion Formula Sheet</h3>
              <p className="text-xs text-slate-400">18 Master Formulas for Newton's Laws, Momentum, Friction & Circular Dynamics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2.5 border-b border-white/[0.08] bg-[#0E121E] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors min-h-[32px] ${
                selectedCategory === cat
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formulas Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredFormulas.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#0E121E] border border-white/[0.08] hover:border-white/20 transition-colors space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-white tracking-tight">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10 shrink-0">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 my-1.5 text-center">
                    <MathExpression latex={item.formulaLatex} />
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 space-y-0.5 font-mono pt-1 border-t border-white/5">
                  <div>
                    <strong className="text-amber-400/90 font-medium">Condition: </strong>
                    <span>{item.condition}</span>
                  </div>
                  <div className="text-slate-400/90 leading-tight">
                    {item.notes}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Inline Desktop Revision Note Drawer ──────────────────────────────────── */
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
}: {
  concept: ConceptSubNode;
  module: ConceptModuleData;
  mode: 'explore' | 'quick' | 'recall';
  onClose: () => void;
  onStudyModule: () => void;
  isFormulaRevealed: boolean;
  onToggleFormulaReveal: () => void;
  isAnswerRevealed: boolean;
  onToggleAnswerReveal: () => void;
  crossLink?: CrossConceptLink;
}) {
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
  const isRecall = mode === 'recall';
  const showFormula = !isRecall || isFormulaRevealed;

  return (
    <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#121622] border border-white/20 shadow-xl space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-mono font-bold px-2 py-0.5 rounded border uppercase"
              style={{
                color: colors.accentHex,
                backgroundColor: colors.accentBg,
                borderColor: `${colors.accentHex}40`
              }}
            >
              {module.shortTitle} · Subtopic {concept.code}
            </span>
            {concept.detail.isHighYield && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                High Yield
              </span>
            )}
          </div>
          <h4 className="text-base sm:text-lg font-semibold text-white">
            {concept.title}
          </h4>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3.5 text-xs sm:text-[13px]">
        {/* Core physical idea */}
        <div>
          <p className="text-slate-200 leading-relaxed font-sans">
            {concept.detail.keyIdea}
          </p>
        </div>

        {/* Special Visual Diagrams */}
        {concept.detail.specialType === 'inertia_galileo' && <InertiaGalileoVisual />}
        {concept.detail.specialType === 'fbd_incline' && <FbdBlockInclineVisual />}
        {concept.detail.specialType === 'impulse_graph' && <ImpulseForceTimeVisual />}
        {concept.detail.specialType === 'action_reaction' && <ActionReactionVisual />}
        {concept.detail.specialType === 'momentum_recoil' && <MomentumConservationVisual />}
        {concept.detail.specialType === 'particle_equilibrium' && <ParticleEquilibriumVisual />}
        {concept.detail.specialType === 'friction_curve' && <FrictionCurveVisual />}
        {concept.detail.specialType === 'banked_road' && <BankedRoadVisual />}
        {concept.detail.specialType === 'interactive_friction' && <InteractiveFrictionSimulator />}
        {concept.detail.specialType === 'interactive_banked' && <InteractiveBankedTurnCalculator />}

        {/* Formula container */}
        {concept.detail.formula && (
          <div className="p-3 rounded-xl bg-[#0E121E] border border-white/5 space-y-1">
            {concept.detail.formulaLabel && (
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                {concept.detail.formulaLabel}
              </span>
            )}
            {showFormula ? (
              <MathExpression latex={concept.detail.formula} />
            ) : (
              <button
                onClick={onToggleFormulaReveal}
                className="w-full py-2 px-3 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/25 text-sky-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
              >
                <Eye className="w-3.5 h-3.5" />
                Reveal Formula
              </button>
            )}
          </div>
        )}

        {/* Exam trap */}
        {concept.detail.examTrap && (
          <div className="p-3 rounded-xl bg-amber-500/10 border-l-2 border-amber-500 text-amber-200 text-xs sm:text-[13px] leading-relaxed flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300 font-medium">Exam Trap: </strong>
              {concept.detail.examTrap}
            </span>
          </div>
        )}

        {/* Recall prompt */}
        <div className="p-3.5 rounded-xl bg-[#141824] border border-white/[0.08] space-y-2">
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-white font-medium">Recall prompt: </strong>
            <span>"{concept.detail.recallQuestion}"</span>
          </p>
          {!isAnswerRevealed ? (
            <button
              onClick={onToggleAnswerReveal}
              className="w-full py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-medium text-xs flex items-center justify-center gap-1.5 min-h-[38px] transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              Tap to reveal answer
            </button>
          ) : (
            <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 font-medium text-xs leading-relaxed animate-in fade-in duration-150">
              ✓ {concept.detail.recallAnswer}
            </div>
          )}
        </div>

        {/* Cross link badge */}
        {crossLink && (
          <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs text-sky-200 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Cross-Concept Link: <strong>{crossLink.label}</strong></span>
            </span>
            <span className="text-[11px] text-sky-300/80 font-mono">
              {crossLink.significance}
            </span>
          </div>
        )}

        {/* Detailed read navigation */}
        <div className="pt-2 flex items-center justify-between border-t border-white/[0.08]">
          <span className="text-xs text-slate-400 font-mono">
            Focus: {concept.shortCue}
          </span>
          <button
            onClick={onStudyModule}
            className="text-xs sm:text-sm text-sky-400 hover:text-sky-300 flex items-center gap-1.5 font-medium transition-colors min-h-[36px]"
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            Study module in detailed read <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Module Container Card ────────────────────────────────────────────────── */
function ModuleCard({
  module,
  isExpanded,
  onToggle,
  selectedConceptId,
  onSelectConcept,
  selectedChildId,
  onSelectChild,
  mode,
  onStudyModule,
  isCrossLinked,
  activeCrossLink,
  revealedFormulas,
  onToggleFormulaReveal,
  revealedAnswers,
  onToggleAnswerReveal
}: {
  module: ConceptModuleData;
  isExpanded: boolean;
  onToggle: () => void;
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  selectedChildId: string | null;
  onSelectChild: (id: string | null) => void;
  mode: 'explore' | 'quick' | 'recall';
  onStudyModule: (index: number) => void;
  isCrossLinked: boolean;
  activeCrossLink?: CrossConceptLink;
  revealedFormulas: Record<string, boolean>;
  onToggleFormulaReveal: (conceptId: string) => void;
  revealedAnswers: Record<string, boolean>;
  onToggleAnswerReveal: (conceptId: string) => void;
}) {
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
  const IconComponent = MODULE_ICONS[module.iconName] || Shield;

  return (
    <div
      id={`module-card-${module.id}`}
      className={`p-3.5 sm:p-5 rounded-2xl bg-[#10131C] border transition-colors duration-150 scroll-mt-24 shadow-sm ${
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
              <span className="text-[10px] font-mono font-medium">0{module.moduleNumber}</span>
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

  // Default expand first 2 modules (M1 and M2)
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    m1: true,
    m2: true,
    m3: false,
    m4: false,
    m5: false,
    m6: false,
    m7: false,
    m8: false
  });

  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [highlightCrossLinks, setHighlightCrossLinks] = useState(false);
  const [revealedFormulas, setRevealedFormulas] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showFormulaSheet, setShowFormulaSheet] = useState(false);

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
    <div className="w-full space-y-4 pb-12 animate-in fade-in duration-150">
      {/* ── TOP CONTROLS BAR (Desktop: ≥ 640px) ───────────────────────────── */}
      <div className="p-3 sm:p-4 rounded-2xl bg-[#0B0D14] border border-white/[0.08] shadow-sm space-y-3">
        <header className="hidden sm:flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141824] border border-white/[0.08] text-xs">
            <button
              onClick={() => setMode('explore')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 min-h-[34px] ${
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
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 min-h-[34px] ${
                mode === 'quick'
                  ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Quick revise</span>
            </button>
            <button
              onClick={() => setMode('recall')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 min-h-[34px] ${
                mode === 'recall'
                  ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Active recall</span>
            </button>
          </div>

          {/* Action Tools Cluster */}
          <div className="flex items-center gap-1.5">
            {/* View Switcher: Roadmap vs Graph */}
            <div className="flex items-center p-0.5 rounded-xl bg-[#141824] border border-white/[0.08] text-xs">
              <button
                onClick={() => setViewMode('roadmap')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 min-h-[34px] ${
                  viewMode === 'roadmap'
                    ? 'bg-[#1E2536] text-white font-medium border border-white/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5 text-sky-400" />
                <span>Roadmap</span>
              </button>
              <button
                onClick={() => setViewMode('canvas')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 min-h-[34px] ${
                  viewMode === 'canvas'
                    ? 'bg-[#1E2536] text-white font-medium border border-white/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Network className="w-3.5 h-3.5 text-sky-400" />
                <span>Graph view</span>
              </button>
            </div>

            <button
              onClick={() => setShowFormulaSheet(true)}
              className="px-3 py-1.5 rounded-lg bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-slate-300 transition-colors flex items-center gap-1.5 min-h-[34px]"
              title="Laws of Motion Formula Sheet"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Formulas</span>
            </button>

            <button
              onClick={() => setShowChallengeModal(true)}
              className="px-3 py-1.5 rounded-lg bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-slate-300 transition-colors flex items-center gap-1.5 min-h-[34px]"
              title="5 Recall Challenges"
            >
              <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
              <span>Quiz</span>
            </button>

            <button
              onClick={() => setHighlightCrossLinks(prev => !prev)}
              className={`px-3 py-1.5 rounded-lg border text-xs transition-colors flex items-center gap-1.5 min-h-[34px] ${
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
        </header>

        {/* ── MOBILE STREAMLINED CONTROLS BAR (< 640px) ─────────────────── */}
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

          {/* Row 2: Action Tools (View Mode, Formulas, Quiz, Cross-links) */}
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
                onClick={() => setShowFormulaSheet(true)}
                className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/[0.08] text-slate-300 font-medium text-xs flex items-center gap-1 min-h-[36px] transition-colors"
                title="Formula Sheet"
              >
                <FileText className="w-3.5 h-3.5 text-sky-400" />
                <span>Formulas</span>
              </button>

              <button
                onClick={() => setShowChallengeModal(true)}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium text-xs flex items-center gap-1 min-h-[36px] transition-colors"
                title="5 Challenges"
              >
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>Quiz</span>
              </button>

              <button
                onClick={() => setHighlightCrossLinks(prev => !prev)}
                className={`p-2 rounded-lg border transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center ${
                  highlightCrossLinks
                    ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                    : 'bg-[#141824] border-white/[0.08] text-slate-400'
                }`}
                title="Toggle Links"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Horizontal Module Jump Bar (All 8 Modules) ──────────────────── */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 text-xs">
          <span className="text-[11px] font-mono text-slate-400 shrink-0 mr-1 hidden sm:inline">
            Modules:
          </span>
          {CONCEPT_MODULES.map((m) => {
            const isExp = !!expandedModules[m.id];
            const colors = COLOR_MAP[m.color] || COLOR_MAP.cyan;
            return (
              <button
                key={m.id}
                onClick={() => handleJumpToModule(m.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 min-h-[30px] ${
                  isExp
                    ? `${colors.badgeBg} ${colors.text} border ${colors.badgeBorder} font-semibold`
                    : 'bg-[#141824] text-slate-400 hover:text-white border border-white/[0.08]'
                }`}
              >
                <span>0{m.moduleNumber}</span>
                <span>{m.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Active Cross Link Banner ───────────────────────────────────────── */}
      {highlightCrossLinks && (
        <div className="p-3 sm:p-4 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-200 text-xs sm:text-[13px] flex items-center justify-between gap-3 animate-in fade-in duration-150">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-sky-400 shrink-0" />
            <span>
              <strong>Cross-Concept Highlighting Active: </strong>
              Showing connections between inertia, momentum rate, third-law interaction pairs, friction thresholds, and circular dynamics.
            </span>
          </div>
          <button
            onClick={() => setHighlightCrossLinks(false)}
            className="text-sky-300 hover:text-white shrink-0 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── MAIN VIEW: ROADMAP OR CANVAS ───────────────────────────────────── */}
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
        <div className="space-y-4">
          {CONCEPT_MODULES.map((mod) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              isExpanded={!!expandedModules[mod.id]}
              onToggle={() => toggleModule(mod.id)}
              selectedConceptId={selectedConceptId}
              onSelectConcept={setSelectedConceptId}
              selectedChildId={selectedChildId}
              onSelectChild={setSelectedChildId}
              mode={mode}
              onStudyModule={handleStudyModule}
              isCrossLinked={
                highlightCrossLinks &&
                CROSS_LINKS.some(
                  cl =>
                    (cl.sourceModuleId === mod.id && cl.targetId === selectedConceptId) ||
                    (cl.targetModuleId === mod.id && cl.sourceId === selectedConceptId)
                )
              }
              activeCrossLink={activeCrossLink}
              revealedFormulas={revealedFormulas}
              onToggleFormulaReveal={(id) =>
                setRevealedFormulas(prev => ({ ...prev, [id]: !prev[id] }))
              }
              revealedAnswers={revealedAnswers}
              onToggleAnswerReveal={(id) =>
                setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))
              }
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {showChallengeModal && (
        <ChallengeModal onClose={() => setShowChallengeModal(false)} />
      )}
      {showFormulaSheet && (
        <FormulaSheetModal onClose={() => setShowFormulaSheet(false)} />
      )}
    </div>
  );
}
