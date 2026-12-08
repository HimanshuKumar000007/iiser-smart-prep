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
    case 'inertia_galileo':
      return <InertiaGalileoVisual />;
    case 'fbd_incline':
      return <FbdBlockInclineVisual />;
    case 'impulse_graph':
      return <ImpulseForceTimeVisual />;
    case 'action_reaction':
      return <ActionReactionVisual />;
    case 'momentum_recoil':
      return <MomentumConservationVisual />;
    case 'particle_equilibrium':
      return <ParticleEquilibriumVisual />;
    case 'friction_curve':
      return <FrictionCurveVisual />;
    case 'banked_road':
      return <BankedRoadVisual />;
    case 'interactive_friction':
      return <InteractiveFrictionSimulator />;
    case 'interactive_banked':
      return <InteractiveBankedTurnCalculator />;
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
    return concept.children.find(ch => ch.id === selectedChildId) || null;
  }, [concept.children, selectedChildId]);

  return (
    <div
      className={`rounded-xl border transition-all duration-150 overflow-hidden ${
        isOpen
          ? 'bg-[#121622] border-white/20 shadow-md'
          : isQuickHighlight
          ? 'bg-amber-500/10 border-amber-500/30'
          : 'bg-[#10131C] border-white/[0.08] hover:border-white/15'
      }`}
    >
      {/* Accordion Header Trigger */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left min-h-[52px] cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shrink-0 border"
            style={{
              borderColor: colors.accentHex,
              color: colors.accentHex,
              backgroundColor: colors.accentBg
            }}
          >
            {concept.code.split('.')[1]}
          </span>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-white tracking-tight leading-snug break-words">
              {concept.title}
            </h4>
            <p className="text-xs text-slate-400 font-mono mt-0.5 leading-snug break-words line-clamp-1">
              {concept.shortCue}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {concept.hasTrap && (
            <span className="p-1 rounded bg-amber-500/15 text-amber-400 border border-amber-500/25" title="Exam trap">
              <AlertTriangle className="w-3 h-3" />
            </span>
          )}
          <span className="p-1 rounded-md text-slate-400">
            {isOpen ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </button>

      {/* Accordion Expanded Body */}
      {isOpen && (
        <div className="p-3.5 sm:p-4 pt-0 border-t border-white/[0.08] space-y-3.5 animate-in fade-in duration-150">
          {/* 1. Key Idea */}
          <div className="pt-3">
            <p className="text-slate-200 text-xs sm:text-[13px] leading-relaxed break-words">
              {concept.detail.keyIdea}
            </p>
          </div>

          {/* 2. Formula (if present) */}
          {concept.detail.formula && (
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#090D18] border border-white/5 space-y-1">
              {concept.detail.formulaLabel && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {concept.detail.formulaLabel}
                </span>
              )}
              <MathExpression latex={concept.detail.formula} />
            </div>
          )}

          {/* 3. Child Concept Leaves */}
          {concept.children && concept.children.length > 0 && (
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                Detailed Focus Areas
              </span>
              <div className="flex flex-wrap gap-1.5">
                {concept.children.map(child => {
                  const isSelected = selectedChildId === child.id;
                  return (
                    <button
                      key={child.id}
                      onClick={() => setSelectedChildId(isSelected ? null : child.id)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border transition-colors flex items-center gap-1 font-mono min-h-[36px] ${
                        isSelected
                          ? 'bg-[#1C2230] text-white border-white/30 font-medium'
                          : 'bg-white/5 text-slate-300 border-white/[0.08] hover:bg-white/10'
                      }`}
                    >
                      {child.symbol && <span className="text-sky-400 font-bold">{child.symbol}</span>}
                      <span>{child.name}</span>
                      {child.hasTrap && <AlertTriangle className="w-3 h-3 text-amber-400 ml-0.5" />}
                    </button>
                  );
                })}
              </div>

              {activeChild && (
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-300 space-y-1 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white font-mono">{activeChild.name}</span>
                    {activeChild.hasTrap && (
                      <span className="text-[10px] text-amber-400 font-mono">Exam Warning</span>
                    )}
                  </div>
                  {activeChild.formulaLatex && (
                    <MathExpression latex={activeChild.formulaLatex} />
                  )}
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {activeChild.memoryCue}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 4. Special Visual Component if applicable */}
          <RenderSpecialVisual specialType={concept.detail.specialType} />

          {/* 5. Exam Trap Alert */}
          {concept.detail.examTrap && (
            <div className="p-3 sm:p-3.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500/70 text-amber-100 text-xs sm:text-[13px] leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300 font-medium">Exam trap: </strong>
                {concept.detail.examTrap}
              </span>
            </div>
          )}

          {/* 6. Active Recall Question */}
          <div className="p-3 sm:p-4 rounded-xl bg-[#141824] border border-white/[0.08] space-y-2">
            <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
              <strong className="text-white font-medium">Recall prompt: </strong>
              <span>"{concept.detail.recallQuestion}"</span>
            </p>
            {!isAnswerRevealed ? (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="w-full py-2 px-4 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/25 text-emerald-300 font-medium text-xs sm:text-sm flex items-center justify-center gap-1.5 min-h-[42px] transition-colors"
              >
                <Eye className="w-4 h-4" />
                Tap to reveal answer
              </button>
            ) : (
              <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 font-medium text-xs sm:text-sm leading-relaxed">
                ✓ {concept.detail.recallAnswer}
              </div>
            )}
          </div>

          {/* 7. Study in Detailed Read link */}
          <div className="pt-1 flex justify-end">
            <button
              onClick={() => onStudyModule?.(module.moduleIndex)}
              className="text-xs sm:text-sm text-sky-400 hover:text-sky-300 flex items-center gap-1.5 font-medium py-1.5 min-h-[38px] transition-colors"
            >
              Study module in detailed read <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Educational Concept Tree Component ───────────────────────────── */
export function EducationalConceptTree({
  module,
  selectedConceptId,
  onSelectConcept,
  selectedChildId,
  onSelectChild,
  mode,
  onStudyModule
}: EducationalConceptTreeProps) {
  const [hoveredConceptId, setHoveredConceptId] = useState<string | null>(null);
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;

  // Active subtopic node
  const activeConcept = useMemo(() => {
    return module.concepts.find(c => c.id === selectedConceptId) || null;
  }, [module.concepts, selectedConceptId]);

  // Active child branch
  const activeChild = useMemo(() => {
    if (!activeConcept?.children || !selectedChildId) return null;
    return activeConcept.children.find(ch => ch.id === selectedChildId) || null;
  }, [activeConcept, selectedChildId]);

  // Dynamic Branch X centers for n subtopics
  const count = module.concepts.length;
  const branchX = useMemo(() => {
    return module.concepts.map((_, i) => ((i + 0.5) / count) * 100);
  }, [count]);

  return (
    <div className="pt-1 pb-1">
      {/* ── DESKTOP & TABLET VIEW (≥ 768px) ───────────────────────────────── */}
      <div className="hidden md:block space-y-3">
        {/* Organic Curved SVG Connecting Fan with HTML non-distorting dots */}
        <div className="relative w-full h-8">
          <div
            className="absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: '50%',
              top: '0px',
              backgroundColor: colors.accentHex
            }}
          />

          {branchX.map((x, i) => {
            const concept = module.concepts[i];
            if (!concept) return null;
            const isChildActive = selectedConceptId === concept.id;
            const isChildHovered = hoveredConceptId === concept.id;
            const isLit = isChildActive || isChildHovered;

            return (
              <div
                key={i}
                className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-colors duration-150 z-10 ${
                  isLit ? 'w-2 h-2' : 'w-1.5 h-1.5 opacity-60'
                }`}
                style={{
                  left: `${x}%`,
                  top: '32px',
                  backgroundColor: isLit ? colors.accentHex : '#64748B'
                }}
              />
            );
          })}

          <svg className="w-full h-8 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 32">
            {branchX.map((x, i) => {
              const concept = module.concepts[i];
              if (!concept) return null;
              const isChildActive = selectedConceptId === concept.id;
              const isChildHovered = hoveredConceptId === concept.id;
              const isLit = isChildActive || isChildHovered;

              const pathD = `M 50,0 C 50,16 ${x},16 ${x},32`;

              return (
                <path
                  key={i}
                  d={pathD}
                  fill="none"
                  stroke={isLit ? colors.accentHex : '#334155'}
                  strokeWidth={isLit ? '1.5' : '1'}
                  strokeDasharray={isChildActive ? undefined : '2,2'}
                  className="transition-colors duration-150"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
        </div>

        {/* Subtopic Branch Cards Grid */}
        <div
          className="grid gap-2 items-stretch"
          style={{
            gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`
          }}
        >
          {module.concepts.map((concept) => {
            const isSelected = selectedConceptId === concept.id;
            const isHovered = hoveredConceptId === concept.id;
            const isQuickHighlight = mode === 'quick' && concept.detail.isHighYield;

            return (
              <div
                key={concept.id}
                onMouseEnter={() => setHoveredConceptId(concept.id)}
                onMouseLeave={() => setHoveredConceptId(null)}
                onClick={() => onSelectConcept(isSelected ? null : concept.id)}
                className={`p-2.5 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between text-center select-none ${
                  isSelected
                    ? 'bg-[#1C2230] text-white border-white/30 shadow-md ring-1 ring-white/20'
                    : isQuickHighlight
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    : isHovered
                    ? 'bg-[#141824] border-white/20 text-white'
                    : 'bg-[#10131C] border-white/[0.08] text-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono text-slate-400">
                      {concept.code}
                    </span>
                    {concept.hasTrap && (
                      <span className="text-amber-400 text-[10px]" title="Exam trap">
                        <AlertTriangle className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <h5 className="font-semibold text-xs leading-snug line-clamp-2">
                    {concept.title}
                  </h5>
                </div>

                <p className="text-[10px] font-mono text-slate-400 mt-1 line-clamp-1">
                  {concept.shortCue}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── MOBILE ACCORDION VIEW (< 768px) ─────────────────────────────────── */}
      <div className="md:hidden space-y-2 pt-1">
        {module.concepts.map(concept => (
          <MobileConceptAccordionCard
            key={concept.id}
            concept={concept}
            module={module}
            mode={mode}
            onStudyModule={onStudyModule}
          />
        ))}
      </div>
    </div>
  );
}
