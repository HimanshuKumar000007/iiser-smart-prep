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

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  cyan: { accentHex: '#38BDF8', accentBg: 'bg-sky-500/10', text: 'text-sky-300', ring: 'border-sky-500/40' },
  violet: { accentHex: '#A78BFA', accentBg: 'bg-violet-500/10', text: 'text-violet-300', ring: 'border-violet-500/40' },
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  emerald: { accentHex: '#34D399', accentBg: 'bg-emerald-500/10', text: 'text-emerald-300', ring: 'border-emerald-500/40' },
  rose: { accentHex: '#FB7185', accentBg: 'bg-rose-500/10', text: 'text-rose-300', ring: 'border-rose-500/40' }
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
    case 'centre_of_mass':
      return <CentreOfMassVisual />;
    case 'motion_of_com_explosion':
      return <MotionOfComExplosionVisual />;
    case 'vector_product_right_hand':
      return <VectorProductRightHandVisual />;
    case 'torque_lever_arm':
      return <TorqueLeverArmVisual />;
    case 'rigid_body_equilibrium':
      return <RigidBodyEquilibriumLadderVisual />;
    case 'moment_of_inertia_theorems':
      return <MomentOfInertiaTheoremsVisual />;
    case 'angular_momentum_conservation':
      return <AngularMomentumConservationVisual />;
    case 'interactive_torque':
      return <InteractiveTorqueMomentArmSimulator />;
    case 'interactive_angular_momentum':
      return <InteractiveAngularMomentumConservationSimulator />;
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

  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;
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
        className="w-full min-h-[52px] p-3.5 flex items-center justify-between text-left gap-3 select-none active:bg-white/5 transition-colors"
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
                className="text-xs text-sky-300"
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

          {/* Exam Trap */}
          {concept.detail.examTrap && (
            <div className="p-2.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500 text-xs text-amber-200 flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300">Exam Trap: </strong>
                {concept.detail.examTrap}
              </span>
            </div>
          )}

          {/* Child Branches */}
          {concept.children && concept.children.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-white/[0.06]">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                Sub-Concepts &amp; Branches:
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {concept.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() =>
                      setSelectedChildId(
                        selectedChildId === child.id ? null : child.id
                      )
                    }
                    className={`p-2 rounded-lg text-left text-xs transition-colors border ${
                      selectedChildId === child.id
                        ? 'bg-[#182030] border-sky-500/40 text-sky-200'
                        : 'bg-[#101420] border-white/[0.06] text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{child.name}</span>
                      {child.symbol && (
                        <span className="text-[10px] font-mono text-slate-400">
                          {child.symbol}
                        </span>
                      )}
                    </div>
                    {child.memoryCue && (
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {child.memoryCue}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Recall Check */}
          <div className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.08] space-y-2">
            <div className="text-xs text-slate-300">
              <span className="font-mono text-slate-400 text-[10px] uppercase block mb-0.5">
                Micro-Recall Test:
              </span>
              <span className="italic">"{concept.detail.recallQuestion}"</span>
            </div>

            {!isAnswerRevealed ? (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="w-full py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Reveal Answer</span>
              </button>
            ) : (
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="font-mono">Answer: </strong>
                  {concept.detail.recallAnswer}
                </span>
              </div>
            )}
          </div>

          {/* Study Module in Detailed Read Link */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => onStudyModule?.(module.moduleIndex)}
              className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium py-1 transition-colors min-h-[36px]"
            >
              <span>Study in Detailed Read</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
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
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;

  // Selected subtopic for desktop inspector
  const activeConcept = useMemo(() => {
    if (!selectedConceptId) return module.concepts[0] || null;
    return (
      module.concepts.find((c) => c.id === selectedConceptId) ||
      module.concepts[0] ||
      null
    );
  }, [module.concepts, selectedConceptId]);

  return (
    <div className="w-full space-y-4">
      {/* ── 1. MOBILE ACCORDION VIEW (< 768px) ─────────────────────────────── */}
      <div className="md:hidden space-y-2.5">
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

      {/* ── 2. DESKTOP ORGANIC FAN TREE VIEW (≥ 768px) ──────────────────────── */}
      <div className="hidden md:grid md:grid-cols-12 gap-5 items-start">
        {/* Left Column: Subtopic Selector List with Dynamic Connection Lines */}
        <div className="md:col-span-5 space-y-2 relative">
          {module.concepts.map((c) => {
            const isSelected = activeConcept?.id === c.id;
            const isQuick = mode === 'quick' && c.detail.isHighYield;

            return (
              <div
                key={c.id}
                onClick={() => onSelectConcept(c.id)}
                className={`p-3.5 rounded-xl border transition-all duration-150 cursor-pointer select-none font-heading relative ${
                  isSelected
                    ? 'bg-[#141A28] border-white/20 shadow-md ring-1 ring-white/10'
                    : isQuick
                    ? 'bg-[#101420] border-amber-500/30 hover:border-amber-500/50'
                    : 'bg-[#0E111A] border-white/[0.08] hover:border-white/15 hover:bg-[#121622]'
                }`}
                style={isSelected ? { borderLeftColor: colors.accentHex, borderLeftWidth: '3px' } : undefined}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono text-slate-400">
                      {c.code}
                    </span>
                    <h4 className="text-xs sm:text-[13px] font-semibold text-white tracking-tight leading-snug truncate">
                      {c.title}
                    </h4>
                  </div>
                  {c.hasTrap && (
                    <span
                      className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[9px] font-mono font-bold"
                      title="Exam trap alert"
                    >
                      TRAP
                    </span>
                  )}
                </div>

                {c.shortCue && (
                  <p className="text-[11px] text-slate-400 truncate mt-1">
                    {c.shortCue}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Detailed Concept Card with Special Visuals */}
        <div className="md:col-span-7">
          {activeConcept && (
            <div className="p-5 rounded-2xl bg-[#10131C] border border-white/[0.1] shadow-lg space-y-4 font-heading animate-in fade-in duration-150">
              <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block mb-0.5">
                    {module.shortTitle} · {activeConcept.code}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                    {activeConcept.title}
                  </h3>
                </div>

                <button
                  onClick={() => onStudyModule?.(module.moduleIndex)}
                  className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <span>Study in Detailed Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeConcept.detail.keyIdea}
              </p>

              {/* Formula Block */}
              {activeConcept.detail.formula && (
                <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    {activeConcept.detail.formulaLabel || 'Key Equation'}:
                  </span>
                  <MathExpression
                    expr={activeConcept.detail.formula}
                    className="text-sm text-sky-300"
                  />
                </div>
              )}

              {/* Special Interactive Visual or Diagram */}
              <RenderSpecialVisual specialType={activeConcept.detail.specialType} />

              {/* Example */}
              {activeConcept.detail.example && (
                <div className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  <strong className="text-slate-400 font-mono text-xs uppercase mr-1.5">
                    Example:
                  </strong>
                  <span>{activeConcept.detail.example}</span>
                </div>
              )}

              {/* Exam Trap */}
              {activeConcept.detail.examTrap && (
                <div className="p-3 rounded-xl bg-amber-500/10 border-l-2 border-amber-500 text-xs sm:text-[13px] text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-300 font-medium">Exam Trap: </strong>
                    {activeConcept.detail.examTrap}
                  </span>
                </div>
              )}

              {/* Child Branches */}
              {activeConcept.children && activeConcept.children.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Sub-Branches &amp; Mathematical Forms:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeConcept.children.map((child) => (
                      <div
                        key={child.id}
                        className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.06] space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">
                            {child.name}
                          </span>
                          {child.symbol && (
                            <span className="font-mono text-[10px] text-sky-400">
                              {child.symbol}
                            </span>
                          )}
                        </div>
                        {child.formulaLatex && (
                          <div className="text-[11px] text-sky-300 font-mono">
                            <InlineMath expr={child.formulaLatex} />
                          </div>
                        )}
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {child.memoryCue}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Recall Question */}
              <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                <div className="leading-relaxed">
                  <span className="font-mono text-slate-400 text-[10px] uppercase block mb-0.5">
                    Recall Challenge:
                  </span>
                  <span className="text-slate-200 italic">
                    "{activeConcept.detail.recallQuestion}"
                  </span>
                </div>
                <div className="shrink-0">
                  <span className="font-mono text-emerald-300 text-xs">
                    ✓ {activeConcept.detail.recallAnswer}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
