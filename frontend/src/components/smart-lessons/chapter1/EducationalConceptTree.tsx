'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, CheckCircle2, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';

import type { ConceptModuleData, ConceptSubNode, ConceptChildBranch } from './ConceptMapData';
import {
  MathExpression,
  InlineMath,
  BaseUnitsTable,
  SigFigComparisonCard,
  WorkTorqueComparisonCard,
  EquationCheckingCard,
  SimplePendulumSvg,
  ScalingLawsInteractive
} from './ConceptMapVisuals';

interface EducationalConceptTreeProps {
  module: ConceptModuleData;
  selectedConceptId: string | null;
  onSelectConcept: (id: string) => void;
  selectedChildId: string | null;
  onSelectChild: (childId: string | null) => void;
  mode: 'explore' | 'quick' | 'recall';
  onStudyModule?: (index: number) => void;
}

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  cyan: {
    accentHex: '#38BDF8',
    accentBg: 'bg-sky-500/10',
    text: 'text-sky-300',
    ring: 'border-sky-500/40'
  },
  amber: {
    accentHex: '#F59E0B',
    accentBg: 'bg-amber-500/10',
    text: 'text-amber-300',
    ring: 'border-amber-500/40'
  },
  emerald: {
    accentHex: '#34D399',
    accentBg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    ring: 'border-emerald-500/40'
  },
  violet: {
    accentHex: '#A78BFA',
    accentBg: 'bg-violet-500/10',
    text: 'text-violet-300',
    ring: 'border-violet-500/40'
  },
  rose: {
    accentHex: '#FB7185',
    accentBg: 'bg-rose-500/10',
    text: 'text-rose-300',
    ring: 'border-rose-500/40'
  }
};

/* ── Desktop Child Branch Revision Note Component ────────────────────────── */
function DesktopChildBranchRevisionNote({
  child,
  parentConcept,
  colors,
  onClose
}: {
  child: ConceptChildBranch;
  parentConcept: ConceptSubNode;
  colors: { accentHex: string; accentBg: string; text: string; ring: string };
  onClose: () => void;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mt-3 p-4 rounded-xl bg-[#121622] border border-white/[0.08] text-xs sm:text-[13px] text-slate-200 space-y-3 animate-in fade-in duration-150 w-full shadow-md">
      <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: colors.accentHex }}
          />
          <span className="font-semibold text-white text-sm">
            {child.name}
          </span>
          {child.symbol && (
            <span
              className="px-2 py-0.5 rounded font-mono text-xs font-medium"
              style={{ backgroundColor: `${colors.accentHex}15`, color: colors.accentHex }}
            >
              {child.symbol}
            </span>
          )}
          <span className="text-xs text-slate-400 font-mono hidden xs:inline">
            ({parentConcept.title})
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs font-medium min-h-[30px] shrink-0"
        >
          ✕ Close
        </button>
      </div>

      {child.formulaLatex && (
        <div className="p-3 rounded-lg bg-[#0B0D14] border border-white/[0.08] flex items-center justify-between flex-wrap gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]">
          <span className="text-xs font-mono text-slate-400 font-medium">Formula or definition:</span>
          <div className="text-sky-300 font-medium text-xs sm:text-sm">
            <InlineMath latex={child.formulaLatex} />
          </div>
        </div>
      )}

      {child.baseUnitExpression && (
        <div className="p-3 rounded-lg bg-[#0B0D14] border border-white/[0.08] flex items-center justify-between flex-wrap gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]">
          <span className="text-xs font-mono text-amber-300 font-medium">Base unit expression:</span>
          <div className="text-amber-200 font-mono font-medium text-xs sm:text-sm">
            <InlineMath latex={child.baseUnitExpression} />
          </div>
        </div>
      )}

      <div className="text-slate-200 leading-relaxed text-xs sm:text-[13px]">
        <strong className="text-slate-400 font-mono text-xs uppercase mr-1.5">Key concept:</strong>
        <span>{child.memoryCue}</span>
      </div>

      {child.hasTrap && (
        <div className="p-3 rounded-lg bg-amber-500/10 border-l-2 border-amber-500/70 text-amber-100 flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong className="text-amber-300 font-medium">Exam trap: </strong>
            {child.trapNote || parentConcept.detail.examTrap || 'Pay careful attention to unit exponents and prefix orders.'}
          </span>
        </div>
      )}

      <div className="pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <span className="text-slate-400 text-xs italic">
          Test: Can you state the dimensions and base units from memory?
        </span>
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 hover:bg-emerald-500/25 transition-colors text-xs font-medium flex items-center justify-center gap-1.5 min-h-[38px]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reveal solution</span>
          </button>
        ) : (
          <span className="font-medium text-emerald-300 text-xs sm:text-sm flex items-center gap-1.5 py-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{child.formulaLatex ? child.memoryCue : 'Verified standard definition'}</span>
          </span>
        )}
      </div>
    </div>
  );
}

