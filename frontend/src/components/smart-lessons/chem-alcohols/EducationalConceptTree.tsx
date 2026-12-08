'use client';

import React, { useState } from 'react';
import {
  Compass,
  FlaskConical,
  Scale,
  Flame,
  Sparkles,
  Scissors,
  CheckCircle2,
  Circle,
  BookOpen,
  AlertTriangle,
  ChevronRight,
  ArrowRight,
  Eye,
} from 'lucide-react';
import { CONCEPT_MODULES, STREAMS, ConceptMapModule } from './ConceptMapData';
import { InlineMath } from './ConceptMapVisuals';

interface EducationalConceptTreeProps {
  selectedModuleId: string | null;
  onSelectModule: (moduleId: string) => void;
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
  masteredIds?: string[];
  onToggleMastered?: (moduleId: string) => void;
}

const ICON_MAP: Record<
  ConceptMapModule['iconName'],
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  compass: Compass,
  flask: FlaskConical,
  scale: Scale,
  flame: Flame,
  sparkles: Sparkles,
  scissors: Scissors,
};

export function EducationalConceptTree({
  selectedModuleId,
  onSelectModule,
  onSelectConcept,
  onSelectTab,
  masteredIds = [],
  onToggleMastered,
}: EducationalConceptTreeProps) {
  const [expandedSubId, setExpandedSubId] = useState<string | null>(null);

  const handleOpenInReadTab = (e: React.MouseEvent, mod: ConceptMapModule) => {
    e.stopPropagation();
    onSelectConcept?.(mod.readTabConceptIndex);
    onSelectTab?.('read');
  };

  return (
    <div className="space-y-8">
      {STREAMS.map((stream) => {
        const streamModules = CONCEPT_MODULES.filter((m) => m.streamId === stream.id);
        return (
          <section
            key={stream.id}
            className="rounded-2xl border p-5 sm:p-6 bg-[#080C1F]/70 backdrop-blur-sm"
            style={{ borderColor: stream.borderColor }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: stream.accentColor }}
                  />
                  <h3 className="text-base sm:text-lg font-bold text-white font-heading">
                    {stream.title}
                  </h3>
                </div>
                <p className="text-xs text-white/60">{stream.shortDesc}</p>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-white/60 shrink-0">
                <span>
                  {streamModules.filter((m) => masteredIds.includes(m.id)).length}/{streamModules.length} Mastered
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 relative">
              {streamModules.map((mod, idx) => {
                const Icon = ICON_MAP[mod.iconName] || Compass;
                const isSelected = selectedModuleId === mod.id;
                const isMastered = masteredIds.includes(mod.id);
                const isExpanded = expandedSubId === mod.id;

                return (
                  <div
                    key={mod.id}
                    onClick={() => onSelectModule(mod.id)}
                    className={`group relative rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0D1330] shadow-xl ring-1'
                        : 'bg-[#050816]/85 hover:bg-[#0B1028] border-white/10 hover:border-white/25'
                    }`}
                    style={{
                      borderColor: isSelected ? mod.accentHex : undefined,
                      boxShadow: isSelected ? `0 0 24px ${mod.accentBg}` : undefined,
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="p-2 rounded-xl border shrink-0"
                            style={{
                              backgroundColor: mod.accentBg,
                              borderColor: `${mod.accentHex}55`,
                            }}
                          >
                            <Icon className="w-4 h-4" style={{ color: mod.accentHex }} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="text-[10px] font-mono font-bold uppercase tracking-wider"
                                style={{ color: mod.accentHex }}
                              >
                                Module {mod.moduleNumber}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/60 font-mono">
                                {mod.examFrequency}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white leading-snug mt-0.5 font-heading">
                              {mod.title}
                            </h4>
                          </div>
                        </div>

                        {onToggleMastered && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleMastered(mod.id);
                            }}
                            title={isMastered ? 'Marked as mastered' : 'Mark module mastered'}
                            className="p-1 rounded-lg hover:bg-white/10 text-white/40 hover:text-emerald-400 transition-colors shrink-0"
                          >
                            {isMastered ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>

                      <p className="text-xs text-white/65 leading-relaxed mb-3">
                        {mod.description}
                      </p>

                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 mb-3 overflow-x-auto">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">
                          Key Relation
                        </div>
                        <div className="text-xs text-cyan-200">
                          <InlineMath math={mod.keyFormula} />
                        </div>
                      </div>

                      <div className="space-y-1.5 mb-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                            Sub-Concepts ({mod.subConcepts.length})
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedSubId(isExpanded ? null : mod.id);
                            }}
                            className="text-[10px] font-mono text-cyan-300 hover:underline"
                          >
                            {isExpanded ? 'Collapse' : 'Show cues'}
                          </button>
                        </div>

                        {(isExpanded ? mod.subConcepts : mod.subConcepts.slice(0, 3)).map((sub) => (
                          <div
                            key={sub.id}
                            className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-white/90 flex items-center gap-1.5">
                                {sub.isHighYield && (
                                  <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                                )}
                                {sub.title}
                              </span>
                              {sub.keyTrap && (
                                <span title={sub.keyTrap} className="shrink-0">
                                  <AlertTriangle className="w-3 h-3 text-rose-400" />
                                </span>
                              )}
                            </div>
                            {isExpanded && (
                              <div className="mt-1 space-y-1">
                                <p className="text-[11px] text-white/60 leading-snug">{sub.shortCue}</p>
                                {sub.formula && (
                                  <div className="text-[11px] text-cyan-200 bg-black/30 px-2 py-1 rounded border border-white/5 overflow-x-auto">
                                    <InlineMath math={sub.formula} />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/85 border border-white/10 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" style={{ color: mod.accentHex }} />
                        Inspect
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleOpenInReadTab(e, mod)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors"
                        style={{
                          backgroundColor: mod.accentBg,
                          borderColor: `${mod.accentHex}55`,
                          color: mod.accentHex,
                        }}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Lesson
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>

                    {idx < streamModules.length - 1 && (
                      <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#080C1F] border border-white/20 items-center justify-center text-white/50 pointer-events-none">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
