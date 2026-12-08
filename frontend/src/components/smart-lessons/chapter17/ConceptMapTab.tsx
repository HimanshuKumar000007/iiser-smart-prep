'use client';

import { useState, useMemo, useCallback } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Zap,
  Activity,
  Scale,
  Gauge,
  Sliders,
  Layers,
  Thermometer,
  Flame,
  BatteryCharging,
  Network,
  GitBranch,
  Cpu,
  LayoutList,
  FileText,
  HelpCircle,
  BookOpen,
  X,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Link2,
  ArrowRight,
  Sparkles,
  Workflow
} from 'lucide-react';

import { EducationalConceptTree } from './EducationalConceptTree';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';

import {
  CONCEPT_MODULES,
  CROSS_CONCEPT_LINKS,
  MICRO_CHALLENGES,
  MASTER_FORMULAS,
  type ConceptModuleData,
  type CrossConceptLink
} from './ConceptMapData';

import { MathExpression } from './ConceptMapVisuals';

export interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: string) => void;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  Zap,
  Activity,
  Scale,
  Gauge,
  Sliders,
  Layers,
  Thermometer,
  Flame,
  BatteryCharging,
  Network,
  GitBranch,
  Cpu,
  Sparkles,
  Workflow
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
  amber: {
    ring: 'border-amber-500/40 text-amber-400',
    badgeBg: 'bg-amber-500/10',
    badgeBorder: 'border-amber-500/20',
    text: 'text-amber-300',
    accentBg: 'bg-amber-500/10',
    borderActive: 'border-amber-500/50',
    accentHex: '#F59E0B'
  },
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

/* ── Cross-Concept Bridge Card Component ──────────────────────────────────── */
function CrossConceptCard({ bridge }: { bridge: CrossConceptLink }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded((prev) => !prev)}
      className="p-4 rounded-xl bg-[#0E111A] border border-white/[0.08] hover:border-white/20 transition-all duration-200 cursor-pointer flex flex-col justify-between group hover:shadow-lg hover:shadow-black/40"
    >
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Link2 className="w-3.5 h-3.5 text-amber-400 shrink-0 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider line-clamp-1">
            {bridge.label}
          </span>
        </div>
        <p className="text-xs text-white/90 font-medium mb-1 font-heading">
          {bridge.relationship}
        </p>
        <p className={`text-[11px] text-white/50 leading-relaxed font-sans ${expanded ? '' : 'line-clamp-2'}`}>
          {bridge.significance}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-2 text-[10px] font-mono text-white/40">
        <span>Click to {expanded ? 'collapse' : 'read connection'}</span>
        {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </div>
    </div>
  );
}

