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
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-400 uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Pedagogical Knowledge Roadmap</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading">
            Complex Numbers, Quadratics &amp; Inequalities Hierarchy
          </h3>
          <p className="text-xs text-white/50 mt-1">
            Explore the transition from Cartesian complex algebra and Argand polar vectors to cyclotomic roots of unity, quadratic discriminant root regimes, and Wavy Curve inequality sign schemes.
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

                {/* Modules List (Branch fan on desktop, accordion on mobile) */}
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
                              <ChevronDown className="w-4 h-4 text-purple-400" />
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

                            {/* Governing Formula */}
                            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                                Key Formula
                              </span>
                              <div className="text-xs text-amber-200 font-mono">
                                <InlineMath math={mod.keyFormula} />
                              </div>
                            </div>

                            {/* Sub-concepts Grid */}
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono uppercase text-white/40 tracking-wider">
                                Core Mathematical Pillars
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                                {mod.subConcepts.map((sub) => (
                                  <div
                                    key={sub.id}
                                    className="p-3 rounded-lg bg-[#080C1F] border border-white/10 space-y-1.5"
                                  >
                                    <div className="flex items-center justify-between">
                                      <h6 className="text-xs font-bold text-white">
                                        {sub.title}
                                      </h6>
                                      {sub.isHighYield && (
                                        <Sparkles className="w-3 h-3 text-amber-400" />
                                      )}
                                    </div>
                                    <p className="text-[11px] text-white/60 leading-relaxed">
                                      {sub.shortCue}
                                    </p>
                                    {sub.formula && (
                                      <div className="pt-1 text-[10px] text-purple-300 font-mono">
                                        <InlineMath math={sub.formula} />
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Pitfalls & Traps */}
                            {mod.pitfalls && mod.pitfalls.length > 0 && (
                              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-200 space-y-1">
                                <div className="flex items-center gap-1.5 font-bold font-mono text-[11px] text-rose-300">
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                  <span>IISER Exam Pitfall Warning</span>
                                </div>
                                <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-white/80">
                                  {mod.pitfalls.map((p, idx) => (
                                    <li key={idx}>{p}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Jump to Read Tab */}
                            <div className="pt-2 flex justify-end">
                              <button
                                onClick={() => {
                                  onSelectConcept?.(mod.readTabConceptIndex);
                                  onSelectTab?.('read');
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-xs font-semibold text-purple-300 transition cursor-pointer"
                              >
                                <span>Read Full Module in Detailed Tab</span>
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
