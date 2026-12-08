'use client';

import React, { useState } from 'react';
import { CONCEPT_MODULES, STREAMS, type ConceptMapModule } from './ConceptMapData';
import { InlineMath } from './ConceptMapVisuals';
import {
  ChevronRight,
  ChevronDown,
  Layers,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface EducationalConceptTreeProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
}

export function EducationalConceptTree({
  onSelectConcept,
  onSelectTab
}: EducationalConceptTreeProps) {
  const [expandedModuleId, setExpandedModuleId] = useState<string>('m1');

  const toggleModule = (id: string) => {
    setExpandedModuleId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-6">
      {/* Roadmap Tree Container */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl">
        <div className="border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Pedagogical Knowledge Roadmap</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading">
            Integral Calculus &amp; Area Knowledge Hierarchy
          </h3>
          <p className="text-xs text-white/50 mt-1">
            Trace the mathematical pathway from antiderivative foundations and algebraic substitution to trigonometric reduction, integration by parts (ILATE), partial fractions, Riemann sum limits, Fundamental Theorem of Calculus, King's rule symmetries, and geometric bounded area.
          </p>
        </div>

        {/* 2 Streams */}
        <div className="space-y-8">
          {STREAMS.map((stream) => {
            const modulesInStream = CONCEPT_MODULES.filter((m) => m.streamId === stream.id);

            return (
              <div key={stream.id} className="space-y-3">
                {/* Stream Header */}
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: stream.accentColor }}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white font-heading">
                      {stream.title}
                    </h4>
                    <p className="text-xs text-white/40">{stream.shortDesc}</p>
                  </div>
                </div>

                {/* Modules List */}
                <div className="space-y-3 pl-2 sm:pl-4 border-l-2 border-white/10">
                  {modulesInStream.map((mod) => {
                    const isExpanded = expandedModuleId === mod.id;

                    return (
                      <div
                        key={mod.id}
                        className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                          isExpanded
                            ? 'bg-[#050816] border-white/20 shadow-lg'
                            : 'bg-[#080C1F]/60 border-white/5 hover:border-white/15'
                        }`}
                      >
                        {/* Module Accordion Header */}
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="w-full flex items-center justify-between p-3.5 sm:p-4 text-left transition cursor-pointer min-h-[52px]"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="text-xs font-mono font-bold px-2 py-0.5 rounded border"
                              style={{
                                color: mod.accentHex,
                                backgroundColor: mod.accentBg,
                                borderColor: mod.borderColor
                              }}
                            >
                              M{mod.moduleNumber}
                            </span>
                            <div>
                              <h5 className="text-sm font-bold text-white font-heading">
                                {mod.title}
                              </h5>
                              <span className="text-[11px] text-white/40 font-mono">
                                {mod.subConcepts.length} sub-concepts · {mod.difficulty} · {mod.examFrequency} Frequency
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-white/40">
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 text-cyan-400" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </div>
                        </button>

                        {/* Expanded Content */}
                        {isExpanded && (
                          <div className="p-4 sm:p-5 border-t border-white/10 space-y-4 bg-black/20">
                            <p className="text-xs text-white/70 leading-relaxed">
                              {mod.description}
                            </p>

                            {/* Core formula box */}
                            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <span className="text-[11px] font-mono text-cyan-300 font-semibold uppercase">
                                Formula Anchor:
                              </span>
                              <div className="text-xs text-cyan-100 overflow-x-auto py-1">
                                <InlineMath math={mod.keyFormula} />
                              </div>
                            </div>

                            {/* Sub concepts list */}
                            <div className="space-y-2">
                              <span className="text-xs font-bold text-white font-heading uppercase tracking-wider">
                                Sub-Concepts &amp; Core Insights
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {mod.subConcepts.map((sub) => (
                                  <div
                                    key={sub.id}
                                    className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1 hover:border-white/10 transition"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-semibold text-white/90">
                                        {sub.title}
                                      </span>
                                      {sub.isHighYield && (
                                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                                          High Yield
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-white/50">{sub.shortCue}</p>
                                    {sub.formula && (
                                      <div className="pt-1 text-[11px] text-cyan-300">
                                        <InlineMath math={sub.formula} />
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Pitfalls & Traps */}
                            {mod.pitfalls && mod.pitfalls.length > 0 && (
                              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1.5">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 font-heading">
                                  <AlertTriangle className="w-4 h-4 shrink-0" />
                                  <span>IISER Exam Pitfalls</span>
                                </div>
                                <ul className="text-xs text-amber-200/80 list-disc list-inside space-y-1">
                                  {mod.pitfalls.map((pitfall, idx) => (
                                    <li key={idx} className="leading-snug">
                                      {pitfall}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Jump to Study Module */}
                            <div className="pt-2 flex justify-end">
                              <button
                                onClick={() => {
                                  if (onSelectConcept) onSelectConcept(mod.readTabConceptIndex);
                                  if (onSelectTab) onSelectTab('read');
                                }}
                                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-heading flex items-center gap-2 transition cursor-pointer"
                              >
                                <span>Go to Detailed Module {mod.moduleNumber}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
