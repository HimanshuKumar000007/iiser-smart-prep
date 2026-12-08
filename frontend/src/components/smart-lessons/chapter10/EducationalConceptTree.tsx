'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Eye,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

import type {
  ConceptModuleData,
  ConceptSubNode,
  ConceptChildBranch
} from './ConceptMapData';

import {
  MathExpression,
  InlineMath,
  ThermometricScalesVisual,
  ThermalExpansionStressVisual,
  CalorimetryPhaseHeatingCurveVisual,
  HeatTransferConductionRadiationVisual,
  NewtonsCoolingDecayVisual,
  InteractiveThermalExpansionStressSimulator,
  InteractiveNewtonsCoolingSimulator
} from './ConceptMapVisuals';

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  cyan: { accentHex: '#06B6D4', accentBg: 'bg-cyan-500/10', text: 'text-cyan-300', ring: 'border-cyan-500/40' },
  violet: { accentHex: '#A855F7', accentBg: 'bg-purple-500/10', text: 'text-purple-300', ring: 'border-purple-500/40' },
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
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
    case 'thermometric_scales':
      return <ThermometricScalesVisual />;
    case 'expansion_stress':
      return <ThermalExpansionStressVisual />;
    case 'calorimetry_heating':
      return <CalorimetryPhaseHeatingCurveVisual />;
    case 'heat_transfer':
      return <HeatTransferConductionRadiationVisual />;
    case 'newtons_cooling':
      return <NewtonsCoolingDecayVisual />;
    case 'interactive_expansion':
      return <InteractiveThermalExpansionStressSimulator />;
    case 'interactive_cooling':
      return <InteractiveNewtonsCoolingSimulator />;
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
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: colors.accentHex }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-mono text-slate-400">
                {concept.code}
              </span>
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight leading-snug truncate">
                {concept.title}
              </h4>
            </div>
            {concept.shortCue && (
              <p className="text-[11px] text-slate-400 truncate mt-0.5">
                {concept.shortCue}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {concept.hasTrap && (
            <span
              className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[9px] font-mono font-bold"
              title="Exam trap alert"
            >
              TRAP
            </span>
          )}
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Expanded Body */}
      {isOpen && (
        <div className="p-3.5 pt-0 border-t border-white/[0.06] space-y-3 animate-in fade-in duration-150">
          <p className="text-xs text-slate-300 leading-relaxed pt-2.5">
            {concept.detail.keyIdea}
          </p>

          {/* Formula Block */}
          {concept.detail.formula && (
            <div className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.08] space-y-1">
              <span className="text-[10px] font-mono text-slate-400 block">
                {concept.detail.formulaLabel || 'Key Equation'}:
              </span>
              <MathExpression
                expr={concept.detail.formula}
                className="text-xs text-amber-300"
              />
            </div>
          )}

          {/* Special Visual Diagram */}
          <RenderSpecialVisual specialType={concept.detail.specialType} />

          {/* Example */}
          {concept.detail.example && (
            <div className="text-xs text-slate-300 leading-relaxed">
              <strong className="text-slate-400 font-mono text-[11px] uppercase mr-1">
                Example:
              </strong>
              <span>{concept.detail.example}</span>
            </div>
          )}

          {/* Exam Trap Note */}
          {concept.detail.examTrap && (
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="font-mono text-[10px] uppercase text-amber-400 block">
                  IISER Exam Trap:
                </strong>
                <span>{concept.detail.examTrap}</span>
              </div>
            </div>
          )}

          {/* Child Branches (Sub-derivations) */}
          {concept.children && concept.children.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Sub-Concepts &amp; Derivations:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {concept.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() =>
                      setSelectedChildId(selectedChildId === child.id ? null : child.id)
                    }
                    className={`px-2 py-1 rounded-md text-[11px] font-mono transition-colors border cursor-pointer ${
                      selectedChildId === child.id
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-semibold'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {child.symbol ? `${child.symbol} · ` : ''}
                    {child.name}
                  </button>
                ))}
              </div>

              {activeChild && (
                <div className="p-2 rounded-lg bg-[#080B12] border border-white/10 text-xs space-y-1 text-slate-300">
                  <div className="font-semibold text-white">{activeChild.name}</div>
                  {activeChild.formulaLatex && (
                    <MathExpression
                      expr={activeChild.formulaLatex}
                      className="text-xs text-amber-300 py-0.5"
                    />
                  )}
                  <div className="text-[11px] text-slate-400">{activeChild.memoryCue}</div>
                  {activeChild.trapNote && (
                    <div className="text-[11px] text-amber-300 font-mono">
                      Trap: {activeChild.trapNote}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Active Recall / Quiz */}
          <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.08] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">
                Quick Active Recall
              </span>
              {isAnswerRevealed && (
                <span className="text-[10px] font-mono text-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Revealed
                </span>
              )}
            </div>
            <p className="text-xs text-slate-200 font-medium leading-snug">
              {concept.detail.recallQuestion}
            </p>
            {isAnswerRevealed ? (
              <p className="text-xs text-slate-300 bg-[#0B0D14] p-2 rounded border border-white/5 leading-relaxed">
                {concept.detail.recallAnswer}
              </p>
            ) : (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="w-full py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold hover:bg-emerald-500/25 transition-colors cursor-pointer"
              >
                Reveal Answer
              </button>
            )}
          </div>

          {/* Direct Link to Detailed Read */}
          {onStudyModule && (
            <button
              onClick={() => onStudyModule(module.moduleIndex)}
              className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <span>Study Module {module.moduleNumber} in Detailed Read</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Desktop Concept Fan & Tree (≥ 768px) ─────────────────────────────────── */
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

  // Selected concept data
  const activeConcept = useMemo(() => {
    if (!selectedConceptId) return module.concepts[0] || null;
    return module.concepts.find((c) => c.id === selectedConceptId) || module.concepts[0] || null;
  }, [module.concepts, selectedConceptId]);

  const activeChild = useMemo(() => {
    if (!activeConcept?.children || !selectedChildId) return null;
    return activeConcept.children.find((c) => c.id === selectedChildId) || null;
  }, [activeConcept, selectedChildId]);

  const [desktopAnswerRevealed, setDesktopAnswerRevealed] = useState(false);

  return (
    <div className="w-full space-y-4 font-heading">
      {/* ── Mobile Layout (< 768px): Vertical Accordion Cards ─────────────── */}
      <div className="block md:hidden space-y-2.5">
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

      {/* ── Desktop Layout (≥ 768px): Organic Branch Fan + Detail Inspector ── */}
      <div className="hidden md:block space-y-4">
        {/* Subtopic Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#0E111A] border border-white/[0.08]">
          {module.concepts.map((concept) => {
            const isSelected = activeConcept?.id === concept.id;
            const isQuickHighlight = mode === 'quick' && concept.detail.isHighYield;

            return (
              <button
                key={concept.id}
                onClick={() => {
                  onSelectConcept(concept.id);
                  onSelectChild(null);
                  setDesktopAnswerRevealed(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 select-none ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20 scale-[1.02]'
                    : isQuickHighlight
                    ? 'bg-[#141A26] text-amber-200 border border-amber-500/30 hover:bg-[#1A2234]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">{concept.code}</span>
                <span>{concept.title}</span>
                {concept.hasTrap && (
                  <span
                    className={`px-1 py-0.2 rounded text-[9px] font-mono font-bold ${
                      isSelected
                        ? 'bg-slate-950 text-amber-400'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                    }`}
                  >
                    TRAP
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Concept Deep Dive Container */}
        {activeConcept && (
          <div className="p-5 rounded-2xl bg-[#0E111A] border border-white/[0.08] space-y-4 shadow-sm animate-in fade-in duration-150">
            {/* Header info */}
            <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/25">
                    {activeConcept.code}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Module {module.moduleNumber}: {module.shortTitle}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {activeConcept.title}
                </h3>
              </div>

              {onStudyModule && (
                <button
                  onClick={() => onStudyModule(module.moduleIndex)}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <span>Detailed Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Key Idea */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              {activeConcept.detail.keyIdea}
            </p>

            {/* Formula Block */}
            {activeConcept.detail.formula && (
              <div className="p-3.5 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">
                  {activeConcept.detail.formulaLabel || 'Key Mathematical Relation'}:
                </span>
                <MathExpression
                  expr={activeConcept.detail.formula}
                  className="text-amber-300 text-sm py-1"
                />
              </div>
            )}

            {/* Special Visual Diagram */}
            <RenderSpecialVisual specialType={activeConcept.detail.specialType} />

            {/* Two-column details: Example & Exam Trap */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
              {activeConcept.detail.example && (
                <div className="p-3.5 rounded-xl bg-[#121622] border border-white/[0.06] space-y-1">
                  <strong className="text-slate-400 font-mono text-[10px] uppercase block">
                    Worked Physical Context:
                  </strong>
                  <p className="text-slate-300 leading-relaxed font-sans">
                    {activeConcept.detail.example}
                  </p>
                </div>
              )}

              {activeConcept.detail.examTrap && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                  <strong className="text-amber-400 font-mono text-[10px] uppercase block flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>IISER IAT Exam Trap Warning:</span>
                  </strong>
                  <p className="text-amber-200 leading-relaxed font-sans">
                    {activeConcept.detail.examTrap}
                  </p>
                </div>
              )}
            </div>

            {/* Child Branches (Sub-derivations) */}
            {activeConcept.children && activeConcept.children.length > 0 && (
              <div className="p-3.5 rounded-xl bg-[#121622] border border-white/[0.06] space-y-2">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">
                  Derivations &amp; Sub-Branches:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeConcept.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() =>
                        onSelectChild(selectedChildId === child.id ? null : child.id)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border cursor-pointer ${
                        selectedChildId === child.id
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {child.symbol ? `${child.symbol} · ` : ''}
                      {child.name}
                    </button>
                  ))}
                </div>

                {activeChild && (
                  <div className="p-3 rounded-lg bg-[#0B0D14] border border-white/10 space-y-1.5 animate-in fade-in duration-100">
                    <div className="font-bold text-white text-xs">{activeChild.name}</div>
                    {activeChild.formulaLatex && (
                      <MathExpression
                        expr={activeChild.formulaLatex}
                        className="text-amber-300 text-xs py-0.5"
                      />
                    )}
                    <p className="text-xs text-slate-400">{activeChild.memoryCue}</p>
                    {activeChild.trapNote && (
                      <p className="text-xs text-amber-300 font-mono">
                        Exam Note: {activeChild.trapNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Active Recall Question */}
            <div className="p-3.5 rounded-xl bg-[#141824] border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wide">
                  Active Recall Check
                </span>
                {desktopAnswerRevealed && (
                  <span className="text-[11px] font-mono text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Answer Revealed
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 font-medium">
                {activeConcept.detail.recallQuestion}
              </p>
              {desktopAnswerRevealed ? (
                <p className="text-xs sm:text-sm text-slate-300 bg-[#0B0D14] p-3 rounded-lg border border-white/5 leading-relaxed">
                  {activeConcept.detail.recallAnswer}
                </p>
              ) : (
                <button
                  onClick={() => setDesktopAnswerRevealed(true)}
                  className="px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold hover:bg-emerald-500/25 transition-colors cursor-pointer"
                >
                  Reveal Model Answer
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EducationalConceptTree;
