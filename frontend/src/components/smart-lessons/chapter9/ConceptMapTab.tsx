'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Gauge,
  Wind,
  Activity,
  Layers,
  Droplets,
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
  Network,
  FileText,
  Eye,
  ArrowRight,
  Zap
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
  HydraulicPressPascalVisual,
  StreamlineContinuityVenturiVisual,
  TorricelliEffluxProjectileVisual,
  ViscousLaminarStokesTerminalVisual,
  SurfaceTensionLaplaceCapillarityVisual,
  InteractiveVenturiEffluxSimulator,
  InteractiveTerminalVelocitySimulator
} from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  Gauge,
  Wind,
  Activity,
  Layers,
  Droplets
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
  violet: {
    ring: 'border-violet-500/40 text-violet-400',
    badgeBg: 'bg-violet-500/10',
    badgeBorder: 'border-violet-500/20',
    text: 'text-violet-300',
    accentBg: 'bg-violet-500/10',
    borderActive: 'border-violet-500/50',
    accentHex: '#8B5CF6'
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

/* ── Recall Quiz Modal (5 Micro-Challenges) ───────────────────────────────── */
function ChallengeModal({ onClose }: { onClose: () => void }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const challenge = MICRO_CHALLENGES[selectedIdx];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-heading">
      <div className="bg-[#121622] border border-white/[0.1] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-150">
        <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#151A28]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-white">5 Micro-Recall Challenges</h3>
              <p className="text-xs text-slate-400 font-sans">High-yield IISER IAT test items for Mechanical Properties of Fluids</p>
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
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {MICRO_CHALLENGES.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setSelectedIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono shrink-0 transition-colors ${
                  selectedIdx === i
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                    : 'bg-[#182030] text-slate-400 hover:text-white border border-white/[0.06]'
                }`}
              >
                Q{i + 1}: {c.topic}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Challenge #{challenge.id}</span>
              <span className="text-cyan-400">{challenge.conceptRef}</span>
            </div>
            <h4 className="font-bold text-sm sm:text-base text-white">
              {challenge.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
              {challenge.prompt}
            </p>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200 font-sans">
              <strong className="text-cyan-300 font-mono">Hint: </strong>
              {challenge.hint}
            </div>

            {!revealed[challenge.id] ? (
              <button
                onClick={() => setRevealed(prev => ({ ...prev, [challenge.id]: true }))}
                className="w-full py-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center justify-center gap-2 transition-colors min-h-[44px]"
              >
                <Eye className="w-4 h-4" />
                <span>Reveal Detailed Solution</span>
              </button>
            ) : (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 space-y-1.5 animate-in fade-in duration-150 font-sans">
                <div className="flex items-center gap-1.5 text-emerald-300 font-bold font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Solution:</span>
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

/* ── Formula Sheet Modal (16 Master Formulas) ─────────────────────────────── */
function FormulaSheetModal({ onClose }: { onClose: () => void }) {
  const [filterCat, setFilterCat] = useState<string>('all');

  const categories = [
    'all',
    'Fluid Statics & Pressure',
    'Continuity & Bernoulli',
    'Viscosity & Stokes Drag',
    'Surface Tension & Capillarity'
  ];

  const filtered = useMemo(() => {
    if (filterCat === 'all') return FORMULA_SNAPSHOT;
    return FORMULA_SNAPSHOT.filter(f => f.category === filterCat);
  }, [filterCat]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-heading">
      <div className="bg-[#121622] border border-white/[0.1] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-150">
        <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#151A28]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
              <FileText className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-white">Fluids Master Formulas</h3>
              <p className="text-xs text-slate-400 font-sans">16 Core equations with validity boundaries &amp; exam insights</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="p-3 border-b border-white/[0.06] bg-[#0E111A] flex gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono shrink-0 transition-colors ${
                filterCat === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'bg-[#141824] text-slate-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              {cat === 'all' ? 'All Formulas (16)' : cat}
            </button>
          ))}
        </div>

        {/* Formula Cards */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 font-heading">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-2 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">{item.name}</span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  {item.category}
                </span>
              </div>

              <div className="py-1 overflow-x-auto no-scrollbar">
                <MathExpression expr={item.formulaLatex} className="text-xs sm:text-sm text-cyan-300" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1 font-sans">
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
    m5: false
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
            <Gauge className="w-3.5 h-3.5 text-cyan-400" />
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
              <LayoutList className="w-3.5 h-3.5 text-cyan-400" />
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
              <Network className="w-3.5 h-3.5 text-cyan-400" />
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
              className="px-3 py-1.5 rounded-xl bg-[#141824] hover:bg-white/10 border border-white/[0.08] text-xs text-cyan-300 font-medium transition-colors flex items-center gap-1.5"
              title="16 Master Formulas"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Formulas</span>
            </button>

            <button
              onClick={() => setHighlightCrossLinks((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs transition-colors flex items-center gap-1.5 ${
                highlightCrossLinks
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 font-medium'
                  : 'bg-[#141824] border-white/[0.08] text-slate-400 hover:text-white'
              }`}
              title="Toggle Cross-Concept Connections"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Links</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── MODULE QUICK JUMP BAR (01 to 05) ─────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider shrink-0 pl-1">
          Jump:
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
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs shrink-0 transition-colors border ${
                isExpanded
                  ? 'bg-[#182030] text-white border-white/20'
                  : 'bg-[#10131C] text-slate-400 hover:text-slate-200 border-white/[0.06]'
              }`}
            >
              <span className="text-slate-400 mr-1">{m.moduleNumber.toString().padStart(2, '0')}.</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* ── MAIN VIEW CONTENT: ROADMAP OR CANVAS ────────────────────────────── */}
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
        /* ── ROADMAP VIEW: ACCORDION OF MODULES WITH DETAILED TREES ─────────── */
        <div className="space-y-4">
          {CONCEPT_MODULES.map((module) => {
            const IconComp = MODULE_ICONS[module.iconName] || Gauge;
            const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
            const isExpanded = !!expandedModules[module.id];

            return (
              <div
                id={`module-card-${module.id}`}
                key={module.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'bg-[#0E111A] border-white/15 shadow-lg'
                    : 'bg-[#0B0D14] border-white/[0.08] hover:border-white/12'
                }`}
              >
                {/* Module Header Bar */}
                <div
                  onClick={() => toggleModule(module.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none active:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${colors.badgeBg} ${colors.badgeBorder}`}
                      style={{ color: colors.accentHex }}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                          Module {module.moduleNumber.toString().padStart(2, '0')}
                        </span>
                        <span className="text-white/30 text-xs hidden sm:inline">•</span>
                        <span className="text-xs text-slate-400 hidden sm:inline">
                          {module.concepts.length} Subtopics
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug truncate">
                        {module.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5 hidden xs:block truncate font-sans">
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
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-medium transition-colors hidden sm:flex items-center gap-1.5"
                    >
                      <span>Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="p-1 text-slate-400">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Module Body: EducationalConceptTree */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 pt-0 border-t border-white/[0.06] animate-in fade-in duration-200">
                    <EducationalConceptTree
                      module={module}
                      selectedConceptId={selectedConceptId}
                      onSelectConcept={setSelectedConceptId}
                      selectedChildId={selectedChildId}
                      onSelectChild={setSelectedChildId}
                      mode={mode}
                      onStudyModule={handleStudyModule}
                    />

                    {/* Module Outgoing Proposition Connector */}
                    {module.outgoingProposition && (
                      <div className="mt-5 p-3 rounded-xl bg-[#141824] border border-cyan-500/20 flex items-center justify-between text-xs text-cyan-200 gap-3 font-heading">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-cyan-400 uppercase text-[10px] font-bold">
                            Transition:
                          </span>
                          <span>{module.outgoingProposition.label}</span>
                          <span className="text-slate-400 hidden md:inline font-sans">
                            — {module.outgoingProposition.description}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const target = module.outgoingProposition?.targetModuleId;
                            if (target) {
                              setExpandedModules((prev) => ({ ...prev, [target]: true }));
                              const el = document.getElementById(`module-card-${target}`);
                              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className="px-2 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-mono text-[10px] transition-colors shrink-0"
                        >
                          Next Module →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── CROSS-CONCEPT SCIENTIFIC BRIDGES SECTION ───────────────────────── */}
      {highlightCrossLinks && (
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10131C] border border-cyan-500/30 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-sm sm:text-base text-white">
                Cross-Concept Physical Bridges (6 High-Yield Links)
              </h3>
            </div>
            <button
              onClick={() => setHighlightCrossLinks(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 font-sans">
            Deep interconnections between hydrostatic pressure balances, streamline continuity, Bernoulli conservation, viscous drag, and interfacial surface energy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {CROSS_LINKS.map((lnk) => (
              <div
                key={lnk.id}
                className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-300">{lnk.label}</span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {lnk.sourceModuleId} ↔ {lnk.targetModuleId}
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-medium font-sans">
                  {lnk.relationship}
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  {lnk.significance}
                </p>
              </div>
            ))}
          </div>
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