/* ── Mobile Simple Concept Accordion Card (Readable, Spacious, Breathing Room) ── */
function MobileConceptAccordionCard({
  concept,
  module,
  isOpen,
  onToggle,
  mode,
  colors,
  onStudyModule
}: {
  concept: ConceptSubNode;
  module: ConceptModuleData;
  isOpen: boolean;
  onToggle: () => void;
  mode: 'explore' | 'quick' | 'recall';
  colors: { accentHex: string; accentBg: string; text: string; ring: string };
  onStudyModule?: (index: number) => void;
}) {
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [isFormulaRevealed, setIsFormulaRevealed] = useState(false);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  const activeChild = useMemo(() => {
    if (!concept.children || !activeChildId) return null;
    return concept.children.find(ch => ch.id === activeChildId) || null;
  }, [concept.children, activeChildId]);

  const isHighYield = concept.detail.isHighYield;
  const isQuickHighlight = mode === 'quick' && isHighYield;

  return (
    <div
      className={`rounded-xl transition-colors duration-150 border select-none overflow-hidden ${
        isOpen
          ? 'bg-[#161B26] border-white/20'
          : isQuickHighlight
          ? 'bg-amber-500/10 border-amber-500/30'
          : 'bg-[#121622] border-white/[0.08] hover:border-white/15'
      }`}
    >
      {/* Tap header to toggle — Spacious 56px touch target */}
      <div
        onClick={onToggle}
        className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer active:bg-white/5 transition-colors min-h-[56px]"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: colors.accentHex }}
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm sm:text-base text-slate-100 tracking-tight leading-snug break-words">
                {concept.title}
              </span>
              {isHighYield && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-medium border border-amber-500/25">
                  High yield
                </span>
              )}
            </div>

            <p className="text-xs font-mono text-slate-400 mt-0.5 leading-snug break-words">
              {concept.shortCue}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 pl-1">
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded border transition-colors ${
            isOpen
              ? 'bg-sky-500/10 text-sky-300 border-sky-500/30'
              : 'bg-white/5 text-slate-400 border-white/[0.08]'
          }`}>
            {isOpen ? 'Close' : 'Revise'}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {/* Expanded Direct Learning Body with Generous Breathing Room */}
      {isOpen && (
        <div className="px-3.5 pb-4 sm:px-5 sm:pb-5 pt-2 space-y-3.5 sm:space-y-4 border-t border-white/[0.08] text-xs sm:text-[13px] animate-in fade-in duration-150">
          {/* 1. Core Key Idea */}
          <p className="text-slate-200 leading-relaxed text-[13px] sm:text-sm pt-0.5">
            {concept.detail.keyIdea}
          </p>

          {/* 2. Primary Formula Display */}
          {concept.detail.formula && (
            <div className="py-1">
              {mode === 'recall' && !isFormulaRevealed ? (
                <button
                  onClick={() => setIsFormulaRevealed(true)}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0B0D14] hover:bg-[#141824] border border-dashed border-sky-400/40 text-sky-300 text-xs sm:text-sm font-mono font-medium transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Eye className="w-4 h-4" />
                  Tap to reveal formula
                </button>
              ) : (
                <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08]">
                  <MathExpression latex={concept.detail.formula} />
                </div>
              )}
            </div>
          )}

          {/* 3. Interactive Unit Chips */}
          {concept.children && concept.children.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                <span>Select sub-units to inspect values:</span>
                <span className="font-mono text-slate-400">{concept.children.length} units</span>
              </div>

              {/* Horizontal Scroll Chips with 40px touch height */}
              <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar -mx-1 px-1">
                {concept.children.map((ch) => {
                  const isActive = activeChildId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setActiveChildId(isActive ? null : ch.id)}
                      className={`px-3 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors border shrink-0 min-h-[40px] flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-[#1E2536] text-white border-white/20 font-semibold'
                          : 'bg-[#141824] text-slate-300 border-white/[0.08] hover:bg-[#1A2030]'
                      }`}
                    >
                      <span>{ch.name}</span>
                      {ch.symbol && (
                        <span className={`text-[11px] font-mono px-1 rounded ${isActive ? 'bg-white/10 text-white' : 'text-slate-400'}`}>
                          {ch.symbol}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected Sub-Unit Quick Card */}
              {activeChild && (
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#141824] border border-white/[0.1] space-y-2 animate-in fade-in duration-150 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-sm sm:text-base">
                      {activeChild.name} {activeChild.symbol ? `(${activeChild.symbol})` : ''}
                    </span>
                    <button
                      onClick={() => setActiveChildId(null)}
                      className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded-md bg-white/5"
                    >
                      ✕ Close
                    </button>
                  </div>
                  {activeChild.formulaLatex && (
                    <div className="text-sky-300 font-medium text-xs sm:text-sm py-0.5 overflow-x-auto [scrollbar-width:none]">
                      <InlineMath latex={activeChild.formulaLatex} />
                    </div>
                  )}
                  {activeChild.baseUnitExpression && (
                    <div className="text-amber-300 font-mono text-xs sm:text-[12.5px] overflow-x-auto [scrollbar-width:none]">
                      Base units: <InlineMath latex={activeChild.baseUnitExpression} />
                    </div>
                  )}
                  <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                    {activeChild.memoryCue}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 4. Special Visual Component if applicable */}
          {concept.detail.specialType === 'base_units_table' && <BaseUnitsTable />}
          {concept.detail.specialType === 'sigfig_comparison' && <SigFigComparisonCard />}
          {concept.detail.specialType === 'work_torque' && <WorkTorqueComparisonCard />}
          {concept.detail.specialType === 'equation_comparison' && <EquationCheckingCard />}
          {concept.detail.specialType === 'pendulum' && <SimplePendulumSvg />}
          {concept.detail.specialType === 'scaling_laws' && <ScalingLawsInteractive />}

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

  // Active subtopic index
  const activeConceptIndex = useMemo(() => {
    return module.concepts.findIndex(c => c.id === selectedConceptId);
  }, [module.concepts, selectedConceptId]);

  // Dynamic Branch X centers: works for any count of subtopics
  const count = module.concepts.length;
  const branchX = useMemo(() => {
    return module.concepts.map((_, i) => ((i + 0.5) / count) * 100);
  }, [count]);

  const gridColsClass = count <= 5
    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
    : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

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
                  strokeWidth={isLit ? '2' : '1.5'}
                  strokeDasharray={isLit ? 'none' : '3 3'}
                  vectorEffect="non-scaling-stroke"
                  className="transition-colors duration-150"
                />
              );
            })}
          </svg>
        </div>

        {/* Main Subtopic Branches (Clear, Non-repetitive) */}
        <div className={`grid ${gridColsClass} gap-2.5 items-stretch text-center`}>
          {module.concepts.map((concept) => {
            const isSelected = selectedConceptId === concept.id;
            const isHighYield = concept.detail.isHighYield;
            const isQuickHighlight = mode === 'quick' && isHighYield;

            return (
              <button
                key={concept.id}
                onClick={() => {
                  onSelectConcept(concept.id);
                  onSelectChild(null);
                }}
                onMouseEnter={() => setHoveredConceptId(concept.id)}
                onMouseLeave={() => setHoveredConceptId(null)}
                className={`group relative flex flex-col justify-between p-3 rounded-xl transition-colors duration-150 text-xs border select-none text-left ${
                  isSelected
                    ? 'bg-[#181E2E] text-white font-medium border-white/20 shadow-md'
                    : isQuickHighlight
                    ? 'bg-amber-500/10 text-amber-200 border-amber-500/30'
                    : 'bg-[#121622] text-slate-300 border-white/[0.08] hover:border-white/15 hover:bg-[#161B28]'
                }`}
                style={isSelected ? { borderTopColor: colors.accentHex, borderTopWidth: '2px' } : undefined}
              >
                <div className="flex items-center justify-between gap-1 w-full mb-1">
                  <span className="font-semibold text-slate-100 group-hover:text-white transition-colors leading-tight">
                    {concept.title}
                  </span>
                  {isSelected && concept.hasTrap && (
                    <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" title="Exam trap note available" />
                  )}
                </div>

                <div className="w-full pt-1 border-t border-white/[0.06] min-h-[26px] flex items-center">
                  <span className="text-[10.5px] font-mono text-slate-400 font-normal tracking-tight block leading-tight break-words">
                    {concept.shortCue}
                  </span>
                </div>

                <div className="flex items-center justify-end w-full mt-1.5 pt-1 border-t border-white/[0.04]">
                  <span className={`text-[10px] flex items-center gap-0.5 ${isSelected ? colors.text : 'text-slate-500'}`}>
                    <span>{isSelected ? 'Expanded' : 'Inspect'}</span>
                    {isSelected ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Real Branch-to-Branch Expansion for Desktop */}
        {activeConcept && activeConcept.children && activeConcept.children.length > 0 && (
          <div className="pt-2 pb-1 animate-in fade-in duration-150">
            {activeConceptIndex >= 0 && (
              <div className="relative w-full h-5 mb-1">
                <div
                  className="absolute w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{
                    left: `${branchX[activeConceptIndex]}%`,
                    top: '0px',
                    backgroundColor: colors.accentHex
                  }}
                />
                <div
                  className="absolute w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{
                    left: '50%',
                    top: '20px',
                    backgroundColor: colors.accentHex
                  }}
                />
                <svg className="w-full h-5 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 20">
                  <path
                    d={`M ${branchX[activeConceptIndex]},0 C ${branchX[activeConceptIndex]},10 50,10 50,20`}
                    fill="none"
                    stroke={colors.accentHex}
                    strokeWidth="1.5"
                    strokeOpacity="0.8"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
            )}

            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accentHex }} />
                <span>Connected branches of <strong className="text-white font-semibold">{activeConcept.title}</strong>:</span>
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                {activeConcept.children.length} sub-branches · Formulas visible directly
              </span>
            </div>

            <div className={`grid gap-2.5 ${
              activeConcept.children.length <= 4
                ? 'grid-cols-2 lg:grid-cols-4'
                : activeConcept.children.length <= 6
                ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
                : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-7'
            }`}>
              {activeConcept.children.map((child: ConceptChildBranch) => {
                const isChildActive = selectedChildId === child.id;

                return (
                  <button
                    key={child.id}
                    onClick={() => onSelectChild(isChildActive ? null : child.id)}
                    className={`p-3 rounded-xl text-left transition-colors duration-150 border flex flex-col justify-between ${
                      isChildActive
                        ? 'bg-[#181E2E] text-white border-white/20 shadow-md'
                        : 'bg-[#121622] border-white/[0.08] hover:border-white/15 hover:bg-[#161B28]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-semibold text-xs text-white leading-tight">
                          {child.name}
                        </span>
                        {child.symbol && (
                          <span
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded font-medium flex-shrink-0"
                            style={{ backgroundColor: `${colors.accentHex}15`, color: colors.accentHex }}
                          >
                            {child.symbol}
                          </span>
                        )}
                      </div>

                      {child.formulaLatex && (
                        <div className="my-1.5 text-xs text-sky-200 font-medium">
                          <InlineMath latex={child.formulaLatex} />
                        </div>
                      )}
                    </div>

                    <div className="pt-1.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-400">
                      <span className="truncate">{child.memoryCue}</span>
                      {child.hasTrap && (
                        <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0 ml-1" title={child.trapNote} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeChild && (
              <DesktopChildBranchRevisionNote
                child={activeChild}
                parentConcept={activeConcept}
                colors={colors}
                onClose={() => onSelectChild(null)}
              />
            )}
          </div>
        )}
      </div>

      {/* ── MOBILE ACCORDION (Spacious, Clear Typography, Comfortable Spacing) ── */}
      <div className="md:hidden space-y-2.5 pt-1">
        {module.concepts.map((concept) => {
          const isOpen = selectedConceptId === concept.id;

          return (
            <MobileConceptAccordionCard
              key={concept.id}
              concept={concept}
              module={module}
              isOpen={isOpen}
              onToggle={() => {
                onSelectConcept(isOpen ? '' : concept.id);
                onSelectChild(null);
              }}
              mode={mode}
              colors={colors}
              onStudyModule={onStudyModule}
            />
          );
        })}
      </div>
    </div>
  );
}

export default EducationalConceptTree;