/* ── Micro-Challenge Modal Component ──────────────────────────────────────── */
function MicroChallengeModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const [revealedHint, setRevealedHint] = useState<Record<number, boolean>>({});
  const [revealedSolution, setRevealedSolution] = useState<Record<number, boolean>>({});

  if (!isOpen) return null;

  const challenge = MICRO_CHALLENGES[activeChallengeIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-[#0B0E17] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0E111A]">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-heading">
                Current Electricity Micro-Challenges
              </h3>
              <p className="text-[11px] text-white/40 font-mono">
                5 High-Yield Recall Challenges for IISER IAT 2027
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Challenge Navigation Tabs */}
        <div className="flex border-b border-white/5 bg-[#080C1F] overflow-x-auto px-4 py-2 gap-1.5">
          {MICRO_CHALLENGES.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => setActiveChallengeIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition cursor-pointer ${
                activeChallengeIdx === idx
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              Challenge #{ch.id}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                TOPIC: {challenge.topic}
              </span>
              <span className="text-[10px] font-mono text-white/40">
                Ref: §{challenge.conceptRef}
              </span>
            </div>
            <h4 className="text-base font-bold text-white font-heading">
              {challenge.title}
            </h4>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-sm text-slate-200 leading-relaxed font-sans">
            {challenge.prompt}
          </div>

          {/* Hint Section */}
          <div className="space-y-2">
            {!revealedHint[challenge.id] ? (
              <button
                onClick={() =>
                  setRevealedHint((prev) => ({ ...prev, [challenge.id]: true }))
                }
                className="py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 text-xs font-mono transition border border-white/10 cursor-pointer flex items-center gap-2"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>Need a Hint?</span>
              </button>
            ) : (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans animate-in fade-in">
                <span className="font-bold text-amber-300 block mb-1 font-mono text-[10px]">
                  IAT EXAM HINT:
                </span>
                {challenge.hint}
              </div>
            )}
          </div>

          {/* Solution Section */}
          <div className="space-y-2">
            {!revealedSolution[challenge.id] ? (
              <button
                onClick={() =>
                  setRevealedSolution((prev) => ({ ...prev, [challenge.id]: true }))
                }
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <span>Reveal Complete Step-by-Step Solution</span>
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 leading-relaxed font-sans animate-in fade-in">
                <span className="font-bold text-emerald-300 block mb-1.5 font-mono text-[10px]">
                  STEP-BY-STEP MATHEMATICAL SOLUTION:
                </span>
                {challenge.solution}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Formula Sheet Modal Component ────────────────────────────────────────── */
function FormulaSheetModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'Current', 'Drift', 'Resistance', 'Temperature', 'Power', 'Cells', 'Kirchhoff', 'Wheatstone'];

  const filteredFormulas =
    selectedCategory === 'All'
      ? MASTER_FORMULAS
      : MASTER_FORMULAS.filter((f) => f.category === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-3xl bg-[#0B0E17] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0E111A]">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-heading">
                Current Electricity — Master Formula Sheet
              </h3>
              <p className="text-[11px] text-white/40 font-mono">
                16 Analytical Formulas with Conditions & Traps for IAT 2027
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex border-b border-white/5 bg-[#080C1F] overflow-x-auto px-4 py-2 gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formula Cards Grid */}
        <div className="p-6 overflow-y-auto space-y-3">
          {filteredFormulas.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 hover:border-white/10 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold text-white font-heading">
                  {item.name}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-amber-300 border border-white/10 shrink-0">
                  {item.category}
                </span>
              </div>

              {/* KaTeX Math */}
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-center overflow-x-auto font-mono text-xs">
                <MathExpression math={item.formulaLatex} display />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <div>
                  <span className="text-white/40 font-mono block">Condition:</span>
                  <span className="text-slate-300">{item.condition}</span>
                </div>
                <div>
                  <span className="text-amber-400/70 font-mono block">Exam Note:</span>
                  <span className="text-amber-200/90">{item.notes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   Main ConceptMapTab Export
   ─────────────────────────────────────────────────────────────────────────── */
export function ConceptMapTab({ onSelectConcept, onSelectTab }: ConceptMapTabProps) {
  const [view, setView] = useState<'roadmap' | 'graph'>('roadmap');
  const [mode, setMode] = useState<'explore' | 'quick' | 'recall'>('explore');
  const [activeModuleId, setActiveModuleId] = useState<string>('m1');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

  // Modals
  const [isMicroChallengeOpen, setIsMicroChallengeOpen] = useState(false);
  const [isFormulaSheetOpen, setIsFormulaSheetOpen] = useState(false);

  const activeModule = useMemo(() => {
    return CONCEPT_MODULES.find((m) => m.id === activeModuleId) || CONCEPT_MODULES[0];
  }, [activeModuleId]);

  const activeColors = COLOR_MAP[activeModule.color] || COLOR_MAP.amber;
  const ActiveIcon = MODULE_ICONS[activeModule.iconName] || Zap;

  const handleStudyModule = useCallback(
    (index: number) => {
      onSelectConcept?.(index);
      onSelectTab?.('read');
    },
    [onSelectConcept, onSelectTab]
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 select-none">
      {/* ── Top Controls Toolbar ─────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        {/* Left: View Mode Pills (Roadmap vs Graph) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0E111A] border border-white/10 w-fit">
          <button
            onClick={() => setView('roadmap')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition cursor-pointer ${
              view === 'roadmap'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>Roadmap</span>
          </button>
          <button
            onClick={() => setView('graph')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition cursor-pointer ${
              view === 'graph'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Graph view</span>
          </button>
        </div>

        {/* Right: Quick Action Modals (Formulas & Challenges) */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsFormulaSheetOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0E111A] border border-white/10 hover:border-amber-500/30 text-white/80 hover:text-white text-xs font-mono transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>16 Formulas</span>
          </button>

          <button
            onClick={() => setIsMicroChallengeOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:border-amber-500/40 text-amber-300 text-xs font-mono transition cursor-pointer"
          >
            <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
            <span>5 Challenges</span>
          </button>
        </div>
      </div>

      {/* ── Horizontal 12-Module Jump Bar ─────────────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/40">
          <span>CHAPTER 17 MODULES (SELECT TO INSPECT)</span>
          <span>{activeModule.moduleNumber} / 12 ACTIVE</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CONCEPT_MODULES.map((mod) => {
            const isSelected = mod.id === activeModuleId;
            const colors = COLOR_MAP[mod.color] || COLOR_MAP.amber;

            return (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModuleId(mod.id);
                  setSelectedConceptId(null);
                  setSelectedChildId(null);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-mono transition-all duration-150 flex items-center gap-2 shrink-0 border cursor-pointer ${
                  isSelected
                    ? 'bg-[#141A28] border-amber-400 text-white shadow-lg shadow-amber-500/15 scale-[1.02]'
                    : 'bg-[#0E111A] border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-[#121622]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.accentHex }}
                />
                <span className="font-bold">M{mod.moduleNumber}</span>
                <span className="max-w-[130px] truncate text-[11px]">{mod.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Active Module Hero Card ───────────────────────────────────────── */}
      <div className="p-6 rounded-2xl bg-[#0B0E17] border border-white/10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold uppercase"
              style={{
                backgroundColor: `${activeColors.accentHex}20`,
                color: activeColors.accentHex,
                border: `1px solid ${activeColors.accentHex}40`
              }}
            >
              Module {String(activeModule.moduleNumber).padStart(2, '0')}
            </span>
            <span className="text-xs text-white/40 font-mono">
              {activeModule.streamId === 'stream_a'
                ? 'Stream A: Microscopic Transport & Ohm’s Regimes'
                : 'Stream B: Macroscopic Energy, Cells & Bridges'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${activeColors.accentHex}20` }}
            >
              <ActiveIcon className="w-5 h-5" style={{ color: activeColors.accentHex }} />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight">
              {activeModule.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-3xl">
            {activeModule.conceptCue}
          </p>
        </div>

        {/* Action Button: Deep Dive into Notes Tab */}
        <button
          onClick={() => handleStudyModule(activeModule.moduleIndex)}
          className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs font-heading flex items-center justify-center gap-2 hover:opacity-95 transition shadow-lg shadow-amber-500/20 cursor-pointer shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>Study Module in Read Tab</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ── View Switcher Content ─────────────────────────────────────────── */}
      {view === 'roadmap' ? (
        <EducationalConceptTree
          module={activeModule}
          selectedConceptId={selectedConceptId}
          onSelectConcept={setSelectedConceptId}
          selectedChildId={selectedChildId}
          onSelectChild={setSelectedChildId}
          mode={mode}
          onStudyModule={handleStudyModule}
        />
      ) : (
        <ChapterFlowCanvas
          selectedConceptId={selectedConceptId}
          onSelectConcept={setSelectedConceptId}
          onSelectTab={onSelectTab}
          onSelectConceptIndex={onSelectConcept}
          mode={mode}
          setMode={setMode}
        />
      )}

      {/* ── 6 Cross-Concept Scientific Bridges Section ────────────────────── */}
      <div className="pt-6 border-t border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
              Cross-Concept Scientific Bridges
            </h3>
          </div>
          <span className="text-[11px] font-mono text-white/40">
            6 Unified Conceptual Interlinks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CROSS_CONCEPT_LINKS.map((bridge) => (
            <CrossConceptCard key={bridge.id} bridge={bridge} />
          ))}
        </div>
      </div>

      {/* ── Modals ────────────────────────────────────────────────────────── */}
      <FormulaSheetModal
        isOpen={isFormulaSheetOpen}
        onClose={() => setIsFormulaSheetOpen(false)}
      />

      <MicroChallengeModal
        isOpen={isMicroChallengeOpen}
        onClose={() => setIsMicroChallengeOpen(false)}
      />
    </div>
  );
}

export default ConceptMapTab;
