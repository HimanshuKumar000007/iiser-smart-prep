'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Target,
  Activity,
  ArrowRight,
  Compass,
  RotateCw,
  Zap,
  Scale,
  Layers,
  Gauge,
  Flame,
  Shield,
  Eye,
  HelpCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Link2,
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
  CentreOfMassVisual,
  MotionOfComExplosionVisual,
  VectorProductRightHandVisual,
  TorqueLeverArmVisual,
  RigidBodyEquilibriumLadderVisual,
  MomentOfInertiaTheoremsVisual,
  AngularMomentumConservationVisual,
  InteractiveTorqueMomentArmSimulator,
  InteractiveAngularMomentumConservationSimulator
} from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  Target,
  Activity,
  ArrowRight,
  Compass,
  RotateCw,
  Zap,
  Scale,
  Layers,
  Gauge,
  Flame,
  Shield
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
              <h3 className="font-semibold text-base sm:text-lg text-white">5 Micro-Recall Challenges</h3>
              <p className="text-xs text-slate-400">High-yield IISER IAT test items for Rotational Motion</p>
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
                Reveal Exam Solution &amp; Rationale
              </button>
            ) : (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Exam Solution &amp; Steps:</span>
                </div>
                <p className="text-emerald-100 leading-relaxed whitespace-pre-line">
                  {challenge.solution}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-white/[0.08] bg-[#151A28] flex justify-between items-center text-xs">
          <span className="text-slate-400">
            Challenge {selectedIdx + 1} of {MICRO_CHALLENGES.length}
          </span>
          <button
            onClick={() => setSelectedIdx((prev) => (prev + 1) % MICRO_CHALLENGES.length)}
            className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
          >
            <span>Next Question</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Formula Sheet Modal (20 High-Yield Master Formulas) ──────────────────── */
function FormulaSheetModal({ onClose }: { onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set(FORMULA_SNAPSHOT.map((f) => f.category));
    return ['all', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return FORMULA_SNAPSHOT;
    return FORMULA_SNAPSHOT.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#121622] border border-white/[0.1] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-150">
        <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#151A28]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
              <FileText className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-white">Rotational Motion Formula Sheet</h3>
              <p className="text-xs text-slate-400">20 Master Equations aligned with IISER IAT / NCERT Class 11</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-white/[0.08] flex gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/[0.08]'
              }`}
            >
              {cat === 'all' ? 'All Formulas (20)' : cat}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-2 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-xs sm:text-sm text-white">{item.name}</h4>
                <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5 border border-white/[0.06]">
                  {item.category}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] overflow-x-auto no-scrollbar">
                <MathExpression expr={item.formulaLatex} className="text-sky-300 text-xs sm:text-sm text-center" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <div>
                  <span className="text-slate-400 font-mono block text-[10px] uppercase">Condition / Scope:</span>
                  <span className="text-slate-200">{item.condition}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-mono block text-[10px] uppercase">Exam Notes:</span>
                  <span className="text-slate-300">{item.notes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main ConceptMapTab Component ─────────────────────────────────────────── */

export function ConceptMapTab({ onSelectConcept, onSelectTab }: ConceptMapTabProps) {
  const [mode, setMode] = useState<'explore' | 'quick' | 'recall'>('explore');
  const [viewMode, setViewMode] = useState<'roadmap' | 'canvas'>('roadmap');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    m1: true,
    m2: true,
    m3: false,
    m4: false,
    m5: false,
    m6: false,
    m7: false,
    m8: false,
    m9: false,
    m10: false,
    m11: false
  });
  const [highlightCrossLinks, setHighlightCrossLinks] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showFormulaSheet, setShowFormulaSheet] = useState(false);

  const toggleModule = useCallback((modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  }, []);

  const handleStudyModule = useCallback(
    (moduleIndex: number) => {
      onSelectConcept?.(moduleIndex);
      onSelectTab?.('read');
    },
    [onSelectConcept, onSelectTab]
  );

  return (
    <div className="w-full space-y-4 font-heading pb-12">
      {/* ── CLEAN STREAMLINED CONTROLS BAR (No Duplicate Title) ─────────────── */}
      <div className="p-3 sm:p-4 rounded-2xl bg-[#10131C] border border-white/[0.08] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Mode Switcher (Explore / Revise / Recall) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141824] border border-white/[0.08] text-xs">
          <button
            onClick={() => setMode('explore')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 ${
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
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 ${
              mode === 'quick'
                ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Quick Revise</span>
          </button>
          <button
            onClick={() => setMode('recall')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 ${
              mode === 'recall'
                ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Recall</span>
          </button>
        </div>

        {/* Right: View Toggles & Tools */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
          <div className="flex items-center p-1 rounded-xl bg-[#141824] border border-white/[0.08] text-xs">
            <button
              onClick={() => setViewMode('roadmap')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 ${
                viewMode === 'roadmap'
                  ? 'bg-[#1E2536] text-white border border-white/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5 text-sky-400" />
              <span>Roadmap</span>
            </button>
            <button
              onClick={() => setViewMode('canvas')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 ${
                viewMode === 'canvas'
                  ? 'bg-[#1E2536] text-white border border-white/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5 text-sky-400" />
              <span>Graph View</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowChallengeModal(true)}
              className="px-3 py-1.5 rounded-xl bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-amber-300 font-medium transition-colors flex items-center gap-1.5"
              title="5 Micro-Recall Challenges"
            >
              <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
              <span>Quiz</span>
            </button>

            <button
              onClick={() => setShowFormulaSheet(true)}
              className="px-3 py-1.5 rounded-xl bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-sky-300 font-medium transition-colors flex items-center gap-1.5"
              title="20 Master Formulas"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Formulas</span>
            </button>

            <button
              onClick={() => setHighlightCrossLinks((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs transition-colors flex items-center gap-1.5 ${
                highlightCrossLinks
                  ? 'bg-sky-500/20 border-sky-500/40 text-sky-300 font-medium'
                  : 'bg-[#141824] border-white/[0.08] text-slate-400 hover:text-white'
              }`}
              title="Toggle Cross-Concept Connections"
            >
              <Link2 className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden xs:inline">Links</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Module Jump Bar (11 Modules) ────────────────────────────────────── */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <span className="text-[10px] font-mono uppercase text-slate-400 shrink-0 mr-1 hidden sm:inline">
          Modules:
        </span>
        {CONCEPT_MODULES.map((m) => {
          const colors = COLOR_MAP[m.color] || COLOR_MAP.cyan;
          const isExpanded = expandedModules[m.id];
          return (
            <button
              key={m.id}
              onClick={() => {
                setExpandedModules((prev) => ({ ...prev, [m.id]: true }));
                const el = document.getElementById(`module-card-${m.id}`);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-colors shrink-0 flex items-center gap-1.5 ${
                isExpanded
                  ? 'bg-[#182030] text-white border border-white/20'
                  : 'bg-[#10131C] text-slate-400 hover:text-white border border-white/[0.08]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accentHex }} />
              <span>{m.moduleNumber < 10 ? `0${m.moduleNumber}` : m.moduleNumber}</span>
              <span className="hidden md:inline font-sans text-[11px] text-slate-300">
                {m.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Main View Content ───────────────────────────────────────────────── */}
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
          {CONCEPT_MODULES.map((module) => {
            const isExpanded = expandedModules[module.id];
            const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
            const IconComponent = MODULE_ICONS[module.iconName] || RotateCw;

            return (
              <div
                key={module.id}
                id={`module-card-${module.id}`}
                className={`p-4 sm:p-5 rounded-2xl bg-[#10131C] border transition-colors duration-150 scroll-mt-24 shadow-sm ${
                  isExpanded ? 'border-white/20' : 'border-white/[0.08] hover:border-white/15'
                }`}
              >
                {/* Module Header Bar (52px Touch Target) */}
                <div
                  onClick={() => toggleModule(module.id)}
                  className="flex items-center justify-between gap-3 cursor-pointer select-none active:opacity-80 transition-opacity"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={`shrink-0 w-10 h-10 rounded-xl border ${colors.ring} bg-[#141824] flex items-center justify-center font-bold text-xs`}
                    >
                      <span className="flex flex-col items-center leading-none">
                        <IconComponent className="w-4 h-4 mb-0.5" />
                        <span className="text-[10px] font-mono font-medium">
                          {module.moduleNumber < 10 ? `0${module.moduleNumber}` : module.moduleNumber}
                        </span>
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight leading-snug truncate">
                          {module.title}
                        </h3>
                        <span className="text-[11px] sm:text-xs text-slate-400 font-mono shrink-0">
                          ({module.concepts.length} subtopics)
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 leading-snug line-clamp-1">
                        {module.conceptCue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStudyModule(module.moduleIndex);
                      }}
                      className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-medium transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Module</span>
                    </button>

                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Module Content Body */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-white/[0.08]">
                    <EducationalConceptTree
                      module={module}
                      selectedConceptId={selectedConceptId}
                      onSelectConcept={setSelectedConceptId}
                      selectedChildId={selectedChildId}
                      onSelectChild={setSelectedChildId}
                      mode={mode}
                      onStudyModule={handleStudyModule}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showChallengeModal && <ChallengeModal onClose={() => setShowChallengeModal(false)} />}
      {showFormulaSheet && <FormulaSheetModal onClose={() => setShowFormulaSheet(false)} />}
    </div>
  );
}
