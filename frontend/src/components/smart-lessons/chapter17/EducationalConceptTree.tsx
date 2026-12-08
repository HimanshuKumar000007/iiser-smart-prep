'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

import type {
  ConceptModuleData,
  ConceptSubNode
} from './ConceptMapData';

import {
  MathExpression,
  InteractiveDriftVelocityVisualizer,
  TemperatureDependenceVisualizer,
  CellEmfInternalResistanceVisualizer,
  InteractiveKirchhoffLoopSimulator,
  InteractiveWheatstoneBridgeSimulator
} from './ConceptMapVisuals';

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  cyan: { accentHex: '#06B6D4', accentBg: 'bg-cyan-500/10', text: 'text-cyan-300', ring: 'border-cyan-500/40' },
  violet: { accentHex: '#A855F7', accentBg: 'bg-purple-500/10', text: 'text-purple-300', ring: 'border-purple-500/40' },
  emerald: { accentHex: '#10B981', accentBg: 'bg-emerald-500/10', text: 'text-emerald-300', ring: 'border-emerald-500/40' },
  rose: { accentHex: '#F43F5E', accentBg: 'bg-rose-500/10', text: 'text-rose-300', ring: 'border-rose-500/40' }
};

interface EducationalConceptTreeProps {
  module: ConceptModuleData;
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  selectedChildId: string | null;
  onSelectChild: (id: string | null) => void;
  mode: 'explore' | 'quick' | 'recall';
  onStudyModule?: (index: number) => void;
}

/* ── Render Special Diagram by Type ───────────────────────────────────────── */
function RenderSpecialVisual({ specialType }: { specialType?: string }) {
  if (!specialType) return null;
  switch (specialType) {
    case 'interactive_drift_velocity':
      return <InteractiveDriftVelocityVisualizer />;
    case 'temperature_dependence':
      return <TemperatureDependenceVisualizer />;
    case 'cell_emf_internal_resistance':
      return <CellEmfInternalResistanceVisualizer />;
    case 'interactive_kirchhoff_loop':
      return <InteractiveKirchhoffLoopSimulator />;
    case 'interactive_wheatstone_bridge':
      return <InteractiveWheatstoneBridgeSimulator />;
    default:
      return null;
  }
}

/* ── Mobile Concept Accordion Card (< 768px) ──────────────────────────────── */
function MobileConceptAccordionCard({
  concept,
  module,
  mode,
  onStudyModule
}: {
  concept: ConceptSubNode;
  module: ConceptModuleData;
  mode: 'explore' | 'quick' | 'recall';
  onStudyModule?: (index: number) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

  const colors = COLOR_MAP[module.color] || COLOR_MAP.amber;
  const isQuickHighlight = mode === 'quick' && concept.detail.isHighYield;

  const activeChild = useMemo(() => {
    if (!concept.children || !selectedChildId) return null;
    return concept.children.find((c) => c.id === selectedChildId) || null;
  }, [concept.children, selectedChildId]);

  return (
    <div
      className={`rounded-xl border transition-all duration-150 overflow-hidden font-heading ${
        isOpen
          ? 'bg-[#121622] border-white/20 shadow-md'
          : isQuickHighlight
          ? 'bg-[#101420] border-amber-500/30'
          : 'bg-[#0E111A] border-white/[0.08] hover:border-white/15'
      }`}
    >
      {/* Accordion Trigger (52px minimum tap area) */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full min-h-[52px] p-3.5 flex items-center justify-between text-left gap-3 select-none active:bg-white/5 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded font-bold"
              style={{ backgroundColor: `${colors.accentHex}20`, color: colors.accentHex }}
            >
              {concept.code}
            </span>
            {concept.detail.isHighYield && (
              <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                ★ HIGH-YIELD
              </span>
            )}
            {concept.hasTrap && (
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 font-bold">
                TRAP
              </span>
            )}
          </div>
          <h4 className="text-xs sm:text-[13px] font-bold text-white tracking-tight leading-snug">
            {concept.title}
          </h4>
          <p className="text-[10px] sm:text-[11px] text-slate-400 font-sans mt-0.5 line-clamp-1">
            {concept.shortCue}
          </p>
        </div>

        <div className="shrink-0 p-1 rounded-lg bg-white/5 text-slate-400">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Accordion Expanded Content */}
      {isOpen && (
        <div className="p-3.5 pt-0 border-t border-white/5 space-y-3.5 mt-1">
          {/* Key Principle */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-slate-300 font-sans leading-relaxed">
            <span className="text-[9.5px] font-mono text-amber-400 uppercase tracking-wider block font-bold mb-1">
              Core Concept
            </span>
            {concept.detail.keyIdea}
          </div>

          {/* Formula Display */}
          {concept.detail.formula && (
            <div className="p-3 rounded-lg bg-black/40 border border-white/10 text-center font-mono">
              <span className="text-[9px] font-mono text-amber-400 uppercase tracking-wider block mb-1">
                {concept.detail.formulaLabel || 'Mathematical Formulation'}
              </span>
              <div className="overflow-x-auto text-xs py-1">
                <MathExpression math={concept.detail.formula} display />
              </div>
            </div>
          )}

          {/* Embedded Special Visualizer if matched */}
          {concept.detail.specialType && (
            <div className="mt-2">
              <RenderSpecialVisual specialType={concept.detail.specialType} />
            </div>
          )}

          {/* Child Sub-Branches */}
          {concept.children && concept.children.length > 0 && (
            <div className="space-y-2">
              <span className="text-[9.5px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Detailed Branches ({concept.children.length})
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {concept.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() =>
                      setSelectedChildId((prev) => (prev === child.id ? null : child.id))
                    }
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition cursor-pointer ${
                      selectedChildId === child.id
                        ? 'bg-amber-500/15 text-amber-200 border-amber-500/40 shadow-sm'
                        : 'bg-white/[0.02] text-slate-300 border-white/5 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{child.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {selectedChildId === child.id ? 'Hide' : 'Details'}
                      </span>
                    </div>
                    {child.formulaLatex && (
                      <div className="mt-1 overflow-x-auto">
                        <MathExpression math={child.formulaLatex} />
                      </div>
                    )}
                    <p className="text-[10.5px] text-slate-400 mt-1 font-sans">{child.memoryCue}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Exam Pitfall Trap */}
          {concept.detail.examTrap && (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans">
              <div className="flex items-center gap-1.5 font-bold mb-1 text-[10.5px] text-amber-300 font-heading">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>IAT Exam Trap</span>
              </div>
              <p className="text-[11px] leading-relaxed">{concept.detail.examTrap}</p>
            </div>
          )}

          {/* Micro-Recall Check Card */}
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-sans">
            <span className="text-[9.5px] font-mono text-emerald-400 uppercase tracking-wider block font-bold mb-1">
              Recall Check
            </span>
            <p className="text-emerald-100 font-medium mb-2">{concept.detail.recallQuestion}</p>
            {!isAnswerRevealed ? (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="py-1 px-2.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold hover:bg-emerald-500/30 transition cursor-pointer"
              >
                Reveal Answer
              </button>
            ) : (
              <div className="p-2 rounded bg-black/40 border border-emerald-500/30 text-[11px] text-emerald-300/90 font-mono">
                {concept.detail.recallAnswer}
              </div>
            )}
          </div>

          {/* Deep link button to Read Tab */}
          <button
            onClick={() => onStudyModule?.(module.moduleIndex)}
            className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition border border-white/10 cursor-pointer font-heading"
          >
            <span>Read full theory in Module {module.moduleNumber}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Main Educational Concept Tree Component ──────────────────────────────── */
export function EducationalConceptTree({
  module,
  selectedConceptId,
  onSelectConcept,
  selectedChildId,
  onSelectChild,
  mode,
  onStudyModule
}: EducationalConceptTreeProps) {
  const colors = COLOR_MAP[module.color] || COLOR_MAP.amber;

  // Active concept details for desktop right pane
  const activeConcept = useMemo(() => {
    if (!selectedConceptId) return module.concepts[0] || null;
    return module.concepts.find((c) => c.id === selectedConceptId) || module.concepts[0] || null;
  }, [module.concepts, selectedConceptId]);

  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  return (
    <div className="w-full space-y-6">
      {/* ── Mobile Accordion Layout (< 768px) ──────────────────────────────── */}
      <div className="block md:hidden space-y-3">
        {module.concepts.map((concept) => (
          <MobileConceptAccordionCard
            key={concept.id}
            concept={concept}
            module={module}
            mode={mode}
            onStudyModule={onStudyModule}
          />
        ))}
      </div>

      {/* ── Desktop Fan / Split-Pane Tree Layout (>= 768px) ───────────────── */}
      <div className="hidden md:grid md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Concept Nodes Branch Fan (5 cols) */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-white/5">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-bold">
              Conceptual Branches
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              {module.concepts.length} Knowledge Nodes
            </span>
          </div>

          <div className="space-y-2">
            {module.concepts.map((concept) => {
              const isSelected = activeConcept?.id === concept.id;
              const isHighYield = concept.detail.isHighYield;
              const isDimmed = mode === 'quick' && !isHighYield;

              return (
                <div
                  key={concept.id}
                  onClick={() => {
                    onSelectConcept(concept.id);
                    setIsAnswerRevealed(false);
                  }}
                  className={`relative p-3.5 rounded-xl border transition-all duration-150 cursor-pointer select-none font-heading ${
                    isSelected
                      ? 'bg-[#121622] border-amber-400/80 shadow-lg shadow-amber-500/10 translate-x-1'
                      : isDimmed
                      ? 'opacity-40 bg-[#0E111A] border-white/5 hover:opacity-80'
                      : 'bg-[#0E111A] border-white/[0.08] hover:border-white/20 hover:bg-[#101420]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-[10px] font-mono px-1.5 py-0.2 rounded font-bold"
                        style={{ backgroundColor: `${colors.accentHex}20`, color: colors.accentHex }}
                      >
                        {concept.code}
                      </span>
                      <h4 className="text-xs font-bold text-white tracking-tight leading-snug">
                        {concept.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {isHighYield && (
                        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                          ★ HY
                        </span>
                      )}
                      {concept.hasTrap && (
                        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 font-bold">
                          TRAP
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-1 font-sans">
                    {concept.shortCue}
                  </p>

                  {/* Active Indicator Arrow */}
                  {isSelected && (
                    <div
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-l"
                      style={{ backgroundColor: colors.accentHex }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Concept Deep Dive Card (7 cols) */}
        <div className="md:col-span-7">
          {activeConcept && (
            <div className="p-5 rounded-2xl bg-[#0E111A] border border-white/10 shadow-xl space-y-4 font-heading">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded font-bold"
                      style={{ backgroundColor: `${colors.accentHex}20`, color: colors.accentHex }}
                    >
                      {activeConcept.code}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Module {module.moduleNumber} Knowledge Focus
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {activeConcept.title}
                  </h3>
                </div>

                {onStudyModule && (
                  <button
                    onClick={() => onStudyModule(module.moduleIndex)}
                    className="py-1.5 px-3 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Read Theory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Core Conceptual Principle */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300 font-sans leading-relaxed">
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block font-bold mb-1">
                  Core Theoretical Principle
                </span>
                {activeConcept.detail.keyIdea}
              </div>

              {/* Formula Display if present */}
              {activeConcept.detail.formula && (
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
                  <span className="text-[9.5px] font-mono text-amber-400 uppercase tracking-wider block mb-1">
                    {activeConcept.detail.formulaLabel || 'Mathematical Formulation'}
                  </span>
                  <div className="overflow-x-auto text-xs py-1">
                    <MathExpression math={activeConcept.detail.formula} display />
                  </div>
                </div>
              )}

              {/* Special Embedded Visualizer / Simulator if present */}
              {activeConcept.detail.specialType && (
                <div className="pt-1">
                  <RenderSpecialVisual specialType={activeConcept.detail.specialType} />
                </div>
              )}

              {/* Child Sub-Branches */}
              {activeConcept.children && activeConcept.children.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                    Detailed Logical Branches
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeConcept.children.map((child) => (
                      <div
                        key={child.id}
                        className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs space-y-1"
                      >
                        <h5 className="font-bold text-white text-xs">{child.name}</h5>
                        {child.formulaLatex && (
                          <div className="overflow-x-auto font-mono py-0.5">
                            <MathExpression math={child.formulaLatex} />
                          </div>
                        )}
                        <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                          {child.memoryCue}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exam Trap Alert */}
              {activeConcept.detail.examTrap && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans">
                  <div className="flex items-center gap-1.5 font-bold mb-1 text-[11px] text-amber-300 font-heading">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>IAT Exam Pitfall & Trap</span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed">{activeConcept.detail.examTrap}</p>
                </div>
              )}

              {/* Recall Check */}
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-sans">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block font-bold mb-1">
                  Micro-Recall Challenge
                </span>
                <p className="text-emerald-100 font-medium mb-2.5">
                  {activeConcept.detail.recallQuestion}
                </p>
                {!isAnswerRevealed ? (
                  <button
                    onClick={() => setIsAnswerRevealed(true)}
                    className="py-1 px-3 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono font-bold hover:bg-emerald-500/30 transition cursor-pointer"
                  >
                    Reveal Active Recall Answer
                  </button>
                ) : (
                  <div className="p-2.5 rounded-lg bg-black/40 border border-emerald-500/30 text-[11.5px] text-emerald-300/90 font-mono">
                    {activeConcept.detail.recallAnswer}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EducationalConceptTree;
